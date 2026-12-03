/*
 * 测试侧 ambient 模块声明（P3-2 strict 全仓收敛）：
 * scripts 下的 .mjs 是构建/门禁工具（非发布物），vendor JS 不补 d.ts（升级重放纪律）——
 * 但 tests 目录的 .ts 在严格程序里 import 它们会产生 TS7016。此处按真实运行时面一次性声明，
 * 放在 tests 下随主 tsconfig 的 tests include 生效；不扩 src 的公开面。
 */

// ── scripts/fuxa-lib.mjs（批次 F：FUXA 图元提取库）──
declare module '*/scripts/fuxa-lib.mjs' {
  export interface FuxaElement {
    type: string
    attr: Record<string, string>
  }
  export interface FuxaShape {
    name: string
    elements: FuxaElement[]
  }
  export interface BBox {
    minX: number
    minY: number
    maxX: number
    maxY: number
  }
  export function parseShapes(src: string): FuxaShape[]
  export function tokenizePath(d: string): Array<{ cmd: string; args: number[] }>
  export function pathBBox(d: string): BBox
  export function computeBbox(shape: FuxaShape): BBox
  export function toSymbolStr(
    shape: FuxaShape,
    opts?: { id: string; strokeVar?: string; strokeWidth?: number },
  ): string
  export const COLOR_RULES: { resolve(fill: string | undefined): string | null }
  export const CN_NAMES: Record<string, string>
  export function validateCnNames(names: string[]): string[]
}

// ── scripts/svg-rewrite.mjs（批次 F3：Consigne P&ID 转写）──
declare module '*/scripts/svg-rewrite.mjs' {
  export function extractViewBox(svg: string): string
  export function sanitizeSvgBody(svg: string): string
  export function rewriteSvg(svg: string): string
  export function toPackSvg(raw: string): string
}

// ── scripts/core-purity.mjs（五问门禁；scanSource/scanTree 为纯函数供自测）──
declare module '*/scripts/core-purity.mjs' {
  export function scanSource(key: string, raw: string): string[]
  export function scanTree(srcDir: string): string[]
}

// ── vendor core/TileMapManager.js（PATCH-08 回归测试构造用；行为面见 SceneManager.setTileMapToken）──
// 只声明 scene3d-tilemap-token 测试实际用到的成员——未用成员不声明，免得与 vendor 真实类漂移
//（P3 深度审查 L2：此前多声明的 `visible` 在真实类里并不存在）。
declare module '*/vendor/meteor3d/core/TileMapManager.js' {
  export class TileMapManager {
    constructor(scene: unknown, geoSystem: unknown)
    token: string
    /** 构造时不初始化（`updateMap()` 才赋值）；测试直接赋值后调 update() */
    minTile: { x: number; y: number } | undefined
    maxTile: { x: number; y: number } | undefined
    /** 测试里会替换成 vi.fn()（断言零请求/请求键），声明为可写 */
    loadTile(x: number, y: number, key: string, minX: number, maxX: number, minZ: number, maxZ: number): void
    setToken(token: string): void
    update(camera: unknown): void
  }
}
