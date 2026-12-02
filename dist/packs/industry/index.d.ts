import { ILeftAsideConfigItemPublic } from '../../components/mt-edit/store/types';
import { procEquipmentItems, PROC_EQUIPMENT_PACK } from './proc-equipment';
import { pidInstrumentItems, PID_INSTRUMENT_PACK } from './pid-instrument';
import { SYMBOL_PACK_GROUP_DEFS, symbolPackGroupedItems } from './groups';
export { PROC_EQUIPMENT_PACK, procEquipmentItems };
export { PID_INSTRUMENT_PACK, pidInstrumentItems };
export type { SymbolPackEntry } from './proc-equipment';
export { SYMBOL_PACK_GROUP_DEFS, symbolPackGroupedItems };
export type { SymbolPackGroup } from './groups';
/** 工艺设备（扩容）组：112 个 FUXA 图元 */
export declare function procEquipmentPackItems(): ILeftAsideConfigItemPublic[];
/** P&ID 仪表组：30 个 Consigne 符号 */
export declare function pidInstrumentPackItems(): ILeftAsideConfigItemPublic[];
/** 图元包总数（测试/门禁用） */
export declare const SYMBOL_PACK_TOTAL: number;
