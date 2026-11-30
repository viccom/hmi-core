import { describe, it, expect } from 'vitest'
import { remapItemIds, objectDeepClone } from '../src/components/mt-edit/utils/index'
import type { IDoneJson } from '../src/compat/compat-types'

/**
 * 审查 M1/M3（review-2026-12-01）：粘贴只重生成 f.id，binds[].pel_id、trigger/event 的
 * target_id / trigger_id 仍指向原图元——粘贴出来的泵不会随自己的绑定变色，反而去改原泵；
 * events/binds 的自身 id 还与原图元重复。
 */
const pel = (id: string, extra: Partial<IDoneJson> = {}): IDoneJson =>
  ({
    id, title: id, type: 'svg', tag: 'ah-pump',
    binfo: { left: 0, top: 0, width: 10, height: 10, angle: 0 },
    props: {}, events: [], ports: [], resize: true, rotate: true, lock: false, active: false, hide: false,
    common_animations: { val: '', delay: '', speed: '', repeat: '' },
    ...extra,
  }) as IDoneJson

/** 一个「把自己和兄弟 p2 都引用了个遍」的图元 */
function heavilyLinked(id: string, sibling: string): IDoneJson {
  return pel(id, {
    events: [{
      id: 'ev1', type: 'click', action: 'changeAttr', custom_code: '',
      trigger_rule: { trigger_id: id, trigger_attr: 'props.fill.val', operator: '=', value: 'red' },
      change_attr: [{ id: 'ca1', target_id: sibling, target_attr: 'props.fill.val', target_value: '#f00' }],
      actions: [{ type: 'setProps', target: sibling, payload: { key: 'props.fill.val', value: '#0f0' } }],
    }] as never,
    binds: [{
      id: 'b1', pel_id: id, bind_id: 'dev.flow', bind_name: 'f', bind_attr: 'props.fill.val', bind_mapping: [],
      triggers: [{ id: 't1', rule: { trigger_id: sibling, trigger_attr: 'props.cnt.val', operator: '>', value: 80 },
        action: 'changeAttr', custom_code: '', change_attr: [{ id: 'tc1', target_id: id, target_attr: 'props.fill.val', target_value: '#f00' }] }],
    }],
  })
}
const ids = (list: IDoneJson[]): string[] => list.flatMap((i) => [i.id, ...ids(i.children ?? [])])

describe('M1 remapItemIds：重编号并同步全部引用', () => {
  it('新 id 唯一且不与原 id 相同；输入的其它图元不被改动', () => {
    const src = [heavilyLinked('p1', 'p2'), heavilyLinked('p2', 'p1')]
    const copy = objectDeepClone(src) as IDoneJson[]
    const out = remapItemIds(copy)
    expect(new Set(ids(out)).size).toBe(2)
    for (const old of ['p1', 'p2']) expect(ids(out)).not.toContain(old)
    expect(ids(src)).toEqual(['p1', 'p2']) // 原件不动（调用方负责传克隆）
    expect(out).toBe(copy)                  // 就地修改并返回同一数组
  })

  it('binds.pel_id 指向新图元自己', () => {
    const [a] = remapItemIds(objectDeepClone([heavilyLinked('p1', 'p2')]) as IDoneJson[])
    expect(a.binds![0].pel_id).toBe(a.id)
  })

  it('事件：change_attr.target_id / trigger_rule.trigger_id / 动作 setProps.target 都同步到新 id', () => {
    const [a, b] = remapItemIds(objectDeepClone([heavilyLinked('p1', 'p2'), heavilyLinked('p2', 'p1')]) as IDoneJson[])
    const ev = a.events![0]
    expect(ev.change_attr![0].target_id).toBe(b.id)
    expect(ev.trigger_rule.trigger_id).toBe(a.id)
    expect((ev.actions![0] as { target?: string }).target).toBe(b.id)
  })

  it('绑定触发器：rule.trigger_id / change_attr.target_id 都同步', () => {
    const [a, b] = remapItemIds(objectDeepClone([heavilyLinked('p1', 'p2'), heavilyLinked('p2', 'p1')]) as IDoneJson[])
    const t = a.binds![0].triggers![0]
    expect(t.rule.trigger_id).toBe(b.id)
    expect(t.change_attr![0].target_id).toBe(a.id)
  })

  it('events / binds / triggers / change_attr 的自身 id 全部重新生成（不与原件重复）', () => {
    const [a] = remapItemIds(objectDeepClone([heavilyLinked('p1', 'p2')]) as IDoneJson[])
    const old = ['ev1', 'ca1', 'b1', 't1', 'tc1']
    const now = [a.events![0].id, a.events![0].change_attr![0].id, a.binds![0].id, a.binds![0].triggers![0].id, a.binds![0].triggers![0].change_attr![0].id]
    expect(new Set(now).size).toBe(5)
    for (const o of old) expect(now).not.toContain(o)
  })

  it('group 递归：子图元重编号，子图元之间与对外的引用都同步', () => {
    const src = [{ ...pel('g1', { type: 'group' }), children: [heavilyLinked('c1', 'c2'), heavilyLinked('c2', 'p9')] } as IDoneJson, pel('p9')]
    const out = remapItemIds(objectDeepClone(src) as IDoneJson[])
    const g = out[0], c1 = g.children![0], c2 = g.children![1], p9 = out[1]
    expect(c1.id).not.toBe('c1'); expect(c2.id).not.toBe('c2'); expect(p9.id).not.toBe('p9')
    expect(c1.events![0].change_attr![0].target_id).toBe(c2.id)
    expect(c2.events![0].change_attr![0].target_id).toBe(p9.id) // 子图元引用组外的一并粘贴的图元
    expect(c1.binds![0].pel_id).toBe(c1.id)
  })

  it('引用了不在本次重编号范围内的图元（如画布上已有的）→ 保持原样', () => {
    const [a] = remapItemIds(objectDeepClone([heavilyLinked('p1', 'outside')]) as IDoneJson[])
    expect(a.events![0].change_attr![0].target_id).toBe('outside')
  })

  it('idOf 可定制（组合模板展开沿用「原id-随机串」的约定）', () => {
    const [a] = remapItemIds(objectDeepClone([heavilyLinked('c1', 'x')]) as IDoneJson[], (item) => `${item.id}-${Math.random().toString(36).slice(2, 8)}`)
    expect(a.id).toMatch(/^c1-[a-z0-9]{6}$/)
    expect(a.binds![0].pel_id).toBe(a.id)
  })

  it('无 events/binds 的图元也能处理', () => {
    const [a] = remapItemIds(objectDeepClone([pel('q')]) as IDoneJson[])
    expect(a.id).not.toBe('q')
  })
})
