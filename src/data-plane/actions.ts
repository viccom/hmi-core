/**
 * 声明式动作表执行器（批次 B1 + E1，meta2d 采纳）
 *
 * 设计参考 le5le-com/meta2d.js（MIT）PenAction{type, target, payload, timeout}
 * （packages/core/src/models/pen/types.ts:173-179 与 docs/event.md:80-94 的 18 种动作）。
 * B1 实现 6 种高频动作；E1 补 timer/clearTimer（对应事件流 timer/clear-timer 节点）。
 *
 * 边界约定（与计划文档一致）：
 * - **库内执行**：`setProps`（写图元属性）、`js`（交由宿主注入的 runJs，本层不执行任意代码）、
 *   `timer`/`clearTimer`（定时器注册表，宿主持有）；
 * - **结构化上抛**：`link` / `navigate` / `dialog` / `emit` 通过 ctx.emit('onAction', event)
 *   交宿主消费（window.open / 路由跳转 / 弹窗实现属于宿主 app，内核不做 IO 与导航）。
 *
 * `timeout`（毫秒）为动作的延迟执行原语（meta2d PenAction.timeout 语义）；
 * `timer` 为循环/单次触发原语（maotu 事件流 timer-node 的修正版：D-8 全局单槽互踩、
 * D-10 递归参数错位，均不照搬）。
 */
import type { IDoneJson } from '../compat/compat-types'
import { findPel, writePath, normalizeTargetValue } from './bindings'

/** timer 动作的载荷（批次 E1） */
export interface ITimerPayload {
  /** 触发周期（毫秒） */
  interval: number
  /** 循环触发（缺省）或单次触发（触发后自动注销） */
  mode?: 'interval' | 'timeout'
  /** 到点后复跑的动作序列（子序列中的 timer/clearTimer 被忽略，防递归成环） */
  actions: IPenAction[]
}

/** 声明式动作（JSON 随画面保存） */
export interface IPenAction {
  type: 'link' | 'navigate' | 'setProps' | 'emit' | 'dialog' | 'js' | 'timer' | 'clearTimer'
  /** link: URL；navigate: 画面 slug；setProps: 目标图元 id；dialog: URL；emit: 事件名；timer/clearTimer: sign（互斥键） */
  target?: string
  /** setProps: {key,value}; js: {code}; dialog/emit: {params}; timer: interval/mode/actions */
  payload?: { key?: string; value?: unknown; code?: string; params?: unknown; interval?: number; mode?: 'interval' | 'timeout'; actions?: IPenAction[] }
  /** 延迟执行（毫秒） */
  timeout?: number
}

/**
 * 定时器注册表（批次 E1）
 *
 * 修正 maotu D-8：maotu 把定时器存 `window["mt-timer"][sign]` 全局单槽、sign 无
 * 唯一性校验（跨流程互踩/误清）；本实现由宿主（MtPreview）持有一份实例，
 * 同 sign 注册先清旧，dispose() 供组件卸载全清。
 */
export class ActionTimerRegistry {
  private timers = new Map<string, { type: 'interval' | 'timeout'; id: number }>()

  get size(): number {
    return this.timers.size
  }

  get(sign: string): { type: 'interval' | 'timeout'; id: number } | undefined {
    return this.timers.get(sign)
  }

  /** 注册；同 sign 先清旧（互斥） */
  set(sign: string, type: 'interval' | 'timeout', id: number): void {
    this.clear(sign)
    this.timers.set(sign, { type, id })
  }

  clear(sign: string): void {
    const t = this.timers.get(sign)
    if (!t) return
    if (t.type === 'interval') clearInterval(t.id)
    else clearTimeout(t.id)
    this.timers.delete(sign)
  }

  /** 全清（组件卸载） */
  dispose(): void {
    for (const sign of [...this.timers.keys()]) this.clear(sign)
  }
}

/** 动作执行上下文 */
export interface ActionContext {
  /** 运行时图元树（就地修改） */
  doneJson: IDoneJson[]
  /** 触发动作的图元（target 缺省时作为 setProps/emit 的默认目标） */
  item?: IDoneJson
  /** 结构化动作上抛通道（宿主经 MtPreview 的 onAction 事件消费） */
  emit: (type: 'onAction', event: { itemId: string; action: IPenAction }) => void
  /** js 动作的执行器（宿主注入；本层不执行任意代码） */
  runJs: (code: string, item: unknown) => void
  /** 定时器注册表（宿主持有，卸载 dispose）；缺省时 timer 动作跳过 */
  timers?: ActionTimerRegistry
}

export interface ActionExecutionResult {
  executed: Array<{ action: IPenAction; deferred: boolean }>
  skipped: Array<{ action: IPenAction; reason: 'unknown-type' | 'missing-payload' | 'no-timer-registry' }>
}

/** execOne 的结果：executed / 载荷缺失跳过 / 无注册表跳过 */
type ExecStatus = 'executed' | 'skipped' | 'skipped-no-registry'

/** 立即执行单个动作 */
function execOne(action: IPenAction, ctx: ActionContext): ExecStatus {
  const itemId = ctx.item?.id ?? ''
  switch (action.type) {
    case 'setProps': {
      const key = action.payload?.key
      if (!key) return 'skipped'
      const target = action.target ? findPel(ctx.doneJson, action.target) : ctx.item
      if (!target) return 'skipped'
      const val = normalizeTargetValue(key, action.payload?.value, target)
      writePath(target, key, val)
      return 'executed'
    }
    case 'js': {
      const code = action.payload?.code
      if (!code) return 'skipped'
      ctx.runJs(code, ctx.item)
      return 'executed'
    }
    case 'emit':
      ctx.emit('onAction', { itemId, action: { ...action, target: action.target ?? itemId } })
      return 'executed'
    case 'link':
    case 'navigate':
    case 'dialog':
      ctx.emit('onAction', { itemId, action })
      return 'executed'
    case 'timer': {
      const reg = ctx.timers
      const interval = action.payload?.interval
      const sign = action.target ?? itemId
      const sub = action.payload?.actions
      if (!reg) return 'skipped-no-registry'
      if (!interval || interval <= 0 || !sub?.length) return 'skipped'
      const mode = action.payload?.mode ?? 'interval'
      // 子序列里的 timer/clearTimer 忽略（防递归成环；嵌套时序用多个顶层 timer 表达）
      const safeSub = sub.filter((a) => a.type !== 'timer' && a.type !== 'clearTimer')
      const fire = () => {
        for (const a of safeSub) execOne(a, ctx)
      }
      if (mode === 'timeout') {
        const id = setTimeout(() => {
          fire()
          reg.clear(sign) // 单次触发后自动注销
        }, interval)
        reg.set(sign, 'timeout', id as unknown as number)
      } else {
        const id = setInterval(fire, interval)
        reg.set(sign, 'interval', id as unknown as number)
      }
      return 'executed'
    }
    case 'clearTimer': {
      ctx.timers?.clear(action.target ?? itemId)
      return 'executed'
    }
    default:
      return 'skipped'
  }
}

/**
 * 按序执行动作数组。timeout>0 的动作安排延迟执行（不阻塞后续动作）；
 * timer 为注册型动作（本步只注册，生效在未来到点，deferred=true）。
 */
export function runPenActions(actions: IPenAction[] | undefined, ctx: ActionContext): ActionExecutionResult {
  const result: ActionExecutionResult = { executed: [], skipped: [] }
  if (!actions?.length) return result
  for (const action of actions) {
    const known =
      action.type === 'setProps' ||
      action.type === 'js' ||
      action.type === 'link' ||
      action.type === 'navigate' ||
      action.type === 'dialog' ||
      action.type === 'emit' ||
      action.type === 'timer' ||
      action.type === 'clearTimer'
    if (!known) {
      result.skipped.push({ action, reason: 'unknown-type' })
      continue
    }
    // timer/clearTimer 是注册型，不走 timeout 延迟通道
    if (action.type !== 'timer' && action.type !== 'clearTimer' && action.timeout && action.timeout > 0) {
      // 延迟原语：不阻塞后续动作
      setTimeout(() => {
        execOne(action, ctx)
      }, action.timeout)
      result.executed.push({ action, deferred: true })
      continue
    }
    const status = execOne(action, ctx)
    if (status === 'executed') {
      result.executed.push({ action, deferred: action.type === 'timer' })
    } else if (status === 'skipped-no-registry') {
      result.skipped.push({ action, reason: 'no-timer-registry' })
    } else {
      result.skipped.push({ action, reason: 'missing-payload' })
    }
  }
  return result
}
