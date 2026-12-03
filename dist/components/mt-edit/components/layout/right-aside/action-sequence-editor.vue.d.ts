import { IPenAction } from '../../../../../data-plane/actions';
type __VLS_Props = {
    actions?: IPenAction[];
    depth?: number;
};
declare const _default: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    "update:actions": (value: IPenAction[]) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onUpdate:actions"?: (value: IPenAction[]) => any;
}>, {
    actions: IPenAction[];
    depth: number;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, HTMLDivElement>;
export default _default;
