import { describe, it, expect, afterEach } from 'vitest'
import { writePath, readPath, applyPoint } from '../src/data-plane/bindings'
import { runPenActions } from '../src/data-plane/actions'
import { runPageEvent } from '../src/data-plane/page-events'
import { setItemAttrByPath, getObjValByKey } from '../src/components/mt-edit/utils/index'

/**
 * 审查 H1（review-2026-12-01）：路径写入函数对 `__proto__` 段不设防，
 * 画面 JSON 里的 bind_attr / 动作 setProps.key / 页级事件 change_attr.target_attr
 * 都能把任意键值写进 Object.prototype。
 *
 * 这些路径全部来自画面 JSON（后端写画面接口不校验内容），属不完全可信输入。
 */
const FORBIDDEN = ['__proto__', 'constructor', 'prototype']
const pollutionKeys: string[] = []
afterEach(() => {
  for (const k of pollutionKeys) delete (Object.prototype as Record<string, unknown>)[k]
  pollutionKeys.length = 0
})
const track = (k: string) => { pollutionKeys.push(k); return k }
const clean = () => (Object.getOwnPropertyNames(Object.prototype) as string[]).sort().join(',')

const pel = (id: string, extra: object = {}) =>
  ({ id, title: id, type: 'svg', binfo: { left: 0, top: 0, width: 10, height: 10, angle: 0 }, props: {}, events: [], ...extra }) as never

describe('H1 路径函数：原型链段必须被拒绝', () => {
  it('writePath 对三种禁止段返回 false 且不污染', () => {
    const before = clean()
    for (const seg of FORBIDDEN) {
      for (const path of [`${seg}.x`, `a.${seg}.x`, `props.${seg}.y`]) {
        expect(writePath({}, path, 'PWN'), path).toBe(false)
      }
    }
    expect(clean()).toBe(before)
    expect(({} as Record<string, unknown>).x).toBeUndefined()
    expect(({} as Record<string, unknown>).y).toBeUndefined()
  })

  it('readPath 对禁止段返回 undefined（不沿原型链读取）', () => {
    for (const seg of FORBIDDEN) {
      expect(readPath({}, `${seg}.constructor.name`)).toBeUndefined()
      expect(readPath({ a: {} }, `a.${seg}.x`)).toBeUndefined()
    }
  })

  it('setItemAttrByPath / getObjValByKey 同样设防', () => {
    const before = clean()
    for (const seg of FORBIDDEN) {
      expect(setItemAttrByPath(pel('p') as never, `props.${seg}.z`, 'PWN'), seg).toBe(false)
      expect(getObjValByKey({}, `${seg}.constructor`)).toBeUndefined()
    }
    expect(clean()).toBe(before)
  })

  it('正常路径不受影响（含含 - 的键、深层自动建层）', () => {
    const o: Record<string, unknown> = {}
    expect(writePath(o, 'props.stroke-width', 7)).toBe(true)
    expect(writePath(o, 'a.b.c', 1)).toBe(true)
    expect(readPath(o, 'a.b.c')).toBe(1)
    expect(getObjValByKey(o, 'props.stroke-width')).toBe(7)
  })
})

describe('H1 三条真实入口（画面 JSON → 运行时）', () => {
  it('applyPoint：bind_attr = __proto__.k', () => {
    const k = track('viaBind')
    const doc = [pel('p1', { binds: [{ id: 'b', pel_id: 'p1', bind_id: 'dev.x', bind_name: 'x', bind_attr: `__proto__.${k}`, bind_mapping: [], triggers: [] }] })]
    applyPoint(doc, 'dev.x', 'PWN')
    expect(({} as Record<string, unknown>)[k]).toBeUndefined()
  })

  it('applyPoint：trigger.change_attr.target_attr = __proto__.k', () => {
    const k = track('viaBindTrigger')
    const doc = [pel('p1', { binds: [{ id: 'b', pel_id: 'p1', bind_id: 'dev.x', bind_name: 'x', bind_attr: 'props.fill.val', bind_mapping: [], triggers: [
      { id: 't', rule: { operator: '>', value: 0 }, action: 'changeAttr', custom_code: '', change_attr: [{ id: 'c', target_id: 'p1', target_attr: `__proto__.${k}`, target_value: 'PWN' }] },
    ] }] })]
    applyPoint(doc, 'dev.x', 5)
    expect(({} as Record<string, unknown>)[k]).toBeUndefined()
  })

  it('动作表 setProps：payload.key = __proto__.k', () => {
    const k = track('viaAction')
    runPenActions([{ type: 'setProps', target: 'p1', payload: { key: `__proto__.${k}`, value: 'PWN' } }],
      { doneJson: [pel('p1')], emit: () => {}, runJs: () => {} })
    expect(({} as Record<string, unknown>)[k]).toBeUndefined()
  })

  it('页级事件 change_attr：target_attr = __proto__.k', () => {
    const k = track('viaPage')
    runPageEvent({ id: 'e', type: 'setItemAttrByID', action: 'changeAttr', custom_code: '', trigger_rule: {},
      change_attr: [{ id: 'c', target_id: 'p1', target_attr: `__proto__.${k}`, target_value: 'PWN' }] } as never,
      { id: 'x', key: 'k', val: 1 }, [pel('p1')])
    expect(({} as Record<string, unknown>)[k]).toBeUndefined()
  })
})
