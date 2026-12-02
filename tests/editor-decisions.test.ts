import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createApp, h, nextTick, ref, type App } from 'vue'
import { defineComponent } from 'vue'

vi.mock('vue3-ace-editor', () => ({
  VAceEditor: defineComponent({ props: { value: String }, render() { return h('textarea', { value: this.value }) } }),
}))

import MtEdit from '../src/components/mt-edit/index.vue'
import NowTimeVue from '../src/components/custom-components/now-time-vue/index.vue'
import { globalStore } from '../src/components/mt-edit/store/global'
import { cacheStore } from '../src/components/mt-edit/store/cache'
import { nextLocalFileId } from '../src/components/mt-edit/utils/index'
import type { IDoneJson } from '../src/compat/compat-types'

/**
 * 「复核后不是 BUG」那一批的最优解落地（2026-12-02 第三批）：
 *  - 锁定图元不可删除（lock 的语义是保护内容，不只是禁拖动）
 *  - 上传 id 与内置 tag 冲突时避让（不改存量 id）
 *  - 缩略图暂停 now-time 定时器
 *  - 触摸落在图元上不再被画布「创建」逻辑消费；再点同一图元取消 arming
 */
const canvasCfg = () => ({
  width: 800, height: 600, scale: 1, color: '#fff', img: '', guide: false, adsorp: false,
  adsorp_diff: 3, transform_origin: { x: 0, y: 0 }, drag_offset: { x: 0, y: 0 },
})
const gridCfg = () => ({ enabled: false, align: false, size: 10 })
const item = (id: string, extra: Record<string, unknown> = {}): IDoneJson => ({
  id, title: id, type: 'vue', tag: 'text-vue',
  binfo: { left: 10, top: 10, width: 50, height: 20, angle: 0 },
  props: { text: id, fill: '#000' },
  resize: true, rotate: true, lock: false, active: false, hide: false,
  common_animations: { val: '', delay: '', speed: '', repeat: '' },
  events: [], ports: [], ...extra,
} as unknown as IDoneJson)
const exportDoc = (json: IDoneJson[]) => ({ name: 'n', canvasCfg: canvasCfg(), gridCfg: gridCfg(), json, eventList: [], eventFlow: [] })
const stubBox = (el: HTMLElement, w = 800, h = 600) => {
  for (const [k, v] of [['clientWidth', w], ['clientHeight', h]] as const) Object.defineProperty(el, k, { value: v, configurable: true })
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
  vi.useRealTimers(); vi.unstubAllGlobals(); vi.restoreAllMocks()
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
  return host.querySelector('#mtCanvasArea') as HTMLElement
}

describe('锁定图元不可删除（toolbar/右键/Delete 共用 store）', () => {
  it('选中锁定图元 + 普通图元 → 只删普通图元', async () => {
    await mountEdit(exportDoc([item('locked', { lock: true }), item('free')]))
    globalStore.setSelectItems(['locked', 'free'])
    globalStore.deleteSelectedItems()
    expect(globalStore.done_json.map((m) => m.id)).toEqual(['locked'])
    expect(globalStore.selected_items_id).toEqual([])
  })

  it('只选中锁定图元 → 一个都不删', async () => {
    await mountEdit(exportDoc([item('locked', { lock: true })]))
    globalStore.setSelectItems(['locked'])
    globalStore.deleteSelectedItems()
    expect(globalStore.done_json.map((m) => m.id)).toEqual(['locked'])
  })
})

describe('上传 id 与内置 tag 冲突时避让', () => {
  const taken = new Set(['text-vue', 'valve'])
  it('不冲突 → 原 id；同名覆盖 → 原 id；冲突 → -local 后缀', () => {
    expect(nextLocalFileId('pump', taken, false)).toBe('pump')
    expect(nextLocalFileId('valve', taken, true), '同名覆盖保持原语义').toBe('valve')
    expect(nextLocalFileId('text-vue', taken, false)).toBe('text-vue-local')
    expect(nextLocalFileId('valve', new Set(['valve', 'valve-local']), false)).toBe('valve-local2')
    expect(nextLocalFileId('', taken, false)).toBe('')
  })
})

describe('now-time-vue：paused 不跑定时器', () => {
  it('paused=true 时 2s 内不更新；paused=false 时更新', async () => {
    const mountOne = async (paused: boolean) => {
      const a = createApp({ render: () => h(NowTimeVue as never, { paused } as never) })
      const el = document.createElement('div')
      document.body.appendChild(el)
      a.mount(el)
      await nextTick()
      const before = el.textContent
      await vi.advanceTimersByTimeAsync(2000)
      const after = el.textContent
      a.unmount(); el.remove()
      return { before, after }
    }
    const paused = await mountOne(true)
    expect(paused.after).toBe(paused.before)
    const live = await mountOne(false)
    // 每秒都变；2s 后时间串必然不同（同秒内 fake timers 也会推进 4 次）
    expect(live.after).not.toBe(live.before)
  })
})

describe('触摸：落在图元上不由画布创建；再点图元取消 arming', () => {
  const touchEvent = (target: EventTarget, clientX: number, clientY: number) => {
    const e = new Event('touchstart', { bubbles: true, cancelable: true })
    Object.defineProperty(e, 'target', { value: target })
    ;(e as unknown as Record<string, unknown>).targetTouches = [{ clientX, clientY }]
    ;(e as unknown as Record<string, unknown>).changedTouches = [{ clientX, clientY }]
    return e
  }

  it('armed 状态下触摸图元：不新建（交给图元选中/拖动）', async () => {
    const area = await mountEdit(exportDoc([item('a')]))
    stubBox(area)
    const dzr = document.getElementById('a') as HTMLElement
    stubBox(dzr)
    globalStore.setIntention('create')
    globalStore.setCreateItemInfo({ config_key: '系统组件', item_id: 'sys-line' } as never)
    dzr.dispatchEvent(touchEvent(dzr, 120, 140))
    await nextTick()
    expect(globalStore.done_json.length, '点图元不应新建图元').toBe(1)
  })

  it('armed 状态下触摸画布空白处：创建 1 个', async () => {
    const area = await mountEdit(exportDoc([]))
    stubBox(area)
    globalStore.setIntention('create')
    globalStore.setCreateItemInfo({ config_key: '系统组件', item_id: 'sys-line' } as never)
    area.dispatchEvent(touchEvent(area, 120, 140))
    await nextTick(); await nextTick()
    expect(globalStore.done_json.length, '空白处触摸应创建').toBe(1)
  })
})
