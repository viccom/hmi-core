# hmi-core —— 自研组态基础库

**maotu 兼容 API + 团队自主演进**。派生自 maotu-webtopo 0.3.1（LGPL-3.0），
目标是在保持 hmi-studio 零改动的前提下，逐步替代闭源的 maotu 0.6.x npm 依赖，
并由团队自由演进（事件流增强、缺陷修复、2D/3D 共用数据面）。

> 这不是 maotu 的复制品：基础骨架来自 LGPL 上游，**扩展与修正来自逆向结论的原创实现**。
> 授权边界见 `AGENTS.md` §1 与 `CHANGES.md`。

---

## 当前状态（v0.13.0，2026-12-03：3D 架构债 P2/P3 收口 + 编辑器面板（帧动画 / 动作表 / 子画面）+ 严格类型全仓化）

| 门禁 | 结果 |
|---|---|
| `npm run typecheck` | ✅ 0 错误（全量 + 全仓 strict 两步，vendor 除外；`npm run build` / `gate` 同样跑两遍） |
| `npm test` | ✅ 457/457（52 文件） |
| `npm run build`（ES+UMD+CSS + packs / 3D 子入口） | ✅ |
| 产物门禁 `npm run gate` | ✅ 全通过（§3.5 入口分离；v0.13.0 起 + dts 阶段诊断绊线） |
| UMD 冒烟 `npm run smoke:umd` | ✅ 3/3（真实浏览器 `<script>` 加载） |
| A–F 探针（零改动，alias 'maotu'→本仓） | ✅ 8/8 |
| 消费者侧 hmi-studio-v2 回归 | ✅ v0.15.0：typecheck 0 / 单测 869 / build / e2e 69/69（v2 commit `7e46ef1`，含 AI 面板 2D 7 项 + 3D 2 项；详见 CHANGES「v0.15.0 发版验证」） |

**P0 已实现**：三大组件骨架、maotu 12 符号导出面、done_json 归一化/序列化兼容层、
`setDevicePointByID` 两通道（bind_attr 直通 + trigger 求值）、9 种比较运算、
L6 缺陷 D-1（静默丢值）与布尔 trigger 值字符串化的修正。

**批次 1 已实现**（v0.2.0，对齐 maotu 0.6.6-beta.3 逆向结论）：

| 项 | 内容 |
|---|---|
| A1 | **页级事件执行器**（`src/data-plane/page-events.ts`）：`eventList` 此前只透传不执行；现支持 `mounted` 与 `setItemAttrByID` 两种触发时机，两者门控语义分别建模 |
| A2 | **图元级事件补 4 种**（focus/blur/input/change），并做 DOM 事件名映射（focus→focusin、blur→focusout，原生不冒泡） |
| A3 | **`bind_mapping` 值域映射**：maotu 的白名单式语义（未命中则整条绑定跳过），映射命中后 trigger 阈值基于映射值判定 |
| A5 | **utils 补齐**：`getObjValByKey` / `flatTree` / `getCanSetPropsById` / `setItemAttrByPath`；`setItemAttr`/`getItemAttr` 去掉 `eval` 改路径下钻（顺带修 group 子图元不可设置的缺陷） |

**仍未实现**：事件流插件（30 模块 / x6）、设备绑定面板 UI、
drawio SVG 导入链路、`createGroupInfoOld` 等老数据兼容函数。
（`model` 子画面不在其列：v0.4.0 起运行时可渲染，v0.13.0 起右侧面板可配置——以 JSON 导入，尚无可视化子编辑。）

---

## 产物与发布形态

`dist/` **随仓提交**：hmi-studio-v2 通过 `github:viccom/hmi-core` 依赖本仓，
clone 后必须立即有构建产物。**修改 `src/` 后请执行 `npm run build` 并一并提交 `dist/`**，
否则下游拿到的仍是旧库。`package.json` 的 `files: ["dist"]` 保证发布面只含产物。

**两个入口**（`npm run build` = 主构建 + packs 子构建两步）：

| import | 产物 | 说明 |
|---|---|---|
| `@iotgit/hmi-core` | `dist/hmi-core.es.js` / `.umd.js` / `dist/index.d.ts` | 通用内核：编辑器/预览器/数据面/兼容层 |
| `@iotgit/hmi-core/packs/industry` | `dist/packs/industry.js` / `dist/packs/industry.d.ts` | 行业图元资产（工艺设备 + P&ID）；换行业新增包即可，内核不动 |
| `@iotgit/hmi-core/3d` | `dist/3d/hmi-3d.js` / `dist/scene3d/3d.d.ts` | 3D 场景契约 + `MtSceneEditor`/`MtSceneViewer`；three/pinia optional peer，2D 消费者零负担 |

## 目录

```
src/
├── index.ts              默认公共出口（4 值 + 12 类型 + hmi-core 扩展；**不含行业资产**）
├── compat/               maotu 兼容层（类型扩展 + 归一化/序列化）
├── packs/industry.ts     行业图元包子入口 `@iotgit/hmi-core/packs/industry`（五问 A1）
├── packs/industry/**     FUXA 112 工艺设备 + Consigne 30 P&ID（MIT；纯数据，无运行时依赖）
├── components/**         从 0.3.1 迁入的编辑/预览/拖拽组件（LGPL，见 CHANGES.md）
├── data-plane/bindings.ts   binds 求值器（原创）
└── assets/**             从 0.3.1 迁入
tests/                    vitest：归一化往返 / 导出面 / 缺陷回归
verification/             A–F 双跑探针（dev-only）
reference/                上游 demo（不进构建产物；import '@/index'）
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
npm install && npm run typecheck && npm test && npm run build

# A–F 双跑（把 maotu alias 到本仓，证明零改动兼容）
./node_modules/.bin/vite --config vite.verification.ts &    # :5293
node ../maotu-reverse/e2e/l5-probe.mjs http://127.0.0.1:5293 hmi-core
# 期望 8/8
```

---

## 文档索引

| 文件 | 内容 |
|---|---|
| `AGENTS.md` | 工作区约定、唯一出口、四层契约、分期、发版纪律 |
| `CHANGES.md` | 上游基线、派生来源、本地改动逐条登记（含 meta2d MIT 来源） |
| `docs/roadmap.md` | **路线图**：已完成里程碑 / 进行中 / 待排期 / 搁浅 / 永久关闭 |
| `docs/review-2026-12-01.md` | 第一次深度审查（v0.6.0）：正确性/安全/生命周期/测试有效性 + 修复复核 |
| `docs/review-2026-12-01-b.md` | 第二次深度审查（v0.8.1）：原型污染新入口、拖拽历史、对齐丢锚点等 |
| `docs/review-2026-12-02.md` | **第三次深度审查（v0.8.2 对象）**：v0.8.2 引入的回归（N1–N11）、子代理补录、依赖审计、测试缺口、修复复核 |
| `docs/compat-matrix.md` | 与 maotu 0.6.5 的逐项兼容对照（差异三态表） |
| `docs/meta2d-adoption-plan.md` | meta2d.js 采纳计划（代价/风险/批次/验证记录） |
| `docs/shared-data-plane.md` | 2D/3D 共用数据面设计（绑定/运行驱动/事件） |
| `docs/charter.md` | 章程与风险登记（沿用 3D 工程模板） |
