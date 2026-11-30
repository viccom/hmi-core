# meta2d.js 移植采纳计划（批次 A/B，批次 C 立项待批）

> 研究对象：`le5le-com/meta2d.js` v2.0.0（MIT），clone 于 `/tmp/meta2d-study-3QuQLJ/meta2d.js`。
> 深盘证据：引擎架构 + 数据面两份源码级盘点（2026-11-30），结论已由两轮会话交叉核实。
> 本文回答三个问题：**移植什么、代价与风险、怎么分批验证**。

## 1. 背景与定位

hmi-core 是 Vue3 + DOM/SVG 组态内核（maotu 0.6.x 兼容 API）；meta2d.js 是 Canvas 自绘引擎
（4 canvas + 4 Worker）。**渲染范式不同，换引擎不是选项**——当前业务单屏最大 483 图元
（`hmi-studio/__snapshots__` 实测），DOM/SVG 性能过剩。采纳的是**机制与算法**，
不是渲染层，也不是图形库（meta2d 开源仓无工业 SCADA 图元库，其基础形状/图表/表单
不优于 hmi-studio 现有 56 图元集）。

## 2. 来源与合规

- meta2d.js 为 **MIT** 许可（其 `LICENSE`），可合法移植代码/机制；hmi-core 为 LGPL-3.0
  （0.3.1 派生），MIT 材料并入 LGPL 工程合规。
- 义务：**逐项在 `CHANGES.md` 登记来源**（`le5le-com/meta2d.js, MIT`，机制条目注明
  「设计参考」或「实现移植」）。与 0.3.1 上游登记并存，互不混淆。
- 借鉴方式：**抄模型与算法，不逐行抄代码**——meta2d 基于 Canvas Pen 扁平模型
  （strict 全关、0 测试），hmi-core 是 Vue 响应式 + done_json，直接照搬反而引入不适配。

## 3. 代价与风险评估

| # | 项 | 代价（行/复杂度） | 风险 | 等级与对策 |
|---|---|---|---|---|
| A1 | undo 改良：item 级 delta 快照 | ~250 行，接口不变 | 调用点零改动；diff 用 stringify（483 图元 ≈1ms，编辑频率低可接受）；影子快照不放 reactive | **低**。现有 20 条全量快照 → 1 份影子 + delta 栈，深度上限解除 |
| A2 | trigger 状态表 | ~150 行 | **行为兼容**：meta2d 的「互斥首中即停」若直接改 `applyPoint` 会破坏现有绑定语义 → 做成**绑定级 `exclusive` 可选标志**，默认 false 保持现行为；操作符只补 `in`/`notIn` | **低** |
| A3 | 主题变量图元 | 库内 ~0–50 行 | CSS 自定义属性可穿透 `<use>` shadow tree（原生行为）→ 价值落在 hmi-studio 图元资产用 `var(--mt-*)` 绘制，属资产改造指引 | **低**。先验证再定库内范围 |
| B1 | 声明式动作表 | ~300 行 | 新增 `IDoneJsonEventList.actions?: IPenAction[]` 可选字段（旧画面 JSON 无此字段照常工作）；JS 逃逸口沿用 customCode 的既定语义与异常隔离 | **中**。动作执行涉及宿主交互（Link/Navigator），定义「库派发事件、宿主执行跳转」边界 |
| B2 | 帧动画 | ~450 行 | rAF 生命周期（组件卸载清理）；动画属性与绑定直写的**属性冲突**→ 约束动画只插值 `binfo`（left/top/width/height/angle）+ opacity，不碰 props（props 归绑定）；每帧写响应式触发 patch，仅对播放中的图元发生 | **中** |
| C1/C2 | 连线系统重构 | 1000+ 行，三期 | **最高**：碰 0.3.1 遗产核心渲染（line-render 540 行 + 拖拽交互 + useUpdateSysLine 跟随），现有画面有连线使用，改坏即破坏长期资产渲染 | **高**。**单独立项**，期 1（锚点模型+跟随）→ 期 2（curve 保形）→ 期 3（orthogonal 重路由），每期 A–F 双跑 + 画面回归 |
| D1 | 嵌套图纸 model | ~300 行 | 递归渲染深度失控风险 → 深度上限 1（子画面不再嵌套子画面）；`model_json` 字段类型已存在 | **中低** |

### 全局风险（跨批次）

1. **验收基线**：任何批次出口 = hmi-core 门禁（typecheck/test/build/artifact-gate）
   + A–F 双跑 8/8 + v2 全量门禁（typecheck / 823 单测 / build / e2e 20）。
2. **序列化兼容**：新字段全部可选；旧画面 JSON 照常工作；保存-加载往返不丢（单测锁定）。
3. **测试缺口**：meta2d 自身 0 测试——移植即重写，**先写失败测试再实现**（TDD），
   每项自带行为锁定单测。
4. **发版纪律**：tag 与 package.json version 必须一致（npm 12 git 依赖边校验，
   见 `AGENTS.md` §4.1）。

## 4. 批次划分

### 批次 A（低风险，快速见效）—— 本次执行

| 项 | 内容 | 出口验证 |
|---|---|---|
| A1 | `cache.ts` 快照栈 → item 级 delta 栈（接口 `addHistory` 不变，`historyIndex` 语义保留，深度上限 200 防极端） | 新单测：加/删/改/组合/undo 链/redo 截断/顺序恢复；既有测试不破 |
| A2 | `IDoneJsonBindList.exclusive?`（互斥首中即停）+ `CompareOperator` 补 `in`/`notIn` | 新单测：exclusive 语义 / 非 exclusive 回归 / 新操作符 |
| A3 | 验证 CSS 变量穿透 `<use>`；可行则 `css-vars.css` 补 HP 主题变量族 + 图元资产指引写入本文件 §6 | 验证记录（jsdom 或真实浏览器截图） |

### 批次 B（中风险）—— A 出口后执行

| 项 | 内容 | 出口验证 |
|---|---|---|
| B1 | `actions?: IPenAction[]`（{type,target,payload,timeout}），先做 6 种：`link`/`navigate`/`setProps`/`emit`/`dialog`/`js`；库派发结构化事件（`onAction`），Link/Navigator 由宿主决定是否消费 | 动作 dispatcher 单测（含 timeout）；v2 e2e：emit → onEventCallBack 通道 |
| B2 | `animations?: IAnimation[]`（{name,frames[{properties,transitional,duration}],cycle,next}）+ preview rAF 插值执行器 + easing 库（linear/easeIn/easeOut/easeInOut）+ play 状态（autoPlay） | 帧插值单测（属性差分/过渡标记/cycle）；v2 e2e：加载即动画位移断言 |

### 批次 C（连线系统）—— **降级为按需立项**（2026-11-30 复核）

**立项前提已被实测推翻**：28 个真实画面（rs-iot 全量）sys-line 使用量 = **0**——
现有画面用 `ah-pipe` 工艺管线图元（ISA-5.1 粗实线 + 流向箭头）表达流向，已整体绕过连线体系。
风险等级从「高」（改坏现有画面）降为「中低」（无存量依赖），但**价值同样下降**
（无真实需求方）。触发条件：任一画面/生成器需要动态连线（图元移动跟随、正交布线）时
再按三期方案立项（锚点模型 → curve 保形 → orthogonal 重路由，技术方案已在
批次 C 原文与 meta2d 深盘报告中备好）。

### 批次 E（轻量补齐，建议下一批）—— 待批准

| 项 | 内容 | 估量 | 依据 |
|---|---|---|---|
| E1 | **timer 动作**：动作表新增 `timer`/`clearTimer`（interval/timeout 触发动作序列复跑，sign 互斥、组件卸载清理） | ~150 行 | 覆盖事件流 timer/clear-timer 节点场景（l6 §4 契约已逆向）；maotu D-8（全局单槽互踩）/D-10（参数错位）修正版 |
| E2 | **嵌套图纸**（原 D1）：`model` 类型渲染，`model_json` 子画面递归渲染，**深度上限 1**；`normalizeDocument` 补 model 展开 | ~300 行 | 四层兼容第 2 层缺口（A6）；类型契约已含 `model_json`；10 台设备面板的子画面复用价值 |

批次 E 出口：A–F 8/8 + 单测新增 + v2 全量门禁 + CHANGES 登记。

### 批次 D 余项

D2 图元资产 CSS 变量化改造（hmi-studio 侧，`--mt-hp-*` 已就绪）——属资产层改造，另行排期。

## 5. 不做清单（明确边界；2026-11-30 复核后正式关闭三项）

**永久关闭（实测无需求，不再复查）**：
- 设备绑定面板 UI——hmi-studio `BindPanel.vue` 官方插槽方案已替代（A8 关闭）；
- 老数据兼容函数（`createGroupInfoOld`/`cancelGroupOld`）——0.3.1 基线本就无此包袱，
  这是 0.6.x 为更老数据打的补丁（关闭）；
- drawio SVG 导入链路（`cleanDrawioSVG`）——hmi-studio 全仓零 drawio 使用（A7 关闭）。

**维持不做**：

- 不换渲染引擎；不移植 4-Worker/OffscreenCanvas/网格拾取（Canvas 专属）。
- 不移植库内通信（MQTT/SQL 等）——hmi-core 定位是内核不做 IO，宿主实现数据桥。
- 不移植 form 包（canvas 位图控件对 DOM/SVG 无意义）。
- 不移植 uml/fta/chart 图元（业务不需要 / hmi-studio bi-* 21 种更全）。
- 不做告警引擎（meta2d 也没有；hmi-studio 现有 alarm 通路更强）。
- 「合并丢中间值保最新」的 setValue 背压思想留给宿主 SSE 桥参考，库内不做队列。

## 6. A3 验证记录（2026-11-30 已填写）

- [x] **CSS 自定义属性穿透 `<use>` shadow tree：成立**（Chromium 实测，像素级判定）。
  方法：symbol 内 `rect style="fill:var(--fg,#888)"`，外层 div 定义 `--fg`，对 `#probe`
  截图取中心像素 = `rgb(255,136,0)`（外层变量值）而非 fallback `#888888`。
  过程注记：`getComputedStyle(symbol 原始元素)` 与 `use.shadowRoot`（浏览器内部 closed）
  两条路均不可行，最终以 PNG 像素解码为准（脚本存 `/tmp/svg-var-test/`，临时目录）。
- [x] `css-vars.css` 现状：仅 `#mt-edit.dark` 的 element-plus 变量覆盖，无图形主题变量族。
- [x] 库内落地：`:root, #mt-edit` 定义 `--mt-hp-*` 16 变量（默认值 = hmi-studio
  `hp-hmi.ts` HP 色板）；运行页无 `#mt-edit` 锚点，故同时挂 `:root`，宿主可在任意祖先覆盖换肤。
- [ ] HP-HMI 图元资产变量化改造（固定色值 → `var(--mt-hp-*)`）——**hmi-studio 侧批次 D2**，
  不在本仓范围。

## 7. 回滚策略

每批独立 commit（含 dist 同批）；发版 tag 前消费者（v2）门禁不绿则不发版，
回滚 = 消费者依赖指回上一 tag（`github:viccom/hmi-core#v0.2.0`），hmi-core 侧
`git revert` 对应 commit 即可——新字段均为可选，旧画面不受影响。
