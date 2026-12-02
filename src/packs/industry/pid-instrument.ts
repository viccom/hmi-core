/**
 * ⚠️ 自动生成——勿手改。来源：scripts/import-consigne-pid.mjs（批次 F3）
 * 符号：Consigne-Studio/pid-symbols（MIT License, Copyright (c) 2026 Antoine Despres）
 * 转写（scripts/svg-rewrite.mjs）：C2PA metadata/法语 title 已剥离；根 <svg> 的展示属性
 * （fill=none/stroke/stroke-width…）下沉到内层 <g>（svgToSymbol 用 innerHTML 建 symbol
 * 会丢根属性，否则画布上是实心黑块）；currentColor/hex → var(--mt-hp-line)；
 * --pid-bg → var(--mt-hp-static)；内层尺寸与语义 class 原样保留。
 * 共 30 个符号；许可登记见 CHANGES.md「第三方图元资产」。
 */
import type { ILeftAsideConfigItemPublic } from '../../components/mt-edit/store/types'

export interface SymbolPackEntry {
  id: string
  title: string
  thumbnail: string
  svg: string
}

export const PID_INSTRUMENT_PACK: SymbolPackEntry[] = [
  {
    id: 'pi-column',
    title: '精馏塔',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M17%206%20Q24%201%2031%206%20V42%20Q24%2047%2017%2042%20Z%22%2F%3E%3Cpath%20class%3D%22pid-dash%22%20stroke-dasharray%3D%224%203%22%20d%3D%22M17%2014%20H31%20M17%2021%20H31%20M17%2028%20H31%20M17%2035%20H31%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path class="pid-fill" d="M17 6 Q24 1 31 6 V42 Q24 47 17 42 Z"/><path class="pid-dash" stroke-dasharray="4 3" d="M17 14 H31 M17 21 H31 M17 28 H31 M17 35 H31"/>
</g>
</svg>`,
  },
  {
    id: 'pi-compressor',
    title: '压缩机',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2216%22%2F%3E%3Cpath%20d%3D%22M13%2012%20L37%2019%20M13%2036%20L37%2029%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H8 M40 24 H46"/><circle class="pid-fill" cx="24" cy="24" r="16"/><path d="M13 12 L37 19 M13 36 L37 29"/>
</g>
</svg>`,
  },
  {
    id: 'pi-fan',
    title: '风机',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2217%22%2F%3E%3Cg%20class%3D%22pid-rotor%22%3E%3Cpath%20transform%3D%22rotate(0%2024%2024)%22%20d%3D%22M24%2024%20C19%2019%2020%2011%2024%209%20C28%2011%2029%2019%2024%2024%20Z%22%2F%3E%3Cpath%20transform%3D%22rotate(120%2024%2024)%22%20d%3D%22M24%2024%20C19%2019%2020%2011%2024%209%20C28%2011%2029%2019%2024%2024%20Z%22%2F%3E%3Cpath%20transform%3D%22rotate(240%2024%2024)%22%20d%3D%22M24%2024%20C19%2019%2020%2011%2024%209%20C28%2011%2029%2019%2024%2024%20Z%22%2F%3E%3C%2Fg%3E%3Ccircle%20class%3D%22pid-solid%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%222%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle class="pid-fill" cx="24" cy="24" r="17"/><g class="pid-rotor"><path transform="rotate(0 24 24)" d="M24 24 C19 19 20 11 24 9 C28 11 29 19 24 24 Z"/><path transform="rotate(120 24 24)" d="M24 24 C19 19 20 11 24 9 C28 11 29 19 24 24 Z"/><path transform="rotate(240 24 24)" d="M24 24 C19 19 20 11 24 9 C28 11 29 19 24 24 Z"/></g><circle class="pid-solid" fill="var(--mt-hp-line,#8A939D)" cx="24" cy="24" r="2"/>
</g>
</svg>`,
  },
  {
    id: 'pi-filter',
    title: '过滤器',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H6%20M42%2024%20H46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M24%206%20L42%2024%20L24%2042%20L6%2024%20Z%22%2F%3E%3Cpath%20class%3D%22pid-dash%22%20stroke-dasharray%3D%224%203%22%20d%3D%22M24%208%20V40%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H6 M42 24 H46"/><path class="pid-fill" d="M24 6 L42 24 L24 42 L6 24 Z"/><path class="pid-dash" stroke-dasharray="4 3" d="M24 8 V40"/>
</g>
</svg>`,
  },
  {
    id: 'pi-flange',
    title: '法兰',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H20%20M28%2024%20H46%22%2F%3E%3Cpath%20class%3D%22pid-thick%22%20stroke-width%3D%223.5%22%20d%3D%22M20%2014%20V34%20M28%2014%20V34%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H20 M28 24 H46"/><path class="pid-thick" stroke-width="3.5" d="M20 14 V34 M28 14 V34"/>
</g>
</svg>`,
  },
  {
    id: 'pi-heat-exchanger-plate',
    title: '板式换热器',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Crect%20class%3D%22pid-fill%22%20x%3D%2210%22%20y%3D%226%22%20width%3D%2228%22%20height%3D%2236%22%20rx%3D%221%22%2F%3E%3Cpath%20d%3D%22M15%206%20V42%20M20%206%20V42%20M25%206%20V42%20M30%206%20V42%20M35%206%20V42%22%20class%3D%22pid-thin%22%20stroke-width%3D%221%22%2F%3E%3Cpath%20d%3D%22M2%2012%20H10%20M38%2036%20H46%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<rect class="pid-fill" x="10" y="6" width="28" height="36" rx="1"/><path d="M15 6 V42 M20 6 V42 M25 6 V42 M30 6 V42 M35 6 V42" class="pid-thin" stroke-width="1"/><path d="M2 12 H10 M38 36 H46"/>
</g>
</svg>`,
  },
  {
    id: 'pi-heat-exchanger',
    title: '换热器',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2216%22%2F%3E%3Cpath%20d%3D%22M2%2024%20H11%20L16%2016%20L22%2032%20L28%2016%20L33%2032%20L37%2024%20H46%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle class="pid-fill" cx="24" cy="24" r="16"/><path d="M2 24 H11 L16 16 L22 32 L28 16 L33 32 L37 24 H46"/>
</g>
</svg>`,
  },
  {
    id: 'pi-instrument-field',
    title: '现场仪表',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle class="pid-fill" cx="24" cy="24" r="14"/>
</g>
</svg>`,
  },
  {
    id: 'pi-line-electric',
    title: '电气线路',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20class%3D%22pid-dash%22%20stroke-dasharray%3D%224%203%22%20d%3D%22M2%2024%20H46%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path class="pid-dash" stroke-dasharray="4 3" d="M2 24 H46"/>
</g>
</svg>`,
  },
  {
    id: 'pi-line-process',
    title: '工艺管线',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20class%3D%22pid-thick%20pid-line%22%20stroke-width%3D%223.5%22%20d%3D%22M2%2024%20H46%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path class="pid-thick pid-line" stroke-width="3.5" d="M2 24 H46"/>
</g>
</svg>`,
  },
  {
    id: 'pi-motor',
    title: '电机',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2215%22%2F%3E%3Ctext%20class%3D%22pid-text%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2C%20Helvetica%2C%20sans-serif%22%20font-weight%3D%22700%22%20font-size%3D%2212%22%20x%3D%2224%22%20y%3D%2229.5%22%20text-anchor%3D%22middle%22%3EM%3C%2Ftext%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle class="pid-fill" cx="24" cy="24" r="15"/><text class="pid-text" fill="var(--mt-hp-line,#8A939D)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="29.5" text-anchor="middle">M</text>
</g>
</svg>`,
  },
  {
    id: 'pi-pump-centrifugal',
    title: '离心泵',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2026%20H10%20M24%2012%20H46%22%2F%3E%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2226%22%20r%3D%2214%22%2F%3E%3Cpath%20d%3D%22M14%2040%20L10%2046%20H38%20L34%2040%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 26 H10 M24 12 H46"/><circle class="pid-fill" cx="24" cy="26" r="14"/><path d="M14 40 L10 46 H38 L34 40"/>
</g>
</svg>`,
  },
  {
    id: 'pi-pump-metering',
    title: '计量泵',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H10%20M38%2024%20H46%22%2F%3E%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%3Cpath%20d%3D%22M14%2034%20L34%2014%20M30%2014%20H34%20V18%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H10 M38 24 H46"/><circle class="pid-fill" cx="24" cy="24" r="14"/><path d="M14 34 L34 14 M30 14 H34 V18"/>
</g>
</svg>`,
  },
  {
    id: 'pi-reducer',
    title: '减速机',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H14%20M34%2024%20H46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M14%2013%20L34%2018%20V30%20L14%2035%20Z%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H14 M34 24 H46"/><path class="pid-fill" d="M14 13 L34 18 V30 L14 35 Z"/>
</g>
</svg>`,
  },
  {
    id: 'pi-strainer-y',
    title: 'Y 型过滤器',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2016%20H14%20M34%2016%20H46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M14%2010%20H34%20V22%20H30%20L36%2038%20L28%2042%20L20%2022%20H14%20Z%22%2F%3E%3Cpath%20class%3D%22pid-dash%22%20stroke-dasharray%3D%224%203%22%20d%3D%22M24%2022%20L31%2039%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 16 H14 M34 16 H46"/><path class="pid-fill" d="M14 10 H34 V22 H30 L36 38 L28 42 L20 22 H14 Z"/><path class="pid-dash" stroke-dasharray="4 3" d="M24 22 L31 39"/>
</g>
</svg>`,
  },
  {
    id: 'pi-tag-ft',
    title: '流量变送器(FT)',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%3Ctext%20class%3D%22pid-text%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2C%20Helvetica%2C%20sans-serif%22%20font-weight%3D%22700%22%20font-size%3D%2212%22%20x%3D%2224%22%20y%3D%2228.5%22%20text-anchor%3D%22middle%22%3EFT%3C%2Ftext%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle class="pid-fill" cx="24" cy="24" r="14"/><text class="pid-text" fill="var(--mt-hp-line,#8A939D)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="28.5" text-anchor="middle">FT</text>
</g>
</svg>`,
  },
  {
    id: 'pi-tag-lt',
    title: '液位变送器(LT)',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%3Ctext%20class%3D%22pid-text%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2C%20Helvetica%2C%20sans-serif%22%20font-weight%3D%22700%22%20font-size%3D%2212%22%20x%3D%2224%22%20y%3D%2228.5%22%20text-anchor%3D%22middle%22%3ELT%3C%2Ftext%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle class="pid-fill" cx="24" cy="24" r="14"/><text class="pid-text" fill="var(--mt-hp-line,#8A939D)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="28.5" text-anchor="middle">LT</text>
</g>
</svg>`,
  },
  {
    id: 'pi-tag-pt',
    title: '压力变送器(PT)',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%3Ctext%20class%3D%22pid-text%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2C%20Helvetica%2C%20sans-serif%22%20font-weight%3D%22700%22%20font-size%3D%2212%22%20x%3D%2224%22%20y%3D%2228.5%22%20text-anchor%3D%22middle%22%3EPT%3C%2Ftext%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle class="pid-fill" cx="24" cy="24" r="14"/><text class="pid-text" fill="var(--mt-hp-line,#8A939D)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="28.5" text-anchor="middle">PT</text>
</g>
</svg>`,
  },
  {
    id: 'pi-tag-tt',
    title: '温度变送器(TT)',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%3Ctext%20class%3D%22pid-text%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2C%20Helvetica%2C%20sans-serif%22%20font-weight%3D%22700%22%20font-size%3D%2212%22%20x%3D%2224%22%20y%3D%2228.5%22%20text-anchor%3D%22middle%22%3ETT%3C%2Ftext%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle class="pid-fill" cx="24" cy="24" r="14"/><text class="pid-text" fill="var(--mt-hp-line,#8A939D)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="28.5" text-anchor="middle">TT</text>
</g>
</svg>`,
  },
  {
    id: 'pi-tank-horizontal',
    title: '卧式贮罐',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M11%2014%20H37%20Q46%2024%2037%2034%20H11%20Q2%2024%2011%2014%20Z%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path class="pid-fill" d="M11 14 H37 Q46 24 37 34 H11 Q2 24 11 14 Z"/>
</g>
</svg>`,
  },
  {
    id: 'pi-tank-open',
    title: '敞口贮罐',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M8%2010%20V40%20H40%20V10%22%2F%3E%3Cpath%20class%3D%22pid-dash%22%20stroke-dasharray%3D%224%203%22%20d%3D%22M8%2018%20H40%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path class="pid-fill" d="M8 10 V40 H40 V10"/><path class="pid-dash" stroke-dasharray="4 3" d="M8 18 H40"/>
</g>
</svg>`,
  },
  {
    id: 'pi-tank-vertical',
    title: '立式贮罐',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M13%2010%20Q24%201%2035%2010%20V38%20Q24%2047%2013%2038%20Z%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path class="pid-fill" d="M13 10 Q24 1 35 10 V38 Q24 47 13 38 Z"/>
</g>
</svg>`,
  },
  {
    id: 'pi-valve-ball',
    title: '球阀',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M40%2014%20L24%2024%20L40%2034%20Z%22%2F%3E%3Ccircle%20class%3D%22pid-knock%22%20style%3D%22fill%3A%20var(--mt-hp-static%2C%235B6570)%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%226%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H8 M40 24 H46"/><path class="pid-fill" d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z"/><circle class="pid-knock" style="fill: var(--mt-hp-static,#5B6570)" cx="24" cy="24" r="6"/>
</g>
</svg>`,
  },
  {
    id: 'pi-valve-butterfly',
    title: '蝶阀',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H14%20M34%2024%20H46%22%2F%3E%3Cpath%20d%3D%22M14%2012%20V36%20M34%2012%20V36%22%2F%3E%3Cpath%20d%3D%22M18%2033%20L30%2015%22%2F%3E%3Ccircle%20class%3D%22pid-solid%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%222.5%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H14 M34 24 H46"/><path d="M14 12 V36 M34 12 V36"/><path d="M18 33 L30 15"/><circle class="pid-solid" fill="var(--mt-hp-line,#8A939D)" cx="24" cy="24" r="2.5"/>
</g>
</svg>`,
  },
  {
    id: 'pi-valve-check',
    title: '止回阀',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Cpath%20class%3D%22pid-solid%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M40%2014%20L24%2024%20L40%2034%20Z%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H8 M40 24 H46"/><path class="pid-solid" fill="var(--mt-hp-line,#8A939D)" d="M8 14 L24 24 L8 34 Z"/><path class="pid-fill" d="M40 14 L24 24 L40 34 Z"/>
</g>
</svg>`,
  },
  {
    id: 'pi-valve-control',
    title: '调节阀',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M40%2014%20L24%2024%20L40%2034%20Z%22%2F%3E%3Cpath%20d%3D%22M24%2024%20V12%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M14%2012%20A10%2010%200%200%201%2034%2012%20Z%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H8 M40 24 H46"/><path class="pid-fill" d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z"/><path d="M24 24 V12"/><path class="pid-fill" d="M14 12 A10 10 0 0 1 34 12 Z"/>
</g>
</svg>`,
  },
  {
    id: 'pi-valve-gate',
    title: '闸阀',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M40%2014%20L24%2024%20L40%2034%20Z%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H8 M40 24 H46"/><path class="pid-fill" d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z"/>
</g>
</svg>`,
  },
  {
    id: 'pi-valve-globe',
    title: '截止阀',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M40%2014%20L24%2024%20L40%2034%20Z%22%2F%3E%3Ccircle%20class%3D%22pid-solid%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%223.5%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H8 M40 24 H46"/><path class="pid-fill" d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z"/><circle class="pid-solid" fill="var(--mt-hp-line,#8A939D)" cx="24" cy="24" r="3.5"/>
</g>
</svg>`,
  },
  {
    id: 'pi-valve-relief',
    title: '安全阀',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M24%2040%20V46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M14%2040%20L24%2024%20L34%2040%20Z%22%2F%3E%3Cpath%20d%3D%22M24%2024%20V21%20L19%2019%20L29%2016%20L19%2013%20L29%2010%20L24%208%20V4%20M18%204%20H30%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H8 M24 40 V46"/><path class="pid-fill" d="M8 14 L24 24 L8 34 Z M14 40 L24 24 L34 40 Z"/><path d="M24 24 V21 L19 19 L29 16 L19 13 L29 10 L24 8 V4 M18 4 H30"/>
</g>
</svg>`,
  },
  {
    id: 'pi-valve-three-way',
    title: '三通阀',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%20M24%2040%20V46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M40%2014%20L24%2024%20L40%2034%20Z%20M14%2040%20L24%2024%20L34%2040%20Z%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H8 M40 24 H46 M24 40 V46"/><path class="pid-fill" d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z M14 40 L24 24 L34 40 Z"/>
</g>
</svg>`,
  },
]

/** 组装为 leftAsideStore.registerConfig 形态。
 *  可改色：`--` 开头的 prop 经 genDomPropstr 写入 <use style>，再继承进 symbol。 */
export function pidInstrumentItems(): ILeftAsideConfigItemPublic[] {
  return PID_INSTRUMENT_PACK.map((e) => ({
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
