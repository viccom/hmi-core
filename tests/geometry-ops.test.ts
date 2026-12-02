import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { alignToGrid, createGroupInfo, handleAlign } from '../src/components/mt-edit/utils/index'

/**
 * 第二次审查 M8 / M9 / L5（review-2026-12-01-b）：
 * M8  组合「共线零厚度图元」时 `100 * (top / group.height)` → 0/0 = NaN，保存后变 null（文档被破坏）
 * M9  水平/垂直分布比较器缺括号 → 端点识别错，图元被放到错误位置
 * L5  alignToGrid 对负数向负方向多舍一格
 */
const canvas = document.createElement('div')
const stubRects = (items: { id: string; left: number; top: number; width: number; height: number }[]) => {
  canvas.innerHTML = ''
  for (const it of items) {
    const el = document.createElement('div')
    el.id = it.id
    el.getBoundingClientRect = () =>
      ({ left: it.left, top: it.top, width: it.width, height: it.height, right: it.left + it.width, bottom: it.top + it.height, x: it.left, y: it.top, toJSON: () => ({}) }) as any
    canvas.appendChild(el)
  }
}

beforeAll(() => {
  canvas.getBoundingClientRect = () => ({ left: 0, top: 0, width: 800, height: 600, right: 800, bottom: 600, x: 0, y: 0, toJSON: () => ({}) }) as any
  document.body.appendChild(canvas)
})
afterAll(() => canvas.remove())

const pel = (id: string, left: number, top: number, width: number, height: number) =>
  ({ id, title: id, type: 'svg', binfo: { left, top, width, height, angle: 0 }, props: {}, events: [] }) as any

describe('M8 createGroupInfo：零厚度组合不再产生 NaN', () => {
  it('两条共线水平线（height 全 0）→ 子图元坐标有限', () => {
    stubRects([
      { id: 'l1', left: 0, top: 100, width: 100, height: 0 },
      { id: 'l2', left: 100, top: 100, width: 100, height: 0 },
    ])
    const g = createGroupInfo([pel('l1', 0, 100, 100, 0), pel('l2', 100, 100, 100, 0)], canvas, 1) as any
    for (const c of g.children) {
      for (const k of ['left', 'top', 'width', 'height']) {
        expect(Number.isFinite(c.binfo[k]), `${c.id}.${k} 应为有限数，实际 ${c.binfo[k]}`).toBe(true)
      }
    }
    expect(Number.isFinite(g.binfo.width) && Number.isFinite(g.binfo.height)).toBe(true)
  })

  it('两条共线竖线（width 全 0）同理', () => {
    stubRects([
      { id: 'v1', left: 50, top: 0, width: 0, height: 100 },
      { id: 'v2', left: 50, top: 100, width: 0, height: 100 },
    ])
    const g = createGroupInfo([pel('v1', 50, 0, 0, 100), pel('v2', 50, 100, 0, 100)], canvas, 1) as any
    for (const c of g.children) {
      for (const k of ['left', 'top', 'width', 'height']) expect(Number.isFinite(c.binfo[k])).toBe(true)
    }
  })

  it('常规组合结果不变（百分比换算仍正确）', () => {
    stubRects([
      { id: 'a', left: 0, top: 0, width: 100, height: 100 },
      { id: 'b', left: 100, top: 100, width: 100, height: 100 },
    ])
    const g = createGroupInfo([pel('a', 0, 0, 100, 100), pel('b', 100, 100, 100, 100)], canvas, 1) as any
    expect(g.binfo.width).toBe(200)
    expect(g.binfo.height).toBe(200)
    expect(g.children[0].binfo).toMatchObject({ left: 0, top: 0, width: 50, height: 50 })
    expect(g.children[1].binfo).toMatchObject({ left: 50, top: 50, width: 50, height: 50 })
  })
})

describe('M9 分布：按中心排序后端点正确', () => {
  it('水平分布：中心序 B<A<C 时，B/C 不动、A 居中', () => {
    // A 中心 50（left 0, w100）; B 中心 15（left 5, w20）; C 中心 75（left 60, w30）
    const items = [pel('A', 0, 0, 100, 10), pel('B', 5, 0, 20, 10), pel('C', 60, 0, 30, 10)]
    handleAlign('horizontal-distribution', items, canvas, 1, [] as any)
    const by = (id: string) => items.find((i) => i.id === id)!.binfo
    expect(by('B').left).toBe(5) // 最左端点不动
    expect(by('C').left).toBe(60) // 最右端点不动
    // A 的中心应落在 15 与 75 的中点 45 → left = 45 - 50 = -5
    expect(by('A').left).toBeCloseTo(-5, 5)
  })

  it('垂直分布同理', () => {
    const items = [pel('A', 0, 0, 10, 100), pel('B', 0, 5, 10, 20), pel('C', 0, 60, 10, 30)]
    handleAlign('vertical-distribution', items, canvas, 1, [] as any)
    const by = (id: string) => items.find((i) => i.id === id)!.binfo
    expect(by('B').top).toBe(5)
    expect(by('C').top).toBe(60)
    expect(by('A').top).toBeCloseTo(-5, 5)
  })
})

describe('L5 alignToGrid 负数对齐到最近格', () => {
  it('-4 → 0，-6 → -10，正数不变', () => {
    expect(alignToGrid(-4, 10)).toBe(0)
    expect(alignToGrid(-6, 10)).toBe(-10)
    expect(alignToGrid(4, 10)).toBe(0)
    expect(alignToGrid(0, 10)).toBe(0)
    expect(alignToGrid(15, 10)).toBe(20)
  })
})

describe('N6 mt-dzr 与 mt-edit 的 alignToGrid 必须同算法（第三次审查）', () => {
  it('负坐标/半格/零网格取值一致，且不产出 -0', async () => {
    const { alignToGrid: dzrAlign } = await import('../src/components/mt-dzr/utils/index')
    for (const pos of [-16, -15, -14, -6, -5, -4, -0.4, 0, 4, 5, 6, 14, 15, 16, 25]) {
      expect(dzrAlign(pos, 10), `pos=${pos}`).toBe(alignToGrid(pos, 10))
      expect(Object.is(dzrAlign(pos, 10), -0), `pos=${pos} 不应得到 -0`).toBe(false)
    }
    expect(dzrAlign(7, 0)).toBe(7)
  })
})
