import { IDoneJson, IGlobalStoreCanvasCfg, IGlobalStoreGridCfg } from '../../store/types';
type LineRenderProps = {
    itemJson: IDoneJson;
    canvasCfg: IGlobalStoreCanvasCfg;
    grid: IGlobalStoreGridCfg;
    canvasDom: HTMLElement | null;
    doneJson: IDoneJson[];
    lockState: boolean;
    mode: 'normal' | 'line-edit';
};
declare const _default: import('vue').DefineComponent<LineRenderProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    setIntention: (...args: any[]) => void;
    "update:itemJson": (...args: any[]) => void;
    lineMouseUp: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<LineRenderProps> & Readonly<{
    onSetIntention?: (...args: any[]) => any;
    "onUpdate:itemJson"?: (...args: any[]) => any;
    onLineMouseUp?: (...args: any[]) => any;
}>, {
    mode: "normal" | "line-edit";
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, SVGSVGElement>;
export default _default;
