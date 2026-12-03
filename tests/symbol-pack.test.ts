import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  parseShapes,
  computeBbox,
  toSymbolStr,
  tokenizePath,
  pathBBox,
  CN_NAMES,
  COLOR_RULES,
} from '../scripts/fuxa-lib.mjs'
import { PROC_EQUIPMENT_PACK, procEquipmentItems } from '../src/packs/industry/proc-equipment'

/** 批次 F1/F2（TDD）：FUXA 工艺图元提取库
 *  来源 le5le 前身项目 FUXA（MIT, frangoteam）；图元为纯 path 几何（无 stroke，
 *  仅 4 处 fill:'#000000' 实心元素）。F2 规则：描边 = var(--mt-hp-line)，
 *  实心 = var(--mt-hp-static)，零硬编码品牌色。 */

/** fixture 已入库（tests/fixtures/proc-shapes.js）：缺失说明仓库损坏，直接失败而不是静默跳过
 *  （审查 M8：旧版 4 处 `catch → console.warn → return` 让 fixture 丢失也显示"通过"） */
function readFixture(name: string): string {
  // 注意：jsdom 环境下 import.meta.url 是 http://localhost/...，不能用它解析文件路径
  const file = resolve(process.cwd(), 'tests/fixtures', name)
  if (!existsSync(file)) throw new Error(`fixture 缺失：tests/fixtures/${name}（不应被删除或忽略）`)
  return readFileSync(file, 'utf8')
}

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
    const shapes = parseShapes(readFixture('proc-shapes.js'))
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

  it('fill:#000000 实心元素 → var(--mt-hp-static)（静态设备填充灰，深底可见）', () => {
    const shapes = parseShapes(SAMPLE)
    const svg = toSymbolStr(shapes[1], { id: 'hp-motor' })
    expect(svg).toContain('var(--mt-hp-static')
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
  it('COLOR_RULES：黑填充映射 static 灰，其余 fill 清除', () => {
    expect(COLOR_RULES.resolve('#000000')).toContain('--mt-hp-static')
    expect(COLOR_RULES.resolve('#ff0000')).toBeNull() // 非黑硬色 → 清除（继承描边策略）
  })

  it('CN_NAMES 覆盖真实源的全部 112 图元（产物完整性前置）', () => {
    const names = parseShapes(readFixture('proc-shapes.js')).map((s) => s.name)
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

/** 缺陷 C 回归（2026-11-30 渲染预览实证）：保守超集 bbox 把所有数字同时计入双轴
 *  → 每个图元被强制算成方形（feeder3 几何 300×50 被算成 300×300，符号缩成一小条）；
 *  且笔宽固定 2 不随原生栅格缩放（webcam 24 栅格线条过粗）。
 *  修法：按 SVG path 语法解析（绝对/相对命令、隐式重复、H/V、贝塞尔控制点凸包、
 *  弧→完整椭圆包围盒上界），分离 x/y 值域；笔宽 = min(w,h)/20。 */
describe('F1 computeBbox：按 path 语法求真实包围盒', () => {
  const bboxOf = (d: string) => computeBbox({ name: 'x', elements: [{ type: 'path', attr: { d } }] })
  const sizeOf = (d: string) => { const b = bboxOf(d); return { w: b.maxX - b.minX, h: b.maxY - b.minY, minX: b.minX, minY: b.minY, maxX: b.maxX, maxY: b.maxY } }

  it('两段弧画的整圆 → 0..40 × 0..40（不多留白）', () => {
    const s = sizeOf('M 40,20 A 20,20 0 0 1 20,40 A 20,20 0 0 1 0,20 A 20,20 0 0 1 20,0 A 20,20 0 0 1 40,20')
    expect(s.minX).toBeCloseTo(0, 1); expect(s.minY).toBeCloseTo(0, 1)
    expect(s.w).toBeCloseTo(40, 1); expect(s.h).toBeCloseTo(40, 1)
  })

  it('扁平几何不被算成方形：M 0 0 H 300 V 50 H 0 Z → 300×50', () => {
    const s = sizeOf('M 0 0 H 300 V 50 H 0 Z')
    expect(s.w).toBeCloseTo(300, 1); expect(s.h).toBeCloseTo(50, 1)
  })

  it('相对命令（小写 m/l/v/h）按游标累加', () => {
    const s = sizeOf('m 10 10 l 20 0 v 20 h -20 z')
    expect(s.minX).toBeCloseTo(10, 1); expect(s.minY).toBeCloseTo(10, 1)
    expect(s.w).toBeCloseTo(20, 1); expect(s.h).toBeCloseTo(20, 1)
  })

  it('隐式重复：M 后的裸数字对视为 L', () => {
    const s = sizeOf('M 0 0 10 10 20 0')
    expect(s.w).toBeCloseTo(20, 1); expect(s.h).toBeCloseTo(10, 1)
  })

  it('贝塞尔：控制点计入（凸包上界，绝不裁剪）', () => {
    const s = sizeOf('M 0 0 C 0 100 100 100 100 0')
    expect(s.maxY).toBeGreaterThanOrEqual(75) // 真实极值 75，控制点上界 100
    expect(s.minY).toBeLessThanOrEqual(0)
    expect(s.maxX).toBeGreaterThanOrEqual(100)
  })

  it('大半径短弧：椭圆包围盒可越过端点（不得裁剪负向延伸）', () => {
    const b = bboxOf('M 0 0 A 30 30 0 0 1 10 10')
    expect(b.minX).toBeLessThan(0)
    expect(b.minY).toBeLessThan(0)
  })

  it('Z 闭合回子路径起点，不引入额外范围', () => {
    const s = sizeOf('M 5 5 L 35 5 L 35 25 Z L 20 25')
    expect(s.w).toBeCloseTo(30, 1); expect(s.h).toBeCloseTo(20, 1)
  })

  it('真实 feeder3：几何 300×50（此前被算成 300×300）', () => {
    const f3 = parseShapes(readFixture('proc-shapes.js')).find((s) => s.name === 'feeder3')
    expect(f3, 'fixture 中应有 feeder3 图元').toBeDefined()
    const b = computeBbox(f3!)
    expect(b.maxX - b.minX).toBeGreaterThan(290)
    expect(b.maxY - b.minY).toBeLessThan(60)
  })

  it('全 112 图元：bbox 非空且宽高比分布真实（不再全是 1）', () => {
    const shapes = parseShapes(readFixture('proc-shapes.js'))
    let nonSquare = 0
    for (const s of shapes) {
      const b = computeBbox(s)
      const w = b.maxX - b.minX, h = b.maxY - b.minY
      expect(w).toBeGreaterThan(0); expect(h).toBeGreaterThan(0)
      expect(Number.isFinite(w) && Number.isFinite(h)).toBe(true)
      if (Math.max(w, h) / Math.min(w, h) > 1.6) nonSquare++
    }
    expect(nonSquare).toBeGreaterThan(0) // 数据里确实存在非方形图元
  })
})

describe('F2 笔宽随原生栅格缩放（视觉重量一致）', () => {
  const swOf = (d: string) => {
    const svg = toSymbolStr({ name: 'x', elements: [{ type: 'path', attr: { d } }] }, { id: 't' })
    return parseFloat(svg.match(/stroke-width="([\d.]+)"/)![1])
  }
  it('40 栅格 → 2（与原行为一致，多数图元不变）', () => {
    expect(swOf('M 0 0 A 20,20 0 0 1 40,0 A 20,20 0 0 1 0,0')).toBeCloseTo(2, 1)
  })
  it('24 栅格 → 1.2（webcam 类小栅格不再过粗）', () => {
    expect(swOf('M 0 0 L 24 0 L 24 24 L 0 24 Z')).toBeCloseTo(1.2, 1)
  })
  it('300×50 扁平图元 → 2.5（取短边）', () => {
    expect(swOf('M 0 0 H 300 V 50 H 0 Z')).toBeCloseTo(2.5, 1)
  })
})

/**
 * 审查 M10（review-2026-12-01）：转写脚本对不规范输入会**静默**产出坏结果。
 * 生成器是"一次性的、跑完就没人再看"的代码，所以宁可抛错也不要产出坏图元。
 */
describe('M10 toSymbolStr：XML 属性转义与键白名单', () => {
  it('属性值含 & < > " 时按 XML 转义（此前原样拼接，产出非法 XML）', () => {
    const svg = toSymbolStr({ name: 'x', elements: [{ type: 'path', attr: { d: 'M0 0', transform: 'a&b<c>d"e' } }] }, { id: 't' })
    expect(svg).toContain('transform="a&amp;b&lt;c&gt;d&quot;e"')
    expect(svg).not.toContain('<c>')          // 裸 < 未转义
    expect(svg).not.toContain('d"e')          // 裸 " 未转义（会提前闭合属性）
    expect(svg).not.toMatch(/&(?!(amp|lt|gt|quot|apos);)/) // & 只能以实体出现
  })

  it('id 也做转义（图元名来自外部源，含引号会破坏标签）', () => {
    const svg = toSymbolStr({ name: 'x', elements: [{ type: 'path', attr: { d: 'M0 0' } }] }, { id: 'a"b' })
    expect(svg).toContain('<symbol id="a&quot;b"')
  })

  it('未知属性键直接抛错（防止把源里的任意键写进 SVG）', () => {
    expect(() => toSymbolStr({ name: 'x', elements: [{ type: 'path', attr: { d: 'M0 0', onload: 'alert(1)' } }] }, { id: 't' }))
      .toThrow(/onload/)
  })

  it('未知元素类型抛错（此前会拼出 <foo .../>）', () => {
    expect(() => toSymbolStr({ name: 'x', elements: [{ type: 'script', attr: { d: 'x' } }] }, { id: 't' }))
      .toThrow(/script/)
  })
})

describe('M10 tokenizePath：紧凑弧与非法输入', () => {
  it('紧凑弧参数（flag 不带分隔符：A5 5 0 015 5）不被丢弃', () => {
    const cmds = tokenizePath('M0 0 A5 5 0 015 5')
    expect(cmds).toHaveLength(2)
    expect(cmds[1]).toMatchObject({ cmd: 'A', args: [5, 5, 0, 0, 1, 5, 5] })
  })

  it('紧凑弧的包围盒与带分隔符写法一致', () => {
    const a = pathBBox('M0 0 A5 5 0 0 1 10 0')
    const b = pathBBox('M0 0 A5 5 0 0110 0')
    expect(b).toEqual(a)
  })

  it('未知命令字母抛错（此前静默跳过整段）', () => {
    expect(() => tokenizePath('M0 0 X10 10')).toThrow(/X/)
  })

  it('参数不足/非有限数抛错（此前静默截断）', () => {
    expect(() => tokenizePath('M0 0 L10')).toThrow()
    expect(() => tokenizePath('M0 0 L1e999 0')).toThrow()
  })
})

describe('M10 computeBbox / parseShapes：不静默兜底', () => {
  it('未知元素类型抛错（此前被静默忽略，bbox 可能只剩一个元素）', () => {
    expect(() => computeBbox({ name: 'x', elements: [{ type: 'polygon', attr: { points: '0,0 1,1' } }] })).toThrow(/polygon/)
  })

  it('负半径按绝对值参与（此前 cx-rx 会算到错误一侧）', () => {
    const b = computeBbox({ name: 'x', elements: [{ type: 'ellipse', attr: { cx: '10', cy: '10', rx: '-5', ry: '-3' } }] })
    expect(b).toEqual({ minX: 5, minY: 7, maxX: 15, maxY: 13 })
  })

  it('content 里有元素声明却解析不出 attr 时抛错（此前少解析若干图元也照常返回）', () => {
    expect(() => parseShapes(`var shapes = [ { name: 'a', ico: 'x.svg', content: [ { type: 'path', attr: { d: 'M0 0' } }, { type: 'path' } ] } ];`))
      .toThrow(/content|attr/)
  })

  it('非条目形态的其它对象不计入（不误报）', () => {
    expect(() => parseShapes(`var shapes = [ { name: 'a', ico: 'x.svg', content: [ { type: 'path', attr: { d: 'M0 0' } } ] } ]; var other = { name: 'b', content: 123 }`)).not.toThrow()
  })
})

