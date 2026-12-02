/**
 * 第三方图元包聚合出口（批次 F4）
 *
 * 数据来源与许可（详见 CHANGES.md「第三方图元资产」）：
 *   - proc-equipment.ts：frangoteam/FUXA（MIT），112 个工艺设备图元，id 前缀 hp-
 *   - pid-instrument.ts：Consigne-Studio/pid-symbols（MIT），30 个 P&ID 符号，id 前缀 pi-
 *
 * 消费方式（推荐，批次 F5 起）：宿主在挂载时调
 *   symbolPackGroupedItems().forEach(g => leftAsideStore.registerConfig(g.title, g.items))
 * 即按设备语义分成 10 组注册（泵类/压缩机与风机/阀门/换热器/储罐与塔器/分离与干燥/
 * 搅拌与输送/管件与管线/仪表与变送器/动力与辅件）——两个来源的同类设备合并到同一组。
 *
 * 旧的平铺注册（两包各一组）仍可用，但用户反馈无法按类别查找，故不再推荐：
 *   leftAsideStore.registerConfig('工艺设备(扩容)', procEquipmentPackItems())
 *   leftAsideStore.registerConfig('P&ID 仪表', pidInstrumentPackItems())
 */
import type { ILeftAsideConfigItemPublic } from '../../components/mt-edit/store/types'
import { procEquipmentItems, PROC_EQUIPMENT_PACK } from './proc-equipment'
import { pidInstrumentItems, PID_INSTRUMENT_PACK } from './pid-instrument'
import { SYMBOL_PACK_GROUP_DEFS, symbolPackGroupedItems } from './groups'

export { PROC_EQUIPMENT_PACK, procEquipmentItems }
export { PID_INSTRUMENT_PACK, pidInstrumentItems }
export type { SymbolPackEntry } from './proc-equipment'
export { SYMBOL_PACK_GROUP_DEFS, symbolPackGroupedItems }
export type { SymbolPackGroup } from './groups'

/** 工艺设备（扩容）组：112 个 FUXA 图元 */
export function procEquipmentPackItems(): ILeftAsideConfigItemPublic[] {
  return procEquipmentItems()
}

/** P&ID 仪表组：30 个 Consigne 符号 */
export function pidInstrumentPackItems(): ILeftAsideConfigItemPublic[] {
  return pidInstrumentItems()
}

/** 图元包总数（测试/门禁用） */
export const SYMBOL_PACK_TOTAL = PROC_EQUIPMENT_PACK.length + PID_INSTRUMENT_PACK.length
