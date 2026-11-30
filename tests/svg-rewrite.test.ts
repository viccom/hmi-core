import { PID_INSTRUMENT_PACK } from '../src/symbol-packs/pid-instrument'
import { describe, it, expect } from 'vitest'
import { rewriteSvg, extractViewBox, sanitizeSvgBody } from '../scripts/svg-rewrite.mjs'

/** 批次 F3（TDD）：Consigne P&ID 符号转写
 *  来源 Consigne-Studio/pid-symbols（MIT, Copyright (c) 2026 Antoine Despres）。
 *  转写规则：
 *   1. 剥离 C2PA metadata / class / role 等非渲染属性（F3 数据卫生）
 *   2. stroke="currentColor" → var(--mt-hp-ink)——因 hmi-core svgToSymbol 会剥
 *      currentColor（utils/index.ts:148-150），必须转写为主题变量
 *   3. 保留 viewBox（供 symbol 提取尺寸）
 */

const SAMPLE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" class="pid pid-instrument-field" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" xmlns:c2pa="http://c2pa.org/manifest"><metadata><c2pa:manifest>AAAWgmp1bWIA</c2pa:manifest></metadata><circle cx="24" cy="24" r="18"/><line x1="24" y1="6" x2="24" y2="42"/></svg>`

describe('F3 rewriteSvg：Consigne SVG 转写', () => {
  it('currentColor → var(--mt-hp-ink)（svgToSymbol 会剥 currentColor 的实证对策）', () => {
    const out = rewriteSvg(SAMPLE)
    expect(out).toContain('var(--mt-hp-ink')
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
    expect(out).toContain('var(--mt-hp-ink')
    expect(out).not.toContain('#333333')
  })

  it('extractViewBox：无 viewBox 时按 width/height 推', () => {
    const s = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><rect x="0" y="0" width="10" height="10"/></svg>`
    expect(extractViewBox(s)).toBe('0 0 48 48')
  })

  it('Consigne --pid-bg 变量 → var(--mt-hp-band)（深色主题防白块）', () => {
    const s = SAMPLE.replace('<circle cx=\"24\" cy=\"24\" r=\"18\"/>',
      '<circle style=\"fill: var(--pid-bg, #fff)\" cx=\"24\" cy=\"24\" r=\"6\"/>')
    const out = rewriteSvg(s)
    expect(out).toContain('var(--mt-hp-band')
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
})
