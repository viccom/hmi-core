#!/usr/bin/env node
/**
 * core 纯净度门禁（五问约束 A5，2026-12-02）
 *
 * hmi-core 定位是 2D+3D 组态通用内核（hmi-studio-v2/docs/plans/2026-12-02-3d-2d-visual-coherence.md §0）。
 * 本脚本把「五问」变成可执行的回归：
 *   Q1 后端/协议   —— 禁止 fetch/axios/XHR/EventSource/WebSocket/mqtt/api 路径/auth 头
 *   Q2 行业词汇    —— 行业词只允许出现在 src/packs/industry/**（资产包）
 *   Q3 换行业要改码 —— 同 Q2（+分组逻辑键已常量化，见 store/groups.ts）
 *   Q4 应用生命周期 —— 禁止 vue-router / 路由钩子 / window.open
 *   Q5 IO          —— localStorage/sessionStorage/indexedDB/document.cookie 仅限白名单文件
 *                     （内核 UI 设置与『local』默认存储实现；宿主经注入接口替换）
 *
 * 白名单是**显式清单**：新增白名单条目 = 有意识地扩大内核 IO 面，必须在本文件头部登记理由。
 * 用法：node scripts/core-purity.mjs（gate 第 0 步自动执行）
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const SRC = join(ROOT, 'src')

// ── 白名单（新增须登记理由与日期）───────────────────────────────────────
// localStorage：内核自带的 3 处 UI/资产持久化（均可经注入接口替换，见 A3/A4）。
const IO_WHITELIST = new Set([
  'components/mt-edit/index.vue', // 主题 `mt-color-scheme`（仅非受控模式写；受控模式零 IO）
  'components/mt-edit/store/local-files.ts', // 本地图库『local』默认实现（A3 注入点）
  'components/mt-edit/components/layout/left-aside/index.vue', // 禁用分类设置 `mt-disable-classify`（UI 偏好）
])
// window 全局句柄：maotu 兼容契约，A4 起 exposeGlobals=false 可整体退出
const GLOBALS_WHITELIST = new Set(['components/mt-preview/index.vue'])

// 行业词表（Q2）：出现即意味着行业语义进了内核——只允许 src/packs/industry/**
const DOMAIN_WORDS = /工艺设备|工艺|P&ID|换热器|离心泵|变送器|储罐|塔器|阀门|泵类|水表|燃气表|电表|锅炉|仪表/

// Q1/Q4/Q5 违禁模式（调用形态；纯文字提及在注释里，注释会被剥掉）
const FORBIDDEN = [
  { name: '后端/协议（fetch/axios/XHR）', re: /\bfetch\s*\(|\baxios\b|XMLHttpRequest/ },
  { name: '后端/协议（SSE/WS/MQTT）', re: /EventSource|new WebSocket|WebSocket\(|\bmqtt\b/i },
  { name: '后端路径/鉴权', re: /\/api\/v1|Authorization\s*:/ },
  { name: '开窗/导航', re: /window\.open\s*\(|location\.(href|assign|replace|reload)|history\.(pushState|replaceState|back|forward)/ },
  { name: '路由依赖', re: /vue-router|useRoute\s*\(|useRouter\s*\(/ },
  { name: '存储（localStorage/sessionStorage/indexedDB/cookie）', re: /localStorage|sessionStorage|indexedDB|document\.cookie/ },
]

/** 去注释：先剥块注释，再剥行注释（保守处理；字符串内含 // 的误剥风险可接受——只影响本门禁的匹配面） */
function stripComments(src) {
  return src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')).replace(/(^|[^:'"])\/\/.*$/gm, '$1')
}

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) yield* walk(p)
    else if (/\.(ts|vue)$/.test(name) && !/\.test\.ts$/.test(name)) yield p
  }
}

const rel = (p) => relative(SRC, p).split(sep).join('/')
const violations = []

for (const file of walk(SRC)) {
  const key = rel(file)
  const raw = readFileSync(file, 'utf8')
  const code = stripComments(raw)
  const lines = code.split('\n')

  const inIndustry = key.startsWith('packs/industry/')

  for (const { name, re } of FORBIDDEN) {
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]
      let hit = null
      if (name.startsWith('存储')) {
        if (/localStorage|sessionStorage|indexedDB|document\.cookie/.test(line)) hit = 'storage'
      } else if (re.test(line)) {
        hit = name
      }
      if (!hit) continue
      // 白名单：文件级 + 行内标记 /* purity-allow: <理由> */
      if (line.includes('purity-allow')) continue
      if (name.startsWith('存储') && IO_WHITELIST.has(key)) continue
      if (name.startsWith('window') && GLOBALS_WHITELIST.has(key)) continue
      violations.push(`${key}:${i + 1}  [${name}] ${line.trim().slice(0, 120)}`)
    }
  }

  // Q2 行业词（仅代码行；packs/industry 之外零容忍）
  if (!inIndustry) {
    for (let i = 0; i < lines.length; i++) {
      const m = lines[i].match(DOMAIN_WORDS)
      if (m) violations.push(`${key}:${i + 1}  [行业词「${m[0]}」] ${lines[i].trim().slice(0, 120)}`)
    }
  }
}

if (violations.length) {
  console.error('=== core 纯净度违规（五问 A5）===')
  for (const v of violations) console.error('  ❌ ' + v)
  console.error(
    `共 ${violations.length} 处。处理：\n` +
      '  - 行业词/IO → 迁入 packs/industry 或走注入接口（A3 的 localFileStorage / 注入式存储）\n' +
      '  - 确属内核 UI 设置/默认实现 → 在该行加 /* purity-allow: <理由> */ 并在本文件白名单登记'
  )
  process.exit(1)
}
console.log('✅ core 纯净度：五问扫描零违规（含 packs/industry 白名单）')
