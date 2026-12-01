/**
 * hmi-core 唯一公共出口
 *
 * 兼容目标：maotu 0.6.5 的导出面（4 值 + 40 类型），使 hmi-studio 的 29 个 import 文件零改动。
 * 派生说明：组件与基础类型来自 maotu-webtopo 0.3.1（LGPL-3.0）；
 *           扩展类型为本仓原创补齐，依据逆向契约结论，见 CHANGES.md 与 docs/review-2026-11-30.md。
 *
 * 样式：本出口只带本库自己的样式（animate.css + 组件样式 + UnoCSS 原子类 + SVG sprite）。
 * Element Plus 是 peerDependency，其样式由宿主自行引入（须先于本库的 dist/style.css）——
 * 审查 M11：此前在这里副作用导入全量 EP CSS，宿主自己又导一遍，加载两遍。
 */
import 'animate.css';
import 'virtual:uno.css';
import 'virtual:svg-icons-register';
import '@/assets/css-vars.css';
import '@/components/mt-edit/assets/css/custom_ani.css';

// ── 四个值导出（与 maotu 一致）────────────────────────────────
import MtDzr from '@/components/mt-dzr';
import MtEdit from '@/components/mt-edit';
import MtPreview from '@/components/mt-preview';
import { leftAsideStore } from '@/components/mt-edit/store/left-aside';
export { MtDzr, MtEdit, MtPreview, leftAsideStore };

// ── 基础类型（原样重导出；store/types 已含 hmi-core 补齐的类型）──
export type { MouseTouchEvent } from '@/components/mt-edit/components/types';
export * from '@/components/mt-edit/store/types';

// IExportJson / IExportDoneJson 以本名导出（审查 B2：此前误用 Base* 别名）
export type {
  IExportJson,
  IExportDoneJson,
} from '@/components/mt-edit/components/types';

// ── 0.6.x 兼容类型（本仓补齐；同名覆盖基础形状：IDoneJson/IDoneJsonEventList/ILeftAsideConfigItemPublic）──
export type {
  CompareOperator,
  IDoneJsonPort,
  IDoneJsonBindMappingCfg,
  IDoneJsonBindTrigger,
  IDoneJsonBindList,
  IEventFlowFormalParameter,
  IDoneJsonEventList,
  IDoneJson,
  ILeftAsideConfigItemPublic,
} from './compat/compat-types';

// ── hmi-core 自有能力（团队演进入口；不影响 maotu 兼容）─────────
export {
  normalizeDocument,
  serializeDocument,
} from './compat/document';
export {
  applyPoint,
  compare,
  readPath,
  writePath,
  findPel,
  normalizeTargetValue,
  isSafePath,
} from './data-plane/bindings';
// 图元事件解释器（审查 H2）：门控 + 属性更改按值传递，不再拼接 JS 源码
export { runItemEvent, runItemEvents, windowRuntime, noopRuntime } from './data-plane/item-events';
export type { ItemEventRuntime } from './data-plane/item-events';
// 页级事件执行器（maotu 0.6.x eventList 语义）：宿主可自行派发或覆盖触发时机
export {
  dispatchMountedEvents,
  dispatchPageEvents,
  matchMountedEvent,
  matchPageEvent,
  runPageEvent,
} from './data-plane/page-events';
export type {
  AttrChangeContext,
  CustomCodeRunner,
  PageEventResult,
} from './data-plane/page-events';
// 声明式动作表（批次 B1，meta2d 采纳）：宿主经 MtPreview 的 onAction 事件消费上抛动作
export { runPenActions, ActionTimerRegistry } from './data-plane/actions';
export type { IPenAction, ITimerPayload, ActionContext, ActionExecutionResult } from './data-plane/actions';
// 帧动画引擎（批次 B2，meta2d 采纳）：IAnimation/IAnimationFrame 数据结构 + AnimationRunner 执行器
export { AnimationRunner, easing, findFrame, interpolateState } from './data-plane/animation';
export type { IAnimation, IAnimationFrame, AnimatableState } from './data-plane/animation';
// 第三方图元包（批次 F）：FUXA 112 工艺设备 + Consigne 30 P&ID 仪表（MIT，许可见 CHANGES.md）
export {
  procEquipmentPackItems,
  pidInstrumentPackItems,
  SYMBOL_PACK_TOTAL,
  // 图元包的语义分类（批次 F5：142 个图元按设备类别分 10 组，宿主直接注册即得）
  SYMBOL_PACK_GROUP_DEFS,
  symbolPackGroupedItems,
} from './symbol-packs';
export type { SymbolPackGroup } from './symbol-packs';
