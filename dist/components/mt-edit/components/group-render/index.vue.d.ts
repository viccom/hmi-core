import { IDoneJson, IGlobalStoreCanvasCfg, IGlobalStoreGridCfg } from '../../store/types';
type GroupRender = {
    itemJson: IDoneJson;
    grid: IGlobalStoreGridCfg;
    canvasCfg: IGlobalStoreCanvasCfg;
    canvasDom: HTMLElement | null;
};
declare const _default: import('vue').DefineComponent<GroupRender, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<GroupRender> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
export default _default;
