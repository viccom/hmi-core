/**
 * `@iotgit/hmi-core/3d` 子入口（里程碑 B2）。
 *
 * 内容：3D 场景契约（B1）+ `MtSceneEditor`/`MtSceneViewer` 组件 + vendor 渲染引擎。
 * **ESM-only**（three 系无 UMD 兼容面；`<script>` 场景不消费 3D）。
 *
 * 依赖形态：`three` / `pinia` 是 optional peer——只 import 本子入口的宿主需要装它们；
 * 纯 2D 消费者零负担（主 bundle 不含 three，gate 有指纹断言）。
 */
export * from './scene-doc';
export * from './store-adapter';
export * from './asset-library';
export * from './runtime';
export * from './runtime-context';
export * from './binding-ops';
export * from './device-tree-types';
export { default as MtSceneEditor } from './components/mt-scene-editor.vue';
export { default as MtSceneViewer } from './components/mt-scene-viewer.vue';
export { SceneManager, PersistenceManager } from './vendor/meteor3d/core/index.js';
export { docToUpstream, type UpstreamSceneData } from './doc-merge';
export { applyBindingEffect, type ViewerSceneManagerLike, type ViewerObjectLike, type ViewerMaterialLike, } from './viewer-effects';
