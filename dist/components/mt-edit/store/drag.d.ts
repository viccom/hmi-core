/**
 * 图元拖拽的内部 MIME。
 *
 * 子代理审查（2026-12-02，低5）：`dragstart` 只把模板信息写进全局 store，`drop` 侧仅凭
 * `intention === 'create'` 判断；拖拽取消（drop 在画布外、Esc）后意图不清，之后**任何**
 * 落到画布上的 drop（包括外部文件）都会生成那个图元。把模板信息放进 dataTransfer 并校验
 * 该 MIME，是区分「内部图元拖拽」与「外部拖入」的唯一可靠信号。
 */
export declare const MT_SYMBOL_DRAG_MIME = "application/x-mt-symbol";
export interface MtSymbolDragPayload {
    config_key: string;
    item_id: string;
}
