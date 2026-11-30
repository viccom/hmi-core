import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import dts from 'vite-plugin-dts'
import path from 'node:path'

// hmi-core 库构建：对齐 maotu 产物形态（ES + UMD + style.css + d.ts 类型 + UnoCSS + SVG sprite）
// 审查 B6/B7/B8：此前缺 UnoCSS 原子类、SVG sprite 与类型声明，exports 三处断裂。
export default defineConfig(({ mode }) => ({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    dedupe: ['vue'],
  },
  plugins: [
    vue(),
    UnoCSS(),
    createSvgIconsPlugin({
      iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
      symbolId: 'mt-edit-[name]',
      svgoOptions: { plugins: [{ name: 'removeAttrs', params: { attrs: '(fill|fill-rule)' } }], multipass: true, floatPrecision: 2 },
    }),
    dts({ tsconfigPath: './tsconfig.json', entryRoot: 'src', include: ['src'], exclude: ['src/**/__tests__/*'] }),
  ],
  build: {
    lib: {
      entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
      name: 'HmiCore',
      // CSS 文件名随 lib name；对齐 maotu 的 dist/style.css 惯例，修正审查 B8
      fileName: (format: string) => `hmi-core.${format}.js`,
      cssFileName: 'style',
    },
    rollupOptions: {
      // 框架运行时一律外置，由宿主提供且只此一份（对应 package.json 的 peerDependencies）。
      // 审查 H5：此前只写 'vue'——custom-svg-render 引入的 vue/server-renderer 内部按包名
      // 依赖 @vue/runtime-dom 与 @vue/shared，于是第二份完整 Vue 运行时（约 2.9MB）被打进产物。
      external: [/^vue($|\/)/, /^@vue\//, /^element-plus($|\/)/, /^@vueuse\//],
      output: {
        // UMD（<script> 全局加载）对应的全局名。Vue 官方没有 server-renderer 的全局构建：
        // UMD 下使用 custom-svg 型图元时，宿主需自行提供 window.VueServerRenderer。
        globals: {
          vue: 'Vue',
          'vue/server-renderer': 'VueServerRenderer',
          'element-plus': 'ElementPlus',
          '@vueuse/core': 'VueUse',
        },
        inlineDynamicImports: true,
      },
    },
  },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
  },
} as any))
