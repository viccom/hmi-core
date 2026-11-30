import { describe, it, expect, vi, afterEach } from 'vitest'
import { readFileSync } from 'node:fs'
import { createApp, h, nextTick, ref, type App } from 'vue'
import { defineComponent } from 'vue'

// 把 Ace 编辑器换成 textarea：value 单向渲染，input 时回 emit（等价于用户在编辑器里输入）
vi.mock('vue3-ace-editor', () => ({
  VAceEditor: defineComponent({
    props: { value: String, lang: String, theme: String, options: Object },
    emits: ['update:value'],
    render() {
      return h('textarea', {
        value: this.value,
        onInput: (e: Event) => this.$emit('update:value', (e.target as HTMLTextAreaElement).value),
      })
    },
  }),
}))

/**
 * 审查 M2（review-2026-12-01）：保存走 serializeDocument，而「预览」「导出」「导入」走 0.3.1 的
 * legacy 实现——预览/导出丢 eventList/eventFlow，legacy 导入遇到未注册属性/tag 直接抛 TypeError。
 */
const runtimeItem = () => ({
  id: 'p1', title: '泵', type: 'svg', tag: 'unregistered-tag',
  binfo: { left: 0, top: 0, width: 10, height: 10, angle: 0 },
  active: false, hide: false, lock: false, resize: true, rotate: true,
  common_animations: { val: '', delay: '', speed: '', repeat: '' },
  props: { fill: { title: '填充', type: 'color', val: '#52c41a' }, custom: { title: '自定义', type: 'input', val: 'X' } },
  events: [], ports: [],
  binds: [{ id: 'b1', pel_id: 'p1', bind_id: 'dev.x', bind_name: 'x', bind_attr: 'props.fill.val', bind_mapping: [], triggers: [] }],
  symbol: { symbol_id: 'x', symbol_str: '<symbol/>', width: '1', height: '1' },
}) as never
const EVENT_LIST = [{ id: 'e1', type: 'mounted', action: 'changeAttr', change_attr: [], custom_code: 'x', trigger_rule: {} }]
const EVENT_FLOW = [{ id: 'f', name: 'n', flow_cfg: null }]
const cfg = () => ({ width: 100, height: 100, scale: 1, color: '', img: '', guide: false, adsorp: false, adsorp_diff: 3, transform_origin: { x: 0, y: 0 }, drag_offset: { x: 0, y: 0 } }) as never
const grid = () => ({ enabled: false, align: false, size: 10 }) as never

let app: App | undefined
let host: HTMLElement | undefined
async function mountComp(comp: Parameters<typeof h>[0], props: Record<string, unknown>) {
  const exposed = ref<Record<string, (...a: unknown[]) => unknown>>()
  app = createApp({ render: () => h(comp as never, { ...props, ref: exposed } as never) })
  host = document.createElement('div')
  document.body.appendChild(host)
  app.mount(host)
  await nextTick()
  return { exposed, textarea: host.querySelector('textarea') as HTMLTextAreaElement }
}
afterEach(() => {
  app?.unmount(); app = undefined; host?.remove(); host = undefined
})

describe('M2 导出：与保存路径同一实现（含 eventList/eventFlow）', () => {
  it('导出文本 = serializeDocument 的结果：props 拍平、无 symbol、带 eventList/eventFlow', async () => {
    const ExportJson = (await import('../src/components/mt-edit/components/export-json/index.vue')).default
    const { serializeDocument } = await import('../src/compat/document')
    const { textarea } = await mountComp(ExportJson, { doneJson: [runtimeItem()], canvasCfg: cfg(), gridCfg: grid(), eventList: EVENT_LIST, eventFlow: EVENT_FLOW })
    const out = JSON.parse(textarea.value)
    expect(out).toEqual(serializeDocument(cfg() as never, grid() as never, [runtimeItem()], EVENT_LIST, EVENT_FLOW).exportJson)
    expect(out.eventList).toHaveLength(1)
    expect(out.eventFlow).toHaveLength(1)
    expect(out.json[0].props).toEqual({ fill: '#52c41a', custom: 'X' })
    expect(out.json[0].symbol).toBeUndefined()
    expect(out.json[0].binds).toHaveLength(1)
  })
})

describe('M2 导入：走 normalizeDocument（不再崩溃、保留扩展字段）', () => {
  it('含未注册 tag 与未注册属性的文档可导入（legacy 实现抛 TypeError）', async () => {
    const ImportJson = (await import('../src/components/mt-edit/components/import-json/index.vue')).default
    const { globalStore } = await import('../src/components/mt-edit/store/global')
    const { exposed, textarea } = await mountComp(ImportJson, {})
    const doc = { canvasCfg: cfg(), gridCfg: grid(), json: [runtimeItem()], eventList: EVENT_LIST, eventFlow: EVENT_FLOW }
    textarea.value = JSON.stringify(doc)
    textarea.dispatchEvent(new Event('input'))
    await nextTick()
    expect(await exposed.value!.onImport!()).toBe(true)
    const imported = globalStore.done_json[0] as unknown as Record<string, unknown>
    expect((imported.props as Record<string, { val: unknown }>).custom.val).toBe('X') // 未注册属性保留
    expect((imported.binds as unknown[])).toHaveLength(1)
    expect(globalStore.eventList).toHaveLength(1)
    expect(globalStore.eventFlow).toHaveLength(1)
  })

  it('非法 JSON → 返回 false（不抛错）', async () => {
    const ImportJson = (await import('../src/components/mt-edit/components/import-json/index.vue')).default
    const { exposed, textarea } = await mountComp(ImportJson, {})
    textarea.value = '{ not json'
    textarea.dispatchEvent(new Event('input'))
    await nextTick()
    expect(await exposed.value!.onImport!()).toBe(false)
  })
})

describe('M2 三条路径不再引用 legacy 实现', () => {
  const read = (p: string) => readFileSync(new URL(p, import.meta.url), 'utf8')
  it('mt-edit/index.vue 的预览与保存都走 serializeDocument', () => {
    const src = read('../src/components/mt-edit/index.vue')
    expect(src).not.toMatch(/genExportJson|useExportJsonToDoneJson/)
    expect((src.match(/serializeDocument\(/g) ?? []).length).toBeGreaterThanOrEqual(2) // 预览 + 保存
  })
  it('legacy 组合式函数已删除，且无任何残留引用', () => {
    const files = ['../src/components/mt-edit/index.vue', '../src/components/mt-edit/components/export-json/index.vue', '../src/components/mt-edit/components/import-json/index.vue', '../src/components/mt-preview/index.vue']
    for (const f of files) expect(read(f)).not.toMatch(/genExportJson|useExportJsonToDoneJson/)
    expect(() => read('../src/components/mt-edit/composables/index.ts')).toThrow()
  })
})
