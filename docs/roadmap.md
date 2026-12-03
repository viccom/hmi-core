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

### M5 · 批次 F 工业图元扩容（v0.5.0，2026-11-30）

来源（研究立项 → MIT 资产锁定，见下方「来源研究」）：
- **FUXA 112 工艺设备图元**（泵13/压缩机13/离心机4/破碎机7/干燥器5/换热器11/罐9/搅拌器4/管件13/管段7/杂项…）——
  纯 path 几何无描边色，天然适配 HP-HMI 灰阶与 `--mt-hp-*` 变量
- **Consigne 30 P&ID 符号**（阀8/仪表FT/LT/PT/TT/罐3/泵2/塔/换热/过滤…），剥 C2PA metadata

工程化：`fuxa-lib.mjs`（bbox 保守超集——arc flags 污染配对实证修正）+ `svg-rewrite.mjs`
（currentColor/hex → `var(--mt-hp-line)`，对策 svgToSymbol 剥 currentColor）+ 幂等生成脚本 ×2；
产物 `src/symbol-packs/`（id 前缀 `hp-`/`pi-` 与 `ah-` 隔离），thumbnail 自包含 data URI；v2 左面板注册两组。
（v0.9.0 起该目录迁移为 `src/packs/industry/`，并经子入口 `@iotgit/hmi-core/packs/industry` 提供，不再从默认出口导出——五问约束 A1。）

**v0.5.1 修正**（LAN 自测截图发现：字符串级守恒全绿但真实渲染有缺陷——守恒未覆盖注册管线
`registerConfig → svgToSymbol`）：P&ID 实心黑块（根 `<svg>` 展示属性被丢 → 下沉到内层 `<g>`）、
板式换热器为空（全局正则误剥内层 rect 尺寸）、深底不可见（描边 ink→line、仪表底色 band→static）、
bbox 强制方形（改按 SVG path 语法求真实 bbox）、笔宽随原生栅格缩放。
新增闸门 `tests/symbol-pipeline.test.ts`：用真实 `svgToSymbol` 跑 142 图元（变异验证：缺陷产物 → 红）。

**v0.6.0 图元可改色**（更正一项过度声明）：画布 svg 图元经 `<img>` data URI 渲染，
**宿主页 CSS 变量到不了图内部**——此前写的「可被 `--mt-hp-*` 覆盖 / 宿主换肤」在画布上不成立
（A3 实证的是内联 `<use>`），对应 e2e 只断言变量值未断言渲染，是空测试（已替换为像素断言）。
真实通道：`--` 前缀 prop → `<use style>` → 继承进 symbol；每个图元带「线色/填充色」prop，可改色、可绑定。

**宿主侧缺陷（v2 `2e82c57`）**：图元包最初只注册进 `leftAsideStore`，不在 v2 `plugin-fallback` 的
`knownTags()` 里 → 编辑页/运行页**一重新加载就被降级成「插件缺席」占位**；旧 e2e「落库保真」只数 id
（占位保留原 id）属假阳性。修法：`v2/src/symbols/pack-symbols.ts` 作单一事实源，注册与降级判定共用。
教训（对任何宿主通用）：**新增图元来源必须同时进"左面板注册"与"已知 tag 判定"两处**。

许可：双来源 MIT，`CHANGES.md`「第三方图元资产」逐条登记。
验收：160 单测 / v2 e2e 含真实渲染像素断言 / A–F 8/8 / 深色与浅灰工业底双底目视通过。

---

### M6 · R-P2 动画 / timer / model 的编辑器 UI 支撑（v0.13.0，2026-12-03）

引擎与 JSON 契约在 v0.4.0 已就绪（B2 帧动画 / E1 timer 动作 / E2 model 子画面），本批补上
**右侧属性面板的编辑入口**（此前只能改画面 JSON）：

- **帧动画**：`item.animations` 编辑器——动画列表（名称/循环次数/衔接动画）+ 帧列表
  （时长/缓动/6 个可动画属性开关与目标值）。运行页仍由 `AnimationRunner` 消费（首段自动播放，cycle→next 链式）。
- **动作表 / timer**：每个图元事件的 `event.actions` 编辑器——8 种声明式动作（link/navigate/setProps/
  emit/dialog/js/timer/clearTimer），timer 支持周期/单次与**到点子序列**；子序列禁止嵌套 timer（引擎本来会忽略）。
- **子画面（model）**：左面板内置「子画面」拖入项 + 右侧面板导入/粘贴子画面 JSON（整份画面或 items 数组）、
  画布尺寸、子图元数；渲染仍由 `model-render` 消费。
- 编辑态与落库分离：面板用**宽松归一**（半成品不清洗），`sanitizeAnimations`/`sanitizeActions` 保留为严格校验纯函数。
- 拖拽项新增稳定 `data-item-id`（宿主 e2e 定位用，无行为变化）。
- 验收：hmi-core 448 单测（+24：三个纯函数层与面板挂载冒烟）；v2 e2e 60 项（+2：帧动画落库、model 面板落库）。

**仍未覆盖（在册）**：页面级 `eventList` 的动作表 UI（当前只能在图元事件下配动作；页级事件仍走 JSON）。

## 🚧 进行中

**当前无。**

---

## 📋 近期计划（待需求触发 / 待排期）

| # | 项 | 触发条件 | 量级 | 备注 |
|---|---|---|---|---|
| P1 | **D2-L1 svg 图元资产变量化** | 深色 SCADA 主题 / 客户色板定制需求确认 | ~半天 | **方案需改**（v0.6.0 更正）：画布 svg 图元经 `<img>` data URI 渲染，把色值换成 `var(--mt-hp-*)` 在画布上**无任何可见效果**。正确做法 = 批次 F 的机制——给存量 22 个图元加颜色 prop + symbol 内 `var()` 引用（`--` 前缀 prop → `<use style>`）；需机械更新 hmi-studio 生成器快照基线一次 |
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

## 度量基线（v0.7.0，2026-12-01 深度审查修复后）

```
单测 275（25 文件）      图元资产 22 自研 + 142 第三方（MIT）
v2 消费者 823 单测 + 28 e2e
A–F 双跑 8/8             UMD 冒烟 3/3（真实浏览器 <script> 加载）
产物门禁 npm run gate    构建→新鲜度→形态→第二份运行时→体积→版本纪律
typecheck 0              全量 + 全仓 strict（vendor 除外）两步；build / gate 同样跑两遍
导出面                    33 个运行时导出（全量快照断言）+ 52 类型
```

**2026-12-01 第二次深度审查（docs/review-2026-12-01-b.md，对象 v0.8.1）**：3 高危 / 12 中危 / 27 低危；v0.8.2 已修复 3 高危 + 11 中危 + 6 低危（余项见该报告「修复复核」）。
高危为「导入归一化的 props 键 __proto__ 仍可污染 Object.prototype」「拖拽结束不入历史（不可撤销）」
「对齐/分布清空未选中图元上的连线锚点」——均经主审亲自复现。修复批次见该报告 §6。此前的
**2026-12-01 深度审查（docs/review-2026-12-01.md）修复完成**：5 高危 / 12 中危 / 低危项
逐条修复并复核，含 3 条审查条目被实测证伪（M11 的"EP 样式加载两遍"只在 UMD 路径成立、
低危项的 `watch(event_list.value)` 不会失效、H5 的"功能故障"不存在）。详见该报告
「修复复核」章。修复过程另发现审查未列出的两个真实缺陷：**UMD 产物此前根本加载不了**
（`process is not defined`）与 **fixture 测试从未真正运行**（jsdom 下 `import.meta.url`
是 http URL，4 个断言一直静默跳过）。


---

## 附：批次 F 来源研究摘要（2026-11-30）

引擎 8 + 图元库 6 逐一核实许可证/活跃度：引擎层无可替代（FUXA=Angular 平台、
WebTopo=maotu 前身无增量、OpenWebHMI/OSHMI=GPL 系排除、webtopo-vue3=无 LICENSE 排除）；
ProtoForge（339★ MIT）是协议仿真器，属 `simulator/` 对标。图元层锁定双 MIT 来源（上文 M5）。
标准参照：symdef（PyPI, MIT, ISA-5.1/IEC 60617 校验参照）、compasso（npm, MIT, P&ID 布局生成器）。
Ignition 专有符号 / Wikimedia CC-BY-SA：不可用。
