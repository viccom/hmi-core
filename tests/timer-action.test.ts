import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { runPenActions, ActionTimerRegistry, type IPenAction } from '../src/data-plane/actions'
import type { IDoneJson } from '../src/compat/compat-types'

/** 批次 E1（meta2d 采纳）：timer/clearTimer 动作
 *  对应 maotu 事件流 vue_timer_node / vue_clear_timer_node（l6 §4 契约），
 *  并修正 maotu 缺陷：D-8（window["mt-timer"] 全局单槽、sign 无互斥校验 → 互踩）
 *  → 本实现 Registry 按 sign 管理且同 sign 注册先清旧；D-10（递归参数错位）→
 *    不复用递归流程，直接复跑动作序列。
 *  生命周期：Registry 由宿主（MtPreview）持有，组件卸载 dispose() 全清，防泄漏。 */

function pel(id: string): IDoneJson {
  return {
    id,
    title: id,
    type: 'svg',
    binfo: { left: 0, top: 0, width: 100, height: 100, angle: 0 },
    props: { cnt: { title: '计数', type: 'number', val: 0 } },
    events: [],
  } as unknown as IDoneJson
}

describe('E1 ActionTimerRegistry（sign 互斥与清理）', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('同 sign 重复注册 → 先清旧（maotu D-8 修正）', () => {
    const reg = new ActionTimerRegistry()
    const clearSpy = vi.spyOn(global, 'clearInterval')
    reg.set('s1', 'interval', 11)
    reg.set('s1', 'interval', 22)
    expect(clearSpy).toHaveBeenCalledWith(11)
    expect(reg.get('s1')?.id).toBe(22)
    reg.dispose()
  })

  it('dispose 清空全部并调用对应 clear 函数', () => {
    const reg = new ActionTimerRegistry()
    const clearI = vi.spyOn(global, 'clearInterval')
    const clearT = vi.spyOn(global, 'clearTimeout')
    reg.set('a', 'interval', 1)
    reg.set('b', 'timeout', 2)
    reg.dispose()
    expect(clearI).toHaveBeenCalledWith(1)
    expect(clearT).toHaveBeenCalledWith(2)
    expect(reg.size).toBe(0)
  })
})

describe('E1 timer 动作（runPenActions 集成）', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  function ctxWith(reg: ActionTimerRegistry, doc: IDoneJson[]) {
    return {
      doneJson: doc,
      item: doc[0],
      emit: vi.fn(),
      runJs: vi.fn(),
      timers: reg,
    }
  }

  it('interval 模式：按周期复跑动作序列（属性累加可见）', () => {
    const doc = [pel('p1')]
    const reg = new ActionTimerRegistry()
    // 每周期把 cnt 加 1：用 js 动作读写（runJs 是 mock，改用 setProps 序列固定值验证复跑次数）
    let runs = 0
    const actions: IPenAction[] = [
      { type: 'timer', target: 'tick', payload: { interval: 100, mode: 'interval', actions: [{ type: 'js', payload: { code: 'tick()' } }] } },
    ]
    const ctx = ctxWith(reg, doc)
    ;(ctx.runJs as ReturnType<typeof vi.fn>).mockImplementation(() => {
      runs += 1
    })
    const r = runPenActions(actions, ctx)
    expect(r.executed).toHaveLength(1)
    expect(r.executed[0].deferred).toBe(true) // timer 注册即返回，不阻塞

    vi.advanceTimersByTime(100)
    expect(runs).toBe(1)
    vi.advanceTimersByTime(100)
    expect(runs).toBe(2)
    vi.advanceTimersByTime(300)
    expect(runs).toBe(5)
    reg.dispose()
    vi.advanceTimersByTime(500)
    expect(runs).toBe(5) // dispose 后停
  })

  it('timeout 模式：单次触发后自动注销', () => {
    const doc = [pel('p1')]
    const reg = new ActionTimerRegistry()
    const actions: IPenAction[] = [
      { type: 'timer', target: 'once', payload: { interval: 200, mode: 'timeout', actions: [{ type: 'setProps', target: 'p1', payload: { key: 'props.cnt.val', value: 9 } }] } },
    ]
    const ctx = ctxWith(reg, doc)
    runPenActions(actions, ctx)
    expect(reg.get('once')).toBeDefined()
    vi.advanceTimersByTime(200)
    expect((doc[0] as any).props.cnt.val).toBe(9)
    expect(reg.get('once')).toBeUndefined() // 单次触发后注销
  })

  it('clearTimer：按 sign 停止', () => {
    const doc = [pel('p1')]
    const reg = new ActionTimerRegistry()
    let runs = 0
    const ctx = ctxWith(reg, doc)
    ;(ctx.runJs as ReturnType<typeof vi.fn>).mockImplementation(() => {
      runs += 1
    })
    runPenActions([
      { type: 'timer', target: 't', payload: { interval: 100, mode: 'interval', actions: [{ type: 'js', payload: { code: 'tick()' } }] } },
    ], ctx)
    vi.advanceTimersByTime(100)
    expect(runs).toBe(1)
    runPenActions([{ type: 'clearTimer', target: 't' }], ctx)
    expect(reg.get('t')).toBeUndefined()
    vi.advanceTimersByTime(500)
    expect(runs).toBe(1)
  })

  it('无 timers 注册表（ctx 未传）→ timer 动作跳过不抛错', () => {
    const doc = [pel('p1')]
    const r = runPenActions(
      [{ type: 'timer', target: 'x', payload: { interval: 100, mode: 'interval', actions: [] } }],
      { doneJson: doc, emit: vi.fn(), runJs: vi.fn() },
    )
    expect(r.skipped).toHaveLength(1)
    expect(r.skipped[0].reason).toBe('no-timer-registry')
  })

  it('payload 缺 actions/interval → 跳过', () => {
    const reg = new ActionTimerRegistry()
    const r = runPenActions(
      [{ type: 'timer', target: 'x' }],
      { doneJson: [pel('p1')], emit: vi.fn(), runJs: vi.fn(), timers: reg },
    )
    expect(r.skipped).toHaveLength(1)
    expect(r.skipped[0].reason).toBe('missing-payload')
    reg.dispose()
  })
})
