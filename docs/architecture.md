# hmi-core 架构与契约（2026-12-03 更新）

> 本文是内核对外契约的**权威快照**：分层归属、出口规则、注入点、宿主接入纪律。
> 配套：`AGENTS.md`（五问准入与底线）、`CHANGES.md`（R 批次登记）、
> `../hmi-studio-v2/docs/plans/2026-12-02-3d-2d-visual-coherence.md`（方案全案）。

---

## 1. 定位与分层

hmi-core = **2D + 3D 组态编辑器/查看器的通用核心设施**（行业无关、后端无关、宿主无关）。

| 层 | hmi-core | 消费仓（hmi-studio-v2 等） |
|---|---|---|
| 文档模型 | 2D `IExportJson`、3D `SceneDoc`（`$schema=agent-hmi.scene3d/1`） | 存储键族、乐观锁调用、版本 UI |
| 编辑器 | `MtEdit`（2D）、`MtSceneEditor`（3D） | 页面壳、列表、导航 |
| 运行器 | `MtPreview`（2D）、`MtSceneViewer`（3D） | SSE 喂数据、命令桥、告警、HUD |
| 资产 | 注册**契约** + 通用内置控件 | **行业资产包**（2D `packs/industry`、3D `AssetLibrary`） |
| 主题 | `--hmi-*` token 定义 + 默认值 | 品牌色板覆盖 |
| 持久化 | **接口**（`SceneStoreAdapter`、`localFileStorage`） | rs-iot 实现 |

**五问**（`npm run purity` 自动执行）：绑定后端 / 行业词 / 换域要改码 / 依赖应用生命周期 / 做 IO——
任一为「是」即出 core。行业资产进 `packs/`，后端能力走注入接口。

---

## 2. 出口

| 入口 | 产物 | 内容 | 依赖 |
|---|---|---|---|
| `@iotgit/hmi-core` | `dist/hmi-core.{es,umd}.js` + `dist/style.css` | 2D 编辑器/查看器/数据面/兼容层 | vue、element-plus、@vueuse/core（peer） |
| `@iotgit/hmi-core/packs/industry` | `dist/packs/industry.js` | 行业图元包（FUXA 112 + Consigne 30） | 无运行时依赖；**ESM-only**（UMD `<script>` 不可用，R-3） |
| `@iotgit/hmi-core/3d` | `dist/3d/hmi-3d.js` + `dist/scene3d/3d.d.ts` + `dist/hmi-core.css` | 3D 契约 + `MtSceneEditor`/`MtSceneViewer` + vendor 引擎面（`SceneManager`/`PersistenceManager`；**不含** `DBManager`，v0.11.0 起）+ 宿主自装配运行页复用的 `docToUpstream`/`applyBindingEffect` | three、pinia、three-mesh-bvh@^0.9.10、3d-tiles-renderer（**optional peer**）；2D 消费者零负担（gate §3.6 主 bundle 零 three 指纹） |

**CSS 注意**：3D 组件的样式打进 **`dist/hmi-core.css`**（独立于 `style.css`；v0.11.0 起在 `exports`
显式声明并由 gate 校验存在与内容）——使用 `./3d` 组件的宿主需同时引入两个 css（v2 main.ts 即此做法，
2026-12-02 实施发现）。

---

## 3. 注入点契约（宿主可替换，内核不绑死）

| 注入点 | 形态 | 语义 |
|---|---|---|
| `localFileStorage` | `'local' \| 'memory' \| {load,save,budgetBytes?}` | 本地图库持久化（默认 localStorage） |
| `groupLabels` / `setGroupLabel` | `Record<string,string>` | 图库分组展示名（数据键恒为逻辑 id `@sys`/`@local`） |
| `exposeGlobals` / `registerBuiltins` | boolean（默认 true） | 退出 window `$句柄` / 全局组件命名空间（maotu 兼容） |
| `data-hmi-theme="host"` | attr on `#mt-edit` | 宿主主题色板接管（停用内核内置 EP 深色覆盖） |
| `SceneStoreAdapter` | `{load,save,list,versions,rollback,remove}` | 3D 场景存储（乐观锁冲突**返回值判别**，实现保证不写入） |
| `SceneAssetLibrary` | `{list,byId}` | 3D 行业部件（参数化几何 spec） |
| `deviceTree` | `() => Promise<RichDeviceNode[]>` | 绑定面板选点位（后端能力注入） |
| `SceneFieldPolicy` / `NavParser` | 函数 | 3D 求值的合成字段判定 / navigate 解析（宿主语义） |
| `tileMapToken`（`SceneRuntime` / `MtSceneEditor` 的 `tile-map-token`） | string（缺省 `''`） | GIS 底图瓦片服务密钥——宿主自己的 key，**内核不内置任何凭据**；缺省 = 不加载底图瓦片（零请求）。直接 `new SceneManager()` 的宿主调 `setTileMapToken()` |
| `saveThumbnail`（`SceneRuntime` / `MtSceneEditor` 的 `thumbnail-store`） | `(sceneId, blob) => Promise<string>` | 场景封面存储（宿主后端能力；入参是 vendor 截图 Blob，返回缩略图 URL/路径）。缺省 = 保存封面时面板显式提示失败，不谎报成功 |
| `onDocLoaded` / `onConflict`（`SceneRuntime`，壳层内部用） | 回调 | 单一加载通道（vendor `loadScene` 是唯一 GET）与乐观锁冲突通知；壳层不再自己 `adapter.load`、vendor 工具栏 💾 撞 409 也会同步停自动保存 |
| `onSelectionChange`（`MtSceneEditor` emit，v0.15.0） | `(bid: string) => void` | 3D 编辑器当前选中对象的 binding id（未选中为 `''`）。与 2D 的 `MtEdit.onSelectionChange` 同义，供宿主把「正在改哪个 3D 对象」带给 AI 助手等外部能力 |
| `onSelectionChange`（`MtEdit` emit，v0.14.0） | `(ids: string[]) => void` | 2D 编辑器当前选中图元 id 列表（清空 = 空数组；换文档重置并上报空数组）。只读上报，宿主可把「正在改哪个图元」带给 AI 助手等外部能力（v2 据此注入 agent 上下文） |

**CSS 加载顺序契约（R-4）**：宿主的 `--hmi-*` 品牌覆盖必须在 `hmi-core/dist/style.css`
**之后**加载（v2 theme-bridge.css 即此模式）——顺序颠倒宿主会被内核默认值压掉。

---

## 4. 主题

`--hmi-*` 语义 token（`src/assets/css-vars.css`）：`chrome-bg / workspace-bg / panel-bg /
border(-strong) / text-1..3 / accent / grid-minor(+major)`，全部 `var(--el-*, 旧色)` 双兜底。

- 2D chrome（uno.config）与 3D 壳层/视口（PATCH-07）都经 token 取色——深浅主题自动跟随。
- 宿主接管：主题链写 `html.dark` + `#mt-edit[data-hmi-theme="host"]` 停用内核内置深色覆盖。
- 3D 视口：`SceneManager.setViewportTheme()` 在主题切换时重算（`MtSceneEditor` 内置
  MutationObserver 自动调用）；用户环境贴图不被覆盖。
- 浏览器基线：`color-mix` 需 Chrome 111+/Safari 16.2+（R-5）。

---

## 5. vendor（Meteor3D）纪律

- 唯一副本在 `src/scene3d/vendor/meteor3d/`；**消费仓不得复制**（两份漂移防线）。
- vendor 是 JS/SFC——不补 d.ts；面向内核的类型化入口在 B1 契约文件。**内核逻辑不放 vendor 目录**：
  存储桥 `doc-merge.ts`、资产工厂 `part-factory.ts`、绑定落地 `viewer-effects.ts` 都在 `src/scene3d/`
  下，vendor 组件经 import 取用（可单测；放错作用域曾导致拖放 `ReferenceError`，见 CHANGES R19-1）。
- 升级 = 拷新版 vendor → 按 `PATCHES.md` 重放补丁（PATCH-01~08；07 视口主题化、08 瓦片密钥不内置）
  → 宿主触点保持 `SceneRuntimeContext` 注入。
- `PATCHES.md` 的依据是对上游 commit 的**实际 diff**（2026-12-03 起逐文件比对），不是注释推断。
- 已知边界（登记不修）：`window.editor` 总线、保存桥模块单例、pinia store id `'editor'`——见
  `PATCHES.md`「已知边界」。内核自己读总线一律经 `src/scene3d/editor-bus.ts`（`getEditorBus`：
  只声明用到的字段，未装配返回 null）；vendor 仍是总线的写入方与直接读者，这是保留的边界，
  其余内核代码不得再出现 `(window as unknown as { editor … })` 强转。
- 保存桥单例的生命周期由 `MtSceneEditor` 负责：挂载时 `setSceneServiceBridge(...)`，卸载时置 `null`。

---

## 6. 严格类型收敛（P3-2，已收口）

`tsconfig.strict.json`（`npm run typecheck` 第二遍）现覆盖**全仓 `src/**` + `tests/**`**（含 2D 派生层与
3D `.vue`），`strict + noImplicitOverride + noUnusedLocals + noUnusedParameters` 全开、0 错误：

| 层 | 说明 |
|---|---|
| `src/data-plane`、`src/compat`、`src/packs` | 自研目录（M12 首批纳入） |
| `src/scene3d/**`（含 `.vue`） | 3D 自研层（R21-11 纳入） |
| `src/components/**`（2D 派生层，LGPL 0.3.1 派生） | R23 纳入：唯一类型错 `never[]` 修复 + 41 处未用 import/局部清理（按文件登记 CHANGES R23）；strictNullChecks 层本身零改动即通过——派生层实际是 lint 债务不是类型债务 |
| `tests/**` | R23 纳入：半成品测试输入补类型；`tests/shims.d.ts` 声明 `scripts/*.mjs` 与 vendor JS 的测试消费面——**只声明测试实际用到的成员**（未用成员不声明，免得与 vendor 真实类漂移，R24-3） |
| `src/scene3d/vendor/**` | **永久排除**：上游 JS/SFC 不补 d.ts、不做严格检查（§5 升级重放纪律） |

主 `tsconfig.json` 保持 `strict: false`（`npm run dev`/构建转译用），严格面由第二遍程序把关；
两遍都绿 = `npm run typecheck` 绿。派生层若上游 0.3.x 带来新代码，按本节顺序在严格程序里过一遍再合入。

**强制点在 `gate`，不在记性（R24-2）**：`npm run build` = purity → 宽松遍 → 严格遍 → vite 构建，
`npm run gate` 调的就是 `build`——仓内没有 CI / git hook，`gate` 是唯一的机械强制点，漏跑
`npm run typecheck` 也过不了发版门禁。测试统一放 `tests/`（vitest 只跑 `tests/**/*.test.ts`）；
两份 tsconfig 不再排除 `src/**/__tests__/*`（零匹配的上游遗留，此前放进去的文件两遍都不查）。

**dts 阶段诊断有绊线（R24-5）**：vite-plugin-dts 的类型诊断只打印、不阻断构建，由 gate 第 1 步的
`scripts/check-dts-diagnostics.mjs` 扫构建日志兜底——已知基线（`custom-svg-render/index.vue` 的
TS2339，dts 独立程序对 `.vue` 的推导差异）之外的任何 `error TS` 判红。

**未开启项**：`noUncheckedIndexedAccess`——2026-12-03 探针实测开启后 418 个错误（src 258 / tests 160），
不是顺手能清的量，单独立项。
