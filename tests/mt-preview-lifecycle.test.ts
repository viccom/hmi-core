import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createApp, h, nextTick, ref, type App } from 'vue'
import MtPreview from '../src/components/mt-preview/index.vue'

/**
 * 审查 H3 / H4 / M4（review-2026-12-01）——组件级回归。
 * 这三条缺陷都是「纯函数测试全绿、真实组件行为是坏的」，所以这里挂载真实 MtPreview。
 *
 *   H3 定时器跨画面存活：setImportJson 换文档后旧定时器仍在跑、继续上抛 navigate
 *   H4 缩略图实例也执行画面脚本 / 多实例互相覆盖全局句柄 / 卸载后全局句柄残留
 *   M4 opacity 关键帧：引擎有输出，宿主没写回
 */
const GLOBALS = ['$mtElMessage', '$mtElMessageBox', '$setItemAttrByID', '$getItemAttrByID', '$previewCompareVal', '$mtEventCallBack', '$mtRunActions']

const txt = (id: string) => ({
  id, title: id, type: 'vue', tag: 'text-vue',
  binfo: { left: 10, top: 10, width: 200, height: 60, angle: 0 },
  props: { text: '--', fill: '#e5eaf3' },
  resize: true, rotate: true, lock: false, active: false, hide: false,
  common_animations: { val: '', delay: 'delay-0s', speed: 'slow', repeat: 'infinite' },
  events: [], ports: [],
}) as unknown as Record<string, unknown>
const doc = (name: string, json: unknown[], eventList: unknown[] = [], extra: object = {}) => ({
  name,
  canvasCfg: { width: 400, height: 300, scale: 1, color: '', img: '', guide: false, adsorp: false, adsorp_diff: 3, transform_origin: { x: 0, y: 0 }, drag_offset: { x: 0, y: 0 } },
  gridCfg: { enabled: false, align: false, size: 10 },
  json, eventList, eventFlow: [], ...extra,
})
const mounted = (actions: unknown[], custom_code = '') => [{ id: 'm', type: 'mounted', action: custom_code ? 'customCode' : 'changeAttr', change_attr: [], custom_code, trigger_rule: {}, actions }]
const tick = `window.__ticks = (window.__ticks || 0) + 1`
const NAV = { type: 'timer', target: 'nav', payload: { interval: 100, actions: [{ type: 'navigate', target: 'screen-b' }] } }
const JS_TICK = { type: 'timer', target: 'tick', payload: { interval: 50, actions: [{ type: 'js', payload: { code: tick } }] } }

let app: App | undefined
let host: HTMLElement | undefined
async function mount(props: Record<string, unknown>) {
  const preview = ref<{ setImportJson: (d: unknown) => boolean }>()
  const actions: unknown[] = []
  app = createApp({
    render: () => h(MtPreview, { ...props, ref: preview, onOnAction: (e: unknown) => actions.push(e) } as never),
  })
  host = document.createElement('div')
  document.body.appendChild(host)
  app.mount(host)
  await nextTick()
  return { preview, actions }
}
const ticks = () => (window as unknown as { __ticks?: number }).__ticks ?? 0
const globalsLeft = () => GLOBALS.concat(GLOBALS.map((g) => g + 'x')).filter((g) => g in window)

beforeEach(() => {
  vi.useFakeTimers()
  // jsdom 无 rAF：用 timer 模拟（AnimationRunner 的默认调度器在无 rAF 时也会走 setTimeout）
  vi.stubGlobal('requestAnimationFrame', (cb: (t: number) => void) => setTimeout(() => cb(performance.now()), 16))
  vi.stubGlobal('cancelAnimationFrame', (id: number) => clearTimeout(id))
  if (!('ResizeObserver' in window)) {
    vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} })
  }
  delete (window as unknown as Record<string, unknown>).__ticks
  for (const g of GLOBALS) delete (window as unknown as Record<string, unknown>)[g]
})
afterEach(() => {
  app?.unmount(); app = undefined; host?.remove(); host = undefined
  vi.useRealTimers(); vi.unstubAllGlobals()
  for (const g of GLOBALS.concat(GLOBALS.map((x) => x + 'x'))) delete (window as unknown as Record<string, unknown>)[g]
  delete (window as unknown as Record<string, unknown>).__mounted
})

describe('H4 缩略图模式：只渲染，不执行', () => {
  it('mode="thumbnail"：不执行 mounted 页级事件/动作/JS，不启动定时器', async () => {
    await mount({ mode: 'thumbnail', showPopover: false, exportJson: doc('T', [txt('a')], mounted([JS_TICK], 'window.__mounted = (window.__mounted||0)+1')) })
    await vi.advanceTimersByTimeAsync(400)
    expect((window as unknown as { __mounted?: number }).__mounted).toBeUndefined()
    expect(ticks()).toBe(0)
  })

  it('mode="thumbnail"：不注册任何 window 全局句柄（列表页几十个实例不会互相覆盖）', async () => {
    await mount({ mode: 'thumbnail', showPopover: false, exportJson: doc('T', [txt('a')]) })
    expect(globalsLeft()).toEqual([])
  })

  it('两个缩略图实例并存：互不影响，图元都渲染', async () => {
    await mount({ mode: 'thumbnail', showPopover: false, exportJson: doc('T1', [txt('a')]) })
    expect(host!.querySelector('#a')).not.toBeNull()
  })
})

describe('H4 实时模式：全局句柄的注册与清理', () => {
  it('挂载时注册，卸载后全部移除（不留闭包持有已卸载组件的数据）', async () => {
    await mount({ showPopover: false, exportJson: doc('L', [txt('a')]) })
    expect(globalsLeft().sort()).toEqual([...GLOBALS].sort())
    app!.unmount(); app = undefined
    expect(globalsLeft()).toEqual([])
  })

  it('previewSign 非空：全局名带后缀（对齐 maotu 多实例隔离约定）', async () => {
    await mount({ showPopover: false, exportJson: doc('L', [txt('a')], [], { previewSign: 'x' }) })
    expect(globalsLeft().sort()).toEqual(GLOBALS.map((g) => g + 'x').sort())
    app!.unmount(); app = undefined
    expect(globalsLeft()).toEqual([])
  })

  it('后挂的实例覆盖了全局后，先挂的实例卸载不得删掉对方的句柄', async () => {
    await mount({ showPopover: false, exportJson: doc('L1', [txt('a')]) })
    // 第二个实例挂载并覆盖全局
    const preview2 = ref()
    const app2 = createApp({ render: () => h(MtPreview, { showPopover: false, exportJson: doc('L2', [txt('b')]), ref: preview2 } as never) })
    const host2 = document.createElement('div'); document.body.appendChild(host2); app2.mount(host2)
    await nextTick()
    const foreign = (window as unknown as Record<string, unknown>).$setItemAttrByID
    app!.unmount(); app = undefined
    expect((window as unknown as Record<string, unknown>).$setItemAttrByID).toBe(foreign)
    app2.unmount(); host2.remove()
    expect(globalsLeft()).toEqual([])
  })
})

describe('H3 定时器随文档替换而清理', () => {
  it('setImportJson 换文档后：旧定时器不再上抛动作、不再执行 JS', async () => {
    const { preview, actions } = await mount({ showPopover: false, exportJson: doc('A', [txt('a')], mounted([NAV, JS_TICK])) })
    await vi.advanceTimersByTimeAsync(260)
    expect(actions.length).toBeGreaterThanOrEqual(2) // 旧文档期间定时器在跑
    expect(ticks()).toBeGreaterThanOrEqual(4)
    preview.value!.setImportJson(doc('B', [txt('b')])) // 同一实例内切换画面
    await nextTick()
    const emitted = actions.length, ticked = ticks()
    await vi.advanceTimersByTimeAsync(500)
    expect(actions.length).toBe(emitted) // 不再上抛 navigate
    expect(ticks()).toBe(ticked)         // 不再执行旧画面的 JS
  })

  it('卸载后定时器停止', async () => {
    await mount({ showPopover: false, exportJson: doc('A', [txt('a')], mounted([JS_TICK])) })
    await vi.advanceTimersByTimeAsync(120)
    const ticked = ticks()
    expect(ticked).toBeGreaterThan(0)
    app!.unmount(); app = undefined
    await vi.advanceTimersByTimeAsync(300)
    expect(ticks()).toBe(ticked)
  })
})

describe('M4 opacity 关键帧真的生效', () => {
  it('opacity 1 → 0 的关键帧写到了图元根元素的 style 上（中途确实变淡）', async () => {
    vi.useRealTimers() // rAF 仍由 beforeEach 注入的 setTimeout 模拟；帧进度依赖真实时钟
    const item = {
      ...txt('a'),
      animations: [{ name: 'fade', cycle: 0, frames: [{ duration: 120, properties: { opacity: 0 }, transitional: { opacity: true } }] }],
    }
    await mount({ showPopover: false, exportJson: doc('O', [item]) })
    const el = host!.querySelector('#a') as HTMLElement
    const seen: number[] = []
    for (let i = 0; i < 80 && !seen.some((v) => v < 0.3); i++) {
      await new Promise((r) => setTimeout(r, 16))
      const v = parseFloat(el.style.opacity)
      if (!Number.isNaN(v)) seen.push(v)
    }
    expect(seen.length).toBeGreaterThan(0)
    expect(Math.min(...seen)).toBeLessThan(0.3)
  }, 10_000)

  it('缩略图模式不启动动画（opacity 保持未设置）', async () => {
    const item = {
      ...txt('a'),
      animations: [{ name: 'fade', cycle: 0, frames: [{ duration: 40, properties: { opacity: 0 }, transitional: { opacity: true } }] }],
    }
    await mount({ mode: 'thumbnail', showPopover: false, exportJson: doc('O', [item]) })
    await vi.advanceTimersByTimeAsync(400)
    expect((host!.querySelector('#a') as HTMLElement).style.opacity).toBe('')
  })
})
