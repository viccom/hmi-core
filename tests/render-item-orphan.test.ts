import { describe, it, expect, vi, afterEach } from 'vitest'
import { createApp, h, nextTick, type App } from 'vue'

/**
 * 未注册 tag 的 svg 图元不得让整个画面崩掉（2026-12-01 深比对实证）。
 *
 * 起因：`render-item` 用 `item_json.symbol!.symbol_id` 取符号——`!` 是假的非空断言。
 * 未注册 tag 的图元（插件被移除 / 手工构造 / agent-hmi 旧格式）在归一化时按"浅展开透传"
 * 处理，**没有 symbol 字段** → 取 `symbol_id` 抛 TypeError → 整个画布渲染中断
 * （不是这个图元坏，是整屏都白掉）。
 *
 * 上游 maotu 0.6.5 同样如此（深比对：两侧都报
 * `PAGEERR: Cannot read properties of undefined (reading 'symbol_id')`），
 * 本仓的修复是有意优于上游：降级为可见占位 + 一次告警，不崩屏。
 */
let app: App | undefined
let host: HTMLElement | undefined
afterEach(() => {
  app?.unmount(); app = undefined; host?.remove(); host = undefined
  vi.restoreAllMocks()
})

const canvasCfg = () => ({ width: 800, height: 600, scale: 1, color: '', img: '', guide: false, adsorp: false, adsorp_diff: 3, transform_origin: { x: 0, y: 0 }, drag_offset: { x: 0, y: 0 } })
const gridCfg = () => ({ enabled: false, align: false, size: 10 })

/** 未注册 tag 的 svg 图元：没有 symbol 字段 */
const orphanItem = () => ({
  id: 'orphan-1', title: '孤儿图元', type: 'svg', tag: 'unregistered-tag-xyz',
  binfo: { left: 0, top: 0, width: 100, height: 100, angle: 0 },
  props: {}, events: [], ports: [], active: false, hide: false, lock: false,
  resize: true, rotate: true,
  common_animations: { val: '', delay: '', speed: '', repeat: '' },
}) as never

async function mountRenderItem(item: unknown) {
  const RenderItem = (await import('../src/components/mt-edit/components/render-item/index.vue')).default
  const errors: unknown[] = []
  const onError = (e: ErrorEvent) => errors.push(e.error ?? e.message)
  window.addEventListener('error', onError)
  app = createApp({
    render: () => h(RenderItem as never, {
      itemJson: item,
      canvasCfg: canvasCfg(),
      grid: gridCfg(),
      canvasDom: null,
      doneJson: [],
      lockState: false,
    } as never),
  })
  host = document.createElement('div')
  document.body.appendChild(host)
  app.mount(host)
  await nextTick()
  return { errors, html: host.innerHTML }
}

describe('未注册 tag 的图元：降级占位，不崩屏', () => {
  it('挂载不抛错、页面无 error 事件', async () => {
    const { errors } = await mountRenderItem(orphanItem())
    expect(errors).toEqual([])
  })

  it('渲染出可见占位（能看出是哪个 tag 缺失）', async () => {
    const { html } = await mountRenderItem(orphanItem())
    expect(html).toContain('unregistered-tag-xyz')
  })

  it('只告警一次（重渲染不刷屏）', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const RenderItem = (await import('../src/components/mt-edit/components/render-item/index.vue')).default
    const app2 = createApp({
      render: () => h(RenderItem as never, {
        itemJson: orphanItem(), canvasCfg: canvasCfg(), grid: gridCfg(), canvasDom: null, doneJson: [], lockState: false,
      } as never),
    })
    const host2 = document.createElement('div')
    document.body.appendChild(host2)
    app2.mount(host2)
    await nextTick()
    await nextTick()
    app2.unmount()
    host2.remove()
    const hits = warn.mock.calls.filter((c) => String(c[0]).includes('unregistered-tag-xyz'))
    expect(hits.length).toBe(1)
    expect(String(hits[0][0])).toContain('未注册')
  })

  it('有 symbol 的正常 svg 图元照旧渲染（不受影响）', async () => {
    const item = {
      ...(orphanItem() as unknown as Record<string, unknown>),
      symbol: { symbol_id: 'hp-ok', symbol_str: '<symbol id="hp-ok" viewBox="0 0 10 10"></symbol>', width: '10', height: '10' },
    }
    const { html, errors } = await mountRenderItem(item)
    expect(errors).toEqual([])
    expect(html).not.toContain('未注册')
  })
})
