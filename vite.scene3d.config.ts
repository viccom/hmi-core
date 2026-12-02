import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

/**
 * `@iotgit/hmi-core/3d` 子入口独立产物（里程碑 B2）。
 *
 * 与 vite.packs.config.ts 的关键差异：vendor 含 .vue 组件（Viewport/面板），需要 vue() 插件。
 * three/pinia/@tweenjs/three-mesh-bvh 全部外置（optional peer，宿主提供；产物不含 three 运行时）。
 * `emptyOutDir:false`——本构建在主构建之后跑，绝不能清空 dist。
 */
export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      // 高斯泼溅包体积大且未启用（hmi-studio 方案 §6.2 档 C）：降级桩（运行期真加载泼溅资产时抛明确错误）
      '@sparkjsdev/spark': fileURLToPath(new URL('./src/scene3d/vendor/spark-stub.js', import.meta.url)),
    },
    dedupe: ['vue'],
  },
  plugins: [vue()],
  build: {
    emptyOutDir: false,
    lib: {
      entry: fileURLToPath(new URL('./src/scene3d/3d.ts', import.meta.url)),
      formats: ['es'],
      fileName: () => '3d/hmi-3d.js',
    },
    rollupOptions: {
      external: [
        /^vue($|\/)/, /^@vue\//, /^element-plus($|\/)/, /^@vueuse\//,
        /^three($|\/)/, /^three-mesh-bvh/, /^3d-tiles-renderer/, /^@tweenjs\//, /^pinia/,
      ],
      output: { inlineDynamicImports: true },
    },
  },
} as any)
