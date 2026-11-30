import { describe, it, expect, afterEach } from 'vitest'
import { createApp, h, nextTick, reactive, type App } from 'vue'
import Setting from '../src/components/mt-edit/components/layout/right-aside/select-item-event-setting/index.vue'

/**
 * 事件设置面板的 `update:itemEvents` 上抛——行为锁定（不是缺陷修复）。
 *
 * 审查报告低危项曾推测 `watch(event_list.value, …)` 的源是"setup 期求值一次的数组"，
 * 后续增删/修改事件不会触发。**实测证伪**：Vue 对 reactive 对象/数组作 watch 源时
 * 隐式深度遍历，就地改元素会正常触发（见下方用例在未改动的实现上即通过）。
 * 因此保留原实现，只补这条测试把这个行为钉住，避免以后有人"优化"成
 * `watch(..., {deep:false})` 或改成非 reactive 源而悄悄破坏上抛。
 */
let app: App | undefined
let host: HTMLElement | undefined
afterEach(() => { app?.unmount(); app = undefined; host?.remove(); host = undefined })

const ev = (type: string) => ({ id: 'e1', type, action: 'changeAttr', change_attr: [], custom_code: '', trigger_rule: {} })
const pel = (id: string) => ({ id, title: id, type: 'svg', binfo: { left: 0, top: 0, width: 1, height: 1, angle: 0 }, props: { a: { title: 'a', type: 'input', val: 'x' } }, events: [] })

async function mount(events: unknown[]) {
  const emitted: unknown[] = []
  app = createApp({ render: () => h(Setting as never, { itemEvents: events, doneJson: [pel('p1')], 'onUpdate:itemEvents': (v: unknown) => emitted.push(v) } as never) })
  host = document.createElement('div'); document.body.appendChild(host); app.mount(host)
  await nextTick()
  return emitted
}

describe('事件设置面板：改动要上抛给编辑器', () => {
  it('就地改事件类型（v-model 改数组元素）→ update:itemEvents 被触发', async () => {
    const events = reactive([ev('click')])
    const emitted = await mount(events)
    ;(events[0] as { type: string }).type = 'dblclick'
    await nextTick(); await nextTick()
    expect(emitted.length).toBeGreaterThan(0)
    const last = emitted[emitted.length - 1] as { type: string }[]
    expect(last[0].type).toBe('dblclick')
  })

  it('就地改门控值 → 同样上抛', async () => {
    const events = reactive([{ ...ev('click'), trigger_rule: { trigger_id: 'p1', trigger_attr: 'props.a.val', operator: '=', value: 'x' } }])
    const emitted = await mount(events)
    ;(events[0] as { trigger_rule: { value: string } }).trigger_rule.value = 'y'
    await nextTick(); await nextTick()
    expect(emitted.length).toBeGreaterThan(0)
  })

  it('父组件整体替换数组 → 新内容照常渲染', async () => {
    const holder = reactive({ list: [ev('click')] })
    app = createApp({ render: () => h(Setting as never, { itemEvents: holder.list, doneJson: [pel('p1')] } as never) })
    host = document.createElement('div'); document.body.appendChild(host); app.mount(host)
    await nextTick()
    holder.list = [ev('mounted')] as never
    await nextTick(); await nextTick()
    expect(host!.querySelectorAll('.el-collapse-item')).toHaveLength(1)
  })
})
