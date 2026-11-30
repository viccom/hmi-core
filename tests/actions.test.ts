import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { runPenActions, type IPenAction } from '../src/data-plane/actions'
import type { IDoneJson } from '../src/compat/compat-types'

/** 批次 B1（meta2d 采纳）：声明式动作表
 *  设计参考 le5le-com/meta2d.js（MIT）PenAction{type,target,payload,timeout}（docs/event.md:80-94）。
 *  边界约定：setProps / js 由库内执行；link / navigate / dialog / emit 结构化上抛宿主（onAction）。 */

function pel(id: string): IDoneJson {
  return {
    id,
    title: id,
    type: 'svg',
    binfo: { left: 0, top: 0, width: 100, height: 100, angle: 0 },
    props: { fill: { title: '填充', type: 'color', val: '#52c41a' }, text: { title: '文本', type: 'input', val: '' } },
    events: [],
  } as unknown as IDoneJson
}

function baseCtx(doc: IDoneJson[]) {
  return {
    doneJson: doc,
    item: doc[0],
    emit: vi.fn(),
    runJs: vi.fn(),
  }
}

describe('B1 动作执行器：库内动作', () => {
  it('setProps：写目标图元属性路径', () => {
    const doc = [pel('p1'), pel('p2')]
    const ctx = baseCtx(doc)
    const actions: IPenAction[] = [
      { type: 'setProps', target: 'p2', payload: { key: 'props.fill.val', value: '#ff0000' } },
    ]
    const r = runPenActions(actions, ctx)
    expect((doc[1] as any).props.fill.val).toBe('#ff0000')
    expect(ctx.emit).not.toHaveBeenCalled()
    expect(r.executed).toHaveLength(1)
    expect(r.executed[0].deferred).toBe(false)
  })

  it('setProps 缺 target → 写触发图元自身', () => {
    const doc = [pel('p1')]
    const ctx = baseCtx(doc)
    runPenActions([{ type: 'setProps', payload: { key: 'props.text.val', value: 'hi' } }], ctx)
    expect((doc[0] as any).props.text.val).toBe('hi')
  })

  it('js：交由注入的 runJs 执行（本层不执行任意代码）', () => {
    const doc = [pel('p1')]
    const ctx = baseCtx(doc)
    runPenActions([{ type: 'js', payload: { code: 'console.log(1)' } }], ctx)
    expect(ctx.runJs).toHaveBeenCalledTimes(1)
    expect(ctx.runJs.mock.calls[0][0]).toBe('console.log(1)')
  })
})

describe('B1 动作执行器：上抛宿主动作', () => {
  it('link / navigate / dialog / emit 均结构化上抛（库不开窗不路由）', () => {
    const doc = [pel('p1')]
    const ctx = baseCtx(doc)
    runPenActions(
      [
        { type: 'link', target: 'https://example.com' },
        { type: 'navigate', target: 'screen-b' },
        { type: 'dialog', target: 'https://panel.example.com', payload: { params: { w: 600 } } },
        { type: 'emit', target: 'open-valve', payload: { params: { id: 7 } } },
      ],
      ctx,
    )
    expect(ctx.emit).toHaveBeenCalledTimes(4)
    expect(ctx.emit.mock.calls[0]).toEqual(['onAction', { itemId: 'p1', action: { type: 'link', target: 'https://example.com' } }])
    expect(ctx.emit.mock.calls[1][1].action.type).toBe('navigate')
    expect(ctx.emit.mock.calls[1][1].action.target).toBe('screen-b')
    expect(ctx.emit.mock.calls[3][1].action.payload?.params).toEqual({ id: 7 })
  })

  it('emit 缺 target → 用图元 id 作事件名兜底', () => {
    const doc = [pel('p1')]
    const ctx = baseCtx(doc)
    runPenActions([{ type: 'emit' }], ctx)
    expect(ctx.emit.mock.calls[0][1].action.target).toBe('p1')
  })
})

describe('B1 动作执行器：timeout 延迟', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('timeout 毫秒后执行（setProps），未到点不执行', () => {
    const doc = [pel('p1')]
    const ctx = baseCtx(doc)
    const r = runPenActions(
      [{ type: 'setProps', target: 'p1', payload: { key: 'props.text.val', value: 'later' }, timeout: 500 }],
      ctx,
    )
    expect(r.executed[0].deferred).toBe(true)
    expect((doc[0] as any).props.text.val).toBe('') // 未到点
    vi.advanceTimersByTime(500)
    expect((doc[0] as any).props.text.val).toBe('later')
  })

  it('timeout 对上抛动作同样生效', () => {
    const doc = [pel('p1')]
    const ctx = baseCtx(doc)
    runPenActions([{ type: 'link', target: 'https://x', timeout: 100 }], ctx)
    expect(ctx.emit).not.toHaveBeenCalled()
    vi.advanceTimersByTime(100)
    expect(ctx.emit).toHaveBeenCalledTimes(1)
  })
})

describe('B1 动作执行器：健壮性', () => {
  it('未知动作类型跳过不抛错', () => {
    const doc = [pel('p1')]
    const ctx = baseCtx(doc)
    const r = runPenActions([{ type: 'mystery' } as unknown as IPenAction], ctx)
    expect(r.executed).toHaveLength(0)
    expect(r.skipped).toHaveLength(1)
  })

  it('空数组返回空结果', () => {
    const r = runPenActions([], baseCtx([pel('p1')]))
    expect(r.executed).toHaveLength(0)
    expect(r.skipped).toHaveLength(0)
  })
})
