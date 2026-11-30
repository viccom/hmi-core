import { describe, it, expect } from 'vitest'
import * as core from '../src/index'

/**
 * 兼容矩阵：hmi-studio 从 'maotu' 消费的 12 个符号。
 * 值符号必须真实存在；类型符号编译期由下方 `import type` 断言（此处用 typeof 间接验证导出结构）。
 */
describe('导出面兼容（maotu 0.6.5 → hmi-core）', () => {
  it('4 个值导出存在', () => {
    for (const name of ['MtEdit', 'MtPreview', 'MtDzr', 'leftAsideStore']) {
      expect((core as Record<string, unknown>)[name]).toBeDefined()
    }
  })

  it('hmi-core 自有能力导出存在', () => {
    for (const name of ['normalizeDocument', 'serializeDocument', 'applyPoint', 'compare']) {
      expect(typeof (core as Record<string, unknown>)[name]).toBe('function')
    }
  })

  it('页级事件执行器导出存在（A1 新增，章程 C3 登记）', () => {
    for (const name of [
      'dispatchMountedEvents',
      'dispatchPageEvents',
      'matchMountedEvent',
      'matchPageEvent',
      'runPageEvent',
    ]) {
      expect(typeof (core as Record<string, unknown>)[name]).toBe('function')
    }
  })

  it('事件解释器与路径安全导出存在（审查 H1/H2 新增，章程 C3 登记）', () => {
    for (const name of ['runItemEvent', 'runItemEvents', 'windowRuntime', 'noopRuntime', 'isSafePath']) {
      expect(typeof (core as Record<string, unknown>)[name]).toBe('function')
    }
  })

  it('动作表执行器导出存在（B1 新增，章程 C3 登记）', () => {
    expect(typeof (core as Record<string, unknown>).runPenActions).toBe('function')
  })

  it('帧动画引擎导出存在（B2 新增，章程 C3 登记）', () => {
    for (const name of ['AnimationRunner', 'easing', 'findFrame', 'interpolateState']) {
      expect(typeof (core as Record<string, unknown>)[name]).toBe('function')
    }
  })

  it('图元包导出存在（批次 F 新增，章程 C3 登记）', () => {
    for (const name of ['procEquipmentPackItems', 'pidInstrumentPackItems']) {
      expect(typeof (core as Record<string, unknown>)[name]).toBe('function')
    }
    expect((core as unknown as { SYMBOL_PACK_TOTAL: number }).SYMBOL_PACK_TOTAL).toBe(142)
  })

  it('leftAsideStore 具备 registerConfig + config（注册通道契约）', () => {
    const store = (core as Record<string, any>).leftAsideStore
    expect(typeof store.registerConfig).toBe('function')
    expect(store.config).toBeInstanceOf(Map)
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
  it('本文件编译通过 = 全部类型可解析（import 即断言）', () => {
    expect(true).toBe(true)
  })
  it("'reg-combin'/'model' 在 ILeftAsideConfigItemPublicType union 中（B4 回归）", () => {
    const t: ILeftAsideConfigItemPublic['type'] = 'reg-combin'
    expect(t).toBe('reg-combin')
  })
})
