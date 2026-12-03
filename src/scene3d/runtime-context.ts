/**
 * 3D 运行时注入上下文（里程碑 B2）
 *
 * 取代 hmi-studio 的 `window.__hmi3d`（PATCH-01/03/05 的注入点）与 PATCH-02 的
 * vue-router 依赖——内核组件不得读写 window 全局、不得依赖 vue-router（五问 Q4）。
 *
 * 提供方：`MtSceneEditor` / `MtSceneViewer` 组件（props → provide）；
 * 消费方：vendor 的 `Viewport.vue` / `Toolbar.vue` / `LibraryPanel.vue`。
 * 宿主经组件 props 传入自己的 `SceneStoreAdapter` / `SceneAssetLibrary` 实现。
 */
import { inject, provide, getCurrentInstance } from 'vue'
import type { InjectionKey } from 'vue'
import type { SceneDoc, SceneView } from './scene-doc'
import type { SceneStoreAdapter } from './store-adapter'
import type { SceneAssetLibrary } from './asset-library'
import { emptyAssetLibrary } from './asset-library'

export interface SceneRuntime {
  /** 场景 id（替代 PATCH-02 的 route.params 读取；props 传入） */
  sceneId: string
  /** 存储适配器（替代 PATCH-01 的 window.__hmi3d.createDbManager） */
  storeAdapter: SceneStoreAdapter
  /** 资产库（替代 PATCH-05 的 buildIndustrialPart + PATCH-06 的物料清单） */
  assetLibrary: SceneAssetLibrary
  /** 自动保存间隔毫秒（PATCH-03；0 = 关闭——与 rs-iot 乐观锁的实测冲突见 PATCHES.md） */
  autoSaveMs?: number
  /**
   * 编辑器当前文档——语义层（bindings/events/meta/initialView）的唯一真相。
   * 存储桥在**保存时**读取它（vendor 的 saveScene 载荷不带语义层）；返回 null = 尚未加载，桥退回加载时文档。
   */
  getDoc?: () => SceneDoc | null
  /** 保存初始视角的唯一写路径（替代 sceneService 的 window.__hmi3d.saveInitialView 委派）：写 doc 并落库，返回已保存视角 */
  saveInitialView?: (view: SceneView) => Promise<SceneView>
  /**
   * GIS 底图瓦片服务密钥（PATCH-08）：宿主自己的 key，内核不内置任何凭据。
   * 缺省空串 = 不加载底图瓦片（零请求）。
   */
  tileMapToken?: string
  /** 乐观锁冲突通知（任何保存路径含 vendor Toolbar 💾 撞 409 时同步到壳层停自动保存并通知宿主） */
  onConflict?: (currentVersion: number) => void
  /**
   * 加载完成通知（P2-2）：vendor 的 loadScene 是唯一加载入口，壳层经此取得语义文档，
   * 不再自己 `adapter.load`（避免同一场景首次挂载两次 GET）。
   */
  onDocLoaded?: (sceneId: string, doc: SceneDoc, version: number) => void
  /**
   * 场景封面缩略图存储（P3-3）：宿主注入后端能力（rs-iot 等）；缺省时面板显式提示失败。
   * 入参是 vendor 截图的 Blob，返回缩略图 URL/路径（写入 `scene.thumbnail`）。
   */
  saveThumbnail?: (sceneId: string, blob: unknown) => Promise<string>
}

export const SCENE_RUNTIME_KEY: InjectionKey<SceneRuntime> = Symbol('hmi-core-scene-runtime')

/** vendor 组件侧读取；脱离提供方单独渲染时抛错（缺 storeAdapter 无法加载场景，属配置错误） */
export function useSceneRuntime(): SceneRuntime {
  const ctx = getCurrentInstance() ? inject(SCENE_RUNTIME_KEY, null) : null
  if (!ctx) {
    throw new Error(
      '[hmi-core] SceneRuntimeContext 未注入——vendor 组件必须挂在使用 SceneRuntimeProvider 的页面下，' +
        '或直接使用 MtSceneEditor/MtSceneViewer'
    )
  }
  return ctx
}

/** MtSceneEditor/MtSceneViewer 侧提供 */
export function provideSceneRuntime(runtime: SceneRuntime): void {
  provide(SCENE_RUNTIME_KEY, runtime)
}

/** 空库兜底（物料库可缺省；storeAdapter 不可缺省） */
export const defaultAssetLibrary = emptyAssetLibrary
