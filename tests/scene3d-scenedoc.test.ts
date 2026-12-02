import { describe, it, expect } from 'vitest'
import {
  SCENE3D_SCHEMA_VERSION,
  isSceneDoc,
  blankSceneDoc,
  sceneBindFields,
  sceneDevs,
  isEditorScene,
  migrateSceneDoc,
  type SceneDoc,
} from '../src/scene3d/scene-doc'

/**
 * B1 契约回归：SceneDoc schema（v1/v2 双形态）+ 派生查询 + 迁移骨架。
 * 兼容锚点：hmi-studio 的 `agent-hmi.scene3d/1` 文档无需迁移即可被本契约读取。
 */

/** hmi-studio 实际文档形态的缩影（v1+语义层；结构照抄，行业词换中性占位） */
const v1Doc: SceneDoc = {
  $schema: SCENE3D_SCHEMA_VERSION,
  meta: { name: 'n', group: 'g', unit_m: 1, home: { pos: [15, 11, 17], target: [-2, 1, -1] } },
  nodes: [
    { id: 'floor', kind: 'floor', pos: [0, 0, 0], label: '厂区' },
    { id: 'dev_a', kind: 'meter-a', devId: 'dev_a', pos: [-16, 0, -10], label: 'A', points: { value: 'dev_a.flow', status: 'dev_a.status' } },
    { id: 'dev_b', kind: 'meter-b', devId: 'dev_b', pos: [4, 0, -10], label: 'B', points: { value: 'dev_b.power', status: 'dev_b.status' } },
  ],
  links: [{ from: 'dev_a', to: 'dev_b', kind: 'pipe', flow: 'dev_a.flow' }],
}
const v2Doc: SceneDoc = {
  ...blankSceneDoc('editor'),
  objects: [{ bid: 'bid_x_y', type: 'BoxGeometry' }],
  bindings: [
    { id: 'b1', targetBid: 'bid_x_y', field: 'dev_a.power', devId: 'dev_a', kind: 'emissive', config: { color: 0x1de0ff } },
    { id: 'b2', targetBid: 'bid_x_y', field: 'dev_a.__prio', devId: 'dev_a', kind: 'color', config: {} },
  ],
  events: [{ id: 'e1', on: { type: 'click', targetBid: 'bid_x_y' }, do: { type: 'navigate', slug: 'view-x?dev=dev_a' } }],
}

describe('isSceneDoc / migrateSceneDoc', () => {
  it('v1/v2 文档识别；非 3D 文档拒绝（2D done_json / null / 缺 meta）', () => {
    expect(isSceneDoc(v1Doc)).toBe(true)
    expect(isSceneDoc(v2Doc)).toBe(true)
    expect(isSceneDoc({ json: [] })).toBe(false)
    expect(isSceneDoc(null)).toBe(false)
    expect(isSceneDoc({ $schema: SCENE3D_SCHEMA_VERSION })).toBe(false) // 缺 meta
    expect(isSceneDoc({ $schema: SCENE3D_SCHEMA_VERSION, meta: null })).toBe(false) // 审查 A7：meta: null 必须拒绝
    expect(isSceneDoc({ $schema: SCENE3D_SCHEMA_VERSION, meta: [] })).toBe(false)
  })

  it('migrateSceneDoc：/1 原样通过；未知/非法返回 null', () => {
    expect(migrateSceneDoc(v1Doc).doc).toBe(v1Doc)
    expect(migrateSceneDoc(v1Doc).from).toBe(SCENE3D_SCHEMA_VERSION)
    expect(migrateSceneDoc({ $schema: 'agent-hmi.scene3d/9' }).doc).toBeNull()
    expect(migrateSceneDoc('x').doc).toBeNull()
  })

  it('blankSceneDoc：空场景带非零灯光默认（上游全零灯光会黑场——hmi-studio 实测）', () => {
    const b = blankSceneDoc('s1')
    expect(b.$schema).toBe(SCENE3D_SCHEMA_VERSION)
    expect(b.objects).toEqual([])
    expect((b.scene as Record<string, unknown>).lightingConfig).toBeTruthy()
  })
})

describe('派生查询（v1/v2 双形态）', () => {
  it('sceneBindFields：v1 points + links.flow；去重排序', () => {
    expect(sceneBindFields(v1Doc)).toEqual(['dev_a.flow', 'dev_a.status', 'dev_b.power', 'dev_b.status'])
  })

  it('sceneBindFields：v2 bindings 参与；不含无点号的字段', () => {
    const fields = sceneBindFields(v2Doc)
    expect(fields).toContain('dev_a.power')
    expect(fields).not.toContain('dev_a.__prio') // v2 无点号字段本身不进（合成判定在 runtime 层）
    expect(fields.every((f) => f.includes('.'))).toBe(true)
  })

  it('sceneDevs：v1 devId + v2 bindings 的 devId/field 前段；去重排序', () => {
    expect(sceneDevs(v1Doc)).toEqual(['dev_a', 'dev_b'])
    expect(sceneDevs(v2Doc)).toEqual(['dev_a'])
  })

  it('isEditorScene：objects 存在与否分派渲染路径', () => {
    expect(isEditorScene(v2Doc)).toBe(true)
    expect(isEditorScene(v1Doc)).toBe(false)
  })
})
