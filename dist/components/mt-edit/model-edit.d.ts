/**
 * model（子画面）编辑辅助（R-P2，2026-12-03）。
 *
 * 运行时契约（批次 E2，见 `src/data-plane/document` 归一化与 `model-render`）：
 * `item.model_json` 宽容接受两种形态——`{ canvasCfg?, gridCfg?, json: items[] }` 或直接 `items[]`；
 * 渲染时子画面按 `canvasCfg` 缩放到图元区域，深度上限 1。
 *
 * 面板只做「粘贴/导入 JSON → 合法 model_json」，不校验子图元的 tag 注册情况——
 * 未注册 tag 由既有渲染链路按浅透传处理（与顶层面画一致，不静默丢值）。
 */
export interface ModelJsonDoc {
    canvasCfg: Record<string, unknown> & {
        width: number;
        height: number;
    };
    gridCfg?: Record<string, unknown>;
    json: unknown[];
}
export declare function blankModelJson(width?: number, height?: number): ModelJsonDoc;
/**
 * 解析用户输入（整份画面 JSON / `{json:[]}` / 裸 items 数组）为 model_json。
 * 非法输入抛 `Error`（面板显示具体原因，不静默吞掉）。
 */
export declare function parseModelJsonInput(text: string): ModelJsonDoc;
/** 面板展示用：把 model_json 序列化成稳定的可读 JSON（无法序列化时返回空串） */
export declare function stringifyModelJson(model: unknown): string;
