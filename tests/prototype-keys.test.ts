import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { normalizeDocument, serializeDocument } from '../src/compat/document'
import { matchPageEvent } from '../src/data-plane/page-events'

/**
 * 第二次审查 H1（review-2026-12-01-b）：导入归一化的 **props 键名**没有设防。
 *
 * 上一轮（H1）只给「路径写入」加了 isSafePath，但 `normalizeDocument` 直接
 * `props[key].val = savedProps[key]`：键为 `__proto__` 时 `props["__proto__"]` 命中
 * Object.prototype（truthy），跳过兜底分支，把值写进全局原型。
 * 画面 JSON 来自后端，属不完全可信输入，且经 MtPreview/导入对话框真实可达。
 */
const mkRegistry = () => ({
  config: new Map<string, any[]>([
    ['组', [{ id: 'ah-x', title: 'x', type: 'svg', svg: '<svg/>', props: { fill: { title: 'f', type: 'color', val: '#000' } } }]],
  ]),
})
/** 用原始 JSON 文本构造载荷：对象字面量的 `__proto__:` 不会生成键 */
const rawDoc = (propsJson: string) =>
  JSON.parse(
    `{"canvasCfg":{},"gridCfg":{},"eventList":[],"eventFlow":[],"json":[{"id":"p1","tag":"ah-x","type":"svg","binfo":{},"props":${propsJson}}]}`,
  )

const own = (name: string) => Object.prototype.hasOwnProperty.call(Object.prototype, name)

beforeEach(() => {
  delete (Object.prototype as any).val
  delete (Object.prototype as any).polluted
  delete (Object as any).val
})
afterEach(() => {
  delete (Object.prototype as any).val
  delete (Object.prototype as any).polluted
  delete (Object as any).val
  vi.restoreAllMocks()
})

describe('H1 props 键名不得污染 Object.prototype', () => {
  it('props.__proto__ 被拒绝：不写全局、不成为自有属性、有 warn', () => {
    const warns: string[] = []
    const r = normalizeDocument(rawDoc('{"__proto__":"PWN"}'), mkRegistry() as any, (m) => warns.push(m))
    expect(({} as any).val).toBeUndefined()
    expect(own('val')).toBe(false)
    const props = (r.importDoneJson[0] as any).props
    expect(Object.keys(props)).not.toContain('__proto__')
    expect(Object.prototype.hasOwnProperty.call(props, '__proto__')).toBe(false)
    expect(warns.some((w) => w.includes('__proto__'))).toBe(true)
  })

  it('props.constructor 同样被拒绝', () => {
    normalizeDocument(rawDoc('{"constructor":"CTOR"}'), mkRegistry() as any, () => {})
    expect((Object as any).val).toBeUndefined()
  })

  it('正常属性与未注册属性仍按 D-1 保留（修复不放宽既有行为）', () => {
    const r = normalizeDocument(rawDoc('{"fill":"#fff","custom":"v"}'), mkRegistry() as any, () => {})
    const props = (r.importDoneJson[0] as any).props
    expect(props.fill.val).toBe('#fff')
    expect(props.custom.val).toBe('v')
  })

  it('序列化：运行时 props 若带 __proto__ 自有属性，拍平也不污染', () => {
    const props: any = {}
    Object.defineProperty(props, '__proto__', { value: 'X', enumerable: true, configurable: true })
    props.fill = { title: 'f', type: 'color', val: '#123' }
    const item: any = { id: 'p1', tag: 'ah-x', type: 'svg', binfo: {}, props }
    const out = serializeDocument({} as any, {} as any, [item], [], [])
    expect(({} as any).val).toBeUndefined()
    expect(Object.prototype.hasOwnProperty.call(out.exportJson.json[0].props, '__proto__')).toBe(false)
  })

  it('page-events 的门控取值不再用原型链上的 val（污染后仍按数组语义比较）', () => {
    // 人为污染（模拟历史数据/其它漏洞已污染的环境）
    ;(Object.prototype as any).val = 'polluted'
    try {
      const event: any = {
        id: 'e1', type: 'setItemAttrByID', action: 'changeAttr', custom_code: '',
        trigger_rule: { trigger_id: 'p', trigger_attr: 'props.a.val', operator: 'range', value: [10, 20] },
        change_attr: [],
      }
      // range 10..20：值 15 应命中；若数组被误判成 {val} 描述符则不会命中
      expect(matchPageEvent(event, { id: 'p', key: 'props.a.val', val: 15 } as any)).toBe(true)
      expect(matchPageEvent(event, { id: 'p', key: 'props.a.val', val: 99 } as any)).toBe(false)
    } finally {
      delete (Object.prototype as any).val
    }
  })
})

describe('N5 原型成员名 + 透传分支（第三次审查）', () => {
  it('未注册 tag 的透传 props：__proto__ / toString 都被清掉', () => {
    const doc = JSON.parse(
      '{"canvasCfg":{},"gridCfg":{},"json":[{"id":"u1","tag":"nope","type":"svg","binfo":{},"props":{"__proto__":"X","toString":{"a":1},"ok":1}}]}',
    )
    const warns: string[] = []
    const r = normalizeDocument(doc as any, mkRegistry() as any, (m) => warns.push(m))
    const props = (r.importDoneJson[0] as any).props
    expect(Object.keys(props)).toEqual(['ok'])
    // 若 toString 成了自有非函数属性，String() 会抛 "toString is not a function"
    expect(() => String(props)).not.toThrow()
    expect(warns.some((w) => w.includes('__proto__'))).toBe(true)
  })

  it('已注册图元的 toString 属性键也被拒绝（不遮蔽共享函数对象）', () => {
    const r = normalizeDocument(rawDoc('{"toString":{"a":1},"fill":"#fff"}'), mkRegistry() as any, () => {})
    const props = (r.importDoneJson[0] as any).props
    expect(Object.prototype.hasOwnProperty.call(props, 'toString')).toBe(false)
    expect(props.fill.val).toBe('#fff')
    expect(() => String(props)).not.toThrow()
  })
})
