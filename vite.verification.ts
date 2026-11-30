import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import path from 'node:path'

// 双跑验证专用配置：把 'maotu' alias 到 hmi-core 源码出口。
// 用途：证明 hmi-studio 的探针/import 面在"零改动"前提下可跑在 hmi-core 上。
export default defineConfig({
  root: fileURLToPath(new URL('./verification', import.meta.url)),
  resolve: {
    alias: {
      maotu: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
    dedupe: ['vue'],
  },
  plugins: [
    vue(),
    UnoCSS(),
    createSvgIconsPlugin({
      iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
      symbolId: 'mt-edit-[name]',
    }),
  ],
  server: { port: 5293, strictPort: true, host: '127.0.0.1' },
})
