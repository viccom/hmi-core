import { SceneBinding, SceneDoc, SceneEventAction, SceneEventRule, Vec3 } from './scene-doc';
/** 字段语义策略（宿主注入；默认实现 = hmi-studio 的 `__` 前缀合成点约定） */
export interface SceneFieldPolicy {
    /** 是否合成字段（不参与 SSE 订阅，如 `dev.__prio`） */
    isSynthetic(field: string): boolean;
}
/** 默认策略：任一段以 `__` 开头 = 合成（与 2D `lib/binds.ts` 同口径） */
export declare function defaultFieldPolicy(): SceneFieldPolicy;
/** navigate 目标解析器（宿主注入；默认实现 = `slug?dev=<id>` 形态，与 2D lib/nav 同语义） */
export type NavParser = (target: string) => {
    slug: string;
    dev: string;
};
export declare function defaultNavParser(): NavParser;
/** `dev.tag` → devid（点号前段；无点号空串） */
export declare function devIdOfField(field: string): string;
/** 参与 SSE 订阅的字段集（v2 bindings；排除合成点，去重排序） */
export declare function boundFieldsOf(doc: SceneDoc, policy?: SceneFieldPolicy): string[];
/** 参与订阅的设备集（由字段推导，与 2D collectBinds 同口径） */
export declare function boundDevsOf(doc: SceneDoc, policy?: SceneFieldPolicy): string[];
/** 按字段查绑定（同一点位可绑多个对象，返回全部，按文档序） */
export declare function bindingsForField(doc: SceneDoc, field: string): SceneBinding[];
/** 一次绑定求值的输出：viewer 据此操作场景对象 */
export type BindingEffect = {
    kind: 'color';
    hex: number;
} | {
    kind: 'emissive';
    hex: number;
    intensity: number;
} | {
    kind: 'visible';
    visible: boolean;
} | {
    kind: 'label';
    id: string;
    text: string;
    position?: Vec3;
    offset?: {
        x: number;
        y: number;
    };
    color: string;
} | {
    kind: 'animationSpeed';
    speed: number;
} | {
    kind: 'none';
};
/** 求值一条绑定（输入实时值，输出效果决策）。未知 kind → none（不抛） */
export declare function evalBinding(b: SceneBinding, value: number): BindingEffect;
/** 求值一批点位（SSE onPoint；返回 [binding, effect] 对——viewer 按对应用） */
export declare function evalPointToBindings(doc: SceneDoc, field: string, value: number): Array<{
    binding: SceneBinding;
    effect: BindingEffect;
}>;
/** 告警优先级 → 高亮色（hmi-studio 的 PRIO_COLORS 同源；P1 红 / P2 橙 / P3 黄） */
export declare function prioToHighlightHex(prio: number): number;
/**
 * 求值：给定被点击对象的 bid，返回该执行的动作。
 * 优先级：精确 targetBid 匹配 > 无 targetBid 的兜底规则（兜底不抢精确规则的活）。
 */
export declare function resolveEventAction(rules: readonly SceneEventRule[] | undefined, bid: string): SceneEventAction | null;
/**
 * 事件动作 → 宿主可执行的意图（纯求值；执行在宿主——router/bridge/相机都属宿主）。
 * navigate 经注入的 NavParser 解析；解析失败 = 不动作（不抛）。
 */
export declare function evalEventAction(action: SceneEventAction, nav?: NavParser): {
    type: 'navigate';
    slug: string;
    dev: string;
} | {
    type: 'focus';
    targetBid: string;
} | {
    type: 'setCamera';
    view: {
        position: Vec3;
        target: Vec3;
    };
} | {
    type: 'command';
    targetBid: string;
    cmd: string;
    params?: Record<string, unknown>;
} | {
    type: 'none';
};
