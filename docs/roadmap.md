# hmi-core Roadmap

> 状态快照：2026-11-30。版本线 v0.4.0（tag 与 `package.json` 同步，发版纪律见 `AGENTS.md` §4.1）。
> 关联仓：`hmi-studio-v2`（首个消费者，`github:viccom/hmi-core#v0.4.0`）、
> `maotu-reverse`（逆向证据链，只读参考）、`hmi-studio`（对标基线，未切换）。
> 配套文档：`docs/compat-matrix.md`（对标差异三态表）、`docs/meta2d-adoption-plan.md`（采纳计划全文）、
> `docs/charter.md`（章程与风险登记）。

---

## ✅ 已完成（按里程碑）

### M0 · P0 兼容骨架（v0.1.0，2026-11-30）
- maotu-webtopo 0.3.1（LGPL-3.0）骨架迁入 + 四层兼容契约确立
  （导出面 4 值 + 40 类型 / 组件 API / done_json 归一化 / DOM-CSS 锚点）
- `setDevicePointByID` 两通道求值器（bind_attr 直通 + trigger）、9 种比较操作符
- 修正 0.6.x 缺陷：D-1 未注册属性静默丢值 → 兜底保留；布尔 trigger 字符串化恒真 → 按描述符归一
- 验收：typecheck 0 / 12 单测 / **A–F 双跑探针 8/8**（maotu 零改动 alias 实证）/ build
- 消费者：`hmi-studio-v2` 1:1 复刻 hmi-studio 2D（823 单测 + e2e），git 依赖形态（dist 入库）

### M1 · 深度审查修复 R1（2026-11-30）
- B1–B8 阻断项 + 高优先差异全部修复（JSON clone / IDoneJsonPort 形状 / 产物门禁等 15 项）
- 新增 `scripts/artifact-gate.sh` 产物门禁、40 类型编译期断言

### M2 · maotu 实用功能补齐（v0.2.0，批次 1）
- **页级事件执行器**（`data-plane/page-events.ts`）：`eventList` 的 mounted / setItemAttrByID
  两种触发时机，门控语义分别建模（对齐 maotu bundle 实证）
- **图元级事件补齐 8 种**（+focus/blur/input/change），DOM 事件名映射 focus→focusin（冒泡修正）
- **`bind_mapping` 值域映射**：maotu 白名单式语义（未命中整条绑定跳过），映射后 trigger 基于映射值判定
- **utils 补齐**：`getObjValByKey`/`flatTree`/`getCanSetPropsById`/`setItemAttrByPath`；
  `setItemAttr`/`getItemAttr` 去 eval 改路径下钻（顺带修 group 子图元不可设置的缺陷）
- 验收：16→47 单测；v2 消费者 e2e 20 项（含 7 项新能力端到端）；A–F 8/8

### M3 · meta2d.js 采纳（v0.3.0 批次 A/B + 宿主接线，2026-11-30）
来源 `le5le-com/meta2d.js` v2.0.0（**MIT**），机制/算法移植（CHANGES.md 逐条登记）：
- **A1 delta 历史栈**：20 条全量快照 → 影子 + item 级 delta（深度 200），`addHistory` 接口零改动；
  修正导入后快照链不一致的隐性缺陷
- **A2 trigger 状态表**：`binds[].exclusive`（按序互斥首中即停）+ `in`/`notIn` 集合操作符
- **A3 主题变量**：Chromium 像素级实证 CSS 变量穿透 `<use>` shadow tree；`--mt-hp-*` 16 变量族入库
- **B1 声明式动作表**：8 种动作（navigate/link/setProps/emit/dialog/js/timer/clearTimer）+
  `timeout` 延迟原语；库内只执行 setProps/js，其余 `onAction` 结构化上抛（内核不做 IO/导航）
- **B2 帧动画引擎**：帧=属性差分 + transitional 过渡标记、4 种 easing（meta2d 声明未实现处补齐）、
  rAF 执行器（cycle/next 链式/卸载防泄漏）；只插值 binfo 不碰 props
- **宿主接线**：v2 ViewView 消费 `onAction`——navigate 复用 jump 通道（含设备参数化）、
  emit 进命令桥词表；e2e 3 项端到端
- 验收：47→88 单测；v2 e2e 23 项；A–F 8/8

### M4 · 批次 E 收官（v0.4.0，2026-11-30）
- **E1 timer/clearTimer**：`ActionTimerRegistry` 按 sign 互斥（修正 maotu D-8 全局单槽互踩）、
  子序列防递归成环（规避 D-10）；interval 循环 / timeout 单次自动注销；卸载 dispose 防泄漏
- **E2 model 嵌套图纸**：`model_json` 宽容解析两形态；normalize 深度上限 1（内层数据保留不展开）；
  `model-render` 组件子画面缩放映射渲染；serialize 往返保真
- **事件流最终形态闭环**：触发器门控 + 8 种动作 + timeout + timer —— maotu 事件流运行时能力
  以声明式 JSON 全覆盖（x6 编排 UI 永久不做，实测零需求）
- 验收：88→100 单测；v2 e2e 23 项；A–F 8/8

---

## 🚧 进行中

**当前无。** 各批次均已收官发版。下一批（批次 F）已定案，**待指令启动**（见下）。

---

## 🎯 待启动批次 F：工业图元扩容（已定案，待指令）

> 立项依据：2026-11-30 SCADA HMI 组态互联网/GitHub 研究（引擎 8 个 + 图元库 6 个逐一核实许可与活跃度）。
> 结论：**引擎层无可替代品**（FUXA 是 Angular 平台非库；meta2d 已采纳）；
> **图元层找到 MIT 高价值资产**——FUXA 的 112 个工艺设备图元 + Consigne 的 30 个 P&ID 符号。
> hmi-studio 现有 22 个 svg 图元只覆盖水/电/气表与少数设备，**压缩机/破碎机/干燥器/换热器/离心机/搅拌器全缺**。

### F.1 目标（可验证的成功标准）

1. hmi-studio-v2 左面板新增「工艺设备（扩容）」组，含 **112 个 FUXA 工艺图元 + 30 个 Consigne P&ID 符号**
2. 全部图元可拖入画布、渲染正确、参与组合/撤销/保存-加载往返（现有链路零改动）
3. 配色遵循 HP-HMI 灰阶规范，且色值可被 `--mt-hp-*` 覆盖（承接 M3-A3 的主题变量地基）
4. 许可合规：MIT 来源逐条署名登记，`git ls-files` 无 GPL/AGPL/无许可内容
5. 既有门禁不破：单测 / build / artifact-gate / A–F 8/8 / v2 e2e 全绿

### F.2 任务拆解

| # | 任务 | 交付物 | 验收 |
|---|---|---|---|
| **F1** | **FUXA 图元提取脚本**：从 `proc-shapes.js` 的 `{name, content:[{type:'path',attr:{d}}]}` 生成 hmi-core 侧 symbol pack（`id` 前缀 `hp-<name>`、`title` 中文名映射表、`type:'svg'`、`symbol_str` 由 path 数组合成 SVG） | `scripts/import-fuxa-shapes.mjs` + 生成产物 `src/symbol-packs/proc-equipment.ts` | 脚本可复跑（幂等）；生成 112 个条目 |
| **F2** | **配色与主题化**：path 无色定义 → 统一施加 `stroke=var(--mt-hp-line,#8A939D)` / `fill=none`；可填充图元用 `var(--mt-hp-static)`；不引入任何硬编码色值 | 生成器内的配色映射规则 | 抽样 10 个图元在深浅两种 `--mt-hp-*` 覆盖下目测正确 |
| **F3** | **Consigne P&ID 符号补充**：30 个 `stroke="currentColor"` 符号（含 FUXA 缺的仪表符号）转写为 symbol pack，`currentColor` → `var(--mt-hp-ink)` 保主题联动 | 生成产物 `src/symbol-packs/pid-instrument.ts` | 30 个条目；仪表符号补齐 |
| **F4** | **注册与分组**：新图元按工艺类别注册（泵/压缩机/离心机/破碎机/干燥器/换热器/罐/过滤器/管件/搅拌器/仪表），走 `leftAsideStore.registerConfig`；分组顺序与 hmi-studio `groups.ts` 约定一致 | `src/symbol-packs/index.ts`（分组导出） | hmi-studio-v2 左面板出现新组且可拖入 |
| **F5** | **许可登记与门禁**：`CHANGES.md` 新增「第三方图元资产」节（MIT/frangoteam、MIT/Consigne，含源仓库 URL 与提取范围）；`symbol-lint` 校验（props 非空/无空串/type 合法）；快照基线更新 | CHANGES 条目 + lint 通过记录 | `git ls-files` 无违规许可文件；lint 0 错误 |

### F.3 许可与边界（硬约束）

| 来源 | 许可 | 处置 |
|---|---|---|
| FUXA `proc-*.js` 图元（112） | **MIT**（frangoteam） | ✅ 可移植，CHANGES 署名 |
| Consigne pid-symbols（30） | **MIT** | ✅ 可移植，CHANGES 署名 |
| webtopo-vue3-community | **无 LICENSE** | 🚫 一律不碰（保留所有权利） |
| OpenWebHMI / OSHMI | AGPL-3.0 / GPL-3.0 | 🚫 传染性，不复制任何内容 |
| Ignition 内置符号 / Symbol Factory | 专有 | 🚫 不可提取 |
| FUXA 编辑器（Angular）/ 20+ 协议驱动 | MIT 但无必要 | 🚫 不引入（runtime 属 rs-iot 领域） |

**不做**：不改 hmi-core 图元注册机制的对外契约（`registerConfig` 签名不变，新增只是数据）；
不引入新运行时依赖；不复刻 FUXA 的 SVG-Edit 编辑交互。

### F.4 风险

| 风险 | 对策 |
|---|---|
| 112 个图元视觉质量参差（Inkscape 绘制，年代跨度大） | F1 先抽 10 个验证渲染，再批量；不合格的剔除并在清单标注 |
| `symbol_str` 体积（112 × path 数据）增大库产物 | 实测增量后决定是否按组懒加载（`import()`）；单文件超 300KB 则拆包 |
| 与现有 `ah-*` 图元命名/语义冲突 | 新前缀 `hp-`（process）/ `pi-`（instrument），与 `ah-` 隔离 |
| 图元默认尺寸不一（24×24 / 40×40 / 48×48） | F1 统一归一化到 100×100 注册框（保持比例居中），由用户拖入后缩放 |

### F.5 完成后状态

- hmi-core 图元资产：**22（自研）+ 112（FUXA）+ 30（Consigne）= 164 个**
- 版本：v0.5.0（图元包不改内核 API，语义版本 minor）
- roadmap 本段迁入「✅ 已完成 M5」并记录度量

---

## 📋 近期计划（待需求触发 / 待排期）

| # | 项 | 触发条件 | 量级 | 备注 |
|---|---|---|---|---|
| P1 | **D2-L1 svg 图元资产变量化** | 深色 SCADA 主题 / 客户色板定制需求确认 | ~半天 | 22 个 svg 图元色值 → `var(--mt-hp-*)`；默认值=现值故像素级零变化；需机械更新 hmi-studio 6 个生成器快照基线一次。**批次 F 的新图元从一开始就按变量配色，故 F 完成后本项只剩存量 22 个** |
| P2 | **动画/timer/model 的编辑器 UI 支撑** | 需要在编辑器里可视化配置动画/定时动作时 | 中 | 引擎与 JSON 契约已就绪（v0.4.0），缺右侧属性面板的编辑入口；当前只能改画面 JSON |
| P3 | **hmi-studio 正式切换依赖** | 决策放弃闭源 maotu 时 | 中 | 判据（charter 已定）：hmi-studio e2e 全套不改选择器跑绿 + 事件流/model 若有隐藏使用先补齐 |
| P4 | **dialog 模态弹窗**（宿主侧） | 出现真实弹窗交互需求 | 小 | 当前 v2 把 dialog 简化为开新标签；模态 iframe 弹窗待 UI 立项 |
| P5 | **hmilibrary.com 符号评估**（CC BY 4.0） | 批次 F 验收后、需要 ISA-101 扁平补充时 | 小 | 下载配额待人工确认（免费 5/月）；许可允许商用+署名 |

---

## 🏝️ 搁浅 / 按需立项

| 项 | 搁浅原因 | 重启条件 |
|---|---|---|
| **批次 C 连线系统**（锚点模型 + curve 保形 + orthogonal 重路由，三期） | 实测 28 个真实画面 sys-line 使用量 = **0**——流向由 `ah-pipe`（ISA-5.1 箭头）表达，无存量依赖也无需求方 | 任一画面/生成器需要动态连线（图元移动跟随、正交布线）时；三期技术方案已备好（`meta2d-adoption-plan.md` + meta2d 深盘报告） |
| **D2-L2 vue 图元变量化 / D2-L3 echarts 运行时读变量** | 同 P1 触发条件，且 L3（echarts 不吃 CSS 变量，需运行时读取+重刷）无需求支撑属过度投入 | P1 完成后按需推进 |
| **2D/3D 共用数据面下沉**（`shared-data-plane.md` §4 的 targetRef 抽象） | 设计已完成并文档化；代码下沉属 hmi-studio 侧改造 | 3D 侧接入绑定数据面时 |

---

## 🚫 永久关闭（实测零需求，不再复查）

| 项 | 关闭依据 |
|---|---|
| 事件流 x6 编排 UI（30 模块） | 生成器 `eventFlow` 16 处全部空数组；运行时能力已由门控+动作表+timer 轻量全覆盖 |
| 设备绑定面板 UI | hmi-studio `BindPanel.vue` 官方插槽方案已替代（A8 关闭） |
| 老数据兼容函数（`createGroupInfoOld`/`cancelGroupOld`） | 0.3.1 基线无此包袱（0.6.x 为更老数据的补丁） |
| drawio SVG 导入链路 | hmi-studio 全仓零 drawio 使用（A7 关闭） |
| 库内通信（MQTT/SQL 等） | 分层哲学：内核不做 IO，宿主实现数据桥 |
| Canvas/Worker 渲染层 | 范式不同；单屏最大 483 图元远低于 DOM/SVG 性能红线 |

---

## 度量基线（v0.4.0）

```
单测 100（10 文件）      v2 消费者 823 单测 + 23 e2e
A–F 双跑 8/8             产物门禁 artifact-gate 全过
typecheck 0              导出面 4 值 + ~55 类型 + 自有能力函数
```
