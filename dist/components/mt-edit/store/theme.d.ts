import { ComputedRef, InjectionKey, Ref } from 'vue';
export interface EditorThemeState {
    isDark: ComputedRef<boolean>;
    /** 受控模式下为 no-op（宿主自己切） */
    toggle: () => void;
    /** 受控模式：主题由宿主决定 */
    controlled: boolean;
}
export declare const EDITOR_THEME_KEY: InjectionKey<EditorThemeState>;
/** 子组件读取编辑器主题；脱离 MtEdit 单独使用时退化为「浅色、只读」 */
export declare function useEditorTheme(): EditorThemeState;
/** 宿主主题（Element Plus 约定：`html.dark`）——提供方在 MtEdit 根组件 */
export declare const EDITOR_HOST_DARK: InjectionKey<Ref<boolean>>;
