#!/usr/bin/env node
/**
 * Consigne P&ID 符号转写脚本（批次 F3）
 *
 * 用法：node scripts/import-consigne-pid.mjs <svgs 目录>
 * 产物：src/symbol-packs/pid-instrument.ts（30 符号，ILeftAsideConfigItemPublic 形态）
 *
 * 来源：Consigne-Studio/pid-symbols（MIT License, Copyright (c) 2026 Antoine Despres）
 * 转写：scripts/svg-rewrite.mjs（剥 C2PA metadata / currentColor+hex → var(--mt-hp-ink)）
 * 幂等：同输入恒产出同文件。许可登记见 CHANGES.md「第三方图元资产」。
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { rewriteSvg, extractViewBox } from './svg-rewrite.mjs'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const svgDir = process.argv[2] ?? '/tmp/consigne-svgs'
const outPath = resolve(ROOT, 'src/symbol-packs/pid-instrument.ts')

/** 文件名 → 中文名 + 工艺子分组 */
const CN = {
  column: ['精馏塔', '塔器'],
  compressor: '压缩机',
  fan: '风机',
  filter: '过滤器',
  flange: '法兰',
  'heat-exchanger-plate': '板式换热器',
  'heat-exchanger': '换热器',
  'instrument-field': '现场仪表',
  'line-electric': '电气线路',
  'line-process': '工艺管线',
  motor: '电机',
  'pump-centrifugal': '离心泵',
  'pump-metering': '计量泵',
  reducer: '减速机',
  'strainer-y': 'Y 型过滤器',
  'tag-ft': '流量变送器(FT)',
  'tag-lt': '液位变送器(LT)',
  'tag-pt': '压力变送器(PT)',
  'tag-tt': '温度变送器(TT)',
  'tank-horizontal': '卧式贮罐',
  'tank-open': '敞口贮罐',
  'tank-vertical': '立式贮罐',
  'valve-ball': '球阀',
  'valve-butterfly': '蝶阀',
  'valve-check': '止回阀',
  'valve-control': '调节阀',
  'valve-gate': '闸阀',
  'valve-globe': '截止阀',
  'valve-relief': '安全阀',
  'valve-three-way': '三通阀',
}

const files = readdirSync(svgDir).filter((f) => f.endsWith('.svg'))
if (files.length < 30) {
  console.error(`仅 ${files.length} 个 svg，预期 30——目录不完整`)
  process.exit(1)
}

const entries = files.map((f) => {
  const key = f.replace(/\.svg$/, '')
  const cn = CN[key]
  if (!cn) {
    console.error(`缺少中文名映射：${key}`)
    process.exit(1)
  }
  const raw = readFileSync(resolve(svgDir, f), 'utf8')
  const viewBox = extractViewBox(raw)
  const rewritten = rewriteSvg(raw)
  // 取根元素内的 body（rewriteSvg 已剥 metadata/注释/空行）
  const inner = rewritten.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="${viewBox}">\n` +
    inner +
    `\n</svg>`
  if (svg.includes('`') || svg.includes('${')) {
    console.error(`符号 ${key} 含模板串风险字符`)
    process.exit(1)
  }
  const title = Array.isArray(cn) ? cn[0] : cn
  // 缩略图 data URI（同 F1：data 文档不继承宿主变量 → 恒 fallback 灰阶）
  const thumbnail = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg)
  return { key, id: `pi-${key}`, title, svg, thumbnail }
})

const header = `/**
 * ⚠️ 自动生成——勿手改。来源：scripts/import-consigne-pid.mjs（批次 F3）
 * 符号：Consigne-Studio/pid-symbols（MIT License, Copyright (c) 2026 Antoine Despres）
 * 转写：C2PA metadata 已剥离；currentColor/hex → var(--mt-hp-ink)（svgToSymbol
 * 会剥 currentColor，见 utils/index.ts:148-150 实证）。
 * 共 ${entries.length} 个符号；许可登记见 CHANGES.md「第三方图元资产」。
 */
import type { ILeftAsideConfigItemPublic } from '../components/mt-edit/store/types'

export interface SymbolPackEntry {
  id: string
  title: string
  thumbnail: string
  svg: string
}

export const PID_INSTRUMENT_PACK: SymbolPackEntry[] = [
`

const body = entries
  .map((e) => `  {\n    id: '${e.id}',\n    title: '${e.title}',\n    thumbnail: '${e.thumbnail}',\n    svg: \`${e.svg}\`,\n  },`)
  .join('\n')

const footer = `
]

/** 组装为 leftAsideStore.registerConfig 形态 */
export function pidInstrumentItems(): ILeftAsideConfigItemPublic[] {
  return PID_INSTRUMENT_PACK.map((e) => ({
    id: e.id,
    title: e.title,
    type: 'svg',
    thumbnail: e.thumbnail,
    svg: e.svg,
    props: {},
  })) as ILeftAsideConfigItemPublic[]
}
`

mkdirSync(dirname(outPath), { recursive: true })
writeFileSync(outPath, header + body + footer)
console.log(`已生成 ${outPath}：${entries.length} 个符号`)
