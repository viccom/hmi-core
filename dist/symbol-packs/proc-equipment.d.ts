import { ILeftAsideConfigItemPublic } from '../components/mt-edit/store/types';
export interface SymbolPackEntry {
    /** hp- 前缀 id（与 ah-* 自研图元隔离） */
    id: string;
    /** 中文名 */
    title: string;
    /** 缩略图 data URI（data 文档内 CSS 变量不继承宿主 → 恒 fallback 灰阶） */
    thumbnail: string;
    /** 完整 SVG（100x100 显示框 + 几何 viewBox） */
    svg: string;
}
export declare const PROC_EQUIPMENT_PACK: SymbolPackEntry[];
/** 组装为 leftAsideStore.registerConfig 形态（props 留空 = 纯图形，色值走主题变量） */
export declare function procEquipmentItems(): ILeftAsideConfigItemPublic[];
