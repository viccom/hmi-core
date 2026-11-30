import { IDoneJson } from '../../../store/types';
type SelectItemSettingProps = {
    itemJson: IDoneJson | undefined;
    doneJson: IDoneJson[];
};
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: {
        deviceBind?(_: {
            item: IDoneJson;
        }): any;
    };
    refs: {};
    rootEl: any;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<SelectItemSettingProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:itemJson": (...args: any[]) => void;
    addHistory: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<SelectItemSettingProps> & Readonly<{
    "onUpdate:itemJson"?: (...args: any[]) => any;
    onAddHistory?: (...args: any[]) => any;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
