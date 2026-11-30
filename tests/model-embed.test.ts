import { describe, it, expect } from 'vitest'
import { normalizeDocument, serializeDocument } from '../src/compat/document'
import type { IDoneJson } from '../src/compat/compat-types'

/** 批次 E2（meta2d 采纳参考）：model 嵌套图纸
 *  model 图元引用子画面（model_json），渲染时子画面 items 缩放映射到图元区域。
 *  数据契约：model_json 宽容解析——{ canvasCfg?, json: items[] } 或直接 items[]。
 *  深度上限 1：子画面内不再展开嵌套 model（渲染与归一化两侧共同保证）。 */

const registry = { config: new Map() }

function docWithModel(modelJson: unknown, extra = {}): Record<string, unknown> {
  return {
    canvasCfg: { width: 800, height: 600, scale: 1, color: '', img: '', guide: false, adsorp: false, adsorp_diff: 3, transform_origin: { x: 0, y: 0 }, drag_offset: { x: 0, y: 0 } },
    gridCfg: { enabled: false, align: false, size: 10 },
    json: [
      {
        id: 'm1', title: '子画面', type: 'model',
        binfo: { left: 10, top: 20, width: 400, height: 300, angle: 0 },
        props: {},
        model_json: modelJson,
        ...extra,
      },
    ],
    eventList: [], eventFlow: [],
  } as never
}

describe('E2 normalize：model_json 子画面归一化', () => {
  it('{json:[]} 形态：子 items 被规整（未注册 tag 与顶层语义一致——浅透传不丢值）', () => {
    const { importDoneJson } = normalizeDocument(
      docWithModel({ canvasCfg: { width: 200, height: 100 }, json: [{ id: 's1', tag: 'unknown-tag', props: { text: 'hi' } }] }) as never,
      registry,
    )
    const model = importDoneJson[0] as unknown as { model_json: { canvasCfg: { width: number }; json: IDoneJson[] } }
    expect(model.model_json.json).toHaveLength(1)
    const child = model.model_json.json[0] as unknown as { props: Record<string, unknown> }
    // 未注册 tag：与顶层一致的浅透传（props 保持平面值，不静默丢值）
    expect(child.props.text).toBe('hi')
    expect(model.model_json.canvasCfg.width).toBe(200)
  })

  it('直接数组形态（宽容解析）', () => {
    const { importDoneJson } = normalizeDocument(
      docWithModel([{ id: 's2', props: {} }]) as never,
      registry,
    )
    const model = importDoneJson[0] as unknown as { model_json: { json: unknown[] } }
    expect(model.model_json.json).toHaveLength(1)
  })

  it('深度上限：子画面内的 model 不再展开（数据保留、内层 model_json 原样）', () => {
    const inner = { id: 'inner-model', type: 'model', model_json: { json: [{ id: 'x' }] } }
    const { importDoneJson } = normalizeDocument(
      docWithModel({ json: [inner] }) as never,
      registry,
    )
    const model = importDoneJson[0] as unknown as { model_json: { json: Array<Record<string, unknown>> } }
    const innerOut = model.model_json.json[0]
    expect(innerOut.type).toBe('model')
    // 内层 model_json 原样保留（未递归），深度控制交给渲染侧
    expect(innerOut.model_json).toEqual({ json: [{ id: 'x' }] })
  })

  it('无 model_json / 空 json：结构规整为 {json:[]}', () => {
    const { importDoneJson } = normalizeDocument(docWithModel(undefined) as never, registry)
    const model = importDoneJson[0] as unknown as { model_json: { json: unknown[] } }
    expect(model.model_json).toEqual({ json: [] })
  })
})

describe('E2 serialize：model_json 往返保真', () => {
  it('model_json 原样保留（不拍平子画面、不丢字段）', () => {
    const modelJson = { canvasCfg: { width: 200, height: 100 }, json: [{ id: 's1', props: { text: 'hi' } }] }
    const norm = normalizeDocument(docWithModel(modelJson) as never, registry)
    const { exportJson } = serializeDocument(norm.canvasCfg, norm.gridCfg, norm.importDoneJson)
    const out = exportJson.json[0] as unknown as { type: string; model_json: unknown }
    expect(out.type).toBe('model')
    expect(out.model_json).toEqual(modelJson)
  })
})
