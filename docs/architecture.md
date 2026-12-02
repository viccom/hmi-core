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
  `PATCHES.md`「已知边界」。
