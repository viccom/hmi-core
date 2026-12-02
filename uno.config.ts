// uno.config.ts
import { defineConfig, presetAttributify, presetUno } from 'unocss';

export default defineConfig({
  theme: {
    colors: {
      // 五问 A6：chrome 色语义化——值取 --hmi-* token（css-vars.css 定义，双兜底旧色），
      // 宿主覆盖 --hmi-chrome-bg/--hmi-workspace-bg 即整体换肤；2D/3D 同源。
      myDarkBgColor: 'var(--hmi-chrome-bg, #141414)',
      myMainDarkBgColor: 'var(--hmi-workspace-bg, #1c1c1c)'
    }
  },
  presets: [
    presetAttributify({
      /* preset options */
    }),
    presetUno()
  ],
  shortcuts: {
    // A6：边框从写死 gray-300 改语义 token（--hmi-border 按深浅主题经 --el-* 跟随）
    'ct-border': 'border-t-1px border-t-solid border-t-[var(--hmi-border)]',
    'cr-border': 'border-r-1px border-r-solid border-r-[var(--hmi-border)] ',
    'cl-border': 'border-l-1px border-l-solid border-l-[var(--hmi-border)]',
    'cb-border': 'border-b-1px border-b-solid border-b-[var(--hmi-border)]'
  }
});
