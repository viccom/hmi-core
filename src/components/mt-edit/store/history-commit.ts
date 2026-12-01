import { nextTick } from 'vue'
import { cacheStore } from './cache'
import type { IDoneJson } from './types'

/**
 * 「等文档更新落定后」再记历史步（第二次审查 H2，review-2026-12-01-b）。
 *
 * 背景：mt-dzr 在 mouseup 的同一个 `nextTick` 回调里**先** emit `moveMouseUp`、**后**
 * emit `update:modelValue`。旧实现直接在 `onMoveMouseUp` 里 `addHistory(globalStore.done_json)`，
 * 拿到的是**拖拽前**的数组引用 → 与影子 diff 为空 → 不记步（单图元拖拽完全不可撤销）。
 *
 * 用法：拖拽/缩放/旋转等「结束时才写回文档」的操作，用本函数排一次 nextTick，
 * 让 `update:modelValue → setGlobalStoreDoneJson` 先执行；回调里再取**当前**文档。
 * 传 getter 而不是数组引用，避免再次捕获旧引用。
 */
export function commitHistoryAfterUpdate(getDoc: () => IDoneJson[]): Promise<void> {
  return nextTick(() => cacheStore.addHistory(getDoc()))
}
