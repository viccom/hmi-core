import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createApp, h, nextTick, type App } from 'vue'
import { normalizeDocument } from '../src/compat/document'
import type { RegisteredConfig } from '../src/compat/document'
import MtEdit from '../src/components/mt-edit/index.vue'

/**
 * 子代理审查（2026-12-02，中危 1）的回归测试：
 * 「JSON 可解析但结构残缺」的文档（`{"json":[]}` 等）此前会让 canvasCfg/gridCfg 变
 * undefined/{}, 渲染读 `.scale`/`.enabled` 抛错 → 画布消失、导入对话框关不掉、只能刷新。
 *
 * 修复分两层：
 *  - normalizeDocument 补默认值（setImportJson / 宿主服务端文档走这条，容忍修补）；
 *  - 返回的 fatal 标记结构残缺，import-json 在写 store 前拒绝（用户看到「导入失败」）。
 */
const registry = (): RegisteredConfig => ({ config: new Map() })

const canvasCfg = () => ({
  width: 800, height: 600, scale: 1, color: '#fff', img: '', guide: false, adsorp: false,
  adsorp_diff: 3, transform_origin: { x: 0, y: 0 }, drag_offset: { x: 0, y: 0 },
})
const gridCfg = () => ({ enabled: false, align: false, size: 10 })
const item = (id: string) => ({
  id, title: id, tag: 'text-vue',
  binfo: { left: 10, top: 10, width: 50, height: 20, angle: 0 },
  props: { text: 'OK', fill: '#000' },
  resize: true, rotate: true, lock: false, active: false, hide: false,
  common_animations: { val: '', delay: '', speed: '', repeat: '' }, events: [], ports: [],
})

describe('normalizeDocument：残缺文档补默认值且标记 fatal', () => {
  it('{"json":[]}：fatal=true，canvasCfg/gridCfg 仍是合法形状', () => {
    const r = normalizeDocument({ json: [] } as never, registry())
    expect(r.fatal).toBe(true)
    expect(r.repaired).toBe(true)
    expect(typeof r.canvasCfg.scale).toBe('number')
    expect(r.canvasCfg.scale).toBeGreaterThan(0)
    expect(typeof r.gridCfg.enabled).toBe('boolean')
    expect(r.canvasCfg.transform_origin).toEqual({ x: 0, y: 0 })
    expect(r.importDoneJson).toEqual([])
  })

  it('canvasCfg/gridCfg 为空对象：补默认值，不算结构性残缺', () => {
    const r = normalizeDocument({ canvasCfg: {}, gridCfg: {}, json: [] } as never, registry())
    expect(r.fatal).toBe(false)
    expect(r.repaired).toBe(true)
    expect(r.canvasCfg.width).toBeGreaterThan(0)
    expect(r.gridCfg.size).toBeGreaterThan(0)
  })

  it('类型错误的值被替换为默认值（scale=0 / width="x" / guide=1）', () => {
    const r = normalizeDocument({
      canvasCfg: { ...canvasCfg(), scale: 0, width: 'x' as never, guide: 1 as never },
      gridCfg: gridCfg(), json: [],
    } as never, registry())
    expect(r.repaired).toBe(true)
    expect(r.canvasCfg.scale).toBe(1)
    expect(r.canvasCfg.width).toBe(1920)
    expect(r.canvasCfg.guide).toBe(true)
  })

  it('json 不是数组：fatal=true 且归一化为空列表（不抛错）', () => {
    const r = normalizeDocument({ canvasCfg: canvasCfg(), gridCfg: gridCfg(), json: 'x' } as never, registry())
    expect(r.fatal).toBe(true)
    expect(r.importDoneJson).toEqual([])
  })

  it('合法文档：fatal=false、repaired=false（不误伤存量文档）', () => {
    const r = normalizeDocument({ canvasCfg: canvasCfg(), gridCfg: gridCfg(), json: [item('a')] } as never, registry())
    expect(r.fatal).toBe(false)
    expect(r.repaired).toBe(false)
    expect(r.importDoneJson).toHaveLength(1)
  })

  it('旧文档缺个别可选项（无 adsorp_diff/transform_origin）：修补但不 fatal', () => {
    const legacy = { width: 800, height: 600, scale: 1, color: '#fff', img: '', guide: false, adsorp: false }
    const r = normalizeDocument({ canvasCfg: legacy, gridCfg: gridCfg(), json: [] } as never, registry())
    expect(r.fatal).toBe(false)
    expect(r.repaired).toBe(true)
    expect(r.canvasCfg.adsorp_diff).toBe(5)
  })
})

describe('MtEdit.setImportJson：残缺文档不得让画布崩掉', () => {
  let app: App | undefined
  let host: HTMLElement | undefined
  beforeEach(() => {
    if (!('ResizeObserver' in window)) vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} })
  })
  afterEach(() => {
    try { app?.unmount() } catch { /* 已卸载 */ }
    app = undefined; host?.remove(); host = undefined
    vi.unstubAllGlobals(); vi.restoreAllMocks()
  })

  it('宿主传入 {"json":[]}：画布仍在、无 undefined.scale 类未捕获错误', async () => {
    const logged: string[] = []
    const errSpy = vi.spyOn(console, 'error').mockImplementation((...a) => { logged.push(String(a[0])) })
    const editor = { setImportJson: null as null | ((d: unknown) => boolean) }
    app = createApp({
      render: () => h(MtEdit as never, {
        ref: (r: { setImportJson: (d: unknown) => boolean }) => { if (r) editor.setImportJson = r.setImportJson },
      } as never),
    })
    host = document.createElement('div')
    document.body.appendChild(host)
    app.mount(host)
    await nextTick()
    editor.setImportJson!({ json: [] })
    await nextTick(); await nextTick()
    errSpy.mockRestore()
    expect(host.querySelector('#mtCanvasArea'), '画布容器应仍在').not.toBeNull()
    expect(logged.filter((m) => /Cannot read properties of undefined/.test(m))).toEqual([])
  })
})
