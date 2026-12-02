import { SceneBinding, SceneDoc } from './scene-doc';
/** 绑定可用的 kind（animationSpeed 只在对象有动画时出现，见 bindingKindsFor） */
export declare const ALL_BINDING_KINDS: readonly ["color", "emissive", "visible", "label", "animationSpeed"];
/** 每种 kind 的默认 config：用户点一下就有合理行为，不必先懂参数 */
export declare const DEFAULT_CONFIG_BY_KIND: Record<SceneBinding['kind'], Record<string, unknown>>;
/** 按对象能力筛可用 kind（没动画的对象不给"动画速度"，避免无效选项） */
export declare function bindingKindsFor(opts: {
    hasAnimation: boolean;
}): SceneBinding['kind'][];
/** 生成稳定可读的绑定 id：bind_<bid 末 6 位>_<kind> */
export declare function nextBindingId(targetBid: string, kind: SceneBinding['kind']): string;
/** 追加绑定；同一 targetBid+field+kind 视为重复（幂等，返回原文档） */
export declare function addBinding(doc: SceneDoc, input: {
    targetBid: string;
    field: string;
    kind: SceneBinding['kind'];
    config?: Record<string, unknown>;
    id?: string;
}): SceneDoc;
/** 按 id 删除（不存在则原样返回） */
export declare function removeBinding(doc: SceneDoc, id: string): SceneDoc;
/** 按 id 更新；field 变了则 devId 跟随重算（不能留旧值） */
export declare function updateBinding(doc: SceneDoc, id: string, patch: Partial<Omit<SceneBinding, 'id'>>): SceneDoc;
/** 悬空绑定 id 列表：targetBid 不在 objects[].bid 里 */
export declare function danglingBindings(doc: SceneDoc): string[];
/** 悬空事件 id 列表（事件也引用 bid，同样会悬空） */
export declare function danglingEvents(doc: SceneDoc): string[];
