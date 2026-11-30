import { IDzrPropsModelValue } from '../types';
type RotateProps = {
    itemInfo: IDzrPropsModelValue;
    targetDom: HTMLElement | null;
    genId: string;
};
declare const _default: import('vue').DefineComponent<RotateProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:itemInfo": (...args: any[]) => void;
    onRotateDone: (...args: any[]) => void;
    onRotateMove: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<RotateProps> & Readonly<{
    "onUpdate:itemInfo"?: (...args: any[]) => any;
    onOnRotateDone?: (...args: any[]) => any;
    onOnRotateMove?: (...args: any[]) => any;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
export default _default;
