import { SceneDoc } from '../scene-doc';
type __VLS_Props = {
    doc: SceneDoc;
    selectedBid?: string;
    selectedName?: string;
};
declare const _default: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    "update-doc": (doc: SceneDoc) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onUpdate-doc"?: (doc: SceneDoc) => any;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
export default _default;
