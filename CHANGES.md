# CHANGES —— 来源与改动登记

> 本文件是 LGPL-3.0 义务的一部分：保留上游版权、标注派生来源与本地改动。
> 这不是法律意见；商用分发前请由法务确认。

## 上游基线

| 项 | 值 |
|---|---|
| 上游仓库 | `https://gitee.com/yaolunmao/maotu-webtopo`（GitHub 镜像 `yaolunmao/maotu-webtopo`） |
| 版本 | 0.3.1 |
| 锁定 commit | `d7afb0fe3051ff6067f61f5f43ef1957d1921113`（`docs: 修正文档格式`, 2025-01-12） |
| 许可 | GNU LGPL-3.0（上游仓库根 `LICENSE`，本仓原样保留为 `LICENSE`） |
| 版权 | 上游作者；本仓不声明对上游内容的版权 |

## 派生方式

- `src/components/**`、`src/assets/**`、`src/export.ts`、`src/global.d.ts`、`src/env.d.ts`
  从上游 0.3.1 的 `src/` **原样迁入**（未修改的保持原样）；
- `reference/` 下的 demo（views/router/App.vue/main.ts）仅作参考，不进入库构建产物；
- 所有**来自逆向的结论**只用于补齐字段形状与行为语义，**未复制任何 0.6.x 反编译代码**。

## 本地改动（逐条登记）

| # | 文件 | 改动 | 原因 |
|---|---|---|---|
| C-1 | `src/compat/compat-types.ts` | **新增**：`CompareOperator`/`IDoneJsonPort`/`IDoneJsonBindList`/`IEventFlowFormalParameter` 等 0.6.x 契约类型 | maotu 兼容（hmi-studio 消费） |
| C-2 | `src/compat/document.ts` | **新增**：`normalizeDocument`/`serializeDocument` | 0.3.1 的 `useExportJsonToDoneJson`/`genExportJson` 语义扩展 + 修正 D-1 |
| C-3 | `src/compat/document.ts` | **修正**：未注册属性不再静默丢值，按通用描述符兜底 | L6 缺陷 D-1 |
| C-4 | `src/compat/document.ts` | **兼容**：运行时态文档（props 已是描述符）直接持有引用 | 对齐 0.6.x MtPreview 行为；A–F 探针 A/B/C 项依赖 |
| C-5 | `src/data-plane/bindings.ts` | **新增**：`applyPoint` 两通道求值器、`compare` 9 操作符 | setDevicePointByID 核心能力 |
| C-6 | `src/data-plane/bindings.ts` | **修正**：trigger target_value 按属性描述符归一 | 修正 maotu 布尔字符串化恒真缺陷 |
| C-7 | `src/components/mt-preview/index.vue` | **修改**：`setImportJson`/`onMounted` 走扩展归一化层；新增 `setDevicePointByID` 到 `defineExpose` | maotu 组件 API 兼容 |
| C-8 | `src/index.ts` | **新增**：统一公共出口（替代上游 `export.ts`） | 兼容 maotu 12 符号导出面；去掉 `virtual:uno.css` 等插件虚拟模块依赖 |
| C-9 | `vite.config.ts` / `tsconfig.json` / `package.json` | **新增**：库构建配置（ES+UMD+CSS）、vitest、显式 TS 目标 | 工程化 |

## 未做的事（明确边界）

- **未实现**事件流插件（30 模块）与 x6 图编辑——P1，见 `README.md` 分期。
- **未实现**设备绑定面板、model/reg-combin 的 UI。
- **未引入**任何 0.6.x bundle 反编译产物。

## 升级/同步

若上游 0.3.x 有新提交：比对 `src/components/**` 差异 → 更新本文件的锁定 commit →
重放 C-1~C-9 → 跑 `pnpm typecheck && pnpm test` + A–F 探针（见 `README.md` 验证章）。
不通过则停在旧 commit 并登记。
