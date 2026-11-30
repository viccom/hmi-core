import { MouseTouchEvent } from '../types';
type SelectedAreaProps = {
    scaleRatio: number;
    targetDom: HTMLElement | null;
};
declare const _default: import('vue').DefineComponent<SelectedAreaProps, {
    onMouseDown: (de: MouseTouchEvent) => void;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    selectedAreaMouseUp: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<SelectedAreaProps> & Readonly<{
    onSelectedAreaMouseUp?: (...args: any[]) => any;
}>, {
    targetDom: HTMLElement | null;
    scaleRatio: number;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
export default _default;
