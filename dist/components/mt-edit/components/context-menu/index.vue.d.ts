import { IContextMenuDetail } from '../../store/types';
type ContextMenuProps = {
    menuInfo: IContextMenuDetail;
    show: boolean;
};
declare const _default: import('vue').DefineComponent<ContextMenuProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    onContextMenuClick: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<ContextMenuProps> & Readonly<{
    onOnContextMenuClick?: (...args: any[]) => any;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    contextMenuRef: HTMLUListElement;
}, HTMLUListElement>;
export default _default;
