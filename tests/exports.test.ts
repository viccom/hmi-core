import { describe, it, expect } from 'vitest'
import * as core from '../src/index'

/**
 * 导出面快照（审查 M8）：章程 C3 要求「新增对外能力必须在 src/index.ts 登记，并在本文件加断言」。
 * 旧版只逐个断言"某几个名字存在"，新增导出无人发现；这里改为**全量快照**——
 * 增删任何一个运行时导出都会红，迫使改动者显式更新这份清单并说明理由。
 *
 * 类型导出无法在运行期观察（`import type` 编译期即被擦除），由下方编译期断言 + `vue-tsc` 负责。
 */
const RUNTIME_EXPORTS = [
  // maotu 兼容的 4 个值
  'MtDzr', 'MtEdit', 'MtPreview', 'leftAsideStore',
  // 文档归一化 / 序列化
  'normalizeDocument', 'serializeDocument',
  // 绑定数据面
  'applyPoint', 'compare', 'readPath', 'writePath', 'findPel', 'normalizeTargetValue', 'isSafePath',
  // 图元事件解释器（审查 H2）
  'runItemEvent', 'runItemEvents', 'windowRuntime', 'noopRuntime',
  // 页级事件执行器（批次 A1）
  'dispatchMountedEvents', 'dispatchPageEvents', 'matchMountedEvent', 'matchPageEvent', 'runPageEvent',
  // 声明式动作表（批次 B1）
  'runPenActions', 'ActionTimerRegistry',
  // 帧动画引擎（批次 B2）
  'AnimationRunner', 'easing', 'findFrame', 'interpolateState',
  // 第三方图元包（批次 F）
  'procEquipmentPackItems', 'pidInstrumentPackItems', 'SYMBOL_PACK_TOTAL',
  // 图元包语义分类（批次 F5：142 个图元按设备类别分 10 组）
  'SYMBOL_PACK_GROUP_DEFS', 'symbolPackGroupedItems',
].sort()

describe('导出面快照（章程 C3：新增导出必须显式登记）', () => {
  it('运行时导出的集合与清单完全一致（增/删都会红）', () => {
    expect(Object.keys(core).sort()).toEqual(RUNTIME_EXPORTS)
  })

  it('4 个 maotu 兼容值导出：组件为对象，leftAsideStore 具备注册通道', () => {
    for (const name of ['MtEdit', 'MtPreview', 'MtDzr']) {
      expect(typeof (core as Record<string, unknown>)[name]).toBe('object') // SFC 默认导出（组件对象）
    }
    const store = (core as Record<string, any>).leftAsideStore
    expect(typeof store.registerConfig).toBe('function')
    expect(store.config).toBeInstanceOf(Map)
  })

  it('函数类导出确实可调用；SYMBOL_PACK_TOTAL = 142', () => {
    for (const name of ['normalizeDocument', 'serializeDocument', 'applyPoint', 'compare', 'readPath', 'writePath',
      'isSafePath', 'runItemEvent', 'runItemEvents', 'windowRuntime', 'noopRuntime', 'easing', 'findFrame',
      'interpolateState', 'runPenActions', 'procEquipmentPackItems', 'pidInstrumentPackItems']) {
      expect(typeof (core as Record<string, unknown>)[name]).toBe('function')
    }
    expect((core as unknown as { SYMBOL_PACK_TOTAL: number }).SYMBOL_PACK_TOTAL).toBe(142)
  })
})

// ── 审查门禁（review-2026-11-30 §7）：类型导出编译期断言 ──
// hmi-studio 消费的 8 个类型 + maotu 0.6.5 其余导出类型。
// 这些 import 在 typecheck 期即验证；任一缺失将使本文件编译失败。
import type {
  IExportJson,
  IExportDoneJson,
  IDoneJson,
  IDoneJsonBindList,
  IDoneJsonEventList,
  ILeftAsideConfigItemPublic,
  IDoneJsonPort,
  CompareOperator,
  ITriggerRule,
  ISetItemAttrOptions,
  IBatchSetDataByIndex,
  IDoneJsonBindMappingCfg,
  MouseTouchEvent,
  IGlobalStoreCanvasCfg,
  IGlobalStoreGridCfg,
  IGlobalStore,
  ILeftAside,
  ILeftAsideConfigItem,
  ILeftAsideConfigItemPrivate,
  ILeftAsideConfigItemPrivateSymbol,
  ILeftAsideConfigItemPublicProps,
  ILeftAsideConfigItemPublicPropsType,
  ILeftAsideConfigItemPublicType,
  ILeftAsideConfigItemPrivateType,
  ICommonAnimations,
  IDoneJsonBinfo,
  IDoneJsonActionChangeAttr,
  GlobalStoreIntention,
  DoneJsonEventListType,
  DoneJsonEventListAction,
  IContextMenuInfo,
  ContextMenuInfoType,
  IContextMenuDetail,
  IRealTimeData,
  ICache,
  IConfig,
  IContextMenu,
  CacheBoundingBox,
  AdsorbPointType,
  IEventFlowFormalParameter,
  IDoneJsonBindTrigger,
  AttrChangeContext,
  CustomCodeRunner,
  PageEventResult,
  IPenAction,
  ITimerPayload,
  ActionContext,
  ActionExecutionResult,
  ItemEventRuntime,
  IAnimation,
  IAnimationFrame,
  AnimatableState,
} from '../src/index'

export type AssertAll = [
  IExportJson, IExportDoneJson, IDoneJson, IDoneJsonBindList, IDoneJsonEventList,
  ILeftAsideConfigItemPublic, IDoneJsonPort, CompareOperator, ITriggerRule,
  ISetItemAttrOptions, IBatchSetDataByIndex, IDoneJsonBindMappingCfg, MouseTouchEvent,
  IGlobalStoreCanvasCfg, IGlobalStoreGridCfg, IGlobalStore, ILeftAside,
  ILeftAsideConfigItem, ILeftAsideConfigItemPrivate, ILeftAsideConfigItemPrivateSymbol,
  ILeftAsideConfigItemPublicProps, ILeftAsideConfigItemPublicPropsType,
  ILeftAsideConfigItemPublicType, ILeftAsideConfigItemPrivateType, ICommonAnimations,
  IDoneJsonBinfo, IDoneJsonActionChangeAttr, GlobalStoreIntention,
  DoneJsonEventListType, DoneJsonEventListAction, IContextMenuInfo,
  ContextMenuInfoType, IContextMenuDetail, IRealTimeData, ICache, IConfig,
  IContextMenu, CacheBoundingBox, AdsorbPointType,
  IEventFlowFormalParameter, IDoneJsonBindTrigger,
  AttrChangeContext, CustomCodeRunner, PageEventResult,
  IPenAction, ITimerPayload, ActionContext, ActionExecutionResult, ItemEventRuntime,
  IAnimation, IAnimationFrame, AnimatableState,
]

// 语义断言：IDoneJsonPort 形状对齐 maotu（审查 B3 回归）
export type AssertPortShape = IDoneJsonPort extends { position: 'leftTop' | 'leftBottom' | 'rightTop' } ? true : false
const _: [AssertPortShape] = [true]

describe('类型导出（编译期门禁）', () => {
  it('类型断言随 typecheck 生效（不再用恒真断言充数）', () => {
    // 审查 M8：旧版此处是 `expect(true).toBe(true)`——`import type` 运行期被擦除，等于零验证。
    // 真正的验证是：本文件 import type 了 51 个类型 + 上方 AssertAll/AssertPortShape 两个类型级断言，
    // 任一类型从出口消失或形状改变，`vue-tsc --noEmit` 即失败。这里只保留一条运行期可达的实质断言：
    // 类型出口与运行期出口共用同一模块，模块本身可加载。
    expect(typeof core.MtEdit).toBe('object')
  })
  it("'reg-combin'/'model' 在 ILeftAsideConfigItemPublicType union 中（B4 回归）", () => {
    const t: ILeftAsideConfigItemPublic['type'] = 'reg-combin'
    const m: ILeftAsideConfigItemPublic['type'] = 'model'
    expect([t, m]).toEqual(['reg-combin', 'model'])
  })
})
