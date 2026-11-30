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
      external: ['vue'],
      output: { globals: { vue: 'Vue' }, inlineDynamicImports: true },
    },
  },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
  },
} as any))
