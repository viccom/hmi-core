import { IAnimation, IAnimationFrame } from '../../data-plane/animation';
/** 可动画属性（与引擎 ANIMATABLE 一致；此处重复声明是刻意——编辑层不 export 引擎内部常量） */
export declare const ANIMATABLE_KEYS: readonly ["left", "top", "width", "height", "angle", "opacity"];
export type AnimatableKey = (typeof ANIMATABLE_KEYS)[number];
/** 属性中文名（面板 label） */
export declare const ANIMATABLE_LABELS: Record<AnimatableKey, string>;
export declare const TIMING_OPTIONS: Array<{
    value: NonNullable<IAnimationFrame['timing_function']>;
    label: string;
}>;
export declare function createFrame(): IAnimationFrame;
/** 生成不与现有动画重名的默认名（动画1、动画2…） */
export declare function nextAnimationName(list: readonly IAnimation[], prefix?: string): string;
export declare function createAnimation(name: string): IAnimation;
/** 深拷贝（面板编辑不直接改 store 原对象，避免历史快照被后续编辑污染） */
export declare function cloneAnimations(list: readonly IAnimation[] | undefined): IAnimation[];
/** 单帧清洗（纯函数；返回新对象） */
export declare function sanitizeFrame(input: IAnimationFrame): IAnimationFrame;
/** 动画数组清洗（纯函数）：去空名、重名加后缀、修 next、清帧 */
export declare function sanitizeAnimations(input: readonly IAnimation[] | undefined): IAnimation[];
/**
 * 编辑态归一（**宽松**，面板专用）：只做深拷贝与数值夹取，**不丢弃半成品**
 * （用户清空名称/刚加空帧时不能在输入过程中被清洗掉）。落库前如需严格校验用 `sanitizeAnimations`。
 */
export declare function normalizeAnimationsForEdit(input: readonly IAnimation[] | undefined): IAnimation[];
/** 该帧是否启用了某属性（面板复选框状态） */
export declare function isPropertyEnabled(frame: IAnimationFrame, key: AnimatableKey): boolean;
/** 开/关某属性：开 → 默认 0（若已有值保留）；关 → 删值与过渡标记（纯函数） */
export declare function toggleFrameProperty(frame: IAnimationFrame, key: AnimatableKey, enabled: boolean): IAnimationFrame;
/** 设置某属性目标值（纯函数；未启用时自动启用） */
export declare function setFrameProperty(frame: IAnimationFrame, key: AnimatableKey, value: number): IAnimationFrame;
