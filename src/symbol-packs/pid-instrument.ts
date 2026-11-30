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
  svg: string
}

export const PID_INSTRUMENT_PACK: SymbolPackEntry[] = [
  {
    id: 'pi-column',
    title: '精馏塔',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M17 6 Q24 1 31 6 V42 Q24 47 17 42 Z"/><path stroke-dasharray="4 3" d="M17 14 H31 M17 21 H31 M17 28 H31 M17 35 H31"/>
</svg>`,
  },
  {
    id: 'pi-compressor',
    title: '压缩机',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H8 M40 24 H46"/><circle cx="24" cy="24" r="16"/><path d="M13 12 L37 19 M13 36 L37 29"/>
</svg>`,
  },
  {
    id: 'pi-fan',
    title: '风机',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="17"/><g><path transform="rotate(0 24 24)" d="M24 24 C19 19 20 11 24 9 C28 11 29 19 24 24 Z"/><path transform="rotate(120 24 24)" d="M24 24 C19 19 20 11 24 9 C28 11 29 19 24 24 Z"/><path transform="rotate(240 24 24)" d="M24 24 C19 19 20 11 24 9 C28 11 29 19 24 24 Z"/></g><circle fill="var(--mt-hp-ink,#1F2328)" cx="24" cy="24" r="2"/>
</svg>`,
  },
  {
    id: 'pi-filter',
    title: '过滤器',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H6 M42 24 H46"/><path d="M24 6 L42 24 L24 42 L6 24 Z"/><path stroke-dasharray="4 3" d="M24 8 V40"/>
</svg>`,
  },
  {
    id: 'pi-flange',
    title: '法兰',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H20 M28 24 H46"/><path stroke-width="3.5" d="M20 14 V34 M28 14 V34"/>
</svg>`,
  },
  {
    id: 'pi-heat-exchanger-plate',
    title: '板式换热器',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<rect x="10" y="6" rx="1"/><path d="M15 6 V42 M20 6 V42 M25 6 V42 M30 6 V42 M35 6 V42" stroke-width="1"/><path d="M2 12 H10 M38 36 H46"/>
</svg>`,
  },
  {
    id: 'pi-heat-exchanger',
    title: '换热器',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="16"/><path d="M2 24 H11 L16 16 L22 32 L28 16 L33 32 L37 24 H46"/>
</svg>`,
  },
  {
    id: 'pi-instrument-field',
    title: '现场仪表',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="14"/>
</svg>`,
  },
  {
    id: 'pi-line-electric',
    title: '电气线路',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path stroke-dasharray="4 3" d="M2 24 H46"/>
</svg>`,
  },
  {
    id: 'pi-line-process',
    title: '工艺管线',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path stroke-width="3.5" d="M2 24 H46"/>
</svg>`,
  },
  {
    id: 'pi-motor',
    title: '电机',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="15"/><text fill="var(--mt-hp-ink,#1F2328)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="29.5" text-anchor="middle">M</text>
</svg>`,
  },
  {
    id: 'pi-pump-centrifugal',
    title: '离心泵',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 26 H10 M24 12 H46"/><circle cx="24" cy="26" r="14"/><path d="M14 40 L10 46 H38 L34 40"/>
</svg>`,
  },
  {
    id: 'pi-pump-metering',
    title: '计量泵',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H10 M38 24 H46"/><circle cx="24" cy="24" r="14"/><path d="M14 34 L34 14 M30 14 H34 V18"/>
</svg>`,
  },
  {
    id: 'pi-reducer',
    title: '减速机',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H14 M34 24 H46"/><path d="M14 13 L34 18 V30 L14 35 Z"/>
</svg>`,
  },
  {
    id: 'pi-strainer-y',
    title: 'Y 型过滤器',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 16 H14 M34 16 H46"/><path d="M14 10 H34 V22 H30 L36 38 L28 42 L20 22 H14 Z"/><path stroke-dasharray="4 3" d="M24 22 L31 39"/>
</svg>`,
  },
  {
    id: 'pi-tag-ft',
    title: '流量变送器(FT)',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="14"/><text fill="var(--mt-hp-ink,#1F2328)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="28.5" text-anchor="middle">FT</text>
</svg>`,
  },
  {
    id: 'pi-tag-lt',
    title: '液位变送器(LT)',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="14"/><text fill="var(--mt-hp-ink,#1F2328)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="28.5" text-anchor="middle">LT</text>
</svg>`,
  },
  {
    id: 'pi-tag-pt',
    title: '压力变送器(PT)',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="14"/><text fill="var(--mt-hp-ink,#1F2328)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="28.5" text-anchor="middle">PT</text>
</svg>`,
  },
  {
    id: 'pi-tag-tt',
    title: '温度变送器(TT)',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="14"/><text fill="var(--mt-hp-ink,#1F2328)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="28.5" text-anchor="middle">TT</text>
</svg>`,
  },
  {
    id: 'pi-tank-horizontal',
    title: '卧式贮罐',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M11 14 H37 Q46 24 37 34 H11 Q2 24 11 14 Z"/>
</svg>`,
  },
  {
    id: 'pi-tank-open',
    title: '敞口贮罐',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M8 10 V40 H40 V10"/><path stroke-dasharray="4 3" d="M8 18 H40"/>
</svg>`,
  },
  {
    id: 'pi-tank-vertical',
    title: '立式贮罐',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M13 10 Q24 1 35 10 V38 Q24 47 13 38 Z"/>
</svg>`,
  },
  {
    id: 'pi-valve-ball',
    title: '球阀',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H8 M40 24 H46"/><path d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z"/><circle style="fill: var(--mt-hp-band,#E3E6E8)" cx="24" cy="24" r="6"/>
</svg>`,
  },
  {
    id: 'pi-valve-butterfly',
    title: '蝶阀',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H14 M34 24 H46"/><path d="M14 12 V36 M34 12 V36"/><path d="M18 33 L30 15"/><circle fill="var(--mt-hp-ink,#1F2328)" cx="24" cy="24" r="2.5"/>
</svg>`,
  },
  {
    id: 'pi-valve-check',
    title: '止回阀',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H8 M40 24 H46"/><path fill="var(--mt-hp-ink,#1F2328)" d="M8 14 L24 24 L8 34 Z"/><path d="M40 14 L24 24 L40 34 Z"/>
</svg>`,
  },
  {
    id: 'pi-valve-control',
    title: '调节阀',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H8 M40 24 H46"/><path d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z"/><path d="M24 24 V12"/><path d="M14 12 A10 10 0 0 1 34 12 Z"/>
</svg>`,
  },
  {
    id: 'pi-valve-gate',
    title: '闸阀',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H8 M40 24 H46"/><path d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z"/>
</svg>`,
  },
  {
    id: 'pi-valve-globe',
    title: '截止阀',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H8 M40 24 H46"/><path d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z"/><circle fill="var(--mt-hp-ink,#1F2328)" cx="24" cy="24" r="3.5"/>
</svg>`,
  },
  {
    id: 'pi-valve-relief',
    title: '安全阀',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 48 48">
<path d="M2 24 H8 M24 40 V46"/><path d="M8 14 L24 24 L8 34 Z M14 40 L24 24 L34 40 Z"/><path d="M24 24 V21 L19 19 L29 16 L19 13 L29 10 L24 8 V4 M18 4 H30"/>
</svg>`,
  },
  {
    id: 'pi-valve-three-way',
    title: '三通阀',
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
    thumbnail: '',
    svg: e.svg,
    props: {},
  })) as ILeftAsideConfigItemPublic[]
}
