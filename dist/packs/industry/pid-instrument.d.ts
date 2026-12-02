import { ILeftAsideConfigItemPublic } from '../../components/mt-edit/store/types';
export interface SymbolPackEntry {
    id: string;
    title: string;
    thumbnail: string;
    svg: string;
}
export declare const PID_INSTRUMENT_PACK: SymbolPackEntry[];
/** 组装为 leftAsideStore.registerConfig 形态。
 *  可改色：`--` 开头的 prop 经 genDomPropstr 写入 <use style>，再继承进 symbol。 */
export declare function pidInstrumentItems(): ILeftAsideConfigItemPublic[];
