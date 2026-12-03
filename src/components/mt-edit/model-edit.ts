/**
 * model（子画面）编辑辅助（R-P2，2026-12-03）。
 *
 * 运行时契约（批次 E2，见 `src/data-plane/document` 归一化与 `model-render`）：
 * `item.model_json` 宽容接受两种形态——`{ canvasCfg?, gridCfg?, json: items[] }` 或直接 `items[]`；
 * 渲染时子画面按 `canvasCfg` 缩放到图元区域，深度上限 1。
 *
 * 面板只做「粘贴/导入 JSON → 合法 model_json」，不校验子图元的 tag 注册情况——
 * 未注册 tag 由既有渲染链路按浅透传处理（与顶层面画一致，不静默丢值）。
 */

export interface ModelJsonDoc {
  canvasCfg: Record<string, unknown> & { width: number; height: number }
  gridCfg?: Record<string, unknown>
  json: unknown[]
}

export function blankModelJson(width = 800, height = 600): ModelJsonDoc {
  return {
    canvasCfg: { width, height, scale: 1, color: '', img: '' },
    gridCfg: { enabled: false, align: false, size: 10 },
    json: [],
  }
}

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)

/**
 * 解析用户输入（整份画面 JSON / `{json:[]}` / 裸 items 数组）为 model_json。
 * 非法输入抛 `Error`（面板显示具体原因，不静默吞掉）。
 */
export function parseModelJsonInput(text: string): ModelJsonDoc {
  let raw: unknown
  try {
    raw = JSON.parse(text)
  } catch (e) {
    throw new Error(`JSON 解析失败：${(e as Error).message}`)
  }
  let items: unknown[]
  let canvasCfg: Record<string, unknown> | undefined
  let gridCfg: Record<string, unknown> | undefined
  if (Array.isArray(raw)) {
    items = raw
  } else if (isObj(raw) && Array.isArray(raw.json)) {
    items = raw.json
    if (isObj(raw.canvasCfg)) canvasCfg = raw.canvasCfg
    if (isObj(raw.gridCfg)) gridCfg = raw.gridCfg
  } else {
    throw new Error('无法识别的子画面 JSON：需要 items 数组，或带 json 数组的画面对象')
  }
  for (const [i, it] of items.entries()) {
    if (!isObj(it)) throw new Error(`子画面第 ${i + 1} 项不是对象`)
  }
  const width = typeof canvasCfg?.width === 'number' && canvasCfg.width > 0 ? canvasCfg.width : 800
  const height = typeof canvasCfg?.height === 'number' && canvasCfg.height > 0 ? canvasCfg.height : 600
  return {
    canvasCfg: { ...(canvasCfg ?? {}), width, height },
    ...(gridCfg ? { gridCfg } : {}),
    json: items,
  }
}

/** 面板展示用：把 model_json 序列化成稳定的可读 JSON（无法序列化时返回空串） */
export function stringifyModelJson(model: unknown): string {
  if (!model) return ''
  try {
    return JSON.stringify(model, null, 2)
  } catch {
    return ''
  }
}
