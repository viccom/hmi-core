import { describe, it, expect, vi } from 'vitest'
import { createPartFactory, type PartFactoryThree, type PartMesh } from '../src/scene3d/part-factory'
import type { SceneAssetEntry } from '../src/scene3d/asset-library'

/**
 * 审查 B 类 · P1（2026-12-03）：3D 资产工厂单测。
 * 映射逻辑用**记录型假命名空间**断言（内核 TS 不 import three；真实 three 集成由消费仓 e2e
 * `scene3d-part-drop` 覆盖）。回归背景：工厂曾位于 vendor Viewport 的 onMounted 内部，
 * 拖放处理取不到 → `buildPartObjects is not defined`。
 */
type AnyRec = Record<string, any>

function fakeThree() {
  const log: { geometries: Array<{ ctor: string; args: unknown[] }>; materials: AnyRec[] } = { geometries: [], materials: [] }
  const geo = (ctor: string) => {
    const C = function (this: AnyRec, ...args: unknown[]) {
      this.args = args
      log.geometries.push({ ctor, args })
    }
    return C as unknown as PartFactoryThree['BoxGeometry']
  }
  class MeshStandardMaterial {
    constructor(public params: AnyRec) {
      log.materials.push(params)
    }
  }
  class Mesh {
    name = ''
    userData: AnyRec = {}
    position = { set: vi.fn() }
    rotation = { set: vi.fn() }
    scale = { set: vi.fn() }
    constructor(public geometry: AnyRec, public material: unknown) {}
  }
  const T = {
    BoxGeometry: geo('Box'),
    SphereGeometry: geo('Sphere'),
    CylinderGeometry: geo('Cylinder'),
    ConeGeometry: geo('Cone'),
    PlaneGeometry: geo('Plane'),
    MeshStandardMaterial,
    Mesh,
  } as unknown as PartFactoryThree
  return { T, log }
}

const entry = (over: Partial<SceneAssetEntry> = {}): SceneAssetEntry => ({
  id: 'p1',
  name: '图元甲',
  category: 'c',
  specs: [
    {
      name: '底座',
      geometry: { type: 'BoxGeometry', parameters: { width: 2, height: 0.5, depth: 3 } },
      position: [1, 2, 3],
      material: { color: 0x112233 },
    },
  ],
  ...over,
})

describe('createPartFactory：几何映射', () => {
  it('五种基础几何按 three 构造器参数顺序透传', () => {
    const { T, log } = fakeThree()
    createPartFactory(T).build(
      entry({
        specs: [
          { name: 'a', geometry: { type: 'SphereGeometry', parameters: { radius: 0.4, widthSegments: 16, heightSegments: 8 } }, position: [0, 0, 0], material: { color: 1 } },
          { name: 'b', geometry: { type: 'CylinderGeometry', parameters: { radiusTop: 1, radiusBottom: 2, height: 3, radialSegments: 12 } }, position: [0, 0, 0], material: { color: 1 } },
          { name: 'c', geometry: { type: 'ConeGeometry', parameters: { radius: 0.5, height: 2, radialSegments: 24 } }, position: [0, 0, 0], material: { color: 1 } },
          { name: 'd', geometry: { type: 'PlaneGeometry', parameters: { width: 4, height: 5 } }, position: [0, 0, 0], material: { color: 1 } },
        ],
      }),
      { x: 0, y: 0, z: 0 },
    )
    expect(log.geometries).toEqual([
      { ctor: 'Sphere', args: [0.4, 16, 8] },
      { ctor: 'Cylinder', args: [1, 2, 3, 12] },
      { ctor: 'Cone', args: [0.5, 2, 24] },
      { ctor: 'Plane', args: [4, 5] },
    ])
  })

  it('缺参传 undefined（= three 构造器默认值）；未知几何类型回退单位立方体', () => {
    const { T, log } = fakeThree()
    createPartFactory(T).build(
      entry({
        specs: [
          { name: 'a', geometry: { type: 'BoxGeometry', parameters: { width: 2 } }, position: [0, 0, 0], material: { color: 1 } },
          { name: 'b', geometry: { type: 'TorusKnotGeometry', parameters: {} }, position: [0, 0, 0], material: { color: 1 } },
        ],
      }),
      { x: 0, y: 0, z: 0 },
    )
    expect(log.geometries).toEqual([
      { ctor: 'Box', args: [2, undefined, undefined] },
      { ctor: 'Box', args: [1, 1, 1] },
    ])
  })
})

describe('createPartFactory：材质映射', () => {
  it('缺省色 #6b8299 / 粗糙度 0.8 / 金属度 0.1；无自发光与透明度时不带对应键', () => {
    const { T, log } = fakeThree()
    createPartFactory(T).build(entry({ specs: [{ name: 'a', geometry: { type: 'BoxGeometry', parameters: {} }, position: [0, 0, 0], material: {} as never }] }), { x: 0, y: 0, z: 0 })
    expect(log.materials).toEqual([{ color: 0x6b8299, roughness: 0.8, metalness: 0.1 }])
  })

  it('显式自发光（强度缺省 1）与不透明度（opacity → transparent）', () => {
    const { T, log } = fakeThree()
    createPartFactory(T).build(
      entry({
        specs: [
          { name: 'a', geometry: { type: 'BoxGeometry', parameters: {} }, position: [0, 0, 0], material: { color: 1, emissive: 0xff8800 } },
          { name: 'b', geometry: { type: 'BoxGeometry', parameters: {} }, position: [0, 0, 0], material: { color: 1, emissive: 0xff8800, emissiveIntensity: 2.5, opacity: 0.3, roughness: 0.2, metalness: 0.9 } },
        ],
      }),
      { x: 0, y: 0, z: 0 },
    )
    expect(log.materials).toEqual([
      { color: 1, roughness: 0.8, metalness: 0.1, emissive: 0xff8800, emissiveIntensity: 1 },
      { color: 1, roughness: 0.2, metalness: 0.9, emissive: 0xff8800, emissiveIntensity: 2.5, transparent: true, opacity: 0.3 },
    ])
  })
})

describe('createPartFactory：子件命名 / bid / 变换', () => {
  it('子件名 =「<图元名> <序号>/<子件名>」；bid 唯一且符合 bid_<8>_<8>；位置按 origin 平移；旋转缩放缺省', () => {
    const { T, log } = fakeThree()
    const meshes = createPartFactory(T).build(
      entry({
        specs: [
          { name: '底座', geometry: { type: 'BoxGeometry', parameters: {} }, position: [1, 2, 3], material: { color: 1 } },
          { name: '表头', geometry: { type: 'BoxGeometry', parameters: {} }, position: [-1, 0, 0.5], rotation: [0, Math.PI, 0], scale: [2, 2, 2], material: { color: 1 } },
        ],
      }),
      { x: 10, y: 20, z: 30 },
    ) as unknown as Array<PartMesh & { geometry: { args: unknown[] }; position: AnyRec; rotation: AnyRec; scale: AnyRec }>
    expect(meshes.map((m) => m.name)).toEqual(['图元甲 1/底座', '图元甲 1/表头'])
    const bids = meshes.map((m) => m.userData.bid as string)
    expect(new Set(bids).size, '子件 bid 互不相同').toBe(2)
    for (const b of bids) expect(b).toMatch(/^bid_[a-z0-9]{8}_[a-z0-9]{8}$/)
    expect(meshes[0].position.set).toHaveBeenCalledWith(11, 22, 33)
    expect(meshes[0].rotation.set).toHaveBeenCalledWith(0, 0, 0)
    expect(meshes[0].scale.set).toHaveBeenCalledWith(1, 1, 1)
    expect(meshes[1].position.set).toHaveBeenCalledWith(9, 20, 30.5)
    expect(meshes[1].rotation.set).toHaveBeenCalledWith(0, Math.PI, 0)
    expect(meshes[1].scale.set).toHaveBeenCalledWith(2, 2, 2)
    expect(log.geometries, '每个子件各自建几何').toHaveLength(2)
  })

  it('序号按工厂实例递增（同拖多台不同名）；不同工厂实例各自从 1 起（不跨编辑器实例串号）', () => {
    const { T } = fakeThree()
    const f1 = createPartFactory(T)
    const f2 = createPartFactory(T)
    const names = (ms: PartMesh[]) => ms.map((m) => m.name)
    expect(names(f1.build(entry(), { x: 0, y: 0, z: 0 }))).toEqual(['图元甲 1/底座'])
    expect(names(f1.build(entry({ name: '图元乙' }), { x: 0, y: 0, z: 0 }))).toEqual(['图元乙 2/底座'])
    expect(names(f1.build(entry(), { x: 0, y: 0, z: 0 }))).toEqual(['图元甲 3/底座'])
    expect(names(f2.build(entry(), { x: 0, y: 0, z: 0 }))).toEqual(['图元甲 1/底座'])
  })
})
