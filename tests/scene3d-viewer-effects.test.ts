import { describe, it, expect, vi } from 'vitest'
import { applyBindingEffect, type ViewerSceneManagerLike } from '../src/scene3d/viewer-effects'

/**
 * 审查 A10（2026-12-02）：MtSceneViewer 绑定效果落地。
 * - `animationSpeed` 必须调用 animationManager.setAnimationSpeed，缺管理器时返回 false（不再空操作假报 true）
 * - `label` 经 labelManager.createLabel/updateLabel 落地，缺管理器或位置时返回 false
 */
describe('applyBindingEffect（审查 A10）', () => {
  const makeSm = (over: Partial<ViewerSceneManagerLike> = {}): ViewerSceneManagerLike => ({
    findObjectByBid: (bid) => (bid === 'b1' ? { visible: true, position: { x: 1, y: 2, z: 3 }, material: { color: { setHex: vi.fn() }, emissive: { setHex: vi.fn() }, emissiveIntensity: 0 } } : null),
    ...over,
  })

  it('animationSpeed：有 animationManager 时委派并返回其结果', () => {
    const setAnimationSpeed = vi.fn(() => true)
    const sm = makeSm({ animationManager: { setAnimationSpeed } })
    expect(applyBindingEffect(sm, 'b1', { kind: 'animationSpeed', speed: 1.5 })).toBe(true)
    expect(setAnimationSpeed).toHaveBeenCalledWith(expect.anything(), 1.5)
  })

  it('animationSpeed：缺 animationManager 时返回 false（不再假报 true）', () => {
    const sm = makeSm()
    expect(applyBindingEffect(sm, 'b1', { kind: 'animationSpeed', speed: 1.5 })).toBe(false)
  })

  it('label：首次 createLabel，后续同一 id 走 updateLabel', () => {
    const createLabel = vi.fn(() => 'lbl_1')
    const updateLabel = vi.fn()
    const created = new Set<string>()
    const sm = makeSm({ labelManager: { createLabel, updateLabel } })
    const eff = { kind: 'label' as const, id: 'lbl_1', text: '12.3 kW', position: [1, 2, 3] as [number, number, number], color: '#1de0ff' }

    expect(applyBindingEffect(sm, 'b1', eff, created)).toBe(true)
    expect(createLabel).toHaveBeenCalledTimes(1)
    expect(createLabel).toHaveBeenCalledWith(expect.objectContaining({ id: 'lbl_1', position: { x: 1, y: 2, z: 3 }, content: '12.3 kW' }))
    expect(updateLabel).not.toHaveBeenCalled()

    expect(applyBindingEffect(sm, 'b1', { ...eff, text: '15.0 kW' }, created)).toBe(true)
    expect(createLabel).toHaveBeenCalledTimes(1)
    expect(updateLabel).toHaveBeenCalledWith('lbl_1', { content: '15.0 kW' })
  })

  it('label：缺 labelManager 返回 false', () => {
    const sm = makeSm()
    expect(applyBindingEffect(sm, 'b1', { kind: 'label', id: 'lbl_1', text: '1', position: [0, 0, 0], color: '#fff' })).toBe(false)
  })

  it('label：未给 position 时回退对象自身 position；对象也无位置则返回 false', () => {
    const createLabel = vi.fn(() => 'lbl_2')
    const sm = makeSm({ labelManager: { createLabel, updateLabel: vi.fn() } })
    expect(applyBindingEffect(sm, 'b1', { kind: 'label', id: 'lbl_2', text: 'ok', color: '#fff' })).toBe(true)
    expect(createLabel).toHaveBeenCalledWith(expect.objectContaining({ position: { x: 1, y: 2, z: 3 } }))

    const smNoPos = makeSm({
      findObjectByBid: () => ({ visible: true }),
      labelManager: { createLabel: vi.fn(), updateLabel: vi.fn() },
    })
    expect(applyBindingEffect(smNoPos, 'b1', { kind: 'label', id: 'lbl_3', text: 'no', color: '#fff' })).toBe(false)
  })

  it('label：绑定里配置的位置优先于对象自身位置（数值牌挂在配置处，不是对象原点）', () => {
    const createLabel = vi.fn(() => 'lbl_4')
    const sm = makeSm({ labelManager: { createLabel, updateLabel: vi.fn() } })
    expect(applyBindingEffect(sm, 'b1', { kind: 'label', id: 'lbl_4', text: '12', position: [7, 8, 9], color: '#fff' })).toBe(true)
    expect(createLabel).toHaveBeenCalledWith(expect.objectContaining({ position: { x: 7, y: 8, z: 9 } }))
  })

  it('color / emissive / visible 正常落地；目标不存在或 none 返回 false', () => {
    const setColor = vi.fn()
    const setEmissive = vi.fn()
    const mat = { color: { setHex: setColor }, emissive: { setHex: setEmissive }, emissiveIntensity: 0 }
    const obj = { visible: true, material: mat }
    const sm = makeSm({ findObjectByBid: (bid) => (bid === 'b1' ? obj : null) })

    expect(applyBindingEffect(sm, 'b1', { kind: 'color', hex: 0xff0000 })).toBe(true)
    expect(setColor).toHaveBeenCalledWith(0xff0000)
    expect(applyBindingEffect(sm, 'b1', { kind: 'emissive', hex: 0x00ff00, intensity: 2 })).toBe(true)
    expect(setEmissive).toHaveBeenCalledWith(0x00ff00)
    expect(mat.emissiveIntensity).toBe(2)
    expect(applyBindingEffect(sm, 'b1', { kind: 'visible', visible: false })).toBe(true)
    expect(obj.visible).toBe(false)
    expect(applyBindingEffect(sm, 'missing', { kind: 'visible', visible: true })).toBe(false)
    expect(applyBindingEffect(sm, 'b1', { kind: 'none' })).toBe(false)
  })
})
