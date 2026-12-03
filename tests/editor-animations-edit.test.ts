import { describe, it, expect } from 'vitest'
import {
  ANIMATABLE_KEYS,
  createAnimation,
  createFrame,
  cloneAnimations,
  isPropertyEnabled,
  nextAnimationName,
  sanitizeAnimations,
  setFrameProperty,
  toggleFrameProperty,
} from '../src/components/mt-edit/animations-edit'

/** R-P2：帧动画编辑纯函数层（面板写入前清洗，避免引擎按 name 静默覆盖/链断） */
describe('animations-edit', () => {
  it('默认动画/帧形状符合引擎契约（cycle=0 无限、linear、duration 300）', () => {
    const a = createAnimation('动画1')
    expect(a.name).toBe('动画1')
    expect(a.cycle).toBe(0)
    expect(a.frames).toHaveLength(1)
    expect(a.frames[0]).toMatchObject({ properties: {}, duration: 300, timing_function: 'linear' })
  })

  it('nextAnimationName 不与现有名冲突', () => {
    expect(nextAnimationName([])).toBe('动画1')
    expect(nextAnimationName([{ name: '动画2', frames: [] }])).toBe('动画3')
    expect(nextAnimationName([{ name: '动画2', frames: [] }, { name: '动画3', frames: [] }])).toBe('动画4')
  })

  it('sanitizeAnimations：空名丢弃、重名加后缀、next 指向不存在或自己则删除', () => {
    const out = sanitizeAnimations([
      { name: '  ', frames: [createFrame()] },
      { name: 'run', cycle: 2.7, next: 'ghost', frames: [createFrame()] },
      { name: 'run', cycle: -3, next: 'run', frames: [createFrame()] },
    ])
    expect(out.map((a) => a.name)).toEqual(['run', 'run2'])
    expect(out[0].cycle).toBe(3)
    expect(out[0].next).toBeUndefined()
    expect(out[1].cycle).toBe(0)
    // 重名改名为 run2 后，原来的「自指 next=run」变成指向第一段（链有效，保留）
    expect(out[1].next).toBe('run')
  })

  it('sanitizeAnimations：next 指向存在且非自己时保留', () => {
    const out = sanitizeAnimations([
      { name: 'a', next: 'b', frames: [createFrame()] },
      { name: 'b', frames: [createFrame()] },
    ])
    expect(out[0].next).toBe('b')
  })

  it('sanitizeFrame：只保留可动画键的有限数值；transitional 只跟已启用键；duration 夹到 ≥1', () => {
    const out = sanitizeAnimations([
      {
        name: 'x',
        frames: [
          {
            properties: { left: 10, top: Number.NaN, bogus: 5, opacity: 0.5 } as never,
            transitional: { left: true, top: true, opacity: false } as never,
            duration: 0.2,
            timing_function: 'unknown' as never,
          },
        ],
      },
    ])
    const f = out[0].frames[0]
    expect(f.properties).toEqual({ left: 10, opacity: 0.5 })
    expect(f.transitional).toEqual({ left: true })
    expect(f.duration).toBe(1)
    expect(f.timing_function).toBe('linear')
  })

  it('toggleFrameProperty / setFrameProperty / isPropertyEnabled', () => {
    const f0 = createFrame()
    expect(ANIMATABLE_KEYS.every((k) => !isPropertyEnabled(f0, k))).toBe(true)

    const f1 = toggleFrameProperty(f0, 'left', true)
    expect(isPropertyEnabled(f1, 'left')).toBe(true)
    expect(f1.properties.left).toBe(0)
    expect(f1.transitional?.left).toBe(true)

    const f2 = setFrameProperty(f1, 'left', 120)
    expect(f2.properties.left).toBe(120)

    const f3 = toggleFrameProperty(f2, 'left', false)
    expect(isPropertyEnabled(f3, 'left')).toBe(false)
    expect(f3.transitional?.left).toBeUndefined()
    // 原对象不被修改（纯函数）
    expect(f0).toEqual(createFrame())
  })

  it('cloneAnimations 深拷贝：改副本不影响源（历史快照安全）', () => {
    const src = [createAnimation('a')]
    const copy = cloneAnimations(src)
    copy[0].frames[0].properties.left = 9
    expect(src[0].frames[0].properties.left).toBeUndefined()
  })
})
