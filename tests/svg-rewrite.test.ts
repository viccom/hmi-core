import { PID_INSTRUMENT_PACK } from '../src/packs/industry/pid-instrument'
import { describe, it, expect } from 'vitest'
import { rewriteSvg, extractViewBox, sanitizeSvgBody, toPackSvg } from '../scripts/svg-rewrite.mjs'

/** 批次 F3（TDD）：Consigne P&ID 符号转写
 *  来源 Consigne-Studio/pid-symbols（MIT, Copyright (c) 2026 Antoine Despres）。
 *  转写规则：
 *   1. 剥离 C2PA metadata / class / role 等非渲染属性（F3 数据卫生）
 *   2. stroke="currentColor" → var(--mt-hp-line)——因 hmi-core svgToSymbol 会剥
 *      currentColor（utils/index.ts:148-150），必须转写为主题变量
 *   3. 保留 viewBox（供 symbol 提取尺寸）
 */

const SAMPLE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" class="pid pid-instrument-field" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" xmlns:c2pa="http://c2pa.org/manifest"><metadata><c2pa:manifest>AAAWgmp1bWIA</c2pa:manifest></metadata><circle cx="24" cy="24" r="18"/><line x1="24" y1="6" x2="24" y2="42"/></svg>`

describe('F3 rewriteSvg：Consigne SVG 转写', () => {
  it('currentColor → var(--mt-hp-line)（静态线色：浅灰工业底与深色演示底均可见；ink 为文字色深底不可见）', () => {
    const out = rewriteSvg(SAMPLE)
    expect(out).toContain('var(--mt-hp-line')
    expect(out).not.toContain('currentColor')
  })

  it('剥离 metadata / c2pa / class / role', () => {
    const out = rewriteSvg(SAMPLE)
    expect(out).not.toContain('<metadata')
    expect(out).not.toContain('c2pa')
    expect(out).not.toContain('class=')
    expect(out).not.toContain('role=')
  })

  it('保留 viewBox 与图形元素', () => {
    const out = rewriteSvg(SAMPLE)
    expect(out).toContain('viewBox="0 0 48 48"')
    expect(out).toContain('<circle cx="24" cy="24" r="18"/>')
    expect(out).toContain('<line')
  })

  it('非 currentColor 的既有 stroke 颜色照常转写为变量（COLOR 一致性）', () => {
    const s = SAMPLE.replace('stroke="currentColor"', 'stroke="#333333"')
    const out = rewriteSvg(s)
    expect(out).toContain('var(--mt-hp-line')
    expect(out).not.toContain('#333333')
  })

  it('extractViewBox：无 viewBox 时按 width/height 推', () => {
    const s = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><rect x="0" y="0" width="10" height="10"/></svg>`
    expect(extractViewBox(s)).toBe('0 0 48 48')
  })

  it('Consigne --pid-bg 变量 → var(--mt-hp-static)（静态设备填充灰；band 在浅灰底消失、深底刺眼）', () => {
    const s = SAMPLE.replace('<circle cx=\"24\" cy=\"24\" r=\"18\"/>',
      '<circle style=\"fill: var(--pid-bg, #fff)\" cx=\"24\" cy=\"24\" r=\"6\"/>')
    const out = rewriteSvg(s)
    expect(out).toContain('var(--mt-hp-static')
    expect(out).not.toContain('--pid-bg')
  })

  it('剥离外语 <title>（法语 tooltip 与中文界面冲突）', () => {
    const s = SAMPLE.replace('<circle', '<title>Vanne</title><circle')
    const out = rewriteSvg(s)
    expect(out).not.toContain('<title>')
  })

  it('sanitizeSvgBody：去除注释与空行', () => {
    const s = `<svg viewBox="0 0 10 10"><!-- comment --><rect x="0" y="0" width="10" height="10"/>

</svg>`
    const body = sanitizeSvgBody(s)
    expect(body).not.toContain('<!--')
    expect(body.trim()).toContain('<rect')
  })
})

/** F3 产物守恒：pid-instrument.ts */
describe('F3 产物守恒：pid-instrument.ts', () => {
  const pack = PID_INSTRUMENT_PACK
  it('30 个条目，id 唯一且 pi- 前缀', () => {
    expect(pack).toHaveLength(30)
    const ids = pack.map((e) => e.id)
    expect(new Set(ids).size).toBe(30)
    for (const id of ids) expect(id).toMatch(/^pi-[a-z0-9-]+$/)
  })
  it('thumbnail 为 svg data URI（30/30 自包含）', () => {
    for (const e of pack) expect(e.thumbnail).toMatch(/^data:image\/svg\+xml/)
  })

  it('零裸 hex / 无 metadata / 无 currentColor / 无外语 title', () => {
    for (const e of pack) {
      expect(e.svg).not.toMatch(/(fill|stroke)="#/)
      expect(e.svg).not.toContain('<metadata')
      expect(e.svg).not.toContain('currentColor')
      expect(e.svg).not.toContain('<title>')
    }
  })

  it('缺陷1回归：30/30 的绘制属性在 <g> 上（根属性下沉——缩略图与 symbol 两条链路都存活）', () => {
    for (const e of pack) {
      expect(e.svg).toMatch(/<g [^>]*fill="none"/)
      expect(e.svg).toMatch(/<g [^>]*stroke="var\(--mt-hp-line/)
      expect(e.svg).toMatch(/<g [^>]*stroke-width="2"/)
      // g 之外不得有裸露的图形元素（否则回到黑块）
      const gEnd = e.svg.lastIndexOf('</g>')
      const afterG = e.svg.slice(gEnd + 4)
      expect(afterG.replace(/<\/svg>/, '').trim()).toBe('')
    }
  })

  it('缺陷2回归：含 rect 的符号保留 width/height（heat-exchanger-plate 非空）', () => {
    const hx = pack.find((e) => e.id === 'pi-heat-exchanger-plate')!
    expect(hx.svg).toMatch(/<rect[^>]*width="28" height="36"/)
  })
})


/** 缺陷回归（2026-11-30 LAN 自测截图发现）：P&ID 符号渲染为实心黑块。
 *  根因：Consigne 的描边/填充在根 <svg> 上；生成器只取内层 body 重包裸 <svg>，
 *  且 hmi-core svgToSymbol 也用 innerHTML 建 symbol（根属性再丢一次）。
 *  修法：根展示属性搬到内层 <g>——缩略图(data URI)与画布(symbol)两条链路都存活。 */
describe('F3 toPackSvg：根展示属性下沉到 <g>（黑块缺陷回归）', () => {
  const RAW = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" class="pid" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img"><path d="M2 24 H8"/><circle cx="24" cy="24" r="6"/></svg>`

  it('内层 body 被 <g> 包裹，g 携带 fill=none / stroke 变量 / stroke-width', () => {
    const out = toPackSvg(RAW)
    expect(out).toMatch(/<g [^>]*fill="none"/)
    expect(out).toMatch(/<g [^>]*stroke="var\(--mt-hp-line/)
    expect(out).toMatch(/<g [^>]*stroke-width="2"/)
    expect(out).toMatch(/<g [^>]*stroke-linecap="round"/)
  })

  it('子元素原样在 g 内（不被改动）', () => {
    const out = toPackSvg(RAW)
    expect(out).toContain('<path d="M2 24 H8"/>')
    expect(out).toContain('<circle cx="24" cy="24" r="6"/>')
    const g = out.match(/<g [^>]*>([\s\S]*?)<\/g>/)?.[1] ?? ''
    expect(g).toContain('<path')
    expect(g).toContain('<circle')
  })

  it('根上无展示属性时不产生 <g>（FUXA 路径：属性已在每个元素上）', () => {
    const raw = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M0 0 L10 10" stroke="#888"/></svg>`
    const out = toPackSvg(raw)
    expect(out).not.toContain('<g ')
    expect(out).toContain('<path')
  })

  it('根 width/height/class/role 不进入产物', () => {
    const out = toPackSvg(RAW)
    expect(out).not.toContain('class=')
    expect(out).not.toContain('role=')
    // 仅保留 pack 统一的 100x100 展示框
    expect(out).toContain('width="100" height="100"')
  })
})

/** 缺陷 2 回归：全局正则误剥内层元素尺寸（heat-exchanger-plate 渲染为空） */
describe('F3 内层元素尺寸不被误剥（空符号缺陷回归）', () => {
  const RAW = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" class="pid" fill="none" stroke="currentColor" stroke-width="2"><rect class="pid-fill" x="10" y="6" width="28" height="36" rx="1"/></svg>`

  it('toPackSvg：内层 rect 的 width/height 保留', () => {
    const out = toPackSvg(RAW)
    expect(out).toContain('<rect class="pid-fill" x="10" y="6" width="28" height="36" rx="1"/>')
  })

  it('rewriteSvg：仅剥根 svg 的 width/height，内层保留', () => {
    const out = rewriteSvg(RAW)
    expect(out).toContain('width="28" height="36"')
    expect(out).not.toMatch(/<svg[^>]*\swidth="48"/)
  })

  it('toPackSvg：viewBox 外扩 1 单位（半笔宽，防边缘描边裁切）', () => {
    expect(toPackSvg(RAW)).toContain('viewBox="-1 -1 50 50"')
  })

  it('内层语义 class 保留（pid-fill/pid-dash 等为源符号的状态钩子，默认态无样式依赖）', () => {
    const out = toPackSvg(RAW)
    expect(out).toContain('class="pid-fill"')
    expect(out).not.toMatch(/<svg[^>]*class=/)
  })

  it('text 元素的字体属性保留，fill=currentColor → 主题变量', () => {
    const raw = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2"><text class="pid-text" fill="currentColor" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="28.5" text-anchor="middle">FT</text></svg>`
    const out = toPackSvg(raw)
    expect(out).toContain('font-size="12"')
    expect(out).toContain('text-anchor="middle"')
    expect(out).toContain('>FT</text>')
    expect(out).toMatch(/<text[^>]*fill="var\(--mt-hp-line/)
    expect(out).toMatch(/<text[^>]*stroke="none"/)
  })
})

describe('M10 svg-rewrite：根标签解析与颜色形式', () => {
  it('根标签属性值里含 > 时不破坏输出（此前正则遇 > 就截断）', () => {
    const s = `<svg xmlns="http://www.w3.org/2000/svg" data-x="a>b" viewBox="0 0 10 10"><path d="M0 0"/></svg>`
    const out = rewriteSvg(s)
    expect(out).toContain('<path d="M0 0"/>')
    expect(out).toContain('viewBox="0 0 10 10"')
  })

  it('单引号属性同样下沉与转写（此前只认双引号）', () => {
    const s = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10' fill='none' stroke='currentColor' stroke-width='2'><path d='M0 0'/></svg>`
    const out = toPackSvg(s)
    expect(out).toMatch(/<g [^>]*fill="none"/)
    expect(out).toMatch(/<g [^>]*stroke="var\(--mt-hp-line/)
  })

  it('未识别的颜色形式（rgb()/颜色关键字）抛错而不是原样保留（此前静默留硬色）', () => {
    expect(() => toPackSvg(`<svg viewBox="0 0 10 10" fill="none" stroke="red"><path d="M0 0"/></svg>`)).toThrow(/red/)
    expect(() => toPackSvg(`<svg viewBox="0 0 10 10" stroke="rgb(1,2,3)"><path d="M0 0"/></svg>`)).toThrow(/rgb/)
  })

  it('width/height 带单位（48px）时也能正确推导 viewBox', () => {
    expect(extractViewBox(`<svg width="48px" height="36px"><path d="M0 0"/></svg>`)).toBe('0 0 48 36')
  })

  it('<desc> 一并剥离（此前只剥 metadata/title）', () => {
    const out = rewriteSvg(`<svg viewBox="0 0 10 10"><desc>说明</desc><path d="M0 0"/></svg>`)
    expect(out).not.toContain('<desc')
    expect(out).toContain('<path d="M0 0"/>')
  })

  it('根标签缺失 viewBox 且无尺寸时抛错（此前静默给 0 0 40 40）', () => {
    expect(() => extractViewBox(`<svg><path d="M0 0"/></svg>`)).toThrow(/viewBox/)
  })

  it('viewBox 取值来自根标签（内层元素的 viewBox 不会串台）', () => {
    const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><svg viewBox="0 0 9 9"/></svg>`
    expect(extractViewBox(s)).toBe('0 0 48 48')
  })
})
