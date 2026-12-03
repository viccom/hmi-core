import { SCENE3D_SCHEMA_VERSION, blankSceneDoc, type SceneDoc } from './scene-doc'
import type { SceneStoreAdapter } from './store-adapter'

/**
 * 上游 PersistenceManager 的存储面 ↔ 内核 `SceneStoreAdapter` 契约之间的文档装配（里程碑 B2，
 * 2026-12-02 审查 H1 后从 vendor `Viewport.vue` 的闭包抽出——内核逻辑不放 vendor 目录）。
 *
 * 为什么需要这一层：vendor 的 `loadScene/saveScene` 只认识 `{objects, metadata}` 与
 * 「对象 + 场景配置」载荷——它**不序列化语义层**（bindings/events/meta/initialView）。
 * 文档由三部分装配：
 *   - objects / scene 的 6 个 vendor 键：来自上游载荷（编辑器态）
 *   - 语义层 bindings/events/meta 与 scene.initialView/thumbnail：来自**编辑器持有的文档**
 *     （`MtSceneEditor` 的 doc，面板改动的唯一真相；经 `getSemantic` 在保存时读取）
 *   - 其余（v1 nodes/links、$schema）：加载时的文档打底
 * 来源：hmi-studio `adapter/store-adapter.ts` 的 `ScenesDbManager`（MIT）合并语义。
 */

/** 上游 `loadScene` 消费的形状（scene 子对象摊平到 metadata，上游 restoreScene 直接读 `metadata.<key>`） */
export interface UpstreamSceneData {
  objects: unknown[]
  metadata: Record<string, unknown>
}

/** 上游 `saveScene` 的载荷（顶层字段，不是 metadata 包裹——勿按 metadata 结构解析） */
export interface UpstreamSavePayload {
  id?: string
  objects?: unknown[]
  name?: string
  description?: string
  cameraFar?: number
  environmentUrl?: string | null
  lightingConfig?: unknown
  gisConfig?: unknown
  nodeGraph?: unknown[]
  deletedSourceNodes?: unknown[]
  [k: string]: unknown
}

/** 上游载荷会下发的 scene 键（ PersistenceManager.saveScene 实际给的子集；undefined = 本次未给） */
const PAYLOAD_SCENE_KEYS = ['cameraFar', 'environmentUrl', 'lightingConfig', 'gisConfig', 'nodeGraph', 'deletedSourceNodes'] as const
/** 上游 `restoreScene` 认的 metadata 键 = 载荷键 + 壳层写入的 2 个 */
const META_KEYS = [...PAYLOAD_SCENE_KEYS, 'initialView', 'thumbnail'] as const
/** 由编辑器文档（而非上游载荷）负责的 scene 键 */
const SEMANTIC_SCENE_KEYS = ['initialView', 'thumbnail'] as const

/** 3D 文档 → 上游 `{objects, metadata}` */
export function docToUpstream(doc: SceneDoc): UpstreamSceneData {
  const scene = (doc.scene ?? {}) as Record<string, unknown>
  const metadata: Record<string, unknown> = { name: doc.meta?.name, group: doc.meta?.group }
  if (typeof doc.meta?.description === 'string') metadata.description = doc.meta.description
  for (const k of META_KEYS) if (k in scene) metadata[k] = scene[k]
  return { objects: (doc.objects ?? []) as unknown[], metadata }
}

/**
 * 上游保存载荷 → 3D 文档（三路装配，见文件头）。
 * `semantic` = 编辑器当前文档；缺省（null）时语义层退回加载时文档。
 * 语义层用 `??` 判缺：编辑器文档里的显式空数组是「用户删光了」，必须尊重，不能回退旧值。
 * `payload.name` / `payload.description` 来自 SceneSettingsPanel（审查 A1，2026-12-02）：
 * 仅当载荷显式给出时覆盖 `meta` 对应字段，其余 meta 键（group/unit_m/home）保留。
 */
export function mergeSceneDoc(
  base: SceneDoc | null,
  payload: UpstreamSavePayload,
  semantic: SceneDoc | null = null,
): SceneDoc {
  const scene: Record<string, unknown> = { ...(base?.scene ?? {}) }
  for (const k of PAYLOAD_SCENE_KEYS) {
    if (payload[k] !== undefined) scene[k] = payload[k]
  }
  const semanticScene = semantic?.scene
  if (semanticScene) {
    for (const k of SEMANTIC_SCENE_KEYS) {
      if (semanticScene[k] !== undefined) scene[k] = semanticScene[k]
    }
  }
  const baseMeta = semantic?.meta ?? base?.meta ?? blankSceneDoc(String(payload.name ?? payload.id ?? '')).meta
  const meta: SceneDoc['meta'] = {
    ...baseMeta,
    ...(typeof payload.name === 'string' && payload.name.length > 0 ? { name: payload.name } : {}),
    ...(typeof payload.description === 'string' ? { description: payload.description } : {}),
  }
  return {
    nodes: [],
    links: [],
    ...(base ?? {}),
    $schema: base?.$schema ?? SCENE3D_SCHEMA_VERSION,
    meta,
    objects: (payload.objects ?? base?.objects ?? []) as unknown[],
    scene,
    bindings: [...(semantic?.bindings ?? base?.bindings ?? [])],
    events: [...(semantic?.events ?? base?.events ?? [])],
  } as SceneDoc
}

/** 键序无关的规范 JSON 串，用于保存前脏检查（审查 A2，2026-12-02） */
function canonicalJson(v: unknown): string {
  if (v === null || typeof v !== 'object') return JSON.stringify(v)
  if (Array.isArray(v)) return '[' + v.map((item) => (item === undefined ? 'null' : canonicalJson(item))).join(',') + ']'
  const obj = v as Record<string, unknown>
  const keys = Object.keys(obj).filter((k) => obj[k] !== undefined).sort()
  return '{' + keys.map((k) => JSON.stringify(k) + ':' + canonicalJson(obj[k])).join(',') + '}'
}

function docSignature(d: SceneDoc): string {
  return canonicalJson({
    meta: d.meta,
    objects: d.objects ?? [],
    scene: d.scene ?? {},
    bindings: d.bindings ?? [],
    events: d.events ?? [],
  })
}

/** 乐观锁冲突（宿主 `SceneStoreAdapter.save` 返回 `reason:'conflict'`） */
export class SceneConflictError extends Error {
  readonly currentVersion: number
  /** 兼容按 HTTP 语义判错的调用方（上游/hmi-studio 适配器历史上的 409 形态） */
  readonly status = 409
  readonly body: { current_version: number }
  constructor(currentVersion: number) {
    super(`场景已被其他窗口修改（服务端当前版本 ${currentVersion}）`)
    this.name = 'SceneConflictError'
    this.currentVersion = currentVersion
    this.body = { current_version: currentVersion }
  }
}

/** 鸭子类型判别（跨模块副本时 instanceof 不可靠） */
export function isSceneConflict(e: unknown): e is SceneConflictError {
  return e instanceof SceneConflictError || (!!e && typeof e === 'object' && (e as { name?: unknown }).name === 'SceneConflictError')
}

/** 上游 `DBManager` 面（vendor PersistenceManager 实际调用的子集） */
export interface UpstreamDbManager {
  apiBaseUrl: string
  getSceneData(sceneId: string): Promise<UpstreamSceneData>
  saveScene(payload: UpstreamSavePayload): Promise<{ success: true; version: number }>
  /** 乐观锁冲突后置位；置位期间 saveScene 直接拒绝（不发请求），重新 getSceneData 才清除 */
  hasConflict(): boolean
  /** 最近一次 load/save 得到的服务端版本 */
  getVersion(): number
}

export interface UpstreamDbManagerOptions {
  /** 编辑器当前文档（语义层唯一真相）；缺省 = 只用加载时文档 */
  getSemantic?: () => SceneDoc | null
  /** 载荷缺 id 时的场景 id 来源 */
  getSceneId?: () => string
  /** 乐观锁冲突回调（任何保存路径含 Toolbar 💾 撞 409 时同步通知编辑器） */
  onConflict?: (currentVersion: number) => void
  /**
   * 加载完成回调（单一 GET 通道，P2-2）：vendor PersistenceManager 的 loadScene 是唯一加载入口，
   * 壳层（MtSceneEditor）不再自己 adapter.load——否则同一场景首次挂载发两次 GET。
   */
  onLoaded?: (sceneId: string, doc: SceneDoc, version: number) => void
}

/**
 * `SceneStoreAdapter` → 上游 `DBManager` 形状的桥。
 * 版本号（乐观锁）：加载时记下、保存时带上、成功后更新；冲突抛 `SceneConflictError` 且此后不再尝试。
 */
export function createUpstreamDbManager(
  adapter: SceneStoreAdapter,
  opts: UpstreamDbManagerOptions = {},
): UpstreamDbManager {
  let lastDoc: SceneDoc | null = null
  let cleanSig: string | null = null
  let version = 0
  let conflict = false
  return {
    apiBaseUrl: '',
    async getSceneData(sceneId) {
      const r = await adapter.load(sceneId)
      if (!r) throw new Error(`场景不存在：${sceneId}`)
      lastDoc = r.doc
      cleanSig = docSignature(r.doc)
      version = r.version
      conflict = false
      opts.onLoaded?.(sceneId, r.doc, r.version)
      return docToUpstream(r.doc)
    },
    async saveScene(payload) {
      if (conflict) throw new SceneConflictError(version)
      const id = String(payload.id ?? opts.getSceneId?.() ?? 'default')
      const next = mergeSceneDoc(lastDoc, payload, opts.getSemantic?.() ?? null)
      const sig = docSignature(next)
      // 审查 A2：与上次加载/保存的文档完全一致则跳过，避免上游定时器无改动时反复 PUT 涨版本
      if (cleanSig !== null && sig === cleanSig) {
        return { success: true, version }
      }
      const r = await adapter.save(id, next, version)
      // 主 tsconfig 非 strict：布尔判别式按真值不收窄，须显式 === true
      if (r.ok === true) {
        lastDoc = next
        cleanSig = sig
        version = r.version
        return { success: true, version: r.version }
      }
      if (r.reason === 'conflict') {
        conflict = true
        version = r.currentVersion
        opts.onConflict?.(r.currentVersion)
        throw new SceneConflictError(r.currentVersion)
      }
      throw new Error(r.message ?? '保存失败')
    },
    hasConflict: () => conflict,
    getVersion: () => version,
  }
}
