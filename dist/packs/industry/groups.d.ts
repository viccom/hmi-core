import { ILeftAsideConfigItemPublic } from '../../components/mt-edit/store/types';
export interface SymbolPackGroup {
    /** 左面板分组标题 */
    title: string;
    /** 组内图元 id（hp-* / pi-*） */
    ids: string[];
}
/** 第三方图元包的语义分组（142 个图元全覆盖，无重复） */
export declare const SYMBOL_PACK_GROUP_DEFS: SymbolPackGroup[];
/**
 * 按语义分组产出可直接注册到 leftAsideStore 的分组条目。
 * 引用了不存在的 id 或有图元未分组时直接抛错（不做静默兜底）。
 */
export declare function symbolPackGroupedItems(): {
    title: string;
    items: ILeftAsideConfigItemPublic[];
}[];
