import { SceneStoreAdapter } from '../store-adapter';
import { SceneDoc } from '../scene-doc';
type MtSceneViewerProps = {
    sceneId: string;
    storeAdapter: SceneStoreAdapter;
};
/** 求值落点：vendor SceneManager 的最小面（避免 import vendor JS 类型） */
type MinimalSceneManager = {
    findObjectByBid(bid: string): unknown;
    highlightManager?: {
        enable(obj: unknown, opts?: Record<string, unknown>): boolean;
        disable(obj: unknown): boolean;
    };
    labelManager?: import('../viewer-effects').ViewerSceneManagerLike['labelManager'];
    animationManager?: import('../viewer-effects').ViewerSceneManagerLike['animationManager'];
};
/**
 * 宿主喂数据入口（与 2D `setDevicePointByID` 同构）：SSE onPoint 调它。
 * 返回应用到的绑定数（宿主可据此更新「订阅 N 点」状态）。
 */
declare function setObjectField(field: string, value: number): number;
/** 告警优先级批量应用（`__prio` 合成点 → 高亮；0 = 关） */
declare function setPrioByDev(prioByDev: ReadonlyMap<string, number>): number;
/**
 * 注册场景工厂（宿主装配 vendor SceneManager 后调它——vendor 装配依赖 three 环境，
 * B3 的 v2 页面负责 import three 并构建；内核只消费最小面）。
 */
declare function registerSceneManager(sm: MinimalSceneManager): void;
/** 注册加载好的文档（B3 的 v2 页面 load 后交回；内核不自己做 IO 以外的校验） */
declare function setDocument(d: SceneDoc): void;
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {}): any;
    };
    refs: {
        host: HTMLDivElement;
    };
    rootEl: HTMLDivElement;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<MtSceneViewerProps, {
    setObjectField: typeof setObjectField;
    setPrioByDev: typeof setPrioByDev;
    registerSceneManager: typeof registerSceneManager;
    setDocument: typeof setDocument;
    getDoc: () => SceneDoc;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<MtSceneViewerProps> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    host: HTMLDivElement;
}, HTMLDivElement>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
