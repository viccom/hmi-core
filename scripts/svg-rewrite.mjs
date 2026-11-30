/**
 * SVG 清洗与主题变量转写库（批次 F3）
 *
 * 通用能力：供 Consigne P&ID 符号（以及未来其他 MIT 来源 SVG）转写为
 * hmi-core symbol pack 用途。与 FUXA 提取（fuxa-lib.mjs）互补：
 *   - fuxa-lib：path 几何数组 → symbol（F1/F2）
 *   - 本库：完整 SVG 文件 → 清洗 + 变量转写（F3）
 *
 * 关键实证对策：hmi-core `svgToSymbol`（utils/index.ts:148-150）会剥掉
 * `stroke="currentColor"`（maotu 用它作 props 填充色标记），因此来自外部的
 * currentColor 符号必须在此转写为 `var(--mt-hp-ink)`，否则注册后无描边。
 */

/** 颜色转写规则：任何字面色（currentColor 或 hex）→ 主题前景变量 */
const COLOR_VARS = 'var(--mt-hp-ink,#1F2328)'

/** 提取根 svg 的 viewBox；无则按 width/height 推导 */
export function extractViewBox(svg) {
  const vb = svg.match(/viewBox="([^"]+)"/)
  if (vb) return vb[1]
  const w = svg.match(/width="([\d.]+)"/)?.[1] ?? '40'
  const h = svg.match(/height="([\d.]+)"/)?.[1] ?? '40'
  return `0 0 ${w} ${h}`
}

/** 清洗 svg 内层 body：去 metadata/注释/空行 */
export function sanitizeSvgBody(svg) {
  return svg
    .replace(/<metadata[\s\S]*?<\/metadata>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .split('\n')
    .filter((line) => line.trim().length > 0)
    .join('\n')
}

/**
 * 转写单个 SVG：
 * 1. 颜色规则：currentColor 与 hex 字面色 → var(--mt-hp-ink)
 * 2. 剥离 metadata / c2pa / class / role / width / height（viewBox 已提取）
 * 3. 保留内层图形元素（body），由调用方决定包裹方式
 */
export function rewriteSvg(svg) {
  let out = svg.replace(/<metadata[\s\S]*?<\/metadata>/gi, '')
  // 颜色转写：根属性与子元素属性、style 内联均覆盖
  out = out
    .replace(/stroke="currentColor"/g, `stroke="${COLOR_VARS}"`)
    .replace(/stroke:\s*currentColor/g, `stroke: ${COLOR_VARS}`)
    .replace(/fill="currentColor"/g, `fill="${COLOR_VARS}"`)
    .replace(/fill:\s*currentColor/g, `fill: ${COLOR_VARS}`)
    .replace(/stroke="(#[0-9a-fA-F]{3,8})"/g, `stroke="${COLOR_VARS}"`)
    .replace(/fill="(#[0-9a-fA-F]{3,8})"/g, `fill="${COLOR_VARS}"`)
    .replace(/stroke:\s*#[0-9a-fA-F]{3,8}/g, `stroke: ${COLOR_VARS}`)
    .replace(/fill:\s*#[0-9a-fA-F]{3,8}/g, `fill: ${COLOR_VARS}`)
  // Consigne 自有主题变量 --pid-bg（仪表圈内底色，fallback #fff 在深色主题成白块）
  // → 映射到 HP-HMI 限值带底色
  out = out.replace(/var\(--pid-bg,\s*#fff\)/g, 'var(--mt-hp-band,#E3E6E8)')
  // 外语可访问性标题（法语）在中文界面成误导 tooltip → 剥离
  out = out.replace(/<title>[\s\S]*?<\/title>/g, '')
  // 属性卫生：class / role / xmlns:c2pa / width / height（根上的展示尺寸）
  out = out
    .replace(/\sclass="[^"]*"/g, '')
    .replace(/\srole="[^"]*"/g, '')
    .replace(/\sxmlns:c2pa="[^"]*"/g, '')
    .replace(/\swidth="[\d.]+"/g, '')
    .replace(/\sheight="[\d.]+"/g, '')
  return sanitizeSvgBody(out)
}
