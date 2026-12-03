import { IPenAction } from '../../data-plane/actions';
export declare const ACTION_TYPE_OPTIONS: Array<{
    value: IPenAction['type'];
    label: string;
}>;
/** timer 子序列中引擎会忽略的动作类型（编辑层同步禁用） */
export declare const NESTED_FORBIDDEN: ReadonlyArray<IPenAction['type']>;
export declare const MAX_ACTION_DEPTH = 2;
/** 新建一条动作（按类型给最小可用默认值） */
export declare function createAction(type: IPenAction['type']): IPenAction;
/** 单条动作清洗；不合法返回 null（供 UI 删除与保存前归一共用） */
export declare function sanitizeAction(input: IPenAction, depth?: number): IPenAction | null;
/** 动作数组清洗（丢弃 null；保持顺序） */
export declare function sanitizeActions(input: readonly IPenAction[] | undefined, depth?: number): IPenAction[];
/**
 * 编辑态归一（**宽松**，面板专用）：深拷贝并只剔除引擎不会执行的嵌套 timer/clearTimer，
 * 保留「尚未填完」的必填项（输入过程中不能被清洗掉）。落库前如需严格校验用 `sanitizeActions`。
 */
export declare function normalizeActionsForEdit(input: readonly IPenAction[] | undefined, depth?: number): IPenAction[];
/** 上移/下移（返回新数组；越界原样返回） */
export declare function moveAction(list: readonly IPenAction[], index: number, delta: -1 | 1): IPenAction[];
/**
 * 文本输入 → 属性值：'12' → 12、'true' → true、其他保持字符串；空串 → ''。
 * setProps 的目标值类型在 JSON 里是 unknown，文本框需要这一层轻量推断。
 */
export declare function coerceValue(raw: string): unknown;
