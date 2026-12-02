import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createApp, h, nextTick, ref, type App } from 'vue'
import { defineComponent } from 'vue'

// MtEdit 的面板链会 import ace-edit（ace-builds）；jsdom 下可用，但这里把 Ace 编辑器换成 textarea
vi.mock('vue3-ace-editor', () => ({
  VAceEditor: defineComponent({ props: { value: String }, render() { return h('textarea', { value: this.value }) } }),
}))

import MtEdit from '../src/components/mt-edit/index.vue'
import MtDzr from '../src/components/mt-dzr/index.vue'
import Setting from '../src/components/mt-edit/components/layout/right-aside/select-item-setting.vue'
import { globalStore } from '../src/components/mt-edit/store/global'
import { cacheStore } from '../src/components/mt-edit/store/cache'
import type { IDoneJson } from '../src/compat/compat-types'

/**
 * v0.8.2 修复里「只在 /tmp 探针验证过、仓内无测试」的接线部分（第三次审查 §5 T1）。
 *
 *  H2  onMoveMouseUp 必须等 update:modelValue 落定后再记历史（否则拖拽不可撤销）
 *  L2  Ctrl+滚轮缩放钳制在 [0.1, 10]
 *  M1  多选拖拽 + 吸附：onItemMove 的每次 emit 都带 move_length
 *  L3  宽度/高度输入有 min=1，且清空（null）不写入文档
 */
const canvasCfg = () => ({
  width: 800, height: 600, scale: 1, color: '#fff', img: '', guide: false, adsorp: false,
  adsorp_diff: 3, transform_origin: { x: 0, y: 0 }, drag_offset: { x: 0, y: 0 },
})
const gridCfg = () => ({ enabled: false, align: false, size: 10 })
const item = (id: string, left = 100, top = 100): IDoneJson => ({
  id, title: id, type: 'vue', tag: 'text-vue',
  binfo: { left, top, width: 100, height: 50, angle: 0 },
  props: { text: id, fill: '#000' },
  resize: true, rotate: true, lock: false, active: false, hide: false,
  common_animations: { val: '', delay: '', speed: '', repeat: '' },
  events: [], ports: [],
} as unknown as IDoneJson)
const exportDoc = (json: IDoneJson[]) => ({
  name: 'n', canvasCfg: canvasCfg(), gridCfg: gridCfg(), json, eventList: [], eventFlow: [],
})

/** jsdom 里 clientWidth/Height 恒为 0；拖拽边界钳制依赖它 */
const stubBox = (el: HTMLElement, w = 800, h = 600) => {
  for (const [k, v] of [['clientWidth', w], ['clientHeight', h]] as const) {
    Object.defineProperty(el, k, { value: v, configurable: true })
  }
  el.getBoundingClientRect = () => ({ left: 0, top: 0, width: w, height: h, right: w, bottom: h, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect
}

let app: App | undefined
let host: HTMLElement | undefined
beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal('requestAnimationFrame', (cb: (t: number) => void) => setTimeout(() => cb(performance.now()), 16))
  vi.stubGlobal('cancelAnimationFrame', (id: number) => clearTimeout(id))
  if (!('ResizeObserver' in window)) vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} })
  cacheStore.reset([])
})
afterEach(() => {
  try { app?.unmount() } catch { /* 已卸载 */ }
  app = undefined; host?.remove(); host = undefined
  vi.useRealTimers(); vi.unstubAllGlobals()
})

async function mountEdit(doc: ReturnType<typeof exportDoc>) {
  const editor = ref<{ setImportJson: (d: unknown) => boolean }>()
  app = createApp({ render: () => h(MtEdit as never, { ref: editor } as never) })
  host = document.createElement('div')
  document.body.appendChild(host)
  app.mount(host)
  await nextTick()
  editor.value!.setImportJson(doc)
  await nextTick(); await nextTick()
  return { editor, canvas: () => host!.querySelector('#mtCanvasArea') as HTMLElement }
}

describe('H2 拖拽结束记历史：撤销能回到拖拽前', () => {
  // 诚实标注（变异校验结论）：本用例断言的是「拖拽一次 = 一步历史且可撤销」这一行为。
  // 把 onMoveMouseUp 回退成同步 cacheStore.addHistory 后它仍然通过——因为 addHistory 本身
  // 已被 M5a 改成 nextTick 合并，且拖拽路径上的文档引用在提交前已刷新。所以它**不能**
  // 证明 H2 那行时序修复的必要性，只防止「拖拽完全不记历史」这类回归。
  it('鼠标拖拽一次后历史有 1 步，undo 回到原坐标', async () => {
    const { canvas } = await mountEdit(exportDoc([item('a', 100, 100)]))
    const area = canvas()
    stubBox(area)
    const dzr = document.getElementById('a') as HTMLElement
    expect(dzr).not.toBeNull()
    stubBox(dzr.parentElement as HTMLElement)
    dzr.dispatchEvent(new MouseEvent('mousedown', { clientX: 130, clientY: 120, bubbles: true }))
    document.dispatchEvent(new MouseEvent('mousemove', { clientX: 200, clientY: 160, bubbles: true }))
    document.dispatchEvent(new MouseEvent('mouseup', { clientX: 200, clientY: 160, bubbles: true }))
    await nextTick(); await nextTick(); await nextTick()
    // 修复前：addHistory 拿到拖拽前的数组 → diff 为空 → 0 步
    expect(cacheStore.history.length, '拖拽应记 1 步历史').toBe(1)
    const undone = cacheStore.undo()!
    expect(undone[0].binfo.left, '撤销应回到拖拽前').toBe(100)
  })
})

describe('L2 缩放钳制：Ctrl+滚轮不会把 scale 压到 0 以下', () => {
  it('连续缩小 30 格后 scale 仍 ≥ 0.1；放大 30 格后 ≤ 10', async () => {
    const { canvas } = await mountEdit(exportDoc([item('a')]))
    const area = canvas()
    stubBox(area)
    for (let i = 0; i < 30; i++) area.dispatchEvent(new WheelEvent('wheel', { ctrlKey: true, deltaY: 100, bubbles: true, cancelable: true }))
    await nextTick()
    // 注意：右面板「页面设置」的缩放输入带 :min="0.1"，会在下一个 tick 把负 scale 夹回来，
    // 所以只断言 scale 测不出本缺陷。真正的后果是滚轮处理里同一拍写下的 transform_origin
    // （realityX / scale）在 scale=0 时变成 Infinity → parseInt → NaN，画布随 transform-origin
    // 变 NaN 而消失（输入框夹不回这个值）。
    expect(globalStore.canvasCfg.scale).toBeGreaterThanOrEqual(0.1)
    expect(Number.isFinite(globalStore.canvasCfg.transform_origin.x), 'transform_origin.x 不应是 NaN/Infinity').toBe(true)
    expect(Number.isFinite(globalStore.canvasCfg.transform_origin.y), 'transform_origin.y 不应是 NaN/Infinity').toBe(true)
    for (let i = 0; i < 60; i++) area.dispatchEvent(new WheelEvent('wheel', { ctrlKey: true, deltaY: -100, bubbles: true, cancelable: true }))
    await nextTick()
    expect(globalStore.canvasCfg.scale).toBeLessThanOrEqual(10)
    expect(Number.isFinite(globalStore.canvasCfg.transform_origin.x)).toBe(true)
  })
})

describe('M1 多选拖拽 + 吸附：每次 onItemMove 都带 move_length', () => {
  it('吸附补偿的二次 emit 也带 move_length', async () => {
    const model = ref(item('a', 100, 100))
    const payloads: any[] = []
    app = createApp({
      render: () => h(MtDzr as never, {
        id: 'a',
        modelValue: model.value,
        canvasCfg: canvasCfg(),
        grid: gridCfg(),
        canvasDom: null,
        doneJson: [model.value],
        lockState: false,
        adsorpDiff: { x: 5, y: 0 },
        onOnItemMove: (e: any) => payloads.push(e),
        'onUpdate:modelValue': (v: any) => (model.value = v),
      } as never),
    })
    host = document.createElement('div')
    document.body.appendChild(host)
    app.mount(host)
    await nextTick()
    const dzr = host.querySelector('[id="a"]') as HTMLElement
    stubBox(dzr)
    stubBox(dzr.parentElement as HTMLElement)
    dzr.dispatchEvent(new MouseEvent('mousedown', { clientX: 130, clientY: 120, bubbles: true }))
    document.dispatchEvent(new MouseEvent('mousemove', { clientX: 200, clientY: 150, bubbles: true }))
    document.dispatchEvent(new MouseEvent('mouseup', { clientX: 200, clientY: 150, bubbles: true }))
    await nextTick(); await nextTick(); await nextTick()
    expect(payloads.length, '至少有一次 onItemMove').toBeGreaterThan(0)
    for (const p of payloads) {
      expect(p.move_length, `emit 缺 move_length：${JSON.stringify(Object.keys(p))}`).toBeDefined()
    }
  })
})

describe('L3 数值输入：宽高有下限，清空不写坏文档', () => {
  it('宽度/高度输入的 min=1；x/y/角度允许负数', async () => {
    const p = item('p')
    const emitted: any[] = []
    app = createApp({
      render: () => h(Setting as never, {
        itemJson: p, doneJson: [p], 'onUpdate:itemJson': (v: any) => emitted.push(v), onAddHistory: () => {},
      } as never),
    })
    host = document.createElement('div')
    document.body.appendChild(host)
    app.mount(host)
    await nextTick(); await nextTick()
    const spins = [...host.querySelectorAll('input[role="spinbutton"]')] as HTMLInputElement[]
    const limited = spins.filter((i) => i.getAttribute('aria-valuemin') === '1')
    expect(limited.map((i) => i.value).sort(), '宽度/高度两个输入应有 min=1').toEqual(['100', '50'])
    const unlimited = spins.filter((i) => i.getAttribute('aria-valuemin') !== '1')
    expect(unlimited.length, 'x/y/角度不应被限制为 >=1').toBeGreaterThanOrEqual(3)
  })

  it('把宽度清空（null）不会把 null 写进文档', async () => {
    const p = item('p')
    const emitted: any[] = []
    app = createApp({
      render: () => h(Setting as never, {
        itemJson: p, doneJson: [p], 'onUpdate:itemJson': (v: any) => emitted.push(v), onAddHistory: () => {},
      } as never),
    })
    host = document.createElement('div')
    document.body.appendChild(host)
    app.mount(host)
    await nextTick(); await nextTick()
    const widthInput = ([...host.querySelectorAll('input[role="spinbutton"]')] as HTMLInputElement[]).find((i) => i.value === '100' && i.getAttribute('aria-valuemin') === '1')!
    widthInput.value = ''
    widthInput.dispatchEvent(new Event('input', { bubbles: true }))
    widthInput.dispatchEvent(new Event('change', { bubbles: true }))
    await nextTick()
    for (const e of emitted) {
      expect(e?.binfo?.width, '不应写入 null/undefined/0 宽度').not.toBeNull()
      expect(e?.binfo?.width).not.toBeUndefined()
    }
  })
})
