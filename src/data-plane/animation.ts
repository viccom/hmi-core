/**
 * 帧动画引擎（批次 B2，meta2d 采纳）
 *
 * 设计参考 le5le-com/meta2d.js（MIT）Animation/Frame 数据模型
 * （packages/core/src/models/pen/pen.ts:234-255）：
 *   Animation{name, cycle(0=无限), next, frames[]}
 *   Frame{properties(属性差分), transitional({属性名: 是否插值}), duration}
 *
 * hmi-core 落地差异：
 * - **作用面约束**：只插值 `binfo`（left/top/width/height/angle）与 `opacity`，
 *   不碰 props——props 归绑定数据面（applyPoint），避免动画与数据直写互相覆盖
 *   （计划文档批次 B2 风险条目）。
 * - **执行器自补**：meta2d 的 Frame.timingFunction 声明但未实现（全库 grep 仅声明一处），
 *   本实现提供 linear/easeIn/easeOut/easeInOut 四种 easing。
 * - 执行器为 rAF 循环写响应式 binfo（仅播放中的图元每帧触发 patch）；
 *   rAF 注入式（构造参数），便于测试与未来 Worker 化。
 */

/** 单帧：属性差分 + 过渡标记 */
export interface IAnimationFrame {
  /** 帧目标属性值（相对该帧起点的绝对值） */
  properties: Partial<{
    left: number
    top: number
    width: number
    height: number
    angle: number
    opacity: number
  }>
  /** 声明哪些属性做插值过渡；未声明的属性为跳变（帧开始即达目标值） */
  transitional?: Record<string, boolean>
  /** 帧时长（毫秒） */
  duration: number
  /** 缓动函数名（缺省 linear） */
  timing_function?: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut'
}

/** 命名动画（挂在图元 animations[] 下，按名切换） */
export interface IAnimation {
  name: string
  /** 循环次数；0 = 无限 */
  cycle?: number
  /** 播完接续的动画名（链式） */
  next?: string
  frames: IAnimationFrame[]
}

/** 可动画属性集合（binfo + opacity） */
const ANIMATABLE = ['left', 'top', 'width', 'height', 'angle', 'opacity'] as const
type AnimatableKey = (typeof ANIMATABLE)[number]
export type AnimatableState = Record<AnimatableKey, number>

/** 缓动函数（meta2d 未实现 timingFunction，此处自补） */
export function easing(name: string | undefined, t: number): number {
  const x = Math.min(1, Math.max(0, t))
  switch (name) {
    case 'easeIn':
      return x * x
    case 'easeOut':
      return 1 - (1 - x) * (1 - x)
    case 'easeInOut':
      return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2
    default:
      return x
  }
}

export interface FrameCursor {
  index: number
  /** 帧内进度 0..1（已过 easing） */
  frameProgress: number
  /** 总时长耗尽 */
  cycleEnded: boolean
}

/**
 * 帧推进状态机：给定动画已进行的毫秒数，定位当前帧与帧内进度。
 */
export function findFrame(frames: IAnimationFrame[], elapsedMs: number, _fromIndex = 0): FrameCursor {
  let remaining = elapsedMs
  for (let i = 0; i < frames.length; i++) {
    const d = frames[i].duration
    if (remaining < d) {
      const raw = d > 0 ? remaining / d : 1
      return { index: i, frameProgress: easing(frames[i].timing_function, raw), cycleEnded: false }
    }
    remaining -= d
  }
  return { index: frames.length - 1, frameProgress: 1, cycleEnded: true }
}

/**
 * 单帧插值：from 为帧起点状态，返回该帧 progress 时刻的状态。
 * transitional 声明的属性线性插值；帧中未声明的属性保持 from 值。
 */
export function interpolateState(
  from: AnimatableState,
  frame: IAnimationFrame,
  progress: number,
): AnimatableState {
  const out: AnimatableState = { ...from }
  for (const key of ANIMATABLE) {
    if (!(key in frame.properties)) continue
    const target = frame.properties[key] as number
    if (frame.transitional?.[key]) {
      out[key] = from[key] + (target - from[key]) * progress
    } else {
      out[key] = target
    }
  }
  return out
}

const rafDefault = (cb: (t: number) => void): number =>
  typeof requestAnimationFrame === 'function' ? requestAnimationFrame(cb) : (setTimeout(() => cb(performance.now()), 16) as unknown as number)

/**
 * 动画执行器：一个图元一份实例。
 * - play(name) 启动；stop() 停止并保持当前状态；
 * - cycle 计数完成后恢复 initial（meta2d keepAnimationState 语义取恒恢复，简化），
 *   有 next 时链式接续；
 * - 应用回调每次 rAF 调一次（宿主写回 binfo/opacity）。
 */
export class AnimationRunner {
  private animMap: Map<string, IAnimation>
  private initial: AnimatableState
  private apply: (state: AnimatableState) => void
  private raf: (cb: (t: number) => void) => number
  private rafId = 0
  private startTime = 0
  private cycleCount = 0
  private current: IAnimation | null = null
  private frameStartState: AnimatableState | null = null
  private frameIndex = -1
  private stopped = true

  constructor(
    animations: IAnimation[],
    initial: AnimatableState,
    apply: (state: AnimatableState) => void,
    raf: (cb: (t: number) => void) => number = rafDefault,
  ) {
    this.animMap = new Map(animations.filter((a) => a?.frames?.length).map((a) => [a.name, a]))
    this.initial = { ...initial }
    this.apply = apply
    this.raf = raf
  }

  play(name: string): void {
    const anim = this.animMap.get(name)
    if (!anim) return
    this.stop()
    this.current = anim
    this.cycleCount = 0
    this.frameIndex = -1
    this.frameStartState = { ...this.initial }
    this.stopped = false
    // t0 在第一次回调时记录（rAF 注入时回调时间戳可能是任意时钟，统一以首回调为起点）
    this.startTime = -1
    this.rafId = this.raf(this.tick)
  }

  stop(): void {
    this.stopped = true
    this.current = null
    if (this.rafId) {
      cancelAnimationFrame(this.rafId)
      clearTimeout(this.rafId)
      this.rafId = 0
    }
  }

  get playing(): boolean {
    return !this.stopped
  }

  private tick = (now: number): void => {
    if (this.stopped || !this.current) return
    if (this.startTime < 0) {
      // 首次回调：记录 t0 并启动首轮，本 tick 不做状态计算（elapsed=0 即初始态）
      this.startTime = now
      this.apply({ ...this.initial })
      this.rafId = this.raf(this.tick)
      return
    }
    const anim = this.current
    const elapsed = now - this.startTime
    const cursor = findFrame(anim.frames, elapsed)

    if (cursor.cycleEnded) {
      // 一轮结束：先应用最后一帧的终态（target 值），再计次 / 链式 / 恢复
      if (this.frameStartState) {
        this.apply(interpolateState(this.frameStartState, anim.frames[anim.frames.length - 1], 1))
      }
      const infinite = !anim.cycle || anim.cycle === 0
      this.cycleCount += 1
      if (infinite || this.cycleCount < anim.cycle!) {
        // 续跑：下一 tick 从 t0 重新起算；重置到 initial 交给下一轮 elapsed≈0 的首帧
        // （不在同一 tick 连发终态+重置，避免渲染端只看到重置、终态帧丢失）
        this.startTime = -1
        this.frameIndex = -1
        this.frameStartState = { ...this.initial }
        this.rafId = this.raf(this.tick)
        return
      }
      // 播完：恢复初始，接 next 或停止
      this.apply({ ...this.initial })
      if (anim.next && this.animMap.has(anim.next)) {
        this.play(anim.next)
      } else {
        this.stop()
      }
      return
    }

    // 帧切换：新帧的起点 = 上一帧终点（或 initial）
    if (cursor.index !== this.frameIndex) {
      if (this.frameIndex >= 0 && this.frameStartState) {
        this.frameStartState = interpolateState(this.frameStartState, anim.frames[this.frameIndex], 1)
      }
      this.frameIndex = cursor.index
    }
    const state = interpolateState(this.frameStartState!, anim.frames[cursor.index], cursor.frameProgress)
    this.apply(state)
    this.rafId = this.raf(this.tick)
  }
}
