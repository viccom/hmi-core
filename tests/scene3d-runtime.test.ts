import { describe, it, expect } from 'vitest'
import {
  boundFieldsOf,
  boundDevsOf,
  bindingsForField,
  devIdOfField,
  evalBinding,
  evalPointToBindings,
  prioToHighlightHex,
  resolveEventAction,
  evalEventAction,
  defaultFieldPolicy,
} from '../src/scene3d/runtime'
import type { SceneBinding, SceneDoc, SceneEventRule } from '../src/scene3d/scene-doc'

/**
 * B1 求值运行时回归：纯函数决策（不碰 three）；field/nav 语义为注入谓词。
 */
const doc = (bindings: SceneBinding[], events: SceneEventRule[] = []): SceneDoc =>
  ({
    $schema: 'agent-hmi.scene3d/1',
    meta: { name: 'n', group: '', unit_m: 1, home: { pos: [0, 0, 0], target: [0, 0, 0] } },
    nodes: [], links: [], bindings, events,
  }) as unknown as SceneDoc

const b = (over: Partial<SceneBinding>): SceneBinding =>
  ({ id: 'b1', targetBid: 'bid1', field: 'dev1.power', devId: 'dev1', kind: 'color', config: {}, ...over }) as SceneBinding

describe('订阅面（boundFieldsOf / boundDevsOf）', () => {
  it('排除合成字段（默认策略 = __ 前缀）；去重排序', () => {
    const d = doc([
      b({ field: 'dev1.a' }),
      b({ id: 'b2', field: 'dev1.__prio' }),
      b({ id: 'b3', field: 'dev1.a' }), // 重复
      b({ id: 'b4', field: 'nosuffix' }), // 无点号
    ])
    expect(boundFieldsOf(d)).toEqual(['dev1.a'])
    expect(boundDevsOf(d)).toEqual(['dev1'])
  })

  it('自定义策略可替换合成判定（宿主语义注入）', () => {
    const d = doc([b({ field: 'dev1.a' }), b({ id: 'b2', field: 'dev1.synthetic' })])
    const fields = boundFieldsOf(d, { isSynthetic: (f) => f.includes('synthetic') })
    expect(fields).toEqual(['dev1.a'])
  })

  it('devIdOfField：点号前段；无点号空串', () => {
    expect(devIdOfField('dev1.a.b')).toBe('dev1')
    expect(devIdOfField('loose')).toBe('')
  })
})

describe('evalBinding：效果决策（纯函数）', () => {
  it('color：config.color 优先，否则实时值当色值', () => {
    expect(evalBinding(b({ kind: 'color', config: { color: 0xff0000 } }), 0.5)).toEqual({ kind: 'color', hex: 0xff0000 })
    expect(evalBinding(b({ kind: 'color', config: {} }), 0x00ff00)).toEqual({ kind: 'color', hex: 0x00ff00 })
  })

  it('emissive：强度 = value × scale，下限 0', () => {
    expect(evalBinding(b({ kind: 'emissive', config: { color: 0x1de0ff, scale: 2 } }), 0.3))
      .toEqual({ kind: 'emissive', hex: 0x1de0ff, intensity: 0.6 })
    const neg = evalBinding(b({ kind: 'emissive', config: { scale: 2 } }), -5)
    expect(neg.kind === 'emissive' ? neg.intensity : -1).toBe(0)
  })

  it('visible：truthyAbove 阈值（默认 0.5）', () => {
    expect(evalBinding(b({ kind: 'visible', config: {} }), 0.6)).toEqual({ kind: 'visible', visible: true })
    expect(evalBinding(b({ kind: 'visible', config: { truthyAbove: 0.9 } }), 0.6)).toEqual({ kind: 'visible', visible: false })
  })

  it('label：文本 = 值(精度)+单位；id 稳定；position/offset 透传', () => {
    const e = evalBinding(b({ id: 'lb', kind: 'label', config: { unit: 'm³', precision: 2, position: [1, 2, 3], offset: { x: 5, y: 6 } } }), 1.23456)
    expect(e).toEqual({ kind: 'label', id: 'lbl_lb', text: '1.23m³', position: [1, 2, 3], offset: { x: 5, y: 6 }, color: '#1de0ff' })
  })

  it('animationSpeed：钳制 [0.1,3]；未知 kind → none', () => {
    expect(evalBinding(b({ kind: 'animationSpeed', config: {} }), 99)).toEqual({ kind: 'animationSpeed', speed: 3 })
    expect(evalBinding(b({ kind: 'mystery', config: {} }), 1)).toEqual({ kind: 'none' })
  })

  it('evalPointToBindings：同字段多绑定逐条求值、按文档序', () => {
    const d = doc([
      b({ id: 'x1', kind: 'color', config: { color: 0x111111 } }),
      b({ id: 'x2', kind: 'visible', config: {} }),
    ])
    const out = evalPointToBindings(d, 'dev1.power', 0.9)
    expect(out.map((o) => o.binding.id)).toEqual(['x1', 'x2'])
    expect(out[0].effect).toEqual({ kind: 'color', hex: 0x111111 })
    expect(out[1].effect).toEqual({ kind: 'visible', visible: true })
  })
})

describe('事件求值（resolveEventAction / evalEventAction）', () => {
  const rules: SceneEventRule[] = [
    { id: 'w', on: { type: 'click' }, do: { type: 'focus', targetBid: 'any' } },
    { id: 'e', on: { type: 'click', targetBid: 'bid1' }, do: { type: 'navigate', slug: 'view-x?dev=dev9' } },
  ]

  it('精确 targetBid 优先于兜底', () => {
    expect(resolveEventAction(rules, 'bid1')).toEqual({ type: 'navigate', slug: 'view-x?dev=dev9' })
    expect(resolveEventAction(rules, 'other')).toEqual({ type: 'focus', targetBid: 'any' })
    expect(resolveEventAction(rules, '')).toBeNull()
    expect(resolveEventAction(undefined, 'bid1')).toBeNull()
  })

  it('evalEventAction：navigate 经注入解析器；解析失败 → none（不抛）', () => {
    const a = resolveEventAction(rules, 'bid1')!
    expect(evalEventAction(a)).toEqual({ type: 'navigate', slug: 'view-x', dev: 'dev9' })
    expect(evalEventAction({ type: 'navigate', slug: '?dev=x' })).toEqual({ type: 'none' })
    expect(evalEventAction({ type: 'focus', targetBid: 'b' })).toEqual({ type: 'focus', targetBid: 'b' })
  })

  it('自定义 NavParser 注入（宿主可换解析形态）', () => {
    const a = { type: 'navigate', slug: 'X|Y' } as const
    expect(evalEventAction(a, (t) => ({ slug: t.split('|')[0], dev: t.split('|')[1] ?? '' })))
      .toEqual({ type: 'navigate', slug: 'X', dev: 'Y' })
  })
})

describe('prioToHighlightHex', () => {
  it('0=绿（关高亮基色）、1=红、2=黄；越界钳制', () => {
    expect(prioToHighlightHex(0)).toBe(0x2ecc71)
    expect(prioToHighlightHex(1)).toBe(0xff3b4e)
    expect(prioToHighlightHex(2)).toBe(0xffd23f)
    expect(prioToHighlightHex(9)).toBe(0xffd23f)
    expect(prioToHighlightHex(-1)).toBe(0x2ecc71)
    expect(prioToHighlightHex(NaN)).toBe(0x2ecc71)
  })
})

describe('label 绑定的 position：对象形 {x,y,z} 与元组形 [x,y,z] 都认（审查 B 类 P1，2026-12-03）', () => {
  const label = (config: Record<string, unknown>) => b({ id: 'lb', kind: 'label', config })
  const posOf = (config: Record<string, unknown>): unknown => {
    const e = evalBinding(label(config), 1)
    return e.kind === 'label' ? e.position : undefined
  }

  it('对象形（hmi-studio 面板写入的形状；现有场景 10 条 label 绑定全是它）归一为元组——此前被静默丢弃', () => {
    expect(posOf({ position: { x: 1.5, y: 2, z: -3 } })).toEqual([1.5, 2, -3])
  })

  it('元组形原样透传；未给 position → undefined（落地层回退对象自身位置）', () => {
    expect(posOf({ position: [1, 2, 3] })).toEqual([1, 2, 3])
    expect(posOf({})).toBeUndefined()
  })

  it('非法位置不抛、按未给处理：字符串 / 缺轴 / NaN', () => {
    expect(posOf({ position: 'abc' })).toBeUndefined()
    expect(posOf({ position: { x: 1, y: 2 } })).toBeUndefined()
    expect(posOf({ position: [1, NaN, 3] })).toBeUndefined()
  })
})
