#!/usr/bin/env node
/**
 * FUXA 工艺图元提取脚本（批次 F1/F2）
 *
 * 用法：node scripts/import-fuxa-shapes.mjs <proc-shapes.js 路径>
 * 产物：src/packs/industry/proc-equipment.ts（112 图元，ILeftAsideConfigItemPublic 形态）
 *
 * 幂等：同输入恒产出同文件。来源许可与登记见 CHANGES.md「第三方图元资产」。
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseShapes, toSymbolStr, CN_NAMES, validateCnNames } from './fuxa-lib.mjs'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const srcPath = process.argv[2] ?? resolve(ROOT, 'tests/fixtures/proc-shapes.js')
const outPath = resolve(ROOT, 'src/packs/industry/proc-equipment.ts')

const shapes = parseShapes(readFileSync(srcPath, 'utf8'))
// 审查 M10：断言精确值而不是"至少 100"——上游增删图元时必须有人来看，而不是静默通过
if (shapes.length !== 112) {
  console.error(`解析到 ${shapes.length} 个图元，预期精确 112——源文件变动或解析退化`)
  process.exit(1)
}
const missing = validateCnNames(shapes.map((s) => s.name))
if (missing.length) {
  console.error('缺少中文名映射：', missing.join(', '))
  process.exit(1)
}

/** id：hp- 前缀（process equipment），与 ah-*（hmi-studio 自研）隔离 */
const idOf = (name) => `hp-${name.toLowerCase()}`

const entries = shapes.map((shape) => {
  const symbol = toSymbolStr(shape, { id: idOf(shape.name) })
  // 包一层完整 svg（display 尺寸 100x100；viewBox 已按几何 bbox 计算）
  const viewBox = symbol.match(/viewBox="([^"]+)"/)[1]
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="${viewBox}">\n` +
    symbol.split('\n').slice(1, -1).join('\n') +
    `\n</svg>`
  // 缩略图 = svg 的 data URI（自包含：data 文档内 CSS 变量不继承宿主 → 恒用 fallback 灰阶，
  // 与 hmi-studio kit.ts svgThumbnail 同法）
  const thumbnail = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg)
  return { name: shape.name, id: idOf(shape.name), cn: CN_NAMES[shape.name], svg, thumbnail }
})

// 字符串安全化：svg 内不含反引号/`${}`（源数据为几何 path，防御性断言）
for (const e of entries) {
  if (e.svg.includes('`') || e.svg.includes('${')) {
    console.error(`图元 ${e.name} 含模板串风险字符`)
    process.exit(1)
  }
}

const header = `/**
 * ⚠️ 自动生成——勿手改。来源：scripts/import-fuxa-shapes.mjs（批次 F1/F2）
 * 图元几何：frangoteam/FUXA（MIT License, Copyright (c) 2019-2025 frangoteam）
 * proc-shapes.js 的 path 定义；配色已按批次 F2 规则变量化
 * （描边 var(--mt-hp-line)、实心 var(--mt-hp-static)），零硬编码品牌色；
 * viewBox 按 SVG path 语法求真实包围盒（比例保真），笔宽随原生栅格缩放。
 * 共 ${entries.length} 个图元；许可登记见 CHANGES.md「第三方图元资产」。
 */
import type { ILeftAsideConfigItemPublic } from '../../components/mt-edit/store/types'

export interface SymbolPackEntry {
  /** hp- 前缀 id（与 ah-* 自研图元隔离） */
  id: string
  /** 中文名 */
  title: string
  /** 缩略图 data URI（data 文档内 CSS 变量不继承宿主 → 恒 fallback 灰阶） */
  thumbnail: string
  /** 完整 SVG（100x100 显示框 + 几何 viewBox） */
  svg: string
}

export const PROC_EQUIPMENT_PACK: SymbolPackEntry[] = [
`

const body = entries
  .map((e) => `  {\n    id: '${e.id}',\n    title: '${e.cn}',\n    thumbnail: '${e.thumbnail}',\n    svg: \`${e.svg}\`,\n  },`)
  .join('\n')

const footer = `
]

/** 组装为 leftAsideStore.registerConfig 形态。
 *  可改色：\`--\` 开头的 prop 经 genDomPropstr 写入 <use style>，再继承进 symbol——
 *  用户可在属性面板改色，也可绑定（bind_attr: props.--mt-hp-line.val）做报警变色。 */
export function procEquipmentItems(): ILeftAsideConfigItemPublic[] {
  return PROC_EQUIPMENT_PACK.map((e) => ({
    id: e.id,
    title: e.title,
    type: 'svg',
    thumbnail: e.thumbnail,
    svg: e.svg,
    props: {
      '--mt-hp-line': { title: '线色', type: 'color', val: '#8A939D' },
      '--mt-hp-static': { title: '填充色', type: 'color', val: '#5B6570' },
    },
  })) as ILeftAsideConfigItemPublic[]
}
`

mkdirSync(dirname(outPath), { recursive: true })
writeFileSync(outPath, header + body + footer)
console.log(`已生成 ${outPath}：${entries.length} 个图元`)
