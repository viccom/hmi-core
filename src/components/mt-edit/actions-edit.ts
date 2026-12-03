/**
 * 声明式动作表编辑辅助（R-P2，2026-12-03）：事件面板 ↔ `event.actions`（`IPenAction[]`）的纯函数层。
 *
 * 引擎契约见 `src/data-plane/actions.ts`（批次 B1/E1）：8 种动作，timer 的到点子序列里
 * **timer/clearTimer 被引擎忽略**（防递归成环）——编辑层同样禁止继续嵌套，避免配了不生效。
 *
 * 清洗纪律：
 *   - 未知 type 丢弃；字符串字段 trim；`timeout` 仅非 timer/clearTimer 有效；
 *   - setProps 缺 key / js 缺 code / timer 缺正 interval 或空子序列 → 丢弃（引擎会 skipped，属死配置）；
 *   - 嵌套深度上限 2（timer 内再 timer 本来就被禁；防御异常数据）。
 */
import type { IPenAction } from '../../data-plane/actions'

export const ACTION_TYPE_OPTIONS: Array<{ value: IPenAction['type']; label: string }> = [
  { value: 'link', label: '打开链接' },
  { value: 'navigate', label: '跳转画面' },
  { value: 'setProps', label: '设置图元属性' },
  { value: 'emit', label: '上抛事件' },
  { value: 'dialog', label: '弹窗' },
  { value: 'js', label: '执行脚本' },
  { value: 'timer', label: '定时器' },
  { value: 'clearTimer', label: '清除定时器' },
]

/** timer 子序列中引擎会忽略的动作类型（编辑层同步禁用） */
export const NESTED_FORBIDDEN: ReadonlyArray<IPenAction['type']> = ['timer', 'clearTimer']

export const MAX_ACTION_DEPTH = 2

const isType = (t: unknown): t is IPenAction['type'] =>
  ACTION_TYPE_OPTIONS.some((o) => o.value === t)

/** 新建一条动作（按类型给最小可用默认值） */
export function createAction(type: IPenAction['type']): IPenAction {
  const base: IPenAction = { type }
  switch (type) {
    case 'link':
    case 'navigate':
    case 'dialog':
      return { ...base, target: '' }
    case 'emit':
      return { ...base, target: '' }
    case 'setProps':
      return { ...base, target: '', payload: { key: '', value: '' } }
    case 'js':
      return { ...base, payload: { code: '' } }
    case 'timer':
      return { ...base, target: '', payload: { interval: 1000, mode: 'interval', actions: [] } }
    case 'clearTimer':
      return { ...base, target: '' }
    default:
      return base
  }
}

const finite = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n)
const trimStr = (v: unknown): string => (typeof v === 'string' ? v.trim() : '')

/** 单条动作清洗；不合法返回 null（供 UI 删除与保存前归一共用） */
export function sanitizeAction(input: IPenAction, depth = 0): IPenAction | null {
  if (!input || typeof input !== 'object' || !isType(input.type)) return null
  const type = input.type
  if (depth > 0 && NESTED_FORBIDDEN.includes(type)) return null // 引擎不会执行，别让用户配出来
  if (depth >= MAX_ACTION_DEPTH) return null

  const action: IPenAction = { type }
  switch (type) {
    case 'link':
    case 'navigate':
    case 'dialog': {
      const target = trimStr(input.target)
      if (!target) return null
      action.target = target
      break
    }
    case 'emit': {
      const target = trimStr(input.target)
      if (!target) return null
      action.target = target
      const params = input.payload?.params
      if (params !== undefined && params !== '') action.payload = { params }
      break
    }
    case 'setProps': {
      const target = trimStr(input.target)
      const key = trimStr(input.payload?.key)
      if (!target || !key) return null
      action.target = target
      action.payload = { key, value: input.payload?.value }
      break
    }
    case 'js': {
      const code = typeof input.payload?.code === 'string' ? input.payload.code : ''
      if (!code.trim()) return null
      action.payload = { code }
      break
    }
    case 'timer': {
      const interval = finite(input.payload?.interval) ? Math.round(input.payload.interval) : 0
      if (interval <= 0) return null
      const sub = sanitizeActions(input.payload?.actions, depth + 1)
      if (!sub.length) return null
      const mode = input.payload?.mode === 'timeout' ? 'timeout' : 'interval'
      action.target = trimStr(input.target)
      action.payload = { interval, mode, actions: sub }
      break
    }
    case 'clearTimer': {
      const target = trimStr(input.target)
      if (!target) return null
      action.target = target
      break
    }
  }
  // timeout 只对非注册型动作有意义
  if (type !== 'timer' && type !== 'clearTimer' && finite(input.timeout) && input.timeout > 0) {
    action.timeout = Math.round(input.timeout)
  }
  return action
}

/** 动作数组清洗（丢弃 null；保持顺序） */
export function sanitizeActions(input: readonly IPenAction[] | undefined, depth = 0): IPenAction[] {
  const out: IPenAction[] = []
  for (const a of input ?? []) {
    const s = sanitizeAction(a, depth)
    if (s) out.push(s)
  }
  return out
}

/**
 * 编辑态归一（**宽松**，面板专用）：深拷贝并只剔除引擎不会执行的嵌套 timer/clearTimer，
 * 保留「尚未填完」的必填项（输入过程中不能被清洗掉）。落库前如需严格校验用 `sanitizeActions`。
 */
export function normalizeActionsForEdit(input: readonly IPenAction[] | undefined, depth = 0): IPenAction[] {
  const out: IPenAction[] = []
  for (const a of input ?? []) {
    if (!a || typeof a !== 'object' || !isType(a.type)) continue
    if (depth > 0 && NESTED_FORBIDDEN.includes(a.type)) continue
    const copy = JSON.parse(JSON.stringify(a)) as IPenAction
    if (copy.type === 'timer') {
      const p = copy.payload ?? {}
      copy.payload = {
        interval: Number.isFinite(p.interval) ? Number(p.interval) : 1000,
        mode: p.mode === 'timeout' ? 'timeout' : 'interval',
        actions: normalizeActionsForEdit(p.actions, depth + 1),
      }
    }
    out.push(copy)
  }
  return out
}

/** 上移/下移（返回新数组；越界原样返回） */
export function moveAction(list: readonly IPenAction[], index: number, delta: -1 | 1): IPenAction[] {
  const next = [...list]
  const j = index + delta
  if (index < 0 || index >= next.length || j < 0 || j >= next.length) return next
  const [item] = next.splice(index, 1)
  next.splice(j, 0, item)
  return next
}

/**
 * 文本输入 → 属性值：'12' → 12、'true' → true、其他保持字符串；空串 → ''。
 * setProps 的目标值类型在 JSON 里是 unknown，文本框需要这一层轻量推断。
 */
export function coerceValue(raw: string): unknown {
  const t = raw.trim()
  if (t === '') return ''
  if (t === 'true') return true
  if (t === 'false') return false
  if (t === 'null') return null
  const n = Number(t)
  return Number.isFinite(n) ? n : raw
}
