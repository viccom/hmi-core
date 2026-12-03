/**
 * vendor `window.editor` 总线的内核侧 typed 访问器（审查 P3-1，2026-12-03）。
 *
 * 上游 Meteor3DEditor 的 `Viewport.vue` 在装配完成后写 `window.editor = {...}`，其余 vendor
 * 面板（Toolbar/SceneSettingsPanel…）直接读它。这是**已文档化的 vendor 边界**（PATCHES.md），
 * 内核不改造 vendor 的读写方式；但如果内核自己的组件到处 `(window as unknown as {...})` 强转，
 * 类型与字段约定就会漂移。此处把读取集中成一处：
 *   - 字段声明与 vendor 实际写入面一一对应（只声明内核用到的子集）；
 *   - vendor 未装配（编辑器尚未就绪）时返回 null，不抛、不猜。
 *
 * 非 vue 组件可安全引用（纯 TS，无副作用）。
 */

/** `window.editor.persistenceManager`（vendor PersistenceManager 面，只声明内核调用的方法） */
export interface EditorPersistenceFace {
  saveScene(opts?: { allowIncomplete?: boolean }): Promise<void>
}

/** `window.editor.sceneManager`（内核只用到主题重算入口） */
export interface EditorSceneManagerFace {
  setViewportTheme?: () => void
}

/** `window.editor.dbManager`（存储桥实例；getVersion 为内核自有的真实服务端版本） */
export interface EditorDbManagerFace {
  getVersion?: () => number
}

export interface EditorBus {
  persistenceManager?: EditorPersistenceFace
  sceneManager?: EditorSceneManagerFace
  dbManager?: EditorDbManagerFace
}

/** 读取 vendor 总线；未装配返回 null（调用方按「编辑器未就绪」处理） */
export function getEditorBus(): EditorBus | null {
  return (window as unknown as { editor?: EditorBus }).editor ?? null
}
