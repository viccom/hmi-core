import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

/**
 * `@iotgit/hmi-core/packs/industry` 子入口的独立产物（五问约束 A1）。
 *
 * 为什么单独一次构建：默认出口 `hmi-core.es.js` 已不含行业包（`src/index.ts`），
 * 行业图元数据（142 个）必须落到 `dist/packs/industry.js`，宿主按需 import。
 *
 * 关键点：
 *  - `emptyOutDir: false` —— 本构建在 `vite build --mode lib` 之后跑，绝不能清空 dist；
 *  - 只 `es` 格式（子入口无需 UMD；宿主 `<script>` 场景不消费行业包）；
 *  - 无 vue / uno / sprite 插件：packs 源码是纯 TS 数据，且对内核只 `import type`
 *    （运行时无依赖），产物里不会出现第二份组件代码——由 artifact-gate 的 packs 步骤校验。
 *  - 子入口 `.d.ts` 由主构建的 vite-plugin-dts（include:src）产出为 `dist/packs/industry.d.ts`，
 *    这里不再产类型，避免两次 dts 竞争写同一路径。
 */
export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    emptyOutDir: false,
    lib: {
      entry: fileURLToPath(new URL('./src/packs/industry.ts', import.meta.url)),
      formats: ['es'],
      // 落到 dist/packs/industry.js（与 package.json exports 的 types 路径同目录）。
      // 显式带 .js：主构建的 dts 已产出 dist/packs/industry/ 目录（包内 4 个模块的 .d.ts），
      // 不带扩展名会撞同名目录（EISDIR）。
      fileName: () => 'packs/industry.js',
    },
    rollupOptions: {
      // 内核能力全部外置：子入口理论上只 import type，不该产生任何运行时 import；
      // 万一将来有人 import 了运行时代码，这里外置 + gate 的 packs 检查会拦住体积异常。
      external: [/^vue($|\/)/, /^@vue\//, /^element-plus($|\/)/, /^@vueuse\//],
    },
  },
} as any)
