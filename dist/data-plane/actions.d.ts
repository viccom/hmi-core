import { IDoneJson } from '../compat/compat-types';
/** timer 动作的载荷（批次 E1） */
export interface ITimerPayload {
    /** 触发周期（毫秒） */
    interval: number;
    /** 循环触发（缺省）或单次触发（触发后自动注销） */
    mode?: 'interval' | 'timeout';
    /** 到点后复跑的动作序列（子序列中的 timer/clearTimer 被忽略，防递归成环） */
    actions: IPenAction[];
}
/** 声明式动作（JSON 随画面保存） */
export interface IPenAction {
    type: 'link' | 'navigate' | 'setProps' | 'emit' | 'dialog' | 'js' | 'timer' | 'clearTimer';
    /** link: URL；navigate: 画面 slug；setProps: 目标图元 id；dialog: URL；emit: 事件名；timer/clearTimer: sign（互斥键） */
    target?: string;
    /** setProps: {key,value}; js: {code}; dialog/emit: {params}; timer: interval/mode/actions */
    payload?: {
        key?: string;
        value?: unknown;
        code?: string;
        params?: unknown;
        interval?: number;
        mode?: 'interval' | 'timeout';
        actions?: IPenAction[];
    };
    /** 延迟执行（毫秒） */
    timeout?: number;
}
/**
 * 定时器注册表（批次 E1）
 *
 * 修正 maotu D-8：maotu 把定时器存 `window["mt-timer"][sign]` 全局单槽、sign 无
 * 唯一性校验（跨流程互踩/误清）；本实现由宿主（MtPreview）持有一份实例，
 * 同 sign 注册先清旧，dispose() 供组件卸载全清。
 */
export declare class ActionTimerRegistry {
    private timers;
    get size(): number;
    get(sign: string): {
        type: 'interval' | 'timeout';
        id: number;
    } | undefined;
    /** 注册；同 sign 先清旧（互斥） */
    set(sign: string, type: 'interval' | 'timeout', id: number): void;
    clear(sign: string): void;
    /** 全清（组件卸载） */
    dispose(): void;
}
/** 动作执行上下文 */
export interface ActionContext {
    /** 运行时图元树（就地修改） */
    doneJson: IDoneJson[];
    /** 触发动作的图元（target 缺省时作为 setProps/emit 的默认目标） */
    item?: IDoneJson;
    /** 结构化动作上抛通道（宿主经 MtPreview 的 onAction 事件消费） */
    emit: (type: 'onAction', event: {
        itemId: string;
        action: IPenAction;
    }) => void;
    /** js 动作的执行器（宿主注入；本层不执行任意代码） */
    runJs: (code: string, item: unknown) => void;
    /** 定时器注册表（宿主持有，卸载 dispose）；缺省时 timer 动作跳过 */
    timers?: ActionTimerRegistry;
}
export interface ActionExecutionResult {
    executed: Array<{
        action: IPenAction;
        deferred: boolean;
    }>;
    skipped: Array<{
        action: IPenAction;
        reason: 'unknown-type' | 'missing-payload' | 'no-timer-registry';
    }>;
}
/**
 * 按序执行动作数组。timeout>0 的动作安排延迟执行（不阻塞后续动作）；
 * timer 为注册型动作（本步只注册，生效在未来到点，deferred=true）。
 */
export declare function runPenActions(actions: IPenAction[] | undefined, ctx: ActionContext): ActionExecutionResult;
