import { describe, it, expect, afterEach, vi } from 'vitest'
import { createApp, h, nextTick, ref, type App } from 'vue'
import { defineComponent } from 'vue'

vi.mock('vue3-ace-editor', () => ({
  VAceEditor: defineComponent({ props: { value: String }, render() { return h('div') } }),
}))

/**
 * 审查低危项（globalStore 单例残留，原标"未逐一核对"）：`MtEdit.setImportJson` 换了文档，
 * 但编辑器的瞬态状态没跟着重置——`intention`（当前绘制意图）、`create_item_info`（拖入模板）、
 * `selected_items_id`（旧选中）、`lock`（锁定）。同一实例连续打开两个画面时，新画面会沿用
 * 上一个画面残留的意图与选中，拖入新图元用的还是旧模板。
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

async function mountEditor() {
  const MtEdit = (await import('../src/components/mt-edit/index.vue')).default
  const { globalStore } = await import('../src/components/mt-edit/store/global')
  const { cacheStore } = await import('../src/components/mt-edit/store/cache')
  const editor = ref<{ setImportJson: (d: unknown) => boolean }>()
  app = createApp({ render: () => h(MtEdit as never, { ref: editor } as never) })
  host = document.createElement('div'); document.body.appendChild(host); app.mount(host)
  await nextTick()
  return { editor, globalStore, cacheStore }
}

describe('setImportJson 重置编辑器瞬态状态', () => {
  it('intention / create_item_info / selected_items_id / lock 都被重置', async () => {
    const { editor, globalStore } = await mountEditor()
    editor.value!.setImportJson(doc('A'))
    await nextTick()
    // 模拟编辑器里残留的状态：正在画线、拖入了模板、选中了图元、锁定了画布
    globalStore.setIntention('create')
    globalStore.setCreateItemInfo({ id: 'tpl', tag: 'ah-pump' } as never)
    globalStore.setSelectItems(['ghost-item'])
    globalStore.lock = true
    editor.value!.setImportJson(doc('B'))
    await nextTick()
    expect(globalStore.intention).toBe('none')
    expect(globalStore.create_item_info).toBeNull()
    expect(globalStore.selected_items_id).toEqual([])
    expect(globalStore.lock).toBe(false)
  })

  it('复制缓存（cacheStore.copy）随文档切换清空——不把上个画面的图元粘到新画面', async () => {
    const { editor, globalStore, cacheStore } = await mountEditor()
    editor.value!.setImportJson(doc('A'))
    await nextTick()
    cacheStore.setCopy([{ id: 'old', tag: 'ah-pump' }] as never)
    editor.value!.setImportJson(doc('B'))
    await nextTick()
    expect(cacheStore.copy).toEqual([])
  })
})
