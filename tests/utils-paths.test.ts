import { describe, it, expect } from 'vitest'
import {
  flatTree,
  getCanSetPropsById,
  getItemAttr,
  getObjValByKey,
  setItemAttr,
  setItemAttrByPath,
  toDomEventName,
} from '../src/components/mt-edit/utils'
import type { IDoneJson } from '../src/compat/compat-types'

function makeDoc(): IDoneJson[] {
  return [
    {
      id: 'p1', title: '泵', type: 'svg',
      binfo: { left: 0, top: 0, width: 100, height: 100, angle: 0 },
      props: {
        fill: { title: '填充', type: 'color', val: '#52c41a' },
        cnt: { title: '计数', type: 'number', val: 0 },
        hidden: { title: '隐藏项', type: 'switch', val: false, disabled: true },
      },
      events: [],
    },
    {
      id: 'g1', title: '组', type: 'group',
      binfo: { left: 0, top: 0, width: 200, height: 200, angle: 0 },
      props: {},
      events: [],
      children: [
        {
          id: 'c1', title: '子件', type: 'svg',
          binfo: { left: 0, top: 0, width: 50, height: 50, angle: 0 },
          props: { fill: { title: '填充', type: 'color', val: '#fff' } },
          events: [],
        },
      ],
    },
  ] as never
}

describe('A5 utils：路径读写（替代 eval）', () => {
  it('getObjValByKey 按点分路径读取', () => {
    const obj = { a: { b: { c: 42 } } }
    expect(getObjValByKey(obj, 'a.b.c')).toBe(42)
    expect(getObjValByKey(obj, 'a.x.c')).toBeUndefined()
    expect(getObjValByKey(obj, '')).toBeUndefined()
    expect(getObjValByKey(null, 'a')).toBeUndefined()
  })

  it('setItemAttrByPath 写入嵌套路径，中途缺失层级自动补 {}', () => {
    const obj: Record<string, any> = {}
    expect(setItemAttrByPath(obj as never, 'a.b.c', 1)).toBe(true)
    expect(obj.a.b.c).toBe(1)
  })

  it('setItemAttrByPath 对含注入片段的 key 不执行代码', () => {
    const obj: Record<string, any> = {}
    // maotu 用 eval('find_item.' + key + ' = val')，此 key 在 eval 下会被当代码解析
    expect(setItemAttrByPath(obj as never, 'a[0].b', 1)).toBe(true)
    // 点分路径切分后是 ['a[0]', 'b'] → 写入 obj['a[0]'].b，不产生数组下标语义
    expect(obj['a[0]'].b).toBe(1)
    expect(Array.isArray(obj.a)).toBe(false)
  })

  it('setItemAttr / getItemAttr 走路径语义（不再 eval）', async () => {
    const doc = makeDoc()
    await setItemAttr('p1', 'props.cnt.val', 7, doc)
    expect((doc[0] as any).props.cnt.val).toBe(7)
    expect(getItemAttr('p1', 'props.cnt.val', doc)).toBe(7)
  })

  it('setItemAttr 对不存在的 id 返回失败且不抛错', async () => {
    const doc = makeDoc()
    const r: any = await setItemAttr('nope', 'props.cnt.val', 1, doc)
    expect(r.status).toBe(false)
  })

  it('setItemAttr / getItemAttr 能命中 group 子图元（maotu flatTree 语义）', async () => {
    const doc = makeDoc()
    await setItemAttr('c1', 'props.fill.val', '#123456', doc)
    expect((doc[1] as any).children[0].props.fill.val).toBe('#123456')
    expect(getItemAttr('c1', 'props.fill.val', doc)).toBe('#123456')
  })
})

describe('A5 utils：flatTree', () => {
  it('keepParent=false 时 group 自身以无 children 形态出现', () => {
    const flat = flatTree(makeDoc(), false)
    const g = flat.find((f) => f.id === 'g1')
    expect(g).toBeDefined()
    expect(g!.children).toBeUndefined()
    expect(flat.find((f) => f.id === 'c1')).toBeDefined()
  })

  it('keepParent=true 时保留 group 及其 children', () => {
    const flat = flatTree(makeDoc(), true)
    const g = flat.find((f) => f.id === 'g1')
    expect(g!.children).toHaveLength(1)
  })
})

describe('A5 utils：getCanSetPropsById', () => {
  it('返回 id / binfo / props 清单，并跳过 disabled 属性', () => {
    const attrs = getCanSetPropsById(makeDoc(), 'p1')
    const values = attrs.map((a) => a.value)
    expect(values).toContain('id')
    expect(values).toContain('binfo.left')
    expect(values).toContain('props.cnt.val')
    expect(values).not.toContain('props.hidden.val')
  })

  it('图元不存在时返回空数组', () => {
    expect(getCanSetPropsById(makeDoc(), 'nope')).toEqual([])
  })
})

describe('A2 utils：DOM 事件名映射', () => {
  it('focus/blur 映射到冒泡版本 focusin/focusout', () => {
    expect(toDomEventName('focus')).toBe('focusin')
    expect(toDomEventName('blur')).toBe('focusout')
  })

  it('其余事件名保持不变', () => {
    for (const e of ['click', 'dblclick', 'mouseover', 'mouseout', 'input', 'change']) {
      expect(toDomEventName(e)).toBe(e)
    }
  })
})
