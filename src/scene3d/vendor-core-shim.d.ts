/**
 * vendor core JS 模块声明（B2）——vendor 面向内核/宿主的装配入口。
 * 类型化入口在 B1 契约文件；vendor 内部保持 JS 动态形态（升级重放纪律）。
 */
declare module '*/vendor/meteor3d/core/index.js' {
  export const SceneManager: any
  export const PersistenceManager: any
  export const DBManager: any
}
