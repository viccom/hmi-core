import { describe, it, expect } from 'vitest'
import { blankModelJson, parseModelJsonInput, stringifyModelJson } from '../src/components/mt-edit/model-edit'

/** R-P2：model 子画面 JSON 解析（宽容两形态，非法输入显式报错） */
describe('model-edit', () => {
  it('blankModelJson：默认 800x600 + 空 items', () => {
    const m = blankModelJson()
    expect(m.canvasCfg.width).toBe(800)
    expect(m.canvasCfg.height).toBe(600)
    expect(m.json).toEqual([])
  })

  it('parseModelJsonInput：裸 items 数组 → 默认画布', () => {
    const m = parseModelJsonInput(JSON.stringify([{ id: 'a' }]))
    expect(m.canvasCfg).toMatchObject({ width: 800, height: 600 })
    expect(m.json).toHaveLength(1)
  })

  it('parseModelJsonInput：{canvasCfg,json} 形态保留画布尺寸与 gridCfg', () => {
    const m = parseModelJsonInput(JSON.stringify({
      canvasCfg: { width: 400, height: 300, scale: 1 },
      gridCfg: { enabled: true, size: 20 },
      json: [{ id: 'a' }],
    }))
    expect(m.canvasCfg.width).toBe(400)
    expect(m.canvasCfg.height).toBe(300)
    expect(m.gridCfg).toMatchObject({ size: 20 })
  })

  it('parseModelJsonInput：非法 JSON / 未知形态 / 非对象子项 → 抛错（不静默）', () => {
    expect(() => parseModelJsonInput('{bad')).toThrow(/JSON 解析失败/)
    expect(() => parseModelJsonInput('{"a":1}')).toThrow(/无法识别/)
    expect(() => parseModelJsonInput('[1]')).toThrow(/不是对象/)
  })

  it('stringifyModelJson：空值返回空串，对象稳定缩进', () => {
    expect(stringifyModelJson(undefined)).toBe('')
    expect(JSON.parse(stringifyModelJson(blankModelJson()))).toMatchObject({ json: [] })
  })
})
