/**
 * 内置 vue 图元全局注册
 *
 * hmi-core 修复（0.3.1 → 0.6.x 行为差异）：这 5 个图元是库内置的（configStore.sysComponent
 * 里 type='vue'），渲染走 render-item 的 `<component :is="tag">`，必须有同名全局组件。
 *
 * 0.3.1 的实现依赖 demo 的 main.ts 手动 app.component，库消费方（hmi-studio 等）不会自己
 * 注册——缺此步时 text-vue/card-vue/now-time-vue/kv-vue/sys-button-vue 渲染为空。
 * maotu 0.6.x 在预览/编辑组件内按 tag 命中动态注册；此处等价，注册集合固定且幂等。
 */
import type { App } from 'vue'
import TextVue from './text-vue/index.vue'
import CardVue from './card-vue/index.vue'
import NowTimeVue from './now-time-vue/index.vue'
import KvVue from './kv-vue/index.vue'
import SysButtonVue from './sys-button-vue/index.vue'

const BUILTIN_VUE_SYMBOLS: Array<[string, unknown]> = [
  ['text-vue', TextVue],
  ['card-vue', CardVue],
  ['now-time-vue', NowTimeVue],
  ['kv-vue', KvVue],
  ['sys-button-vue', SysButtonVue],
]

const registered = new WeakSet<App>()

/** 幂等注册（同一 app 只注册一次） */
export function registerBuiltinVueSymbols(app: App): void {
  if (registered.has(app)) return
  registered.add(app)
  for (const [name, comp] of BUILTIN_VUE_SYMBOLS) {
    app.component(name, comp as never)
  }
}
