import { describe, it, expect, vi } from 'vitest'
import {
  createUpstreamDbManager,
  docToUpstream,
  isSceneConflict,
  mergeSceneDoc,
  SceneConflictError,
} from '../src/scene3d/doc-merge'
import type { SceneStoreAdapter } from '../src/scene3d/store-adapter'
import type { SceneDoc } from '../src/scene3d/scene-doc'

/**
 * 审查 H1（2026-12-02）回归：3D 编辑器的语义层（bindings/events/initialView）保存丢失。
 *
 * 根因：vendor 的 saveScene 载荷不带语义层，存储桥只用「加载时的文档」打底——面板改过的文档
 * 没有任何通道进入保存。修法同 hmi-studio `ScenesDbManager.setSemantic`：语义层以**编辑器
 * 持有的文档**为准，桥在保存时经 getSemantic 读取。以下用例移植自 hmi-studio
 * `adapter/store-adapter.test.ts:132-182`（MIT）。
 */
const view = (x: number) => ({ position: { x, y: 6.5, z: 10.5 }, target: { x: 0, y: 0.6, z: 0 } })

const doc = (over: Partial<SceneDoc> = {}): SceneDoc =>
  ({
    $schema: 'agent-hmi.scene3d/1',
    meta: { name: 's', group: 'g', unit_m: 1, home: { pos: [15, 11, 17], target: [-2, 1, -1] } },
    nodes: [], links: [], objects: [], bindings: [], events: [],
    ...over,
  }) as unknown as SceneDoc

const binding = (id: string, targetBid = 'bid_a') => ({ id, targetBid, field: 'd.f', kind: 'color', config: {} })
const event = (id: string) => ({ id, on: { type: 'click' as const, targetBid: 'bid_a' }, do: { type: 'focus' as const, targetBid: 'bid_a' } })

/** vendor PersistenceManager.saveScene 的真实载荷形状：只有 objects + scene 的 6 个键 */
const payload = (over: Record<string, unknown> = {}) => ({ id: 's1', objects: [{ bid: 'bid_a' }], ...over })

describe('docToUpstream', () => {
  it('scene 子对象摊平到 metadata；name/group 来自 meta', () => {
    const d = doc({ scene: { initialView: view(1), lightingConfig: { enabled: true }, thumbnail: 'data:x' } })
    const r = docToUpstream(d)
    expect(r.metadata).toEqual({ name: 's', group: 'g', initialView: view(1), lightingConfig: { enabled: true }, thumbnail: 'data:x' })
    expect(r.objects).toEqual([])
  })
})

describe('mergeSceneDoc：上游载荷 → 3D 文档（三路装配）', () => {
  it('语义层以编辑器文档为准：面板新增的绑定/事件能进保存文档（H1 主回归）', () => {
    const loaded = doc({ bindings: [binding('b1')], events: [] })
    const edited = doc({ bindings: [binding('b1'), binding('b2')], events: [event('e1')] })
    const next = mergeSceneDoc(loaded, payload(), edited)
    expect(next.bindings?.map((b) => b.id)).toEqual(['b1', 'b2'])
    expect(next.events?.map((e) => e.id)).toEqual(['e1'])
  })

  it('未提供编辑器文档时：加载到的语义层在保存后仍在（载荷不带 bindings 不会清空）', () => {
    const loaded = doc({ bindings: [binding('b1')], events: [event('e1')] })
    const next = mergeSceneDoc(loaded, payload(), null)
    expect(next.bindings?.map((b) => b.id)).toEqual(['b1'])
    expect(next.events?.map((e) => e.id)).toEqual(['e1'])
  })

  it('编辑器文档里的显式空数组被尊重（删光绑定 → 保存后为空，不回退旧值）', () => {
    const loaded = doc({ bindings: [binding('b1')], events: [event('e1')] })
    const next = mergeSceneDoc(loaded, payload(), doc({ bindings: [], events: [] }))
    expect(next.bindings).toEqual([])
    expect(next.events).toEqual([])
  })

  it('initialView：编辑器写了就带上；没写保留旧值；thumbnail 同理', () => {
    const loaded = doc({ scene: { initialView: view(1), thumbnail: 'old' } })
    expect((mergeSceneDoc(loaded, payload(), doc({ scene: { initialView: view(2) } })).scene as Record<string, unknown>).initialView).toEqual(view(2))
    expect((mergeSceneDoc(loaded, payload(), doc({ scene: {} })).scene as Record<string, unknown>).initialView).toEqual(view(1))
    expect((mergeSceneDoc(loaded, payload(), doc({ scene: {} })).scene as Record<string, unknown>).thumbnail).toBe('old')
  })

  it('scene 的 6 个 vendor 键：载荷给了就覆盖，没给保留旧值；objects 来自载荷', () => {
    const loaded = doc({ scene: { cameraFar: 1000, lightingConfig: { a: 1 }, environmentUrl: 'env-a.hdr' } })
    const next = mergeSceneDoc(loaded, payload({ cameraFar: 2000, environmentUrl: null }), null)
    const scene = next.scene as Record<string, unknown>
    expect(scene.cameraFar).toBe(2000)
    expect(scene.environmentUrl).toBeNull()
    expect(scene.lightingConfig).toEqual({ a: 1 })
    expect(next.objects).toEqual([{ bid: 'bid_a' }])
  })

  it('$schema 与 v1 nodes/links 以加载时文档打底；载荷未带 name 时 meta 取编辑器文档', () => {
    const loaded = doc({ meta: { name: 'loaded', group: 'g', unit_m: 2, home: { pos: [0, 0, 0], target: [0, 0, 0] } }, nodes: [{ id: 'n1', kind: 'k', pos: [0, 0, 0] }], links: [] })
    const next = mergeSceneDoc(loaded, payload(), doc({ meta: { name: 'edited', group: 'g2', unit_m: 1, home: { pos: [1, 1, 1], target: [0, 0, 0] } } }))
    expect(next.$schema).toBe('agent-hmi.scene3d/1')
    expect(next.nodes).toEqual([{ id: 'n1', kind: 'k', pos: [0, 0, 0] }])
    expect(next.meta.name).toBe('edited')
    expect(next.meta.group).toBe('g2')
  })

  it('无加载时文档（新建）：产出合法文档（空白 meta 默认值与 blankSceneDoc 同源）', () => {
    const next = mergeSceneDoc(null, payload({ id: 'new-one' }), null)
    expect(next.$schema).toBe('agent-hmi.scene3d/1')
    expect(next.meta).toEqual({ name: 'new-one', group: '', unit_m: 1, home: { pos: [15, 11, 17], target: [-2, 1, -1] } })
    expect(next.nodes).toEqual([])
    expect(next.links).toEqual([])
  })
})

/** 带乐观锁语义的最小 mock（rs-iot 实现在消费仓；这里验证桥的装配与冲突闩锁） */
function mockAdapter(initial: { doc: SceneDoc; version: number }, conflictAt?: number) {
  const state = { ...initial }
  const save = vi.fn(async (_id: string, next: SceneDoc, expectedVersion?: number) => {
    if (conflictAt !== undefined) return { ok: false as const, reason: 'conflict' as const, currentVersion: conflictAt }
    if (expectedVersion !== undefined && expectedVersion !== state.version) {
      return { ok: false as const, reason: 'conflict' as const, currentVersion: state.version }
    }
    state.doc = next
    state.version += 1
    return { ok: true as const, version: state.version }
  })
  const adapter: SceneStoreAdapter = {
    load: async () => ({ doc: state.doc, version: state.version }),
    save,
    list: async () => ['s1'],
    versions: async () => [],
    rollback: async () => ({ ok: true, version: 1 }),
    remove: async () => {},
  }
  return { adapter, save, state }
}

describe('createUpstreamDbManager：SceneStoreAdapter → 上游 DBManager 桥', () => {
  it('getSceneData 记下版本；saveScene 带版本并把编辑器文档的绑定落库（修复前：库中 bindings=[]）', async () => {
    const loaded = doc({ objects: [{ bid: 'bid_a' } as never], bindings: [], events: [] })
    const { adapter, save } = mockAdapter({ doc: loaded, version: 7 })
    let editorDoc: SceneDoc | null = loaded
    const db = createUpstreamDbManager(adapter, { getSemantic: () => editorDoc })

    const r = await db.getSceneData('s1')
    expect(r.objects).toEqual([{ bid: 'bid_a' }])
    expect(db.getVersion()).toBe(7)

    // 面板新增绑定：编辑器文档换成新对象（addBinding 返回新文档）
    editorDoc = { ...loaded, bindings: [binding('b1')] }
    await db.saveScene(payload())

    expect(save).toHaveBeenCalledTimes(1)
    const [id, saved, expected] = save.mock.calls[0]
    expect(id).toBe('s1')
    expect(expected).toBe(7)
    expect(saved.bindings?.map((b) => b.id)).toEqual(['b1'])
    expect(db.getVersion()).toBe(8)
  })

  it('保存时实时读取编辑器文档：连续两次面板改动各自落库（不缓存首次快照）', async () => {
    const loaded = doc()
    const { adapter, save } = mockAdapter({ doc: loaded, version: 1 })
    let editorDoc: SceneDoc = loaded
    const db = createUpstreamDbManager(adapter, { getSemantic: () => editorDoc })
    await db.getSceneData('s1')
    editorDoc = { ...loaded, bindings: [binding('b1')] }
    await db.saveScene(payload())
    editorDoc = { ...editorDoc, bindings: [...(editorDoc.bindings ?? []), binding('b2')] }
    await db.saveScene(payload())
    expect((save.mock.calls[1][1] as SceneDoc).bindings?.map((b) => b.id)).toEqual(['b1', 'b2'])
    expect((save.mock.calls[1][2])).toBe(2)
  })

  it('冲突：抛 SceneConflictError（status 409 + currentVersion），此后 saveScene 直接拒绝、不再调适配器', async () => {
    const { adapter, save } = mockAdapter({ doc: doc(), version: 3 }, 9)
    const db = createUpstreamDbManager(adapter)
    await db.getSceneData('s1')
    await expect(db.saveScene(payload())).rejects.toMatchObject({ name: 'SceneConflictError', status: 409, currentVersion: 9 })
    expect(db.hasConflict()).toBe(true)
    await expect(db.saveScene(payload())).rejects.toBeInstanceOf(SceneConflictError)
    expect(save).toHaveBeenCalledTimes(1)
    expect(db.getVersion()).toBe(9)
  })

  it('重新加载清除冲突位', async () => {
    const { adapter } = mockAdapter({ doc: doc(), version: 3 }, 9)
    const db = createUpstreamDbManager(adapter)
    await db.getSceneData('s1')
    await db.saveScene(payload()).catch(() => {})
    expect(db.hasConflict()).toBe(true)
    await db.getSceneData('s1')
    expect(db.hasConflict()).toBe(false)
  })

  it('非冲突失败：原样抛出，不置冲突位', async () => {
    const failing: SceneStoreAdapter = { ...mockAdapter({ doc: doc(), version: 1 }).adapter, save: async () => ({ ok: false, reason: 'invalid', message: ' quota' }) }
    const db = createUpstreamDbManager(failing)
    await db.getSceneData('s1')
    await expect(db.saveScene(payload())).rejects.toThrow('quota')
    expect(db.hasConflict()).toBe(false)
  })

  it('场景不存在：getSceneData 抛出（vendor 显示加载失败）', async () => {
    const missing: SceneStoreAdapter = { ...mockAdapter({ doc: doc(), version: 1 }).adapter, load: async () => null }
    await expect(createUpstreamDbManager(missing).getSceneData('nope')).rejects.toThrow('场景不存在')
  })

  it('载荷缺 id 时用 getSceneId；再缺则 default（上游约定）', async () => {
    const { adapter, save } = mockAdapter({ doc: doc(), version: 1 })
    const db = createUpstreamDbManager(adapter, { getSceneId: () => 'from-ctx' })
    await db.getSceneData('from-ctx')
    await db.saveScene({ objects: [{ bid: 'changed' }] })
    expect((save.mock.calls[0] as unknown as string[])[0]).toBe('from-ctx')
  })

  it('isSceneConflict：实例与鸭子类型都认', () => {
    expect(isSceneConflict(new SceneConflictError(2))).toBe(true)
    expect(isSceneConflict({ name: 'SceneConflictError', currentVersion: 2 })).toBe(true)
    expect(isSceneConflict(new Error('x'))).toBe(false)
    expect(isSceneConflict(null)).toBe(false)
  })
})

describe('审查 A1：场景名/描述往返（SceneSettingsPanel → mergeSceneDoc → docToUpstream）', () => {
  it('mergeSceneDoc：载荷带 name/description 时覆盖 meta.name/description，其余 meta 键保留', () => {
    const loaded = doc({ meta: { name: '旧名', group: 'g1', unit_m: 1, home: { pos: [1, 2, 3], target: [0, 0, 0] } } })
    const next = mergeSceneDoc(loaded, payload({ name: '新名称', description: '厂区说明' }), loaded)
    expect(next.meta.name).toBe('新名称')
    expect(next.meta.description).toBe('厂区说明')
    expect(next.meta.group).toBe('g1')
  })

  it('mergeSceneDoc：载荷未带 name/description 时保留原 meta，不清空', () => {
    const loaded = doc({ meta: { name: '原名', description: '原描述', group: 'g1', unit_m: 1, home: { pos: [1, 2, 3], target: [0, 0, 0] } } })
    const next = mergeSceneDoc(loaded, payload(), loaded)
    expect(next.meta.name).toBe('原名')
    expect(next.meta.description).toBe('原描述')
  })

  it('docToUpstream：meta.description 透传给上游 metadata', () => {
    const d = doc({ meta: { name: 's', description: '厂区说明', group: 'g', unit_m: 1, home: { pos: [1, 2, 3], target: [0, 0, 0] } } })
    expect(docToUpstream(d).metadata.description).toBe('厂区说明')
  })
})

describe('审查 A2：未改动时跳过无意义保存（签名脏检查）', () => {
  it('加载后文档无变化：saveScene 跳过 adapter.save，版本不变', async () => {
    const initial = doc({ objects: [{ bid: 'bid_a', x: 1 }], bindings: [binding('b1')] })
    const { adapter, save } = mockAdapter({ doc: initial, version: 1 })
    const db = createUpstreamDbManager(adapter, { getSemantic: () => initial })
    await db.getSceneData('s1')

    const r = await db.saveScene(payload({ objects: [{ bid: 'bid_a', x: 1 }] }))
    expect(r.success).toBe(true)
    expect(r.version).toBe(1)
    expect(save).not.toHaveBeenCalled()
  })

  it('语义层或对象有变化时正常落库，落库后再次无变化保存仍跳过', async () => {
    const initial = doc({ objects: [{ bid: 'bid_a' }], bindings: [] })
    let current = initial
    const { adapter, save } = mockAdapter({ doc: initial, version: 1 })
    const db = createUpstreamDbManager(adapter, { getSemantic: () => current })
    await db.getSceneData('s1')

    // 新增绑定 → 必须保存
    current = doc({ objects: [{ bid: 'bid_a' }], bindings: [binding('b1')] })
    const r1 = await db.saveScene(payload({ objects: [{ bid: 'bid_a' }] }))
    expect(r1.version).toBe(2)
    expect(save).toHaveBeenCalledTimes(1)

    // 紧接着再调一次（无变化）→ 跳过
    const r2 = await db.saveScene(payload({ objects: [{ bid: 'bid_a' }] }))
    expect(r2.version).toBe(2)
    expect(save).toHaveBeenCalledTimes(1)
  })

  it('数组含 undefined 时与 JSON 往返的 null 签名一致（不误判脏）', async () => {
    const initial = doc({ objects: [{ arr: [1, null, 3] }] })
    const { adapter, save } = mockAdapter({ doc: initial, version: 1 })
    const db = createUpstreamDbManager(adapter, { getSemantic: () => initial })
    await db.getSceneData('s1')

    await db.saveScene(payload({ objects: [{ arr: [1, undefined, 3] }] }))
    expect(save).not.toHaveBeenCalled()
  })

  it('加载完成触发 onLoaded(sceneId, doc, version)（P2-2 单一 GET 通道）', async () => {
    const initial = doc({ objects: [{ bid: 'bid_a' }] })
    const { adapter } = mockAdapter({ doc: initial, version: 3 })
    const onLoaded = vi.fn()
    const db = createUpstreamDbManager(adapter, { onLoaded })
    await db.getSceneData('s1')
    expect(onLoaded).toHaveBeenCalledTimes(1)
    expect(onLoaded).toHaveBeenCalledWith('s1', initial, 3)
  })

  it('加载失败（场景不存在）不触发 onLoaded', async () => {
    const { adapter } = mockAdapter({ doc: doc({}), version: 1 })
    adapter.load = vi.fn(async () => null)
    const onLoaded = vi.fn()
    const db = createUpstreamDbManager(adapter, { onLoaded })
    await expect(db.getSceneData('missing')).rejects.toThrow(/场景不存在/)
    expect(onLoaded).not.toHaveBeenCalled()
  })

  it('乐观锁冲突时触发 onConflict(currentVersion) 回调（供 Toolbar 保存路径同步通知编辑器）', async () => {
    const initial = doc({ objects: [{ bid: 'bid_a' }] })
    const { adapter } = mockAdapter({ doc: initial, version: 1 })
    adapter.save = vi.fn(async () => ({ ok: false as const, reason: 'conflict' as const, currentVersion: 7 }))
    const onConflict = vi.fn()
    const db = createUpstreamDbManager(adapter, { getSemantic: () => initial, onConflict })
    await db.getSceneData('s1')

    await expect(db.saveScene(payload({ objects: [{ bid: 'bid_b' }] }))).rejects.toThrow(/7/)
    expect(onConflict).toHaveBeenCalledTimes(1)
    expect(onConflict).toHaveBeenCalledWith(7)
  })
})
