/**
 * 画面文档归一化 / 序列化兼容层
 *
 * 语义基线：maotu 0.3.1 的 useExportJsonToDoneJson / genExportJson（LGPL-3.0 源码）
 * 差异补齐：0.6.x 的 eventList / eventFlow / previewSign 字段（逆向契约结论）
 * 有意修正：0.6.x 的 D-1 缺陷——未注册属性会静默丢值；本实现保留导入值并给出警告。
 *
 * 本文件为原创实现，不含任何 0.6.x 反编译代码。
 */
import type {
  ILeftAsideConfigItem,
  ILeftAsideConfigItemPublicProps,
} from '../components/mt-edit/store/types'
import type {
  IExportJson as BaseIExportJson,
  IExportDoneJson as BaseIExportDoneJson,
} from '../components/mt-edit/components/types'
import type { IDoneJson } from './compat-types'

export interface NormalizeResult {
  canvasCfg: BaseIExportJson['canvasCfg']
  gridCfg: BaseIExportJson['gridCfg']
  eventList: unknown[]
  importDoneJson: IDoneJson[]
  previewSign: string
  eventFlow: unknown[]
  /**
   * 归一化过程中是否修补过缺失/类型错误的字段（补默认值）。
   * setImportJson（宿主/服务端文档）直接容忍修补，保证渲染层永远拿到合法形状。
   */
  repaired: boolean
  /**
   * 结构性残缺（canvasCfg/gridCfg 不是对象、json 不是数组）——只有这种文档会被导入对话框
   * 拒绝（弹「导入失败」而不是把画布清空）。缺个别数值字段的老文档只 repaired 不 fatal，
   * 避免把 maotu 0.3.1 等旧导出物误判为非法。
   */
  fatal: boolean
}

export interface RegisteredConfig {
  config: Map<string, ILeftAsideConfigItem[]>
}

/** 深拷贝：JSON 序列化（与 maotu 0.3.1 objectDeepClone 行为一致）。
 * 不用 structuredClone：它对 Vue reactive Proxy 抛 DataCloneError
 * （审查 B1；hmi-studio src/lib/dev-context.ts:22-24 同坑实录）。 */
function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

/** E2：子画面 items 归一化（model 图元的 model_json）。depth≥1 时不再展开内层 model。 */
function normalizeModelJson(
  modelJson: unknown,
  initConfigs: ILeftAsideConfigItem[],
  warn: (message: string) => void,
  depth: number,
): { canvasCfg?: { width: number; height: number }; json: IDoneJson[] } {
  // 宽容解析：{canvasCfg?, json:[]} 或直接 items[]
  const raw = (Array.isArray(modelJson) ? { json: modelJson } : (modelJson ?? {})) as {
    canvasCfg?: { width: number; height: number }
    json?: unknown[]
  }
  const items = Array.isArray(raw.json) ? raw.json : []
  if (depth >= 1) {
    // 深度上限：内层 model_json 原样保留（数据不破坏），展开终止
    return { canvasCfg: raw.canvasCfg, json: clone(items) as IDoneJson[] }
  }
  return {
    canvasCfg: raw.canvasCfg,
    json: normalizeItems(items as Record<string, unknown>[], initConfigs, warn, depth + 1),
  }
}

/**
 * 属性键黑名单（第二次审查 H1）：`props` 的键名来自不可信的画面 JSON，
 * `props['__proto__']` / `props['constructor']` 会命中原型链对象，普通赋值即污染全局原型；
 * 对 `toString` 等原型成员做 `props[key].val = …` 也会改写共享函数对象。
 */
const FORBIDDEN_PROP_KEYS = new Set(['__proto__', 'constructor', 'prototype'])
/**
 * N5（第三次审查）：除了原型链污染三键，`toString`/`hasOwnProperty`/`toJSON` 等
 * Object.prototype 成员名也不能落成 fig 的属性键——它们会把共享函数对象遮住
 *（`String(props)`/`JSON.stringify` 序列化时抛错），且 `props[key].val = …` 会写穿原型。
 */
const UNSAFE_KEYS = new Set([...FORBIDDEN_PROP_KEYS, ...Object.getOwnPropertyNames(Object.prototype)])
const isUnsafeKey = (key: string) => UNSAFE_KEYS.has(key)

/** 浅清理一个 props 对象：丢掉不安全键（透传分支也要清，否则 JSON.parse 来的键原样留在文档里） */
function sanitizeProps(raw: unknown, warn: (m: string) => void): unknown {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return raw
  const out: Record<string, unknown> = {}
  for (const key of Object.keys(raw as Record<string, unknown>)) {
    if (isUnsafeKey(key)) {
      warn(`属性键 ${key} 非法，已忽略（可能试图污染原型链）`)
      continue
    }
    out[key] = (raw as Record<string, unknown>)[key]
  }
  return out
}

/** 逐图元归一化（顶层与 model 子画面共用） */
function normalizeItems(
  items: Record<string, unknown>[],
  initConfigs: ILeftAsideConfigItem[],
  warn: (message: string) => void,
  depth = 0,
): IDoneJson[] {
  return items.map((raw) => {
    const tag = raw.tag as string | undefined
    const registered = initConfigs.find((entry) => entry?.id === tag)

    if (!registered && tag !== 'group') {
      warn(`未找到 tag(${tag}) 的注册项，按原样透传`)
      // 对齐 maotu：浅展开（props/binds/events 与输入共享引用），不 clone。
      // N5：透传也必须过滤不安全键——顶层键与 props 键都清（原实现原样带过去）。
      const passthrough: Record<string, unknown> = {}
      for (const key of Object.keys(raw)) {
        if (isUnsafeKey(key)) {
          warn(`图元键 ${key} 非法，已忽略（可能试图污染原型链）`)
          continue
        }
        passthrough[key] = raw[key]
      }
      if ('props' in passthrough) passthrough.props = sanitizeProps(passthrough.props, warn)
      // E2：model 图元的子画面仍需规整（即使 tag 未注册）
      if (raw.type === 'model') {
        passthrough.model_json = normalizeModelJson(raw.model_json, initConfigs, warn, depth)
      }
      return passthrough as unknown as IDoneJson
    }

    let props: ILeftAsideConfigItemPublicProps = {}
    const registeredProps = registered?.props
    if (registeredProps) props = { ...props, ...clone(registeredProps) }

    const savedProps = (raw.props ?? {}) as Record<string, unknown>
    for (const key of Object.keys(savedProps)) {
      // 第二次审查 H1：键名本身不可信——拒绝原型链键，且只用自有属性判断"是否已注册"
      //（原实现 `if (!props[key])` 会被 Object.prototype 成员误判为已注册，进而写穿原型）
      if (isUnsafeKey(key)) {
        warn(`属性键 ${key} 非法，已忽略（可能试图污染原型链）`)
        continue
      }
      const existing = Object.prototype.hasOwnProperty.call(props, key)
        ? (props[key] as { val?: unknown } | undefined)
        : undefined
      if (!existing) {
        // D-1 修正：保留导入值，而不是丢弃
        warn(`属性 ${key} 未注册，按通用 input 描述符兜底（导入值已保留）`)
        props[key] = { title: key, type: 'input', val: savedProps[key] } as never
        continue
      }
      existing.val = savedProps[key]
    }

    const symbol = registered?.symbol
    const out = { ...raw, props, symbol } as Record<string, unknown>
    // E2：model 图元的子画面归一化（深度上限 1 由 normalizeModelJson 保证）
    if (raw.type === 'model') {
      out.model_json = normalizeModelJson(raw.model_json, initConfigs, warn, depth)
    }
    return out as unknown as IDoneJson
  })
}

/**
 * 画布/网格的缺省值。子代理审查（2026-12-02，中危 1）实证：
 * `{"json":[]}`、`{"canvasCfg":{},"gridCfg":{},"json":[]}` 这类**可解析但残缺**的文档
 * 会让 canvasCfg/gridCfg 变 undefined/{}, 渲染层读 `gridCfg.enabled`/`canvasCfg.scale`
 * 直接抛错 → 画布消失、导入对话框关不掉、撤销栈已清空，只能刷新页面。
 * 归一化层补默认值后，渲染层拿到的永远是合法形状；repaired 让导入对话框仍能拒绝这类输入。
 */
const DEFAULT_CANVAS_CFG: BaseIExportJson['canvasCfg'] = {
  width: 1920,
  height: 1080,
  scale: 1,
  color: '#fff',
  img: '',
  guide: true,
  adsorp: true,
  adsorp_diff: 5,
  transform_origin: { x: 0, y: 0 },
  drag_offset: { x: 0, y: 0 },
}
const DEFAULT_GRID_CFG: BaseIExportJson['gridCfg'] = { enabled: true, align: true, size: 10 }

const isFiniteNum = (v: unknown, min = -Infinity, max = Infinity): v is number =>
  typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max
const isPoint = (v: unknown): v is { x: number; y: number } =>
  !!v && typeof v === 'object' && isFiniteNum((v as { x?: unknown }).x) && isFiniteNum((v as { y?: unknown }).y)
const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === 'object' && !Array.isArray(v)

function normalizeCanvasCfg(raw: unknown): {
  cfg: BaseIExportJson['canvasCfg']
  repaired: boolean
  fatal: boolean
} {
  let repaired = false
  const d = DEFAULT_CANVAS_CFG
  const take = <T>(ok: boolean, val: T, fallback: T): T => {
    if (ok) return val
    repaired = true
    return fallback
  }
  if (!isPlainObject(raw)) return { cfg: { ...d, transform_origin: { ...d.transform_origin }, drag_offset: { ...d.drag_offset } }, repaired: true, fatal: true }
  const r = raw as Record<string, unknown>
  // 注意：cfg 必须在 repaired 之前求值——对象字面量按书写顺序取值，先写 repaired 会把
  // take() 里置位的标志漏掉（首版即踩此坑，仓内测试已覆盖）。
  const cfg = {
    width: take(isFiniteNum(r.width, 1), r.width as number, d.width),
    height: take(isFiniteNum(r.height, 1), r.height as number, d.height),
    scale: take(isFiniteNum(r.scale, 0.1, 10), r.scale as number, d.scale),
    color: take(typeof r.color === 'string', r.color as string, d.color),
    img: take(typeof r.img === 'string', r.img as string, d.img),
    guide: take(typeof r.guide === 'boolean', r.guide as boolean, d.guide),
    adsorp: take(typeof r.adsorp === 'boolean', r.adsorp as boolean, d.adsorp),
    adsorp_diff: take(isFiniteNum(r.adsorp_diff, 0), r.adsorp_diff as number, d.adsorp_diff),
    transform_origin: take(isPoint(r.transform_origin), r.transform_origin as { x: number; y: number }, d.transform_origin),
    drag_offset: take(isPoint(r.drag_offset), r.drag_offset as { x: number; y: number }, d.drag_offset),
  }
  return { cfg, repaired, fatal: false }
}

function normalizeGridCfg(raw: unknown): {
  cfg: BaseIExportJson['gridCfg']
  repaired: boolean
  fatal: boolean
} {
  let repaired = false
  const d = DEFAULT_GRID_CFG
  const take = <T>(ok: boolean, val: T, fallback: T): T => {
    if (ok) return val
    repaired = true
    return fallback
  }
  if (!isPlainObject(raw)) return { cfg: { ...d }, repaired: true, fatal: true }
  const r = raw as Record<string, unknown>
  const cfg = {
    enabled: take(typeof r.enabled === 'boolean', r.enabled as boolean, d.enabled),
    align: take(typeof r.align === 'boolean', r.align as boolean, d.align),
    size: take(isFiniteNum(r.size, 1), r.size as number, d.size),
  }
  return { cfg, repaired, fatal: false }
}

/**
 * 导入归一化：把保存态（props 为平面值）还原为运行时态（props.<key>.val 描述符）。
 *
 * 与 0.3.1 一致的部分：按 tag 查注册项 → 用注册 props 默认值补齐 → 导入值覆盖。
 * 与 0.6.x 一致的部分：group 类型免注册透传；返回 eventList/previewSign/eventFlow。
 * 有意修正（D-1）：未注册属性不再静默丢弃，而是以 `{title:key, type:'input', val:导入值}` 兜底。
 * 批次 E2：model 图元的 model_json 子画面同样归一化（宽容解析两种形态，深度上限 1）。
 */
export function normalizeDocument(
  doc: BaseIExportJson & { eventList?: unknown[]; eventFlow?: unknown[]; previewSign?: string },
  registry: RegisteredConfig,
  warn: (message: string) => void = () => {},
): NormalizeResult {
  const initConfigs: ILeftAsideConfigItem[] = []
  for (const items of registry.config.values()) {
    if (items.length > 0) initConfigs.push(...items)
  }

  const canvas = normalizeCanvasCfg((doc as { canvasCfg?: unknown })?.canvasCfg)
  const grid = normalizeGridCfg((doc as { gridCfg?: unknown })?.gridCfg)
  let repaired = canvas.repaired || grid.repaired
  let fatal = canvas.fatal || grid.fatal

  const rawItems = (doc as { json?: unknown })?.json
  let itemList: Record<string, unknown>[] = []
  if (Array.isArray(rawItems)) {
    for (const item of rawItems) {
      if (isPlainObject(item)) itemList.push(item)
      else repaired = true
    }
  } else {
    repaired = true
    fatal = true
  }
  if (doc.eventList !== undefined && !Array.isArray(doc.eventList)) repaired = true
  if (doc.eventFlow !== undefined && !Array.isArray(doc.eventFlow)) repaired = true

  // 对齐 maotu Jr() 语义：不做运行时态探测，按 tag 逐图元处理。
  // （此前的 isRuntimeDoc 启发式是让探针通过的权宜——maotu 无此概念，见审查 §3 M1。）
  const importDoneJson = normalizeItems(itemList, initConfigs, warn)

  return {
    canvasCfg: canvas.cfg,
    gridCfg: grid.cfg,
    eventList: Array.isArray(doc.eventList) ? doc.eventList : [],
    importDoneJson,
    previewSign: typeof doc.previewSign === 'string' ? doc.previewSign : '',
    eventFlow: Array.isArray(doc.eventFlow) ? doc.eventFlow : [],
    repaired,
    fatal,
  }
}

/**
 * 保存序列化：把运行时态（props.<key>.val 描述符）拍平为保存态（props 为平面值）。
 * 与 0.3.1 一致：删 symbol、props 拍平、active=false。
 * 与 0.6.x 一致：导出对象含 eventList / eventFlow。
 */
export function serializeDocument(
  canvasCfg: BaseIExportJson['canvasCfg'],
  gridCfg: BaseIExportJson['gridCfg'],
  doneJson: IDoneJson[],
  eventList: unknown[] = [],
  eventFlow: unknown[] = [],
): { exportJson: BaseIExportJson & { eventList: unknown[]; eventFlow: unknown[] } } {
  const json = clone(doneJson).map((item) => {
    const copy = item as unknown as Record<string, unknown>
    delete copy.symbol
    const flat: Record<string, unknown> = {}
    const props = (copy.props ?? {}) as Record<string, { val?: unknown }>
    for (const key of Object.keys(props)) {
      if (isUnsafeKey(key)) continue // 见 UNSAFE_KEYS 的说明
      flat[key] = props[key]?.val
    }
    return { ...copy, props: flat, active: false }
  }) as unknown as BaseIExportDoneJson[]

  return {
    exportJson: {
      canvasCfg,
      gridCfg,
      json,
      eventList,
      eventFlow,
    } as BaseIExportJson & { eventList: unknown[]; eventFlow: unknown[] },
  }
}
