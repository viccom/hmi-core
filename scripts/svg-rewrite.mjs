/**
 * SVG 清洗与主题变量转写库（批次 F3）
 *
 * 通用能力：供 Consigne P&ID 符号（以及未来其他 MIT 来源 SVG）转写为
 * hmi-core symbol pack 用途。与 FUXA 提取（fuxa-lib.mjs）互补：
 *   - fuxa-lib：path 几何数组 → symbol（F1/F2）
 *   - 本库：完整 SVG 文件 → 清洗 + 变量转写（F3）
 *
 * 关键实证对策：
 * 1. hmi-core `svgToSymbol`（utils/index.ts:145-152）用 innerHTML 建 `<symbol>`——
 *    **根 <svg> 的属性会被丢弃**；且它会剥掉 `stroke="currentColor"`。
 *    Consigne 符号的 fill/stroke 全写在根上 → 必须把根展示属性**下沉到内层 <g>**，
 *    否则画布上是实心黑块（2026-11-30 LAN 自测截图实证）。
 * 2. 根与内层**分开处理**：width/height/class/role 只从根标签剥离。
 *    早期实现用全局正则，误剥内层 `<rect width="28" height="36">`
 *    → heat-exchanger-plate 渲染为空（同日实证）。
 * 3. 内层语义 class（pid-fill/pid-dash/pid-rotor…）保留：源符号
 *    `pid-symbols.css` 只定义**状态类**（is-running/is-fault…），默认态无样式依赖，
 *    这些 class 仅是状态钩子（状态样式/动画属宿主 binds 职责，HP-HMI 禁止常亮动画——不移植）。
 */

/** 颜色转写目标：任何字面色（currentColor 或 hex）→ 主题前景变量 */
const COLOR_VARS = 'var(--mt-hp-line,#8A939D)'

/** 根 <svg> 上需要下沉到 <g> 的展示属性白名单 */
const PRESENTATION_ATTRS = [
  'fill',
  'stroke',
  'stroke-width',
  'stroke-linecap',
  'stroke-linejoin',
  'stroke-dasharray',
  'stroke-miterlimit',
  'fill-rule',
  'clip-rule',
  'fill-opacity',
  'stroke-opacity',
  'opacity',
  'font-family',
  'font-size',
  'font-weight',
  'text-anchor',
]

/** 对任意字符串做颜色转写（属性值与内联 style 均覆盖；双引号与单引号都认） */
function rewriteColors(s) {
  return s
    .replace(/stroke\s*=\s*(["'])currentColor\1/g, `stroke="${COLOR_VARS}"`)
    .replace(/stroke:\s*currentColor/g, `stroke: ${COLOR_VARS}`)
    .replace(/fill\s*=\s*(["'])currentColor\1/g, `fill="${COLOR_VARS}"`)
    .replace(/fill:\s*currentColor/g, `fill: ${COLOR_VARS}`)
    .replace(/stroke\s*=\s*(["'])#[0-9a-fA-F]{3,8}\1/g, `stroke="${COLOR_VARS}"`)
    .replace(/fill\s*=\s*(["'])#[0-9a-fA-F]{3,8}\1/g, `fill="${COLOR_VARS}"`)
    .replace(/stroke:\s*#[0-9a-fA-F]{3,8}/g, `stroke: ${COLOR_VARS}`)
    .replace(/fill:\s*#[0-9a-fA-F]{3,8}/g, `fill: ${COLOR_VARS}`)
    // Consigne 自有主题变量 --pid-bg（仪表圈内底色）→ HP-HMI 静态设备填充灰：
    // 原 fallback #fff 与 band(#E3E6E8) 在深色画布刺眼、在浅灰工业底(bgL1 #F0F0F0)消失
    .replace(/var\(--pid-bg,\s*#fff\)/g, 'var(--mt-hp-static,#5B6570)')
}

/** 颜色类属性名（根属性下沉时逐个值校验） */
const COLOR_ATTRS = new Set(['fill', 'stroke'])

/**
 * 对单个属性值做颜色转写（根展示属性下沉时用：值是裸的，不带 `stroke=` 前缀）。
 * 审查 M10：未识别的颜色形式（rgb()/hsl()/颜色关键字）不再原样放行——
 * 原样保留就是"零硬编码品牌色"策略的静默破口，宁可抛错让人来看。
 */
function rewriteColorValue(name, value) {
  if (!COLOR_ATTRS.has(name)) return value
  const v = value.trim()
  if (v === 'none' || v === 'inherit' || v === 'transparent' || v.startsWith('var(') || v.startsWith('url(')) return value
  if (v === 'currentColor') return COLOR_VARS
  if (/^#[0-9a-fA-F]{3,8}$/.test(v)) return COLOR_VARS
  throw new Error(`无法识别的颜色形式：${name}="${value}"（支持 currentColor / #hex / none / var()）`)
}

/** 剥离非渲染内容：metadata（含 C2PA 清单）、注释、外语 <title>/<desc> */
function stripNonRendering(s) {
  return s
    .replace(/<metadata[\s\S]*?<\/metadata>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<title>[\s\S]*?<\/title>/g, '')
    .replace(/<desc>[\s\S]*?<\/desc>/g, '')
}

/** 根标签卫生：只处理根 <svg> 的属性串（单引号属性同样处理） */
function cleanRootAttrs(rootAttrs) {
  return rootAttrs
    .replace(/\sclass\s*=\s*("[^"]*"|'[^']*')/g, '')
    .replace(/\srole\s*=\s*("[^"]*"|'[^']*')/g, '')
    .replace(/\sxmlns:c2pa\s*=\s*("[^"]*"|'[^']*')/g, '')
    .replace(/\swidth\s*=\s*("[^"]*"|'[^']*')/g, '')
    .replace(/\sheight\s*=\s*("[^"]*"|'[^']*')/g, '')
}

/**
 * 引号感知地取出开标签的属性串与结束位置。
 * 审查 M10：此前用 `/<svg\b([^>]*)>/` —— 属性值里含 `>` 时整段被截断、输出损坏。
 */
function readOpenTag(svg, tagName) {
  const m = new RegExp(`<${tagName}\\b`, 'i').exec(svg)
  if (!m) return null
  const attrsStart = m.index + m[0].length
  let quote = null
  for (let i = attrsStart; i < svg.length; i++) {
    const c = svg[i]
    if (quote) { if (c === quote) quote = null; continue }
    if (c === '"' || c === "'") { quote = c; continue }
    if (c === '>') return { attrs: svg.slice(attrsStart, i), end: i + 1 }
  }
  return null
}

/** 拆出根标签属性串与内层 body */
function splitSvg(svg) {
  const open = readOpenTag(svg, 'svg')
  if (!open) return { rootAttrs: '', body: svg }
  const body = svg.slice(open.end).replace(/<\/svg>\s*$/, '')
  return { rootAttrs: open.attrs, body }
}

/** 从属性串里取某个属性的值（双引号或单引号都认） */
function attrValue(attrs, name) {
  const m = attrs.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`))
  return m ? (m[1] ?? m[2]) : undefined
}

/** 取尺寸数值（允许 48px / 48.5 这类写法；无单位或 px） */
function lengthValue(attrs, name) {
  const raw = attrValue(attrs, name)
  if (raw === undefined) return undefined
  const m = raw.trim().match(/^([\d.]+)(?:px)?$/)
  if (!m) throw new Error(`无法识别的尺寸形式：${name}="${raw}"（支持无单位或 px）`)
  const n = Number(m[1])
  if (!Number.isFinite(n)) throw new Error(`尺寸不是有限数：${name}="${raw}"`)
  return n
}

/**
 * 提取根 svg 的 viewBox；无则按 width/height 推导。
 * 审查 M10：只从根标签取（此前全串匹配，内层 <svg viewBox> 会串台）；
 * 两者都没有时抛错（此前静默给 0 0 40 40，图元尺寸就错了）。
 */
export function extractViewBox(svg) {
  const open = readOpenTag(svg, 'svg')
  const attrs = open ? open.attrs : ''
  const vb = attrValue(attrs, 'viewBox')
  if (vb !== undefined) {
    const nums = vb.trim().split(/[\s,]+/).map(Number)
    if (nums.length !== 4 || nums.some((n) => !Number.isFinite(n))) {
      throw new Error(`viewBox 格式非法：${vb}`)
    }
    return vb.trim()
  }
  const w = lengthValue(attrs, 'width')
  const h = lengthValue(attrs, 'height')
  if (w === undefined || h === undefined) {
    throw new Error('根 <svg> 既无 viewBox 也无 width/height，无法确定画布尺寸')
  }
  return `0 0 ${w} ${h}`
}

/** 清洗 svg 字符串：去 metadata/注释/title 与空行 */
export function sanitizeSvgBody(svg) {
  return stripNonRendering(svg)
    .split('\n')
    .filter((line) => line.trim().length > 0)
    .join('\n')
}

/**
 * 转写完整 SVG（保留 <svg> 根，供检视/调试）：
 * - 根：剥 class/role/xmlns:c2pa/width/height，颜色转写
 * - 内层：剥 metadata/注释/title，颜色转写；**尺寸属性与语义 class 原样保留**
 */
export function rewriteSvg(svg) {
  const { rootAttrs, body } = splitSvg(svg)
  const cleanRoot = rewriteColors(cleanRootAttrs(rootAttrs))
  const cleanBody = rewriteColors(stripNonRendering(body))
  return sanitizeSvgBody(`<svg${cleanRoot}>${cleanBody}</svg>`)
}

/** viewBox 四边各外扩 pad（半笔宽，防边缘描边裁切） */
function padViewBox(viewBox, pad) {
  const [x, y, w, h] = viewBox.trim().split(/\s+/).map(Number)
  if ([x, y, w, h].some((n) => !Number.isFinite(n))) return viewBox
  return `${x - pad} ${y - pad} ${w + pad * 2} ${h + pad * 2}`
}

/**
 * 生成 pack 用 SVG（统一 100x100 展示框）：
 *   <svg xmlns width=100 height=100 viewBox(外扩 1)>
 *     [<g 根展示属性>] 内层 body [</g>]
 *   </svg>
 * 根有展示属性时才产生 <g>（FUXA 路径属性已在每个元素上，不经过本函数）。
 */
export function toPackSvg(raw) {
  const { rootAttrs, body } = splitSvg(raw)
  const gAttrs = PRESENTATION_ATTRS.map((name) => {
    // 单引号属性同样识别；颜色类属性走严格校验（未知形式抛错）
    const value = attrValue(rootAttrs, name)
    return value === undefined ? null : `${name}="${rewriteColorValue(name, value)}"`
  }).filter(Boolean)
  const cleanBody = rewriteColors(stripNonRendering(body)).trim()
  const inner = gAttrs.length ? `<g ${gAttrs.join(' ')}>\n${cleanBody}\n</g>` : cleanBody
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="${padViewBox(extractViewBox(raw), 1)}">\n` +
    inner +
    `\n</svg>`
  )
}
