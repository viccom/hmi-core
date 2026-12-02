import { describe, it, expect, vi } from 'vitest'
import type { SceneStoreAdapter, SceneSaveResult } from '../src/scene3d/store-adapter'
import type { SceneDoc } from '../src/scene3d/scene-doc'
import { emptyAssetLibrary, type SceneAssetEntry } from '../src/scene3d/asset-library'

/**
 * B1 契约回归：SceneStoreAdapter 的乐观锁语义（mock 实现侧）与 AssetLibrary 空库。
 * 契约要点：conflict 不抛（返回值判别）；实现必须保证 conflict 不写入。
 */
const doc = (name: string): SceneDoc =>
  ({
    $schema: 'agent-hmi.scene3d/1',
    meta: { name, group: '', unit_m: 1, home: { pos: [0, 0, 0], target: [0, 0, 0] } },
    nodes: [], links: [], bindings: [], events: [],
  }) as unknown as SceneDoc

/** 带乐观锁语义的最小 mock（rs-iot 实现在消费仓；这里验证契约形状可用） */
function mockAdapter(initial: { doc: SceneDoc; version: number }): SceneStoreAdapter {
  let state = initial
  return {
    load: async () => ({ doc: state.doc, version: state.version }),
    save: async (_id, next, expectedVersion) => {
      if (expectedVersion !== undefined && expectedVersion !== state.version) {
        return { ok: false, reason: 'conflict' as const, currentVersion: state.version }
      }
      state = { doc: next, version: state.version + 1 }
      return { ok: true, version: state.version }
    },
    list: async () => ['s1'],
    versions: async () => [{ seq: 1, time: '2026-12-02T00:00:00Z' }],
    rollback: async (_id, to) => ({ ok: true, version: to }),
    remove: async () => {},
  }
}

describe('SceneStoreAdapter 乐观锁契约（mock 实现侧）', () => {
  it('正常保存：version 递增；load 返回新文档', async () => {
    const a = mockAdapter({ doc: doc('v1'), version: 3 })
    const r: SceneSaveResult = await a.save('s1', doc('v2'), 3)
    expect(r).toEqual({ ok: true, version: 4 })
    expect((await a.load('s1'))!.doc.meta.name).toBe('v2')
    expect((await a.load('s1'))!.version).toBe(4)
  })

  it('版本冲突：返回 {ok:false,reason:conflict,currentVersion} 且不写入', async () => {
    const a = mockAdapter({ doc: doc('v1'), version: 3 })
    const r = await a.save('s1', doc('stale'), 2)
    expect(r).toEqual({ ok: false, reason: 'conflict', currentVersion: 3 })
    // 冲突不覆盖：文档仍是 v1
    expect((await a.load('s1'))!.doc.meta.name).toBe('v1')
  })

  it('无 expectedVersion（新建）：不做版本检查直接写入', async () => {
    const a = mockAdapter({ doc: doc('x'), version: 9 })
    const r = await a.save('new', doc('fresh'))
    expect(r).toEqual({ ok: true, version: 10 })
  })

  it('versions/rollback/list/remove 契约面可用', async () => {
    const a = mockAdapter({ doc: doc('x'), version: 1 })
    expect(await a.list()).toEqual(['s1'])
    expect((await a.versions('s1'))[0].seq).toBe(1)
    expect(await a.rollback('s1', 5, 1)).toEqual({ ok: true, version: 5 })
    await expect(a.remove('s1')).resolves.toBeUndefined()
  })

  it('类型层面：vi.fn 按 SceneStoreAdapter 实现可被内核消费（structural typing）', async () => {
    const adapter: SceneStoreAdapter = {
      load: vi.fn(async () => null),
      save: vi.fn(async (): Promise<SceneSaveResult> => ({ ok: true, version: 1 })),
      list: vi.fn(async () => []),
      versions: vi.fn(async () => []),
      rollback: vi.fn(async (): Promise<SceneSaveResult> => ({ ok: true, version: 0 })),
      remove: vi.fn(async () => {}),
    }
    expect(await adapter.load('nope')).toBeNull()
  })
})

describe('AssetLibrary 空库', () => {
  it('emptyAssetLibrary：list 空 / byId undefined', () => {
    const lib = emptyAssetLibrary()
    expect(lib.list()).toEqual([])
    expect(lib.byId('anything')).toBeUndefined()
  })

  it('宿主资产可按契约形状实现并查回', () => {
    const entry: SceneAssetEntry = {
      id: 'pump-a', name: 'A 型泵', category: 'pumps',
      specs: [{ name: 'body', geometry: { type: 'CylinderGeometry', parameters: { radiusTop: 1, radiusBottom: 1, height: 2, radialSegments: 20, heightSegments: 1, openEnded: false, thetaStart: 0, thetaLength: Math.PI * 2 } }, position: [0, 0, 0], material: { color: 0x6b8299 } }],
    }
    const lib = { list: () => [entry], byId: (id: string) => (id === entry.id ? entry : undefined) }
    expect(lib.byId('pump-a')?.specs[0].material.color).toBe(0x6b8299)
  })
})
