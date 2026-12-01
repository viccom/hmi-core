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
      // 对齐 maotu：浅展开（props/binds/events 与输入共享引用），不 clone
      const passthrough = { ...(raw as object) } as Record<string, unknown>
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
      if (FORBIDDEN_PROP_KEYS.has(key)) {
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

  // 对齐 maotu Jr() 语义：不做运行时态探测，按 tag 逐图元处理。
  // （此前的 isRuntimeDoc 启发式是让探针通过的权宜——maotu 无此概念，见审查 §3 M1。）
  const importDoneJson = normalizeItems(doc.json as unknown as Record<string, unknown>[], initConfigs, warn)

  return {
    canvasCfg: doc.canvasCfg,
    gridCfg: doc.gridCfg,
    eventList: doc.eventList ?? [],
    importDoneJson,
    previewSign: doc.previewSign ?? '',
    eventFlow: doc.eventFlow ?? [],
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
      if (FORBIDDEN_PROP_KEYS.has(key)) continue // 见 FORBIDDEN_PROP_KEYS 的说明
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
