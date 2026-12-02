import { describe, it, expect } from 'vitest'
import {
  SYMBOL_PACK_GROUP_DEFS,
  symbolPackGroupedItems,
  PROC_EQUIPMENT_PACK,
  PID_INSTRUMENT_PACK,
} from '../src/packs/industry/index'

/**
 * 第三方图元包的语义分类（批次 F5，2026-12-01 用户反馈：112 个 FUXA 图元全塞进
 * 一个「工艺设备(扩容)」组，无法按设备类别查找）。
 *
 * 分类是**确定性映射**（依据图元语义名），不是猜测；不变量：
 *   1. 全覆盖：142 个图元恰好归入一组（漏了 = 编辑器里找不到，重复 = 两处维护）
 *   2. 可解析：分组引用的 id 都真实存在
 *   3. 分类正确：代表性图元落在语义对应的组（防止改表时错位）
 *   4. 注册面：symbolPackGroupedItems 产出的条目数与 id 与分组表一致
 */
const ALL_IDS = [...PROC_EQUIPMENT_PACK, ...PID_INSTRUMENT_PACK].map((e) => e.id)
const groupOf = (id: string) => SYMBOL_PACK_GROUP_DEFS.find((g) => g.ids.includes(id))?.title

describe('图元包语义分类（SYMBOL_PACK_GROUP_DEFS）', () => {
  it('全覆盖：142 个图元恰好归入一组（无遗漏无重复）', () => {
    const seen = new Map<string, string>()
    for (const g of SYMBOL_PACK_GROUP_DEFS) {
      for (const id of g.ids) {
        expect(seen.has(id), `图元 ${id} 同时出现在「${seen.get(id)}」与「${g.title}」`).toBe(false)
        seen.set(id, g.title)
      }
    }
    expect(ALL_IDS).toHaveLength(142)
    expect(SYMBOL_PACK_TOTAL_SAFE()).toBe(142)
    const missing = ALL_IDS.filter((id) => !seen.has(id))
    expect(missing, `未分组图元：${missing.join(', ')}`).toEqual([])
  })

  it('可解析：分组引用的 id 都存在于图元包', () => {
    for (const g of SYMBOL_PACK_GROUP_DEFS) {
      for (const id of g.ids) {
        expect(ALL_IDS, `组「${g.title}」引用了不存在的图元 ${id}`).toContain(id)
      }
    }
  })

  it('分类正确：代表性图元落在语义对应的组', () => {
    const expect_in = (id: string, title: string) => expect(groupOf(id), `${id} 应在「${title}」`).toBe(title)
    expect_in('hp-pumpfeed', '泵类')
    expect_in('hp-centrifugal', '泵类')
    expect_in('pi-pump-metering', '泵类')
    expect_in('hp-compturbo', '压缩机与风机')
    expect_in('pi-fan', '压缩机与风机')
    expect_in('hp-valveax', '阀门')
    expect_in('pi-valve-three-way', '阀门')
    expect_in('hp-exchanger1', '换热器')
    expect_in('pi-heat-exchanger-plate', '换热器')
    expect_in('hp-tank3', '储罐与塔器')
    expect_in('pi-column', '储罐与塔器')
    expect_in('hp-crusher2', '分离与干燥')
    expect_in('hp-drier1', '分离与干燥')
    expect_in('pi-strainer-y', '分离与干燥')
    expect_in('hp-agitator-paddle', '搅拌与输送')
    expect_in('hp-feeder3', '搅拌与输送')
    expect_in('hp-fitting1', '管件与管线')
    expect_in('hp-pipi7', '管件与管线')
    expect_in('pi-line-process', '管件与管线')
    expect_in('pi-tag-pt', '仪表与变送器')
    expect_in('pi-instrument-field', '仪表与变送器')
    expect_in('hp-motor', '动力与辅件')
    expect_in('pi-reducer', '动力与辅件')
  })

  it('两个来源的同类设备合并到同一组（用户按设备找，不按来源找）', () => {
    expect(groupOf('hp-pumpcentri1')).toBe(groupOf('pi-pump-centrifugal'))
    expect(groupOf('hp-valvecx')).toBe(groupOf('pi-valve-globe'))
    expect(groupOf('hp-exchheat')).toBe(groupOf('pi-heat-exchanger'))
  })

  it('每组非空，且没有超大的平铺组（单组 ≤25 —— 原「工艺设备(扩容)」是 112）', () => {
    for (const g of SYMBOL_PACK_GROUP_DEFS) {
      expect(g.ids.length, `组「${g.title}」为空`).toBeGreaterThan(0)
      expect(g.ids.length, `组「${g.title}」过大`).toBeLessThanOrEqual(25)
    }
  })

  it('symbolPackGroupedItems：可直接注册到 leftAsideStore（条目与 id 与分组表一致）', () => {
    const grouped = symbolPackGroupedItems()
    expect(grouped).toHaveLength(SYMBOL_PACK_GROUP_DEFS.length)
    for (const g of grouped) {
      expect(g.items).toHaveLength(SYMBOL_PACK_GROUP_DEFS.find((d) => d.title === g.title)!.ids.length)
      for (const it of g.items) {
        expect(it.type).toBe('svg')
        expect(it.svg).toContain('<svg')
        expect(it.thumbnail).toMatch(/^data:image\/svg\+xml/)
        expect(it.props?.['--mt-hp-line']).toBeDefined() // 可改色 prop 仍在
      }
    }
  })
})

/** 包总数（与公开导出的 SYMBOL_PACK_TOTAL 同源，此处直接数避免循环依赖） */
function SYMBOL_PACK_TOTAL_SAFE(): number {
  return PROC_EQUIPMENT_PACK.length + PID_INSTRUMENT_PACK.length
}
