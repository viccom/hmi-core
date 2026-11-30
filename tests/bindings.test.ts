import { describe, it, expect } from 'vitest'
import { applyPoint, compare, normalizeTargetValue, readPath, writePath, findPel } from '../src/data-plane/bindings'
import type { IDoneJson } from '../src/compat/compat-types'

function makeDoc(): IDoneJson[] {
  return [{
    id: 'p1', title: '泵', type: 'svg',
    binfo: { left: 0, top: 0, width: 100, height: 100, angle: 0 },
    props: {
      fill: { title: '填充', type: 'color', val: '#52c41a' },
      cnt: { title: '计数', type: 'number', val: 0 },
      alarm: { title: '告警', type: 'switch', val: false },
    },
    events: [],
    binds: [{
      id: 'b1', pel_id: 'p1', bind_id: 'dev.cpu', bind_name: 'CPU', bind_attr: 'props.cnt.val',
      bind_mapping: [],
      triggers: [{
        id: 'tg1',
        rule: { operator: '>', value: 80 },
        action: 'changeAttr',
        change_attr: [{ id: 'ca1', target_id: 'p1', target_attr: 'props.fill.val', target_value: '#ff4d4f' }],
        custom_code: '',
      }],
    }],
  }] as never
}

describe('binds 求值器：两通道', () => {
  it('通道1 连续量直通：值原样写入 bind_attr（L5 C 项语义）', () => {
    const doc = makeDoc()
    const r = applyPoint(doc, 'dev.cpu', 50)
    expect((doc[0] as any).props.cnt.val).toBe(50)
    expect(r.direct?.value).toBe(50)
    expect(r.changes).toHaveLength(0) // 未触发 trigger
  })

  it('通道2 trigger 求值：超阈值 → changeAttr（L5 B 项语义）', () => {
    const doc = makeDoc()
    const r = applyPoint(doc, 'dev.cpu', 91)
    expect((doc[0] as any).props.fill.val).toBe('#ff4d4f')
    expect(r.changes).toHaveLength(1)
    expect(r.changes[0].triggerId).toBe('tg1')
  })

  it('布尔 target_value 按描述符归一（修正 maotu 字符串化恒真缺陷）', () => {
    const doc = makeDoc()
    ;(doc[0] as any).binds[0].triggers[0].change_attr = [
      { id: 'ca2', target_id: 'p1', target_attr: 'props.alarm.val', target_value: 'false' },
    ]
    applyPoint(doc, 'dev.cpu', 91)
    expect((doc[0] as any).props.alarm.val).toBe(false)
  })

  it('9 种比较运算（0.3.1 仅 4 种）', () => {
    expect(compare(5, '>=', 5)).toBe(true)
    expect(compare(5, '<=', 5)).toBe(true)
    expect(compare(5, 'range', [1, 9])).toBe(true)
    expect(compare('hello world', 'includes', 'world')).toBe(true)
    expect(compare('hello', 'excludes', 'xyz')).toBe(true)
    expect(compare(5, 'unknown', 5)).toBe(false)
  })

  it('点分路径读写 + group children 递归查找', () => {
    const obj: Record<string, unknown> = { a: { b: 1 } }
    expect(readPath(obj, 'a.b')).toBe(1)
    expect(writePath(obj, 'a.c', 2)).toBe(true)
    expect(readPath(obj, 'a.c')).toBe(2)
    const group = { ...makeDoc()[0], id: 'g1', children: [{ ...makeDoc()[0], id: 'child1' }] } as IDoneJson
    expect(findPel([group], 'child1')?.id).toBe('child1')
  })
})
