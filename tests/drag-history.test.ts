import { describe, it, expect, beforeEach } from 'vitest'
import { nextTick } from 'vue'
import { cacheStore } from '../src/components/mt-edit/store/cache'
import { commitHistoryAfterUpdate } from '../src/components/mt-edit/store/history-commit'
import type { IDoneJson } from '../src/compat/compat-types'

/**
 * 第二次审查 H2（review-2026-12-01-b）：拖拽结束不入历史。
 *
 * mt-dzr 在同一 nextTick 里先 emit `moveMouseUp` 再 emit `update:modelValue`；
 * 若 moveMouseUp 立刻 addHistory，拿到的是拖拽前的数组 → 不记步。
 * `commitHistoryAfterUpdate` 把提交排到「文档更新之后」，并每次取当前文档。
 */
const item = (id: string, left: number) =>
  ({ id, title: id, type: 'svg', binfo: { left, top: 0, width: 100, height: 100, angle: 0 }, props: {}, events: [] }) as unknown as IDoneJson

beforeEach(() => cacheStore.reset([]))

describe('H2 拖拽历史：提交必须发生在文档更新之后', () => {
  it('同一 tick 内先排提交、后替换文档 → 记 1 步，且撤销回到拖拽前', async () => {
    const before = [item('a', 10)]
    cacheStore.reset(before)
    let doc = before
    // 模拟 main-panel.onMoveMouseUp
    commitHistoryAfterUpdate(() => doc)
    // 模拟 mt-dzr 的 update:modelValue（同 tick、在提交回调之前）
    doc = [item('a', 60)]
    await nextTick()
    await nextTick()
    expect(cacheStore.history).toHaveLength(1)
    const undone = cacheStore.undo()!
    expect(undone[0].binfo.left).toBe(10)
    expect(cacheStore.redo()![0].binfo.left).toBe(60)
  })

  it('对照：旧写法（直接传数组引用）在同样顺序下不记步', async () => {
    const before = [item('a', 10)]
    cacheStore.reset(before)
    let doc = before
    cacheStore.addHistory(doc) // 旧实现：立刻把旧引用交给 addHistory
    doc = [item('a', 60)]
    await nextTick()
    await nextTick()
    expect(cacheStore.history).toHaveLength(0) // 这就是缺陷本身
  })

  it('拖动没有实际位移（同位置）时不产生空步', async () => {
    const before = [item('a', 10)]
    cacheStore.reset(before)
    let doc = before
    commitHistoryAfterUpdate(() => doc)
    doc = [item('a', 10)] // 位置未变，仅对象被替换
    await nextTick()
    await nextTick()
    expect(cacheStore.history).toHaveLength(0)
  })

  it('多选拖拽：提交的是更新后的整份文档', async () => {
    cacheStore.reset([item('a', 10), item('b', 20)])
    let doc = [item('a', 10), item('b', 20)]
    commitHistoryAfterUpdate(() => doc)
    doc = [item('a', 60), item('b', 70)]
    await nextTick()
    await nextTick()
    const undone = cacheStore.undo()!
    expect(undone.map((f) => f.binfo.left)).toEqual([10, 20])
  })
})
