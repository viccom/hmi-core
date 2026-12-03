#!/usr/bin/env node
/**
 * dts 阶段诊断绊线（P3 深度审查 L4，2026-12-03）。
 *
 * vite-plugin-dts 的类型诊断只打印、不阻断构建——`npm run build` 成功不等于 d.ts 阶段没有
 * 类型错误，此前这条信号没有任何门禁接住。本脚本扫构建日志里的 `error TS`：
 *   - 已知基线：custom-svg-render/index.vue 里 `slots.default` 的 TS2339（dts 独立程序对 .vue 的
 *     推导差异；vue-tsc 的主程序与严格程序都没有，登记在 CHANGES R23）——放行；
 *   - 基线之外的任何一条都判失败（exit 1），原文打印到 stderr。
 * 基线消失时照常通过（不要求凑够条数）。
 *
 * 用法：node scripts/check-dts-diagnostics.mjs <构建日志路径>（gate 第 1 步调用）
 * 退出码：0 通过 / 1 有基线外诊断 / 2 用法错误
 */
import { readFileSync, existsSync } from 'node:fs'

const logPath = process.argv[2]
if (!logPath || !existsSync(logPath)) {
  console.error('用法：node scripts/check-dts-diagnostics.mjs <存在的构建日志路径>')
  process.exit(2)
}

const BASELINE = /custom-svg-render\/index\.vue.*TS2339\b/

const raw = readFileSync(logPath, 'utf8')
const lines = raw
  .replace(/\u001b\[[0-9;]*m/g, '') // 去 ANSI 色
  .split(/\r?\n/)
  .filter((line) => line.includes('error TS'))
const fresh = lines.filter((line) => !BASELINE.test(line))

for (const line of fresh) console.error(`  ${line}`)
console.log(`dts 阶段 TS 诊断 ${lines.length} 条：已知基线 ${lines.length - fresh.length} 条，基线外 ${fresh.length} 条`)
process.exit(fresh.length ? 1 : 0)
