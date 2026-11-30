import { ILeftAsideConfigItem } from '../components/mt-edit/store/types';
import { IExportJson as BaseIExportJson } from '../components/mt-edit/components/types';
import { IDoneJson } from './compat-types';
export interface NormalizeResult {
    canvasCfg: BaseIExportJson['canvasCfg'];
    gridCfg: BaseIExportJson['gridCfg'];
    eventList: unknown[];
    importDoneJson: IDoneJson[];
    previewSign: string;
    eventFlow: unknown[];
}
export interface RegisteredConfig {
    config: Map<string, ILeftAsideConfigItem[]>;
}
/**
 * 导入归一化：把保存态（props 为平面值）还原为运行时态（props.<key>.val 描述符）。
 *
 * 与 0.3.1 一致的部分：按 tag 查注册项 → 用注册 props 默认值补齐 → 导入值覆盖。
 * 与 0.6.x 一致的部分：group 类型免注册透传；返回 eventList/previewSign/eventFlow。
 * 有意修正（D-1）：未注册属性不再静默丢弃，而是以 `{title:key, type:'input', val:导入值}` 兜底。
 * 批次 E2：model 图元的 model_json 子画面同样归一化（宽容解析两种形态，深度上限 1）。
 */
export declare function normalizeDocument(doc: BaseIExportJson & {
    eventList?: unknown[];
    eventFlow?: unknown[];
    previewSign?: string;
}, registry: RegisteredConfig, warn?: (message: string) => void): NormalizeResult;
/**
 * 保存序列化：把运行时态（props.<key>.val 描述符）拍平为保存态（props 为平面值）。
 * 与 0.3.1 一致：删 symbol、props 拍平、active=false。
 * 与 0.6.x 一致：导出对象含 eventList / eventFlow。
 */
export declare function serializeDocument(canvasCfg: BaseIExportJson['canvasCfg'], gridCfg: BaseIExportJson['gridCfg'], doneJson: IDoneJson[], eventList?: unknown[], eventFlow?: unknown[]): {
    exportJson: BaseIExportJson & {
        eventList: unknown[];
        eventFlow: unknown[];
    };
};
