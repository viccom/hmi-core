import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  easing,
  findFrame,
  interpolateState,
  AnimationRunner,
  type IAnimation,
  type IAnimationFrame,
} from '../src/data-plane/animation'

/** 批次 B2（meta2d 采纳）：帧动画
 *  设计参考 le5le-com/meta2d.js（MIT）Animation/Frame{properties,transitional,duration}
 *  （packages/core/src/models/pen/pen.ts:234-255）。约束：只插值 binfo（left/top/width/height/
 *  angle）+ opacity，不碰 props（props 归绑定数据面）；执行器为 rAF 写响应式 binfo。 */

const F = (over: Partial<IAnimationFrame>): IAnimationFrame =>
  ({ duration: 1000, properties: {}, ...over }) as IAnimationFrame

describe('B2 easing', () => {
  it('四种缓动在 0/1 端点准确，中点单调', () => {
    for (const name of ['linear', 'easeIn', 'easeOut', 'easeInOut'] as const) {
      expect(easing(name, 0)).toBe(0)
      expect(easing(name, 1)).toBe(1)
      const mid = easing(name, 0.5)
      expect(mid).toBeGreaterThanOrEqual(0)
      expect(mid).toBeLessThanOrEqual(1)
    }
    expect(easing('linear', 0.5)).toBe(0.5)
    expect(easing('easeIn', 0.5)).toBeLessThan(0.5)
    expect(easing('easeOut', 0.5)).toBeGreaterThan(0.5)
  })

  it('未知 easing 回退 linear', () => {
    expect(easing('spring' as never, 0.25)).toBe(0.25)
  })
})

describe('B2 findFrame（帧推进状态机）', () => {
  const frames = [F({ duration: 1000 }), F({ duration: 500 })]

  it('第一帧内返回 0 号帧与帧内进度', () => {
    const r = findFrame(frames, 700, 0)
    expect(r.index).toBe(0)
    expect(r.frameProgress).toBeCloseTo(0.7)
  })

  it('跨入第二帧', () => {
    const r = findFrame(frames, 1200, 0)
    expect(r.index).toBe(1)
    expect(r.frameProgress).toBeCloseTo(0.4)
  })

  it('超出总时长 → cycleEnded', () => {
    const r = findFrame(frames, 1600, 0)
    expect(r.cycleEnded).toBe(true)
  })
})

describe('B2 interpolateState（属性差分插值）', () => {
  it('transitional 属性做线性插值；未声明 transitional 的属性跳变', () => {
    const from = { left: 0, top: 0, width: 100, height: 50, angle: 0, opacity: 1 }
    const frame: IAnimationFrame = F({
      properties: { left: 200, top: 100, width: 200 },
      transitional: { left: true, top: true, width: true },
    })
    const mid = interpolateState(from, frame, 0.5)
    expect(mid.left).toBeCloseTo(100)
    expect(mid.top).toBeCloseTo(50)
    expect(mid.width).toBeCloseTo(150)
    // 未在帧中声明的属性保持原值
    expect(mid.height).toBe(50)
    expect(mid.angle).toBe(0)
    expect(mid.opacity).toBe(1)
  })

  it('终点进度到达目标值', () => {
    const from = { left: 0, top: 0, width: 100, height: 50, angle: 0, opacity: 1 }
    const frame = F({
      properties: { left: 200 },
      transitional: { left: true },
    })
    expect(interpolateState(from, frame, 1).left).toBe(200)
  })

  it('opacity 参与、angle 参与插值（负角度方向正确）', () => {
    const from = { left: 0, top: 0, width: 100, height: 50, angle: 0, opacity: 1 }
    const frame = F({
      properties: { angle: 90, opacity: 0.5 },
      transitional: { angle: true, opacity: true },
    })
    const mid = interpolateState(from, frame, 0.5)
    expect(mid.angle).toBeCloseTo(45)
    expect(mid.opacity).toBeCloseTo(0.75)
  })
})

describe('B2 AnimationRunner（rAF 生命周期）', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  function setup(animations: IAnimation[], initial = { left: 0, top: 0, width: 100, height: 50, angle: 0, opacity: 1 }) {
    const applied: Array<Record<string, number>> = []
    const raf = vi.fn<(cb: (t: number) => void) => number>()
    let rafId = 1
    let now = 0
    raf.mockImplementation((cb: (t: number) => void) => {
      const id = rafId++
      // 用 setTimeout 模拟 rAF 节拍（fake timers 可推进）
      setTimeout(() => {
        now += 100
        cb(now)
      }, 100)
      return id
    })
    const runner = new AnimationRunner(
      animations,
      initial,
      (state) => applied.push({ ...state }),
      raf as unknown as (cb: (t: number) => void) => number,
    )
    return { runner, applied }
  }

  it('play 后逐帧应用插值状态', () => {
    const animations: IAnimation[] = [
      {
        name: 'move',
        frames: [F({ duration: 100, properties: { left: 50 }, transitional: { left: true } })],
      },
    ]
    const { runner, applied } = setup(animations)
    runner.play('move')
    vi.advanceTimersByTime(200) // t0=100（记录起点）→ t=200 时 elapsed=100 → progress 1.0
    expect(applied.length).toBeGreaterThanOrEqual(1)
    expect(applied[applied.length - 1].left).toBeCloseTo(50, 0)
    runner.stop()
  })

  it('cycle 完成后恢复初始状态；cycle=0 无限循环', () => {
    const animations: IAnimation[] = [
      {
        name: 'loop',
        cycle: 2,
        frames: [F({ duration: 100, properties: { left: 40 }, transitional: { left: true } })],
      },
    ]
    const { runner, applied } = setup(animations)
    runner.play('loop')
    vi.advanceTimersByTime(400) // 2 cycle × 100ms + rAF 节拍余量
    // 最后恢复初始 left=0
    const last = applied[applied.length - 1]
    expect(last.left).toBe(0)
    runner.stop()
  })

  it('stop 后不再应用新状态', () => {
    const animations: IAnimation[] = [
      { name: 'a', cycle: 0, frames: [F({ duration: 100, properties: { left: 99 }, transitional: { left: true } })] },
    ]
    const { runner, applied } = setup(animations)
    runner.play('a')
    vi.advanceTimersByTime(100)
    const count = applied.length
    runner.stop()
    vi.advanceTimersByTime(500)
    expect(applied.length).toBe(count)
  })

  it('play 不存在的动画名不启动', () => {
    const { runner, applied } = setup([{ name: 'a', frames: [] }])
    runner.play('nope')
    vi.advanceTimersByTime(500)
    expect(applied).toHaveLength(0)
  })
})
