import { globalStore } from './global'
import { cacheStore } from './cache'

/**
 * 重置编辑器的「瞬态状态」（第二次审查 M10，review-2026-12-01-b）。
 *
 * 换文档时必须调用：否则同一实例连续打开两个画面会沿用上个画面的绘制意图、拖入模板、
 * 选中、锁定、剪贴板、吸附补偿与参考线状态。
 *
 * 调用点（必须保持一致，别再只改一处）：
 *   - `MtEdit.setImportJson`（宿主换画面）
 *   - 工具栏「导入」对话框 `onImportYes`（此前完全绕过重置，选中/剪贴板/历史全残留）
 */
export function resetEditorTransientState(): void {
  globalStore.setIntention('none')
  globalStore.setCreateItemInfo(null)
  globalStore.setSelectItems([])
  globalStore.lock = false
  cacheStore.setCopy([])
  // 吸附补偿与参考线：上一次拖拽留下的非零补偿会持续叠加到后续拖拽
  globalStore.adsorp_diff.x = 0
  globalStore.adsorp_diff.y = 0
  globalStore.guideCfg.x.display = false
  globalStore.guideCfg.y.display = false
  globalStore.setRealTimeData({ show: false, text: '' })
  cacheStore.setBoundingBox([])
  cacheStore.setAdsorbPoint([])
}
