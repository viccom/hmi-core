import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createApp, h, nextTick, ref, type App } from 'vue'
import { defineComponent } from 'vue'

vi.mock('vue3-ace-editor', () => ({
  VAceEditor: defineComponent({ props: { value: String }, render() { return h('textarea', { value: this.value }) } }),
}))

import MtEdit from '../src/components/mt-edit/index.vue'
import type { IDoneJson } from '../src/compat/compat-types'

/**
 * 子代理审查（2026-12-02，中危 2）的回归测试：主题只能有一个事实源。
 *
 * 修复前：header/left-aside/pattern-grid 各自 `useDark({ selector:'#mt-edit' })`，
 * 跟随**操作系统**并写 `vueuse-color-scheme`；宿主传 useThemeToggle=false 只隐藏按钮，
 * 系统浅色 + 宿主深色时编辑器被切成浅色（与宿主相反）。
 * 修复后：受控模式（useThemeToggle=false）只读宿主 `html.dark`，不读系统、不写 storage。
 */
const canvasCfg = () => ({
  width: 800, height: 600, scale: 1, color: '#fff', img: '', guide: false, adsorp: false,
  adsorp_diff: 3, transform_origin: { x: 0, y: 0 }, drag_offset: { x: 0, y: 0 },
})
const gridCfg = () => ({ enabled: false, align: false, size: 10 })
const item = (id: string): IDoneJson => ({
  id, title: id, type: 'vue', tag: 'text-vue',
  binfo: { left: 10, top: 10, width: 50, height: 20, angle: 0 },
  props: { text: id, fill: '#000' },
  resize: true, rotate: true, lock: false, active: false, hide: false,
  common_animations: { val: '', delay: '', speed: '', repeat: '' },
  events: [], ports: [],
} as unknown as IDoneJson)
const exportDoc = (json: IDoneJson[]) => ({
  name: 'n', canvasCfg: canvasCfg(), gridCfg: gridCfg(), json, eventList: [], eventFlow: [],
})

/** 可控的 prefers-color-scheme；返回 setter */
const stubMatchMedia = (dark: boolean) => {
  let current = dark
  const listeners = new Set<(e: { matches: boolean }) => void>()
  vi.stubGlobal('matchMedia', (query: string) => ({
    get matches() { return query.includes('dark') ? current : !current },
    media: query,
    addEventListener: (_: string, cb: (e: { matches: boolean }) => void) => listeners.add(cb),
    removeEventListener: (_: string, cb: (e: { matches: boolean }) => void) => listeners.delete(cb),
    addListener: (cb: (e: { matches: boolean }) => void) => listeners.add(cb),
    removeListener: (cb: (e: { matches: boolean }) => void) => listeners.delete(cb),
    dispatchEvent: () => true,
    onchange: null,
  }))
  return (v: boolean) => { current = v; listeners.forEach((cb) => cb({ matches: v })) }
}

let app: App | undefined
let host: HTMLElement | undefined
beforeEach(() => {
  if (!('ResizeObserver' in window)) vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} })
  localStorage.removeItem('mt-color-scheme')
  localStorage.removeItem('vueuse-color-scheme')
  document.documentElement.classList.remove('dark')
})
afterEach(() => {
  try { app?.unmount() } catch { /* 已卸载 */ }
  app = undefined; host?.remove(); host = undefined
  vi.unstubAllGlobals(); vi.restoreAllMocks()
  localStorage.removeItem('mt-color-scheme')
  localStorage.removeItem('vueuse-color-scheme')
  document.documentElement.classList.remove('dark')
})

async function mountEdit(props: Record<string, unknown>) {
  const editor = ref<{ setImportJson: (d: unknown) => boolean }>()
  app = createApp({ render: () => h(MtEdit as never, { ref: editor, ...props } as never) })
  host = document.createElement('div')
  document.body.appendChild(host)
  app.mount(host)
  await nextTick()
  editor.value!.setImportJson(exportDoc([item('a')]))
  await nextTick(); await nextTick()
  return host.querySelector('#mt-edit') as HTMLElement
}

describe('受控模式（useThemeToggle=false）：只跟宿主 html.dark', () => {
  it('宿主深色 + 系统浅色 → 编辑器深色', async () => {
    stubMatchMedia(false)
    document.documentElement.classList.add('dark')
    const root = await mountEdit({ useThemeToggle: false })
    expect(root.classList.contains('dark'), '#mt-edit 应跟随 html.dark').toBe(true)
  })

  it('宿主浅色 + 系统深色 → 编辑器浅色（不再跟随系统）', async () => {
    stubMatchMedia(true)
    const root = await mountEdit({ useThemeToggle: false })
    expect(root.classList.contains('dark'), '受控模式不应被系统深色带跑').toBe(false)
  })

  it('受控模式不写任何主题 storage', async () => {
    stubMatchMedia(true)
    await mountEdit({ useThemeToggle: false })
    expect(localStorage.getItem('vueuse-color-scheme')).toBeNull()
    expect(localStorage.getItem('mt-color-scheme')).toBeNull()
  })
})

describe('非受控模式（默认 useThemeToggle=true）：auto 跟系统 + 按钮可切', () => {
  it('系统深色 → 编辑器深色；点切换按钮 → 存 light 并退出深色', async () => {
    stubMatchMedia(true)
    const root = await mountEdit({})
    expect(root.classList.contains('dark')).toBe(true)
    const btn = host!.querySelector('.el-icon[title="切换到日间模式"]') as HTMLElement
    expect(btn, '应有主题切换按钮').not.toBeNull()
    btn.click()
    await nextTick()
    expect(localStorage.getItem('mt-color-scheme')).toBe('light')
    expect(root.classList.contains('dark')).toBe(false)
  })
})
