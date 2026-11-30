import { describe, it, expect, beforeEach } from 'vitest'
import { nextTick } from 'vue'
import { cacheStore } from '../src/components/mt-edit/store/cache'
import type { IDoneJson } from '../src/compat/compat-types'

/** 批次 A1（meta2d 采纳）：item 级 delta 历史栈
 *  设计参考 le5le-com/meta2d.js（MIT）Action 栈；实现为「影子 + delta」，接口 addHistory 不变。 */

function item(id: string, val: number): IDoneJson {
  return {
    id,
    title: id,
    type: 'svg',
    binfo: { left: val, top: 0, width: 100, height: 100, angle: 0 },
    props: {},
    events: [],
  } as unknown as IDoneJson
}

/** 当前栈顶状态（用于连续编辑场景构造下一步输入） */
function currentState(): IDoneJson[] {
  return cacheStore.getCurrentState() as IDoneJson[]
}

describe('A1 历史栈：delta 语义', () => {
  beforeEach(() => {
    cacheStore.reset([])
  })

  it('初始状态：historyIndex=0，undo 不可用', () => {
    expect(cacheStore.historyIndex).toBe(0)
    expect(cacheStore.undo()).toBeUndefined()
  })

  it('addHistory 与影子做 diff：delta 只含变化 item', async () => {
    cacheStore.reset([item('a', 1), item('b', 2)])
    await nextTick()
    await cacheStore.addHistory([item('a', 1), item('b', 99)])
    await nextTick()
    // 内部 delta 栈：只有 b 变化
    expect(cacheStore.history).toHaveLength(1)
    expect(cacheStore.history[0].changes).toHaveLength(1)
    expect(cacheStore.history[0].changes[0].id).toBe('b')
  })

  it('undo 恢复修改、redo 重放（接口返回新全量状态）', async () => {
    cacheStore.reset([item('a', 1)])
    await nextTick()
    await cacheStore.addHistory([item('a', 5)])
    await nextTick()
    const afterUndo = cacheStore.undo()
    expect(afterUndo).toBeDefined()
    expect(afterUndo![0].binfo.left).toBe(1)
    expect(cacheStore.historyIndex).toBe(0)
    const afterRedo = cacheStore.redo()
    expect(afterRedo![0].binfo.left).toBe(5)
    expect(cacheStore.historyIndex).toBe(1)
    // 到头后返回 undefined
    expect(cacheStore.redo()).toBeUndefined()
    expect(cacheStore.undo()).not.toBeUndefined()
  })

  it('undo 恢复新增（item 移除）/删除（item 加回）', async () => {
    cacheStore.reset([item('a', 1)])
    await nextTick()
    // 新增 b
    await cacheStore.addHistory([item('a', 1), item('b', 2)])
    await nextTick()
    const s1 = cacheStore.undo()!
    expect(s1.find((f) => f.id === 'b')).toBeUndefined()
    // redo 后 b 回来
    const s2 = cacheStore.redo()!
    expect(s2.find((f) => f.id === 'b')).toBeDefined()

    // 删除 a
    await cacheStore.addHistory([item('b', 2)])
    await nextTick()
    const s3 = cacheStore.undo()!
    expect(s3.find((f) => f.id === 'a')).toBeDefined()
  })

  it('顺序变化被记录并恢复（moveTop/拖拽重排）', async () => {
    cacheStore.reset([item('a', 1), item('b', 2)])
    await nextTick()
    await cacheStore.addHistory([item('b', 2), item('a', 1)])
    await nextTick()
    const restored = cacheStore.undo()!
    expect(restored.map((f) => f.id)).toEqual(['a', 'b'])
    const redone = cacheStore.redo()!
    expect(redone.map((f) => f.id)).toEqual(['b', 'a'])
  })

  it('group 子图元修改 → 整组作为 delta 单元', async () => {
    const g1 = { ...item('g', 0), children: [item('c1', 1)] } as IDoneJson
    cacheStore.reset([g1])
    await nextTick()
    const g2 = { ...item('g', 0), children: [{ ...item('c1', 999) }] } as IDoneJson
    await cacheStore.addHistory([g2])
    await nextTick()
    expect(cacheStore.history[0].changes).toHaveLength(1)
    const restored = cacheStore.undo()!
    expect((restored[0].children as IDoneJson[])[0].binfo.left).toBe(1)
  })

  it('新增后截断 redo 尾（编辑分叉）', async () => {
    cacheStore.reset([item('a', 1)])
    await nextTick()
    await cacheStore.addHistory([item('a', 2)])
    await cacheStore.addHistory([item('a', 3)])
    await nextTick()
    cacheStore.undo() // index 回到 1
    expect(cacheStore.historyIndex).toBe(1)
    // 分叉：新编辑截断 index 之后的 redo 尾
    await cacheStore.addHistory([item('a', 42)])
    await nextTick()
    expect(cacheStore.historyIndex).toBe(2)
    expect(cacheStore.redo()).toBeUndefined()
    expect(cacheStore.undo()![0].binfo.left).toBe(2)
  })

  it('深度上限 200：丢最老 delta，undo 链保持一致', async () => {
    cacheStore.reset([item('a', 0)])
    await nextTick()
    for (let i = 1; i <= 210; i++) {
      await cacheStore.addHistory([item('a', i)])
    }
    await nextTick()
    expect(cacheStore.history.length).toBeLessThanOrEqual(200)
    // 连续 undo 100 次仍一致
    let state = currentState()
    for (let i = 0; i < 100; i++) {
      const s = cacheStore.undo()
      if (!s) break
      state = s
    }
    // 影子与返回状态一致：无变化的 addHistory 不产生步骤（审查 M5a）
    const lenBefore = cacheStore.history.length
    await cacheStore.addHistory(state.map((f) => ({ ...f })))
    await nextTick()
    expect(cacheStore.history).toHaveLength(lenBefore)
  })

  it('reset 重置整个栈（导入场景，替代旧 history[0] 直改）', async () => {
    cacheStore.reset([item('a', 1)])
    await nextTick()
    await cacheStore.addHistory([item('a', 2)])
    await nextTick()
    cacheStore.reset([item('x', 9)])
    await nextTick()
    expect(cacheStore.historyIndex).toBe(0)
    expect(cacheStore.undo()).toBeUndefined()
    expect(cacheStore.redo()).toBeUndefined()
    await cacheStore.addHistory([item('x', 10)])
    await nextTick()
    expect(cacheStore.undo()![0].binfo.left).toBe(9)
  })

  it('无变化的 addHistory 不记步（审查 M5a：此前留一个空步，让第一次 undo 等于没撤）', async () => {
    cacheStore.reset([item('a', 1)])
    await nextTick()
    await cacheStore.addHistory([item('a', 1)])
    await nextTick()
    expect(cacheStore.history).toHaveLength(0)
    expect(cacheStore.historyIndex).toBe(0)
    expect(cacheStore.undo()).toBeUndefined()
  })

  it('同一 tick 多次 addHistory 合并为一步（多个 @change 同时触发的真实形态）', async () => {
    cacheStore.reset([item('a', 1)])
    await nextTick()
    const doc = [item('a', 5)]
    cacheStore.addHistory(doc)
    cacheStore.addHistory(doc)
    cacheStore.addHistory(doc)
    await nextTick()
    await nextTick()
    expect(cacheStore.history).toHaveLength(1)
    const afterUndo = cacheStore.undo()!
    expect(afterUndo[0].binfo.left).toBe(1) // 撤销一次即生效
  })

  it('仅改变选中态（active）不记步', async () => {
    cacheStore.reset([item('a', 1)])
    await nextTick()
    const sel = [item('a', 1)]
    sel[0].active = true
    cacheStore.addHistory(sel)
    await nextTick()
    await nextTick()
    expect(cacheStore.history).toHaveLength(0)
    expect(cacheStore.getCurrentState()[0].active).toBe(false)
  })

  it('撤销/重做不会把旧的选中态带回来（active 不进 delta）', async () => {
    cacheStore.reset([item('a', 1)])
    await nextTick()
    // 选中 + 移动：快照里 active=true
    const moved = [item('a', 5)]
    moved[0].active = true
    cacheStore.addHistory(moved)
    await nextTick()
    await nextTick()
    // 取消选中后再改一次
    const moved2 = [item('a', 9)]
    moved2[0].active = false
    cacheStore.addHistory(moved2)
    await nextTick()
    await nextTick()
    expect(cacheStore.history).toHaveLength(2)
    const undone = cacheStore.undo()!
    expect(undone[0].binfo.left).toBe(5)
    expect(undone[0].active).toBe(false) // 快照时 active=true，但不随 undo 恢复
    const redone = cacheStore.redo()!
    expect(redone[0].binfo.left).toBe(9)
    expect(redone[0].active).toBe(false)
  })

  it('同 tick 内 addHistory 后立即 undo：撤销的就是这次编辑（调用点不 await 也不会错位到上一步）', () => {
    cacheStore.reset([item('a', 1)])
    cacheStore.addHistory([item('a', 5)]) // 尚未 flush
    const state = cacheStore.undo()
    expect(state![0].binfo.left).toBe(1)
    expect(cacheStore.redo()![0].binfo.left).toBe(5)
  })

  it('reset 丢弃同 tick 内尚未落盘的 addHistory（导入后不会留下指向旧文档的步骤）', async () => {
    cacheStore.reset([item('a', 1)])
    cacheStore.addHistory([item('a', 5)]) // 尚未 flush
    cacheStore.reset([item('x', 9)]) // 同 tick 内载入新文档
    await nextTick()
    await nextTick()
    expect(cacheStore.history).toHaveLength(0)
    expect(cacheStore.undo()).toBeUndefined()
  })

  it('仅顺序变化仍然记步（moveTop/拖拽重排）', async () => {
    cacheStore.reset([item('a', 1), item('b', 2)])
    await nextTick()
    cacheStore.addHistory([item('b', 2), item('a', 1)])
    await nextTick()
    await nextTick()
    expect(cacheStore.history).toHaveLength(1)
  })
})
