import { RichDeviceNode } from '../device-tree-types';
import { SceneDoc } from '../scene-doc';
type __VLS_Props = {
    /** 当前场景文档（响应式；面板只读它算列表，改动通过事件上抛） */
    doc: SceneDoc;
    /** 当前选中的对象 bid（空 = 未选中，不能新增） */
    selectedBid?: string;
    /** 选中对象名（展示用） */
    selectedName?: string;
    /** 选中对象是否有动画（决定 animationSpeed 是否可选） */
    hasAnimation?: boolean;
    /** [B2] 宿主设备树提供者（rs-iot 在线设备；后端能力注入，内核不做 IO） */
    deviceTree?: () => Promise<RichDeviceNode[]>;
};
declare const _default: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    "update-doc": (doc: SceneDoc) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onUpdate-doc"?: (doc: SceneDoc) => any;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
export default _default;
