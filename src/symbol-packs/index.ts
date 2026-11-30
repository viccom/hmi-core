/**
 * 第三方图元包聚合出口（批次 F4）
 *
 * 数据来源与许可（详见 CHANGES.md「第三方图元资产」）：
 *   - proc-equipment.ts：frangoteam/FUXA（MIT），112 个工艺设备图元，id 前缀 hp-
 *   - pid-instrument.ts：Consigne-Studio/pid-symbols（MIT），30 个 P&ID 符号，id 前缀 pi-
 *
 * 消费方式：宿主（hmi-studio / hmi-studio-v2）在挂载时调
 *   leftAsideStore.registerConfig('工艺设备(扩容)', procEquipmentPackItems())
 *   leftAsideStore.registerConfig('P&ID 仪表', pidInstrumentPackItems())
 * 注册即出现在左面板，拖入后走既有 svg 图元渲染链路（symbol_str 随文档保存）。
 */
import type { ILeftAsideConfigItemPublic } from '../components/mt-edit/store/types'
import { procEquipmentItems, PROC_EQUIPMENT_PACK } from './proc-equipment'
import { pidInstrumentItems, PID_INSTRUMENT_PACK } from './pid-instrument'

export { PROC_EQUIPMENT_PACK, procEquipmentItems }
export { PID_INSTRUMENT_PACK, pidInstrumentItems }
export type { SymbolPackEntry } from './proc-equipment'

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
