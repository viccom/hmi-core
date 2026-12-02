import { describe, it, expect } from 'vitest'
import { svgToSymbol, genDomPropstr, symbolGenSvg, svgToImgSrc } from '../src/components/mt-edit/utils'
import { procEquipmentItems, pidInstrumentItems } from '../src/packs/industry'
import { PROC_EQUIPMENT_PACK } from '../src/packs/industry/proc-equipment'
import { PID_INSTRUMENT_PACK } from '../src/packs/industry/pid-instrument'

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


/**
 * 可改色机制（批次 F 验收标准「色值可被覆盖」的真实落地）
 *
 * 更正：画布上 svg 图元经 symbolGenSvg → data URI → <img> 渲染，**宿主页的 CSS 变量
 * 到不了 img 文档内部**（A3 实证的是内联 <use>）。真正的通道是既有的 prop 机制：
 * 每个 prop 由 genDomPropstr 变成 <use> 上的属性，自定义属性再从 <use> 继承进 symbol。
 * 约定：以 `--` 开头的 prop = 自定义属性，汇总写入 <use style="--a:v;--b:v">。
 */
describe('F 可改色：--prop → <use style> → symbol 内 var()', () => {
  const desc = (val: string) => ({ title: 'x', type: 'color', val }) as never

  it('genDomPropstr：-- 开头的 prop 汇总为 style 属性', () => {
    expect(genDomPropstr({ '--mt-hp-line': desc('#ff0000') } as never)).toBe(' style="--mt-hp-line:#ff0000"')
    expect(genDomPropstr({ '--mt-hp-line': desc('#ff0000'), '--mt-hp-static': desc('#00ff00') } as never))
      .toBe(' style="--mt-hp-line:#ff0000;--mt-hp-static:#00ff00"')
  })

  it('genDomPropstr：普通 prop 行为不变（存量图元零影响）', () => {
    expect(genDomPropstr({} as never)).toBe('')
    expect(genDomPropstr({ stroke: desc('red'), fill: desc('blue') } as never)).toBe(' stroke="red" fill="blue"')
    // 混排：普通属性照旧 + style 汇总
    expect(genDomPropstr({ h: desc('50'), '--mt-hp-line': desc('#123456') } as never))
      .toBe(' h="50" style="--mt-hp-line:#123456"')
  })

  it('两个图元包都带线色/填充色 prop（用户可改色、可绑定）', () => {
    for (const items of [procEquipmentItems(), pidInstrumentItems()]) {
      expect(items.length).toBeGreaterThan(0)
      for (const it of items) {
        const props = it.props as Record<string, { type: string; val: string }>
        expect(props['--mt-hp-line'], it.id).toMatchObject({ type: 'color', val: '#8A939D' })
        expect(props['--mt-hp-static'], it.id).toMatchObject({ type: 'color', val: '#5B6570' })
      }
    }
  })

  it('全链路：prop 覆盖值出现在最终 data URI 的 <use style> 上，且 symbol 内引用同一变量', () => {
    const item = pidInstrumentItems().find((i) => i.id === 'pi-motor')!
    const props = { ...(item.props as Record<string, { val: string }>) }
    props['--mt-hp-line'] = { ...props['--mt-hp-line'], val: '#ff0000' }
    const { symbol_str, width, height } = svgToSymbol((item as unknown as { svg: string }).svg, item.id)
    const svg = symbolGenSvg(item.id, symbol_str, width, height, genDomPropstr(props as never))
    expect(svg).toContain('<use')
    expect(svg).toMatch(/<use[\s\S]*style="--mt-hp-line:#ff0000;--mt-hp-static:#5B6570"/)
    expect(symbol_str).toContain('stroke="var(--mt-hp-line,')
    // data URI 可解码还原（<img> 实际加载的内容）
    expect(decodeURIComponent(svgToImgSrc(svg).replace('data:image/svg+xml;utf8,', ''))).toContain('--mt-hp-line:#ff0000')
  })
})
