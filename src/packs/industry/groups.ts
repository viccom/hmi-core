/**
 * 第三方图元包的**语义分类**（批次 F5，2026-12-01）
 *
 * 起因（用户反馈）：112 个 FUXA 工艺设备全塞进一个「工艺设备(扩容)」组、30 个 Consigne
 * P&ID 符号另在一组，用户在左面板里无法按设备类别找图元。
 *
 * 分类依据是**图元自身的语义名**（FUXA shape 名 / Consigne 文件名），是确定性映射，
 * 不是靠图形猜测：
 *   FUXA:   pump… comp… valve… exch… tank… crusher… drier… fitting… pipi… agitator… feeder… nozzle…
 *   Consigne: valve-… tank-… tag-… line-… heat-exchanger…
 *
 * 两个来源的同类设备**合并到同一组**（FUXA 的泵与 Consigne 的泵都进「泵类」）——
 * 用户按设备找图元，而不是按来源找。
 *
 * id 为显式清单（不用正则规则）：改了图元 id 而忘改分组时，由测试直接红。
 * 本表是**展示层元数据**：registry 仍是扁平全量唯一事实源。
 */
import type { ILeftAsideConfigItemPublic } from '../../components/mt-edit/store/types'
import { PROC_EQUIPMENT_PACK } from './proc-equipment'
import { PID_INSTRUMENT_PACK } from './pid-instrument'

export interface SymbolPackGroup {
  /** 左面板分组标题 */
  title: string
  /** 组内图元 id（hp-* / pi-*） */
  ids: string[]
}

/** 第三方图元包的语义分组（142 个图元全覆盖，无重复） */
export const SYMBOL_PACK_GROUP_DEFS: SymbolPackGroup[] = [
  { title: '泵类', ids: [
    'hp-centrifugal', 'hp-diaph', 'hp-pumphidra', 'hp-pumpjet', 'hp-pumpgear', 'hp-pumpturbi',
    'hp-pumpcentri1', 'hp-pumpvacuum', 'hp-pumpcentri2', 'hp-pumpscreew', 'hp-pumpblower', 'hp-pumpgear2',
    'hp-pumphorizo', 'hp-pumpscreew2', 'hp-pumpperis', 'hp-pumpfeed', 'pi-pump-centrifugal',
    'pi-pump-metering',
  ] },
  { title: '压缩机与风机', ids: [
    'hp-compvoid', 'hp-compfan', 'hp-comppiston', 'hp-compring', 'hp-compejector', 'hp-compdiaph',
    'hp-comprotary', 'hp-compscrew', 'hp-compair', 'hp-compreci', 'hp-compreci2', 'hp-compsilence',
    'hp-compturbo', 'hp-comprotary2', 'hp-compring2', 'pi-compressor', 'pi-fan',
  ] },
  { title: '阀门', ids: [
    'hp-valveax', 'hp-valvebx', 'hp-valvecx', 'pi-valve-ball', 'pi-valve-butterfly', 'pi-valve-check',
    'pi-valve-control', 'pi-valve-gate', 'pi-valve-globe', 'pi-valve-relief', 'pi-valve-three-way',
  ] },
  { title: '换热器', ids: [
    'hp-exchtube', 'hp-exchheat', 'hp-exchanger1', 'hp-exchanger2', 'hp-exchanger3', 'hp-exchanger4',
    'hp-exchanger5', 'hp-exchanger6', 'hp-exchanger7', 'hp-exchanger8', 'hp-exchanger9', 'hp-exchfilter',
    'pi-heat-exchanger-plate', 'pi-heat-exchanger',
  ] },
  { title: '储罐与塔器', ids: [
    'hp-tank1', 'hp-tank2', 'hp-tank3', 'hp-tank4', 'hp-tank5', 'hp-tank6', 'hp-tank7', 'hp-tank8',
    'hp-tank9', 'pi-column', 'pi-tank-horizontal', 'pi-tank-open', 'pi-tank-vertical',
  ] },
  { title: '分离与干燥', ids: [
    'hp-centrifuge1', 'hp-centrifuge2', 'hp-centrifuge3', 'hp-centrifuge4', 'hp-crusher1', 'hp-crusher2',
    'hp-crusher3', 'hp-crusher4', 'hp-crusher5', 'hp-crusher6', 'hp-crusher7', 'hp-drier1', 'hp-drier2',
    'hp-drier3', 'hp-drier4', 'hp-drier5', 'hp-filter2', 'hp-filter3', 'pi-filter', 'pi-strainer-y',
  ] },
  { title: '搅拌与输送', ids: [
    'hp-agitator-prop', 'hp-agitator-turbo', 'hp-agitator-disc', 'hp-agitator-paddle', 'hp-nozzle',
    'hp-nozzle2', 'hp-feeder', 'hp-feeder2', 'hp-feeder3',
  ] },
  { title: '管件与管线', ids: [
    'hp-fitting1', 'hp-fitting2', 'hp-fitting3', 'hp-fitting4', 'hp-fitting5', 'hp-fitting6', 'hp-fitting7',
    'hp-fitting8', 'hp-fitting9', 'hp-fitting10', 'hp-fitting11', 'hp-fitting12', 'hp-fitting13',
    'hp-pipi1', 'hp-pipi2', 'hp-pipi3', 'hp-pipi4', 'hp-pipi5', 'hp-pipi6', 'hp-pipi7', 'pi-flange',
    'pi-line-electric', 'pi-line-process',
  ] },
  { title: '仪表与变送器', ids: [
    'pi-instrument-field', 'pi-tag-ft', 'pi-tag-lt', 'pi-tag-pt', 'pi-tag-tt',
  ] },
  { title: '动力与辅件', ids: [
    'hp-motor', 'hp-misc1', 'hp-misc2', 'hp-misc3', 'hp-misc4', 'hp-misc5', 'hp-misc6', 'hp-misc7',
    'hp-misc8', 'hp-webcam', 'pi-motor', 'pi-reducer',
  ] },
]

/** 全部第三方图元（两包合并） */
function allPackEntries() {
  return [...PROC_EQUIPMENT_PACK, ...PID_INSTRUMENT_PACK]
}

/**
 * 按语义分组产出可直接注册到 leftAsideStore 的分组条目。
 * 引用了不存在的 id 或有图元未分组时直接抛错（不做静默兜底）。
 */
export function symbolPackGroupedItems(): { title: string; items: ILeftAsideConfigItemPublic[] }[] {
  const byId = new Map(allPackEntries().map((e) => [e.id, e]))
  const seen = new Set<string>()
  const out = SYMBOL_PACK_GROUP_DEFS.map((g) => {
    const items = g.ids.map((id) => {
      const entry = byId.get(id)
      if (!entry) throw new Error(`symbolPackGroupedItems: 组「${g.title}」引用了不存在的图元 ${id}`)
      if (seen.has(id)) throw new Error(`symbolPackGroupedItems: 图元 ${id} 出现在多个组`)
      seen.add(id)
      return {
        id: entry.id,
        title: entry.title,
        type: 'svg',
        thumbnail: entry.thumbnail,
        svg: entry.svg,
        props: {
          '--mt-hp-line': { title: '线色', type: 'color', val: '#8A939D' },
          '--mt-hp-static': { title: '填充色', type: 'color', val: '#5B6570' },
        },
      } as ILeftAsideConfigItemPublic
    })
    return { title: g.title, items }
  })
  const missing = allPackEntries().filter((e) => !seen.has(e.id)).map((e) => e.id)
  if (missing.length) throw new Error(`symbolPackGroupedItems: 有图元未分组：${missing.join(', ')}`)
  return out
}
