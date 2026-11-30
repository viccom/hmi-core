import { IDoneJson } from '../../store/types';
type DoneTree = {
    doneJson: IDoneJson[];
    selectedItemsId: string[];
};
declare const _default: import('vue').DefineComponent<DoneTree, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    updateSelectedItemsId: (...args: any[]) => void;
    updateSelectedIdHide: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<DoneTree> & Readonly<{
    onUpdateSelectedItemsId?: (...args: any[]) => any;
    onUpdateSelectedIdHide?: (...args: any[]) => any;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
export default _default;
