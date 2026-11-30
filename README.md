# hmi-core —— 自研组态基础库

**maotu 兼容 API + 团队自主演进**。派生自 maotu-webtopo 0.3.1（LGPL-3.0），
目标是在保持 hmi-studio 零改动的前提下，逐步替代闭源的 maotu 0.6.x npm 依赖，
并由团队自由演进（事件流增强、缺陷修复、2D/3D 共用数据面）。

> 这不是 maotu 的复制品：基础骨架来自 LGPL 上游，**扩展与修正来自逆向结论的原创实现**。
> 授权边界见 `AGENTS.md` §1 与 `CHANGES.md`。

---

## 当前状态：P0 已完成（待验收）

| 门禁 | 结果 |
|---|---|
| `pnpm typecheck` | ✅ |
| `pnpm test`（12 项） | ✅ 12/12 |
| `pnpm build`（ES+UMD+CSS） | ✅ |
| A–F 探针（零改动，alias 'maotu'→本仓） | ✅ 8/8 |
| hmi-studio 工作树 | ✅ 未改动 |

**P0 已实现**：三大组件骨架、maotu 12 符号导出面、done_json 归一化/序列化兼容层、
`setDevicePointByID` 两通道（bind_attr 直通 + trigger 求值）、9 种比较运算、
L6 缺陷 D-1（静默丢值）与布尔 trigger 值字符串化的修正。

**P1 未实现**：事件流插件（30 模块）与 x6、设备绑定面板、model/reg-combin、正式切换 hmi-studio 依赖。

---

## 产物与发布形态

`dist/` **随仓提交**：hmi-studio-v2 通过 `github:viccom/hmi-core` 依赖本仓，
clone 后必须立即有构建产物。**修改 `src/` 后请执行 `npm run build` 并一并提交 `dist/`**，
否则下游拿到的仍是旧库。`package.json` 的 `files: ["dist"]` 保证发布面只含产物。

## 目录

```
src/
├── index.ts              唯一公共出口（4 值 + 12 类型 + hmi-core 扩展）
├── compat/               maotu 兼容层（类型扩展 + 归一化/序列化）
├── core/                 （P1 放置独立演进的核心模块；当前组件在 components/）
├── components/**         从 0.3.1 迁入的编辑/预览/拖拽组件（LGPL，见 CHANGES.md）
├── data-plane/bindings.ts   binds 求值器（原创）
└── assets/**             从 0.3.1 迁入
tests/                    vitest：归一化往返 / 导出面 / 缺陷回归
verification/             A–F 双跑探针（dev-only）
reference/                上游 demo（不进构建产物）
docs/                     章程 / 兼容矩阵 / 共用数据面设计
```

---

## 三方案对比（为什么是 LGPL fork）

| 方案 | 结论 |
|---|---|
| **LGPL-3.0 fork 0.3.1（选用）** | 有可用骨架（75 模块 / ~9,800 行）、合法派生、保留版权与改动登记即可；0.6.x 增量按逆向结论原创补齐 |
| Clean-room 从零写 | 授权最干净，但重写全部基础模块，周期最长 |
| 继续用闭源 maotu | 无升级控制权；商业分发是负债（LICENSE-NOTES.md:13-15） |

许可义务详见 `CHANGES.md`；商用分发前需法务确认（本仓理解非法律意见）。

---

## 兼容四层（核心验收标准）

1. **导出名**：`MtEdit`/`MtPreview`/`MtDzr`/`leftAsideStore` + 8 类型 —— hmi-studio 29 个 import 文件零改动
2. **组件 API**：`setImportJson`/`setDevicePointByID`/`setItemAttrByID`/`onEventCallBack`/`#deviceBind` 等
3. **done_json**：props 描述符↔平面值归一化、binds/triggers、CompareOperator —— 7 个画面生成器零改动
4. **DOM/CSS**：保留 `#mtCanvasArea`/`.break-words` 等锚点 —— e2e 选择器零改动

**判据**：现有 e2e 全套不改一行选择器跑绿 = 兼容性达标（迁移 agent 的结论）。

---

## 复现验证

```bash
cd /home/ncpe/iot-git/hmi-core
pnpm install && pnpm typecheck && pnpm test && pnpm build

# A–F 双跑（把 maotu alias 到本仓，证明零改动兼容）
./node_modules/.bin/vite --config vite.verification.ts &    # :5293
node ../maotu-reverse/e2e/l5-probe.mjs http://127.0.0.1:5293 hmi-core
# 期望 8/8
```

---

## 文档索引

| 文件 | 内容 |
|---|---|
| `AGENTS.md` | 工作区约定、唯一出口、四层契约、分期 |
| `CHANGES.md` | 上游基线、派生来源、本地改动逐条登记 |
| `docs/compat-matrix.md` | 与 maotu 0.6.5 的逐项兼容对照 |
| `docs/shared-data-plane.md` | 2D/3D 共用数据面设计（绑定/运行驱动/事件） |
| `docs/charter.md` | 章程与风险登记（沿用 3D 工程模板） |
