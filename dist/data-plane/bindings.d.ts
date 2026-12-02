import { CompareOperator, IDoneJson } from '../compat/compat-types';
/**
 * 路径含禁止段则拒绝（空路径同样拒绝）。
 * N3（review-2026-12-02）：空段（`a..b` / `.a` / `a.`）同样拒绝——否则会在对象上
 * 创建名为 `''` 的属性，读写都落在这个真实键上，静默污染文档。
 */
export declare function isSafePath(path: string): boolean;
/** 按点分路径读值（deep=true 时递归 children 按 id 找图元） */
export declare function readPath(obj: unknown, path: string): unknown;
/**
 * 按点分路径写值；返回**是否真的写成**。
 *
 * 第二次审查 M5（review-2026-12-01-b）：原实现对冻结对象会抛 TypeError（异常抛穿
 * SSE 数据链，一条坏绑定打断整帧），对 Vue readonly 代理则返回 true 但实际没写
 * （调用方据返回值判断成功 → 假阳性）。现改为：
 *   1. 每层中间对象只在「不存在/非对象」时创建，且创建与最终赋值都包 try/catch；
 *   2. 赋值后用「自有属性 + 值比对」确认真的落地，否则返回 false。
 */
export declare function writePath(obj: unknown, path: string, value: unknown): boolean;
/** 在 doneJson 中按 id 找图元（含 group children 递归） */
export declare function findPel(doneJson: IDoneJson[], id: string): IDoneJson | undefined;
/** 9 种比较运算（0.3.1 仅 4 种；range/includes/excludes 来自 0.6.x 契约） */
export declare function compare(a: unknown, op: CompareOperator | string, b: unknown): boolean;
/** 按目标属性描述符类型归一 trigger 值（修正布尔恒真缺陷） */
export declare function normalizeTargetValue(targetAttr: string, raw: unknown, pel: IDoneJson | undefined): unknown;
export interface PointWriteResult {
    /** 连续量直通写入的属性路径 */
    direct?: {
        pelId: string;
        path: string;
        value: unknown;
    };
    /** trigger 命中后的变更 */
    changes: Array<{
        pelId: string;
        path: string;
        value: unknown;
        triggerId: string;
    }>;
    /** customCode 片段（交由宿主执行；本层不执行任意代码） */
    customCodes: string[];
    /** 因 bind_mapping 未命中而被整条跳过的绑定（白名单语义） */
    mappedOut: Array<{
        pelId: string;
        bindId: string;
        raw: unknown;
    }>;
}
/**
 * 点推核心：把一个点位值写入 doneJson。
 * @param doc 运行时 doneJson（就地修改）
 * @param bindId 点位标识（如 rsiot.cpu_percent）
 * @param value 点位值
 */
export declare function applyPoint(doc: IDoneJson[], bindId: string, value: unknown): PointWriteResult;
