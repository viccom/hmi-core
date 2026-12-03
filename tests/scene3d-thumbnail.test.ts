import { describe, it, expect, vi, afterEach } from 'vitest'
// vendor JS 的类型面由 `src/scene3d/vue-shim.d.ts` 声明（不补 vendor d.ts——见 architecture §5）
import { setSceneServiceBridge, uploadSceneThumbnail } from '../src/scene3d/vendor/meteor3d/editor/services/sceneService.js'

/**
 * 审查 P3-3（2026-12-03）：3D 场景封面存储是**宿主注入点**。
 * 注入 `thumbnailStore` 时 sceneService 委派给它；未注入时显式抛错（不谎报成功）。
 */
afterEach(() => setSceneServiceBridge(null))

describe('sceneService.uploadSceneThumbnail（宿主注入）', () => {
  it('注入后委派 (sceneId, blob) 并回传缩略图 URL', async () => {
    const upload = vi.fn(async () => '/api/v1/scenes/s1/thumb.png')
    setSceneServiceBridge({ saveInitialView: vi.fn(), uploadThumbnail: upload })
    const blob = { size: 1 }
    await expect(uploadSceneThumbnail('s1', blob)).resolves.toBe('/api/v1/scenes/s1/thumb.png')
    expect(upload).toHaveBeenCalledWith('s1', blob)
  })

  it('未注入 thumbnailStore 时显式抛错（面板据此提示封面保存失败）', async () => {
    setSceneServiceBridge({ saveInitialView: vi.fn() })
    await expect(uploadSceneThumbnail('s1', {})).rejects.toThrow(/thumbnailStore/)
  })
})
