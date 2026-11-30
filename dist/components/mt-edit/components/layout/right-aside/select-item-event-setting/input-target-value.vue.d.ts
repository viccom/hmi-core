import { ILeftAsideConfigItemPublicPropsType } from '../../../../store/types';
type InputTargetValue = {
    formType: ILeftAsideConfigItemPublicPropsType | '';
    options?: {
        label: string;
        value: any;
    }[];
};
declare const _default: import('vue').DefineComponent<InputTargetValue, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<InputTargetValue> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
export default _default;
