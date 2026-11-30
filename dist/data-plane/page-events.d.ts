import { IDoneJson, IDoneJsonEventList } from '../compat/compat-types';
/** 被修改的属性上下文（对应 maotu 的 {id, key, val}） */
export interface AttrChangeContext {
    /** 被修改的图元 id */
    id: string;
    /** 被修改的属性路径，如 props.text.val */
    key: string;
    /** 新值 */
    val: unknown;
}
/** customCode 执行器（由宿主注入；默认只收集不执行） */
export type CustomCodeRunner = (code: string, context: AttrChangeContext) => void;
export interface PageEventResult {
    /** 命中的事件 id */
    eventId: string;
    /** 事件类型 */
    type: string;
    /** 门控是否命中（未命中时其余字段为空） */
    matched: boolean;
    /** changeAttr 实际写入的变更 */
    changes: Array<{
        pelId: string;
        path: string;
        value: unknown;
    }>;
    /** 需要宿主执行的 customCode */
    customCodes: string[];
}
/**
 * `setItemAttrByID` 页级事件的门控判定
 *
 * 对齐 maotu `GP`（bundle:30454）：条件完整时比较**新写入值**与 rule.value。
 */
export declare function matchPageEvent(event: IDoneJsonEventList, ctx: AttrChangeContext): boolean;
/**
 * `mounted` 页级事件的门控判定
 *
 * 对齐 maotu `Of`（bundle:30374）：条件完整时比较
 * **trigger_id 图元的 trigger_attr 属性**与 rule.value。
 */
export declare function matchMountedEvent(event: IDoneJsonEventList, doneJson: IDoneJson[]): boolean;
/**
 * 执行单条 `setItemAttrByID` 页级事件
 *
 * @param event 页级事件
 * @param ctx 被修改的属性上下文
 * @param doneJson 运行时图元树（就地修改）
 * @param runCustomCode customCode 执行器（可选）
 */
export declare function runPageEvent(event: IDoneJsonEventList, ctx: AttrChangeContext, doneJson: IDoneJson[], runCustomCode?: CustomCodeRunner): PageEventResult;
/**
 * 派发一批 `setItemAttrByID` 页级事件
 *
 * @param eventList 页级事件列表
 * @param ctx 被修改的属性上下文
 * @param doneJson 运行时图元树（就地修改）
 * @param runCustomCode customCode 执行器（可选）
 */
export declare function dispatchPageEvents(eventList: IDoneJsonEventList[] | undefined, ctx: AttrChangeContext, doneJson: IDoneJson[], runCustomCode?: CustomCodeRunner): PageEventResult[];
/**
 * 派发 `mounted` 页级事件（预览初始化完成后执行一次）
 *
 * @param eventList 页级事件列表
 * @param doneJson 运行时图元树（就地修改）
 * @param runCustomCode customCode 执行器（可选）
 */
export declare function dispatchMountedEvents(eventList: IDoneJsonEventList[] | undefined, doneJson: IDoneJson[], runCustomCode?: CustomCodeRunner): PageEventResult[];
/**
 * 读取图元某属性（供宿主自定义门控使用）
 *
 * 与 `readPath` 分开：这里按图元 id 定位后再读路径。
 */
export declare function readItemAttr(doneJson: IDoneJson[], id: string, path: string): unknown;
