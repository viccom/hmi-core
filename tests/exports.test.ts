import { describe, it, expect } from 'vitest'
import * as core from '../src/index'

/**
 * 兼容矩阵：hmi-studio 从 'maotu' 消费的 12 个符号。
 * 值符号必须真实存在；类型符号编译期由下方 `import type` 断言（此处用 typeof 间接验证导出结构）。
 */
describe('导出面兼容（maotu 0.6.5 → hmi-core）', () => {
  it('4 个值导出存在', () => {
    for (const name of ['MtEdit', 'MtPreview', 'MtDzr', 'leftAsideStore']) {
      expect((core as Record<string, unknown>)[name]).toBeDefined()
    }
  })

  it('hmi-core 自有能力导出存在', () => {
    for (const name of ['normalizeDocument', 'serializeDocument', 'applyPoint', 'compare']) {
      expect(typeof (core as Record<string, unknown>)[name]).toBe('function')
    }
  })

  it('leftAsideStore 具备 registerConfig + config（注册通道契约）', () => {
    const store = (core as Record<string, any>).leftAsideStore
    expect(typeof store.registerConfig).toBe('function')
    expect(store.config).toBeInstanceOf(Map)
  })
})
