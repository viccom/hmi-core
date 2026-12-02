# 兼容矩阵：maotu 0.6.5 → hmi-core 0.9.0

> 结论来源：hmi-studio 迁移面分析（29 个 import 文件 / 7 个生成器 / e2e）
> 验证状态：v0.9.0（里程碑 A / A1）typecheck 0 / 329 单测 / 门禁含入口分离 / UMD 冒烟 3/3。
> maotu 12 符号兼容面**未受 A1 影响**（行业包符号是 hmi-core 自加扩展，不在兼容契约内）。
> 正文 §1–4 的结论来自 P0 时期（v0.1.0），仍成立但未逐条重测；§5 已按后续批次更新。

## 1. 导出符号

| maotu 导出 | hmi-core | hmi-studio 消费 | 状态 |
|---|---|---|---|
| `MtEdit` | ✅ | `views/EditView.vue:11` 等 3 处 | 兼容 |
| `MtPreview` | ✅ | `views/ViewView.vue:12` 等 4 处 | 兼容（+setDevicePointByID） |
| `MtDzr` | ✅ | 本仓零引用 | 兼容（未使用） |
| `leftAsideStore` | ✅ | `symbols/index.ts:16` 等 | 兼容 |
| `IExportJson` | ✅ | 15 文件 | 兼容 |
| `IExportDoneJson` | ✅ | 7 生成器 | 兼容 |
| `IDoneJson` | ✅ | 4 文件 | 兼容（扩展字段） |
| `IDoneJsonBindList` | ✅（本仓补齐） | `BindPanel.vue:9` 等 | 兼容 |
| `IDoneJsonEventList` | ✅ | 生成器 | 兼容（扩展字段） |
| `ILeftAsideConfigItemPublic` | ✅ | `symbols/types.ts:44` | 兼容（扩展字段） |
| `IDoneJsonPort` | ✅（本仓补齐） | `symbols/types.ts:44` | 兼容 |
| `CompareOperator` | ✅（本仓补齐） | `BindPanel.vue:9` | 兼容（9 操作符） |

## 2. 组件 API

| 契约 | maotu 0.6.5 | hmi-core | 验证 |
|---|---|---|---|
| `MtEdit.setImportJson` | ✅ | ✅（0.3.1 + 扩展归一化） | A–F 间接 |
| `MtEdit.onSaveClick` / `onReturnClick` / `onPreviewClick` | ✅ | ✅ | 事件名未改 |
| `MtEdit.#deviceBind` | ✅ | ✅ | 插槽保留 |
| `MtPreview.setImportJson` | ✅ | ✅ | A–F 加载 |
| `MtPreview.setItemAttrByID` | ✅ | ✅ | A 项 |
| `MtPreview.setDevicePointByID` | ✅ | ✅ **新增**（0.3.1 无） | B/C 项 |
| `MtPreview.onEventCallBack` | ✅ | ✅ | E 项 |
| `window.$mtEventCallBack` | ✅ | ✅（0.3.1 已注入） | E 项 |

## 3. done_json 数据契约

| 字段/语义 | 0.3.1 基线 | hmi-core | 0.6.x 对齐 |
|---|---|---|---|
| `canvasCfg`/`gridCfg`/`json` | ✅ | ✅ | ✅ |
| props 描述符 ↔ 平面值（保存/加载往返） | ✅ | ✅ | ✅ |
| `eventList` / `eventFlow` | 无 | ✅ 补齐（透传） | ✅ |
| `previewSign` | 无 | ✅ 补齐 | ✅ |
| `binds` / `ports` | 无 | ✅ 类型 + 归一化透传 | ✅ |
| `_original_binfo` / 镜像字段 | 无 | ✅ 类型 | ✅ |
| `group` 免注册透传 | 无 | ✅ | ✅（P0 实现归一化） |
| 未注册属性处理 | 抛 TypeError | ✅ 修正为兜底保留 | 优于 0.6.x 的静默丢值（D-1） |
| 布尔 trigger 值 | 字符串化恒真 | ✅ 按描述符归一 | 优于 maotu |

## 4. DOM/CSS 锚点

| 锚点 | 状态 | 说明 |
|---|---|---|
| `#mtCanvasArea` | ✅ 保留（0.3.1 原生） | e2e 选择器依赖 |
| `#mt-edit` / `.mt-edit-aside` / `#mt-right-aside` | ✅ 保留 | EditView.vue :deep() 覆盖依赖 |
| `.break-words` | ✅ 保留（text-vue 组件） | e2e 文本断言 |
| `.dark` 祖先选择器 / theme-bridge | ✅ 保留（css-vars.css） | theme.ts 依赖 |
| npm footer 链接 | ✅ 保留 | `footer-panel/index.vue:9`；产物中仍含 `npmjs.com/package/maotu` 锚点，`artifact-gate` 将其作为 e2e w7 依赖断言存在 |

## 5. 已知差异

### 5.1 批次 1（v0.2.0）已补齐

| 项 | 状态 | 说明 |
|---|---|---|
| 页级事件执行器（`eventList`） | ✅ 已实现 | `src/data-plane/page-events.ts`；`mounted` 与 `setItemAttrByID` 两种触发时机，门控语义分别建模 |
| 图元级事件类型 | ✅ 补 4 种 | focus/blur/input/change；DOM 事件名映射 focus→focusin、blur→focusout（原生不冒泡） |
| `bind_mapping` 值映射 | ✅ 已实现 | maotu 白名单式语义（未命中整条绑定跳过） |
| utils 缺口 | ✅ 已补关键项 | `getObjValByKey` / `flatTree` / `getCanSetPropsById` / `setItemAttrByPath`；`setItemAttr`/`getItemAttr` 去 eval |
| group 子图元属性设置 | ✅ 顺带修复 | 原 `find` 只查顶层；现按 flatTree 查找（对齐 maotu） |

### 5.2 仍未实现（2026-11-30 复核更新）

| 项 | 状态 | 说明 |
|---|---|---|
| 事件流 UI（30 模块 / x6） | 维持不做 | 生成器 `eventFlow` 全部空数组，无需求方；轻量替代见下 |
| 事件流执行器 | **轻量替代已覆盖** | timer/分支/动作场景由 B1 动作表 + A2 exclusive 状态表 + timeout 原语承担；剩余 timer 循环复跑由批次 E1 补齐；x6 编排 UI 永久不做 |
| `model` 类型渲染 | ✅ 已完成（v0.4.0 批次 E2） | `model-render` 子画面缩放映射，深度上限 1 |
| 连线系统重构 | 批次 C 按需立项 | **实测 28 画面 sys-line 使用量 = 0**——流向由 `ah-pipe`（ISA-5.1 箭头）表达，无存量依赖 |
| 设备绑定面板 | **永久关闭** | hmi-studio `BindPanel.vue` 官方插槽方案已替代 |
| drawio SVG 导入 | **永久关闭** | hmi-studio 全仓零 drawio 使用 |
| 老数据兼容函数 | **永久关闭** | 0.3.1 基线无此包袱（0.6.x 为更老数据的补丁） |

### 5.3 v0.3.0 已补齐（meta2d 采纳批次 A/B）

delta 历史栈（20 快照→影子+delta，深度 200）/ `exclusive` 状态表 + in/notIn / `--mt-hp-*`
主题变量族 / 声明式动作表（8 种：link/navigate/setProps/emit/dialog/js/timer/clearTimer，v2 ViewView 已消费）/ 帧动画引擎
（binfo 差分插值 + easing + rAF）。详见 `docs/meta2d-adoption-plan.md`。

## 6. 结论

**四层兼容中 1–3 层达标；第 4 层主要锚点保留（footer 锚点已确认保留）。**
对标 maotu 0.6.6-beta.3 的实用功能缺口已全部关闭（实现 / 轻量替代 / 永久关闭三态）；
剩余 E1（timer 动作）/ E2（model 渲染）为低风险轻量补齐，批次 C 待真实需求触发。
hmi-studio 正式切换前，须用其 e2e 全套（不改选择器）跑绿作为最终判据。
