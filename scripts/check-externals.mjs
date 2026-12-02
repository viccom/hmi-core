#!/usr/bin/env node
/**
 * 产物外置依赖声明检查（审查 A4，2026-12-02）：
 * 扫描 dist/*.es.js 与 dist/3d/hmi-3d.js 中的裸包 import，确认每个外置包都声明在
 * package.json 的 dependencies 或 peerDependencies 中（外置面 ⊆ 声明面）。
 */
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'))
const declared = new Set([
  ...Object.keys(pkg.dependencies ?? {}),
  ...Object.keys(pkg.peerDependencies ?? {}),
])

const BUNDLES = ['dist/hmi-core.es.js', 'dist/packs/industry.js', 'dist/3d/hmi-3d.js']

/** 把 import specifier 归约到 npm 包名（支持 @scope/pkg/subpath） */
function pkgNameOf(spec) {
  if (!spec || spec.startsWith('.') || spec.startsWith('/') || spec.startsWith('node:')) return null
  if (!/^(@[a-z0-9._-]+\/)?[a-z0-9._-]+(\/[a-z0-9._/-]+)*$/i.test(spec)) return null
  if (spec.startsWith('@')) {
    const parts = spec.split('/')
    return parts.length >= 2 ? `${parts[0]}/${parts[1]}` : spec
  }
  return spec.split('/')[0]
}

const missing = []
for (const rel of BUNDLES) {
  const full = join(ROOT, rel)
  if (!existsSync(full)) continue
  const src = readFileSync(full, 'utf8')
  const found = new Set()
  const re = /(?:^|[;\n])\s*import(?:\s+[^;\n]*?\s+from\s*|\s*)["']([^"'\n]+)["']/g
  let m
  while ((m = re.exec(src)) !== null) {
    const name = pkgNameOf(m[1])
    if (name) found.add(name)
  }
  for (const name of [...found].sort()) {
    if (!declared.has(name)) missing.push(`${rel} → 未声明的外置依赖「${name}」`)
  }
}

if (missing.length) {
  console.error('=== 产物外置依赖未声明（审查 A4）===')
  for (const line of missing) console.error('  ❌ ' + line)
  process.exit(1)
}
console.log('✅ 产物外置依赖检查：外置面 ⊆ package.json 声明面')
