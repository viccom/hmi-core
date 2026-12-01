import { describe, it, expect, vi } from 'vitest'
import { reactive, readonly } from 'vue'
import { applyPoint, writePath } from '../src/data-plane/bindings'

/**
 * 第二次审查 M5 / M6 / L12（review-2026-12-01-b）：
 *
 * M5  `writePath` 在冻结/只读目标上**抛 TypeError**（穿透 SSE 数据链），或**返回 true 但没写**。
 *     契约是「返回是否成功」，必须两者都收敛为 false。
 * M6  trigger 的 change_attr 目标不存在时回退写「承载 bind 的图元自身」，且 changes 报错 pelId。
 *     maotu 的 setItemAttr 对不存在 id 返回 {status:false} 不写；本仓其它执行器也是「找不到就跳过」。
 * L12 `writePath` 被拒时 `result.direct` 仍无条件记录，报告与事实不符。
 */
const frozenItem = () => ({ id: 'p1', props: Object.freeze({}), binds: [] as any[] })

describe('M5 writePath：不可写目标一律返回 false，不抛异常', () => {
  it('冻结对象（顶层 / 嵌套）', () => {
    expect(writePath(Object.freeze({}), 'x.y', 1)).toBe(false)
    // 浅冻结的嵌套对象本身可写（符合 JS 语义）：只有真正冻结的那层才失败
    const deep = Object.freeze({ a: Object.freeze({}) })
    expect(writePath(deep, 'a.b', 1)).toBe(false)
    expect(writePath(Object.seal({ a: {} }), 'n.k', 1)).toBe(false)
  })

  it('Vue readonly 代理（返回 true 但实际没写 → 必须改判 false）', () => {
    const ro = readonly({ a: {} })
    expect(writePath(ro, 'a.b', 1)).toBe(false)
    expect((ro as any).a.b).toBeUndefined()
  })

  it('Vue reactive 正常写入仍返回 true', () => {
    const r = reactive({ a: {} })
    expect(writePath(r, 'a.b', 2)).toBe(true)
    expect((r as any).a.b).toBe(2)
  })

  it('applyPoint 遇到不可写文档不再抛穿（一个坏绑定不影响整帧）', () => {
    const doc: any[] = [{ id: 'p1', props: Object.freeze({}), binds: [
      { id: 'b', pel_id: 'p1', bind_id: 'dev.f', bind_name: 'f', bind_attr: 'props.x.val', bind_mapping: [], triggers: [] },
      { id: 'b2', pel_id: 'p1', bind_id: 'dev.g', bind_name: 'g', bind_attr: 'props.y.val', bind_mapping: [], triggers: [] },
    ] }]
    expect(() => applyPoint(doc, 'dev.f', 1)).not.toThrow()
  })
})

describe('M6 trigger 的 change_attr 目标不存在：跳过，不写别的图元', () => {
  const mkDoc = () => [{
    id: 'p1',
    props: { fill: { title: 'f', type: 'color', val: '#000' } },
    binds: [{
      id: 'b', pel_id: 'p1', bind_id: 'dev.x', bind_name: 'x', bind_attr: '', bind_mapping: [],
      triggers: [{ id: 't', rule: { operator: '>', value: 10 }, action: 'changeAttr', custom_code: '',
        change_attr: [{ id: 'ca', target_id: 'DELETED_ID', target_attr: 'props.fill.val', target_value: '#f00' }] }],
    }],
  }]

  it('不写承载 bind 的图元，changes 不报假 pelId', () => {
    const doc: any = mkDoc()
    const res = applyPoint(doc, 'dev.x', 50)
    expect(doc[0].props.fill.val).toBe('#000')
    expect(res.changes).toEqual([])
  })

  it('目标存在时仍正常写入（修复不放宽主路径）', () => {
    const doc: any = [mkDoc()[0], { id: 'p2', props: { fill: { title: 'f', type: 'color', val: '#000' } } }]
    doc[0].binds[0].triggers[0].change_attr[0].target_id = 'p2'
    const res = applyPoint(doc, 'dev.x', 50)
    expect(doc[1].props.fill.val).toBe('#f00')
    expect(res.changes).toHaveLength(1)
    expect(res.changes[0].pelId).toBe('p2')
  })
})

describe('L12 直写被拒时不报成功', () => {
  it('bind_attr 含禁止段 → direct 不记录，实际无污染', () => {
    const doc: any[] = [{ id: 'p1', props: {}, binds: [{ id: 'b', pel_id: 'p1', bind_id: 'dev.x', bind_name: 'x', bind_attr: '__proto__.zzz', bind_mapping: [], triggers: [] }] }]
    const res = applyPoint(doc, 'dev.x', 1)
    expect(res.direct).toBeUndefined()
    expect(({} as any).zzz).toBeUndefined()
  })
})
