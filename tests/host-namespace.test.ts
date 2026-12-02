import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createApp, h, nextTick, ref } from 'vue'
import MtPreview from '../src/components/mt-preview/index.vue'
import MtEdit from '../src/components/mt-edit/index.vue'
import { registerBuiltinVueSymbols } from '../src/components/custom-components/register'

/**
 * 五问约束 A4：宿主可退出 window / 全局组件两个命名空间。
 * 默认 true（maotu 兼容）行为由既有 preview-lifecycle 用例守护；这里验证 false 分支。
 */
const doc = () => ({
  name: 'n',
  canvasCfg: { width: 300, height: 300, scale: 1, color: '#fff', img: '', guide: false, adsorp: false, adsorp_diff: 3, transform_origin: { x: 0, y: 0 }, drag_offset: { x: 0, y: 0 } },
  gridCfg: { enabled: false, align: false, size: 10 },
  json: [{ id: 'a', title: 'a', type: 'img', tag: 'a', binfo: { left: 0, top: 0, width: 50, height: 20, angle: 0 }, props: {}, thumbnail: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=', resize: false, rotate: false, lock: false, active: false, hide: false, common_animations: { val: '', delay: '', speed: '', repeat: '' }, events: [], ports: [] }],
  eventList: [], eventFlow: [],
})
const GLOBALS = ['$mtElMessage', '$mtElMessageBox', '$setItemAttrByID', '$getItemAttrByID', '$previewCompareVal', '$mtEventCallBack', '$mtRunActions']

let app: ReturnType<typeof createApp> | undefined
let host: HTMLElement | undefined
beforeEach(() => {
  vi.stubGlobal('requestAnimationFrame', (cb: (t: number) => void) => setTimeout(() => cb(performance.now()), 16))
  vi.stubGlobal('cancelAnimationFrame', (id: number) => clearTimeout(id))
  if (!('ResizeObserver' in window)) vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} })
  for (const g of GLOBALS) delete (window as unknown as Record<string, unknown>)[g]
})
afterEach(() => {
  try { app?.unmount() } catch { /* */ }
  app = undefined; host?.remove(); host = undefined
  vi.unstubAllGlobals(); vi.restoreAllMocks()
})

describe('BUG-2 回归：exposeGlobals=false 挂载时警告一次（指引实例 API）', () => {
  it('挂载产生 console.warn；exposeGlobals=true 不产生', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    // false 分支
    const preview = ref<Record<string, unknown>>()
    app = createApp({ render: () => h(MtPreview as never, { showPopover: false, exportJson: doc(), exposeGlobals: false, ref: preview } as never) })
    host = document.createElement('div'); document.body.appendChild(host)
    app.mount(host)
    await nextTick(); await nextTick()
    expect(warn.mock.calls.some((c) => String(c[0]).includes('exposeGlobals=false'))).toBe(true)
    // true 分支：换新实例（unmount 会清 ownedGlobals）
    app.unmount(); warn.mockClear()
    const preview2 = ref<Record<string, unknown>>()
    app = createApp({ render: () => h(MtPreview as never, { showPopover: false, exportJson: doc(), ref: preview2 } as never) })
    const host2 = document.createElement('div'); document.body.appendChild(host2)
    app.mount(host2)
    await nextTick(); await nextTick()
    expect(warn.mock.calls.some((c) => String(c[0]).includes('exposeGlobals=false'))).toBe(false)
  })
})

describe('MtPreview exposeGlobals=false：退出 window 命名空间，实例 expose 仍可用', () => {
  it('挂载后不注册任何 $ 句柄', async () => {
    const preview = ref<Record<string, unknown>>()
    app = createApp({ render: () => h(MtPreview as never, { showPopover: false, exportJson: doc(), exposeGlobals: false, ref: preview } as never) })
    host = document.createElement('div'); document.body.appendChild(host)
    app.mount(host)
    await nextTick(); await nextTick()
    expect(GLOBALS.filter((g) => g in window)).toEqual([])
  })

  it('卸载后同样零残留；expose 的脚本 API 存在', async () => {
    const preview = ref<Record<string, unknown>>()
    app = createApp({ render: () => h(MtPreview as never, { showPopover: false, exportJson: doc(), exposeGlobals: false, ref: preview } as never) })
    host = document.createElement('div'); document.body.appendChild(host)
    app.mount(host)
    await nextTick()
    const inst = preview.value as Record<string, unknown>
    expect(typeof inst.setItemAttrByID).toBe('function')
    expect(typeof inst.getItemAttrByID).toBe('function')
    expect(typeof inst.compareVal).toBe('function')
    expect(typeof inst.runActionsForEvent).toBe('function')
    app.unmount(); app = undefined
    expect(GLOBALS.filter((g) => g in window)).toEqual([])
  })
})

describe('registerBuiltins=false：不向宿主 app 注册内置图元', () => {
  it('MtPreview 挂载后 app 全局无 text-vue；registerBuiltinVueSymbols 可自注册补回', async () => {
    app = createApp({ render: () => h(MtPreview as never, { showPopover: false, exportJson: doc(), registerBuiltins: false } as never) })
    const host = document.createElement('div'); document.body.appendChild(host)
    app.mount(host)
    await nextTick()
    expect(app.component('text-vue')).toBeUndefined()
    registerBuiltinVueSymbols(app) // 宿主自注册入口（公共出口）
    expect(typeof app.component('text-vue')).toBe('object')
    app.unmount()
  })

  it('MtEdit registerBuiltins=false 同样不注册', async () => {
    const editor = ref<Record<string, unknown>>()
    app = createApp({ render: () => h(MtEdit as never, { registerBuiltins: false, ref: editor } as never) })
    const host = document.createElement('div'); document.body.appendChild(host)
    app.mount(host)
    await nextTick()
    expect(app.component('text-vue')).toBeUndefined()
  })
})
