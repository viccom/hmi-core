import { describe, it, expect, vi } from 'vitest'
import { runItemEvent, runItemEvents, windowRuntime, type ItemEventRuntime } from '../src/data-plane/item-events'
import { eventToVOn } from '../src/components/mt-edit/utils/index'
import type { IDoneJson, IDoneJsonEventList } from '../src/compat/compat-types'

/**
 * 审查 H2（review-2026-12-01）：事件处理代码此前由字符串拼接生成再 new Function——
 * target_value 含单引号/换行即语法错误、整条事件静默失效，且值可越出字面量执行任意代码。
 * 修复后：门控与属性更改走结构化解释器（值按原样传递），只有 custom_code 本身进 new Function。
 */
const pel = (events: IDoneJsonEventList[]): IDoneJson =>
  ({ id: 'p1', title: '泵', type: 'svg', binfo: { left: 0, top: 0, width: 1, height: 1, angle: 0 }, props: {}, events }) as never

const ev = (over: Partial<IDoneJsonEventList> = {}): IDoneJsonEventList =>
  ({ id: 'e1', type: 'click', action: 'changeAttr', change_attr: [], custom_code: '', trigger_rule: {}, ...over }) as IDoneJsonEventList
const ca = (target_value: unknown, target_attr = 'props.text.val', target_id = 'p2') =>
  ({ id: 'c1', target_id, target_attr, target_value }) as never

function runtime(over: Partial<ItemEventRuntime> = {}) {
  const setItemAttr = vi.fn()
  const getItemAttr = vi.fn(() => 0)
  const runCustomCode = vi.fn()
  const runActions = vi.fn()
  const rt: ItemEventRuntime = { setItemAttr, getItemAttr, compare: (a, op, b) => String(a) === String(b) || (op === '>' && Number(a) > Number(b)), runCustomCode, runActions, ...over }
  return { rt, setItemAttr, getItemAttr, runCustomCode, runActions }
}

describe('H2 图元事件解释器：值按原样传递', () => {
  it('字符串含单引号 / 换行 / 代码片段 —— 原样作为参数，不再变成源码', () => {
    for (const v of ["it's", 'a\nb', "x'); __pwn(); ('", '#ff0000', 'primary']) {
      const { rt, setItemAttr } = runtime()
      runItemEvent(ev({ change_attr: [ca(v)] }), pel([]), [], rt)
      expect(setItemAttr).toHaveBeenCalledWith('p2', 'props.text.val', v)
    }
  })

  it('数字 / 布尔保持原类型', () => {
    const { rt, setItemAttr } = runtime()
    runItemEvent(ev({ change_attr: [ca(80), ca(false, 'props.alarm.val')] }), pel([]), [], rt)
    expect(setItemAttr.mock.calls).toEqual([['p2', 'props.text.val', 80], ['p2', 'props.alarm.val', false]])
  })

  it('条目缺 target_id / target_attr / target_value 时跳过该条，不影响其余条目', () => {
    const { rt, setItemAttr } = runtime()
    runItemEvent(ev({ change_attr: [ca(undefined), { id: 'c', target_id: 'p2', target_attr: 'props.a.val' } as never, ca('ok')] }), pel([]), [], rt)
    expect(setItemAttr.mock.calls).toEqual([['p2', 'props.text.val', 'ok']])
  })
})

describe('H2 门控（trigger_rule）', () => {
  const rule = { trigger_id: 'p9', trigger_attr: 'props.cnt.val', operator: '>', value: 10 } as never

  it('规则不全（缺任一字段）→ 无条件执行', () => {
    for (const partial of [{}, { trigger_id: 'p9' }, { trigger_id: 'p9', trigger_attr: 'a', operator: '>' }]) {
      const { rt, setItemAttr } = runtime()
      runItemEvent(ev({ change_attr: [ca('x')], trigger_rule: partial as never }), pel([]), [], rt)
      expect(setItemAttr).toHaveBeenCalledTimes(1)
    }
  })

  it('规则完整且不满足 → 不执行；满足 → 执行；比较对象取自 getItemAttr(trigger_id, trigger_attr)', () => {
    const r1 = runtime(); r1.getItemAttr.mockReturnValue(5)
    runItemEvent(ev({ change_attr: [ca('x')], trigger_rule: rule }), pel([]), [], r1.rt)
    expect(r1.setItemAttr).not.toHaveBeenCalled()
    const r2 = runtime(); r2.getItemAttr.mockReturnValue(50)
    runItemEvent(ev({ change_attr: [ca('x')], trigger_rule: rule }), pel([]), [], r2.rt)
    expect(r2.getItemAttr).toHaveBeenCalledWith('p9', 'props.cnt.val')
    expect(r2.setItemAttr).toHaveBeenCalledWith('p2', 'props.text.val', 'x')
  })

  it('customCode 同样受门控', () => {
    const r1 = runtime(); r1.getItemAttr.mockReturnValue(5)
    runItemEvent(ev({ action: 'customCode', custom_code: 'doIt()', trigger_rule: rule }), pel([]), ['arg'], r1.rt)
    expect(r1.runCustomCode).not.toHaveBeenCalled()
    const r2 = runtime(); r2.getItemAttr.mockReturnValue(50)
    const item = pel([])
    runItemEvent(ev({ action: 'customCode', custom_code: 'doIt()', trigger_rule: rule }), item, ['arg'], r2.rt)
    expect(r2.runCustomCode).toHaveBeenCalledWith('doIt()', item, ['arg'])
  })
})

describe('H2 动作表与多事件', () => {
  it('change_attr 为空时动作表仍执行（且不受门控限制，与既有语义一致）', () => {
    const { rt, runActions } = runtime()
    runItemEvent(ev({ actions: [{ type: 'navigate', target: 'b' } as never], trigger_rule: { trigger_id: 'x', trigger_attr: 'y', operator: '=', value: 1 } as never }), pel([]), [], rt)
    expect(runActions).toHaveBeenCalledWith('p1', 'e1')
  })

  it('同类型多条事件按数组顺序依次执行', () => {
    const { rt, setItemAttr } = runtime()
    const order: string[] = []
    rt.setItemAttr = (...a) => { order.push(String(a[2])); return }
    runItemEvents([ev({ id: 'a', change_attr: [ca('first')] }), ev({ id: 'b', change_attr: [ca('second')] })], pel([]), [], rt)
    expect(order).toEqual(['first', 'second'])
  })

  it('一条事件抛错不影响同类型后续事件（错误上抛给事件系统前先隔离）', () => {
    const { rt, setItemAttr } = runtime()
    const err = vi.spyOn(console, 'error').mockImplementation(() => {})
    rt.setItemAttr = (...a) => { if (a[2] === 'boom') throw new Error('boom'); setItemAttr(...a); return }
    runItemEvents([ev({ id: 'a', change_attr: [ca('boom')] }), ev({ id: 'b', change_attr: [ca('after')] })], pel([]), [], rt)
    expect(setItemAttr).toHaveBeenCalledWith('p2', 'props.text.val', 'after')
    expect(err).toHaveBeenCalledTimes(1)
    err.mockRestore()
  })
})

describe('H2 eventToVOn：不再生成源码', () => {
  it('返回以 DOM 事件名为键的处理函数（focus→focusin），执行时走注入的运行时', () => {
    const { rt, setItemAttr } = runtime()
    const on = eventToVOn(pel([ev({ type: 'focus', change_attr: [ca("it's ok")] })]), rt) as Record<string, (...a: unknown[]) => void>
    expect(Object.keys(on)).toEqual(['focusin'])
    on.focusin()
    expect(setItemAttr).toHaveBeenCalledWith('p2', 'props.text.val', "it's ok")
  })

  it('未注入运行时时回退到 window 全局（$setItemAttrByID 等），含单引号的值照常生效', () => {
    const g = globalThis as Record<string, unknown>
    const calls: unknown[][] = []
    const backup = { a: g.$setItemAttrByID, b: g.$getItemAttrByID, c: g.$previewCompareVal }
    g.$setItemAttrByID = (...a: unknown[]) => { calls.push(a) }
    g.$getItemAttrByID = () => 0
    g.$previewCompareVal = () => true
    try {
      const on = eventToVOn(pel([ev({ change_attr: [ca("it's")] })])) as Record<string, () => void>
      on.click()
      expect(calls).toEqual([['p2', 'props.text.val', "it's"]])
    } finally {
      g.$setItemAttrByID = backup.a; g.$getItemAttrByID = backup.b; g.$previewCompareVal = backup.c
    }
  })

  it('无事件的图元返回空对象', () => {
    expect(eventToVOn(pel([]))).toEqual({})
  })

  it('windowRuntime：全局缺失时不抛错', () => {
    const g = globalThis as Record<string, unknown>
    const had = '$setItemAttrByID' in g
    const backup = g.$setItemAttrByID
    delete g.$setItemAttrByID
    try { expect(() => windowRuntime().setItemAttr('a', 'b', 1)).not.toThrow() }
    finally { if (had) g.$setItemAttrByID = backup }
  })
})
