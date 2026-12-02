/// <reference types="vite/client" />

// 3D vendor（里程碑 B2）：Meteor3D 是 JS/SFC——内核不为其补 d.ts（升级重放纪律），
// 这里一次性声明「任意 .vue 默认导出组件」消 TS7016；vendor 面向内核的类型化入口在
// src/scene3d/ 的 B1 契约文件里。
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const component: DefineComponent<Record<string, never>, Record<string, never>, any>
  export default component
}
