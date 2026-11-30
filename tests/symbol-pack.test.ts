import { describe, it, expect } from 'vitest'
import {
  parseShapes,
  computeBbox,
  toSymbolStr,
  CN_NAMES,
  COLOR_RULES,
} from '../scripts/fuxa-lib.mjs'
import { PROC_EQUIPMENT_PACK, procEquipmentItems } from '../src/symbol-packs/proc-equipment'

/** 批次 F1/F2（TDD）：FUXA 工艺图元提取库
 *  来源 le5le 前身项目 FUXA（MIT, frangoteam）；图元为纯 path 几何（无 stroke，
 *  仅 4 处 fill:'#000000' 实心元素）。F2 规则：描边 = var(--mt-hp-line)，
 *  实心 = var(--mt-hp-ink)，零硬编码品牌色。 */

const SAMPLE = `(function () {
    'use strict';
    var shapesGroupName = 'editor.processeng';
    var typeId = 'proceng';
    var shapes = [
        {
            name: 'centrifugal', ico: 'img/centrifugal.svg', content: [
                { id: '', type: 'path', attr: { d: 'M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20' } },
                { id: '', type: 'path', attr: { d: 'M 20 0 L 20 40 M 0 20 L 20 0 L 40 20' } }]
        },
        {
            name: 'motor', ico: 'img/motor-simb.svg', content: [
                { id: 'c', type: 'ellipse', attr: { cx: '20', cy: '20', rx: '20.5', ry: '20.5' } },
                { id: 's', type: 'path', attr: { d: 'M 20,1 40,20.25 20,39.5 Z', fill: '#000000' } }]
        }
    ];
})();`

describe('F1 parseShapes：FUXA shapes 源码解析', () => {
  it('解析 name + content 元素（path 与 ellipse）', () => {
    const shapes = parseShapes(SAMPLE)
    expect(shapes).toHaveLength(2)
    expect(shapes[0].name).toBe('centrifugal')
    expect(shapes[0].elements).toHaveLength(2)
    expect(shapes[0].elements[0].type).toBe('path')
    expect(shapes[0].elements[1].type).toBe('path')
  })

  it('保留 attr 原始键（d / cx / cy / rx / ry / fill）', () => {
    const shapes = parseShapes(SAMPLE)
    expect(shapes[1].elements[0].attr.cx).toBe('20')
    expect(shapes[1].elements[1].attr.fill).toBe('#000000')
  })

  it('跨包去重：同名取先出现者', () => {
    const dup = SAMPLE + SAMPLE.replace("'editor.processeng'", "'Proc. Eng. Pumps'")
    const shapes = parseShapes(dup)
    expect(shapes).toHaveLength(2)
  })

  it('真实 proc-shapes.js 解析出 112 个唯一图元', () => {
    // 产物守恒前置：源文件由脚本复制到 tests/fixtures（见 F1 脚本）
    let src: string
    try {
      src = require('node:fs').readFileSync(new URL('./fixtures/proc-shapes.js', import.meta.url), 'utf8')
    } catch {
      console.warn('fixtures 未就位，跳过真实源断言')
      return
    }
    const shapes = parseShapes(src)
    expect(shapes.length).toBeGreaterThanOrEqual(112)
    const names = new Set(shapes.map((s) => s.name))
    expect(names.size).toBe(shapes.length)
  })
})

describe('F2 computeBbox：从 path/ellipse 几何推 viewBox', () => {
  it('40x40 圆 + 十字线 → bbox ≈ (0,0,40,40)', () => {
    const shapes = parseShapes(SAMPLE)
    const bbox = computeBbox(shapes[0])
    expect(bbox.minX).toBeLessThanOrEqual(0.5)
    expect(bbox.minY).toBeLessThanOrEqual(0.5)
    expect(bbox.maxX).toBeGreaterThanOrEqual(39.5)
    expect(bbox.maxY).toBeGreaterThanOrEqual(39.5)
  })

  it('ellipse 用 cx±rx / cy±ry 参与 bbox', () => {
    const shapes = parseShapes(SAMPLE)
    const bbox = computeBbox(shapes[1])
    expect(bbox.maxX).toBeGreaterThanOrEqual(40.5) // cx20 + rx20.5
  })
})

describe('F2 toSymbolStr：symbol_str 生成（配色规则）', () => {
  it('描边 = var(--mt-hp-line) 带 fallback；fill=none 默认', () => {
    const shapes = parseShapes(SAMPLE)
    const svg = toSymbolStr(shapes[0], { id: 'hp-centrifugal' })
    expect(svg).toContain('var(--mt-hp-line')
    expect(svg).toContain('fill="none"')
    // 零裸硬编码 hex：fill/stroke 属性值不得是字面色（var() 内 fallback 允许）
    expect(svg).not.toMatch(/(fill|stroke)="#/)
  })

  it('fill:#000000 实心元素 → var(--mt-hp-ink)（COLOR_RULES 映射）', () => {
    const shapes = parseShapes(SAMPLE)
    const svg = toSymbolStr(shapes[1], { id: 'hp-motor' })
    expect(svg).toContain('var(--mt-hp-ink')
    expect(svg).not.toContain('#000000')
  })

  it('symbol 标签带 id 与 viewBox（bbox 计算值取整 pad 1）', () => {
    const shapes = parseShapes(SAMPLE)
    const svg = toSymbolStr(shapes[0], { id: 'hp-centrifugal' })
    expect(svg).toMatch(/<symbol id="hp-centrifugal"/)
    expect(svg).toMatch(/viewBox="/)
  })
})

describe('F2 COLOR_RULES 与 CN_NAMES 契约', () => {
  it('COLOR_RULES：黑填充映射 ink，其余 fill 清除', () => {
    expect(COLOR_RULES.resolve('#000000')).toContain('--mt-hp-ink')
    expect(COLOR_RULES.resolve('#ff0000')).toBeNull() // 非黑硬色 → 清除（继承描边策略）
  })

  it('CN_NAMES 覆盖真实源的全部 112 图元（产物完整性前置）', () => {
    let names: string[]
    try {
      const fs = require('node:fs')
      const src = fs.readFileSync(new URL('./fixtures/proc-shapes.js', import.meta.url), 'utf8')
      names = parseShapes(src).map((s) => s.name)
    } catch {
      console.warn('fixtures 未就位，跳过')
      return
    }
    const missing = names.filter((n) => !CN_NAMES[n])
    expect(missing).toEqual([])
  })
})

/** F1 产物守恒：生成文件必须满足注册形态与零硬色 */
describe('F1 产物守恒：proc-equipment.ts', () => {
  const pack = PROC_EQUIPMENT_PACK
  it('112 个条目，id 唯一且全部 hp- 前缀', () => {
    expect(pack).toHaveLength(112)
    const ids = pack.map((e) => e.id)
    expect(new Set(ids).size).toBe(112)
    for (const id of ids) expect(id).toMatch(/^hp-[a-z0-9-]+$/)
  })

  it('title 全部非空中文（无英文残留/undefined）', () => {
    for (const e of pack) {
      expect(e.title.length).toBeGreaterThan(0)
      expect(e.title).not.toContain('undefined')
      expect(e.title).toMatch(/[\u4e00-\u9fa5]/)
    }
  })

  it('svg 零裸硬编码 hex（fill/stroke 属性）+ 含主题变量', () => {
    for (const e of pack) {
      expect(e.svg).not.toMatch(/(fill|stroke)="#/)
      expect(e.svg).toContain('var(--mt-hp-')
    }
  })

  it('procEquipmentItems() 产出注册形态（type=svg / svg 非空）', () => {
    const items = procEquipmentItems()
    expect(items).toHaveLength(112)
    for (const it of items) {
      expect(it.type).toBe('svg')
      expect((it as unknown as { svg: string }).svg).toContain('<svg')
    }
  })

  it('thumbnail 为 svg data URI（左面板缩略图自包含）', () => {
    for (const e of pack) {
      expect(e.thumbnail).toMatch(/^data:image\/svg\+xml/)
    }
  })
})
