import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createApp, h, nextTick, ref, defineComponent, type App } from 'vue'
import MtPreview from '../src/components/mt-preview/index.vue'

/**
 * v0.8.2 修复的仓内回归测试（第三次审查 review-2026-12-02 §5 T1 点名缺失的那批）。
 *
 * 覆盖：M2 共享句柄跨实例、M3 mounted 时序、M4 同步写、L19 thumbnail 不交互、
 *       N1 装载代次（同 tick 两次装载只执行一次）、N2 卸载后不再执行。
 *
 * 这些用例在「把修复回退」时必须变红——即它们是行为断言，不是实现细节断言。
 */
const GLOBALS = ['$mtElMessage', '$mtElMessageBox', '$setItemAttrByID', '$getItemAttrByID', '$previewCompareVal', '$mtEventCallBack', '$mtRunActions']
const item = (id: string, extra: Record<string, unknown> = {}) => ({
  id, title: id, type: 'vue', tag: 'text-vue',
  binfo: { left: 0, top: 0, width: 50, height: 20, angle: 0 },
  props: { text: '--', fill: '#000' },
  resize: true, rotate: true, lock: false, active: false, hide: false,
  common_animations: { val: '', delay: '', speed: '', repeat: '' },
  events: [], ports: [], ...extra,
})
const doc = (name: string, json: unknown[], eventList: unknown[] = []) => ({
  name,
  canvasCfg: { width: 300, height: 300, scale: 1, color: '#fff', img: '', guide: false, adsorp: false, adsorp_diff: 3, transform_origin: { x: 0, y: 0 }, drag_offset: { x: 0, y: 0 } },
  gridCfg: { enabled: false, align: false, size: 10 },
  json, eventList, eventFlow: [],
})
const mountedEvent = (code: string, actions: unknown[] = []) =>
  [{ id: 'm', type: 'mounted', action: 'customCode', custom_code: code, change_attr: [], trigger_rule: {}, actions }]

let host: HTMLElement | undefined
const created: Array<{ app: App; host: HTMLElement }> = []
function mountPreview(props: Record<string, unknown>) {
  const actions: unknown[] = []
  const preview = ref<any>()
  const a = createApp({
    render: () => h(MtPreview as never, { showPopover: false, ...props, ref: preview, onOnAction: (e: unknown) => actions.push(e) } as never),
  })
  const el = document.createElement('div')
  document.body.appendChild(el)
  a.mount(el)
  host = el
  created.push({ app: a, host: el })
  return { actions, preview, app: a, host: el }
}
beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal('requestAnimationFrame', (cb: (t: number) => void) => setTimeout(() => cb(performance.now()), 16))
  vi.stubGlobal('cancelAnimationFrame', (id: number) => clearTimeout(id))
  if (!('ResizeObserver' in window)) vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} })
  for (const g of GLOBALS) delete (window as unknown as Record<string, unknown>)[g]
  delete (window as any).__runs
})
afterEach(() => {
  for (const c of created.splice(0)) { try { c.app.unmount() } catch { /* 已卸载 */ } c.host.remove() }
  host = undefined
  vi.useRealTimers(); vi.unstubAllGlobals(); vi.restoreAllMocks()
  for (const g of GLOBALS) delete (window as unknown as Record<string, unknown>)[g]
  delete (window as any).__runs
})

describe('M2 共享全局句柄：先卸载的实例不得删掉存活实例的句柄', () => {
  it('两个 live 实例并存，卸载其一后 $mtElMessage 仍可用', async () => {
    const first = mountPreview({ exportJson: doc('A', [item('a')]) })
    await nextTick()
    const second = mountPreview({ exportJson: doc('B', [item('b')]) })
    await nextTick()
    expect(typeof (window as any).$mtElMessage).toBe('function')
    first.app.unmount()
    await nextTick()
    // 修复前：sharedUsers 是每实例私有 Map，先卸载者减到 0 就删全局名 → undefined
    expect(typeof (window as any).$mtElMessage).toBe('function')
    expect(typeof (window as any).$setItemAttrByID).toBe('function')
    second.app.unmount()
    await nextTick()
    expect(GLOBALS.filter((g) => g in window)).toEqual([])
  })
})

describe('M3 mounted 页级事件在 DOM 就绪后执行（对齐 maotu 的 nextTick）', () => {
  it('mounted 的 custom_code 能查到同批图元的 DOM', async () => {
    mountPreview({ exportJson: doc('A', [item('a')], mountedEvent(`window.__runs = document.getElementById('a') ? 'DOM-READY' : 'DOM-MISSING'`)) })
    await nextTick()
    await vi.advanceTimersByTimeAsync(50)
    expect((window as any).__runs).toBe('DOM-READY')
  })
})

describe('M4 $setItemAttrByID 同步写（maotu 的「写后立即读」惯用法）', () => {
  it('写入后同步读回即为新值', async () => {
    mountPreview({ exportJson: doc('A', [item('a', { props: { text: 'OLD', fill: '#000' } })]) })
    await nextTick()
    ;(window as any).$setItemAttrByID('a', 'props.text.val', 'NEW')
    expect((window as any).$getItemAttrByID('a', 'props.text.val', undefined)).toBe('NEW')
  })

  it('custom_code 里「写后读判断」走 taken 分支', async () => {
    mountPreview({
      exportJson: doc('A', [item('a')], mountedEvent(
        `$setItemAttrByID('a','props.text.val','X'); window.__runs = ($getItemAttrByID('a','props.text.val') === 'X') ? 'taken' : 'skipped'`,
      )),
    })
    await nextTick()
    await vi.advanceTimersByTimeAsync(50)
    expect((window as any).__runs).toBe('taken')
  })

  it('setItemAttrByIDAsync 跳出当前调用栈（同步读旧值，推进定时器后才写入）', async () => {
    const { preview } = mountPreview({ exportJson: doc('A', [item('a', { props: { text: 'OLD', fill: '#000' } })]) })
    await nextTick()
    preview.value.setItemAttrByIDAsync('a', 'props.text.val', 'ASYNC')
    // 同一调用栈内尚未写入——这正是「延迟」语义（同步版 M4 会立刻读到新值）
    expect((window as any).$getItemAttrByID('a', 'props.text.val', undefined)).toBe('OLD')
    await vi.advanceTimersByTimeAsync(0)
    expect((window as any).$getItemAttrByID('a', 'props.text.val', undefined)).toBe('ASYNC')
  })
})

describe('N1 装载代次：同一 tick 内多次装载，mounted 只对最终文档执行一次', () => {
  it('prop 装载 + 紧接着 setImportJson：脚本执行 1 次、navigate 上抛 1 次', async () => {
    const { actions, preview } = mountPreview({ exportJson: doc('A', [item('a')]) })
    preview.value.setImportJson(doc('B', [item('b')], mountedEvent('window.__runs=(window.__runs||0)+1', [{ type: 'navigate', target: 'B' }])))
    await nextTick()
    await vi.advanceTimersByTimeAsync(50)
    expect(actions.length).toBe(1)
    expect((window as any).__runs).toBe(1)
  })

  it('同 tick 连续两次 setImportJson：只执行最后一次', async () => {
    const { actions, preview } = mountPreview({ exportJson: doc('A', [item('a')]) })
    await nextTick()
    preview.value.setImportJson(doc('B', [item('b')], mountedEvent('window.__runs=(window.__runs||0)+1', [{ type: 'navigate', target: 'B' }])))
    preview.value.setImportJson(doc('C', [item('c')], mountedEvent('window.__runs=(window.__runs||0)+1', [{ type: 'navigate', target: 'C' }])))
    await nextTick()
    await vi.advanceTimersByTimeAsync(50)
    expect(actions.length).toBe(1)
    expect((window as any).__runs).toBe(1)
    expect(host!.innerHTML).toContain('id="c"')
  })
})

describe('N2 卸载后不得再执行被推迟的 mounted 脚本', () => {
  it('prop 装载后同一 tick 卸载：脚本不执行、不上抛动作', async () => {
    const { actions, app: a } = mountPreview({
      exportJson: doc('A', [item('a')], mountedEvent('window.__runs=(window.__runs||0)+1', [{ type: 'navigate', target: 'DEAD' }])),
    })
    a.unmount()
    await nextTick()
    await vi.advanceTimersByTimeAsync(50)
    expect((window as any).__runs ?? 0).toBe(0)
    expect(actions.length).toBe(0)
  })
})

describe('R24-M1 延迟写 setItemAttrByIDAsync 同受装载代次约束（卸载后 / 换文档后不执行）', () => {
  // 对任意 setItemAttrByID 写入都会执行自定义代码的页级事件
  const pageWriteEvent = (code: string) => [
    { id: 'pe1', type: 'setItemAttrByID', action: 'customCode', custom_code: code, change_attr: [], trigger_rule: {} },
  ]
  it('排队后同 tick 卸载：页级脚本不跑、值不写入', async () => {
    const { preview, app: a } = mountPreview({
      exportJson: doc('A', [item('a', { props: { text: 'OLD', fill: '#000' } })], pageWriteEvent('window.__runs=(window.__runs||0)+1')),
    })
    await nextTick()
    await vi.advanceTimersByTimeAsync(50)
    const api = preview.value
    api.setItemAttrByIDAsync('a', 'props.text.val', 'LATE')
    a.unmount()
    await nextTick()
    await vi.advanceTimersByTimeAsync(50)
    // 修复前：卸载后页级脚本执行 1 次、值被写成 LATE（旧画面的脚本在切走后还在跑）
    expect((window as any).__runs ?? 0).toBe(0)
    expect(api.getItemAttrByID('a', 'props.text.val', undefined)).toBe('OLD')
  })

  it('排队后同 tick 换文档：旧写入不落到新文档、不触发新文档的页级事件', async () => {
    const { preview } = mountPreview({ exportJson: doc('A', [item('a', { props: { text: 'OLD', fill: '#000' } })]) })
    await nextTick()
    await vi.advanceTimersByTimeAsync(50)
    const api = preview.value
    api.setItemAttrByIDAsync('a', 'props.text.val', 'LATE') // 针对 A 排队
    api.setImportJson(doc('B', [item('a', { props: { text: 'FRESH', fill: '#000' } })], pageWriteEvent('window.__runs=(window.__runs||0)+1')))
    await nextTick()
    await vi.advanceTimersByTimeAsync(50)
    // 修复前：B 的页级事件被触发 1 次、LATE 覆盖了 B 刚装载的 FRESH
    expect((window as any).__runs ?? 0).toBe(0)
    expect(api.getItemAttrByID('a', 'props.text.val', undefined)).toBe('FRESH')
  })

  it('文档未变、实例未卸载：照常延迟写入（守卫不误伤）', async () => {
    const { preview } = mountPreview({
      exportJson: doc('A', [item('a', { props: { text: 'OLD', fill: '#000' } })], pageWriteEvent('window.__runs=(window.__runs||0)+1')),
    })
    await nextTick()
    await vi.advanceTimersByTimeAsync(50)
    const api = preview.value
    api.setItemAttrByIDAsync('a', 'props.text.val', 'LATE')
    expect(api.getItemAttrByID('a', 'props.text.val', undefined)).toBe('OLD')
    await vi.advanceTimersByTimeAsync(0)
    expect(api.getItemAttrByID('a', 'props.text.val', undefined)).toBe('LATE')
    expect((window as any).__runs).toBe(1)
  })
})

describe('L19 thumbnail 只渲染：不响应拖拽与缩放', () => {
  it('thumbnail 下 Ctrl+滚轮不改变画布缩放', async () => {
    const { host: el } = mountPreview({ mode: 'thumbnail', exportJson: doc('T', [item('a')]) })
    await nextTick()
    const canvas = el.querySelector('.canvasArea') as HTMLElement
    expect(canvas).not.toBeNull()
    const before = (canvas.closest('.el-scrollbar') as HTMLElement)?.getAttribute('style') ?? ''
    for (let i = 0; i < 5; i++) {
      canvas.dispatchEvent(new WheelEvent('wheel', { ctrlKey: true, deltaY: -100, bubbles: true, cancelable: true }))
    }
    await nextTick()
    // 缩放值未变：画布宽度仍是 canvasCfg.width（缩放会改 render-core 里 style 的 scale）
    const html = el.innerHTML
    expect(html).not.toContain('scale(6)')
    expect(html).not.toContain('scale(1.5)')
    expect(before).toBe((canvas.closest('.el-scrollbar') as HTMLElement)?.getAttribute('style') ?? '')
  })

  it('thumbnail 下不注册任何全局句柄', async () => {
    mountPreview({ mode: 'thumbnail', exportJson: doc('T', [item('a')]) })
    await nextTick()
    expect(GLOBALS.filter((g) => g in window)).toEqual([])
  })
})

describe('L22 custom-svg：组件渲染抛错时降级为空占位而不是未捕获异常', () => {
  it('slot 组件 setup 抛错：页面不崩、无未捕获 rejection', async () => {
    const Boom = defineComponent({ setup() { throw new Error('boom-from-symbol') } })
    const errors: string[] = []
    const onErr = (e: PromiseRejectionEvent) => errors.push(String(e.reason))
    window.addEventListener('unhandledrejection', onErr as never)
    const custom = {
      ...item('cs'), type: 'custom-svg', tag: 'boom-symbol',
    }
    const a = createApp({
      render: () => h(MtPreview as never, { showPopover: false, exportJson: doc('C', [custom]) } as never),
    })
    a.component('boom-symbol', Boom)
    const el = document.createElement('div')
    document.body.appendChild(el)
    a.mount(el)
    created.push({ app: a, host: el })
    await nextTick()
    await vi.advanceTimersByTimeAsync(60)
    window.removeEventListener('unhandledrejection', onErr as never)
    expect(errors).toEqual([])
    expect(el.querySelector('.custom-svg-placeholder')).not.toBeNull()
  })
})
