import { IDoneJson } from '../compat/compat-types';
/** 声明式动作（JSON 随画面保存） */
export interface IPenAction {
    type: 'link' | 'navigate' | 'setProps' | 'emit' | 'dialog' | 'js';
    /** link: URL；navigate: 画面 slug；setProps: 目标图元 id；dialog: URL；emit: 事件名 */
    target?: string;
    /** setProps: {key: 属性路径, value}; js: {code}; dialog/emit: {params} */
    payload?: {
        key?: string;
        value?: unknown;
        code?: string;
        params?: unknown;
    };
    /** 延迟执行（毫秒） */
    timeout?: number;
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
}
export interface ActionExecutionResult {
    executed: Array<{
        action: IPenAction;
        deferred: boolean;
    }>;
    skipped: Array<{
        action: IPenAction;
        reason: 'unknown-type' | 'missing-payload';
    }>;
}
/**
 * 按序执行动作数组。timeout>0 的动作安排延迟执行（不阻塞后续动作）。
 */
export declare function runPenActions(actions: IPenAction[] | undefined, ctx: ActionContext): ActionExecutionResult;
