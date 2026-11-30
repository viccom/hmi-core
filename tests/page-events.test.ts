import { describe, it, expect, vi } from 'vitest'
import {
  dispatchMountedEvents,
  dispatchPageEvents,
  matchMountedEvent,
  matchPageEvent,
  runPageEvent,
} from '../src/data-plane/page-events'
import type { IDoneJson, IDoneJsonEventList } from '../src/compat/compat-types'

function makeDoc(): IDoneJson[] {
  return [
    {
      id: 'p1', title: '泵', type: 'svg',
      binfo: { left: 0, top: 0, width: 100, height: 100, angle: 0 },
      props: {
        fill: { title: '填充', type: 'color', val: '#52c41a' },
        state: { title: '状态', type: 'switch', val: false },
      },
      events: [],
    },
    {
      id: 'p2', title: '阀', type: 'svg',
      binfo: { left: 0, top: 0, width: 100, height: 100, angle: 0 },
      props: {
        fill: { title: '填充', type: 'color', val: '#52c41a' },
      },
      events: [],
    },
  ] as never
}

function pageEvent(over: Partial<IDoneJsonEventList> = {}): IDoneJsonEventList {
  return {
    id: 'pe1',
    type: 'setItemAttrByID',
    action: 'changeAttr',
    change_attr: [{ id: 'ca1', target_id: 'p2', target_attr: 'props.fill.val', target_value: '#ff4d4f' }],
    custom_code: '',
    trigger_rule: {},
    ...over,
  } as IDoneJsonEventList
}

describe('A1 页级事件：setItemAttrByID', () => {
  it('无 trigger_rule → 直接执行 changeAttr', () => {
    const doc = makeDoc()
    const r = runPageEvent(pageEvent(), { id: 'p1', key: 'props.state.val', val: true }, doc)
    expect(r.changes).toHaveLength(1)
    expect((doc[1] as any).props.fill.val).toBe('#ff4d4f')
  })

  it('trigger_rule.trigger_id 不匹配 → 不触发', () => {
    const doc = makeDoc()
    const ev = pageEvent({ trigger_rule: { trigger_id: 'p2', trigger_attr: 'props.state.val' } })
    const r = runPageEvent(ev, { id: 'p1', key: 'props.state.val', val: true }, doc)
    expect(r.changes).toHaveLength(0)
    expect((doc[1] as any).props.fill.val).toBe('#52c41a')
  })

  it('trigger_rule.trigger_attr 不匹配 → 不触发', () => {
    const doc = makeDoc()
    const ev = pageEvent({ trigger_rule: { trigger_id: 'p1', trigger_attr: 'props.other.val' } })
    const r = runPageEvent(ev, { id: 'p1', key: 'props.state.val', val: true }, doc)
    expect(r.changes).toHaveLength(0)
  })

  it('operator "=" 门控：值不符 → 不触发；相符 → 触发', () => {
    const doc = makeDoc()
    const ev = pageEvent({
      trigger_rule: { trigger_id: 'p1', trigger_attr: 'props.state.val', operator: '=', value: true },
    })
    const miss = runPageEvent(ev, { id: 'p1', key: 'props.state.val', val: false }, doc)
    expect(miss.changes).toHaveLength(0)
    const hit = runPageEvent(ev, { id: 'p1', key: 'props.state.val', val: true }, doc)
    expect(hit.changes).toHaveLength(1)
  })

  it('operator "!=" 门控（maotu GP 语义）', () => {
    const doc = makeDoc()
    const ev = pageEvent({
      trigger_rule: { trigger_id: 'p1', trigger_attr: 'props.state.val', operator: '!=', value: true },
    })
    // 值等于 rule.value → 不触发
    expect(runPageEvent(ev, { id: 'p1', key: 'props.state.val', val: true }, doc).changes).toHaveLength(0)
    // 值不等于 → 触发
    expect(runPageEvent(ev, { id: 'p1', key: 'props.state.val', val: false }, doc).changes).toHaveLength(1)
  })

  it('trigger_rule.value 支持 {val} 描述符形态（maotu 页级用法）', () => {
    const doc = makeDoc()
    const ev = pageEvent({
      trigger_rule: {
        trigger_id: 'p1', trigger_attr: 'props.state.val', operator: '=',
        value: { val: true } as never,
      },
    })
    expect(runPageEvent(ev, { id: 'p1', key: 'props.state.val', val: true }, doc).changes).toHaveLength(1)
    expect(runPageEvent(ev, { id: 'p1', key: 'props.state.val', val: false }, doc).changes).toHaveLength(0)
  })

  it('hmi-core 扩展：9 操作符门控（maotu 页级仅实现 = / !=）', () => {
    const doc = makeDoc()
    const ev = pageEvent({
      trigger_rule: { trigger_id: 'p1', trigger_attr: 'props.state.val', operator: '>', value: 10 },
    })
    expect(runPageEvent(ev, { id: 'p1', key: 'props.state.val', val: 20 }, doc).changes).toHaveLength(1)
    expect(runPageEvent(ev, { id: 'p1', key: 'props.state.val', val: 5 }, doc).changes).toHaveLength(0)
  })

  it('customCode 交由宿主执行器执行（本层只收集）', () => {
    const doc = makeDoc()
    const runner = vi.fn()
    const ev = pageEvent({ action: 'customCode', custom_code: 'console.log(1)' })
    const r = runPageEvent(ev, { id: 'p1', key: 'props.state.val', val: true }, doc, runner)
    expect(r.customCodes).toEqual(['console.log(1)'])
    expect(runner).toHaveBeenCalledTimes(1)
    expect(runner.mock.calls[0][1]).toMatchObject({ id: 'p1', key: 'props.state.val' })
  })

  it('dispatchPageEvents 只派发 type=setItemAttrByID 的事件', () => {
    const doc = makeDoc()
    const list = [
      pageEvent({ id: 'a' }),
      pageEvent({ id: 'b', type: 'mounted' }),
    ]
    const rs = dispatchPageEvents(list, { id: 'p1', key: 'props.state.val', val: true }, doc)
    expect(rs).toHaveLength(1)
    expect(rs[0].eventId).toBe('a')
  })

  it('门控不满足时不产生任何变更', () => {
    const doc = makeDoc()
    const ev = pageEvent({ trigger_rule: { trigger_id: 'p2', trigger_attr: 'x' } })
    expect(matchPageEvent(ev, { id: 'p1', key: 'props.state.val', val: true })).toBe(false)
  })
})

describe('A1 页级事件：mounted', () => {
  it('无 trigger_rule → 执行 changeAttr', () => {
    const doc = makeDoc()
    const ev = pageEvent({ id: 'm1', type: 'mounted' })
    const rs = dispatchMountedEvents([ev], doc)
    expect(rs).toHaveLength(1)
    expect((doc[1] as any).props.fill.val).toBe('#ff4d4f')
  })

  it('门控比对的是 trigger_id 图元的 trigger_attr 属性（对齐 maotu Of）', () => {
    const doc = makeDoc()
    const ev = pageEvent({
      id: 'm2', type: 'mounted',
      trigger_rule: { trigger_id: 'p1', trigger_attr: 'props.state.val', operator: '=', value: true },
    })
    // p1.state 为 false → 不满足
    expect(matchMountedEvent(ev, doc)).toBe(false)
    ;(doc[0] as any).props.state.val = true
    expect(matchMountedEvent(ev, doc)).toBe(true)
  })

  it('dispatchMountedEvents 只派发 type=mounted 的事件', () => {
    const doc = makeDoc()
    const rs = dispatchMountedEvents(
      [pageEvent({ id: 'x', type: 'mounted' }), pageEvent({ id: 'y', type: 'setItemAttrByID' })],
      doc
    )
    expect(rs).toHaveLength(1)
    expect(rs[0].eventId).toBe('x')
  })
})
