#!/usr/bin/env node
/**
 * core 纯净度门禁（五问约束 A5，2026-12-02；审查 A3 修补盲区）
 *
 * hmi-core 定位是 2D+3D 组态通用内核（hmi-studio-v2/docs/plans/2026-12-02-3d-2d-visual-coherence.md §0）。
 * 本脚本把「五问」变成可执行的回归：
 *   Q1 后端/协议   —— 禁止 fetch/axios/XHR/EventSource/WebSocket/mqtt/api 路径/auth 头
 *   Q2 行业词汇    —— 行业词只允许出现在 src/packs/industry/**（资产包）
 *   Q3 换行业要改码 —— 同 Q2（+分组逻辑键已常量化，见 store/groups.ts）
 *   Q4 应用生命周期 —— 禁止 vue-router / 路由钩子 / window.open
 *   Q5 IO          —— localStorage/sessionStorage/indexedDB/document.cookie 仅限白名单文件
 *                     （内核 UI 设置与『local』默认存储实现；宿主经注入接口替换）
 *   Q6 全局挂载    —— 禁止随意 `window.<x> =`，仅限 GLOBALS_WHITELIST 登记文件
 *
 * 白名单是**显式清单**：新增白名单条目 = 有意识地扩大内核 IO/全局面，必须在本文件头部登记理由。
 * 用法：node scripts/core-purity.mjs（gate 第 0 步自动执行）
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

// ── 白名单（新增须登记理由与日期）───────────────────────────────────────
// localStorage：内核自带的 3 处 UI/资产持久化（均可经注入接口替换，见 A3/A4）。
const IO_WHITELIST = new Set([
  'components/mt-edit/index.vue', // 主题 `mt-color-scheme`（仅非受控模式写；受控模式零 IO）
  'components/mt-edit/store/local-files.ts', // 本地图库『local』默认实现（A3 注入点）
  'components/mt-edit/components/layout/left-aside/index.vue', // 禁用分类设置 `mt-disable-classify`（UI 偏好）
])

// window 全局句柄：仅允许登记的兼容契约与 vendor 总线
const GLOBALS_WHITELIST = new Set([
  'components/mt-preview/index.vue', // maotu 兼容契约，exposeGlobals=false 可整体退出
  'scene3d/vendor/meteor3d/editor/components/Viewport.vue', // 上游 vendor `window.editor` 总线（架构债 M1）
])

// vendor 显式豁免（审查 A3：.js/.mjs 纳入扫描后，对上游 vendor 遗留 IO 显式登记，不掩盖新引入的违禁代码）
const VENDOR_IO_EXEMPT = new Set([
  'scene3d/vendor/meteor3d/core/DBManager.js', // 上游 vendor 自带后端客户端（架构债 M2）
  'scene3d/vendor/meteor3d/core/loadScene.js', // 上游 vendor 场景加载器（上游文件，未改）
  'scene3d/vendor/meteor3d/core/assets/basis/basis_transcoder.js', // Emscripten WASM 加载器
  'scene3d/vendor/meteor3d/editor/config.js', // 本地替换配置（架构债 M3）
  'scene3d/vendor/meteor3d/editor/services/sceneService.js', // 本地替换服务桥（架构债 M3）
])

// 行业词表（Q2）：出现即意味着行业语义进了内核——只允许 src/packs/industry/**
const DOMAIN_WORDS = /工艺设备|工艺|P&ID|换热器|离心泵|变送器|储罐|塔器|阀门|泵类|水表|燃气表|电表|锅炉|仪表/

// Q1/Q4/Q5/Q6 违禁模式（调用形态；纯文字提及在注释里，注释会被剥掉）
const FORBIDDEN = [
  { name: '后端/协议（fetch/axios/XHR）', re: /\bfetch\s*\(|\baxios\b|XMLHttpRequest/ },
  { name: '后端/协议（SSE/WS/MQTT）', re: /EventSource|new WebSocket|WebSocket\(|\bmqtt\b/i },
  { name: '后端路径/鉴权', re: /\/api\/v1|Authorization\s*:/ },
  { name: '开窗/导航', re: /window\.open\s*\(|location\.(href|assign|replace|reload)|history\.(pushState|replaceState|back|forward)/ },
  { name: '路由依赖', re: /vue-router|useRoute\s*\(|useRouter\s*\(/ },
  { name: '存储（localStorage/sessionStorage/indexedDB/cookie）', re: /localStorage|sessionStorage|indexedDB|document\.cookie/ },
  { name: 'window 全局写', re: /\bwindow\.([a-zA-Z_$][\w$]*)\s*=(?!=)/ },
]

/** 去注释：先剥块注释，再剥行注释（保持行数不变） */
function stripComments(src) {
  return src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')).replace(/(^|[^:'"])\/\/.*$/gm, '$1')
}

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) yield* walk(p)
    else if (/\.(ts|vue|js|mjs)$/.test(name) && !/\.test\.ts$/.test(name)) yield p
  }
}

/** 扫描单个文件内容，返回违规描述列表（纯函数，可单测） */
export function scanSource(key, raw) {
  if (VENDOR_IO_EXEMPT.has(key)) return []
  const violations = []
  const rawLines = raw.split('\n')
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
      // 行内豁免必须在原始行（去注释前）检查——审查 A3 修复
      if (rawLines[i]?.includes('purity-allow')) continue
      if (name.startsWith('存储') && IO_WHITELIST.has(key)) continue
      if (name.startsWith('window') && GLOBALS_WHITELIST.has(key)) continue
      violations.push(`${key}:${i + 1}  [${name}] ${line.trim().slice(0, 120)}`)
    }
  }

  // Q2 行业词（仅代码行；packs/industry 之外零容忍）
  if (!inIndustry) {
    for (let i = 0; i < lines.length; i++) {
      if (rawLines[i]?.includes('purity-allow')) continue
      const m = lines[i].match(DOMAIN_WORDS)
      if (m) violations.push(`${key}:${i + 1}  [行业词「${m[0]}」] ${lines[i].trim().slice(0, 120)}`)
    }
  }
  return violations
}

/** 扫描整个源码目录 */
export function scanTree(srcDir) {
  const rel = (p) => relative(srcDir, p).split(sep).join('/')
  const violations = []
  for (const file of walk(srcDir)) {
    const key = rel(file)
    const raw = readFileSync(file, 'utf8')
    violations.push(...scanSource(key, raw))
  }
  return violations
}

const isMain =
  typeof process !== 'undefined' &&
  typeof import.meta?.url === 'string' &&
  import.meta.url.startsWith('file:') &&
  process.argv[1] === fileURLToPath(import.meta.url)

if (isMain) {
  const ROOT = fileURLToPath(new URL('..', import.meta.url))
  const SRC = join(ROOT, 'src')
  const violations = scanTree(SRC)
  if (violations.length) {
    console.error('=== core 纯净度违规（五问 A5）===')
    for (const v of violations) console.error('  ❌ ' + v)
    console.error(
      `共 ${violations.length} 处。处理：\n` +
        '  - 行业词/IO → 迁入 packs/industry 或走注入接口（A3 的 localFileStorage / 注入式存储）\n' +
        '  - 确属内核 UI 设置/默认实现 → 在该行加 /* purity-allow: <理由> */ 并在本文件白名单登记',
    )
    process.exit(1)
  }
  console.log('✅ core 纯净度：五问扫描零违规（含 .ts/.vue/.js/.mjs 与 packs/industry 白名单）')
}
