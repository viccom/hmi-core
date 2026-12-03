/**
 * sceneService 适配桩（本地替换上游 `services/sceneService.js`）。
 *
 * 上游服务层打 Meteor 自带后端（`/api/scene/...`，Express+MongoDB）。内核不绑定任何后端
 * （五问 Q1）：这里只保留被面板用到的两个函数，写路径全部**委派**给注入的保存桥——
 *   - saveInitialView(sceneId, view)      → 委派壳层保存桥（适配器 + 乐观锁 + 语义层合并）
 *   - uploadSceneThumbnail(sceneId, blob) → 委派宿主注入的缩略图存储（无注入则显式报错）
 * 列表/新建/删除/精选属应用生命周期（五问 Q4），由宿主页面承担，不在内核实现。
 *
 * **写路径纪律（2026-11-28 收口）**：本文件**不得自己 GET+PUT**。
 * 原实现自己读-改-写文档，绕开了适配器 → ① 服务器版本已 +1 而适配器缓存的 version 变旧
 * → 下一次保存必撞 409；② 适配器合并时用旧 `lastDoc.scene` 打底 → 刚存的视角被回退。
 */

// [B2] 保存桥由注入上下文带入：MtSceneEditor 在 provide 后调 setSceneServiceBridge(...) 完成绑定。
let sceneBridge = null
export function setSceneServiceBridge(bridge) {
  sceneBridge = bridge
}

/** 保存初始视角：委派给壳层注入的唯一保存链路（适配器 + 乐观锁 + 语义层合并） */
export async function saveInitialView(sceneId, view) {
  if (!sceneBridge?.saveInitialView) {
    // 不静默降级成「自己写」——那正是版本漂移与视角回退的来源
    throw new Error('当前环境未注入场景保存桥（setSceneServiceBridge），无法保存初始视角')
  }
  return sceneBridge.saveInitialView(view)
}

/** 场景封面：委派宿主注入的缩略图存储（SceneRuntime/MtSceneEditor 的 `thumbnailStore`）；
 *  未注入时**显式抛错**，让上游面板显示「初始视角已保存，但场景封面保存失败」，
 *  而不是谎报「已保存」 */
export async function uploadSceneThumbnail(sceneId, blob) {
  if (!sceneBridge?.uploadThumbnail) {
    throw new Error('内核未提供场景封面存储能力（宿主尚未注入 thumbnailStore）')
  }
  return sceneBridge.uploadThumbnail(sceneId, blob)
}
