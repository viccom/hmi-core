import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createApp, h, nextTick, readonly, type App } from 'vue'
import { writePath, isSafePath, readPath } from '../src/data-plane/bindings'
import { positionArrarToPath } from '../src/components/mt-edit/utils/index'
import MtPreview from '../src/components/mt-preview/index.vue'

/**
 * 第三次审查 N3 / N10 的回归测试（review-2026-12-02）。
 *
 * N3：M5 的写后校验只覆盖「readonly + 新键」；「readonly + 键已有对象值」仍返回 true 但没写。
 *     另：`isSafePath` 接受空段（`a..b`、`.a`、`a.`），会在对象上创建名为 '' 的属性。
 * N10：`sys-line` 的 `point_position` 变成非数组（属性面板 jsonEdit 可直达）会让整个画布挂载失败。
 */
const item = (id: string, extra: Record<string, unknown> = {}) => ({
  id, title: id, type: 'vue', tag: 'text-vue',
  binfo: { left: 0, top: 0, width: 50, height: 20, angle: 0 },
  props: { text: 'OK', fill: '#000' },
  resize: true, rotate: true, lock: false, active: false, hide: false,
  common_animations: { val: '', delay: '', speed: '', repeat: '' },
  events: [], ports: [], ...extra,
})
const line = (id: string, pointPosition: unknown) => ({
  id, title: id, type: 'sys-line', tag: 'sys-line',
  binfo: { left: 0, top: 0, width: 100, height: 100, angle: 0 },
  props: {
    stroke: '#f00', 'stroke-width': 2, 'marker-start': false, 'marker-end': true,
    point_position: pointPosition, bind_anchors: { start: null, end: null },
    ani_type: '', ani_color: '#0f0', ani_dur: 3, ani_play: true, ani_reverse: false,
  },
  resize: true, rotate: true, lock: false, active: false, hide: false,
  common_animations: { val: '', delay: '', speed: '', repeat: '' }, events: [], ports: [],
})
const doc = (json: unknown[]) => ({
  name: 'd',
  canvasCfg: { width: 300, height: 300, scale: 1, color: '#fff', img: '', guide: false, adsorp: false, adsorp_diff: 3, transform_origin: { x: 0, y: 0 }, drag_offset: { x: 0, y: 0 } },
  gridCfg: { enabled: false, align: false, size: 10 },
  json, eventList: [], eventFlow: [],
})
const app: { current?: App } = {}
const hosts: HTMLElement[] = []
beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal('requestAnimationFrame', (cb: (t: number) => void) => setTimeout(() => cb(performance.now()), 16))
  vi.stubGlobal('cancelAnimationFrame', (id: number) => clearTimeout(id))
  if (!('ResizeObserver' in window)) vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} })
})
afterEach(() => {
  try { app.current?.unmount() } catch { /* 已卸载 */ }
  app.current = undefined
  for (const el of hosts.splice(0)) el.remove()
  vi.useRealTimers(); vi.unstubAllGlobals(); vi.restoreAllMocks()
})
function mount(json: unknown[]) {
  const a = createApp({ render: () => h(MtPreview as never, { showPopover: false, exportJson: doc(json) } as never) })
  const el = document.createElement('div')
  document.body.appendChild(el)
  app.current = a
  hosts.push(el)
  a.mount(el)
  return el
}

describe('N3 writePath：不可写目标一律返回 false', () => {
  it('readonly 且键已有对象值（M5 漏掉的场景）', () => {
    const ro = readonly({ a: { b: { old: 1 } } })
    expect(writePath(ro, 'a.b', { x: 1 })).toBe(false)
    expect((ro as any).a.b).toEqual({ old: 1 })
  })

  it('readonly 且键已有原始值', () => {
    const ro = readonly({ a: { n: 1 } })
    expect(writePath(ro, 'a.n', 2)).toBe(false)
    expect((ro as any).a.n).toBe(1)
  })

  it('冻结顶层 / 冻结嵌套层', () => {
    expect(writePath(Object.freeze({}), 'x.y', 1)).toBe(false)
    expect(writePath(Object.freeze({ a: Object.freeze({}) }), 'a.b', 1)).toBe(false)
    expect(writePath(Object.seal({ a: {} }), 'n.k', 1)).toBe(false)
  })

  it('可写对象照旧成功（不放宽主路径）', () => {
    const o: any = {}
    expect(writePath(o, 'a.b.c', 7)).toBe(true)
    expect(o.a.b.c).toBe(7)
  })
})

describe('N3 isSafePath：拒绝空段', () => {
  it('a..b / .a / a. 都不安全；正常路径安全', () => {
    expect(isSafePath('a..b')).toBe(false)
    expect(isSafePath('.a')).toBe(false)
    expect(isSafePath('a.')).toBe(false)
    expect(isSafePath('props.text.val')).toBe(true)
    expect(isSafePath('props.--mt-hp-line.val')).toBe(true)
  })

  it('空段路径不写、不读', () => {
    const o: any = {}
    expect(writePath(o, 'a..b', 1)).toBe(false)
    expect(Object.keys(o)).toEqual([])
    expect(readPath(o, 'a..b')).toBeUndefined()
  })
})

describe('N10 sys-line 的 point_position 非数组：降级而不是让整屏崩', () => {
  it('point_position=5：其它图元仍渲染、无未捕获的渲染/watcher 错误', async () => {
    const logged: string[] = []
    const errSpy = vi.spyOn(console, 'error').mockImplementation((...a) => { logged.push(String(a[1] ?? a[0])) })
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation((...a) => { logged.push(String(a[0])) })
    const el = mount([item('t1'), line('L9', 5)])
    await nextTick()
    await vi.advanceTimersByTimeAsync(80)
    errSpy.mockRestore(); warnSpy.mockRestore()
    expect(el.innerHTML, '同屏的文字图元应正常渲染').toContain('id="t1"')
    expect(logged.filter((m) => /Unhandled error|forEach is not a function/.test(m)), `不应有未捕获的渲染错误：${logged.slice(0, 3).join(' | ')}`).toEqual([])
  })

  it('point_position 为 undefined / null / 字符串：不抛错', async () => {
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    for (const v of [undefined, null, 'abc']) {
      const el = mount([item('t1'), line('L' + String(v), v)])
      await nextTick()
      await vi.advanceTimersByTimeAsync(40)
      expect(el.innerHTML).toContain('id="t1"')
      app.current?.unmount()
      hosts.pop()?.remove()
    }
    errSpy.mockRestore()
  })

  it('positionArrarToPath：非数组返回空串、坐标非有限时跳过坏点', () => {
    expect(positionArrarToPath(undefined as never, 0, 0)).toBe('')
    expect(positionArrarToPath(null as never, 0, 0)).toBe('')
    expect(positionArrarToPath(5 as never, 0, 0)).toBe('')
    const path = positionArrarToPath([{ x: NaN, y: 2 }, { x: 3, y: 4 }] as never, 0, 0)
    expect(path).not.toContain('NaN')
    expect(pathArrarValid(path)).toBe(true)
  })
})

function pathArrarValid(d: string) {
  return !/NaN|undefined/.test(d)
}
