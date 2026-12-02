import { describe, it, expect } from 'vitest'
import { scanSource } from '../scripts/core-purity.mjs'

/**
 * 审查 A3（2026-12-02）：core-purity 门禁自测。
 * 覆盖此前发现的 3 处盲区：
 *   1) `purity-allow` 行内注释此前在 stripComments 后检查导致永不生效
 *   2) `.js/.mjs` 此前不进扫描范围
 *   3) `GLOBALS_WHITELIST` 此前是死代码（无 window 规则匹配）
 */
describe('core-purity 门禁（审查 A3）', () => {
  it('purity-allow 行内注释应生效（不再被 stripComments 误杀）', () => {
    const code = "const x = fetch('/ok') // purity-allow: test\nconst y = fetch('/bad')\n"
    const hits = scanSource('foo/bar.ts', code)
    expect(hits).toHaveLength(1)
    expect(hits[0]).toContain(':2 ')
  })

  it('window.<x> = 全局写被捕获，白名单文件放行', () => {
    const code = 'window.myGlobal = 123\n'
    expect(scanSource('foo/bar.ts', code)).toHaveLength(1)
    expect(scanSource('components/mt-preview/index.vue', code)).toHaveLength(0)
  })

  it('.js 文件中的违禁调用被捕获；vendor 显式豁免文件放行', () => {
    const code = "export const load = () => fetch('/api/v1/x')\n"
    expect(scanSource('scene3d/helper.js', code).length).toBeGreaterThan(0)
    expect(scanSource('scene3d/vendor/meteor3d/core/DBManager.js', code)).toHaveLength(0)
  })
})
