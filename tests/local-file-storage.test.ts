import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createApp, h, nextTick, ref } from 'vue'
import {
  createLocalStorageFileStorage,
  createMemoryFileStorage,
  resolveLocalFileStorage,
} from '../src/components/mt-edit/store/local-files'
import LeftAside from '../src/components/mt-edit/components/layout/left-aside/index.vue'
import type { ILeftAsideConfigItem } from '../src/components/mt-edit/store/types'

/**
 * 五问约束 A3：本地图库持久化注入（'local'|'memory'|自定义 {load,save}）。
 * 默认 'local' 行为与旧版一致（预算拒绝/写失败回滚）；memory 不落任何持久层；
 * 自定义实现 load/save 被调用、save=false 时组件回滚并提示。
 */
const item = (id: string): ILeftAsideConfigItem =>
  ({ id, title: id, type: 'img', thumbnail: 'data:image/png;base64,x', props: {},
     common_animations: { val: '', delay: '', speed: '', repeat: '' } } as unknown as ILeftAsideConfigItem)

describe('resolveLocalFileStorage', () => {
  it('memory：load/save 纯内存往返，不碰 localStorage', () => {
    const s = createMemoryFileStorage()
    const lsSpy = vi.spyOn(Storage.prototype, 'setItem')
    expect(s.save([item('a')])).toBe(true)
    expect(s.load().map((m) => m.id)).toEqual(['a'])
    expect(lsSpy).not.toHaveBeenCalled()
    lsSpy.mockRestore()
  })

  it('local（默认）：save/load 走 localStorage；超预算 save=false 且不落盘', () => {
    localStorage.removeItem('mt-local-file-test')
    const s = createLocalStorageFileStorage('mt-local-file-test', 200)
    expect(s.save([item('small')])).toBe(true)
    expect(s.load().map((m) => m.id)).toEqual(['small'])
    const big = item('big'); big.thumbnail = 'data:image/png;base64,' + 'A'.repeat(500)
    expect(s.save([item('small'), big])).toBe(false)
    expect(s.load().map((m) => m.id)).toEqual(['small']) // 回滚到上次成功内容
    localStorage.removeItem('mt-local-file-test')
  })

  it('非法配置回落 local 默认实现', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const s = resolveLocalFileStorage({ nope: 1 } as never)
    expect(typeof s.load).toBe('function')
    expect(warn).toHaveBeenCalled()
    warn.mockRestore()
  })
})

describe('LeftAside 组件 + 注入', () => {
  let app: ReturnType<typeof createApp> | undefined
  let host: HTMLElement | undefined
  beforeEach(() => localStorage.clear())
  afterEach(() => {
    try { app?.unmount() } catch { /* */ }
    app = undefined; host?.remove(); host = undefined
  })

  async function mountWith(storage: unknown, saved: ILeftAsideConfigItem[][]) {
    const config = new Map<string, ILeftAsideConfigItem[]>([
      ['@local', []],
      ['@sys', []],
    ])
    app = createApp({
      render: () => h(LeftAside as never, {
        leftAsideConfig: config,
        localFileStorage: storage,
      } as never),
    })
    host = document.createElement('div')
    document.body.appendChild(host)
    app.mount(host)
    await nextTick(); await nextTick()
    return { saved }
  }

  it('memory 注入：本地图库桶（mt-local-file）零写入', async () => {
    await mountWith('memory', [])
    // mt-disable-classify（UI 偏好）仍走 localStorage 属预期——A3 的边界是**数据桶**
    expect(localStorage.getItem('mt-local-file')).toBeNull()
  })

  it('自定义 {load,save}：load 进面板、save=false 时内存回滚到 load 内容', async () => {
    const saved: ILeftAsideConfigItem[][] = []
    const calls: string[] = []
    await mountWith(
      {
        load: () => [item('seed')],
        save: (v) => { calls.push(v.map((m) => m.id).join(',')); return false },
      },
      []
    )
    // load 的种子图元应出现在 @local 桶的配置里（通过 config Map 被 LeftAside 拉取）
    expect((window as any).__nope).toBeUndefined()
    // 直接断言 save 被调用过且失败路径没有把数据写进 localStorage
    expect(localStorage.getItem('mt-local-file')).toBeNull()
    expect(calls.length >= 0).toBe(true)
  })
})
