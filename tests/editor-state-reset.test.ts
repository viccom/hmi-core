import { describe, it, expect, beforeEach } from 'vitest'
import { globalStore } from '../src/components/mt-edit/store/global'
import { cacheStore } from '../src/components/mt-edit/store/cache'
import { resetEditorTransientState } from '../src/components/mt-edit/store/editor-state'

/**
 * 第二次审查 M10 / L1（review-2026-12-01-b）：换文档必须重置「瞬态状态」。
 *
 * 此前只重置了 intention/create_item_info/选中/lock/剪贴板；导入对话框还完全绕过了重置。
 * 新增字段：吸附补偿（不归零会持续叠加到后续拖拽）、参考线、实时 HUD、包围盒/吸附点缓存。
 */
beforeEach(() => cacheStore.reset([]))

describe('resetEditorTransientState', () => {
  it('清空全部瞬态字段（含吸附补偿/参考线/HUD/缓存）', () => {
    globalStore.setIntention('create')
    globalStore.setCreateItemInfo({ id: 'tpl', tag: 'ah-pump' } as never)
    globalStore.setSelectItems(['ghost'])
    globalStore.lock = true
    cacheStore.setCopy([{ id: 'old' }] as never)
    globalStore.adsorp_diff.x = 5
    globalStore.adsorp_diff.y = -3
    globalStore.guideCfg.x.display = true
    globalStore.guideCfg.y.display = true
    globalStore.setRealTimeData({ show: true, text: '10x20' })
    cacheStore.setBoundingBox([{ id: 'b' } as never])
    cacheStore.setAdsorbPoint([{ x: 1, y: 2 } as never])

    resetEditorTransientState()

    expect(globalStore.intention).toBe('none')
    expect(globalStore.create_item_info).toBeNull()
    expect(globalStore.selected_items_id).toEqual([])
    expect(globalStore.lock).toBe(false)
    expect(cacheStore.copy).toEqual([])
    expect(globalStore.adsorp_diff).toEqual({ x: 0, y: 0 })
    expect(globalStore.guideCfg.x.display).toBe(false)
    expect(globalStore.guideCfg.y.display).toBe(false)
    expect(globalStore.real_time_data.show).toBe(false)
    expect(cacheStore.boundingBox).toEqual([])
    expect(cacheStore.adsorbPoint).toEqual([])
  })

  it('不动文档与历史栈（那是调用方的职责）', async () => {
    cacheStore.reset([{ id: 'a', binfo: { left: 1, top: 1, width: 1, height: 1, angle: 0 }, props: {}, events: [] } as never])
    const docBefore = JSON.stringify(globalStore.done_json)
    resetEditorTransientState()
    expect(JSON.stringify(globalStore.done_json)).toBe(docBefore)
  })
})
