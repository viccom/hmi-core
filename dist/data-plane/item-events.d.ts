import { InjectionKey, Ref } from 'vue';
import { IDoneJson, IDoneJsonEventList } from '../compat/compat-types';
/** MtPreview → render-core 注入实例运行时的键（多实例互不串扰，审查 H4） */
export declare const ITEM_EVENT_RUNTIME: InjectionKey<Ref<ItemEventRuntime>>;
/** 图元事件运行所需的最小能力集 */
export interface ItemEventRuntime {
    /** 读图元属性（对应 $getItemAttrByID） */
    getItemAttr: (id: string, path: string) => unknown;
    /** 写图元属性（对应 $setItemAttrByID）；值按原样传递 */
    setItemAttr: (id: string, path: string, val: unknown) => unknown;
    /** 门控比较（对应 $previewCompareVal） */
    compare: (a: unknown, op: string, b: unknown) => boolean;
    /** 执行自定义代码：`new Function('$item_info', '$args', code)(item, args)` 的既定语义 */
    runCustomCode: (code: string, item: IDoneJson | undefined, args: unknown[]) => void;
    /** 声明式动作表入口（对应 $mtRunActions）；可选 */
    runActions?: (itemId: string, eventId: string) => void;
}
/**
 * 执行单条图元事件。返回门控是否通过（无门控时为 true）。
 * 运行时错误向上抛出，由 runItemEvents 逐事件隔离。
 */
export declare function runItemEvent(event: IDoneJsonEventList, item: IDoneJson | undefined, args: unknown[], rt: ItemEventRuntime): boolean;
/** 按顺序执行同一 DOM 事件下的多条图元事件；单条出错只记录，不阻断后续 */
export declare function runItemEvents(events: IDoneJsonEventList[], item: IDoneJson | undefined, args: unknown[], rt: ItemEventRuntime): void;
/** 什么都不做的运行时：缩略图等「只渲染不执行」的实例用（审查 H4） */
export declare function noopRuntime(): ItemEventRuntime;
/**
 * 基于 window 全局的运行时（未注入实例运行时时的回退，兼容既有 custom_code 写法：
 * 用户代码里直接写 `$setItemAttrByID(...)` / `$previewCompareVal(...)` / `$mtEventCallBack(...)`）。
 * 全局在调用时才解析（晚绑定）；缺失时不抛错。
 */
export declare function windowRuntime(): ItemEventRuntime;
