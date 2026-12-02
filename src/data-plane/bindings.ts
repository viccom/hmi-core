/**
 * 绑定数据面求值器（hmi-core 核心能力）
 *
 * 语义基线（L5 A–F 已验证）：
 * - bind_attr = 连续量直通：把点位原始值写进目标属性
 * - triggers[] = 离散规则：operator/value 求值命中后执行 changeAttr / customCode
 *
 * 有意修正官方缺陷：
 * - 0.3.1 previewCompareVal 仅 4 种操作符 → 本实现支持 9 种 CompareOperator
 * - maotu 把布尔 target_value 字符串化导致恒真（hmi-studio trigger-value.ts 记录）
 *   → 本实现按目标属性描述符 type 归一
 * - 0.6.x L6 缺陷"异步 forEach 不 await" → 本实现全程同步/显式 await
 *
 * 这是原创实现，不含反编译代码。
 */
import type { CompareOperator, IDoneJson, IDoneJsonBindList } from '../compat/compat-types'

/**
 * 路径段黑名单（审查 H1，review-2026-12-01）
 *
 * 路径全部来自画面 JSON（bind_attr / change_attr.target_attr / 动作 setProps.key），
 * 而后端写画面接口不校验内容——属不完全可信输入。`__proto__` 段会让写入落到
 * Object.prototype 上（全站对象被污染）；`constructor`/`prototype` 是同类入口。
 */
const FORBIDDEN_SEGMENTS = new Set(['__proto__', 'constructor', 'prototype'])

/**
 * 路径含禁止段则拒绝（空路径同样拒绝）。
 * N3（review-2026-12-02）：空段（`a..b` / `.a` / `a.`）同样拒绝——否则会在对象上
 * 创建名为 `''` 的属性，读写都落在这个真实键上，静默污染文档。
 */
export function isSafePath(path: string): boolean {
  if (!path || typeof path !== 'string') return false
  const parts = path.split('.')
  if (parts.some((part) => part === '')) return false
  return !parts.some((part) => FORBIDDEN_SEGMENTS.has(part))
}

/** 按点分路径读值（deep=true 时递归 children 按 id 找图元） */
export function readPath(obj: unknown, path: string): unknown {
  if (!isSafePath(path)) return undefined
  const parts = path.split('.')
  let cur: unknown = obj
  for (const part of parts) {
    if (cur == null || typeof cur !== 'object') return undefined
    // 只读自有属性：不沿原型链取值（如 toString / 被污染的键）
    if (!Object.prototype.hasOwnProperty.call(cur, part)) return undefined
    cur = (cur as Record<string, unknown>)[part]
  }
  return cur
}

/**
 * 按点分路径写值；返回**是否真的写成**。
 *
 * 第二次审查 M5（review-2026-12-01-b）：原实现对冻结对象会抛 TypeError（异常抛穿
 * SSE 数据链，一条坏绑定打断整帧），对 Vue readonly 代理则返回 true 但实际没写
 * （调用方据返回值判断成功 → 假阳性）。现改为：
 *   1. 每层中间对象只在「不存在/非对象」时创建，且创建与最终赋值都包 try/catch；
 *   2. 赋值后用「自有属性 + 值比对」确认真的落地，否则返回 false。
 */
export function writePath(obj: unknown, path: string, value: unknown): boolean {
  if (typeof path !== 'string' || !isSafePath(path)) return false
  const parts = path.split('.')
  let cur: unknown = obj
  for (let i = 0; i < parts.length - 1; i++) {
    if (cur == null || typeof cur !== 'object') return false
    const key = parts[i]
    const holder = cur as Record<string, unknown>
    const child = Object.prototype.hasOwnProperty.call(holder, key) ? holder[key] : undefined
    if (child == null || typeof child !== 'object') {
      try {
        holder[key] = {}
      } catch {
        return false // 冻结 / 只读 / 不可扩展
      }
      const created = Object.prototype.hasOwnProperty.call(holder, key) ? holder[key] : undefined
      if (created == null || typeof created !== 'object') return false // 写入被静默忽略
    }
    cur = holder[key] as Record<string, unknown>
    if (cur == null || typeof cur !== 'object') return false
  }
  if (cur == null || typeof cur !== 'object') return false
  const last = parts[parts.length - 1]
  const target = cur as Record<string, unknown>
  // N3：写入前留快照，用来区分「reactive 包装（值确实变了，引用不同）」与
  // 「readonly 代理静默忽略（值完全没变）」——后者 M5 的兜底会误判为成功。
  const hadOwn = Object.prototype.hasOwnProperty.call(target, last)
  const before = hadOwn ? target[last] : undefined
  try {
    target[last] = value
  } catch {
    return false // 冻结 / 只读（严格模式下 readonly 代理也会抛）
  }
  // 确认写入真的落地（readonly 代理的 set 返回 false、赋值被忽略）
  if (!Object.prototype.hasOwnProperty.call(target, last)) return false
  const got = target[last]
  if (Object.is(got, value)) return true
  // 键本来就有、写完后仍与写入前同一个值 → 赋值被静默忽略
  if (hadOwn && Object.is(got, before)) return false
  // reactive() 会把对象值包成代理：此时比较引用必然不等，退化为「非空即成功」
  return value !== null && typeof value === 'object' && got != null
}

/** 在 doneJson 中按 id 找图元（含 group children 递归） */
export function findPel(doneJson: IDoneJson[], id: string): IDoneJson | undefined {
  for (const item of doneJson) {
    if (item.id === id) return item
    if (item.children?.length) {
      const found = findPel(item.children, id)
      if (found) return found
    }
  }
  return undefined
}

/** 9 种比较运算（0.3.1 仅 4 种；range/includes/excludes 来自 0.6.x 契约） */
export function compare(a: unknown, op: CompareOperator | string, b: unknown): boolean {
  switch (op) {
    case '=': return String(a) === String(b)
    case '!=': return String(a) !== String(b)
    case '>': return Number(a) > Number(b)
    case '<': return Number(a) < Number(b)
    case '>=': return Number(a) >= Number(b)
    case '<=': return Number(a) <= Number(b)
    case 'range': {
      if (!Array.isArray(b) || b.length < 2) return false
      const n = Number(a)
      return n >= Number(b[0]) && n <= Number(b[1])
    }
    case 'includes': return String(a).includes(String(b))
    case 'excludes': return !String(a).includes(String(b))
    // hmi-core 扩展（meta2d 采纳）：集合包含，value 为数组
    case 'in': return Array.isArray(b) && b.some((x) => String(x) === String(a))
    case 'notIn': return !(Array.isArray(b) && b.some((x) => String(x) === String(a)))
    default: return false
  }
}

/** 按目标属性描述符类型归一 trigger 值（修正布尔恒真缺陷） */
export function normalizeTargetValue(
  targetAttr: string,
  raw: unknown,
  pel: IDoneJson | undefined,
): unknown {
  if (typeof raw !== 'string') return raw
  const key = targetAttr.match(/^props\.([^.]+)\./)?.[1] ?? ''
  const desc = (pel?.props as Record<string, { type?: string }> | undefined)?.[key]
  if (desc?.type === 'switch') return raw === 'true'
  if (desc?.type === 'number') {
    const n = Number(raw)
    return Number.isNaN(n) ? raw : n
  }
  return raw
}

export interface PointWriteResult {
  /** 连续量直通写入的属性路径 */
  direct?: { pelId: string; path: string; value: unknown }
  /** trigger 命中后的变更 */
  changes: Array<{ pelId: string; path: string; value: unknown; triggerId: string }>
  /** customCode 片段（交由宿主执行；本层不执行任意代码） */
  customCodes: string[]
  /** 因 bind_mapping 未命中而被整条跳过的绑定（白名单语义） */
  mappedOut: Array<{ pelId: string; bindId: string; raw: unknown }>
}

/**
 * bind_mapping 值域映射（maotu 0.6.x `setItemAttrByBinds` / WP，bundle:30476-30498）
 *
 * maotu 语义是**白名单式**：只要 bind_mapping 非空，就必须命中
 * `source.val == 传入值`；命中则用 `target` 替换值，未命中则**整条绑定被跳过**
 * （连 bind_attr 直写与 triggers 都不执行）。
 *
 * 本实现在此基础上把"跳过"显式记入 `mappedOut`，便于宿主诊断。
 */
function applyBindMapping(
  bind: IDoneJsonBindList,
  raw: unknown
): { value: unknown; hit: boolean } {
  const mapping = bind.bind_mapping
  if (!mapping || mapping.length === 0) return { value: raw, hit: true }
  const found = mapping.find((m) => String(m.source?.val) === String(raw))
  if (!found) return { value: raw, hit: false }
  return { value: found.target, hit: true }
}

/**
 * 点推核心：把一个点位值写入 doneJson。
 * @param doc 运行时 doneJson（就地修改）
 * @param bindId 点位标识（如 rsiot.cpu_percent）
 * @param value 点位值
 */
export function applyPoint(doc: IDoneJson[], bindId: string, value: unknown): PointWriteResult {
  const result: PointWriteResult = { changes: [], customCodes: [], mappedOut: [] }

  for (const pel of doc) {
    const binds: IDoneJsonBindList[] | undefined = (pel as IDoneJson).binds
    if (!binds) continue
    for (const bind of binds) {
      if (bind.bind_id !== bindId) continue

      // 通道 0：值域映射（maotu 白名单语义：未命中 → 整条绑定跳过）
      const mapped = applyBindMapping(bind, value)
      if (!mapped.hit) {
        result.mappedOut.push({ pelId: pel.id, bindId, raw: value })
        continue
      }
      const bound = mapped.value

      // 通道 1：连续量直通（bind_attr = 属性路径）
      if (bind.bind_attr) {
        // L12：只有真的写成才记录，避免"路径被拒却报直写成功"
        if (writePath(pel, bind.bind_attr, bound)) {
          result.direct = { pelId: pel.id, path: bind.bind_attr, value: bound }
        }
      }

      // 通道 2：离散 trigger 求值。exclusive=true 时按序互斥、首中即停（状态表语义）。
      let exclusiveHit = false
      for (const trigger of bind.triggers ?? []) {
        if (bind.exclusive && exclusiveHit) break
        const rule = trigger.rule
        // 审查 H7（对齐 maotu WP 的门控条件 `rule.operator && rule.value != null`）：
        // operator 缺失或比较值为 null → 视为无条件执行。
        // maotu 绑定面板新建 trigger 的默认值就是 {operator: undefined, value: null}。
        const gated = rule != null && rule.operator != null && rule.value !== null && rule.value !== undefined
        // 审查 M12：strict 下 rule 的 operator 需收窄（gated 已保证非空，但 TS 不知道）
        if (gated && rule && rule.operator != null) {
          // trigger 的比较对象：maotu WP 比较的是**映射后的绑定值**（bound），
          // 即映射命中后阈值判定基于 target 值，而非点位原值。
          // hmi-core 扩展：若显式给了 trigger_id/trigger_attr，则以该图元属性为准
          // （maotu 视为误标字段而忽略；hmi-studio 的 BindPanel 不产出这两字段）。
          let subject: unknown = bound
          if (rule.trigger_id && rule.trigger_attr) {
            const sourcePel = findPel(doc, rule.trigger_id)
            subject = sourcePel ? readPath(sourcePel, rule.trigger_attr) : undefined
          }
          if (!compare(subject, rule.operator, rule.value)) continue
        }
        // 走到这里 = 该 trigger 命中；exclusive 绑定标记后阻止后续 trigger
        exclusiveHit = true

        for (const ca of trigger.change_attr ?? []) {
          const target = findPel(doc, ca.target_id)
          // M6：目标图元不存在（已被删除 / 引用了外部 id）→ 跳过。
          // 此前回退写 `pel` 会改错元素，且 changes 里仍报目标 id（与事实不符）。
          // maotu 的 setItemAttr 对不存在 id 返回 {status:false} 不写，本仓其它执行器亦同。
          if (!target) continue
          const val = normalizeTargetValue(ca.target_attr, ca.target_value, target)
          if (writePath(target, ca.target_attr, val)) {
            result.changes.push({ pelId: target.id, path: ca.target_attr, value: val, triggerId: trigger.id })
          }
        }
        if (trigger.custom_code) result.customCodes.push(trigger.custom_code)
      }
    }
  }
  return result
}
