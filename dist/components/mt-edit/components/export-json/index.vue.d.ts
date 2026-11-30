import { IDoneJson, IGlobalStoreCanvasCfg, IGlobalStoreGridCfg } from '../../store/types';
type ExportProps = {
    doneJson: IDoneJson[];
    canvasCfg: IGlobalStoreCanvasCfg;
    gridCfg: IGlobalStoreGridCfg;
    /** 页级事件 / 事件流（审查 M2：与保存路径同一实现，不再丢失） */
    eventList?: unknown[];
    eventFlow?: unknown[];
};
declare const _default: import('vue').DefineComponent<ExportProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<ExportProps> & Readonly<{}>, {
    eventFlow: unknown[];
    eventList: unknown[];
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
export default _default;
