import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createApp, h, nextTick, type App } from 'vue'
import LeftAside from '../src/components/mt-edit/components/layout/left-aside/index.vue'
import type { ILeftAsideConfigItem } from '../src/components/mt-edit/store/types'

/**
 * 子代理审查（2026-12-02，低7）：搜索只过滤组内条目，不展开分组——
 * 分组折叠时命中项看不见（用户以为搜不到）。修复：搜索期间强制展开（computed，不改用户折叠状态）。
 */
const sym = (id: string, title: string): ILeftAsideConfigItem => ({
  id, title, type: 'svg', svg: '<svg></svg>', props: {},
  common_animations: { val: '', delay: '', speed: '', repeat: '' },
} as unknown as ILeftAsideConfigItem)

let app: App | undefined
let host: HTMLElement | undefined
beforeEach(() => {
  localStorage.clear()
})
afterEach(() => {
  try { app?.unmount() } catch { /* 已卸载 */ }
  app = undefined; host?.remove(); host = undefined
  vi.restoreAllMocks()
})

async function mountAside() {
  const config = new Map<string, ILeftAsideConfigItem[]>([
    ['工艺设备', [sym('pump', '离心泵'), sym('valve', '阀门')]],
    ['系统组件', [sym('line', '连线')]],
  ])
  app = createApp({ render: () => h(LeftAside as never, { leftAsideConfig: config } as never) })
  host = document.createElement('div')
  document.body.appendChild(host)
  app.mount(host)
  await nextTick(); await nextTick()
  return host
}

const expanded = (el: HTMLElement) =>
  [...el.querySelectorAll('.el-collapse-item__header')].map((h) => h.getAttribute('aria-expanded'))

describe('低7 搜索命中的分组自动展开（不改用户折叠状态）', () => {
  it('分组默认折叠（没有 active_names）→ 搜索「泵」后该组展开，可见项出现', async () => {
    const el = await mountAside()
    // 组件会追加「本地文件」组，共 3 组
    expect(expanded(el), '初始应全部折叠').toEqual(['false', 'false', 'false'])
    const input = el.querySelector('input') as HTMLInputElement
    input.value = '泵'
    input.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()
    expect(expanded(el), '搜索期间分组应展开').toEqual(['true', 'true', 'true'])
  })

  it('清空搜索后恢复「用户自己的折叠状态」', async () => {
    const el = await mountAside()
    const input = el.querySelector('input') as HTMLInputElement
    input.value = '泵'
    input.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()
    input.value = ''
    input.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()
    expect(expanded(el), '清空搜索应回到折叠').toEqual(['false', 'false', 'false'])
  })
})
