import { MouseTouchEvent } from '../types';
type DragCanvasProps = {
    scaleRatio: number;
};
declare const _default: import('vue').DefineComponent<DragCanvasProps, {
    onMouseDown: (de: MouseTouchEvent) => void;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    dragCanvasMouseDown: (...args: any[]) => void;
    dragCanvasMouseMove: (...args: any[]) => void;
    dragCanvasMouseUp: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<DragCanvasProps> & Readonly<{
    onDragCanvasMouseDown?: (...args: any[]) => any;
    onDragCanvasMouseMove?: (...args: any[]) => any;
    onDragCanvasMouseUp?: (...args: any[]) => any;
}>, {
    scaleRatio: number;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
export default _default;
