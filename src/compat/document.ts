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

/** 深拷贝：优先 structuredClone，回退 JSON（保持 0.3.1 objectDeepClone 的行为） */
function clone<T>(value: T): T {
  if (typeof structuredClone === 'function') return structuredClone(value)
  return JSON.parse(JSON.stringify(value)) as T
}

/**
 * 导入归一化：把保存态（props 为平面值）还原为运行时态（props.<key>.val 描述符）。
 *
 * 与 0.3.1 一致的部分：按 tag 查注册项 → 用注册 props 默认值补齐 → 导入值覆盖。
 * 与 0.6.x 一致的部分：group 类型免注册透传；返回 eventList/previewSign/eventFlow。
 * 有意修正（D-1）：未注册属性不再静默丢弃，而是以 `{title:key, type:'input', val:导入值}` 兜底。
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

  // 0.6.x 兼容：传入文档若已是运行时态（props 值为 {title,type,val} 描述符），
  // MtPreview 会直接持有该对象引用，setItemAttrByID 的修改可被宿主观察到。
  // 0.3.1 基线的 useExportJsonToDoneJson 总是深拷贝——这里对齐 0.6.x 行为。
  const isRuntimeDoc = doc.json.some((item) => {
    const props = (item as unknown as Record<string, unknown>).props
    if (!props || typeof props !== 'object') return false
    return Object.values(props as Record<string, unknown>).some(
      (v) => v != null && typeof v === 'object' && 'val' in (v as object),
    )
  })
  if (isRuntimeDoc) {
    return {
      canvasCfg: doc.canvasCfg,
      gridCfg: doc.gridCfg,
      eventList: doc.eventList ?? [],
      importDoneJson: doc.json as unknown as IDoneJson[],
      previewSign: doc.previewSign ?? '',
      eventFlow: doc.eventFlow ?? [],
    }
  }

  const importDoneJson = doc.json.map((item) => {
    const raw = item as unknown as Record<string, unknown>
    const tag = raw.tag as string | undefined
    const registered = initConfigs.find((entry) => entry?.id === tag)

    if (!registered && tag !== 'group') {
      warn(`未找到 tag(${tag}) 的注册项，按原样透传`)
      return clone(raw) as unknown as IDoneJson
    }

    let props: ILeftAsideConfigItemPublicProps = {}
    const registeredProps = registered?.props
    if (registeredProps) props = { ...props, ...clone(registeredProps) }

    const savedProps = (raw.props ?? {}) as Record<string, unknown>
    for (const key of Object.keys(savedProps)) {
      if (!props[key]) {
        // D-1 修正：保留导入值，而不是丢弃
        warn(`属性 ${key} 未注册，按通用 input 描述符兜底（导入值已保留）`)
        props[key] = { title: key, type: 'input', val: savedProps[key] } as never
        continue
      }
      props[key].val = savedProps[key]
    }

    const symbol = registered?.symbol
    return { ...raw, props, symbol } as unknown as IDoneJson
  }) as IDoneJson[]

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
    for (const key of Object.keys(props)) flat[key] = props[key]?.val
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
