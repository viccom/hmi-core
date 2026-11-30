import { IDzrPropsModelValue } from '../types';
type ResizeProps = {
    itemInfo: IDzrPropsModelValue;
    targetDom: HTMLElement | null;
    scaleRatio: number;
    gridAlignSize: number;
    genId: string;
    useProportionalScaling?: boolean;
};
declare const _default: import('vue').DefineComponent<ResizeProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:itemInfo": (...args: any[]) => void;
    onResizeDone: (...args: any[]) => void;
    onResizeMove: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<ResizeProps> & Readonly<{
    "onUpdate:itemInfo"?: (...args: any[]) => any;
    onOnResizeDone?: (...args: any[]) => any;
    onOnResizeMove?: (...args: any[]) => any;
}>, {
    scaleRatio: number;
    gridAlignSize: number;
    useProportionalScaling: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
export default _default;
