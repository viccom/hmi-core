/**
 * 3D 绑定/事件求值运行时（里程碑 B1）
 *
 * 从 hmi-studio `adapter/bindings.ts|events.ts`（MIT）抽**纯求值**部分进内核，
 * 与 2D `data-plane` 对称。两处宿主语义被抽象为**注入谓词**（五问 Q2/Q3）：
 *  - `isSyntheticField`（合成字段判定，2D 用 `__` 前缀）→ `FieldPolicy.isSynthetic`
 *  - `parseNavTarget`（navigate 目标串解析，2D 用 `slug?dev=` 形态）→ `NavParser`
 * 内核不知道「合成字段」「导航目标」的业务含义——只提供求值骨架与默认实现。
 *
 * 渲染端（applyBinding 的材质/标签/动画落点）留在 B2 的 `MtSceneViewer`——
 * 这里只输出**决策**（该把哪个 bid 调成什么效果），不碰 three 对象。
 */
import type { SceneBinding, SceneDoc, SceneEventAction, SceneEventRule, Vec3 } from './scene-doc'

/** 字段语义策略（宿主注入；默认实现 = hmi-studio 的 `__` 前缀合成点约定） */
export interface SceneFieldPolicy {
  /** 是否合成字段（不参与 SSE 订阅，如 `dev.__prio`） */
  isSynthetic(field: string): boolean
}

/** 默认策略：任一段以 `__` 开头 = 合成（与 2D `lib/binds.ts` 同口径） */
export function defaultFieldPolicy(): SceneFieldPolicy {
  return {
    isSynthetic: (field) => {
      const segs = field.split('.')
      return segs[0].startsWith('__') || segs.slice(1).some((s) => s.startsWith('__'))
    },
  }
}

/** navigate 目标解析器（宿主注入；默认实现 = `slug?dev=<id>` 形态，与 2D lib/nav 同语义） */
export type NavParser = (target: string) => { slug: string; dev: string }

export function defaultNavParser(): NavParser {
  return (target) => {
    const raw = String(target ?? '').trim()
    if (!raw) return { slug: '', dev: '' }
    const q = raw.indexOf('?')
    if (q < 0) return { slug: raw, dev: '' }
    const slug = raw.slice(0, q)
    for (const pair of raw.slice(q + 1).split('&')) {
      const eq = pair.indexOf('=')
      if (eq < 0) continue
      if (pair.slice(0, eq) !== 'dev') continue
      try {
        const dev = decodeURIComponent(pair.slice(eq + 1))
        return { slug, dev: /^[A-Za-z0-9_.:-]+$/.test(dev) ? dev : '' }
      } catch {
        return { slug, dev: '' }
      }
    }
    return { slug, dev: '' }
  }
}

// ── 绑定订阅面 ────────────────────────────────────────────────────────

/** `dev.tag` → devid（点号前段；无点号空串） */
export function devIdOfField(field: string): string {
  const i = field.indexOf('.')
  return i < 0 ? '' : field.slice(0, i)
}

/** 参与 SSE 订阅的字段集（v2 bindings；排除合成点，去重排序） */
export function boundFieldsOf(doc: SceneDoc, policy: SceneFieldPolicy = defaultFieldPolicy()): string[] {
  const out = new Set<string>()
  for (const b of doc.bindings ?? []) {
    if (!b?.field || !b.field.includes('.')) continue
    if (policy.isSynthetic(b.field)) continue
    out.add(b.field)
  }
  return [...out].sort()
}

/** 参与订阅的设备集（由字段推导，与 2D collectBinds 同口径） */
export function boundDevsOf(doc: SceneDoc, policy: SceneFieldPolicy = defaultFieldPolicy()): string[] {
  const devs = new Set<string>()
  for (const f of boundFieldsOf(doc, policy)) {
    const d = devIdOfField(f)
    if (d) devs.add(d)
  }
  return [...devs].sort()
}

/** 按字段查绑定（同一点位可绑多个对象，返回全部，按文档序） */
export function bindingsForField(doc: SceneDoc, field: string): SceneBinding[] {
  return (doc.bindings ?? []).filter((b) => b?.field === field)
}

// ── 绑定效果决策（渲染前一步；纯函数，不碰 three）─────────────────────

/** 一次绑定求值的输出：viewer 据此操作场景对象 */
export type BindingEffect =
  | { kind: 'color'; hex: number }
  | { kind: 'emissive'; hex: number; intensity: number }
  | { kind: 'visible'; visible: boolean }
  | { kind: 'label'; id: string; text: string; position?: Vec3; offset?: { x: number; y: number }; color: string }
  | { kind: 'animationSpeed'; speed: number }
  | { kind: 'none' }

const clampSpeed = (v: number) => Math.max(0.1, Math.min(3, v))

/** 求值一条绑定（输入实时值，输出效果决策）。未知 kind → none（不抛） */
export function evalBinding(b: SceneBinding, value: number): BindingEffect {
  const cfg = (b.config ?? {}) as Record<string, unknown>
  switch (b.kind) {
    case 'color': {
      const hex = Number(cfg.color ?? value)
      return Number.isFinite(hex) ? { kind: 'color', hex } : { kind: 'none' }
    }
    case 'emissive': {
      const hex = Number(cfg.color ?? 0x1de0ff)
      const scale = Number(cfg.scale ?? 1)
      return { kind: 'emissive', hex, intensity: Math.max(0, value * scale) }
    }
    case 'visible': {
      const truthy = Number(cfg.truthyAbove ?? 0.5)
      return { kind: 'visible', visible: value > truthy }
    }
    case 'label': {
      const precision = Number(cfg.precision ?? 1)
      const text = `${value.toFixed(Number.isFinite(precision) ? precision : 1)}${String(cfg.unit ?? '')}`
      const pos = cfg.position as Vec3 | undefined
      const offset = cfg.offset as { x: number; y: number } | undefined
      return {
        kind: 'label',
        id: `lbl_${b.id}`,
        text,
        position: Array.isArray(pos) ? pos : undefined,
        offset,
        color: typeof cfg.color === 'string' ? cfg.color : '#1de0ff',
      }
    }
    case 'animationSpeed': {
      return { kind: 'animationSpeed', speed: clampSpeed(value) }
    }
    default:
      return { kind: 'none' }
  }
}

/** 求值一批点位（SSE onPoint；返回 [binding, effect] 对——viewer 按对应用） */
export function evalPointToBindings(
  doc: SceneDoc,
  field: string,
  value: number,
): Array<{ binding: SceneBinding; effect: BindingEffect }> {
  return bindingsForField(doc, field).map((binding) => ({ binding, effect: evalBinding(binding, value) }))
}

// ── 事件求值 ─────────────────────────────────────────────────────────

/** 告警优先级 → 高亮色（hmi-studio 的 PRIO_COLORS 同源；P1 红 / P2 橙 / P3 黄） */
export function prioToHighlightHex(prio: number): number {
  const colors = [0x2ecc71, 0xff3b4e, 0xffd23f] as const
  const i = Math.max(0, Math.min(colors.length - 1, Math.round(Number.isFinite(prio) ? prio : 0)))
  return colors[i]
}

/**
 * 求值：给定被点击对象的 bid，返回该执行的动作。
 * 优先级：精确 targetBid 匹配 > 无 targetBid 的兜底规则（兜底不抢精确规则的活）。
 */
export function resolveEventAction(
  rules: readonly SceneEventRule[] | undefined,
  bid: string,
): SceneEventAction | null {
  if (!bid || !rules?.length) return null
  const exact = rules.find((r) => r?.on?.type === 'click' && r.on.targetBid === bid)
  if (exact) return exact.do
  const wildcard = rules.find((r) => r?.on?.type === 'click' && !r.on.targetBid)
  return wildcard ? wildcard.do : null
}

/**
 * 事件动作 → 宿主可执行的意图（纯求值；执行在宿主——router/bridge/相机都属宿主）。
 * navigate 经注入的 NavParser 解析；解析失败 = 不动作（不抛）。
 */
export function evalEventAction(
  action: SceneEventAction,
  nav: NavParser = defaultNavParser(),
):
  | { type: 'navigate'; slug: string; dev: string }
  | { type: 'focus'; targetBid: string }
  | { type: 'setCamera'; view: { position: Vec3; target: Vec3 } }
  | { type: 'command'; targetBid: string; cmd: string; params?: Record<string, unknown> }
  | { type: 'none' } {
  switch (action.type) {
    case 'navigate': {
      const { slug, dev } = nav(action.slug)
      return slug ? { type: 'navigate', slug, dev } : { type: 'none' }
    }
    case 'focus':
    case 'setCamera':
    case 'command':
      return action
    default:
      return { type: 'none' }
  }
}
