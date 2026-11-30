import { IRealTimeData } from '../../../store/types';
type HeaderPanelProps = {
    leftAside: boolean;
    rightAside: boolean;
    selectedItemsId: string[];
    groupEnabled: boolean;
    unGroupEnabled: boolean;
    alignEnabled: boolean;
    deleteEnabled: boolean;
    lockState: boolean;
    undoEnabled: boolean;
    redoEnabled: boolean;
    realTimeData: IRealTimeData;
    useThumbnail?: boolean;
    /** hmi-core（审查 H3）：隐藏自带主题切换（hmi-studio 传 false 防双主题源） */
    useThemeToggle?: boolean;
    /** hmi-core（审查 H3）：隐藏自带全屏按钮 */
    useFullScreen?: boolean;
};
declare const _default: import('vue').DefineComponent<HeaderPanelProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:leftAside": (...args: any[]) => void;
    "update:rightAside": (...args: any[]) => void;
    onGroupClick: (...args: any[]) => void;
    onUngroupClick: (...args: any[]) => void;
    onDeleteClick: (...args: any[]) => void;
    onExportClick: (...args: any[]) => void;
    onTreeClick: (...args: any[]) => void;
    alignSelected: (...args: any[]) => void;
    "update:lockState": (...args: any[]) => void;
    onHelpClick: (...args: any[]) => void;
    onRedoClick: (...args: any[]) => void;
    onUndoClick: (...args: any[]) => void;
    onImportClick: (...args: any[]) => void;
    onPreviewClick: (...args: any[]) => void;
    onReturnClick: (...args: any[]) => void;
    onSaveClick: (...args: any[]) => void;
    onDrawLineClick: (...args: any[]) => void;
    onThumbnailClick: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<HeaderPanelProps> & Readonly<{
    "onUpdate:leftAside"?: (...args: any[]) => any;
    "onUpdate:rightAside"?: (...args: any[]) => any;
    onOnGroupClick?: (...args: any[]) => any;
    onOnUngroupClick?: (...args: any[]) => any;
    onOnDeleteClick?: (...args: any[]) => any;
    onOnExportClick?: (...args: any[]) => any;
    onOnTreeClick?: (...args: any[]) => any;
    onAlignSelected?: (...args: any[]) => any;
    "onUpdate:lockState"?: (...args: any[]) => any;
    onOnHelpClick?: (...args: any[]) => any;
    onOnRedoClick?: (...args: any[]) => any;
    onOnUndoClick?: (...args: any[]) => any;
    onOnImportClick?: (...args: any[]) => any;
    onOnPreviewClick?: (...args: any[]) => any;
    onOnReturnClick?: (...args: any[]) => any;
    onOnSaveClick?: (...args: any[]) => any;
    onOnDrawLineClick?: (...args: any[]) => any;
    onOnThumbnailClick?: (...args: any[]) => any;
}>, {
    leftAside: boolean;
    rightAside: boolean;
    selectedItemsId: string[];
    useThumbnail: boolean;
    useThemeToggle: boolean;
    useFullScreen: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
export default _default;
