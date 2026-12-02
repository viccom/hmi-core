/**
 * 编辑器主题的唯一事实源。
 *
 * 子代理审查（2026-12-02，中危 2）实测：`header-panel`/`left-aside`/`pattern-grid` 三处各自
 * `useDark({ selector:'#mt-edit' })`——vueuse 默认 key（`vueuse-color-scheme`）+ 初值 `auto`，
 * 即**跟随操作系统**并把 `dark` 类写到 `#mt-edit`。宿主传 `useThemeToggle=false` 只隐藏按钮，
 * 并不切断这条链路，于是：
 *   系统浅色 + 宿主深色 → 编辑器被切成浅色（与宿主栏相反）；
 *   系统深色 + 宿主浅色 → 编辑器自行变深色。
 *
 * 现在只有 MtEdit 根组件持有主题状态：
 *  - 受控模式（`useThemeToggle=false`，宿主自有主题链）：只读宿主 `html.dark`，不读系统、
 *    不写 storage；
 *  - 非受控模式（默认）：沿用「auto 跟随系统 + 本地记忆」，key 改为 `mt-color-scheme`
 *    （不再占用 vueuse 的公共 key，避免与宿主互相覆盖）。
 * 子组件通过 inject 读同一个只读状态。
 */
import { computed, inject, type ComputedRef, type InjectionKey, type Ref } from 'vue'

export interface EditorThemeState {
  isDark: ComputedRef<boolean>
  /** 受控模式下为 no-op（宿主自己切） */
  toggle: () => void
  /** 受控模式：主题由宿主决定 */
  controlled: boolean
}

export const EDITOR_THEME_KEY: InjectionKey<EditorThemeState> = Symbol('hmi-core-editor-theme')

/** 子组件读取编辑器主题；脱离 MtEdit 单独使用时退化为「浅色、只读」 */
export function useEditorTheme(): EditorThemeState {
  const injected = inject(EDITOR_THEME_KEY, null)
  if (injected) return injected
  return { isDark: computed(() => false), toggle: () => {}, controlled: true }
}

/** 宿主主题（Element Plus 约定：`html.dark`）——提供方在 MtEdit 根组件 */
export const EDITOR_HOST_DARK: InjectionKey<Ref<boolean>> = Symbol('hmi-core-host-dark')
