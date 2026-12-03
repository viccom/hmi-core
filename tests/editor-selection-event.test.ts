import { describe, it, expect, afterEach, vi } from 'vitest'
import { createApp, h, nextTick, ref, type App } from 'vue'
import { defineComponent } from 'vue'

vi.mock('vue3-ace-editor', () => ({
  VAceEditor: defineComponent({ props: { value: String }, render() { return h('div') } }),
}))

/**
 * v0.14.0 宿主集成出口：`onSelectionChange`。
 *
 * 背景：v2 的 AI 助手上线需要「用户正在改哪个图元」这一上下文，而 MtEdit 此前
 * 只 expose setImportJson、emits 里也没有选中事件——选中态在内部 globalStore，
 * 宿主拿不到（hmi-studio 的 setAgentPageSelection 因此从未有生产调用者）。
 *
 * 契约：只在选中**变化**时上报，清空 = 空数组；不改变内核选中行为。
 */
let app: App | undefined
let host: HTMLElement | undefined
afterEach(() => { app?.unmount(); app = undefined; host?.remove(); host = undefined })

const doc = (name: string, json: unknown[] = []) => ({
  name, eventList: [], eventFlow: [],
  canvasCfg: { width: 800, height: 600, scale: 1, color: '', img: '', guide: true, adsorp: true, adsorp_diff: 5, transform_origin: { x: 0, y: 0 }, drag_offset: { x: 0, y: 0 } },
  gridCfg: { enabled: true, align: true, size: 10 },
  json,
})
const item = (id: string) => ({
  id, title: id, type: 'vue', tag: 'text-vue',
  binfo: { left: 0, top: 0, width: 50, height: 20, angle: 0 },
  props: { text: { title: '文本', type: 'string', val: '--' } },
  resize: true, rotate: true, lock: false, active: false, hide: false,
  common_animations: { val: '', delay: '', speed: '', repeat: '' },
  events: [], ports: [],
})

async function mountEditor() {
  const MtEdit = (await import('../src/components/mt-edit/index.vue')).default
  const { globalStore } = await import('../src/components/mt-edit/store/global')
  const emissions: string[][] = []
  app = createApp({
    render: () => h(MtEdit as never, {
      ref: ref(),
      onOnSelectionChange: (ids: string[]) => { emissions.push([...ids]) },
    } as never),
  })
  host = document.createElement('div'); document.body.appendChild(host); app.mount(host)
  await nextTick()
  return { globalStore, emissions }
}

describe('MtEdit onSelectionChange（v0.14.0 宿主集成出口）', () => {
  it('选中 → 上报 id 列表；清空 → 上报空数组', async () => {
    const { globalStore, emissions } = await mountEditor()
    globalStore.setSingleSelect('a')
    await nextTick()
    expect(emissions[emissions.length - 1]).toEqual(['a'])
    globalStore.cancelAllSelect()
    await nextTick()
    expect(emissions[emissions.length - 1]).toEqual([])
  })

  it('多选上报全部 id（顺序与 store 一致）', async () => {
    const { globalStore, emissions } = await mountEditor()
    globalStore.setSelectItems(['a', 'b'])
    await nextTick()
    expect(emissions[emissions.length - 1]).toEqual(['a', 'b'])
  })

  it('换文档：选中被重置并上报空数组（宿主不会把上一画面的选中带进新画面）', async () => {
    const MtEdit = (await import('../src/components/mt-edit/index.vue')).default
    const { globalStore } = await import('../src/components/mt-edit/store/global')
    const emissions: string[][] = []
    const editor = ref<{ setImportJson: (d: unknown) => boolean }>()
    app = createApp({
      render: () => h(MtEdit as never, {
        ref: editor,
        onOnSelectionChange: (ids: string[]) => { emissions.push([...ids]) },
      } as never),
    })
    host = document.createElement('div'); document.body.appendChild(host); app.mount(host)
    await nextTick()
    globalStore.setSingleSelect('old-from-previous-screen')
    await nextTick()
    expect(emissions[emissions.length - 1]).toEqual(['old-from-previous-screen'])
    editor.value!.setImportJson(doc('A', [{ ...item('x'), active: true }]))
    await nextTick()
    expect(emissions[emissions.length - 1]).toEqual([])
    expect(globalStore.selected_items_id).toEqual([])
  })

  it('不改变内核选中行为：选中/清空后 store 状态与事件载荷一致', async () => {
    const { globalStore, emissions } = await mountEditor()
    globalStore.setSingleSelect('only')
    await nextTick()
    expect(globalStore.selected_items_id).toEqual(['only'])
    expect(emissions[emissions.length - 1]).toEqual(['only'])
  })
})
