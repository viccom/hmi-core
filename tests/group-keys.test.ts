import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createApp, h, nextTick } from 'vue'
import {
  GROUP_LOCAL,
  GROUP_SYS,
  DEFAULT_GROUP_LABELS,
  RESERVED_GROUP_IDS,
  normalizeGroupKey,
} from '../src/components/mt-edit/store/groups'
import { leftAsideStore } from '../src/components/mt-edit/store/left-aside'
import LeftAside from '../src/components/mt-edit/components/layout/left-aside/index.vue'
import type { ILeftAsideConfigItem } from '../src/components/mt-edit/store/types'

/**
 * 五问约束 A2：分组「逻辑键」与「展示名」分离。
 * - Map key = 稳定 id（'@sys'/'@local'），换语言/改品牌名不动数据；
 * - 展示名 = labels[key] ?? 默认包；registerConfig 第三参可带 label；
 * - 旧保留名（'系统组件'/'本地文件'）归一到逻辑 id（宿主老代码不静默建第二组）。
 */
const sym = (id: string, title: string): ILeftAsideConfigItem =>
  ({ id, title, type: 'svg', svg: '<svg></svg>', props: {},
     common_animations: { val: '', delay: '', speed: '', repeat: '' } } as unknown as ILeftAsideConfigItem)

describe('groups 常量与归一', () => {
  it('保留 id 稳定；normalizeGroupKey 归一旧展示名', () => {
    expect(GROUP_SYS).toBe('@sys')
    expect(GROUP_LOCAL).toBe('@local')
    expect(normalizeGroupKey('系统组件')).toBe(GROUP_SYS)
    expect(normalizeGroupKey('本地文件')).toBe(GROUP_LOCAL)
    expect(normalizeGroupKey('泵类')).toBe('泵类')
    expect(RESERVED_GROUP_IDS.has(GROUP_SYS)).toBe(true)
    expect(DEFAULT_GROUP_LABELS[GROUP_LOCAL]).toBe('本地文件')
  })
})

describe('leftAsideStore：展示名与 key 分离', () => {
  it('registerConfig 用中文组名 → key 即该名，展示不变（行业包行为兼容）', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    leftAsideStore.registerConfig('测试组', [sym('t1', 'T1')])
    expect(leftAsideStore.config.has('测试组')).toBe(true)
    expect(leftAsideStore.getGroupLabel('测试组')).toBe('测试组')
    warn.mockRestore()
  })

  it('registerConfig 传逻辑 id + label → key 稳定、展示可换', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    leftAsideStore.registerConfig('pump', [sym('p1', 'P')], { label: '泵类' })
    expect(leftAsideStore.config.has('pump')).toBe(true)
    expect(leftAsideStore.getGroupLabel('pump')).toBe('泵类')
    warn.mockRestore()
  })

  it('用旧保留名 registerConfig → 归一命中逻辑 id 且被拒（不建第二组）', () => {
    const info = vi.spyOn(console, 'log').mockImplementation(() => {})
    const before = leftAsideStore.config.size
    leftAsideStore.registerConfig('系统组件', [sym('x', 'X')])
    expect(leftAsideStore.config.size).toBe(before) // 未新增
    expect(leftAsideStore.config.has('@sys')).toBe(true)
    info.mockRestore()
  })

  it('getGroupLabel 对未登记键回退自身', () => {
    expect(leftAsideStore.getGroupLabel('未知组')).toBe('未知组')
  })
})

describe('BUG-1 回归：setGroupLabel 必须反映到组件（解析链三通路一致）', () => {
  let app: ReturnType<typeof createApp> | undefined
  let host: HTMLElement | undefined
  afterEach(() => {
    try { app?.unmount() } catch { /* */ }
    app = undefined; host?.remove(); host = undefined
  })

  it('setGroupLabel 写入的展示名，不传 groupLabels prop 的组件也显示（解析链含 store）', async () => {
    leftAsideStore.setGroupLabel('pump-fix', '泵类')
    const config = new Map<string, ILeftAsideConfigItem[]>([
      [GROUP_LOCAL, []],
      ['pump-fix', [sym('hp-x', 'X')]],
    ])
    app = createApp({ render: () => h(LeftAside as never, { leftAsideConfig: config } as never) })
    host = document.createElement('div')
    document.body.appendChild(host)
    app.mount(host)
    await nextTick(); await nextTick()
    const headers = [...host.querySelectorAll('.el-collapse-item__header')].map((x) => x.textContent!.trim())
    expect(headers, JSON.stringify(headers)).toContain('泵类')
    expect(headers).not.toContain('pump-fix')
  })
})

describe('LeftAside 组件：注入 groupLabels 覆盖展示（不改数据键）', () => {
  let app: ReturnType<typeof createApp> | undefined
  let host: HTMLElement | undefined
  afterEach(() => {
    try { app?.unmount() } catch { /* */ }
    app = undefined; host?.remove(); host = undefined
  })

  async function mountWith(labels: Record<string, string>) {
    const config = new Map<string, ILeftAsideConfigItem[]>([
      [GROUP_LOCAL, []],
      [GROUP_SYS, [sym('line', '连线')]],
      ['pump', [sym('hp-pump', '离心泵')]],
    ])
    app = createApp({ render: () => h(LeftAside as never, { leftAsideConfig: config, groupLabels: labels } as never) })
    host = document.createElement('div')
    document.body.appendChild(host)
    app.mount(host)
    await nextTick(); await nextTick()
    return host
  }

  it('英文 labels → 折叠面板显示英文，但 create_item 用的仍是逻辑键', async () => {
    const el = await mountWith({ [GROUP_SYS]: 'System', [GROUP_LOCAL]: 'Local', pump: 'Pumps' })
    const headers = [...el.querySelectorAll('.el-collapse-item__header')].map((h) => h.textContent!.trim())
    expect(headers).toContain('System')
    expect(headers).toContain('Pumps')
    expect(headers).not.toContain('系统组件')
    // 数据键未变：@local 桶仍在（putLocalBucket 用 GROUP_LOCAL）
    expect(el.querySelector('#mt-left-aside')).not.toBeNull()
  })

  it('不传 labels → 用 core 默认 zh-CN 包', async () => {
    const el = await mountWith({})
    const headers = [...el.querySelectorAll('.el-collapse-item__header')].map((h) => h.textContent!.trim())
    expect(headers).toContain('系统组件')
  })
})
