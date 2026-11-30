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

/** A3：bind_mapping 白名单式值域映射（maotu 0.6.x WP，bundle:30476-30498） */
describe('bind_mapping 值域映射（白名单语义）', () => {
  function docWithMapping(mapping: Array<{ source: { val: unknown }; target: unknown }>): IDoneJson[] {
    const doc = makeDoc()
    ;(doc[0] as any).binds[0].bind_mapping = mapping.map((m, i) => ({
      id: `m${i}`,
      source: { type: 'input', val: m.source.val },
      target: m.target,
    }))
    return doc
  }

  it('映射命中：值被替换为 target（白名单内）', () => {
    const doc = docWithMapping([{ source: { val: 0 }, target: '停机' }])
    const r = applyPoint(doc, 'dev.cpu', 0)
    expect((doc[0] as any).props.cnt.val).toBe('停机')
    expect(r.direct?.value).toBe('停机')
    expect(r.mappedOut).toHaveLength(0)
  })

  it('映射未命中：整条绑定被跳过（不写属性、不跑 trigger）', () => {
    const doc = docWithMapping([{ source: { val: 0 }, target: '停机' }])
    const r = applyPoint(doc, 'dev.cpu', 91) // 91 既不在白名单，也本该触发 trigger
    expect((doc[0] as any).props.cnt.val).toBe(0) // 未写入
    expect((doc[0] as any).props.fill.val).toBe('#52c41a') // trigger 未执行
    expect(r.changes).toHaveLength(0)
    expect(r.mappedOut).toHaveLength(1)
    expect(r.mappedOut[0].raw).toBe(91)
  })

  it('映射命中后 trigger 的阈值判定基于映射后的值（对齐 maotu WP）', () => {
    // 白名单把 0 映射成 99；trigger 条件是 > 80 → 映射后应命中
    const doc = docWithMapping([{ source: { val: 0 }, target: 99 }])
    const r = applyPoint(doc, 'dev.cpu', 0)
    expect((doc[0] as any).props.fill.val).toBe('#ff4d4f')
    expect(r.changes).toHaveLength(1)
  })

  it('映射表为空时不启用白名单（原值直通）', () => {
    const doc = makeDoc()
    const r = applyPoint(doc, 'dev.cpu', 91)
    expect((doc[0] as any).props.cnt.val).toBe(91)
    expect(r.mappedOut).toHaveLength(0)
    expect(r.changes).toHaveLength(1)
  })

  it('trigger 的 operator 存在但 value 为 null → 视为无条件执行（对齐 maotu WP 门控）', () => {
    const doc = makeDoc()
    ;(doc[0] as any).binds[0].triggers[0].rule = { operator: '>', value: null }
    const r = applyPoint(doc, 'dev.cpu', 10) // 10 不 > 任何阈值，但 value=null 故放行
    expect(r.changes).toHaveLength(1)
  })
})

/** A2（meta2d 采纳）：trigger 状态表语义 + 集合操作符
 *  设计参考 le5le-com/meta2d.js（MIT）Trigger{events[]} 的「按序互斥、首中即停」。 */
describe('A2 trigger 状态表（exclusive）', () => {
  /** 双 trigger 绑定：tg1 命中改 fill 红、tg2 命中改 fill 蓝 */
  function docWithTriggers(exclusive?: boolean, rule1?: Record<string, unknown>, rule2?: Record<string, unknown>) {
    const doc = makeDoc()
    ;(doc[0] as any).binds[0].exclusive = exclusive
    ;(doc[0] as any).binds[0].triggers = [
      {
        id: 'tg1',
        rule: rule1 ?? {},
        action: 'changeAttr',
        change_attr: [{ id: 'ca1', target_id: 'p1', target_attr: 'props.fill.val', target_value: '#f5222d' }],
        custom_code: '',
      },
      {
        id: 'tg2',
        rule: rule2 ?? {},
        action: 'changeAttr',
        change_attr: [{ id: 'ca2', target_id: 'p1', target_attr: 'props.cnt.val', target_value: 777 }],
        custom_code: '',
      },
    ]
    return doc
  }

  it('exclusive 缺省：两个 trigger 独立求值（现有行为回归）', () => {
    const doc = docWithTriggers(undefined, { operator: '>', value: 80 }, { operator: '>', value: 80 })
    const r = applyPoint(doc, 'dev.cpu', 91)
    expect(r.changes).toHaveLength(2)
    expect((doc[0] as any).props.fill.val).toBe('#f5222d')
    expect((doc[0] as any).props.cnt.val).toBe(777)
  })

  it('exclusive=true：首中即停——第一个命中则第二个不执行', () => {
    const doc = docWithTriggers(true, { operator: '>', value: 80 }, { operator: '>', value: 80 })
    const r = applyPoint(doc, 'dev.cpu', 91)
    expect(r.changes).toHaveLength(1)
    expect(r.changes[0].triggerId).toBe('tg1')
    // tg2 未执行：cnt 保持直通写入的 91，未被 tg2 的 777 覆盖
    expect((doc[0] as any).props.cnt.val).toBe(91)
  })

  it('exclusive=true：第一个未命中 → 第二个执行', () => {
    const doc = docWithTriggers(true, { operator: '>', value: 200 }, { operator: '<', value: 200 })
    const r = applyPoint(doc, 'dev.cpu', 91)
    expect(r.changes).toHaveLength(1)
    expect(r.changes[0].triggerId).toBe('tg2')
  })

  it('exclusive=true 且均未命中 → 无变更', () => {
    const doc = docWithTriggers(true, { operator: '>', value: 200 }, { operator: '>', value: 300 })
    const r = applyPoint(doc, 'dev.cpu', 91)
    expect(r.changes).toHaveLength(0)
  })

  it('exclusive=true：无条件 trigger（无 operator）在首位即挡住后续', () => {
    const doc = docWithTriggers(true, undefined, { operator: '>', value: 80 })
    const r = applyPoint(doc, 'dev.cpu', 91)
    expect(r.changes).toHaveLength(1)
    expect(r.changes[0].triggerId).toBe('tg1')
  })
})

describe('A2 集合操作符 in/notIn', () => {
  it('in：subject 在 value 数组中', () => {
    expect(compare('run', 'in', ['run', 'stop'])).toBe(true)
    expect(compare(2, 'in', [1, 2, 3])).toBe(true)
    expect(compare('pause', 'in', ['run', 'stop'])).toBe(false)
    expect(compare(5, 'in', 'not-array')).toBe(false)
    expect(compare(5, 'in', [])).toBe(false)
  })

  it('notIn：与 in 对称', () => {
    expect(compare('pause', 'notIn', ['run', 'stop'])).toBe(true)
    expect(compare('run', 'notIn', ['run', 'stop'])).toBe(false)
    expect(compare(5, 'notIn', 'not-array')).toBe(true)
  })

  it('applyPoint 集成：exclusive + in 组合（状态机场景）', () => {
    const doc = makeDoc()
    ;(doc[0] as any).binds[0].exclusive = true
    ;(doc[0] as any).binds[0].triggers = [
      {
        id: 'tg-run',
        rule: { operator: 'in', value: ['run', 'auto'] },
        action: 'changeAttr',
        change_attr: [{ id: 'ca1', target_id: 'p1', target_attr: 'props.fill.val', target_value: '#52c41a' }],
        custom_code: '',
      },
      {
        id: 'tg-fault',
        rule: { operator: 'in', value: ['fault', 'trip'] },
        action: 'changeAttr',
        change_attr: [{ id: 'ca2', target_id: 'p1', target_attr: 'props.fill.val', target_value: '#f5222d' }],
        custom_code: '',
      },
    ]
    const r1 = applyPoint(doc, 'dev.cpu', 'fault')
    expect(r1.changes).toHaveLength(1)
    expect(r1.changes[0].triggerId).toBe('tg-fault')
    expect((doc[0] as any).props.fill.val).toBe('#f5222d')
    const r2 = applyPoint(doc, 'dev.cpu', 'run')
    expect(r2.changes[0].triggerId).toBe('tg-run')
    expect((doc[0] as any).props.fill.val).toBe('#52c41a')
  })
})
