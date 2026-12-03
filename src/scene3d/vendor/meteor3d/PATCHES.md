# vendor 补丁清单（Meteor3D）

上游：`nikonikoCW/Meteor3DEditor` @ commit **`5ca4b84`**（2026-11-11，MIT，见同目录 LICENSE）。
本清单的依据是对该 commit 的实际 diff（`diff -rq` / 逐文件比对，2026-12-03 复核），不是凭注释推断。

vendor 范围（相对上游）：

- `core/` = 上游 `packages/core/src/` **全量**（37 个 .js）+ 本地 barrel `core/index.js`。core 与
  GIS/tiles 是静态 import 耦合（`SceneManager.js` 顶层 import `GeoCoordinateSystem`/`TileMapManager`；
  `PersistenceManager.js` 顶层 import `3d-tiles-renderer`），删文件会破坏 core，故整体带入。
- `editor/` = 上游 `packages/scene-editor/src/` 的**子集**：components 10 个（Viewport/Toolbar/
  SceneTree/TreeNode/PropertiesPanel/MaterialPanel/AnimationPanel/SceneSettingsPanel/LibraryPanel/
  BatchLoaderDialog）、core 7 个（CommandFactory/HistoryManager/InputManager/TransformManager/
  PersistenceManager/SceneManager/VisualPreviewManager）、`stores/editorStore.js`、
  `services/{sceneService,assetService}.js`、`utils/message.js`、`assets/{sidebar-controls,theme-bridge}.css`。
- **不带入**：`App.vue`/`main.js`/`router`/`views`/`config.js`、GIS/地图/天气/相机速度面板、
  MapSelectorDialog、utils/onboarding（连带省掉 `leaflet`、`driver.js` 依赖）；
  `meteor3d-server` 与 `asset-manager` 包。上游 `config.js`（指向 Meteor 后端的资源基址）
  曾有本地替换版，因零引用已于 2026-12-03 删除。

## 与上游的实际差异

**原样带入、零改动**的文件：`components/{AnimationPanel,BatchLoaderDialog,MaterialPanel,
PropertiesPanel,SceneTree,TreeNode}.vue`、`editor/core/{CommandFactory,HistoryManager,InputManager,
TransformManager,VisualPreviewManager}.js`、`stores/editorStore.js`，以及 `core/` 下除
`PersistenceManager.js`/`SceneManager.js`/`TileMapManager.js` 之外的全部文件。

### 补丁（改动的上游文件，共 8 处）

| # | 文件 | 改动 | 原因 |
|---|---|---|---|
| PATCH-01 | `editor/components/Viewport.vue` | 存储后端 = 注入的 `SceneStoreAdapter` 经内核 `src/scene3d/doc-merge.ts` 的 `createUpstreamDbManager(adapter, { getSemantic, getSceneId })` 包成上游 `DBManager` 形状（`init/saveObject/deleteObject/getAllObjects` 为显式桩）；不 import 上游 `DBManager` 与 `config.js` | 上游默认 `new DBManager()` 打 Meteor 自带后端。桥是**内核逻辑**（非 vendor，可单测）：vendor 的 saveScene 载荷不带语义层（bindings/events/initialView），桥在保存时经 `getSemantic`（`SceneRuntime.getDoc`）读编辑器文档，并做脏检查（无变化不写库）。`getSceneData/saveScene` 形状不变 |
| PATCH-02 | `editor/components/Viewport.vue` | `const sceneId = useSceneRuntime().sceneId \|\| 'default'`（上游 `route.params.sceneId`） | 内核不依赖 vue-router（五问 Q4）；场景 id 经 `SceneRuntimeContext` 注入 |
| PATCH-03 | `editor/components/Toolbar.vue` | ① 自动保存间隔 `useSceneRuntime().autoSaveMs`（缺省 10000，`0` = 关闭）；② `save()` 的 catch 命中 `error.status === 409` 时清掉自动保存定时器并 `return`（不再弹第二条提示——提示由壳层 `MtSceneEditor.onConflict` 统一发出，存储桥回调）；③ 清除无效选项 `stripBindings: true`（2026-12-03，见 PATCH-04） | ① 上游硬编码 10s 无条件保存，在宿主乐观锁下多标签互相覆盖。内核壳 `MtSceneEditor` 向本定时器传 `0`（关闭），由壳的「脏才保存」自动保存接管。② 409 即停：内核不自动重试（重试 = 用本窗口旧对象覆盖他人修改）；重复提示会造成两条相同告警（e2e RT-4 实测） |
| PATCH-04 | `core/PersistenceManager.js` | **仅注释**：曾加 `stripBindings` 开关剥离 `nodeGraph`，已撤销，代码同上游 | 该开关源于对「多 GLTF 实例骨骼重挂缺陷」的误判（真因是 scale 设错）；保留会导致**保存一次丢 nodeGraph**（展厅 292 条，实测 292→0）。升级时确认上游未重新引入同类开关 |
| PATCH-05 | `editor/components/Viewport.vue` | `Asset:<id>` 拖放分支：`sceneRuntime.assetLibrary.byId(id)` 取 spec → 内核 `src/scene3d/part-factory.ts` 的 `createPartFactory(THREE).build(entry, dropPosition)` 生成**独立 Mesh 数组**（不包 Group），`CompositeCommand` 统一撤销 | 资产图元：一个图元 = 多个基础几何子件，每个子件独立 bid 可单独绑点位。工厂必须在 **setup 作用域经 import 取用**——曾放在 `onMounted` 回调内部，`onDrop` 词法上取不到（v0.10.6 实测 `buildPartObjects is not defined`，回归见消费仓 e2e `scene3d-part-drop`） |
| PATCH-06 | `editor/components/LibraryPanel.vue` | 物料库顶部加「工业设备」分组：条目来自 `useSceneRuntime().assetLibrary.list()`（按 category 分组），`dragstart` 写 `type = Asset:<id>` | 让资产图元可拖放；条目由宿主资产包经 `SceneAssetLibrary` 注入（内核不枚举行业资产，五问 Q2）。下方「模型/3D Tiles/泼溅」区保留但恒空（见 assetService 替换） |
| PATCH-07 | `core/SceneManager.js` | `scene.background`/网格线色从页面 CSS 变量读（`--hmi-workspace-bg`/`--hmi-grid-minor`，回退原色），新增 `readThemeColor`/`setViewportTheme` 方法 | 视口主题化：深浅主题自动跟随（`MtSceneEditor` 内置 MutationObserver 调 `setViewportTheme()`）；语义色（轴/选中/状态灯）不参与 |
| PATCH-08 | `core/SceneManager.js`、`core/TileMapManager.js`、`editor/components/Viewport.vue` | 瓦片密钥不内置：`TileMapManager.token` 缺省空串 + `setToken()`；`update()` 无密钥直接返回（零请求）；`SceneManager.setTileMapToken()`（管理器已存在则就地更新；底图请求缺密钥只 warn 一次）；Viewport 装配后 `sceneManager.setTileMapToken(sceneRuntime.tileMapToken ?? '')` | 上游构造器写死了作者的天地图 token——内核不分发他人凭据。密钥由宿主经 `MtSceneEditor` 的 `tile-map-token`（`SceneRuntime.tileMapToken`）注入。**必须配零请求守卫**：`update()` 每帧扫视锥内瓦片、失败即出缓存下帧重试，无密钥 = 对瓦片服务热重试 |

### 机械改动（import 重写，无行为变化）

- `from '@meteor3d/core'` → `'../../core/index.js'`（`editor/core/{SceneManager,PersistenceManager}.js`、
  `editor/components/Viewport.vue`）
- `from '@meteor3d/core/src/LightingManager.js'` → `'../../core/LightingManager.js'`（`SceneSettingsPanel.vue`）
- 原因：vendor/core 是 `core/src` 的扁平副本 + 本地 barrel，没有包名与 `src/` 子层。

### 本地替换 / 本地新增（非上游代码，替代或补充上游同名模块）

| 文件 | 相对上游 | 内容与原因 |
|---|---|---|
| `editor/utils/message.js` | 替换 | 上游自绘 reactive toast（需 MessageContainer 渲染）；改用 element-plus `ElMessage`，与 2D 编辑器同款 |
| `editor/services/sceneService.js` | 替换 | 上游打 Meteor 自带后端 `/api/scene/*`。内核不绑定后端（五问 Q1）：只保留面板用到的 `saveInitialView`（**委派**壳层保存桥 `setSceneServiceBridge`，走唯一保存链路）与 `uploadSceneThumbnail`（内核无封面存储能力，显式抛错、不谎报已保存）；列表/新建/删除/精选属应用生命周期（Q4），由宿主页面承担 |
| `editor/services/assetService.js` | 替换 | 上游打 Meteor 资产后端；此处整份替换为空桩（`getAssets()` 返回 `[]`）→ 物料库的「模型/环境贴图/3D Tiles/高斯泼溅」四区恒空，上传/删除直接抛错。真实 GLB 资产托管待决 |
| `editor/assets/theme-bridge.css` | 新增 | 把 vendor 面板的硬编码色桥接到 `--el-*`/`--hmi-*` 主题变量（作用域限定在面板容器内），不改上游组件源码。由内核 `MtSceneEditor` import |
| `editor/assets/sidebar-controls.css` | 改动（11 行） | 右侧面板滑块/下拉的控制色从硬编码接 `--hmi-*`/`--el-*` token；其容器钩子类 `.right-panel`/`.panel-content` 由内核壳层 `MtSceneEditor` 提供。由内核 `MtSceneEditor` import |
| `../spark-stub.js`（`src/scene3d/vendor/`，在 meteor3d/ 之外） | 替代 `three/examples` 的高斯泼溅渲染器包 | 未引入该渲染器；`vite.scene3d.config.ts` 的 alias 指向本桩，构建期不要求安装依赖，运行期真加载泼溅资产时抛明确错误 |

## 已知边界（登记，不修）

- **`window.editor` 总线**：Viewport 装配后挂 `window.editor = { sceneManager, historyManager,
  transformManager, inputManager, visualPreviewManager, persistenceManager, dbManager, loadResult }`，
  vendor 6 个组件 40+ 处读取（上游设计），内核壳 `MtSceneEditor` 2 处读取。同一页面挂两个 3D 编辑器
  实例会互相覆盖（卸载时按 sceneManager 身份判断才清空）。改 provide/inject 需动 6 个 vendor 组件、
  补丁面剧增，多实例需求出现前不替换；`core-purity.mjs` 的 `GLOBALS_WHITELIST` 显式登记了这一处。
- **`sceneService` 保存桥是模块级单例**：`MtSceneEditor` 卸载时不清除（残留闭包指向已卸载实例；
  面板随编辑器一起卸载，实际不可达）。多实例前需要改成随实例生命周期。
- **pinia store id `'editor'`**：vendor `useEditorStore` 是模块单例，与宿主同名 store 会冲突。

## 升级流程

1. 取上游新 commit，比对上表 8 处补丁的上下文是否仍在
2. 重新拷贝 core/（保留本地 `index.js`）与新子集 editor/（覆盖），重放 **PATCH-01~08** 与
   **全部本地替换/新增**（utils/message、services/sceneService、services/assetService、
   assets/*.css、spark 桩）；PATCH-04 是「撤销上游开关」的动作，确认上游未重新引入即可
3. `npm run purity` + `npm run typecheck` + `npm test` + `npm run gate` + 消费仓 3D e2e
   （加载/编辑/保存/刷新一致、`scene3d-part-drop`、`scene3d-roundtrip`）
4. 通过则更新本文件的 commit 号；不通过则停在旧 commit（vendor 是锁定的，不追 HEAD）

## 不带的已知缺陷（记录以便将来需要时取用）

上游 `meteor3d-server`（本项目不引入）的 5 项问题：schema 丢 emissive、`findOneAndUpdate`
无 `$set`、load 无 `Cache-Control`、`allowBuilds` 无效占位、meshopt 压缩缩模型 24 倍无提示。
本项目文档走宿主注入的存储适配器、资产不经其管线，全部规避。
