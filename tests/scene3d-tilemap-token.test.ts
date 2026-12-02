import { describe, it, expect, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * 审查 B 类 · P1（2026-12-03）：GIS 底图瓦片密钥不得内置在 vendor 源码/产物里。
 *
 * 上游 `TileMapManager` 构造器里写死了作者的天地图 token。本仓不随包分发他人凭据：
 * 缺省空串；宿主经 `SceneManager.setTileMapToken()` / `SceneRuntime.tileMapToken` 注入自己的密钥。
 * 并且——`update()` 每帧扫视锥内瓦片、失败即出缓存下帧重试——无 token 时必须**零请求**，
 * 否则会变成对瓦片服务的每帧热重试风暴。
 *
 * three 用 mock（内核不安装 three：vendor 面向内核的类型化入口在 B1 契约文件）。
 */
vi.mock('three', () => ({
  Group: class {
    visible = true
    clear() {}
  },
  Frustum: class {
    setFromProjectionMatrix() {}
    intersectsBox() {
      return true
    }
  },
  Matrix4: class {
    multiplyMatrices() {}
  },
  Box3: class {},
  Vector3: class {},
}))

const { TileMapManager } = await import('../src/scene3d/vendor/meteor3d/core/TileMapManager.js')

const makeManager = () =>
  new TileMapManager({ add() {}, remove() {} } as never, { mercatorToLocalScale: 1, centerMercator: { x: 0, y: 0 } } as never)
/** 单块瓦片在视锥内（Frustum mock 恒真）的相机桩 */
const camera = { projectionMatrix: {}, matrixWorldInverse: {} } as never

describe('TileMapManager：瓦片密钥缺省为空、由宿主注入', () => {
  it('构造器不内置任何密钥；setToken 注入', () => {
    const tm = makeManager()
    expect(tm.token, '缺省空串（上游写死了作者的天地图 token）').toBe('')
    tm.setToken('host-key')
    expect(tm.token).toBe('host-key')
  })

  it('未配置密钥：视锥内瓦片零加载请求（否则每帧热重试）', () => {
    const tm = makeManager()
    tm.minTile = { x: 1, y: 1 }
    tm.maxTile = { x: 1, y: 1 }
    const loadTile = vi.fn()
    tm.loadTile = loadTile
    tm.update(camera)
    tm.update(camera)
    expect(loadTile, '无 token 不得发瓦片请求').not.toHaveBeenCalled()
  })

  it('已配置密钥：视锥内瓦片正常进入加载流程（守卫不误伤）', () => {
    const tm = makeManager()
    tm.setToken('host-key')
    tm.minTile = { x: 1, y: 1 }
    tm.maxTile = { x: 1, y: 1 }
    const loadTile = vi.fn()
    tm.loadTile = loadTile
    tm.update(camera)
    expect(loadTile).toHaveBeenCalledTimes(1)
    expect(loadTile.mock.calls[0][2], '瓦片键 = zoom_x_y').toBe('18_1_1')
  })

  it('vendor 源码中不再有「token 类标识 = 32 位十六进制字面量」', () => {
    const src = readFileSync(join(process.cwd(), 'src/scene3d/vendor/meteor3d/core/TileMapManager.js'), 'utf8')
    expect(src).not.toMatch(/\b(?:token|tk|key)\w*\s*[:=]\s*['"][0-9a-f]{32}['"]/i)
  })
})
