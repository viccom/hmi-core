import { MouseTouchEvent } from '../../../mt-dzr/utils/types';
import { IDoneJson, IGlobalStoreCanvasCfg, IGlobalStoreGridCfg } from '../../store/types';
type LineRenderProps = {
    itemJson: IDoneJson;
    canvasCfg: IGlobalStoreCanvasCfg;
    grid: IGlobalStoreGridCfg;
    canvasDom: HTMLElement | null;
    mode: 'pen' | 'pencil';
};
declare const _default: import('vue').DefineComponent<LineRenderProps, {
    onMouseDown: (de: MouseTouchEvent, point_index: number, item: {
        x: number;
        y: number;
    }) => void;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    drawLineEnd: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<LineRenderProps> & Readonly<{
    onDrawLineEnd?: (...args: any[]) => any;
}>, {
    mode: "pen" | "pencil";
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, SVGSVGElement>;
export default _default;
