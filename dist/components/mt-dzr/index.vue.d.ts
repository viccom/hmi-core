import { IDzrProps, IDzrPropsModelValue } from './types';
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {}): any;
        default?(_: {}): any;
    };
    refs: {
        dzrRef: HTMLDivElement;
    };
    rootEl: any;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<IDzrProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    mousedown: (...args: any[]) => void;
    onResizeDone: (...args: any[]) => void;
    onResizeMove: (...args: any[]) => void;
    onRotateDone: (...args: any[]) => void;
    onRotateMove: (...args: any[]) => void;
    "update:modelValue": (...args: any[]) => void;
    onItemMove: (...args: any[]) => void;
    moveMouseUp: (...args: any[]) => void;
    onMouseEnter: (...args: any[]) => void;
    onMouseLeave: (...args: any[]) => void;
    onRightClick: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<IDzrProps> & Readonly<{
    onMousedown?: (...args: any[]) => any;
    onOnResizeDone?: (...args: any[]) => any;
    onOnResizeMove?: (...args: any[]) => any;
    onOnRotateDone?: (...args: any[]) => any;
    onOnRotateMove?: (...args: any[]) => any;
    "onUpdate:modelValue"?: (...args: any[]) => any;
    onOnItemMove?: (...args: any[]) => any;
    onMoveMouseUp?: (...args: any[]) => any;
    onOnMouseEnter?: (...args: any[]) => any;
    onOnMouseLeave?: (...args: any[]) => any;
    onOnRightClick?: (...args: any[]) => any;
}>, {
    resize: boolean;
    scaleRatio: number;
    useProportionalScaling: boolean;
    id: string;
    modelValue: IDzrPropsModelValue;
    hide: boolean;
    grid: import('./types').IDzrPropsGrid;
    rotate: boolean;
    lock: boolean;
    active: boolean;
    showGhostDom: boolean;
    disabled: boolean;
    adsorp_diff: {
        x: number;
        y: number;
    };
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    dzrRef: HTMLDivElement;
}, any>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
