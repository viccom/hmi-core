import type { SceneAssetEntry, ScenePartSpec } from './asset-library'

/**
 * 3D 资产工厂（审查 B 类 · P1 批次 1，2026-12-03）：`AssetLibrary` spec → three Mesh 数组。
 *
 * 一个图元 = 一组基础几何子件，**每个子件独立 Mesh（不包 Group）**：vendor 按对象序列化，
 * Group 会吞掉子件的 bid/几何，绑定点位也无从谈起。子件名 `<图元名> <序号>/<子件名>`，
 * 序号按工厂实例递增（同拖两台不同名——设备反查按名称前缀分组）。
 *
 * 来源：hmi-studio `Scene3DEditView.buildIndustrialPart`（MIT）；B2 迁入时被放进 vendor
 * `Viewport.vue` 的 `onMounted` 回调内部，而拖放处理 `onDrop` 在 setup 作用域——词法上取不到，
 * 拖入工业图元直接 `ReferenceError`（v0.10.6 实测，回归见消费仓 e2e `scene3d-part-drop`）。
 * 现抽到本模块（非 vendor，可单测），Viewport 经 import 取用。
 */

/** three 构造面的结构化最小面——内核 TS 不 import three 类型（同 `MtSceneViewer` 的 MinimalSceneManager 约定） */
export interface PartFactoryThree {
  BoxGeometry: new (width?: number, height?: number, depth?: number) => object
  SphereGeometry: new (radius?: number, widthSegments?: number, heightSegments?: number) => object
  CylinderGeometry: new (radiusTop?: number, radiusBottom?: number, height?: number, radialSegments?: number) => object
  ConeGeometry: new (radius?: number, height?: number, radialSegments?: number) => object
  PlaneGeometry: new (width?: number, height?: number) => object
  MeshStandardMaterial: new (parameters?: Record<string, unknown>) => unknown
  Mesh: new (geometry?: object, material?: unknown) => PartMesh
}

/** 工厂产出的子件（three Mesh 的内核视角） */
export interface PartMesh {
  name: string
  userData: Record<string, unknown>
  position: { set(x: number, y: number, z: number): unknown }
  rotation: { set(x: number, y: number, z: number): unknown }
  scale: { set(x: number, y: number, z: number): unknown }
}

export interface PartFactory {
  /** 资产 spec → 子件数组（顺序同 `entry.specs`）；各子件按 `origin` 平移 */
  build(entry: SceneAssetEntry, origin: { x: number; y: number; z: number }): PartMesh[]
}

/** 几何参数只取数值；缺参（或非数值）传 undefined = three 构造器默认值 */
const num = (v: number | boolean | undefined): number | undefined => (typeof v === 'number' ? v : undefined)

function makePartGeometry(T: PartFactoryThree, g: ScenePartSpec['geometry']): object {
  const p = g.parameters ?? {}
  switch (g.type) {
    case 'BoxGeometry':
      return new T.BoxGeometry(num(p.width), num(p.height), num(p.depth))
    case 'SphereGeometry':
      return new T.SphereGeometry(num(p.radius), num(p.widthSegments), num(p.heightSegments))
    case 'CylinderGeometry':
      return new T.CylinderGeometry(num(p.radiusTop), num(p.radiusBottom), num(p.height), num(p.radialSegments))
    case 'ConeGeometry':
      return new T.ConeGeometry(num(p.radius), num(p.height), num(p.radialSegments))
    case 'PlaneGeometry':
      return new T.PlaneGeometry(num(p.width), num(p.height))
    default:
      return new T.BoxGeometry(1, 1, 1)
  }
}

/** 持久节点标识：`bid_<8 位>_<8 位>`（vendor `findObjectByBid` 与序列化都按它反查） */
function makeBid(): string {
  const rnd = () => Math.random().toString(36).slice(2, 10)
  return `bid_${rnd()}_${rnd()}`
}

/** 创建一个工厂实例（序号按实例递增——一个编辑器实例一个工厂，命名不跨实例串号） */
export function createPartFactory(T: PartFactoryThree): PartFactory {
  let instanceSeq = 0
  return {
    build(entry, origin) {
      const meshes: PartMesh[] = []
      const seq = ++instanceSeq
      const prefix = `${entry.name} ${seq}`
      for (const r of entry.specs) {
        const mat = new T.MeshStandardMaterial({
          color: Number(r.material.color ?? 0x6b8299),
          roughness: Number(r.material.roughness ?? 0.8),
          metalness: Number(r.material.metalness ?? 0.1),
          ...(r.material.emissive !== undefined
            ? { emissive: Number(r.material.emissive), emissiveIntensity: Number(r.material.emissiveIntensity ?? 1) }
            : {}),
          ...(r.material.opacity !== undefined ? { transparent: true, opacity: Number(r.material.opacity) } : {}),
        })
        const mesh = new T.Mesh(makePartGeometry(T, r.geometry), mat)
        mesh.name = `${prefix}/${r.name}`
        mesh.userData.bid = makeBid()
        mesh.position.set(r.position[0] + origin.x, r.position[1] + origin.y, r.position[2] + origin.z)
        const rot = r.rotation ?? [0, 0, 0]
        mesh.rotation.set(rot[0], rot[1], rot[2])
        const scl = r.scale ?? [1, 1, 1]
        mesh.scale.set(scl[0], scl[1], scl[2])
        meshes.push(mesh)
      }
      return meshes
    },
  }
}
