/**
 * 图元事件解释器（审查 H2，review-2026-12-01）
 *
 * 此前 `eventToVOn` 把 target_value / custom_code / trigger_rule.value 直接拼进 JS 源码串
 * 再 `new Function`（0.3.1 继承的写法）。后果：
 *   - 值里含单引号或换行（如 "it's"）→ 整段代码语法错误，该图元该类型的全部事件静默失效；
 *   - 0.3.1 对字符串值不加引号 → 字符串被当成 JS 表达式求值（`primary` → ReferenceError）；
 *   - 值可越出字面量执行任意代码（与 customCode 既定能力重叠，但不可审计）。
 *
 * 现在门控与「属性更改」走结构化解释：值按原样作为参数传递，只有 custom_code 本身进
 * `new Function`（既定语义，保留）。运行时通过 ItemEventRuntime 注入——MtPreview 提供
 * 实例绑定的实现（多实例互不串扰），未注入时回退到 window 全局（$setItemAttrByID 等）。
 *
 * 这是原创实现，不含反编译代码。
 */
import type { InjectionKey, Ref } from 'vue'
import type { IDoneJson, IDoneJsonEventList } from '../compat/compat-types'
import { compare } from './bindings'

/** MtPreview → render-core 注入实例运行时的键（多实例互不串扰，审查 H4） */
export const ITEM_EVENT_RUNTIME: InjectionKey<Ref<ItemEventRuntime>> = Symbol('hmi-core:itemEventRuntime')

/** 图元事件运行所需的最小能力集 */
export interface ItemEventRuntime {
  /** 读图元属性（对应 $getItemAttrByID） */
  getItemAttr: (id: string, path: string) => unknown
  /** 写图元属性（对应 $setItemAttrByID）；值按原样传递 */
  setItemAttr: (id: string, path: string, val: unknown) => unknown
  /** 门控比较（对应 $previewCompareVal） */
  compare: (a: unknown, op: string, b: unknown) => boolean
  /** 执行自定义代码：`new Function('$item_info', '$args', code)(item, args)` 的既定语义 */
  runCustomCode: (code: string, item: IDoneJson | undefined, args: unknown[]) => void
  /** 声明式动作表入口（对应 $mtRunActions）；可选 */
  runActions?: (itemId: string, eventId: string) => void
}

/** 门控条件是否「配置完整」：缺任一字段即视为无条件执行（对齐 maotu / 0.3.1） */
function isRuleComplete(rule: IDoneJsonEventList['trigger_rule'] | undefined): boolean {
  return Boolean(rule && rule.trigger_id && rule.trigger_attr && rule.value !== undefined && rule.operator)
}

/**
 * 执行单条图元事件。返回门控是否通过（无门控时为 true）。
 * 运行时错误向上抛出，由 runItemEvents 逐事件隔离。
 */
export function runItemEvent(
  event: IDoneJsonEventList,
  item: IDoneJson | undefined,
  args: unknown[],
  rt: ItemEventRuntime,
): boolean {
  const rule = event.trigger_rule
  let passed = true
  if (isRuleComplete(rule) && rule) {
    passed = rt.compare(rt.getItemAttr(rule.trigger_id!, rule.trigger_attr!), rule.operator!, rule.value)
  }
  if (passed) {
    if (event.action === 'changeAttr') {
      for (const ca of event.change_attr ?? []) {
        if (!ca.target_id || !ca.target_attr || ca.target_value === undefined) continue
        rt.setItemAttr(ca.target_id, ca.target_attr, ca.target_value)
      }
    } else if (event.action === 'customCode') {
      if (event.custom_code) rt.runCustomCode(event.custom_code, item, args)
    }
  }
  // 声明式动作表与 action 字段并列执行，不受门控限制（既有语义）
  if (event.actions?.length) rt.runActions?.(item?.id ?? '', event.id)
  return passed
}

/** 按顺序执行同一 DOM 事件下的多条图元事件；单条出错只记录，不阻断后续 */
export function runItemEvents(
  events: IDoneJsonEventList[],
  item: IDoneJson | undefined,
  args: unknown[],
  rt: ItemEventRuntime,
): void {
  for (const event of events) {
    try {
      runItemEvent(event, item, args, rt)
    } catch (err) {
      console.error('[hmi-core] 图元事件执行失败', event.id, err)
    }
  }
}

/** 什么都不做的运行时：缩略图等「只渲染不执行」的实例用（审查 H4） */
export function noopRuntime(): ItemEventRuntime {
  const noop = () => undefined
  return { getItemAttr: () => undefined, setItemAttr: noop, compare: () => false, runCustomCode: noop, runActions: noop }
}

/**
 * 基于 window 全局的运行时（未注入实例运行时时的回退，兼容既有 custom_code 写法：
 * 用户代码里直接写 `$setItemAttrByID(...)` / `$previewCompareVal(...)` / `$mtEventCallBack(...)`）。
 * 全局在调用时才解析（晚绑定）；缺失时不抛错。
 */
export function windowRuntime(): ItemEventRuntime {
  const g = () => globalThis as unknown as Record<string, any>
  return {
    getItemAttr: (id, path) => (typeof g().$getItemAttrByID === 'function' ? g().$getItemAttrByID(id, path) : undefined),
    setItemAttr: (id, path, val) => (typeof g().$setItemAttrByID === 'function' ? g().$setItemAttrByID(id, path, val) : undefined),
    compare: (a, op, b) =>
      typeof g().$previewCompareVal === 'function' ? g().$previewCompareVal(a, op, b) : compare(a, op, b),
    runCustomCode: (code, item, args) => {
      // eslint-disable-next-line no-new-func
      new Function('$item_info', '$args', code)(item, args)
    },
    runActions: (itemId, eventId) => g().$mtRunActions?.(itemId, eventId),
  }
}
