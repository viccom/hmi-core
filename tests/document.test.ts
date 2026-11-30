import { describe, it, expect } from 'vitest'
import { reactive } from 'vue'
import { normalizeDocument, serializeDocument } from '../src/compat/document'
import type { RegisteredConfig } from '../src/compat/document'
import type { IExportJson } from '../src/components/mt-edit/components/types'

/** 构造一个已注册图元：props 描述符 + symbol。
 * @param reactiveStore 用 Vue reactive 包裹（复现真实 leftAsideStore 形态，审查 B1 回归） */
function registry(reactiveStore = false): RegisteredConfig {
  const entry = [{
    id: 'pump',
    title: '泵',
    type: 'svg' as const,
    thumbnail: '',
    props: {
      fill: { title: '填充', type: 'color' as const, val: '#52c41a' },
      status: { title: '状态', type: 'switch' as const, val: false },
      cnt: { title: '计数', type: 'number' as const, val: 0 },
    },
    symbol: { symbol_id: 's1', symbol_str: '<svg/>', width: '64', height: '64' },
  }] as never
  const map = new Map([['测试组', entry]])
  // 真实的 leftAsideStore 是 reactive({config: Map})——config 里的对象全是 Proxy
  return reactiveStore ? ({ config: reactive(map) } as RegisteredConfig) : { config: map }
}

function savedDoc(extra: Record<string, unknown> = {}): IExportJson & Record<string, unknown> {
  return {
    canvasCfg: { width: 600, height: 300, scale: 1, color: '#1f1f1f', img: '', guide: false, adsorp: false, adsorp_diff: 3, transform_origin: { x: 0, y: 0 }, drag_offset: { x: 0, y: 0 } },
    gridCfg: { enabled: false, align: false, size: 10 },
    json: [{
      id: 'p1', title: '泵', type: 'svg', tag: 'pump',
      binfo: { left: 10, top: 10, width: 100, height: 100, angle: 0 },
      props: { fill: '#ff0000', status: 'true', cnt: '42' },
      events: [],
      binds: [{ id: 'b1', pel_id: 'p1', bind_id: 'dev.tag', bind_name: 'T', bind_attr: 'props.cnt.val', bind_mapping: [], triggers: [] }],
    }],
    eventList: [{ id: 'el1' }],
    eventFlow: [{ id: 'flow1', flow_cfg: null }],
    ...extra,
  } as never
}

describe('归一化 / 序列化兼容层', () => {
  it('导入：props 平面值 → 描述符，0.6.x 字段保留', () => {
    const r = normalizeDocument(savedDoc(), registry())
    const pel = r.importDoneJson[0] as Record<string, any>
    expect(pel.props.fill.val).toBe('#ff0000')
    expect(pel.props.status.val).toBe('true') // 归一化层只放值，类型归一在 bindings 层
    expect(pel.symbol.symbol_id).toBe('s1')
    expect(r.eventList).toHaveLength(1)
    expect(r.eventFlow).toHaveLength(1)
    expect(pel.binds[0].bind_id).toBe('dev.tag')
  })

  it('导入：未注册属性保留值（修正 D-1 静默丢值）', () => {
    const warnings: string[] = []
    const doc = savedDoc()
    ;(doc.json[0] as Record<string, any>).props.unknownProp = 'KEEP-ME'
    const r = normalizeDocument(doc, registry(), (m) => warnings.push(m))
    const pel = r.importDoneJson[0] as Record<string, any>
    expect(pel.props.unknownProp.val).toBe('KEEP-ME')
    expect(warnings.some((w) => w.includes('unknownProp'))).toBe(true)
  })

  it('group 类型免注册透传', () => {
    const doc = savedDoc()
    ;(doc.json[0] as Record<string, any>).tag = 'group'
    const r = normalizeDocument(doc, registry())
    // group 免注册查找，但仍走 props 归一化（平面值 → 描述符，用 D-1 兜底）
    expect((r.importDoneJson[0] as Record<string, any>).props.fill.val).toBe('#ff0000')
  })

  it('往返：保存拍平 → 再导入无损', () => {
    const r1 = normalizeDocument(savedDoc(), registry())
    const { exportJson } = serializeDocument(
      r1.canvasCfg, r1.gridCfg, r1.importDoneJson, r1.eventList, r1.eventFlow,
    )
    expect((exportJson.json[0] as Record<string, any>).props.fill).toBe('#ff0000')
    expect((exportJson.json[0] as Record<string, any>).symbol).toBeUndefined()
    expect((exportJson.json[0] as Record<string, any>).active).toBe(false)
    expect(exportJson.eventFlow).toHaveLength(1)

    const r2 = normalizeDocument(exportJson as never, registry())
    expect((r2.importDoneJson[0] as Record<string, any>).props.fill.val).toBe('#ff0000')
    expect((r2.importDoneJson[0] as Record<string, any>).binds[0].bind_id).toBe('dev.tag')
  })
})

describe('审查 B1 回归：reactive 注册表（真实 leftAsideStore 形态）', () => {
  it('reactive 注册表 + 已注册 tag + 保存态文档：不抛 DataCloneError 且归一化正确', () => {
    const r = normalizeDocument(savedDoc(), registry(true))
    const pel = r.importDoneJson[0] as Record<string, any>
    expect(pel.props.fill.val).toBe('#ff0000')
    expect(pel.symbol.symbol_id).toBe('s1')
  })

  it('reactive 注册表 + 序列化：ref/reactive 数组不抛', () => {
    const r = normalizeDocument(savedDoc(), registry(true))
    const { exportJson } = serializeDocument(
      r.canvasCfg, r.gridCfg, reactive(r.importDoneJson as never), r.eventList, r.eventFlow,
    )
    expect((exportJson.json[0] as Record<string, any>).props.fill).toBe('#ff0000')
  })
})
