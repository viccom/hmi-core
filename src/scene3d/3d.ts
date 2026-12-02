/**
 * `@iotgit/hmi-core/3d` 子入口（里程碑 B2）。
 *
 * 内容：3D 场景契约（B1）+ `MtSceneEditor`/`MtSceneViewer` 组件 + vendor 渲染引擎。
 * **ESM-only**（three 系无 UMD 兼容面；`<script>` 场景不消费 3D）。
 *
 * 依赖形态：`three` / `pinia` 是 optional peer——只 import 本子入口的宿主需要装它们；
 * 纯 2D 消费者零负担（主 bundle 不含 three，gate 有指纹断言）。
 */
export * from './scene-doc'
export * from './store-adapter'
export * from './asset-library'
export * from './runtime'
export * from './runtime-context'
export * from './binding-ops'
export * from './device-tree-types'
export { default as MtSceneEditor } from './components/mt-scene-editor.vue'
export { default as MtSceneViewer } from './components/mt-scene-viewer.vue'
// vendor core 引擎面（宿主运行页装配用：SceneManager/PersistenceManager）。
// 从内核唯一 vendor 副本导出，消费仓不再复制 vendor。
// **不导出** `DBManager`（上游 Meteor 自带后端客户端，v0.11.0 起）：内核的存储面是注入式
// `SceneStoreAdapter`（经 doc-merge 的桥供给 vendor），没有任何消费者用到上游后端客户端。
export { SceneManager, PersistenceManager } from './vendor/meteor3d/core/index.js'
// 宿主自装配运行页（直接 new SceneManager）时复用的内核逻辑——与 MtSceneViewer 同一份实现，
// 消费仓不得再复制一份（hmi-studio-v2 曾各有一份绑定落地/文档装配逻辑）。
export { docToUpstream, type UpstreamSceneData } from './doc-merge'
export {
  applyBindingEffect,
  type ViewerSceneManagerLike,
  type ViewerObjectLike,
  type ViewerMaterialLike,
} from './viewer-effects'
