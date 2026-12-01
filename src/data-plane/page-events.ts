/**
 * 页级事件执行器（hmi-core 新增，对齐 maotu 0.6.x 的 `eventList` 语义）
 *
 * maotu 0.6.x 有两套并存的触发机制，逆向结论（bundle `Of` / `GP`）：
 *
 * 1. **图元级事件**（`item.events[]`）：绑定在图元 DOM 上，由 `eventToVOn`
 *    编译为 v-on 对象。已由 hmi-core 的 `eventToVOn` 覆盖。
 * 2. **页级事件**（文档 `eventList[]`）：挂在**页面**上，两种触发时机，
 *    且两者的 trigger_rule 门控语义**不同**：
 *
 *    - `mounted`（bundle `Of` 编译后调用）：
 *      门控条件成立时，比较的是 **trigger_id 图元的 trigger_attr 属性**与 rule.value；
 *      条件不全（缺 trigger_id / trigger_attr / value / operator 任一）→ 无条件执行。
 *    - `setItemAttrByID`（bundle `GP`）：
 *      门控条件成立时，比较的是 **本次写入的新值 ctx.val** 与 rule.value；
 *      同样地条件不全 → 无条件执行。
 *      且触发时机在**实际写入属性之前**。
 *
 * hmi-core 的有意改进：
 *   - 用 `compare`（9 操作符）替代 maotu 页级仅实现的 '=' / '!=' 两种；
 *   - trigger_rule.value 同时接受裸值与 `{val}` 描述符两种形态
 *     （maotu 页级用 `.val`，图元级用裸值，两套不一致）；
 *   - 显式返回执行结果（changes / customCodes），customCode 由宿主注入执行器，
 *     本层不擅自执行任意代码。
 *
 * 这是原创实现，不含反编译代码。
 */
import type { IDoneJson, IDoneJsonEventList } from '../compat/compat-types'
import { compare, findPel, readPath, writePath } from './bindings'

/** 被修改的属性上下文（对应 maotu 的 {id, key, val}） */
export interface AttrChangeContext {
  /** 被修改的图元 id */
  id: string
  /** 被修改的属性路径，如 props.text.val */
  key: string
  /** 新值 */
  val: unknown
}

/** customCode 执行器（由宿主注入；默认只收集不执行） */
export type CustomCodeRunner = (code: string, context: AttrChangeContext) => void

export interface PageEventResult {
  /** 命中的事件 id */
  eventId: string
  /** 事件类型 */
  type: string
  /** 门控是否命中（未命中时其余字段为空） */
  matched: boolean
  /** changeAttr 实际写入的变更 */
  changes: Array<{ pelId: string; path: string; value: unknown }>
  /** 需要宿主执行的 customCode */
  customCodes: string[]
}

/** 取 trigger_rule.value 的有效值：兼容裸值与 {val} 描述符两种形态 */
function resolveRuleValue(rule: IDoneJsonEventList['trigger_rule']): unknown {
  if (!rule) return undefined
  const v = rule.value as unknown
  // 第二次审查 H1：用自有属性判断（`'val' in v` 会沿原型链命中被污染的对象/数组）
  if (v !== null && typeof v === 'object' && Object.prototype.hasOwnProperty.call(v, 'val')) {
    return (v as Record<string, unknown>).val
  }
  return v
}

/**
 * 判断 trigger_rule 的门控条件是否「配置完整」
 *
 * 对齐 maotu：缺 trigger_id / trigger_attr / value / operator 任一 → 视为无条件执行。
 */
function isRuleComplete(rule: IDoneJsonEventList['trigger_rule']): boolean {
  if (!rule) return false
  return Boolean(
    rule.trigger_id &&
      rule.trigger_attr &&
      rule.value !== undefined &&
      rule.value !== null &&
      rule.operator
  )
}

/**
 * 执行单条页级事件的 changeAttr / customCode 主体
 *
 * @param event 页级事件
 * @param doneJson 运行时图元树（就地修改）
 * @param ctx customCode 的执行上下文
 * @param runCustomCode customCode 执行器（可选；不传则只收集不执行）
 *
 * 注：门控在调用前已由 matchPageEvent / matchMountedEvent 判定——审查 M12 发现此处
 * 曾有一个从未被读取的 subject 参数（strict 的 noUnusedParameters 能发现这类残留）。
 */
function executeEvent(
  event: IDoneJsonEventList,
  doneJson: IDoneJson[],
  ctx: AttrChangeContext,
  runCustomCode?: CustomCodeRunner
): PageEventResult {
  const result: PageEventResult = {
    eventId: event.id,
    type: event.type,
    matched: true,
    changes: [],
    customCodes: []
  }

  if (event.action === 'changeAttr') {
    for (const ca of event.change_attr ?? []) {
      if (!ca.target_id || !ca.target_attr || ca.target_value === undefined) continue
      const target = findPel(doneJson, ca.target_id)
      if (!target) continue
      if (writePath(target, ca.target_attr, ca.target_value)) {
        result.changes.push({ pelId: ca.target_id, path: ca.target_attr, value: ca.target_value })
      }
    }
  } else if (event.action === 'customCode') {
    if (event.custom_code) {
      result.customCodes.push(event.custom_code)
      runCustomCode?.(event.custom_code, ctx)
    }
  }
  return result
}

/**
 * `setItemAttrByID` 页级事件的门控判定
 *
 * 对齐 maotu `GP`（bundle:30454）：条件完整时比较**新写入值**与 rule.value。
 */
export function matchPageEvent(event: IDoneJsonEventList, ctx: AttrChangeContext): boolean {
  const rule = event.trigger_rule
  if (!rule) return true
  if (rule.trigger_id && rule.trigger_id !== ctx.id) return false
  if (rule.trigger_attr && rule.trigger_attr !== ctx.key) return false
  if (!isRuleComplete(rule)) return true
  const expected = resolveRuleValue(rule)
  return compare(ctx.val, rule.operator!, expected)
}

/**
 * `mounted` 页级事件的门控判定
 *
 * 对齐 maotu `Of`（bundle:30374）：条件完整时比较
 * **trigger_id 图元的 trigger_attr 属性**与 rule.value。
 */
export function matchMountedEvent(
  event: IDoneJsonEventList,
  doneJson: IDoneJson[]
): boolean {
  const rule = event.trigger_rule
  if (!rule) return true
  if (!isRuleComplete(rule)) return true
  const sourcePel = findPel(doneJson, rule.trigger_id!)
  const subject = sourcePel ? readPath(sourcePel, rule.trigger_attr!) : undefined
  const expected = resolveRuleValue(rule)
  return compare(subject, rule.operator!, expected)
}

/**
 * 执行单条 `setItemAttrByID` 页级事件
 *
 * @param event 页级事件
 * @param ctx 被修改的属性上下文
 * @param doneJson 运行时图元树（就地修改）
 * @param runCustomCode customCode 执行器（可选）
 */
export function runPageEvent(
  event: IDoneJsonEventList,
  ctx: AttrChangeContext,
  doneJson: IDoneJson[],
  runCustomCode?: CustomCodeRunner
): PageEventResult {
  if (!matchPageEvent(event, ctx)) {
    return { eventId: event.id, type: event.type, matched: false, changes: [], customCodes: [] }
  }
  return executeEvent(event, doneJson, ctx, runCustomCode)
}

/**
 * 派发一批 `setItemAttrByID` 页级事件
 *
 * @param eventList 页级事件列表
 * @param ctx 被修改的属性上下文
 * @param doneJson 运行时图元树（就地修改）
 * @param runCustomCode customCode 执行器（可选）
 */
export function dispatchPageEvents(
  eventList: IDoneJsonEventList[] | undefined,
  ctx: AttrChangeContext,
  doneJson: IDoneJson[],
  runCustomCode?: CustomCodeRunner
): PageEventResult[] {
  if (!eventList?.length) return []
  const results: PageEventResult[] = []
  for (const event of eventList) {
    if (event.type !== 'setItemAttrByID') continue
    results.push(runPageEvent(event, ctx, doneJson, runCustomCode))
  }
  return results
}

/**
 * 派发 `mounted` 页级事件（预览初始化完成后执行一次）
 *
 * @param eventList 页级事件列表
 * @param doneJson 运行时图元树（就地修改）
 * @param runCustomCode customCode 执行器（可选）
 */
export function dispatchMountedEvents(
  eventList: IDoneJsonEventList[] | undefined,
  doneJson: IDoneJson[],
  runCustomCode?: CustomCodeRunner
): PageEventResult[] {
  if (!eventList?.length) return []
  const results: PageEventResult[] = []
  for (const event of eventList) {
    if (event.type !== 'mounted') continue
    if (!matchMountedEvent(event, doneJson)) {
      results.push({ eventId: event.id, type: event.type, matched: false, changes: [], customCodes: [] })
      continue
    }
    // mounted 场景下 customCode 的 $item_info 传整份图元树（maotu 传 undefined，
    // 无实用价值；hmi-core 给出可用上下文）。
    const ctx: AttrChangeContext = { id: '', key: '', val: undefined }
    results.push(executeEvent(event, doneJson, ctx, runCustomCode))
  }
  return results
}

/**
 * 读取图元某属性（供宿主自定义门控使用）
 *
 * 与 `readPath` 分开：这里按图元 id 定位后再读路径。
 */
export function readItemAttr(doneJson: IDoneJson[], id: string, path: string): unknown {
  const pel = findPel(doneJson, id)
  if (!pel) return undefined
  return readPath(pel, path)
}
