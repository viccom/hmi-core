/**
 * vendor JS 模块声明（里程碑 B2）——Meteor3D 是 JS/SFC，不补 d.ts（升级重放纪律）。
 * 作用域只覆盖本目录。`*.vue` 的全局声明只有一个来源：`src/env.d.ts`（strict 程序经
 * tsconfig.strict.json 的 include 带入；此处原有的重复声明于 2026-12-03 去重）。
 */
declare module '*editorStore.js' {
  export function useEditorStore(): any
  export const allowPartialSave: boolean
}
declare module '*sceneService.js' {
  export function setSceneServiceBridge(bridge: unknown): void
  export function saveInitialView(sceneId: string, view: unknown): Promise<unknown>
  export function uploadSceneThumbnail(): Promise<never>
}
