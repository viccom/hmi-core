/**
 * hmi-core 唯一公共出口
 *
 * 兼容目标：maotu 0.6.5 的导出面（4 值 + 8 类型），使 hmi-studio 的 29 个 import 文件零改动。
 * 派生说明：组件与基础类型来自 maotu-webtopo 0.3.1（LGPL-3.0）；
 *           扩展类型为本仓原创补齐，依据逆向契约结论，见 CHANGES.md。
 */
import 'element-plus/dist/index.css';
import 'animate.css';
import '@/assets/css-vars.css';
import '@/components/mt-edit/assets/css/custom_ani.css';

// ── 四个值导出（与 maotu 一致）────────────────────────────────
import MtDzr from '@/components/mt-dzr';
import MtEdit from '@/components/mt-edit';
import MtPreview from '@/components/mt-preview';
import { leftAsideStore } from '@/components/mt-edit/store/left-aside';
export { MtDzr, MtEdit, MtPreview, leftAsideStore };

// ── 0.3.1 基础类型（原样重导出）────────────────────────────────
export type {
  IExportJson as BaseIExportJson,
  IExportDoneJson as BaseIExportDoneJson,
} from '@/components/mt-edit/components/types';
export * from '@/components/mt-edit/store/types';

// ── 0.6.x 兼容类型（本仓补齐）──────────────────────────────────
// 注意：同名类型覆盖基础导出——IDoneJson / IDoneJsonEventList / ILeftAsideConfigItemPublic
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
  IExportDocShape,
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
} from './data-plane/bindings';
