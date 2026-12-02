import { toPositionTuple } from './position'
import type { BindingEffect } from './runtime'
import type { SceneViewPoint } from './scene-doc'

/**
 * 3D 运行器绑定效果落地（审查 A10，2026-12-02：从 MtSceneViewer 抽出为可单测纯模块）。
 * 约定：管理器缺失或无法落地时诚实返回 `false`，不假报 `true`。
 */

export interface ViewerMaterialLike {
  color?: { setHex(h: number): void }
  emissive?: { setHex(h: number): void }
  emissiveIntensity?: number
}

export interface ViewerObjectLike {
  visible?: boolean
  position?: { x: number; y: number; z: number }
  material?: ViewerMaterialLike | ViewerMaterialLike[]
  children?: ViewerObjectLike[]
}

export interface ViewerSceneManagerLike {
  findObjectByBid(bid: string): unknown
  labelManager?: {
    createLabel(opts: {
      id: string
      position: SceneViewPoint
      content: string
      offset?: { x: number; y: number }
      style?: Record<string, string>
    }): string
    updateLabel(id: string, cfg: { content: string }): void
    removeLabel?(id: string): void
  }
  animationManager?: {
    setAnimationSpeed(obj: ViewerObjectLike, speed: number): boolean
  }
}

function materialsOf(obj: ViewerObjectLike): ViewerMaterialLike[] {
  const out: ViewerMaterialLike[] = []
  const push = (m: ViewerMaterialLike | undefined) => { if (m) out.push(m) }
  if (Array.isArray(obj.material)) obj.material.forEach(push)
  else push(obj.material)
  if (Array.isArray(obj.children)) for (const k of obj.children) out.push(...materialsOf(k))
  return out
}

/** 位置配置/对象位置（three Vector3 亦有 x/y/z）→ 标签管理器要的 `{x,y,z}`；取不到返回 null */
function toViewPoint(p: unknown): SceneViewPoint | null {
  const t = toPositionTuple(p)
  return t ? { x: t[0], y: t[1], z: t[2] } : null
}

/** 把一条 BindingEffect 落到场景对象；成功落地返回 true，否则 false */
export function applyBindingEffect(
  sm: ViewerSceneManagerLike | null | undefined,
  bid: string,
  effect: BindingEffect,
  createdLabels?: Set<string>,
): boolean {
  if (!sm || effect.kind === 'none') return false
  const obj = sm.findObjectByBid(bid) as ViewerObjectLike | null
  if (!obj) return false
  switch (effect.kind) {
    case 'color':
      for (const m of materialsOf(obj)) m.color?.setHex(effect.hex)
      return true
    case 'emissive':
      for (const m of materialsOf(obj)) {
        m.emissive?.setHex(effect.hex)
        if (typeof m.emissiveIntensity === 'number') m.emissiveIntensity = effect.intensity
      }
      return true
    case 'visible':
      obj.visible = effect.visible
      return true
    case 'animationSpeed':
      return sm.animationManager?.setAnimationSpeed(obj, effect.speed) ?? false
    case 'label': {
      const lm = sm.labelManager
      if (!lm) return false
      if (createdLabels?.has(effect.id)) {
        lm.updateLabel(effect.id, { content: effect.text })
        return true
      }
      const position = toViewPoint(effect.position) ?? toViewPoint(obj.position)
      if (!position) return false
      lm.createLabel({
        id: effect.id,
        position,
        content: effect.text,
        offset: effect.offset,
        style: {
          color: effect.color,
          fontSize: '12px',
          background: 'rgba(8,18,28,.86)',
          padding: '2px 6px',
          borderRadius: '3px',
          pointerEvents: 'none',
        },
      })
      createdLabels?.add(effect.id)
      return true
    }
    default:
      return false
  }
}
