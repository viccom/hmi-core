#!/usr/bin/env node
/**
 * UMD 产物冒烟（审查低危项：UMD `<script>` 加载路径从未被测过）
 *
 * 为什么需要它：单元测试与 A–F 探针都跑源码/ESM，UMD 是另一条产物路径——
 * 2026-12-01 实测发现 UMD 在浏览器里**根本加载不了**（产物里含未替换的
 * `process.env.NODE_ENV`，页面直接抛 "process is not defined"，HmiCore 全局没生成）。
 * 这类缺陷只有真实 `<script>` 加载才能发现。
 *
 * 用法：
 *   node scripts/umd-smoke.mjs                     # 用 Playwright 自带 chromium
 *   CHROME_PATH=/path/to/chrome node scripts/umd-smoke.mjs
 *   PW_BASE=<含 playwright 的目录> node scripts/umd-smoke.mjs   # 本仓未装 playwright 时借用
 *
 * 前置：npm run build（需要 dist/hmi-core.umd.js 与 dist/style.css）；
 *       devDependencies 里的 playwright（未装则提示安装命令后退出 1）。
 *
 * 依赖的全局构建（均为对应包的官方 IIFE/UMD 产物）：
 *   vue.global.js → Vue，element-plus/index.full.js → ElementPlus，
 *   @vueuse/shared + @vueuse/core 的 index.iife.js → VueUse（core 的 IIFE 依赖 shared 先加载）
 * 注意：Vue 官方没有 server-renderer 的全局构建，UMD 下 custom-svg 型图元需要宿主自备
 * window.VueServerRenderer——本冒烟不覆盖该类型。
 */
import { createRequire } from 'node:module'
import { existsSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(join(process.env.PW_BASE ?? ROOT, 'package.json'))

if (!existsSync(join(ROOT, 'dist/hmi-core.umd.js'))) {
  console.error('缺少 dist/hmi-core.umd.js：先 npm run build')
  process.exit(1)
}

let chromium
try {
  ;({ chromium } = require('playwright'))
} catch {
  console.error('缺少 playwright：npm i -D playwright')
  process.exit(1)
}

const fileUrl = (p) => pathToFileURL(join(ROOT, p)).href
const GLOBALS = {
  vue: 'node_modules/vue/dist/vue.global.js',
  elementPlus: 'node_modules/element-plus/dist/index.full.js',
  vueuseShared: 'node_modules/@vueuse/shared/index.iife.js',
  vueuseCore: 'node_modules/@vueuse/core/index.iife.js',
}
for (const [name, p] of Object.entries(GLOBALS)) {
  if (!existsSync(join(ROOT, p))) {
    console.error(`缺少全局构建 ${name}: ${p}（peer/dev 依赖未安装？）`)
    process.exit(1)
  }
}

const DOC = {
  name: 'umd-smoke', eventList: [], eventFlow: [],
  canvasCfg: { width: 400, height: 300, scale: 1, color: '', img: '', guide: false, adsorp: false, adsorp_diff: 3, transform_origin: { x: 0, y: 0 }, drag_offset: { x: 0, y: 0 } },
  gridCfg: { enabled: false, align: false, size: 10 },
  json: [{
    id: 'a', title: 'a', type: 'vue', tag: 'text-vue',
    binfo: { left: 10, top: 10, width: 200, height: 60, angle: 0 },
    props: { text: 'umd-ok', fill: '#e5eaf3' },
    resize: true, rotate: true, lock: false, active: false, hide: false,
    common_animations: { val: '', delay: '', speed: '', repeat: '' }, events: [], ports: [],
  }],
}

const pageHtml = (body) => `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="${fileUrl('node_modules/element-plus/dist/index.css')}">
<link rel="stylesheet" href="${fileUrl('dist/style.css')}"></head><body><div id="app"></div>
<script>window.__errors=[];addEventListener('error',e=>__errors.push('error: '+e.message));addEventListener('unhandledrejection',e=>__errors.push('rejection: '+String((e.reason&&e.reason.message)||e.reason)));</script>
<script src="${fileUrl(GLOBALS.vue)}"></script>
<script src="${fileUrl(GLOBALS.elementPlus)}"></script>
<script src="${fileUrl(GLOBALS.vueuseShared)}"></script>
<script src="${fileUrl(GLOBALS.vueuseCore)}"></script>
<script src="${fileUrl('dist/hmi-core.umd.js')}"></script>
<script>const doc=${JSON.stringify(DOC)};${body}</script></body></html>`

const dir = mkdtempSync(join(tmpdir(), 'hmi-core-umd-smoke-'))
const cases = [
  {
    name: '仅加载：Vue / ElementPlus / VueUse / HmiCore 四个全局都在',
    body: '',
    check: (p) => p.evaluate(() => `Vue=${typeof Vue} ElementPlus=${typeof ElementPlus} VueUse=${typeof VueUse} HmiCore.MtPreview=${typeof (window.HmiCore || {}).MtPreview}`),
    expect: (r) => r === 'Vue=object ElementPlus=object VueUse=object HmiCore.MtPreview=object',
  },
  {
    name: 'MtPreview 运行页渲染出图元',
    body: `Vue.createApp({components:{P:HmiCore.MtPreview},template:'<P :export-json="doc" :show-popover="false"></P>',setup:()=>({doc})}).use(ElementPlus).mount('#app')`,
    check: async (p) => {
      await p.waitForSelector('#a', { timeout: 8000 })
      return (await p.textContent('#a')).trim()
    },
    expect: (r) => r === 'umd-ok',
  },
  {
    name: 'MtEdit 编辑器挂载出画布锚点',
    body: `Vue.createApp({components:{E:HmiCore.MtEdit},template:'<E style="height:600px"></E>'}).use(ElementPlus).mount('#app')`,
    check: async (p) => {
      await p.waitForSelector('#mt-edit', { timeout: 15000 })
      return 'ok'
    },
    expect: (r) => r === 'ok',
  },
]

const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) })
let failed = 0
try {
  for (const [i, c] of cases.entries()) {
    const file = join(dir, `case-${i}.html`)
    writeFileSync(file, pageHtml(c.body))
    const page = await browser.newPage()
    const consoleErrors = []
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 200)) })
    page.on('pageerror', (e) => consoleErrors.push('pageerror: ' + String(e.message).slice(0, 200)))
    let result
    try {
      await page.goto(pathToFileURL(file).href)
      result = await c.check(page)
    } catch (e) {
      result = `CHECK FAILED: ${String(e.message).split('\n')[0]}`
    }
    const pageErrors = await page.evaluate(() => window.__errors)
    await page.close()
    const pass = c.expect(result) && pageErrors.length === 0
    if (!pass) failed++
    console.log(`${pass ? '✅' : '❌'} ${c.name}`)
    if (!pass) {
      console.log(`     结果=${JSON.stringify(result)}`)
      if (pageErrors.length) console.log(`     页面错误=${JSON.stringify(pageErrors)}`)
      if (consoleErrors.length) console.log(`     控制台错误=${JSON.stringify(consoleErrors.slice(0, 4))}`)
    }
  }
} finally {
  await browser.close()
}

console.log(failed === 0 ? '\n=== UMD 冒烟全部通过 ===' : `\n=== UMD 冒烟失败 ${failed} 项 ===`)
process.exit(failed === 0 ? 0 : 1)
