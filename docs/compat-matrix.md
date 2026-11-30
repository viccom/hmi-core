# 兼容矩阵：maotu 0.6.5 → hmi-core 0.1.0

> 结论来源：hmi-studio 迁移面分析（29 个 import 文件 / 7 个生成器 / e2e）
> 验证状态：P0 实测（typecheck / 12 单测 / A–F 8/8 / build）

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
| npm footer 链接 | ❌ 未保留 | maotu 有、我们无；e2e `w7.spec.ts:84-88` 断言它隐藏——需双跑时确认 |

## 5. 已知差异（P1 处理）

| 项 | 影响 |
|---|---|
| 事件流 UI（30 模块 / x6） | 未实现；`eventFlow` 仅透传不执行 |
| 设备绑定面板 | 未实现；hmi-studio 的 `BindPanel.vue` 直接写 store 仍可用 |
| `model` / `reg-combin` 拖入展开 | 未实现 |
| npm footer 锚点 | 若 e2e 断言需要，P1 补一个占位 |

## 6. 结论

**四层兼容中 1–3 层 P0 达标；第 4 层保留主要锚点，仅 footer 待确认。**
hmi-studio 正式切换前，须用其 e2e 全套（不改选择器）跑绿作为最终判据。
