import { SceneStoreAdapter } from '../store-adapter';
import { SceneDoc } from '../scene-doc';
import { ViewerSceneManagerLike } from '../viewer-effects';
type MtSceneViewerProps = {
    sceneId: string;
    storeAdapter: SceneStoreAdapter;
    /** 宿主已加载的文档（提供后跳过内部加载，避免重复 GET） */
    doc?: SceneDoc | null;
};
/**
 * 宿主喂数据入口（与 2D `setDevicePointByID` 同构）：SSE onPoint 调它。
 * 返回应用到的绑定数（宿主可据此更新「订阅 N 点」状态）。
 */
declare function setObjectField(field: string, value: number): number;
/**
 * 注册场景工厂（宿主装配 vendor SceneManager 后调它——vendor 装配依赖 three 环境，
 * 由宿主页面负责 import three 并构建；内核只消费最小面）。
 */
declare function registerSceneManager(sm: ViewerSceneManagerLike): void;
/** 注册加载好的文档（宿主自己 load 后交回；切换文档时清空标签集合） */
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
    registerSceneManager: typeof registerSceneManager;
    setDocument: typeof setDocument;
    getDoc: () => SceneDoc;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    loaded: (doc: SceneDoc) => any;
    "load-error": (message: string) => any;
}, string, import('vue').PublicProps, Readonly<MtSceneViewerProps> & Readonly<{
    onLoaded?: (doc: SceneDoc) => any;
    "onLoad-error"?: (message: string) => any;
}>, {
    doc: SceneDoc | null;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    host: HTMLDivElement;
}, HTMLDivElement>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
