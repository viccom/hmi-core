import { IGlobalStoreCanvasCfg, IGlobalStoreGridCfg, IDoneJsonEventList, IDoneJson } from '../store/types';
export type MouseTouchEvent = MouseEvent | TouchEvent;
export interface IExportDoneJson extends Omit<IDoneJson, 'props' | 'symbol'> {
    props: {
        [key: string]: any;
    };
}
export interface IExportJson {
    canvasCfg: IGlobalStoreCanvasCfg;
    gridCfg: IGlobalStoreGridCfg;
    json: IExportDoneJson[];
    /** 页级事件（0.6.x）：mounted 初始化、setItemAttrByID 属性变更监听 */
    eventList?: IDoneJsonEventList[];
    /** 单页预览标识（0.6.x）：非空时 window 全局带后缀 */
    previewSign?: string;
    /** 事件流配置（0.6.x；P1 实现执行器，当前透传）。结构见 maotu 0.6.5 plugins/mt-event-flow/types */
    eventFlow?: Array<{
        id: string;
        name: string;
        flow_cfg: unknown;
    }>;
}
