import { describe, it, expect } from 'vitest'
import {
  coerceValue,
  createAction,
  moveAction,
  sanitizeAction,
  sanitizeActions,
} from '../src/components/mt-edit/actions-edit'

/** R-P2：声明式动作表编辑纯函数层（timer 嵌套禁令与引擎一致，避免配了不执行） */
describe('actions-edit', () => {
  it('createAction：每种类型给最小默认载荷', () => {
    expect(createAction('setProps')).toEqual({ type: 'setProps', target: '', payload: { key: '', value: '' } })
    expect(createAction('timer')).toEqual({
      type: 'timer', target: '', payload: { interval: 1000, mode: 'interval', actions: [] },
    })
    expect(createAction('js')).toEqual({ type: 'js', payload: { code: '' } })
  })

  it('sanitizeAction：未知类型/缺必填字段丢弃', () => {
    expect(sanitizeAction({ type: 'nope' } as never)).toBeNull()
    expect(sanitizeAction({ type: 'link', target: '   ' })).toBeNull()
    expect(sanitizeAction({ type: 'setProps', target: 'a', payload: { key: '' } })).toBeNull()
    expect(sanitizeAction({ type: 'js', payload: { code: '  ' } })).toBeNull()
    expect(sanitizeAction({ type: 'timer', payload: { interval: 0, actions: [{ type: 'js', payload: { code: 'x' } }] } })).toBeNull()
    expect(sanitizeAction({ type: 'timer', payload: { interval: 1000, actions: [] } })).toBeNull()
  })

  it('sanitizeAction：timer 保留 mode/子序列；子序列里 timer/clearTimer 被剔除（引擎忽略）', () => {
    const a = sanitizeAction({
      type: 'timer',
      target: 't1',
      payload: {
        interval: 500.4,
        mode: 'timeout',
        actions: [
          { type: 'clearTimer', target: 't1' },
          { type: 'js', payload: { code: 'console.log(1)' } },
        ],
      },
    })
    expect(a).toEqual({
      type: 'timer',
      target: 't1',
      payload: { interval: 500, mode: 'timeout', actions: [{ type: 'js', payload: { code: 'console.log(1)' } }] },
    })
  })

  it('sanitizeAction：timeout 只保留在非 timer/clearTimer 动作上', () => {
    expect(sanitizeAction({ type: 'link', target: 'x', timeout: 300 })?.timeout).toBe(300)
    expect(sanitizeAction({ type: 'clearTimer', target: 'x', timeout: 300 })?.timeout).toBeUndefined()
  })

  it('sanitizeActions：保持顺序、丢弃 null', () => {
    const out = sanitizeActions([
      { type: 'link', target: 'a' },
      { type: 'bad' } as never,
      { type: 'js', payload: { code: 'x' } },
    ])
    expect(out.map((a) => a.type)).toEqual(['link', 'js'])
  })

  it('moveAction：上移/下移，越界原样', () => {
    const list = [{ type: 'link', target: 'a' }, { type: 'js', payload: { code: 'x' } }] as const
    expect(moveAction(list as never, 1, -1).map((a) => a.type)).toEqual(['js', 'link'])
    expect(moveAction(list as never, 0, -1).map((a) => a.type)).toEqual(['link', 'js'])
    expect(moveAction(list as never, 0, 1).map((a) => a.type)).toEqual(['js', 'link'])
  })

  it('coerceValue：数字/布尔/null 轻量推断，其余保持字符串', () => {
    expect(coerceValue('12')).toBe(12)
    expect(coerceValue(' 1.5 ')).toBe(1.5)
    expect(coerceValue('true')).toBe(true)
    expect(coerceValue('false')).toBe(false)
    expect(coerceValue('null')).toBeNull()
    expect(coerceValue('abc')).toBe('abc')
    expect(coerceValue('')).toBe('')
  })
})
