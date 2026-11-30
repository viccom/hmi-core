/**
 * 帧动画引擎（批次 B2，meta2d 采纳）
 *
 * 设计参考 le5le-com/meta2d.js（MIT）Animation/Frame 数据模型
 * （packages/core/src/models/pen/pen.ts:234-255）：
 *   Animation{name, cycle(0=无限), next, frames[]}
 *   Frame{properties(属性差分), transitional({属性名: 是否插值}), duration}
 *
 * hmi-core 落地差异：
 * - **作用面约束**：只插值 `binfo`（left/top/width/height/angle）与 `opacity`，
 *   不碰 props——props 归绑定数据面（applyPoint），避免动画与数据直写互相覆盖
 *   （计划文档批次 B2 风险条目）。
 * - **执行器自补**：meta2d 的 Frame.timingFunction 声明但未实现（全库 grep 仅声明一处），
 *   本实现提供 linear/easeIn/easeOut/easeInOut 四种 easing。
 * - 执行器为 rAF 循环写响应式 binfo（仅播放中的图元每帧触发 patch）；
 *   rAF 注入式（构造参数），便于测试与未来 Worker 化；注入 raf 时应配对注入 cancel
 *   （未注入则按环境默认：有 rAF 用 cancelAnimationFrame，否则 clearTimeout）。
 */
/** 单帧：属性差分 + 过渡标记 */
export interface IAnimationFrame {
    /** 帧目标属性值（相对该帧起点的绝对值） */
    properties: Partial<{
        left: number;
        top: number;
        width: number;
        height: number;
        angle: number;
        opacity: number;
    }>;
    /** 声明哪些属性做插值过渡；未声明的属性为跳变（帧开始即达目标值） */
    transitional?: Record<string, boolean>;
    /** 帧时长（毫秒） */
    duration: number;
    /** 缓动函数名（缺省 linear） */
    timing_function?: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut';
}
/** 命名动画（挂在图元 animations[] 下，按名切换） */
export interface IAnimation {
    name: string;
    /** 循环次数；0 = 无限 */
    cycle?: number;
    /** 播完接续的动画名（链式） */
    next?: string;
    frames: IAnimationFrame[];
}
/** 可动画属性集合（binfo + opacity） */
declare const ANIMATABLE: readonly ["left", "top", "width", "height", "angle", "opacity"];
type AnimatableKey = (typeof ANIMATABLE)[number];
export type AnimatableState = Record<AnimatableKey, number>;
/** 缓动函数（meta2d 未实现 timingFunction，此处自补） */
export declare function easing(name: string | undefined, t: number): number;
export interface FrameCursor {
    index: number;
    /** 帧内进度 0..1（已过 easing） */
    frameProgress: number;
    /** 总时长耗尽 */
    cycleEnded: boolean;
}
/**
 * 帧推进状态机：给定动画已进行的毫秒数，定位当前帧与帧内进度。
 */
export declare function findFrame(frames: IAnimationFrame[], elapsedMs: number, _fromIndex?: number): FrameCursor;
/**
 * 单帧插值：from 为帧起点状态，返回该帧 progress 时刻的状态。
 * transitional 声明的属性线性插值；帧中未声明的属性保持 from 值。
 */
export declare function interpolateState(from: AnimatableState, frame: IAnimationFrame, progress: number): AnimatableState;
/**
 * 动画执行器：一个图元一份实例。
 * - play(name) 启动；stop() 停止并保持当前状态；
 * - cycle 计数完成后恢复 initial（meta2d keepAnimationState 语义取恒恢复，简化），
 *   有 next 时链式接续；
 * - 应用回调每次 rAF 调一次（宿主写回 binfo/opacity）。
 */
export declare class AnimationRunner {
    private animMap;
    private initial;
    private apply;
    private raf;
    private cancel;
    /** 未决的调度句柄；null = 没有在途的帧请求 */
    private rafId;
    private startTime;
    private cycleCount;
    private current;
    private frameStartState;
    private frameIndex;
    private stopped;
    constructor(animations: IAnimation[], initial: AnimatableState, apply: (state: AnimatableState) => void, raf?: (cb: (t: number) => void) => number, cancel?: (id: number) => void);
    play(name: string): void;
    stop(): void;
    get playing(): boolean;
    private tick;
}
export {};
