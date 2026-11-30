import { IDoneJson, IGlobalStoreCanvasCfg, IGlobalStoreGridCfg } from '../../store/types';
type RenderCoreProps = {
    doneJson: IDoneJson[];
    canvasCfg: IGlobalStoreCanvasCfg;
    gridCfg: IGlobalStoreGridCfg;
    showGhostDom: boolean;
    canvasDom: HTMLElement | null;
    globalLock: boolean;
    preivewMode?: boolean;
    lineAppendEnable?: boolean;
    showPopover?: boolean;
};
declare const _default: import('vue').DefineComponent<RenderCoreProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    onMouseDown: (...args: any[]) => void;
    onItemMove: (...args: any[]) => void;
    onMoveMouseUp: (...args: any[]) => void;
    setIntention: (...args: any[]) => void;
    "update:doneJson": (...args: any[]) => void;
    onItemMouseEnter: (...args: any[]) => void;
    onItemMouseLeave: (...args: any[]) => void;
    onItemResizeDone: (...args: any[]) => void;
    onItemRotateDone: (...args: any[]) => void;
    onItemRightClick: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<RenderCoreProps> & Readonly<{
    onOnMouseDown?: (...args: any[]) => any;
    onOnItemMove?: (...args: any[]) => any;
    onOnMoveMouseUp?: (...args: any[]) => any;
    onSetIntention?: (...args: any[]) => any;
    "onUpdate:doneJson"?: (...args: any[]) => any;
    onOnItemMouseEnter?: (...args: any[]) => any;
    onOnItemMouseLeave?: (...args: any[]) => any;
    onOnItemResizeDone?: (...args: any[]) => any;
    onOnItemRotateDone?: (...args: any[]) => any;
    onOnItemRightClick?: (...args: any[]) => any;
}>, {
    showGhostDom: boolean;
    doneJson: IDoneJson[];
    lineAppendEnable: boolean;
    preivewMode: boolean;
    showPopover: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
export default _default;
