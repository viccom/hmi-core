import { IExportJson } from './components/types';
type MtEditProps = {
    useThumbnail?: boolean;
    /** 隐藏自带主题切换按钮（hmi-studio 用自有主题链，须传 false 防双源分叉） */
    useThemeToggle?: boolean;
    /** 隐藏自带全屏按钮 */
    useFullScreen?: boolean;
    /** 设备树（喂给右侧绑定面板；当前内置面板未实现，仅透传给 #deviceBind 上下文） */
    deviceInfo?: IDeviceInfo[];
    /** 组合编辑模式（0.6.x） */
    groupEditMode?: boolean;
    /**
     * 图库分组展示名覆盖（五问 A2）：`{ 逻辑键: 展示名 }`。
     * 数据键永不受影响——换语言/改品牌名只改这里；未覆盖的键回退 core 的 zh-CN 默认包。
     */
    groupLabels?: Record<string, string>;
};
export interface IDeviceInfo {
    label: string;
    value: string;
    children?: IDeviceInfo[];
}
declare function __VLS_template(): any;
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<MtEditProps, {
    setImportJson: (exportJson: IExportJson) => boolean;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    onHelpClick: (...args: any[]) => void;
    onPreviewClick: (...args: any[]) => void;
    onReturnClick: (...args: any[]) => void;
    onSaveClick: (...args: any[]) => void;
    onThumbnailClick: (...args: any[]) => void;
    onItemResizeDone: (...args: any[]) => void;
    canvasChange: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<MtEditProps> & Readonly<{
    onOnHelpClick?: (...args: any[]) => any;
    onOnPreviewClick?: (...args: any[]) => any;
    onOnReturnClick?: (...args: any[]) => any;
    onOnSaveClick?: (...args: any[]) => any;
    onOnThumbnailClick?: (...args: any[]) => any;
    onOnItemResizeDone?: (...args: any[]) => any;
    onCanvasChange?: (...args: any[]) => any;
}>, {
    useThumbnail: boolean;
    useThemeToggle: boolean;
    useFullScreen: boolean;
    groupLabels: Record<string, string>;
    deviceInfo: IDeviceInfo[];
    groupEditMode: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, any, any>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
