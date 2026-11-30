/**
 * ⚠️ 自动生成——勿手改。来源：scripts/import-consigne-pid.mjs（批次 F3）
 * 符号：Consigne-Studio/pid-symbols（MIT License, Copyright (c) 2026 Antoine Despres）
 * 转写：C2PA metadata 已剥离；currentColor/hex → var(--mt-hp-ink)（svgToSymbol
 * 会剥 currentColor，见 utils/index.ts:148-150 实证）。
 * 共 30 个符号；许可登记见 CHANGES.md「第三方图元资产」。
 */
import type { ILeftAsideConfigItemPublic } from '../components/mt-edit/store/types'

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
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M17%206%20Q24%201%2031%206%20V42%20Q24%2047%2017%2042%20Z%22%2F%3E%3Cpath%20stroke-dasharray%3D%224%203%22%20d%3D%22M17%2014%20H31%20M17%2021%20H31%20M17%2028%20H31%20M17%2035%20H31%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M17 6 Q24 1 31 6 V42 Q24 47 17 42 Z"/><path stroke-dasharray="4 3" d="M17 14 H31 M17 21 H31 M17 28 H31 M17 35 H31"/>
</svg>`,
  },
  {
    id: 'pi-compressor',
    title: '压缩机',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Ccircle%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2216%22%2F%3E%3Cpath%20d%3D%22M13%2012%20L37%2019%20M13%2036%20L37%2029%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H8 M40 24 H46"/><circle cx="24" cy="24" r="16"/><path d="M13 12 L37 19 M13 36 L37 29"/>
</svg>`,
  },
  {
    id: 'pi-fan',
    title: '风机',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Ccircle%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2217%22%2F%3E%3Cg%3E%3Cpath%20transform%3D%22rotate(0%2024%2024)%22%20d%3D%22M24%2024%20C19%2019%2020%2011%2024%209%20C28%2011%2029%2019%2024%2024%20Z%22%2F%3E%3Cpath%20transform%3D%22rotate(120%2024%2024)%22%20d%3D%22M24%2024%20C19%2019%2020%2011%2024%209%20C28%2011%2029%2019%2024%2024%20Z%22%2F%3E%3Cpath%20transform%3D%22rotate(240%2024%2024)%22%20d%3D%22M24%2024%20C19%2019%2020%2011%2024%209%20C28%2011%2029%2019%2024%2024%20Z%22%2F%3E%3C%2Fg%3E%3Ccircle%20fill%3D%22var(--mt-hp-ink%2C%231F2328)%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%222%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="17"/><g><path transform="rotate(0 24 24)" d="M24 24 C19 19 20 11 24 9 C28 11 29 19 24 24 Z"/><path transform="rotate(120 24 24)" d="M24 24 C19 19 20 11 24 9 C28 11 29 19 24 24 Z"/><path transform="rotate(240 24 24)" d="M24 24 C19 19 20 11 24 9 C28 11 29 19 24 24 Z"/></g><circle fill="var(--mt-hp-ink,#1F2328)" cx="24" cy="24" r="2"/>
</svg>`,
  },
  {
    id: 'pi-filter',
    title: '过滤器',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H6%20M42%2024%20H46%22%2F%3E%3Cpath%20d%3D%22M24%206%20L42%2024%20L24%2042%20L6%2024%20Z%22%2F%3E%3Cpath%20stroke-dasharray%3D%224%203%22%20d%3D%22M24%208%20V40%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H6 M42 24 H46"/><path d="M24 6 L42 24 L24 42 L6 24 Z"/><path stroke-dasharray="4 3" d="M24 8 V40"/>
</svg>`,
  },
  {
    id: 'pi-flange',
    title: '法兰',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H20%20M28%2024%20H46%22%2F%3E%3Cpath%20stroke-width%3D%223.5%22%20d%3D%22M20%2014%20V34%20M28%2014%20V34%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H20 M28 24 H46"/><path stroke-width="3.5" d="M20 14 V34 M28 14 V34"/>
</svg>`,
  },
  {
    id: 'pi-heat-exchanger-plate',
    title: '板式换热器',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Crect%20x%3D%2210%22%20y%3D%226%22%20rx%3D%221%22%2F%3E%3Cpath%20d%3D%22M15%206%20V42%20M20%206%20V42%20M25%206%20V42%20M30%206%20V42%20M35%206%20V42%22%20stroke-width%3D%221%22%2F%3E%3Cpath%20d%3D%22M2%2012%20H10%20M38%2036%20H46%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<rect x="10" y="6" rx="1"/><path d="M15 6 V42 M20 6 V42 M25 6 V42 M30 6 V42 M35 6 V42" stroke-width="1"/><path d="M2 12 H10 M38 36 H46"/>
</svg>`,
  },
  {
    id: 'pi-heat-exchanger',
    title: '换热器',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Ccircle%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2216%22%2F%3E%3Cpath%20d%3D%22M2%2024%20H11%20L16%2016%20L22%2032%20L28%2016%20L33%2032%20L37%2024%20H46%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="16"/><path d="M2 24 H11 L16 16 L22 32 L28 16 L33 32 L37 24 H46"/>
</svg>`,
  },
  {
    id: 'pi-instrument-field',
    title: '现场仪表',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Ccircle%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="14"/>
</svg>`,
  },
  {
    id: 'pi-line-electric',
    title: '电气线路',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20stroke-dasharray%3D%224%203%22%20d%3D%22M2%2024%20H46%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path stroke-dasharray="4 3" d="M2 24 H46"/>
</svg>`,
  },
  {
    id: 'pi-line-process',
    title: '工艺管线',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20stroke-width%3D%223.5%22%20d%3D%22M2%2024%20H46%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path stroke-width="3.5" d="M2 24 H46"/>
</svg>`,
  },
  {
    id: 'pi-motor',
    title: '电机',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Ccircle%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2215%22%2F%3E%3Ctext%20fill%3D%22var(--mt-hp-ink%2C%231F2328)%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2C%20Helvetica%2C%20sans-serif%22%20font-weight%3D%22700%22%20font-size%3D%2212%22%20x%3D%2224%22%20y%3D%2229.5%22%20text-anchor%3D%22middle%22%3EM%3C%2Ftext%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="15"/><text fill="var(--mt-hp-ink,#1F2328)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="29.5" text-anchor="middle">M</text>
</svg>`,
  },
  {
    id: 'pi-pump-centrifugal',
    title: '离心泵',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M2%2026%20H10%20M24%2012%20H46%22%2F%3E%3Ccircle%20cx%3D%2224%22%20cy%3D%2226%22%20r%3D%2214%22%2F%3E%3Cpath%20d%3D%22M14%2040%20L10%2046%20H38%20L34%2040%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 26 H10 M24 12 H46"/><circle cx="24" cy="26" r="14"/><path d="M14 40 L10 46 H38 L34 40"/>
</svg>`,
  },
  {
    id: 'pi-pump-metering',
    title: '计量泵',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H10%20M38%2024%20H46%22%2F%3E%3Ccircle%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%3Cpath%20d%3D%22M14%2034%20L34%2014%20M30%2014%20H34%20V18%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H10 M38 24 H46"/><circle cx="24" cy="24" r="14"/><path d="M14 34 L34 14 M30 14 H34 V18"/>
</svg>`,
  },
  {
    id: 'pi-reducer',
    title: '减速机',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H14%20M34%2024%20H46%22%2F%3E%3Cpath%20d%3D%22M14%2013%20L34%2018%20V30%20L14%2035%20Z%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H14 M34 24 H46"/><path d="M14 13 L34 18 V30 L14 35 Z"/>
</svg>`,
  },
  {
    id: 'pi-strainer-y',
    title: 'Y 型过滤器',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M2%2016%20H14%20M34%2016%20H46%22%2F%3E%3Cpath%20d%3D%22M14%2010%20H34%20V22%20H30%20L36%2038%20L28%2042%20L20%2022%20H14%20Z%22%2F%3E%3Cpath%20stroke-dasharray%3D%224%203%22%20d%3D%22M24%2022%20L31%2039%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 16 H14 M34 16 H46"/><path d="M14 10 H34 V22 H30 L36 38 L28 42 L20 22 H14 Z"/><path stroke-dasharray="4 3" d="M24 22 L31 39"/>
</svg>`,
  },
  {
    id: 'pi-tag-ft',
    title: '流量变送器(FT)',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Ccircle%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%3Ctext%20fill%3D%22var(--mt-hp-ink%2C%231F2328)%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2C%20Helvetica%2C%20sans-serif%22%20font-weight%3D%22700%22%20font-size%3D%2212%22%20x%3D%2224%22%20y%3D%2228.5%22%20text-anchor%3D%22middle%22%3EFT%3C%2Ftext%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="14"/><text fill="var(--mt-hp-ink,#1F2328)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="28.5" text-anchor="middle">FT</text>
</svg>`,
  },
  {
    id: 'pi-tag-lt',
    title: '液位变送器(LT)',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Ccircle%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%3Ctext%20fill%3D%22var(--mt-hp-ink%2C%231F2328)%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2C%20Helvetica%2C%20sans-serif%22%20font-weight%3D%22700%22%20font-size%3D%2212%22%20x%3D%2224%22%20y%3D%2228.5%22%20text-anchor%3D%22middle%22%3ELT%3C%2Ftext%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="14"/><text fill="var(--mt-hp-ink,#1F2328)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="28.5" text-anchor="middle">LT</text>
</svg>`,
  },
  {
    id: 'pi-tag-pt',
    title: '压力变送器(PT)',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Ccircle%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%3Ctext%20fill%3D%22var(--mt-hp-ink%2C%231F2328)%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2C%20Helvetica%2C%20sans-serif%22%20font-weight%3D%22700%22%20font-size%3D%2212%22%20x%3D%2224%22%20y%3D%2228.5%22%20text-anchor%3D%22middle%22%3EPT%3C%2Ftext%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="14"/><text fill="var(--mt-hp-ink,#1F2328)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="28.5" text-anchor="middle">PT</text>
</svg>`,
  },
  {
    id: 'pi-tag-tt',
    title: '温度变送器(TT)',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Ccircle%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%3Ctext%20fill%3D%22var(--mt-hp-ink%2C%231F2328)%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2C%20Helvetica%2C%20sans-serif%22%20font-weight%3D%22700%22%20font-size%3D%2212%22%20x%3D%2224%22%20y%3D%2228.5%22%20text-anchor%3D%22middle%22%3ETT%3C%2Ftext%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="14"/><text fill="var(--mt-hp-ink,#1F2328)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="28.5" text-anchor="middle">TT</text>
</svg>`,
  },
  {
    id: 'pi-tank-horizontal',
    title: '卧式贮罐',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M11%2014%20H37%20Q46%2024%2037%2034%20H11%20Q2%2024%2011%2014%20Z%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M11 14 H37 Q46 24 37 34 H11 Q2 24 11 14 Z"/>
</svg>`,
  },
  {
    id: 'pi-tank-open',
    title: '敞口贮罐',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M8%2010%20V40%20H40%20V10%22%2F%3E%3Cpath%20stroke-dasharray%3D%224%203%22%20d%3D%22M8%2018%20H40%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M8 10 V40 H40 V10"/><path stroke-dasharray="4 3" d="M8 18 H40"/>
</svg>`,
  },
  {
    id: 'pi-tank-vertical',
    title: '立式贮罐',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M13%2010%20Q24%201%2035%2010%20V38%20Q24%2047%2013%2038%20Z%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M13 10 Q24 1 35 10 V38 Q24 47 13 38 Z"/>
</svg>`,
  },
  {
    id: 'pi-valve-ball',
    title: '球阀',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Cpath%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M40%2014%20L24%2024%20L40%2034%20Z%22%2F%3E%3Ccircle%20style%3D%22fill%3A%20var(--mt-hp-band%2C%23E3E6E8)%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%226%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H8 M40 24 H46"/><path d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z"/><circle style="fill: var(--mt-hp-band,#E3E6E8)" cx="24" cy="24" r="6"/>
</svg>`,
  },
  {
    id: 'pi-valve-butterfly',
    title: '蝶阀',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H14%20M34%2024%20H46%22%2F%3E%3Cpath%20d%3D%22M14%2012%20V36%20M34%2012%20V36%22%2F%3E%3Cpath%20d%3D%22M18%2033%20L30%2015%22%2F%3E%3Ccircle%20fill%3D%22var(--mt-hp-ink%2C%231F2328)%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%222.5%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H14 M34 24 H46"/><path d="M14 12 V36 M34 12 V36"/><path d="M18 33 L30 15"/><circle fill="var(--mt-hp-ink,#1F2328)" cx="24" cy="24" r="2.5"/>
</svg>`,
  },
  {
    id: 'pi-valve-check',
    title: '止回阀',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Cpath%20fill%3D%22var(--mt-hp-ink%2C%231F2328)%22%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%22%2F%3E%3Cpath%20d%3D%22M40%2014%20L24%2024%20L40%2034%20Z%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H8 M40 24 H46"/><path fill="var(--mt-hp-ink,#1F2328)" d="M8 14 L24 24 L8 34 Z"/><path d="M40 14 L24 24 L40 34 Z"/>
</svg>`,
  },
  {
    id: 'pi-valve-control',
    title: '调节阀',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Cpath%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M40%2014%20L24%2024%20L40%2034%20Z%22%2F%3E%3Cpath%20d%3D%22M24%2024%20V12%22%2F%3E%3Cpath%20d%3D%22M14%2012%20A10%2010%200%200%201%2034%2012%20Z%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H8 M40 24 H46"/><path d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z"/><path d="M24 24 V12"/><path d="M14 12 A10 10 0 0 1 34 12 Z"/>
</svg>`,
  },
  {
    id: 'pi-valve-gate',
    title: '闸阀',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Cpath%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M40%2014%20L24%2024%20L40%2034%20Z%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H8 M40 24 H46"/><path d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z"/>
</svg>`,
  },
  {
    id: 'pi-valve-globe',
    title: '截止阀',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Cpath%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M40%2014%20L24%2024%20L40%2034%20Z%22%2F%3E%3Ccircle%20fill%3D%22var(--mt-hp-ink%2C%231F2328)%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%223.5%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H8 M40 24 H46"/><path d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z"/><circle fill="var(--mt-hp-ink,#1F2328)" cx="24" cy="24" r="3.5"/>
</svg>`,
  },
  {
    id: 'pi-valve-relief',
    title: '安全阀',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M24%2040%20V46%22%2F%3E%3Cpath%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M14%2040%20L24%2024%20L34%2040%20Z%22%2F%3E%3Cpath%20d%3D%22M24%2024%20V21%20L19%2019%20L29%2016%20L19%2013%20L29%2010%20L24%208%20V4%20M18%204%20H30%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H8 M24 40 V46"/><path d="M8 14 L24 24 L8 34 Z M14 40 L24 24 L34 40 Z"/><path d="M24 24 V21 L19 19 L29 16 L19 13 L29 10 L24 8 V4 M18 4 H30"/>
</svg>`,
  },
  {
    id: 'pi-valve-three-way',
    title: '三通阀',
    thumbnail: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220%200%2048%2048%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%20M24%2040%20V46%22%2F%3E%3Cpath%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M40%2014%20L24%2024%20L40%2034%20Z%20M14%2040%20L24%2024%20L34%2040%20Z%22%2F%3E%0A%3C%2Fsvg%3E',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H8 M40 24 H46 M24 40 V46"/><path d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z M14 40 L24 24 L34 40 Z"/>
</svg>`,
  },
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
