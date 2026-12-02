/**
 * `@iotgit/hmi-core/packs/industry` —— 行业图元包子入口（五问约束 A1，2026-12-02）
 *
 * 定位（`docs/plans/2026-12-02-3d-2d-visual-coherence.md` §0.2）：
 * 工艺设备 / P&ID 仪表是**行业资产**，不是通用内核能力——换行业（楼宇/能源/轨交）时
 * 应新增一个资产包，而不是改内核。因此这些符号从默认出口 `@iotgit/hmi-core` 移除，
 * 由需要它们的宿主显式 import 本子入口：
 *
 * ```ts
 * import { symbolPackGroupedItems } from '@iotgit/hmi-core/packs/industry'
 * symbolPackGroupedItems().forEach(g => leftAsideStore.registerConfig(g.title, g.items))
 * ```
 *
 * **不要在这里引入任何样式副作用**（animate.css / uno / sprite 都在默认入口）：
 * 子入口只导出纯数据与注册函数；使用它的宿主必然同时 import 默认入口。
 *
 * 数据来源与许可：FUXA（MIT）112 + Consigne（MIT）30，见 CHANGES.md「第三方图元资产」。
 */
export {
  procEquipmentPackItems,
  pidInstrumentPackItems,
  symbolPackGroupedItems,
  SYMBOL_PACK_TOTAL,
  SYMBOL_PACK_GROUP_DEFS,
  PROC_EQUIPMENT_PACK,
  PID_INSTRUMENT_PACK,
  procEquipmentItems,
  pidInstrumentItems,
} from './industry/index'
export type {
  SymbolPackGroup,
  SymbolPackEntry,
} from './industry/index'
