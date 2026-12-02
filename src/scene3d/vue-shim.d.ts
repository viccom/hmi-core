/**
 * vendor .vue 类型垫片（里程碑 B2）——Meteor3D 是 JS/SFC，不补 d.ts（升级重放纪律）。
 * strict pass（tsconfig.strict.json）的 types:[] 下也需要此 shim；作用域只覆盖本目录。
 */
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const component: DefineComponent<Record<string, never>, Record<string, never>, any>
  export default component
}
declare module '*editorStore.js' {
  export function useEditorStore(): any
  export const allowPartialSave: boolean
}
declare module '*sceneService.js' {
  export function setSceneServiceBridge(bridge: unknown): void
  export function saveInitialView(sceneId: string, view: unknown): Promise<unknown>
  export function uploadSceneThumbnail(): Promise<never>
}
