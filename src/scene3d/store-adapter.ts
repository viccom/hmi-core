/**
 * 3D 场景存储适配器接口（里程碑 B1）
 *
 * 五问边界：存储是**宿主能力**（rs-iot `/api/v1/scenes` 资源族）——内核只定义接口，
 * 实现在消费仓（v2 的 `ScenesDbManager` 改造后实现本接口）。
 *
 * 乐观锁语义（与 rs-iot `if_version` 对齐，来自 hmi-studio 适配器的实测教训）：
 *  - `load` 返回文档与它的服务端版本；
 *  - `save` 带 `expectedVersion`；服务端版本不一致时**不覆盖**，返回
 *    `{ ok:false, reason:'conflict', currentVersion }`——由 UI 决定提示/重载，
 *    内核不自动重试（多标签静默互相覆盖是 hmi-studio 实测过的事故）；
 *  - `versions`/`rollback` 支撑版本面板；宿主可返回不支持（`versions: null` 形态由
 *    实现自定——本接口不强制）。
 *
 * 错误约定：网络/服务端错误**抛异常**（宿主的 HTTP 客户端语义）；
 * 乐观锁冲突**不抛**（返回值判别），因为它是正常业务分支而非故障。
 */
import type { SceneDoc } from './scene-doc'

export interface SceneLoadResult {
  doc: SceneDoc
  /** 服务端当前版本（save 的 expectedVersion 基准） */
  version: number
}

export type SceneSaveResult =
  | { ok: true; version: number }
  | { ok: false; reason: 'conflict'; currentVersion: number }
  | { ok: false; reason: 'invalid'; message: string }

export interface SceneVersionMeta {
  seq: number
  time: string
  author?: string
  comment?: string
}

export interface SceneStoreAdapter {
  /** 加载场景文档（含服务端版本）。不存在时抛宿主语义的异常或返回 null——实现自定，TSDoc 写明 */
  load(id: string): Promise<SceneLoadResult | null>
  /**
   * 保存场景（乐观锁）。`expectedVersion` 缺省 = 不做版本检查（新建场景）。
   * 实现必须保证：conflict 时**不写入**。
   */
  save(id: string, doc: SceneDoc, expectedVersion?: number): Promise<SceneSaveResult>
  /** 全部场景 id（列表页） */
  list(): Promise<string[]>
  /** 版本元数据列表（无版本能力的实现返回空数组） */
  versions(id: string): Promise<SceneVersionMeta[]>
  /** 回滚到指定版本（走宿主的版本机制）；返回回滚后的当前版本 */
  rollback(id: string, toVersion: number, expectedVersion?: number): Promise<SceneSaveResult>
  /** 删除场景（列表页；实现自行处理级联语义） */
  remove(id: string): Promise<void>
}
