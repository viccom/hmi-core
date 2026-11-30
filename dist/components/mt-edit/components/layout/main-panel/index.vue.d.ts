import { IDoneJson } from '../../../store/types';
type MainPanelProps = {
    groupEnabled: boolean;
    unGroupEnabled: boolean;
    deleteEnabled: boolean;
    lineAppendEnable?: boolean;
};
declare const _default: import('vue').DefineComponent<MainPanelProps, {
    createGroupItem: () => void;
    onUngroup: () => void;
    onAlignSelected: (type: "left" | "horizontally" | "right" | "top" | "vertically" | "bottom" | "horizontal-distribution" | "vertical-distribution") => void;
    onRedo: () => void;
    onUndo: () => void;
    beginListenerKeyDown: () => void;
    stopListenerKeyDown: () => void;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<MainPanelProps> & Readonly<{}>, {
    lineAppendEnable: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    canvasAreaRef: HTMLDivElement;
    selectedAreaRef: import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
        scaleRatio: number;
        targetDom: HTMLElement | null;
    }> & Readonly<{
        onSelectedAreaMouseUp?: (...args: any[]) => any;
    }>, {
        onMouseDown: (de: import('../../types').MouseTouchEvent) => void;
    }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
        selectedAreaMouseUp: (...args: any[]) => void;
    }, import('vue').PublicProps, {
        targetDom: HTMLElement | null;
        scaleRatio: number;
    }, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {}, HTMLDivElement, import('vue').ComponentProvideOptions, {
        P: {};
        B: {};
        D: {};
        C: {};
        M: {};
        Defaults: {};
    }, Readonly<{
        scaleRatio: number;
        targetDom: HTMLElement | null;
    }> & Readonly<{
        onSelectedAreaMouseUp?: (...args: any[]) => any;
    }>, {
        onMouseDown: (de: import('../../types').MouseTouchEvent) => void;
    }, {}, {}, {}, {
        targetDom: HTMLElement | null;
        scaleRatio: number;
    }>;
    dragCanvasRef: import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
        scaleRatio: number;
    }> & Readonly<{
        onDragCanvasMouseDown?: (...args: any[]) => any;
        onDragCanvasMouseMove?: (...args: any[]) => any;
        onDragCanvasMouseUp?: (...args: any[]) => any;
    }>, {
        onMouseDown: (de: import('../../types').MouseTouchEvent) => void;
    }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
        dragCanvasMouseDown: (...args: any[]) => void;
        dragCanvasMouseMove: (...args: any[]) => void;
        dragCanvasMouseUp: (...args: any[]) => void;
    }, import('vue').PublicProps, {
        scaleRatio: number;
    }, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {}, HTMLDivElement, import('vue').ComponentProvideOptions, {
        P: {};
        B: {};
        D: {};
        C: {};
        M: {};
        Defaults: {};
    }, Readonly<{
        scaleRatio: number;
    }> & Readonly<{
        onDragCanvasMouseDown?: (...args: any[]) => any;
        onDragCanvasMouseMove?: (...args: any[]) => any;
        onDragCanvasMouseUp?: (...args: any[]) => any;
    }>, {
        onMouseDown: (de: import('../../types').MouseTouchEvent) => void;
    }, {}, {}, {}, {
        scaleRatio: number;
    }>;
    dragLineRenderRef: import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
        itemJson: IDoneJson;
        canvasCfg: import('../../../store/types').IGlobalStoreCanvasCfg;
        grid: import('../../../store/types').IGlobalStoreGridCfg;
        canvasDom: HTMLElement | null;
        mode: "pen" | "pencil";
    }> & Readonly<{
        onDrawLineEnd?: (...args: any[]) => any;
    }>, {
        onMouseDown: (de: import('../../../../mt-dzr/utils/types').MouseTouchEvent, point_index: number, item: {
            x: number;
            y: number;
        }) => void;
    }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
        drawLineEnd: (...args: any[]) => void;
    }, import('vue').PublicProps, {
        mode: "pen" | "pencil";
    }, false, {}, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, {}, SVGSVGElement, import('vue').ComponentProvideOptions, {
        P: {};
        B: {};
        D: {};
        C: {};
        M: {};
        Defaults: {};
    }, Readonly<{
        itemJson: IDoneJson;
        canvasCfg: import('../../../store/types').IGlobalStoreCanvasCfg;
        grid: import('../../../store/types').IGlobalStoreGridCfg;
        canvasDom: HTMLElement | null;
        mode: "pen" | "pencil";
    }> & Readonly<{
        onDrawLineEnd?: (...args: any[]) => any;
    }>, {
        onMouseDown: (de: import('../../../../mt-dzr/utils/types').MouseTouchEvent, point_index: number, item: {
            x: number;
            y: number;
        }) => void;
    }, {}, {}, {}, {
        mode: "pen" | "pencil";
    }>;
}, HTMLDivElement>;
export default _default;
