import { nextTick } from 'vue';
import { IExportJson } from '../mt-edit/components/types';
/**
 * mode（审查 H4，review-2026-12-01）：
 * - `live`（缺省）：完整运行页——执行页级事件/动作/定时器/动画，注册 window 全局句柄；
 * - `thumbnail`：只渲染。给列表页缩略图等场景用——不执行任何画面脚本、不启动定时器与动画、
 *   不注册全局句柄、图元事件为空操作。此前缩略图也走完整逻辑：用户只是打开画面列表，
 *   每张可见卡片的挂载脚本/定时器就会跑，同页十几个实例还会互相覆盖全局句柄。
 */
type MtPreviewMode = 'live' | 'thumbnail';
type MtPreviewProps = {
    exportJson?: IExportJson;
    canZoom?: boolean;
    canDrag?: boolean;
    showPopover?: boolean;
    mode?: MtPreviewMode;
    /**
     * 五问 A4：是否把脚本句柄注册到 window（$setItemAttrByID/$mtElMessage/…）。
     * 默认 true（maotu 兼容契约）；false = 退出宿主 window 命名空间，脚本 API 走
     * 组件实例 expose（setItemAttrByID/getItemAttrByID/compareVal/runActionsForEvent）。
     */
    exposeGlobals?: boolean;
    /** 五问 A4：是否向宿主 app 注册内置图元组件；默认 true（maotu 兼容） */
    registerBuiltins?: boolean;
};
declare const _default: import('vue').DefineComponent<MtPreviewProps, {
    setItemAttrByID: (id: string, key: string, val: any) => Promise<unknown>;
    setItemAttrByIDAsync: (id: string, key: string, val: any) => void;
    setImportJson: (exportJson: IExportJson) => boolean;
    setItemAttrs: (info: {
        id: string;
        key: string;
        val: any;
    }[]) => void;
    setDevicePointByID: (bindId: string, val: unknown) => import('../../data-plane/bindings').PointWriteResult;
    getItemAttrByID: (id: string, key: string, _val?: any) => unknown;
    compareVal: (val1: unknown, operator: string, val2: unknown) => boolean;
    runActionsForEvent: (itemId: string, eventId: string) => void;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    onAction: (...args: any[]) => void;
    onEventCallBack: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<MtPreviewProps> & Readonly<{
    onOnAction?: (...args: any[]) => any;
    onOnEventCallBack?: (...args: any[]) => any;
}>, {
    mode: MtPreviewMode;
    showPopover: boolean;
    registerBuiltins: boolean;
    canZoom: boolean;
    canDrag: boolean;
    exposeGlobals: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {
    elScrollbarRef: {
        $: import('vue').ComponentInternalInstance;
        $data: {};
        $props: {
            readonly distance?: number;
            readonly height?: number | string;
            readonly maxHeight?: number | string;
            readonly native?: boolean;
            readonly wrapStyle?: import('vue').StyleValue;
            readonly wrapClass?: import('element-plus/es/utils/typescript.mjs').ClassValue;
            readonly viewClass?: import('element-plus/es/utils/typescript.mjs').ClassValue;
            readonly viewStyle?: import('vue').StyleValue;
            readonly noresize?: boolean;
            readonly tag?: keyof HTMLElementTagNameMap | (string & {});
            readonly always?: boolean;
            readonly mask?: boolean | import('element-plus').ScrollbarDirection;
            readonly minSize?: number;
            readonly tabindex?: number | string;
            readonly id?: string;
            readonly role?: string;
            readonly ariaLabel?: string;
            readonly ariaOrientation?: "horizontal" | "vertical" | "undefined";
            readonly onScroll?: ((args_0: {
                scrollTop: number;
                scrollLeft: number;
            }) => any) | undefined;
            readonly "onEnd-reached"?: ((direction: import('element-plus').ScrollbarDirection) => any) | undefined;
        } & import('vue').VNodeProps & import('vue').AllowedComponentProps & import('vue').ComponentCustomProps;
        $attrs: import('vue').Attrs;
        $refs: {
            [x: string]: unknown;
        };
        $slots: Readonly<{
            [name: string]: import('vue').Slot<any>;
        }>;
        $root: import('vue').ComponentPublicInstance | null;
        $parent: import('vue').ComponentPublicInstance | null;
        $host: Element | null;
        $emit: ((event: "scroll", args_0: {
            scrollTop: number;
            scrollLeft: number;
        }) => void) & ((event: "end-reached", direction: import('element-plus').ScrollbarDirection) => void);
        $el: any;
        $options: import('vue').ComponentOptionsBase<Readonly<import('element-plus').ScrollbarProps> & Readonly<{
            onScroll?: ((args_0: {
                scrollTop: number;
                scrollLeft: number;
            }) => any) | undefined;
            "onEnd-reached"?: ((direction: import('element-plus').ScrollbarDirection) => any) | undefined;
        }>, {
            wrapRef: import('vue').Ref<HTMLDivElement | undefined, HTMLDivElement | undefined>;
            update: () => void;
            scrollTo: {
                (xCord: number, yCord?: number): void;
                (options: ScrollToOptions): void;
            };
            setScrollTop: (value: number) => void;
            setScrollLeft: (value: number) => void;
            handleScroll: () => void;
        }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
            scroll: (args_0: {
                scrollTop: number;
                scrollLeft: number;
            }) => void;
            "end-reached": (direction: import('element-plus').ScrollbarDirection) => void;
        }, string, {
            tabindex: string | number;
            height: string | number;
            mask: boolean | import('element-plus').ScrollbarDirection;
            maxHeight: string | number;
            tag: (string & {}) | keyof HTMLElementTagNameMap;
            distance: number;
            wrapStyle: string | false | import('vue').CSSProperties | import('vue').StyleValue[] | null;
            wrapClass: string | false | Record<string, any> | import('element-plus/es/utils/typescript.mjs').ClassValue[] | null;
            viewClass: string | false | Record<string, any> | import('element-plus/es/utils/typescript.mjs').ClassValue[] | null;
            viewStyle: string | false | import('vue').CSSProperties | import('vue').StyleValue[] | null;
            minSize: number;
        }, {}, string, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, import('vue').ComponentProvideOptions> & {
            beforeCreate?: (() => void) | (() => void)[];
            created?: (() => void) | (() => void)[];
            beforeMount?: (() => void) | (() => void)[];
            mounted?: (() => void) | (() => void)[];
            beforeUpdate?: (() => void) | (() => void)[];
            updated?: (() => void) | (() => void)[];
            activated?: (() => void) | (() => void)[];
            deactivated?: (() => void) | (() => void)[];
            beforeDestroy?: (() => void) | (() => void)[];
            beforeUnmount?: (() => void) | (() => void)[];
            destroyed?: (() => void) | (() => void)[];
            unmounted?: (() => void) | (() => void)[];
            renderTracked?: ((e: import('vue').DebuggerEvent) => void) | ((e: import('vue').DebuggerEvent) => void)[];
            renderTriggered?: ((e: import('vue').DebuggerEvent) => void) | ((e: import('vue').DebuggerEvent) => void)[];
            errorCaptured?: ((err: unknown, instance: import('vue').ComponentPublicInstance | null, info: string) => boolean | void) | ((err: unknown, instance: import('vue').ComponentPublicInstance | null, info: string) => boolean | void)[];
        };
        $forceUpdate: () => void;
        $nextTick: typeof nextTick;
        $watch<T extends string | ((...args: any) => any)>(source: T, cb: T extends (...args: any) => infer R ? (...args: [R, R, import('@vue/reactivity').OnCleanup]) => any : (...args: [any, any, import('@vue/reactivity').OnCleanup]) => any, options?: import('vue').WatchOptions): import('vue').WatchStopHandle;
    } & Readonly<{
        tabindex: string | number;
        height: string | number;
        mask: boolean | import('element-plus').ScrollbarDirection;
        maxHeight: string | number;
        tag: (string & {}) | keyof HTMLElementTagNameMap;
        distance: number;
        wrapStyle: string | false | import('vue').CSSProperties | import('vue').StyleValue[] | null;
        wrapClass: string | false | Record<string, any> | import('element-plus/es/utils/typescript.mjs').ClassValue[] | null;
        viewClass: string | false | Record<string, any> | import('element-plus/es/utils/typescript.mjs').ClassValue[] | null;
        viewStyle: string | false | import('vue').CSSProperties | import('vue').StyleValue[] | null;
        minSize: number;
    }> & Omit<Readonly<import('element-plus').ScrollbarProps> & Readonly<{
        onScroll?: ((args_0: {
            scrollTop: number;
            scrollLeft: number;
        }) => any) | undefined;
        "onEnd-reached"?: ((direction: import('element-plus').ScrollbarDirection) => any) | undefined;
    }>, "height" | "mask" | "tabindex" | "tag" | "distance" | "maxHeight" | "wrapStyle" | "wrapClass" | "viewClass" | "viewStyle" | "minSize" | "wrapRef" | "update" | "scrollTo" | "setScrollTop" | "setScrollLeft" | "handleScroll"> & {
        wrapRef: HTMLDivElement;
        update: () => void;
        scrollTo: {
            (xCord: number, yCord?: number): void;
            (options: ScrollToOptions): void;
        };
        setScrollTop: (value: number) => void;
        setScrollLeft: (value: number) => void;
        handleScroll: () => void;
    } & {} & import('vue').ComponentCustomProperties & {} & {
        $slots: {
            default?: (props: {}) => any;
        };
    };
    canvasAreaRef: HTMLDivElement;
    dragCanvasRef: import('vue').CreateComponentPublicInstanceWithMixins<Readonly<{
        scaleRatio: number;
    }> & Readonly<{
        onDragCanvasMouseDown?: (...args: any[]) => any;
        onDragCanvasMouseMove?: (...args: any[]) => any;
        onDragCanvasMouseUp?: (...args: any[]) => any;
    }>, {
        onMouseDown: (de: import('../..').MouseTouchEvent) => void;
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
        onMouseDown: (de: import('../..').MouseTouchEvent) => void;
    }, {}, {}, {}, {
        scaleRatio: number;
    }>;
}, HTMLDivElement>;
export default _default;
