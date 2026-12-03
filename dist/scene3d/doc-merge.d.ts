import { SceneDoc } from './scene-doc';
import { SceneStoreAdapter } from './store-adapter';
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
    objects: unknown[];
    metadata: Record<string, unknown>;
}
/** 上游 `saveScene` 的载荷（顶层字段，不是 metadata 包裹——勿按 metadata 结构解析） */
export interface UpstreamSavePayload {
    id?: string;
    objects?: unknown[];
    name?: string;
    description?: string;
    cameraFar?: number;
    environmentUrl?: string | null;
    lightingConfig?: unknown;
    gisConfig?: unknown;
    nodeGraph?: unknown[];
    deletedSourceNodes?: unknown[];
    [k: string]: unknown;
}
/** 3D 文档 → 上游 `{objects, metadata}` */
export declare function docToUpstream(doc: SceneDoc): UpstreamSceneData;
/**
 * 上游保存载荷 → 3D 文档（三路装配，见文件头）。
 * `semantic` = 编辑器当前文档；缺省（null）时语义层退回加载时文档。
 * 语义层用 `??` 判缺：编辑器文档里的显式空数组是「用户删光了」，必须尊重，不能回退旧值。
 * `payload.name` / `payload.description` 来自 SceneSettingsPanel（审查 A1，2026-12-02）：
 * 仅当载荷显式给出时覆盖 `meta` 对应字段，其余 meta 键（group/unit_m/home）保留。
 */
export declare function mergeSceneDoc(base: SceneDoc | null, payload: UpstreamSavePayload, semantic?: SceneDoc | null): SceneDoc;
/** 乐观锁冲突（宿主 `SceneStoreAdapter.save` 返回 `reason:'conflict'`） */
export declare class SceneConflictError extends Error {
    readonly currentVersion: number;
    /** 兼容按 HTTP 语义判错的调用方（上游/hmi-studio 适配器历史上的 409 形态） */
    readonly status = 409;
    readonly body: {
        current_version: number;
    };
    constructor(currentVersion: number);
}
/** 鸭子类型判别（跨模块副本时 instanceof 不可靠） */
export declare function isSceneConflict(e: unknown): e is SceneConflictError;
/** 上游 `DBManager` 面（vendor PersistenceManager 实际调用的子集） */
export interface UpstreamDbManager {
    apiBaseUrl: string;
    getSceneData(sceneId: string): Promise<UpstreamSceneData>;
    saveScene(payload: UpstreamSavePayload): Promise<{
        success: true;
        version: number;
    }>;
    /** 乐观锁冲突后置位；置位期间 saveScene 直接拒绝（不发请求），重新 getSceneData 才清除 */
    hasConflict(): boolean;
    /** 最近一次 load/save 得到的服务端版本 */
    getVersion(): number;
}
export interface UpstreamDbManagerOptions {
    /** 编辑器当前文档（语义层唯一真相）；缺省 = 只用加载时文档 */
    getSemantic?: () => SceneDoc | null;
    /** 载荷缺 id 时的场景 id 来源 */
    getSceneId?: () => string;
    /** 乐观锁冲突回调（任何保存路径含 Toolbar 💾 撞 409 时同步通知编辑器） */
    onConflict?: (currentVersion: number) => void;
    /**
     * 加载完成回调（单一 GET 通道，P2-2）：vendor PersistenceManager 的 loadScene 是唯一加载入口，
     * 壳层（MtSceneEditor）不再自己 adapter.load——否则同一场景首次挂载发两次 GET。
     */
    onLoaded?: (sceneId: string, doc: SceneDoc, version: number) => void;
}
/**
 * `SceneStoreAdapter` → 上游 `DBManager` 形状的桥。
 * 版本号（乐观锁）：加载时记下、保存时带上、成功后更新；冲突抛 `SceneConflictError` 且此后不再尝试。
 */
export declare function createUpstreamDbManager(adapter: SceneStoreAdapter, opts?: UpstreamDbManagerOptions): UpstreamDbManager;
