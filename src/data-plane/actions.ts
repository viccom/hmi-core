/**
 * 声明式动作表执行器（批次 B1，meta2d 采纳）
 *
 * 设计参考 le5le-com/meta2d.js（MIT）PenAction{type, target, payload, timeout}
 * （packages/core/src/models/pen/types.ts:173-179 与 docs/event.md:80-94 的 18 种动作）。
 * hmi-core 首批实现 6 种高频动作。
 *
 * 边界约定（与计划文档一致）：
 * - **库内执行**：`setProps`（写图元属性）、`js`（交由宿主注入的 runJs，本层不执行任意代码）；
 * - **结构化上抛**：`link` / `navigate` / `dialog` / `emit` 通过 ctx.emit('onAction', event)
 *   交宿主消费（window.open / 路由跳转 / 弹窗实现属于宿主 app，内核不做 IO 与导航）。
 *
 * `timeout`（毫秒）为动作的延迟执行原语（meta2d PenAction.timeout 语义），
 * 是库内唯一的时序控制点。
 */
import type { IDoneJson } from '../compat/compat-types'
import { findPel, writePath, normalizeTargetValue } from './bindings'

/** 声明式动作（JSON 随画面保存） */
export interface IPenAction {
  type: 'link' | 'navigate' | 'setProps' | 'emit' | 'dialog' | 'js'
  /** link: URL；navigate: 画面 slug；setProps: 目标图元 id；dialog: URL；emit: 事件名 */
  target?: string
  /** setProps: {key: 属性路径, value}; js: {code}; dialog/emit: {params} */
  payload?: { key?: string; value?: unknown; code?: string; params?: unknown }
  /** 延迟执行（毫秒） */
  timeout?: number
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
}

export interface ActionExecutionResult {
  executed: Array<{ action: IPenAction; deferred: boolean }>
  skipped: Array<{ action: IPenAction; reason: 'unknown-type' | 'missing-payload' }>
}

/** 立即执行单个动作；返回 false 表示类型未知（跳过） */
function execOne(action: IPenAction, ctx: ActionContext): 'executed' | 'skipped' {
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
    default:
      return 'skipped'
  }
}

/**
 * 按序执行动作数组。timeout>0 的动作安排延迟执行（不阻塞后续动作）。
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
      action.type === 'emit'
    if (!known) {
      result.skipped.push({ action, reason: 'unknown-type' })
      continue
    }
    if (action.timeout && action.timeout > 0) {
      // 延迟原语：不阻塞后续动作
      setTimeout(() => {
        execOne(action, ctx)
      }, action.timeout)
      result.executed.push({ action, deferred: true })
      continue
    }
    const status = execOne(action, ctx)
    if (status === 'executed') result.executed.push({ action, deferred: false })
    else result.skipped.push({ action, reason: 'missing-payload' })
  }
  return result
}
