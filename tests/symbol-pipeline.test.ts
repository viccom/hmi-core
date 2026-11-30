import { describe, it, expect } from 'vitest'
import { svgToSymbol } from '../src/components/mt-edit/utils'
import { PROC_EQUIPMENT_PACK } from '../src/symbol-packs/proc-equipment'
import { PID_INSTRUMENT_PACK } from '../src/symbol-packs/pid-instrument'

/**
 * 批次 F 注册管线守恒闸门（2026-11-30 LAN 自测发现黑块缺陷后补）
 *
 * 缺口复盘：此前的守恒测试只检查「生成的 svg 字符串」，没有覆盖 hmi-core 自己的
 * 注册管线——`leftAsideStore.registerConfig` 会调 `svgToSymbol`，它用 **innerHTML**
 * 建 `<symbol>`，根 <svg> 的属性全部丢弃。P&ID 符号的描边/填充恰在根上 → 画布黑块，
 * 而字符串级测试全绿。本文件用**真实 svgToSymbol** 跑全部 142 个图元。
 */
describe('F 注册管线守恒：真实 svgToSymbol 之后', () => {
  it('P&ID 30/30：symbol 内 <g> 携带 fill=none 与描边变量（黑块根因闸门）', () => {
    for (const e of PID_INSTRUMENT_PACK) {
      const { symbol_str } = svgToSymbol(e.svg, e.id)
      expect(symbol_str, e.id).toMatch(new RegExp(`<symbol[^>]*id="${e.id}"`))
      expect(symbol_str, e.id).toMatch(/<g [^>]*fill="none"/)
      expect(symbol_str, e.id).toMatch(/<g [^>]*stroke="var\(--mt-hp-line/)
      expect(symbol_str, e.id).toMatch(/<g [^>]*stroke-width="2"/)
      // symbol 内不得残留根级属性依赖以外的裸图形元素（在 <g> 之外）
      const afterG = symbol_str.slice(symbol_str.lastIndexOf('</g>') + 4)
      expect(afterG.replace(/<\/symbol>/, '').trim(), e.id).toBe('')
    }
  })

  it('FUXA 112/112：每个图形元素自带描边变量，fill 为 none 或静态灰', () => {
    for (const e of PROC_EQUIPMENT_PACK) {
      const { symbol_str } = svgToSymbol(e.svg, e.id)
      const shapes = symbol_str.match(/<(path|ellipse)[^>]*>/g) ?? []
      expect(shapes.length, e.id).toBeGreaterThan(0)
      for (const s of shapes) {
        expect(s, e.id).toContain('stroke="var(--mt-hp-line')
        expect(s, e.id).toMatch(/fill="(none|var\(--mt-hp-static)/)
      }
    }
  })

  it('尺寸取自 viewBox 且宽高比保真（feeder3 几何 300×50 → 约 6:1）', () => {
    const f3 = PROC_EQUIPMENT_PACK.find((e) => e.id === 'hp-feeder3')!
    const { width, height } = svgToSymbol(f3.svg, f3.id)
    expect(Number(width) / Number(height)).toBeGreaterThan(5)
    const square = PROC_EQUIPMENT_PACK.find((e) => e.id === 'hp-centrifugal')!
    const sq = svgToSymbol(square.svg, square.id)
    expect(Number(sq.width) / Number(sq.height)).toBeCloseTo(1, 1)
  })

  it('内层元素尺寸存活（heat-exchanger-plate 的 rect 不为空）', () => {
    const hx = PID_INSTRUMENT_PACK.find((e) => e.id === 'pi-heat-exchanger-plate')!
    expect(svgToSymbol(hx.svg, hx.id).symbol_str).toMatch(/<rect[^>]*width="28" height="36"/)
  })

  it('全部 142 个：id 落在 symbol 上、宽高为正数', () => {
    for (const e of [...PROC_EQUIPMENT_PACK, ...PID_INSTRUMENT_PACK]) {
      const { symbol_str, width, height } = svgToSymbol(e.svg, e.id)
      expect(symbol_str).toContain(`id="${e.id}"`)
      expect(Number(width), e.id).toBeGreaterThan(0)
      expect(Number(height), e.id).toBeGreaterThan(0)
    }
  })
})
