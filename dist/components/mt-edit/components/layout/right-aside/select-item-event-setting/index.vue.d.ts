import { IDoneJson, IDoneJsonEventList } from '../../../../store/types';
type SelectItemEventSettingProps = {
    doneJson: IDoneJson[];
    itemEvents?: IDoneJsonEventList[];
};
declare const _default: import('vue').DefineComponent<SelectItemEventSettingProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:itemEvents": (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<SelectItemEventSettingProps> & Readonly<{
    "onUpdate:itemEvents"?: (...args: any[]) => any;
}>, {
    itemEvents: IDoneJsonEventList[];
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
export default _default;
