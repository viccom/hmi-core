import { IDoneJson, IGlobalStoreCanvasCfg, IGlobalStoreGridCfg } from '../../store/types';
type RenderItemProps = {
    itemJson: IDoneJson;
    canvasCfg: IGlobalStoreCanvasCfg;
    grid: IGlobalStoreGridCfg;
    canvasDom: HTMLElement | null;
    doneJson?: IDoneJson[];
    lockState: boolean;
    lineAppendEnable?: boolean;
    /** 缩略图模式（见 render-core）：只影响自走图元是否暂停 */
    thumbnail?: boolean;
};
declare const _default: import('vue').DefineComponent<RenderItemProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    setIntention: (...args: any[]) => void;
    "update:itemJson": (...args: any[]) => void;
    lineMouseUp: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<RenderItemProps> & Readonly<{
    onSetIntention?: (...args: any[]) => any;
    "onUpdate:itemJson"?: (...args: any[]) => any;
    onLineMouseUp?: (...args: any[]) => any;
}>, {
    thumbnail: boolean;
    doneJson: IDoneJson[];
    lineAppendEnable: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
export default _default;
