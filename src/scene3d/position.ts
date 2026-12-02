import type { Vec3 } from './scene-doc'

/**
 * 位置配置归一（内部工具，不从 `./3d` 出口导出）。
 *
 * 文档里的位置有两种写法：元组形 `[x,y,z]`（v1 `SceneNode.pos`、`Vec3`）与对象形 `{x,y,z}`
 * （hmi-studio 绑定面板写入 label 配置的形状；three 的 Vector3 同形）。求值层（runtime）与
 * 落地层（viewer-effects）共用这一处判定，避免两处规则漂移。
 *
 * 非法输入（非数值/缺轴/NaN）返回 undefined，不抛。
 */
export function toPositionTuple(p: unknown): Vec3 | undefined {
  const finite = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n)
  if (Array.isArray(p)) {
    const [x, y, z] = p
    return finite(x) && finite(y) && finite(z) ? [x, y, z] : undefined
  }
  if (p && typeof p === 'object') {
    const o = p as { x?: unknown; y?: unknown; z?: unknown }
    return finite(o.x) && finite(o.y) && finite(o.z) ? [o.x, o.y, o.z] : undefined
  }
  return undefined
}
