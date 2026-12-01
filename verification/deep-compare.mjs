/**
 * 深度比对驱动：对两个实现（hmi-core vs maotu 0.6.5）跑同一操作序列，输出快照 JSON。
 * 用法：node deep-compare.mjs <baseURL> <implLabel>
 *
 * 依赖解析（审查低危项：此前硬编码了 hmi-studio 的 pnpm 路径，换机即失效）：
 *   - playwright：先从本仓 devDependencies 解析；本仓未装时可用 PW_BASE=<含 playwright 的目录> 借用
 *   - 浏览器：CHROME_PATH 环境变量优先，否则用 Playwright 自带 chromium
 */
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = process.argv[2]
const IMPL = process.argv[3] || 'unknown'

let chromium
for (const base of [ROOT, process.env.PW_BASE].filter(Boolean)) {
  try {
    ;({ chromium } = createRequire(join(base, 'package.json'))('playwright'))
    break
  } catch { /* 试下一个来源 */ }
}
if (!chromium) {
  console.error('缺少 playwright：npm i -D playwright（或 PW_BASE=<含 playwright 的目录> node deep-compare.mjs ...）')
  process.exit(1)
}

const CHROME = process.env.CHROME_PATH
const browser = await chromium.launch({ headless: true, ...(CHROME ? { executablePath: CHROME } : {}) })
const page = await browser.newPage()
const consoleErrors = []
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 160)) })
page.on('pageerror', (e) => consoleErrors.push('PAGEERR: ' + e.message.slice(0, 160)))

const out = { impl: IMPL }

await page.goto(`${BASE}/index-dc.html?impl=${IMPL}`, { waitUntil: 'networkidle', timeout: 30000 })
await page.waitForFunction(() => window.__dp, { timeout: 15000 })

const dp = (fn, ...args) => page.evaluate(([f, a]) => window.__dp[f](...a), [fn, args])

// ── 场景 1：运行时态文档 ──────────────────────────────
await dp('loadRuntime')
await page.waitForTimeout(400)
out.dom = await dp('dom')
out.globals = await dp('globals')
out.initial = await dp('snap')

// 1a. 连续量直通 + bind_mapping 是否生效
await dp('push', 'dev.state', 1)
out.after_state_1 = await dp('snap')

// 1b. 无 operator 的 trigger：maotu BP() 放行 → flag 应变 true
out.noop_trigger_fires = (await dp('snap')).topFlag === true

// 1c. range 操作符
await dp('push', 'dev.level', 50)
out.after_range_50 = await dp('snap')
await dp('push', 'dev.level', 99)
out.after_range_99 = await dp('snap')

// 1d. group 子图元 binds 是否可达
await dp('push', 'dev.child_tag', 'CHILD_PUSHED')
out.after_child_push = await dp('snap')

// 1e. setItemAttrByID 直改
await dp('setAttr', 'top', 'props.txt.val', 'DIRECT')
out.after_setAttr = await dp('snap')

// 1f. 事件类型扩充（input/change）
await dp('setAttr', 'top', 'props.txt.val', 'TRIGGER_INPUT')
await page.waitForTimeout(200)
out.ev_input_fired = await page.evaluate(() => window.__dp.state.evInput)
out.ev_change_fired = await page.evaluate(() => window.__dp.state.evChange)

// ── 场景 2：保存态文档（未注册 tag + 未注册属性）──
await dp('loadSaved')
await page.waitForTimeout(400)
out.saved_doc_props = await dp('snap').then((s) => s.savedProps)

// ── 场景 3：MT 编辑器锚点（需 MtEdit，这里只查 preview 侧）──
out.console_errors = consoleErrors.slice(0, 8)

await browser.close()
console.log(JSON.stringify(out, null, 1))
