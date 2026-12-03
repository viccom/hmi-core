/**
 * 帧动画编辑辅助（R-P2，2026-12-03）：右侧属性面板 ↔ `item.animations` 的纯函数层。
 *
 * 引擎与 JSON 契约见 `src/data-plane/animation.ts`（批次 B2）：
 *   Animation{name,cycle,next,frames[]}；Frame{properties,transitional,duration,timing_function}
 * 本模块只做「表单值 → 合法动画数组」的创建/清洗，不碰 DOM、不 import 组件——可直接单测。
 *
 * 清洗纪律：
 *   - 名称去空白；空名丢弃；重名追加序号（引擎按 name 建 Map，重名会静默覆盖）；
 *   - `next` 只保留指向**其他已存在**动画的名称（指向自己/不存在 = 链断，直接去掉）；
 *   - `properties` 只保留可动画键（left/top/width/height/angle/opacity）的有限数值；
 *   - `transitional` 只保留同键的布尔真值；`duration` 取整并 ≥1ms；`cycle` 取整 ≥0（0=无限）。
 */
import type { IAnimation, IAnimationFrame } from '../../data-plane/animation'

/** 可动画属性（与引擎 ANIMATABLE 一致；此处重复声明是刻意——编辑层不 export 引擎内部常量） */
export const ANIMATABLE_KEYS = ['left', 'top', 'width', 'height', 'angle', 'opacity'] as const
export type AnimatableKey = (typeof ANIMATABLE_KEYS)[number]

/** 属性中文名（面板 label） */
export const ANIMATABLE_LABELS: Record<AnimatableKey, string> = {
  left: 'X 坐标',
  top: 'Y 坐标',
  width: '宽度',
  height: '高度',
  angle: '角度',
  opacity: '不透明度',
}

export const TIMING_OPTIONS: Array<{ value: NonNullable<IAnimationFrame['timing_function']>; label: string }> = [
  { value: 'linear', label: '匀速' },
  { value: 'easeIn', label: '缓入' },
  { value: 'easeOut', label: '缓出' },
  { value: 'easeInOut', label: '缓入缓出' },
]

export function createFrame(): IAnimationFrame {
  return { properties: {}, transitional: {}, duration: 300, timing_function: 'linear' }
}

/** 生成不与现有动画重名的默认名（动画1、动画2…） */
export function nextAnimationName(list: readonly IAnimation[], prefix = '动画'): string {
  const used = new Set((list ?? []).map((a) => a?.name))
  let i = (list?.length ?? 0) + 1
  while (used.has(`${prefix}${i}`)) i++
  return `${prefix}${i}`
}

export function createAnimation(name: string): IAnimation {
  return { name, cycle: 0, frames: [createFrame()] }
}

/** 深拷贝（面板编辑不直接改 store 原对象，避免历史快照被后续编辑污染） */
export function cloneAnimations(list: readonly IAnimation[] | undefined): IAnimation[] {
  return JSON.parse(JSON.stringify(list ?? [])) as IAnimation[]
}

const isKey = (k: string): k is AnimatableKey => (ANIMATABLE_KEYS as readonly string[]).includes(k)
const finite = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n)

/** 单帧清洗（纯函数；返回新对象） */
export function sanitizeFrame(input: IAnimationFrame): IAnimationFrame {
  const properties: IAnimationFrame['properties'] = {}
  const transitional: Record<string, boolean> = {}
  const src = (input?.properties ?? {}) as Record<string, unknown>
  for (const k of Object.keys(src)) {
    if (!isKey(k)) continue
    const v = src[k]
    if (!finite(v)) continue
    properties[k] = v
  }
  const srcT = (input?.transitional ?? {}) as Record<string, unknown>
  for (const k of Object.keys(srcT)) {
    if (!isKey(k) || !(k in properties)) continue
    if (srcT[k] === true) transitional[k] = true
  }
  const d = finite(input?.duration) ? Math.round(input.duration) : 300
  const timing = TIMING_OPTIONS.some((t) => t.value === input?.timing_function)
    ? input.timing_function
    : 'linear'
  return {
    properties,
    transitional,
    duration: Math.max(1, d),
    timing_function: timing,
  }
}

/** 动画数组清洗（纯函数）：去空名、重名加后缀、修 next、清帧 */
export function sanitizeAnimations(input: readonly IAnimation[] | undefined): IAnimation[] {
  const used = new Set<string>()
  const out: IAnimation[] = []
  for (const raw of input ?? []) {
    if (!raw || typeof raw !== 'object') continue
    let name = typeof raw.name === 'string' ? raw.name.trim() : ''
    if (!name) continue
    if (used.has(name)) {
      let i = 2
      while (used.has(`${name}${i}`)) i++
      name = `${name}${i}`
    }
    used.add(name)
    const frames = Array.isArray(raw.frames) ? raw.frames.filter((f) => f && typeof f === 'object') : []
    const cycle = finite(raw.cycle) ? Math.max(0, Math.round(raw.cycle)) : 0
    out.push({
      name,
      cycle,
      ...(typeof raw.next === 'string' && raw.next.trim() ? { next: raw.next.trim() } : {}),
      frames: frames.map((f) => sanitizeFrame(f)),
    })
  }
  // next 指向必须存在且不是自己
  const names = new Set(out.map((a) => a.name))
  for (const a of out) {
    if (a.next && (!names.has(a.next) || a.next === a.name)) delete a.next
  }
  return out
}

/**
 * 编辑态归一（**宽松**，面板专用）：只做深拷贝与数值夹取，**不丢弃半成品**
 * （用户清空名称/刚加空帧时不能在输入过程中被清洗掉）。落库前如需严格校验用 `sanitizeAnimations`。
 */
export function normalizeAnimationsForEdit(input: readonly IAnimation[] | undefined): IAnimation[] {
  const out: IAnimation[] = []
  for (const raw of input ?? []) {
    if (!raw || typeof raw !== 'object') continue
    const frames = Array.isArray(raw.frames) ? raw.frames : []
    out.push({
      name: typeof raw.name === 'string' ? raw.name : '',
      cycle: finite(raw.cycle) ? Math.max(0, Math.round(raw.cycle)) : 0,
      ...(typeof raw.next === 'string' ? { next: raw.next } : {}),
      frames: frames.map((f) => ({
        properties: { ...((f?.properties ?? {}) as IAnimationFrame['properties']) },
        transitional: { ...((f?.transitional ?? {}) as Record<string, boolean>) },
        duration: finite(f?.duration) ? Math.max(1, Math.round(f.duration)) : 300,
        timing_function: TIMING_OPTIONS.some((t) => t.value === f?.timing_function)
          ? f.timing_function
          : 'linear',
      })),
    })
  }
  return out
}

/** 该帧是否启用了某属性（面板复选框状态） */
export function isPropertyEnabled(frame: IAnimationFrame, key: AnimatableKey): boolean {
  return finite((frame.properties as Record<string, unknown>)?.[key])
}

/** 开/关某属性：开 → 默认 0（若已有值保留）；关 → 删值与过渡标记（纯函数） */
export function toggleFrameProperty(frame: IAnimationFrame, key: AnimatableKey, enabled: boolean): IAnimationFrame {
  const properties = { ...(frame.properties as Record<string, unknown>) }
  const transitional = { ...((frame.transitional ?? {}) as Record<string, boolean>) }
  if (enabled) {
    if (!finite(properties[key])) properties[key] = 0
    transitional[key] = true
  } else {
    delete properties[key]
    delete transitional[key]
  }
  return { ...frame, properties: properties as IAnimationFrame['properties'], transitional }
}

/** 设置某属性目标值（纯函数；未启用时自动启用） */
export function setFrameProperty(frame: IAnimationFrame, key: AnimatableKey, value: number): IAnimationFrame {
  const next = toggleFrameProperty(frame, key, true)
  return { ...next, properties: { ...(next.properties as Record<string, unknown>), [key]: value } as IAnimationFrame['properties'] }
}
