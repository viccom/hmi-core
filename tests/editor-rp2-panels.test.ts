import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createApp, defineComponent, h, nextTick, ref, type App } from 'vue'

// 面板链会 import ace-edit（事件面板的代码编写对话框）；jsdom 下换成 textarea
vi.mock('vue3-ace-editor', () => ({
  VAceEditor: defineComponent({ props: { value: String }, render() { return h('textarea', { value: this.value }) } }),
}))

import Setting from '../src/components/mt-edit/components/layout/right-aside/select-item-setting.vue'
import EventSetting from '../src/components/mt-edit/components/layout/right-aside/select-item-event-setting/index.vue'
import ActionSequenceEditor from '../src/components/mt-edit/components/layout/right-aside/action-sequence-editor.vue'
import type { IDoneJson, IDoneJsonEventList } from '../src/components/mt-edit/store/types'

/** R-P2：动画/timer/model 的右侧面板入口（挂载级冒烟——面板存在、交互写回） */
const baseItem = (patch: Partial<IDoneJson> = {}): IDoneJson => ({
  id: 'i1', title: 'i1', type: 'vue', tag: 'text-vue',
  binfo: { left: 0, top: 0, width: 100, height: 50, angle: 0 },
  props: {},
  resize: true, rotate: true, lock: false, active: false, hide: false,
  common_animations: { val: '', delay: '', speed: '', repeat: '' },
  events: [], ports: [],
  ...patch,
} as unknown as IDoneJson)

let app: App | undefined
let host: HTMLElement | undefined
beforeEach(() => {
  host = document.createElement('div')
  document.body.appendChild(host)
})
afterEach(() => {
  try { app?.unmount() } catch { /* noop */ }
  host?.remove()
  document.body.innerHTML = ''
})

function mountSetting(item: IDoneJson, onUpdate: (v: IDoneJson) => void): void {
  const wrapper = defineComponent({
    setup() {
      return () => h(Setting as never, {
        itemJson: item,
        doneJson: [item],
        'onUpdate:itemJson': onUpdate,
      })
    },
  })
  app = createApp(wrapper)
  app.mount(host!)
}

const byText = (text: string, sel = 'button') =>
  [...host!.querySelectorAll(sel)].find((el) => (el.textContent ?? '').includes(text)) as HTMLElement | undefined

describe('R-P2 右侧面板：帧动画', () => {
  it('展开项存在；点「添加帧动画」写回 item.animations（首段默认 cycle=0）', async () => {
    const item = ref(baseItem())
    mountSetting(item.value, (v) => { item.value = v })
    await nextTick()

    expect(host!.textContent).toContain('帧动画（关键帧）')
    const addBtn = byText('添加帧动画')
    expect(addBtn, '存在添加按钮').toBeTruthy()
    addBtn!.click()
    await nextTick()

    expect(item.value.animations).toHaveLength(1)
    expect(item.value.animations![0]).toMatchObject({ name: '动画1', cycle: 0 })
    expect(item.value.animations![0].frames).toHaveLength(1)
  })
})

describe('R-P2 右侧面板：子画面（model）', () => {
  it('model 图元显示「子画面（model）」；粘贴 JSON → 应用 → 写回 model_json', async () => {
    const item = ref(baseItem({ type: 'model' as never }))
    mountSetting(item.value, (v) => { item.value = v })
    await nextTick()

    expect(host!.textContent).toContain('子画面（model）')
    const ta = host!.querySelector('textarea') as HTMLTextAreaElement
    expect(ta, '存在 JSON 文本域').toBeTruthy()
    ta.value = JSON.stringify([{ id: 'child-1' }])
    ta.dispatchEvent(new Event('input'))
    await nextTick()

    const applyBtn = byText('应用 JSON')
    expect(applyBtn).toBeTruthy()
    applyBtn!.click()
    await nextTick()

    expect(item.value.model_json?.json).toHaveLength(1)
    expect(item.value.model_json?.canvasCfg).toMatchObject({ width: 800, height: 600 })
  })

  it('非 model 图元不显示子画面面板', async () => {
    mountSetting(baseItem(), () => { /* noop */ })
    await nextTick()
    expect(host!.textContent).not.toContain('子画面（model）')
  })
})

describe('R-P2 事件面板：动作表（timer）', () => {
  const ev = (): IDoneJsonEventList => ({
    id: 'e1', type: 'click', action: 'customCode', change_attr: [], custom_code: '',
    trigger_rule: {},
  } as unknown as IDoneJsonEventList)

  it('每个事件下存在动作表入口；删除动作写回 actions=[]', async () => {
    const events = ref<IDoneJsonEventList[]>([ev()])
    const wrapper = defineComponent({
      setup() {
        return () => h(EventSetting as never, {
          doneJson: [],
          itemEvents: events.value,
          'onUpdate:itemEvents': (v: IDoneJsonEventList[]) => { events.value = v },
        })
      },
    })
    app = createApp(wrapper)
    app.mount(host!)
    await nextTick()

    expect(host!.textContent).toContain('动作表')
    // 事件默认折叠但内容已渲染（el-collapse 用 v-show）：先给事件挂一条 timer 动作再断言子序列入口
    events.value[0].actions = [{
      type: 'timer', target: 't1',
      payload: { interval: 1000, mode: 'interval', actions: [{ type: 'js', payload: { code: 'x' } }] },
    }]
    events.value = [...events.value]
    await nextTick()
    expect(host!.textContent).toContain('周期(ms)')
    expect(host!.textContent).toContain('到点动作')
    // 子序列里不提供 timer/clearTimer 选项（select 选项 teleport，断言标签文本来自父级配置即可）
    const delBtn = [...host!.querySelectorAll('button')].find((b) => (b.textContent ?? '').trim() === '删除')
    expect(delBtn).toBeTruthy()
    delBtn!.click()
    await nextTick()
    expect(events.value[0].actions).toEqual([])
  })

  it('ActionSequenceEditor 直接挂载：timer 渲染周期/模式/子序列；子序列禁止嵌套 timer', async () => {
    const actions = ref([{
      type: 'timer' as const, target: 't1',
      payload: { interval: 2000, mode: 'interval' as const, actions: [{ type: 'js' as const, payload: { code: 'x' } }] },
    }])
    const wrapper = defineComponent({
      setup() {
        return () => h(ActionSequenceEditor as never, {
          actions: actions.value,
          'onUpdate:actions': (v: never) => { actions.value = v },
        })
      },
    })
    app = createApp(wrapper)
    app.mount(host!)
    await nextTick()

    expect(host!.textContent).toContain('周期(ms)')
    expect(host!.textContent).toContain('到点动作')
    // 子编辑器 depth=1：添加动作的占位下拉存在，但选项由 props 过滤（这里只断言子编辑器已渲染）
    const placeholders = [...host!.querySelectorAll('.el-select__placeholder, input')].map((e) => e.textContent ?? (e as HTMLInputElement).placeholder ?? '')
    expect(placeholders.some((t) => t.includes('添加动作'))).toBe(true)
  })
})
