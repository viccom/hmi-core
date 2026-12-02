/**
 * 3D 场景文档契约（里程碑 B1，2026-12-02）
 *
 * 与 2D 的 `IExportJson` 完全独立——3D 空间层不进 2D 画布。
 * 场景文档存宿主的独立资源族（rs-iot `/api/v1/scenes`），`$schema` 判别类型，
 * 版本化/回滚/乐观锁由宿主的 `SceneStoreAdapter` 实现承担（见 store-adapter.ts）。
 *
 * 本文件是**纯逻辑**（无 three、无 DOM、无 IO），可 headless 单测；渲染在内核的
 * MtSceneViewer / 宿主页面（里程碑 B2）。
 *
 * 行业词边界（五问 Q2/Q3）：v1 `nodes[].kind` 在 hmi-studio 里是设备枚举
 * （flowmeter/gasmeter 等）——那是**行业语义**，不进内核。本契约把 `kind` 收敛为
 * `string`（宿主用品牌/行业词作 kind，配自己的渲染工厂）；`SceneNode.points` 的
 * 字段语义（SSE 字段串）同样由宿主解释。
 *
 * 来源：hmi-studio `src/modules3d/scene3d.ts`（MIT）——结构保持兼容，
 * v2 侧 `agent-hmi.scene3d/1` 文档无需迁移即可被内核契约读取。
 */

/** 三维向量（米制，同 hmi-studio 契约） */
export type Vec3 = [number, number, number]

/**
 * 视角：vendor `getView/setView` 与文档 `scene.initialView` 的共同形状——数值对象、JSON 可序列化
 * （不是 three 的 Vector3）。`MtSceneEditor` 的「保存初始视角」写入的就是它。
 */
export interface SceneViewPoint { x: number; y: number; z: number }
export interface SceneView { position: SceneViewPoint; target: SceneViewPoint }

/** 当前唯一 schema 版本；迁移函数按此常量分派 */
export const SCENE3D_SCHEMA_VERSION = 'agent-hmi.scene3d/1'

/** v1 语义节点（程序化几何渲染）。`kind` 收敛为 string，见文件头行业词说明 */
export interface SceneNode {
  /** 场景内唯一 id；设备节点常用 devid 作 id */
  id: string
  kind: string
  /** 绑定的设备/对象 id；空 = 纯建筑构件 */
  devId?: string
  pos: Vec3
  /** 绕 Y 轴旋转（弧度） */
  rotY?: number
  scale?: number
  /** 显示名（浮层标签） */
  label?: string
  /** 状态驱动点（宿主的字段串，如 `dev.tag`；语义由宿主解释） */
  points?: { value?: string; status?: string }
}

export interface SceneLink {
  from: string
  to: string
  /** 线类（'pipe'/'cable' 是 hmi-studio 的取值；内核不枚举） */
  kind: string
  /** 流量/驱动点（有值时沿线跑光带，语义由宿主解释） */
  flow?: string
}

/** v2 绑定：bid → 宿主点位。`field` 串的解释权在宿主 */
export interface SceneBinding {
  id: string
  /** 指向 objects[].bid（上游持久节点标识） */
  targetBid: string
  /** 宿主点位串（如 `<devid>.<tag>`） */
  field: string
  /** 由 field 前段解析，供命令下发反查目标（解析规则属宿主，内核只透传） */
  devId?: string
  /** 绑定效果类（color/visible/label/emissive/animationSpeed…；渲染器按 kind 分派） */
  kind: string
  config: Record<string, unknown>
}

/** v2 事件：点击对象 → 动作。`do` 是判别联合（求值见 runtime.ts 的 resolveEventAction） */
export type SceneEventAction =
  | { type: 'navigate'; slug: string; dev?: string }
  | { type: 'focus'; targetBid: string }
  | { type: 'setCamera'; view: { position: Vec3; target: Vec3 } }
  | { type: 'command'; targetBid: string; cmd: string; params?: Record<string, unknown> }

export interface SceneEventRule {
  id: string
  on: { type: 'click'; targetBid?: string }
  do: SceneEventAction
}

export interface SceneDoc {
  $schema: typeof SCENE3D_SCHEMA_VERSION
  meta: {
    name: string
    /** 场景说明（可选；SceneSettingsPanel「场景描述」读写） */
    description?: string
    group: string
    unit_m: number
    home: { pos: Vec3; target: Vec3 }
  }
  /** v1：语义节点模型（程序化几何渲染路径） */
  nodes: SceneNode[]
  links: SceneLink[]
  /** v2：编辑器产物节点图（transform/geometry/material/animation）。与 v1 并存不转换 */
  objects?: readonly unknown[]
  /** v2：场景级配置（灯光/初始视角/环境贴图/节点图…），渲染端 restoreScene 直接消费 */
  scene?: Record<string, unknown>
  /** v2 语义层：点位绑定 */
  bindings?: readonly SceneBinding[]
  /** v2 语义层：点击/联动规则 */
  events?: readonly SceneEventRule[]
}

/** 是否 3D 场景文档（列表分区/存储收窄用；按 `$schema` 判别，不深检内容） */
export function isSceneDoc(doc: unknown): doc is SceneDoc {
  if (!doc || typeof doc !== 'object') return false
  const d = doc as SceneDoc
  return (
    d.$schema === SCENE3D_SCHEMA_VERSION &&
    !!d.meta &&
    typeof d.meta === 'object' &&
    !Array.isArray(d.meta)
  )
}

/** 空白 3D 场景（空节点/空 objects；带非零灯光默认——上游全零灯光会黑场，hmi-studio 实测踩过） */
export function blankSceneDoc(name: string): SceneDoc {
  return {
    $schema: SCENE3D_SCHEMA_VERSION,
    meta: { name, group: '', unit_m: 1, home: { pos: [15, 11, 17], target: [-2, 1, -1] } },
    nodes: [],
    links: [],
    objects: [],
    scene: {
      lightingConfig: {
        enabled: true, ambient: 0.85, hemisphere: 1.8, key: 3,
        fill: 2, head: 1.5, azimuth: 45, elevation: 55, exposure: 1.25,
      },
    },
    bindings: [],
    events: [],
  }
}

// ── 派生查询（纯函数；v1/v2 双形态都覆盖）─────────────────────────────

/** 合成字段判定（默认 = 任一段 `__` 前缀，与 2D lib/binds 同口径；runtime.ts 可注入替换） */
export function isSyntheticSceneField(field: string): boolean {
  const segs = field.split('.')
  return segs[0].startsWith('__') || segs.slice(1).some((s) => s.startsWith('__'))
}

/**
 * 场景文档 → SSE 订阅字段集（v1 points + v2 bindings；去重排序）。
 * 合成字段（`__` 前缀，如 `dev.__prio`）不进订阅面——由宿主推送，与 2D 同口径。
 */
export function sceneBindFields(doc: SceneDoc): string[] {
  const out = new Set<string>()
  for (const n of doc.nodes ?? []) {
    if (n.points?.value) out.add(n.points.value)
    if (n.points?.status) out.add(n.points.status)
  }
  for (const b of doc.bindings ?? []) {
    if (b?.field && b.field.includes('.') && !isSyntheticSceneField(b.field)) out.add(b.field)
  }
  for (const l of doc.links ?? []) if (l.flow) out.add(l.flow)
  return [...out].sort()
}

/** 场景文档 → 涉及的宿主对象 id 集（v1 devId + v2 bindings.devId + 绑定 field 前段） */
export function sceneDevs(doc: SceneDoc): string[] {
  const out = new Set<string>()
  for (const n of doc.nodes ?? []) if (n.devId) out.add(n.devId)
  for (const b of doc.bindings ?? []) {
    if (b.devId) out.add(b.devId)
    else if (b.field) {
      const i = b.field.indexOf('.')
      if (i > 0) out.add(b.field.slice(0, i))
    }
  }
  return [...out].sort()
}

/** 运行页渲染路径分派：有 objects 走 v2 编辑器产物路径，否则走 v1 程序化路径 */
export function isEditorScene(doc: SceneDoc): boolean {
  // SceneDoc.objects 是可选只读数组；strict 下经 unknown 中转收窄（直接断言域不足会报 TS2352）
  return Array.isArray((doc as unknown as { objects?: unknown[] }).objects)
}

/**
 * schema 版本迁移骨架（B1 只登记版本；future: `/2` 时在此串接 v1→v2 的字段映射）。
 * 迁移是**纯函数**：输入旧文档，输出新文档；不认识版本原样返回并由调用方决定拒绝。
 */
export function migrateSceneDoc(doc: unknown): { doc: SceneDoc | null; from: string | null } {
  if (!isSceneDoc(doc)) return { doc: null, from: null }
  // 当前只有 /1：无迁移动作
  return { doc, from: SCENE3D_SCHEMA_VERSION }
}
