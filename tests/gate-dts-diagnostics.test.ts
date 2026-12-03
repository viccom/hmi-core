import { describe, it, expect } from 'vitest'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

/**
 * gate 第 1 步的 dts 阶段诊断绊线（P3 深度审查 L4）：vite-plugin-dts 的类型诊断只打印、
 * 不阻断构建，此前没有任何门禁接住。已知基线 = custom-svg-render/index.vue 的 TS2339
 * （dts 独立程序对 .vue 的推导差异，CHANGES R23）；基线之外的任何 `error TS` 都要让 gate 判红。
 */
const SCRIPT = 'scripts/check-dts-diagnostics.mjs'
const run = (log: string) => {
  const dir = mkdtempSync(join(tmpdir(), 'hmi-core-dts-diag-'))
  const file = join(dir, 'build.log')
  writeFileSync(file, log)
  try {
    return spawnSync(process.execPath, [SCRIPT, file], { encoding: 'utf8' })
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}
// vite-plugin-dts 的真实输出形态（带 ANSI 色，取自构建日志）
const baselineLine =
  '\u001b[96msrc/components/mt-edit/components/custom-svg-render/index.vue\u001b[0m:\u001b[93m27\u001b[0m:\u001b[93m29\u001b[0m - \u001b[91merror\u001b[0m\u001b[90m TS2339: \u001b[0mProperty \'default\' does not exist on type \'{}\'.'

describe('gate · dts 阶段诊断绊线', () => {
  it('只有已知基线 → 通过，并报出基线条数', () => {
    const r = run(['vite v6.4.6 building library...', baselineLine, baselineLine, '✓ built in 30s', ''].join('\n'))
    expect(r.status).toBe(0)
    expect(r.stdout).toContain('已知基线 2 条，基线外 0 条')
  })

  it('基线之外出现 error TS → 失败，且只打印基线外的那条', () => {
    const fresh = 'src/foo.ts(3,1): error TS2322: Type \'string\' is not assignable to type \'number\'.'
    const r = run([baselineLine, fresh, ''].join('\n'))
    expect(r.status).toBe(1)
    expect(r.stderr).toContain(fresh)
    expect(r.stderr).not.toContain('custom-svg-render')
  })

  it('基线消失（上游修掉后）→ 照常通过，不要求凑够条数', () => {
    const r = run('✓ built in 30s\n')
    expect(r.status).toBe(0)
  })

  it('同一文件换了别的错误码（TS2322）也算基线外', () => {
    const other = 'src/components/mt-edit/components/custom-svg-render/index.vue:9:1 - error TS2322: boom'
    const r = run([baselineLine, other, ''].join('\n'))
    expect(r.status).toBe(1)
    expect(r.stderr).toContain('TS2322')
  })

  it('用法错误（不带路径 / 文件不存在）→ exit 2，与「有违规」的 exit 1 区分开', () => {
    const noArg = spawnSync(process.execPath, [SCRIPT], { encoding: 'utf8' })
    expect(noArg.status).toBe(2)
    const missing = spawnSync(process.execPath, [SCRIPT, join(tmpdir(), 'hmi-core-no-such-build.log')], { encoding: 'utf8' })
    expect(missing.status).toBe(2)
  })
})
