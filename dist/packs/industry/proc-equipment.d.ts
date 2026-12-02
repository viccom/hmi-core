import { ILeftAsideConfigItemPublic } from '../../components/mt-edit/store/types';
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
/** 组装为 leftAsideStore.registerConfig 形态。
 *  可改色：`--` 开头的 prop 经 genDomPropstr 写入 <use style>，再继承进 symbol——
 *  用户可在属性面板改色，也可绑定（bind_attr: props.--mt-hp-line.val）做报警变色。 */
export declare function procEquipmentItems(): ILeftAsideConfigItemPublic[];
