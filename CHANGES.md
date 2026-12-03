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
| C-10 | `src/export.ts`、`src/components/test/**`、`reference/` | **删除/改造**：上游脚手架（`export.ts` 早被 `src/index.ts` 取代；`components/test` 四个演示组件只被上游 demo 引用，零业务引用）随审查 M9 清理，`reference/` 改为 import `@/index` | 死依赖与死代码 |

## 未做的事（明确边界）

- **未实现**事件流插件（30 模块）与 x6 图编辑——P1，见 `README.md` 分期。
- **未实现**设备绑定面板、model/reg-combin 的 UI。
- **未引入**任何 0.6.x bundle 反编译产物。

## 升级/同步

若上游 0.3.x 有新提交：比对 `src/components/**` 差异 → 更新本文件的锁定 commit →
重放 C-1~C-9 → 跑 `pnpm typecheck && pnpm test` + A–F 探针（见 `README.md` 验证章）。
不通过则停在旧 commit 并登记。


## 修复批次 R1（2026-11-30 下午，响应 docs/review-2026-11-30.md）

| # | 文件 | 改动 | 对应审查项 |
|---|---|---|---|
| R-1 | `src/compat/document.ts` | clone 改 JSON 序列化；删除 `isRuntimeDoc` 启发式；未注册 tag 改浅展开 | B1 / M1 |
| R-2 | `package.json` | types 指向 `dist/index.d.ts`；exports 补 `"./*"`；types 条件前置 | B8 |
| R-3 | `vite.config.ts` | 补 UnoCSS + vite-plugin-svg-icons + vite-plugin-dts（fast-glob）；CSS 产物命名 `style.css` | B6/B7 |
| R-4 | `src/index.ts` | 补 `virtual:uno.css` / `virtual:svg-icons-register`；`IExportJson`/`IExportDoneJson` 以本名导出；补 `MouseTouchEvent` 重导出 | B2/B7 |
| R-5 | `src/compat/compat-types.ts` | `IDoneJsonPort` 对齐真实形状（type/position 三锚位/offset）；`IDoneJsonBindMappingCfg` 对齐 {id,exp,source,target}；IDoneJson 等扩展形状上移 store/types（单一事实源） | B3/M13 |
| R-6 | `src/components/mt-edit/store/types.ts` | IDoneJson 补 0.6.x 字段（ports/binds/separate/is_ghost/镜像/_original_binfo）；IDoneJsonEventList 扩 10 种事件类型 + event_flow_ids/形参；ILeftAsideConfigItemPublic 补 0.6.x 字段；union 加 model/reg-combin；补 ITriggerRule/ISetItemAttrOptions/IBatchSetDataByIndex | B4/B5/M11/M12 |
| R-7 | `src/components/mt-edit/components/types.ts` | IExportJson 补 eventList/previewSign/eventFlow；IExportDoneJson 从扩展 IDoneJson 派生 | B5/H1 |
| R-8 | `src/components/mt-edit/index.vue` | setImportJson 走 normalizeDocument（回填 eventList/eventFlow，D-1 不再抛）；onSaveClick 走 serializeDocument；props 补 useThemeToggle/useFullScreen/deviceInfo/groupEditMode；emits 补 onItemResizeDone/canvasChange | H1/H2/M7/M8 |
| R-9 | `src/components/mt-edit/store/global.ts` + types | globalStore 补 eventList/eventFlow | H2 |
| R-10 | `src/components/mt-edit/components/layout/header-panel/index.vue` | 主题/全屏按钮按 useThemeToggle/useFullScreen 条件渲染 | H3 |
| R-11 | `src/components/mt-preview/index.vue` | `$previewCompareVal` 升级 9 操作符（走 data-plane compare） | H4 |
| R-12 | `src/data-plane/bindings.ts` | 无 operator 的 trigger 放行（对齐 maotu；H7） | H7 |
| R-13 | `src/components/mt-edit/components/layout/footer-panel/index.vue` | 补 el-footer 结构与 npm 外链锚点 | H8 |
| R-14 | `tests/exports.test.ts` | 补 40 类型编译期断言 + reg-combin 语义断言 | 门禁 |
| R-15 | `scripts/artifact-gate.sh` | 新增构建产物门禁（sprite>30/原子类/d.ts/footer 锚点） | 门禁 |

**验证**：typecheck 0 错误；16 单测全绿；消费者侧 tsc（复刻 hmi-studio 消费形态）0 错误；产物门禁全过；A–F 探针 8/8；B1 修复后"已注册 tag + 保存态"路径实测与 maotu 语义一致（含布尔修正）。

**仍未做（P1 续）**：H5 页级 eventList 消费、H6 group 子图元事件绑定、H5(映射) bind_mapping 执行、事件流执行器、设备绑定面板、model/reg-combin 拖入展开。

## meta2d 采纳批次 A（2026-11-30，来源 docs/meta2d-adoption-plan.md）

**外部来源**：le5le-com/meta2d.js v2.0.0（**MIT License**, Copyright (c) le5le.com）。
本批次为**机制与设计参考**（数据模型与渲染范式不同，未逐行复制代码）；A3 主题变量机制
经 Chromium 像素级实证。依 MIT 许可在此声明来源与版权。

| # | 文件 | 改动 | 来源条目 |
|---|---|---|---|
| M-1 | `store/types.ts` + `store/cache.ts` | 历史栈：20 条全量快照 → 1 份影子 + item 级 delta 栈（深度 200）；ICache 新增 `undo()/redo()/reset()/getCurrentState()`；`addHistory` 接口不变 | meta2d Action 栈（`meta2d.ts:2594-2663`）设计参考 |
| M-2 | `mt-edit/index.vue` | setImportJson 从「直改 history[0]」改为 `reset()`（旧行为在有历史时留不一致快照链，隐性缺陷修正）；redo-enabled 条件改 `index < history.length` | delta 语义配套 |
| M-3 | `mt-edit/.../main-panel/index.vue` | onUndo/onRedo 改走 `cacheStore.undo()/redo()` | delta 语义配套 |
| M-4 | `compat-types.ts` + `data-plane/bindings.ts` | `IDoneJsonBindList.exclusive?`（状态表语义：triggers 按序互斥首中即停，缺省保持 maotu 独立求值）；`CompareOperator` 补 `in`/`notIn` | meta2d Trigger{events[]}（`meta2d.ts:3431-3453`）设计参考 |
| M-5 | `assets/css-vars.css` | `--mt-hp-*` 16 变量族（默认=HP 色板）；机制实证：CSS 变量穿透 `<use>` shadow tree，图元 symbol 内 `var(--mt-hp-*)` 即随宿主主题联动 | meta2d vector 图元 `$fg/$bg/$lw` 主题变量思路（`docs/vector.md`） |

**验证**：typecheck 0 / test 65 passed（新增 history 10 + bindings 8）/ build + 产物门禁全过。
**行为变化**：导入画面（setImportJson）后历史栈重置（不可 undo 回导入前）——旧实现为不一致快照链，属缺陷修正。

## meta2d 采纳批次 B1（2026-11-30，声明式动作表）

| # | 文件 | 改动 | 来源条目 |
|---|---|---|---|
| M-6 | `data-plane/actions.ts`（新增） | `IPenAction{type,target,payload,timeout}` 6 种动作（link/navigate/setProps/emit/dialog/js）；setProps/js 库内执行，link/navigate/dialog/emit 经 `onAction` 结构化上抛宿主；`timeout` 毫秒延迟原语 | meta2d PenAction（models/pen/types.ts:173-179，docs/event.md:80-94）设计参考 |
| M-7 | `store/types.ts` | `IDoneJsonEventList.actions?` 可选字段（与 action 字段并列执行） | 同上 |
| M-8 | `utils/index.ts` | `eventToVOn` 对 actions 非空事件追加 `$mtRunActions` 调用；修正 change_attr 为空时提前 return 跳过后续处理的隐患 | 配套 |
| M-9 | `mt-preview/index.vue` | `window.$mtRunActions` 执行入口；新 emits `onAction`；页级事件（mounted/setItemAttrByID）命中后同样执行 actions | 配套 |
| M-10 | `src/index.ts` | 导出 `runPenActions` / `IPenAction` 等动作表类型 | 章程 C3 |

**边界**：内核不做 IO 与导航——window.open/路由跳转/弹窗由宿主消费 onAction 实现。
**验证**：typecheck 0 / test 75 passed（新增 actions 9 项 + exports 登记）/ build + 产物门禁全过。

## meta2d 采纳批次 B2（2026-11-30，帧动画）

| # | 文件 | 改动 | 来源条目 |
|---|---|---|---|
| M-11 | `data-plane/animation.ts`（新增） | `IAnimation{name,cycle,next,frames[]}` / `IAnimationFrame{properties,transitional,duration,timing_function}` 数据结构；`easing`（linear/easeIn/easeOut/easeInOut，meta2d 声明未实现此处补齐）；`findFrame` 帧推进状态机；`interpolateState` 属性差分插值；`AnimationRunner` rAF 执行器（cycle 计次 / next 链式 / 播完恢复 initial / stop 防泄漏） | meta2d Animation/Frame（models/pen/pen.ts:234-255）设计参考 |
| M-12 | `store/types.ts` | `IDoneJson.animations?` 可选字段 | 配套 |
| M-13 | `mt-preview/index.vue` | 动画生命周期：装载（onMounted/setImportJson）时按图元建 runner 并 autoPlay 首动画；onUnmounted 统一 stop；apply 写回响应式 binfo | 配套 |

**约束**：只插值 binfo（left/top/width/height/angle），不碰 props——props 归绑定数据面，避免动画与数据直写互相覆盖（计划文档批次 B2 风险条目）。
**验证**：typecheck 0 / test 88 passed（新增 animation 12 项 + exports 登记）/ build + 产物门禁全过。

## meta2d 采纳批次 E（2026-11-30，timer 动作 + model 嵌套图纸）

| # | 文件 | 改动 | 来源条目 |
|---|---|---|---|
| E-1 | `data-plane/actions.ts` | `timer`/`clearTimer` 动作（`ITimerPayload{interval,mode,actions}`；interval 循环 / timeout 单次自动注销；`ActionTimerRegistry` 按 sign 互斥，宿主持有、卸载 dispose） | maotu 事件流 timer/clear-timer 节点（l6 §4）修正版：D-8 全局单槽互踩→按 sign 注册表；D-10 递归参数错位→直接复跑动作序列不复用递归流程；子序列内 timer 忽略防成环 |
| E-2 | `mt-preview/index.vue` | `actionTimers` 注册表接线（图元/页级动作通道）；onUnmounted dispose | 配套 |
| E-3 | `compat/document.ts` | `model_json` 子画面归一化（宽容解析 `{canvasCfg?,json}` / 裸数组两形态；深度上限 1：内层 model 数据保留不展开）；顶层/子画面共用 `normalizeItems` | 四层兼容第 2 层缺口（A6）关闭 |
| E-4 | `components/model-render/index.vue`（新增）+ `render-item/index.vue` | model 渲染分支：子画面 RenderCore 缩放映射到图元 binfo 区域（X/Y 各自拉伸），overflow 裁剪 | meta2d vector bbox→penRect 映射思路 |
| E-5 | `src/index.ts` | 导出 `ActionTimerRegistry` / `ITimerPayload` | 章程 C3 |

**验证**：typecheck 0 / test 100 passed（新增 timer 7 + model 5 + exports 登记）/ build + 产物门禁全过（见下）。
**事件流最终形态**：触发器门控 + 动作表（8 种）+ timeout + timer/clearTimer 全部就位——
maotu 事件流的运行时能力以声明式 JSON 全覆盖；x6 编排 UI 永久不做（实测零需求）。

## 第三方图元资产（批次 F，2026-11-30）

| 来源包 | 许可 | 版权 | 提取范围 | 落点 |
|---|---|---|---|---|
| frangoteam/FUXA `client/src/assets/lib/svgeditor/shapes/proc-shapes.js` | MIT | Copyright (c) 2019-2025 frangoteam | 112 个工艺设备图元的 **path 几何定义**（不含任何编辑器代码；https://github.com/frangoteam/FUXA ） | `src/symbol-packs/proc-equipment.ts`（id 前缀 `hp-`） |
| Consigne-Studio/pid-symbols 30 个 SVG | MIT | Copyright (c) 2026 Antoine Despres | 全部 30 个 P&ID 符号（含仪表 FT/LT/PT/TT；https://github.com/Consigne-Studio/pid-symbols ） | `src/symbol-packs/pid-instrument.ts`（id 前缀 `pi-`） |

转写规则（批次 F2/F3，均为有意适配，非逐字复制）：
- FUXA：纯 path 几何 → 完整 SVG symbol；描边 `var(--mt-hp-line,#8A939D)`；4 处
  `fill:'#000000'` 实心 → `var(--mt-hp-ink,#1F2328)`；viewBox 由几何 bbox 保守计算
  （所有数字计入双轴——arc flags 污染配对会丢极值，diaph 实证）；112 条中文名映射。
- Consigne：剥 C2PA metadata 与法语 `<title>`；`currentColor`/hex → `var(--mt-hp-ink)`
  （svgToSymbol 会剥 currentColor，utils/index.ts:148 实证）；`--pid-bg` → `var(--mt-hp-band)`。
- 提取脚本（可复跑、幂等）：`scripts/import-fuxa-shapes.mjs`、`scripts/import-consigne-pid.mjs`、
  公共库 `scripts/fuxa-lib.mjs` / `scripts/svg-rewrite.mjs`。

| 批次内改动 | 文件 |
|---|---|
| F-1 | `scripts/fuxa-lib.mjs`（新增）：解析/去重/bbox 保守超集/配色规则/112 条中文名 |
| F-2 | `scripts/svg-rewrite.mjs`（新增）：SVG 清洗转写库 |
| F-3 | `scripts/import-fuxa-shapes.mjs` / `import-consigne-pid.mjs`（新增）：生成器 |
| F-4 | `src/symbol-packs/{proc-equipment,pid-instrument,index}.ts`（新增）：142 图元产物 |
| F-5 | `src/index.ts`：导出图元包组装函数与 `SYMBOL_PACK_TOTAL`（=142） |

**验证**：typecheck 0 / test 126 passed（新增 26：lib 11 + FUXA 守恒 4 + rewrite 8 + PID 守恒 2 + exports 1）/
build + 产物门禁全过；产物体积 3.83MB→3.94MB（+112KB，142 图元 SVG 内联，可接受、暂不拆懒加载）。

### 批次 F 修正（v0.5.1，2026-11-30，LAN 自测截图发现）

v0.5.0 的字符串级守恒测试全绿，但经局域网打开真实编辑页后目视发现 3 个渲染缺陷——
根因是守恒测试**没有覆盖 hmi-core 自己的注册管线**（`registerConfig → svgToSymbol`）。

| # | 现象 | 影响面 | 根因 | 修正 |
|---|---|---|---|---|
| FX-1 | P&ID 符号是**实心黑块** | 30/30 | Consigne 的 `fill="none" stroke=…` 写在**根 `<svg>`** 上；生成器只取内层 body 重包裸 `<svg>`；且 `svgToSymbol` 用 `innerHTML` 建 symbol，根属性再丢一次 | `toPackSvg`：根展示属性白名单下沉到内层 `<g>`（缩略图与画布两条链路都存活） |
| FX-2 | 板式换热器**渲染为空** | 1 | 全局正则剥 `width/height` 误伤内层 `<rect width="28" height="36">` | 根标签与内层分开处理；内层尺寸与语义 class 原样保留 |
| FX-3 | 深色画布上 P&ID **几乎不可见**；仪表底色深底刺眼/浅底消失 | 30/30 | 描边误映射 `--mt-hp-ink`（文字色 #1F2328）；底色误映射 `--mt-hp-band` | 描边 → `--mt-hp-line`（静态线色，浅灰工业底 bgL1 #F0F0F0 与深色演示底均可见）；`--pid-bg` → `--mt-hp-static` |
| FX-4 | 扁平图元缩成一小条、小栅格图元线条过粗 | 全部 FUXA（程度不同） | "保守超集 bbox" 把 d 的所有数字同时计入双轴 = 强制方形（feeder3 几何 300×50 被算成 300×300）；笔宽固定 2 | 按 SVG path 语法解析求真实 bbox（绝对/相对命令、隐式重复、贝塞尔控制点凸包上界、弧→完整椭圆包围盒上界）；笔宽 = min(w,h)/20 |
| FX-5 | FUXA 实心件深底不可见 | motor / fitting1 / valvecx | `#000000` 误映射 `--mt-hp-ink` | → `--mt-hp-static` |

**新增闸门** `tests/symbol-pipeline.test.ts`：用**真实 `svgToSymbol`** 跑全部 142 个图元，断言绘制属性经注册管线后存活。
已做变异验证：把产物改回缺陷形态 → 闸门红；恢复 → 绿。

**未移植（有意）**：Consigne `pid-symbols.css` 的状态类（`is-running/is-fault/is-closed…`）与动画
（转子旋转/流动虚线）——状态样式属宿主 binds 职责，且 HP-HMI 规范禁止常亮动画；内层语义 class 已保留作未来状态钩子。

**验证**：typecheck 0 / test 156 passed（+28：path 语法 9 + 笔宽 3 + toPackSvg 4 + 尺寸 5 + 管线 5 + 守恒 2）/
build exit 0 / 产物门禁 exit 0；深色(#141414)与浅灰(#F0F0F0)双底渲染预览目视通过。

### 批次 F 补完：图元可改色（v0.6.0，2026-11-30）

**更正一项过度声明**：v0.3.0~v0.5.1 的文档称图元"色值可被 `--mt-hp-*` 覆盖 / 宿主换肤"。
核实渲染链后，这在**画布上不成立**——hmi-core 的 svg 图元经 `symbolGenSvg → encodeURIComponent → <img>` 渲染
（`svg-render/index.vue`），**宿主页的 CSS 变量到不了 `<img>` 的 data URI 文档内部**。
A3（M3）实证的是内联 `<use>` 的穿透，结论本身没错，但不适用于实际渲染路径。
此前 v2 的"主题变量覆盖"e2e 只断言了元素上的变量值、没断言渲染结果，是空测试（已替换）。

**真实通道**（既有机制，非新增渲染路径）：每个 prop 经 `genDomPropstr` 成为 `<use>` 上的属性；
自定义属性从 `<use>` 继承进 symbol。据此约定：**以 `--` 开头的 prop = 自定义属性，汇总写入 `<use style>`**。

| # | 文件 | 改动 |
|---|---|---|
| F-6 | `mt-edit/utils/index.ts` | `genDomPropstr`：`--` 前缀 prop → `style="--a:v;--b:v"`（存量图元无此类 prop，行为不变——已 grep 确认 hmi-studio-v2 全部图元定义） |
| F-7 | 两个图元包 | 每个图元带 `'--mt-hp-line'`（线色 #8A939D）与 `'--mt-hp-static'`（填充色 #5B6570）两个 color prop |

**用户可见能力**：属性面板可改线色/填充色；可绑定（`bind_attr: props.--mt-hp-line.val`）做报警变色。
**验证**：
- 单测 160（+4：genDomPropstr 汇总/存量不变/两包带 prop/全链路 data URI）
- **像素级**：真实函数生成 data URI → Chromium `<img>` 加载 → canvas 读像素：4 个代表图元默认灰/改红/改绿全部符合
- v2 e2e（真实应用 /view 页）：结构断言（data URI 含覆盖值）+ 像素断言（灰/红/绿互斥），见 `e2e/batch-f.spec.ts`
- typecheck 0 / build exit 0 / 产物门禁 exit 0

**对 D2 计划的影响**：原 D2-L1"把存量 22 个 svg 图元的色值换成 `var(--mt-hp-*)`"在画布上**不会有任何可见效果**
（同上原因）。D2 若要做，应改为"给图元加颜色 prop + symbol 内用 var() 引用"，即本节机制。

### 批次 R3：深度审查修复（v0.7.0，2026-12-01）

响应 `docs/review-2026-12-01.md`（5 高危 / 12 中危 / 低危项），逐条修复并复核，
逐条证据见该报告「修复复核」章。涉及**上游派生代码**的改动单独登记如下（其余为团队自研代码）：

| # | 文件（派生） | 改动 | 原因 |
|---|---|---|---|
| R3-1 | `components/mt-edit/utils/index.ts` | `eventToVOn` 改为结构化解释器（值按原样传递），不再拼接 JS 源码；新增 `remapItemIds` | 审查 H2 / M1 / M3：值含单引号即整条事件静默失效且可注入；粘贴引用悬空 |
| R3-2 | `components/mt-edit/components/render-core/index.vue` | 事件运行时改为 inject 注入（`ITEM_EVENT_RUNTIME`）；透传 `opacity` | 审查 H4 / M4：多实例全局句柄互相覆盖；opacity 关键帧无效 |
| R3-3 | `components/mt-edit/components/layout/main-panel/index.vue` | 粘贴/组合展开改用 `remapItemIds` | 审查 M1 / M3 |
| R3-4 | `components/mt-edit/components/{export,import}-json/index.vue` | 改走 `serializeDocument` / `normalizeDocument` | 审查 M2：与保存路径两套代码，预览/导出丢 eventList/eventFlow，legacy 导入抛 TypeError |
| R3-5 | `components/mt-edit/store/cache.ts` | 历史栈去空步、同 tick 合并、排除 active | 审查 M5 |
| R3-6 | `components/mt-edit/store/types.ts` | `IDoneJson` 补 `opacity` | 审查 M4 |
| R3-7 | `components/mt-dzr/{types.ts,index.vue}` | 透传 `opacity` | 审查 M4 |
| R3-8 | `components/mt-edit/index.vue` | `setImportJson` 重置编辑器瞬态状态 | 审查低危：globalStore 单例残留 |
| R3-9 | `components/mt-edit/components/layout/right-aside/select-item-event-setting/index.vue` | **未改**（审查条目被实测证伪） | 见报告「修复复核」 |
| R3-10 | `components/mt-edit/components/custom-svg-render/index.vue` | **未改**；改为在构建层外置 `vue/server-renderer` | 审查 H5：改构建配置即可，无需动派生代码 |
| R3-11 | `src/export.ts`、`src/components/test/**` | **删除** | 上游脚手架，零业务引用（审查 M9） |

**许可**：以上均为对 LGPL 上游派生代码的修改，改动内容与原因如上表登记；
不新增任何 0.6.x 反编译内容。删除 `src/components/test/**` 不影响上游版权声明（`LICENSE` 保留）。

**验证**（v0.7.0）：typecheck 0（全量 + 自研目录 strict）/ 236 测试（19 文件）/
`npm run gate` 全过 / UMD 冒烟 3/3 / A–F 8/8 / v2 e2e 30 全过。

### 批次 R4：属性面板布局对齐（v0.7.1，2026-12-01，用户反馈）

**现象**（用户提供新旧编辑器截图）：编辑页右侧「配置」面板底部，超长属性标题
（「报警优先级（0 正常 / 1 P1 … 4 P4）」「质量（0 GOOD / 1 STALE / 2 BAD）」
「紧凑行模式（参数表行用）」）挤成 4~5 行压到下一行；数字输入框被压到只剩几像素
（385 只显示 3）。

**根因**（0.3.1 与 0.6.5 的布局参数差异 + 上游遗留缺陷）：

| 参数 | 改前（0.3.1） | maotu 0.6.5 实测 | 本版 |
|---|---|---|---|
| 右面板宽度 | 200px | **260px** | 260px |
| 属性 label 宽 | 60px | **100px** | 100px |
| 页面设置 label 宽 | 70px | **100px** | 100px |
| 超长 label 高度 | EP 固定 24px（文字溢出盒子） | 同（**maotu 上同样压行**） | 随内容增高 |

左面板两边都是 200px，未动。

| # | 文件 | 改动 |
|---|---|---|
| R4-1 | `components/mt-edit/index.vue` | 右 aside `200px` → `260px` |
| R4-2 | `components/mt-edit/components/layout/right-aside/select-item-setting.vue` | `label-width` 60px → 100px |
| R4-3 | `components/mt-edit/components/layout/right-aside/page-setting.vue` | `label-width` 70px → 100px |
| R4-4 | `components/mt-edit/components/layout/right-aside/index.vue` | 新增样式：`#mt-right-aside` 内 label 随内容增高、换行、form-item 顶对齐 |

**这是对上游的有意改进**：maotu 0.6.5 同样存在压行（实测 3 个属性溢出），
本版通过 `height:auto` 让标签完整显示且不压行。

**验证**（真实浏览器实测，同一画面 iot-unit-power / 同一图元）：
- 面板几何与 maotu 0.6.5 逐项一致：aside 260 / label 100 / content 127 / input 120 / inner 58
- 结构化断言（label 文字是否溢出盒子）：maotu 0.6.5 **3 个溢出** → 本版 **0 个**
- hmi-studio-v2 e2e `panel-layout.spec.ts`：换回 v0.7.0 产物时 **10 个溢出**（红），
  v0.7.1 下通过；同时断言无被截断的数字输入框、面板宽度 ≥260

### 批次 F5：第三方图元包的语义分类（v0.8.0，2026-12-01，用户反馈）

**现象**（用户截图）：左面板「工艺设备(扩容)」组里平铺 112 个 FUXA 工艺设备图元，
用户无法按设备类别查找；另一组「P&ID 仪表」是 30 个 Consigne 符号。

**结论：可以准确分类**，且**不需要靠图形识别**——两个来源的图元本身就是按语义命名的
（FUXA shape 名 `pump…`/`comp…`/`valve…`/`exch…`/`tank…`/`crusher…`/`drier…`/
`fitting…`/`pipi…`/`agitator…`/`feeder…`/`nozzle…`；Consigne 文件名
`valve-…`/`tank-…`/`tag-…`/`line-…`/`heat-exchanger…`），属**确定性映射**。

**做法**：142 个图元按设备类别分 **10 组**，两个来源的同类设备**合并到同一组**
（用户按设备找，而不是按来源找）：

| 组 | 数量 | 组 | 数量 |
|---|---|---|---|
| 泵类 | 18 | 分离与干燥 | 20 |
| 压缩机与风机 | 17 | 搅拌与输送 | 9 |
| 阀门 | 11 | 管件与管线 | 23 |
| 换热器 | 14 | 仪表与变送器 | 5 |
| 储罐与塔器 | 13 | 动力与辅件 | 12 |

**新增公开 API**（唯一出口 `src/index.ts` 已登记，章程 C3）：
- `SYMBOL_PACK_GROUP_DEFS`——分组定义（title + 显式 id 清单）
- `symbolPackGroupedItems()`——直接产出可注册到 `leftAsideStore` 的分组条目
  （引用不存在的 id 或有图元未分组时**抛错**，不做静默兜底）

旧的平铺注册（`procEquipmentPackItems()` / `pidInstrumentPackItems()` 各自成组）仍保留，
但不再推荐——分类表是**展示层元数据**，registry 仍是扁平全量唯一事实源。

**验证**：tests/symbol-groups.test.ts 6 项——全覆盖（142 个恰好归一组、无遗漏无重复）、
可解析（id 均存在）、分类正确（22 个代表性图元落在语义对应的组）、
两来源同类合并、单组 ≤25（不再是 112 的平铺组）、注册面与分组表一致。
全量 242 测试通过，typecheck 0，产物门禁通过。

**已知限制（新发现，2026-12-01）**：本库 ESM 产物**只能在浏览器环境 import**。
产物内联了 ace（UMD，依赖 `window`），在 Node 里 import 会抛
`Cannot read properties of undefined (reading 'ace')`。
- vitest 侧无碍（jsdom 环境有 `window`）；
- **Playwright e2e 侧要注意**：spec 文件在 Node 里运行，不能 `import` 本库或任何
  转发它的模块——hmi-studio-v2 的 `e2e/batch-f.spec.ts` 曾因此整文件加载失败
  （表现为 "No tests found"，实为 import 抛错）。
  e2e 里需要图元/分组信息时，从 DOM 或从纯数据模块取，不要 import 浏览器库。

### 批次 R5：未注册 tag 的图元不再让整屏崩掉（v0.8.1，2026-12-01）

**现象**（双实现深比对实测）：载入含未注册 tag 的画面时抛未捕获异常
`Cannot read properties of undefined (reading 'symbol_id')`——**整个画布渲染中断**，
不是那个图元坏，是整屏白掉。

**根因**：`render-item/index.vue` 用 `item_json.symbol!.symbol_id` 取符号，`!` 是**假的**
非空断言。未注册 tag 的图元（插件被移除 / 手工构造 / agent-hmi 旧格式）在归一化时按
「浅展开透传」处理，**没有 symbol 字段** → 取属性即抛 TypeError。
上游 maotu 0.6.5 同样如此（深比对两侧都报该 PAGEERR）。

**修复**（有意优于上游）：
- `type === 'svg'` 且**有** symbol → 照旧渲染（路径不变）
- `type === 'svg'` 且**无** symbol → 渲染可见占位（虚线框 + tag 名 + 提示），不再崩屏
- 按图元 id 去重的告警（组件重渲染频繁，每帧 warn 会淹没控制台）

**验证**：tests/render-item-orphan.test.ts 4 项（挂载无 error 事件、渲染出可见占位、
只告警一次、有 symbol 的正常图元不受影响）。全量 246 测试通过，typecheck 0。

### 批次 R6：第二次深度审查修复（v0.8.2，2026-12-01）

响应 `docs/review-2026-12-01-b.md`（3 高危 / 12 中危 / 27 低危），按该报告 §6 的 R1→R4 顺序修复。
逐条证据见报告「修复复核」。涉及上游派生代码的改动单独登记如下：

| # | 文件（派生） | 改动 | 对应 |
|---|---|---|---|
| R6-1 | `components/mt-edit/utils/index.ts` | `alignToGrid` 改 `Math.round`；分布比较器补括号；`createGroupInfo` 零厚度取最小 1；`handleAlign` 传全量文档给 `useUpdateSysLine`；`genDomPropstr`/`symbolGenSvg` 属性名白名单 + XML/CSS 转义 | H3 / M7 / M8 / M9 / L5 |
| R6-2 | `components/mt-edit/components/layout/main-panel/index.vue` | 拖拽结束改 `commitHistoryAfterUpdate`（等文档更新后记步）；吸附补偿归零；滚轮缩放钳制 [0.1,10] | H2 / L1 / L2 |
| R6-3 | `components/mt-dzr/index.vue` | 吸附补偿的二次 emit 补 `move_length` | M1 |
| R6-4 | `components/mt-edit/components/render-core/index.vue` | `move_length` 判空兜底 | M1 |
| R6-5 | `components/mt-edit/components/layout/right-aside/{select-item-setting,page-setting}.vue` | 宽/高/画布尺寸 `:min=1`；binfo setter 忽略 null/NaN | L3 |
| R6-6 | `components/mt-edit/index.vue` | 导入对话框与 `setImportJson` 共用 `resetEditorTransientState` + `cacheStore.reset` | M10 |
| R6-7 | `components/mt-edit/composables? → composables/sys-line` | **未改**（根因在调用方传参） | H3 |
| R6-8 | `components/mt-preview/index.vue` | 共享句柄归属表改模块级；mounted 事件推迟到 `nextTick`；`$setItemAttrByID` 恢复同步；thumbnail 不响应拖拽/缩放/popover | M2 / M3 / M4 / L19 |
| R6-9 | `components/mt-edit/ace-edit.ts` | 加「ace 不可用则降级」守卫（UMD 无全局时不再崩） | M11（部分） |
| R6-10 | `components/mt-edit/components/custom-svg-render/index.vue` | 渲染 token 防并发覆盖；try/catch + 占位；空插槽提前返回 | L22 |

**未修并说明**：
- M11（ace 1.15MB 内联）——尝试外置（ES 2367→507KB）与资源落盘两条路：前者因 ace 只有 UMD 入口、
  消费者 dev 模式报 "no default export" 而回退；后者因 **Vite 库模式强制内联资源** 无效。
  需要宿主配合（提供全局 ace / 托管资源）才能做，属跨仓决策。已在 gate 加「base64 ≤1300KB」上限锁住。
- 中危中与产品语义相关的 L13（锁定图元是否可选中/删除）保留现状，待确认。
- 低危中未逐条处理：L7/L8/L9/L10/L11/L12/L14/L15/L16/L17/L18/L20/L21/L23/L24/L25/L26。

**验证**：hmi-core typecheck 0 / 275 测试（新增 29 项）/ 产物门禁通过 / UMD 冒烟 3/3；
hmi-studio-v2（覆盖新 dist）typecheck 0 / build 通过 / **e2e 34/34**。

### 批次 R7：第三次深度审查修复（v0.8.3，2026-12-02）

响应 `docs/review-2026-12-02.md`（§1 v0.8.2 回归 + §2b 补读发现 + 子代理补录）。
先补仓内回归测试（4 文件 34 用例），再修；逐条复核见该报告 §10。

| # | 文件（派生） | 改动 | 对应 |
|---|---|---|---|
| R7-1 | `components/mt-preview/index.vue` | 装载代次 `loadGeneration` + `previewUnmounted`：同 tick 多次装载只执行最后一次的 mounted 副作用，卸载后不再执行 | N1 / N2 |
| R7-2 | `data-plane/bindings.ts` | `isSafePath` 拒绝空段（`a..b`/`.a`/`a.`）；`writePath` 写入前留快照，readonly 代理「值未变」判为失败（修 M5 假阳性） | N3 |
| R7-3 | `components/mt-edit/utils/index.ts` | `--` 自定义属性值只删 `{}`（保留 `;`，data URI 不再被截断）并整串 XML 转义；`positionArrarToPath` 非数组返回 `''`、跳过非有限坐标 | N4 / N10 |
| R7-4 | `components/mt-edit/components/line-render/index.vue` | 模板统一走 `safePoints`（`point_position` 非数组 → 空数组）；`getCenterPositions` 加数组守卫；鼠标处理前置守卫；`lineMouseUp` 的 emit 从 mousedown 移到 mouseup；`onMouseUp` 空容器守卫 | N10 / N11 / C12' |
| R7-5 | `components/mt-edit/components/render-core/index.vue` | `onLineMouseUp` 由 `setTimeout(1000)+addHistory` 改 `commitHistoryAfterUpdate` | N11 |
| R7-6 | `compat/document.ts` | 属性键黑名单扩到 `Object.prototype` 全部成员名（`toString`/`hasOwnProperty`/`toJSON`…），透传分支同样清理；`normalizeDocument` 为 `canvasCfg/gridCfg` 补默认值、`json` 非数组降级，并返回 `repaired/fatal` | N5 / 中危1 |
| R7-7 | `components/mt-edit/components/import-json/index.vue` | 结构性残缺文档（`fatal`）在写 store 前拒绝，弹「导入失败」，不再让画布崩掉 | 中危1 |
| R7-8 | `components/mt-dzr/utils/index.ts` | `alignToGrid` 与 mt-edit 统一为 `Math.round`（负坐标不再错位、不产出 `-0`） | N6 |
| R7-9 | `components/mt-edit/components/layout/right-aside/json-edit.vue` | 打开时从 prop 重新快照；`JSON.parse` try/catch + `ElMessage.error`，非法 JSON 保持对话框 | C15 |
| R7-10 | `components/mt-edit/index.vue` | 新增 emit `onHelpClick`；帮助按钮不再库内 `window.open('http://mt.yaolm.top')`，交宿主处理 | C8 |
| R7-11 | `components/mt-edit/components/pattern-grid/index.vue` | `isDark ? 0 : 1` → `isDark.value ? 0 : 1`（暗色主题网格此前恒取浅色） | 子代理低危 |
| R7-12 | `components/mt-edit/components/layout/left-aside/index.vue` | 上传读取补 `.catch`（提示 + 清理）；`uploadRef.value?.clearFiles()` | 子代理低危 4 |
| R7-13 | `components/custom-components/sys-button-vue/index.vue` | `<button type="button">`（不再默认 submit） | 子代理低危 15' |

**发版动作未做（待确认）**：`package.json` 版本、`dist/` 同批提交、`v0.8.3` tag 与推送、
hmi-studio-v2 依赖升级与 e2e 回归。门禁的「dist 与源码不同步」即这条待办的表现。

**验证（本地）**：typecheck 0（含 strict）/ 309 测试（32 文件，+34）/ build 通过 /
gate 除「dist 待提交」外全绿 / UMD 冒烟 3/3。

### 批次 R8：开放项复核修复（v0.8.4，2026-12-02）

对 `docs/review-2026-12-02.md` §10.4 的「未修」逐条复核，确认是 BUG 的修复（判定依据见该报告 §11）：

| # | 文件（派生） | 改动 | 对应 |
|---|---|---|---|
| R8-1 | `components/mt-edit/store/theme.ts`（新增）、`mt-edit/index.vue`、`layout/header-panel`、`layout/left-aside`、`pattern-grid` | 主题收敛为单一事实源并 provide/inject；受控模式（`useThemeToggle=false`）只读宿主 `html.dark`、不读系统、不写 storage；非受控保留 auto+记忆（key `mt-color-scheme`） | 中危2 |
| R8-2 | `layout/left-aside/index.vue` | 上传前按 3.5MB 预算拒绝；`useLocalStorage({onError})` 失败提示并回滚 | 低3 |
| R8-3 | `store/drag.ts`（新增）、`layout/left-aside/index.vue`、`layout/main-panel/index.vue` | 拖拽写 `application/x-mt-symbol` MIME；drop 校验 MIME；`dragend` 与锁定拦截清创建意图 | 低5 |
| R8-4 | `layout/left-aside/index.vue` | 搜索期间强制展开分组（computed，不改折叠状态） | 低7 |
| R8-5 | `mt-edit/index.vue` | 导出对话框仅可见时克隆 + `destroy-on-close`；导入前非空文档二次确认 | 低8 / 低9 |
| R8-6 | `layout/main-panel/index.vue` | 画布/图元 mousedown 与 Esc 关闭右键菜单 | 低13 |
| R8-7 | `custom-components/kv-vue`、`custom-components/card-vue` | `<style scroped>`→`scoped`；card 加 `scoped`、`shadow` 默认 `'always'` | 低11 / C14 |
| R8-8 | `draw-line-render`、`drag-canvas`、`selected-area`、`line-render`、`mt-edit/utils`、`mt-dzr/utils` | 去掉 querySelector 非空断言；触摸坐标统一 clientX/clientY | C12' / C17 |
| R8-9 | `store/global.ts`、`mt-edit/index.vue`、`layout/main-panel/index.vue` | **锁定图元禁止删除**（store 过滤 + 删除按钮/右键菜单同步）；右键菜单 delete 不再无条件出现 | 低10（最优解） |
| R8-10 | `components/render-core/index.vue` | 删除第二套全局组件注册，只保留 `custom-components/register.ts` | 低12（最优解） |
| R8-11 | `mt-edit/utils/index.ts`、`layout/left-aside/index.vue` | 上传 id 与内置/其它 tag 冲突时加 `-local` 后缀（存量 id 与同名覆盖不变） | C1（最优解） |
| R8-12 | `mt-preview/index.vue`、`render-core`、`render-item`、`now-time-vue` | 缩略图模式传 `thumbnail/paused`，暂停 now-time 的 500ms 定时器 | 性能（最优解） |
| R8-13 | `mt-dzr/index.vue`、`layout/main-panel/index.vue`、`layout/left-aside/index.vue` | 触摸落在图元上不被画布创建逻辑消费（`data-mt-item`）；再点同一图元取消 arming | 低6（最优解） |

**保持 maotu 渲染一致（不改）**：`text-vue` 的 `<p>` 默认 margin、`sys-button` 原生视觉——
改动会平移 28 张存量画面的文字/按钮，破坏 v2 的 1:1 视觉基线（详见 review §11.2）。

**验证**：typecheck 0 / 326 测试（35 文件）/ build / UMD 3/3 / 产物门禁全绿（v0.8.4）。

### 批次 R9：五问约束里程碑 A / A1——行业图元包出默认出口（v0.9.0，2026-12-02）

依据 `hmi-studio-v2/docs/plans/2026-12-02-3d-2d-visual-coherence.md` §0/§2。hmi-core 定位为
2D+3D 组态**通用内核**，行业资产（工艺设备 / P&ID）不应绑定在默认出口上（五问 Q2/Q3）。

| # | 文件 | 改动 | 对应 |
|---|---|---|---|
| R9-1 | `src/symbol-packs/` → `src/packs/industry/` | 目录迁移；内部类型 import 深度随之修正（`../`→`../../`） | A1 |
| R9-2 | `src/packs/industry.ts`（新增） | 子入口 `@iotgit/hmi-core/packs/industry`：re-export 聚合与底层数据包，**无样式副作用、对内核仅 import type** | A1 |
| R9-3 | `src/index.ts` | 默认出口**移除** 5 个行业符号（procEquipmentPackItems/pidInstrumentPackItems/SYMBOL_PACK_TOTAL/SYMBOL_PACK_GROUP_DEFS/symbolPackGroupedItems）+ `SymbolPackGroup` 类型 | A1 |
| R9-4 | `package.json` | `exports['./packs/industry']` → `dist/packs/industry.{js,d.ts}`；`build` = 主构建 + `vite build -c vite.packs.config.ts` | A1 |
| R9-5 | `vite.packs.config.ts`（新增） | 子入口独立 ES 产物：`emptyOutDir:false`（不清主构建）、`fileName:'packs/industry.js'`（避开 dts 的 dist/packs/industry/ 目录）；类型由主构建 dts 产出 | A1 |
| R9-6 | `tests/exports.test.ts` | 默认出口快照移除 5 符号；新增「默认出口零行业符号」回归锁 + 子入口快照（142/112/30/分组数一致） | A1 验证 |
| R9-7 | `scripts/artifact-gate.sh` | 新增 §3.5 入口分离：dist/packs 产物存在 + ES/UMD/index.d.ts 无行业符号 + 主 bundle 无「离心泵」内联 + 子入口有 | A1 门禁 |
| R9-8 | `tsconfig.strict.json`、4 个测试、2 个生成脚本、README/compat-matrix/roadmap | 路径 `symbol-packs`→`packs` 同步 | A1 |

**破坏性变更**：默认出口移除 5 个公开符号（semver minor→按 v0.9.0）。
**唯一消费者** hmi-studio-v2 同批改 `src/symbols/pack-symbols.ts` 的 import 到子入口。
**决策修正**：计划 §6 原拟保留 deprecated re-export 缓冲一个大版本——实测不可行：rollup 单入口
会把 re-export 的 216KB 行业数据重新打进主 bundle，隔离失效且与 §0.3「默认出口零行业符号」验收冲突；
唯一消费者同批改，无缓冲对象 → **不留 re-export**（已在计划 §2-A1 版本裁定记录）。

**验证**：typecheck 0 / 329 测试（+3：入口分离锁、子入口快照、子入口数据完整性）/ build 双入口 /
gate 含 §3.5 全绿 / 子入口 Node 直载自包含（零相对 import，142 全在）。

### 批次 R10：五问约束 A2——分组逻辑键与展示名分离（v0.9.1，2026-12-02）

五问 Q3「换语言/品牌必须改代码」的根治：`leftAsideStore.config` 的 Map key 原本是**展示名**，
其中 `'本地文件'` 同时是 localStorage 存储桶 + 树节点 id + 删除判定——宿主改名会丢图库数据，
不改名则 UI 无法本地化。

| # | 文件 | 改动 |
|---|---|---|
| R10-1 | `store/groups.ts`（新增） | 保留逻辑键 `@sys`/`@local`；`normalizeGroupKey`（旧保留展示名→id）；`DEFAULT_GROUP_LABELS`（zh-CN 默认包）；`RESERVED_GROUP_IDS` |
| R10-2 | `store/left-aside.ts` | config 预置键改 `@local`/`@sys`；`ILeftAside` 扩展 `groupLabels` Map + `setGroupLabel/getGroupLabel`；`registerConfig(title, items, {label?})`——title 归一为 key，显式 label 进展示表；**旧中文调用零改动兼容**（key 即中文组名，行为不变） |
| R10-3 | `store/types.ts` | `ILeftAside` 类型同步（options 第三参可选，向后兼容） |
| R10-4 | `layout/left-aside/index.vue` | 展示一律经 `groupLabel()`（props.groupLabels → zh-CN 默认 → key 本身）；树 `node-key=id`；禁用存储 `mt-disable-classify` 改存逻辑键（旧展示名值读出归一迁移）；本地图库桶 set 走 `GROUP_LOCAL`；组件不引 store 单例（props + 模块常量，可独立测试） |
| R10-5 | `mt-edit/index.vue` + `main-panel/index.vue` | MtEdit 新 prop `groupLabels` 注入链；create_item 查组 `normalizeGroupKey` 兜底（旧宿主把保留展示名塞进 create_item_info 也命中） |
| R10-6 | `tests/group-keys.test.ts`（新增 7 用例） | 常量/归一；store 三种注册形态 + 保留键守卫；组件英文 labels 不改数据键、缺省 zh-CN |

**非破坏**：新 API 全部可选；v2 现有 `registerConfig('泵类',…)` 等中文组名行为不变。
semver 走 patch（0.9.0 → 0.9.1）。里程碑 tag 规划不变（B=v0.10.0）。

**验证**：typecheck 0 / 336 测试（+7）/ build / gate（§3.5 入口分离仍绿）/ UMD 3/3；
v2 消费侧回归见其仓库提交。

### 批次 R11：五问约束 A3+A4+A5——持久化注入 / 命名空间退出 / 纯净度门禁（v0.9.2，2026-12-02）

| # | 文件 | 改动 | 对应 |
|---|---|---|---|
| R11-1 | `store/local-files.ts`（新增） | `MtLocalFileStorage` 注入协议（{load,save,budgetBytes?}）+ `'local'` 默认实现（localStorage + 预算 + 失败回滚，行为=旧版）+ `'memory'` + 非法值回落 | A3 |
| R11-2 | `layout/left-aside/index.vue` | `localFileStorage` prop；local_file 改注入驱动的响应式真源；变更统一走 `commitLocalFiles()`（save=false → 提示 + 回滚）；预算预检改读 `storage.budgetBytes`（自定义实现可自报/不限） | A3 |
| R11-3 | `mt-edit/index.vue` | `localFileStorage` prop 直通；`registerBuiltins` prop（默认 true）守卫 registerBuiltinVueSymbols | A3/A4 |
| R11-4 | `mt-preview/index.vue` | `exposeGlobals`（默认 true）守卫 window 句柄注册；`registerBuiltins` 同守卫；defineExpose 补脚本 API（getItemAttrByID/compareVal/runActionsForEvent）——exposeGlobals=false 时脚本面走实例 | A4 |
| R11-5 | `src/index.ts` + `tests/exports.test.ts` | 公共出口 +`registerBuiltinVueSymbols`（宿主自注册入口）+ `MtLocalFileStorage/Choice` 类型；快照登记 | A4 |
| R11-6 | `scripts/core-purity.mjs`（新增）+ gate 第 0 步 + `npm run purity` | 五问可执行门禁：后端/协议、开窗/导航、路由依赖、存储白名单（显式 3 文件+行内标记）、行业词零容忍（仅 packs/industry）。变异校验过（probe 红线） | A5 |
| R11-7 | `tests/local-file-storage.test.ts`（新增 5）+ `tests/host-namespace.test.ts`（新增 4） | memory 零持久层写入；local 预算/回滚；非法配置回落；exposeGlobals=false 零 window 残留 + 实例 API；registerBuiltins=false 不注册 + 公共入口可补注册 | A3/A4 验证 |

**非破坏**：全部新 prop 默认值 = 旧行为（v2 零改动兼容）。
**验证**：typecheck 0 / 345 测试（+9）/ build / gate（含 purity 第 0 步）/ UMD 3/3。

### 批次 R12：五问约束 A6——chrome 色语义化 `--hmi-*`（v0.9.3，2026-12-02）

消除 2D/3D 割裂感的第一因：2D 编辑器深色底此前写死 `#141414`（uno.config）+ `#mt-edit.dark`
自带一套 EP 深色覆盖（css-vars.css），宿主（v2 theme-bridge → 控制台色板 `#0e1a2b` 系）压不过它。

| # | 文件 | 改动 |
|---|---|---|
| R12-1 | `assets/css-vars.css` | 头部新增 `--hmi-*` 语义层（chrome-bg/workspace-bg/panel-bg/border/text-1..3/accent/grid-minor+major），全部 `var(--el-*, 旧色)` 双兜底；`#mt-edit.dark` 的 EP 覆盖加 `:not([data-hmi-theme="host"])` 停用开关；删掉怪异的 `transition: all 5s`（切主题延迟 5 秒） |
| R12-2 | `uno.config.ts` | `myDarkBgColor/myMainDarkBgColor` → `var(--hmi-chrome-bg/workspace-bg, 旧色)`；`ct/cr/cl/cb-border` shortcuts 从写死 `gray-300` 改 `var(--hmi-border)`（暗色下边框不再刺眼） |
| R12-3 | `pattern-grid/index.vue` | 两套硬编码网格色删除，stroke 直用 `var(--hmi-grid-minor/major)`；`isDark` 依赖随之移除 |

**宿主接入（v2 同批）**：`theme-bridge.css` 把 `--hmi-*` 接到控制台色板；`EditView` 的 MtEdit 加
`data-hmi-theme="host"` 停用内核内置深色覆盖。未接入的宿主回退内核内置色，行为不变。

**验证**：typecheck 0 / 345 测试 / build / gate / UMD 3/3。
**视觉变更**：v2 的 2D 编辑器深色底 `#141414 → #0e1a2b`（与 3D 同源）——有意的产品决策，
双主题截图评审记录见 v2 仓 `docs/plans/assets/baseline-*`。

### 批次 R13：深度审查修复——BUG-1/2/3（v0.9.4，2026-12-02）

对 2026-12-02 方案相关代码（A1–A6，v0.9.0–v0.9.3）的深度审查发现 1 实证 BUG + 3 应修项。

| # | 级别 | 修复 |
|---|---|---|
| R13-1 | 中 | **BUG-1**：LeftAside 组件的 label 解析链漏了 store 层——`setGroupLabel`/`registerConfig(…,{label})` 写入的展示名在组件上不生效（vitest 实证：store 返回「泵类」、组件显示 key）。解析链改为 `props.groupLabels → leftAsideStore.getGroupLabel → 默认包 → key`，+1 回归用例（不传 prop 也显示改后名） |
| R13-2 | 中 | **BUG-2**：`exposeGlobals=false` 时页面脚本引用 `$setItemAttrByID` 等句柄会静默 ReferenceError（被 runJsFor 捕获）。挂载时 console.warn 一次，指明实例 expose 的替代 API；+1 回归用例（false 警告 / true 不警告） |
| R13-3 | 低 | **BUG-3**：删除死 token `--hmi-border-light`（零使用者，且语义应为 lighter） |

**记录级（不修，登记于计划文档 §6）**：R-1 localFileStorage 不支持运行中动态更换；
R-2 本地图库多标签页无合并；R-3 ./packs/industry 为 ESM-only（UMD 不可用，文档待补）；
R-4 --hmi-* 覆盖靠 CSS 加载顺序（宿主契约待文档化）；R-5 color-mix 浏览器基线；
R-6 非宿主裸场景 fallback 无自动化。

**验证**：typecheck 0 / 347 测试（+2 回归）/ build / gate / UMD 3/3。

### 批次 R14：里程碑 B——3D 内核化 `./3d` 子入口（v0.10.0，2026-12-02）

| # | 内容 | 验证 |
|---|---|---|
| R14-1 | B1 契约（`src/scene3d/{scene-doc,store-adapter,asset-library,runtime}.ts`）：SceneDoc v1/v2 双形态 + 乐观锁返回值判别的 SceneStoreAdapter + AssetLibrary + 绑定/事件纯求值（field/nav 宿主语义 = 注入谓词）；行业词不进 core（kind 收敛 string） | +27 单测；strict include 扩 scene3d |
| R14-2 | B2 vendor 迁入 `src/scene3d/vendor/meteor3d/`（69 文件/1.5MB，MIT）+ PATCHES.md | 与 hmi-studio 源逐字节一致（4 个宿主触点除外，见 R14-3） |
| R14-3 | **去 `window.__hmi3d` 与 vue-router**：`SceneRuntimeContext`（provide/inject，runtime-context.ts）替代 PATCH-01（storeAdapter）/PATCH-02（sceneId props 化）/PATCH-03（autoSaveMs）/PATCH-05（assetLibrary）/PATCH-06（物料清单）；sceneService 保存桥改 setSceneServiceBridge | vendor 代码零 window.__hmi3d / 零 vue-router / 零宿主相对路径（grep 证） |
| R14-4 | 组件：`MtSceneEditor`（树/库/属性/材质/动画/绑定/事件面板 + 保存流，props 注入 storeAdapter/assetLibrary/deviceTree）/`MtSceneViewer`（setObjectField/setPrioByDev 喂数据，与 2D setDevicePointByID 同构） | EventPanel 模板 as 断言改 helper（vue-tsc 2.x 模板解析限制） |
| R14-5 | 构建：`vite.scene3d.config.ts`（vue 插件 + three/pinia/@tweenjs/three-mesh-bvh/3d-tiles-renderer 外置 + spark 降级桩）；`exports['./3d']`；three/pinia/3d-tiles-renderer optional peer | dist/3d/hmi-3d.js 1.44MB；主 bundle 零 three（指纹 grep） |
| R14-6 | gate §3.6：3d 产物存在 + 主 bundle 无 three + 3D 外置面断言 + 体积预算 2.2MB | 全绿 |

**依赖变化**：peerDependencies 新增 three/pinia/3d-tiles-renderer（均 optional）——纯 2D 消费者零负担。
**主 bundle 副作用**：ES 2379→2223KB / UMD 2058→1897KB（2D 面未变，差异来自本轮 tree-shake）。
**验证**：typecheck 0（strict 含 scene3d，vendor 排除）/ 374 测试 / gate 含 §3.6 / UMD 3/3。

### 批次 R15：里程碑 C——3D 视觉一致性收尾（v0.10.5，2026-12-02）

| # | 内容 | 对应 |
|---|---|---|
| R15-1 | C1：MtSceneEditor 壳层度量对齐 2D（左 200/右 260 已在 B2；底栏 40px 收纳 vendor Toolbar——原在舞台内） | C1 |
| R15-2 | C2：vendor 覆盖契约补齐（theme-bridge.css：`.section/.divider/.toolbar/.mode-status/switch/select/滚动条/空态`；sidebar-controls.css `--control-*` 接 `--hmi-*`）——语义色不参与；登记制（PATCHES 重放清单） | C2 |
| R15-3 | C3（**PATCH-07**）：SceneManager `scene.background`/网格线色从 `--hmi-workspace-bg`/`--hmi-grid-minor` 读取（回退原色），新增 `readThemeColor/setViewportTheme`；MtSceneEditor 观察宿主 `html.dark` 切换并调用 | C3 |
| R15-4 | C4 已在 A6 完成（pattern-grid token 化），本轮无重复 | — |

**验证**：typecheck 0 / 374 测试 / 三入口 build / gate（§0 purity+§3.5 入口分离+§3.6 3D）/ UMD 3/3。
消费侧（v2 visual-coherence e2e）见 v2 仓提交。

### 批次 R16：C4'——v2 消费侧 CSS 接入 + visual-coherence e2e（v0.10.5 配套，2026-12-02）

- **实施发现**：`./3d` 组件（MtSceneEditor/MtSceneViewer）的 scoped css 打进 **`dist/hmi-core.css`**
  （vite lib 多入口时 CSS 按文件名归档，独立于 style.css）——v2 只 import style.css 导致
  3D 壳层底色样式缺失（e2e 采样 bg=rgba(0,0,0,0) 实证）。v2 main.ts 补 import 修复。
- v2 `e2e/visual-coherence.spec.ts` 6 项：深色 2D chrome=#0e1a2b / 3D 壳层同 token /
  度量（header 45、左右 200/260+1px 边框、3D 底栏 40、hostbar 45-46）/ 主题切换视口重算（V5）/
  浅色无深色残留。断言校准：aside 透明为设计（底色由根透出）；2D el-footer 在 1600×900
  视口下被 el-container 折叠为 0（布局事实，V4 改用 header 45 基准）。
- 全量 e2e **51/51**（2D 34 + 3D 11 + 视觉 6）。

### 批次 R17：审查 H1——3D 语义层保存丢失（v0.10.6，2026-12-02）

- **现象**（v2 真实页面复现，v0.10.5）：绑定面板新增绑定 → 💾 → 版本号 +1 但库中 `bindings=[]`；
  「保存视角」提示「初始视角已保存」但 `scene.initialView` 不变；刷新即丢。
- **根因**：vendor `saveScene` 载荷不带语义层；存储桥（Viewport 闭包内）只认**加载时**的文档；
  `MtSceneEditor` 被面板改写的 `doc` 没有任何通道进入保存。hmi-studio 的
  `ScenesDbManager.setSemantic`（及其 3 条回归单测）内核化时未移植，而注释声称已合并。
- R17-1 | `src/scene3d/doc-merge.ts`（新；派生自 hmi-studio `adapter/store-adapter.ts` 的
  `ScenesDbManager`，MIT）：`docToUpstream` / `mergeSceneDoc`（三路装配：objects + scene 的 6 个
  vendor 键 ← 上游载荷；bindings/events/meta/initialView/thumbnail ← **编辑器文档**；其余 ←
  加载时文档）/ `createUpstreamDbManager`（乐观锁版本、冲突闩锁）/ `SceneConflictError`。纯逻辑，
  无 three、无 vendor 依赖。
- R17-2 | `SceneRuntime.getDoc`（新）：壳组件 `doc` 为语义层唯一真相，桥在**保存时**读取（vendor
  工具栏 💾 与壳层自动保存走同一份，不再互相覆盖）。`SceneRuntime.saveInitialView` 类型改
  `SceneView`（`{position:{x,y,z}, target:{x,y,z}}`，vendor `getView` 的真实形状；原 tuple 类型
  与实现不符）。
- R17-3 | `MtSceneEditor`：`persist()` 为唯一保存入口；冲突 → 契约的
  `{ok:false, reason:'conflict', currentVersion}`（此前被压成 `'invalid'`）+ 停自动保存 + 新事件
  `conflict` + 一次性提示；`saveInitialView(view)` 真正写 `scene.initialView` 并返回视角（此前桥
  丢弃 view、返回布尔值，被 SceneSettingsPanel 当成视角写回 store）；expose `hasConflict()`。
- R17-4 | vendor：PATCH-01（Viewport 改用 `doc-merge` 桥，删 49 行内联实现与 2 个死 import）、
  PATCH-03（Toolbar 命中 409 即停自动保存）；`PATCHES.md` 两行改为内核实际形态 + 重放清单补
  PATCH-07（原清单漏登，照单升级会丢视口主题化）。
- **验证**：`tests/scene3d-doc-merge.test.ts` 16 条——修复前 6 红（主回归 `expected [] to deeply
  equal ['b1']`，即「库中 bindings=[]」）；typecheck 两遍 0 / 单测 390 / gate（§2 dist 新鲜度在
  提交前按设计红，其余全绿，2D 主产物零变化）/ A–F 8/8。消费侧 v2 `e2e/scene3d-roundtrip.spec.ts`
  4 条（绑定/事件/初始视角/冲突往返，断言库里文档）：旧产物 4 红 → 本地覆盖新产物 4 绿；既有
  3D 11 + 视觉 6 仍绿。见 v2 仓。
- **未改（审查报告在册）**：vendor Toolbar 自动保存仍无脏检查（L3）；`save()` 成功时 `version`
  仍为 -1；面板改 `meta.name` 不落盘（L9）；`sceneService` 的缩略图报错文案仍含后端名（M3）。

### 批次 R18：审查 A 类 BUG 修复（v0.10.6，2026-12-02）

| # | 来源 | 改动 |
|---|---|---|
| R18-1 | A1 | `src/scene3d/doc-merge.ts` + `scene-doc.ts`：`mergeSceneDoc` 尊重载荷 `name`/`description` 覆盖 `meta`（其余 meta 键保留）；`docToUpstream` 透传 `meta.description`；`SceneDoc['meta']` 补可选 `description?: string` |
| R18-2 | A2 | `src/scene3d/doc-merge.ts`：`createUpstreamDbManager` 引入规范 JSON 签名脏检查（`cleanSig`），文档与上次加载/保存完全一致时跳过 `adapter.save`，消除上游定时器无改动时反复 PUT 涨版本 |
| R18-3 | A3 | `scripts/core-purity.mjs`：修补 3 处门禁盲区——`purity-allow` 改在去注释前检查、扫描范围纳入 `.js/.mjs`（vendor 遗留 IO 显式登记 `VENDOR_IO_EXEMPT`）、新增 `window.<x> =` 规则激活 `GLOBALS_WHITELIST`；导出 `scanSource`/`scanTree` 并补 `tests/purity-gate.test.ts`（3 条） |
| R18-4 | A4 | `package.json` 声明 `@tweenjs/tween.js: ^25.0.0`；新增 `scripts/check-externals.mjs` 并接入 `artifact-gate.sh`，校验「产物外置依赖 ⊆ package.json 声明面」 |
| R18-5 | A5 | `src/scene3d/components/mt-scene-editor.vue` 显式 import `sidebar-controls.css` 与 `theme-bridge.css` 并补容器钩子类（`right-panel`/`panel-content`/`edit3d-toolbar`）；修复 `sidebar-controls.css:3` 注释内 `*/` 提前闭合的语法告警。**视觉变更（有意）**：3D 编辑器右侧面板与底栏接入 `--hmi-*`/`--el-*` 主题令牌，滑块控制色不再硬编码 |
| R18-6 | A6 | `src/assets/css-vars.css`：`#mt-edit.dark` 下 `.el-button`/`.el-card`/`.el-empty` 三处深色覆盖补 `:not([data-hmi-theme="host"])`，受控宿主主题下不再越权覆写 |
| R18-7 | A7 | `src/scene3d/scene-doc.ts`：`isSceneDoc` 拒绝 `meta: null` 与数组 `meta` |
| R18-8 | A10 | `src/scene3d/viewer-effects.ts`（新）+ `mt-scene-viewer.vue`：抽出 `applyBindingEffect`，`label` 经 `labelManager.createLabel/updateLabel` 落地、`animationSpeed` 经 `animationManager.setAnimationSpeed` 落地，缺管理器时诚实返回 `false`；+6 条单测 |

- **验证**：purity ✅ / typecheck 两遍 0 / 单测 44 文件 404/404 / build 0 告警 / `artifact-gate.sh --no-build` 全绿。

### 批次 R19：审查 B 类架构债 P1——3D 出口与纯度收口（v0.11.0，2026-12-03）

范围 = 审查报告 B 类中「高收益、低风险」的内核批（方案经用户确认：按方案执行 P1）。含 **1 处破坏性
出口变更**（`./3d` 不再导出 `DBManager`，故升 minor）与 **1 个新发现的功能 BUG 修复**（资产图元拖放）。
每条动工前都对当前代码重新取证，方案里有 4 处描述与实际不符，已按实际情况处理并在下文注明。

| # | 来源 | 改动 |
|---|---|---|
| R19-1 | **BUG**（复核 M1 时发现，此前审查漏判） | vendor `Viewport.vue` 的资产对象工厂声明在 `onMounted` 回调**内部**，而拖放处理 `onDrop` 在 setup 作用域——词法上取不到 → **拖入资产图元直接 `ReferenceError`**（v0.10.6 消费仓 e2e 实测 `buildPartObjects is not defined`；自 B2 起即坏，此前无任何用例覆盖该路径）。修复：工厂抽到内核 `src/scene3d/part-factory.ts`（`createPartFactory(THREE)`：three 构造面的结构化最小面，**不新增依赖**——备选 `@types/three` 会连带拉进 rapier3d/fflate/meshoptimizer 等仅类型用途的包；序号按工厂实例递增，与原 per-Viewport 语义一致），Viewport 在 setup 作用域经 import 取用。+6 条单测 |
| R19-2 | M2 | `src/scene3d/3d.ts`：**移除 `DBManager` 导出**（上游 Meteor 自带后端客户端，外部零消费；移除后被 tree-shaking 摇掉，产物不再含上游后端地址 `localhost:3001`）；**新增导出** `docToUpstream`、`applyBindingEffect`（及 `UpstreamSceneData` / `ViewerSceneManagerLike` 等类型）——宿主自装配运行页时复用，消费仓不再各留一份 |
| R19-3 | M4 | vendor `TileMapManager.js` 不再内置上游作者的天地图 token（缺省空串 + `setToken()`）。**只清 token 不够**：`update()` 每帧扫视锥内瓦片、失败即出缓存下帧重试，无密钥 = 对瓦片服务热重试——故同时加「无密钥直接返回（零请求）」守卫；`SceneManager.setTileMapToken()`（管理器已存在则就地更新，底图请求缺密钥只 warn 一次）；注入通道 `SceneRuntime.tileMapToken` + `MtSceneEditor` 新 prop `tile-map-token`（缺省 `''`）。**行为变更（有意）**：GIS 底图需宿主注入自己的密钥；当前无消费方使用 GIS（v2 仅 `gisConfig: null`）。+4 条单测 |
| R19-4 | M3 | `sceneService.js`：文案与注释去掉宿主/后端名（封面报错改为「内核未提供场景封面存储能力…」），删除 5 个零引用的上游同名 stub（方案原文只要求改文案；核对后 stub 无人引用，一并删）；删除零引用的本地替换 `editor/config.js`（唯一含 `import.meta.env` 的文件，零 importer——方案原文是「去掉残留」，实际整文件是死代码）；`LibraryPanel.vue` 两处与代码不符的 PATCH-06 注释改正（`Industrial:` → `Asset:`、数据来源）；`Toolbar.vue` 清除无效选项 `stripBindings: true` 与过时注释（PATCH-04 早已撤销该开关，`saveScene` 只读 `allowIncomplete`） |
| R19-5 | A3 更正 | `scripts/core-purity.mjs` 的 `VENDOR_IO_EXEMPT` **移除 2 条多余豁免**（`editor/config.js`、`editor/services/sceneService.js`）。R18-3 登记这 5 条时依据的是一份含「rs-iot 字样」规则的试跑，而正式规则集并不命中这两个文件——多余豁免会掩盖这些文件里将来真实引入的违禁代码。逐项复核（换一个不在豁免表内的 key 重新扫描）：保留的 3 条确属必要（`DBManager.js` 5 处 / `loadScene.js` 1 处 / `basis_transcoder.js` 2 处） |
| R19-6 | M6 | `package.json` `exports` 显式声明 `./dist/hmi-core.css`；`artifact-gate.sh` 新增 7 条（3D 样式产物的声明/存在/内容；3D 出口不导出 `DBManager`、产物无上游后端地址、导出 `docToUpstream`+`applyBindingEffect`、不含内置瓦片密钥——4 条出口检查已在 v0.10.6 旧产物上验证全红）；删除孤立入口 `src/scene3d/index.ts`（零引用、未在 exports 声明）；`*.vue` 全局声明去重为单一来源 `src/env.d.ts`——方案原文是「删重复的 vue-shim」，实际该文件只有第一个块重复，另两个 vendor JS 模块声明仍在用，故只删重复块并修正 `tsconfig.strict.json` 的 include（原写的根 `env.d.ts` 并不存在） |
| R19-7 | M3 | `PATCHES.md` **按对上游 `5ca4b84` 的实际 diff 重写**（逐文件比对，不凭注释推断）：补丁 PATCH-01~08（方案原文只要求改 02/05/06 三行；实际 01/03 的描述也与代码有出入，一并校正；新增 PATCH-08 瓦片密钥）、原样带入文件清单、本地替换/新增表（修正 spark 桩路径、删除 config 行）、已知边界（`window.editor` 总线 / 保存桥模块单例 / pinia store id `'editor'`） |

- **验证**：purity ✅ / typecheck 两遍 0 / 单测 46 文件 414/414（+10）/ build 0 告警 / 主产物
  （`hmi-core.{es,umd}.js`、`style.css`、`packs/industry.js`、`index.d.ts`）逐字节未变 / A–F 8/8。
  `dist/hmi-core.css` 的唯一差异是 `Viewport.vue` 的 scoped 哈希（源码变更所致，无视觉变化）。
  产物门禁新增 7 条全绿；提交前唯一红项是 §5 版本纪律（HEAD 仍挂 v0.10.6 tag，属发版中间态）。
- **消费侧回归**（本地覆盖新产物，跑完恢复 node_modules）：新增 `e2e/scene3d-part-drop.spec.ts`
  PD-1——v0.10.6 红（页面错误 `buildPartObjects is not defined`、场景树 101→101）→ 新产物绿
  （场景树 +6 子件、零脚本错误、保存后库里 objects +6 且 bid 互不相同）；既有 3D e2e 保持绿
  （往返 6 / 组态 11 / 视觉 6）。见 v2 仓。
- **升级须知**：`./3d` 的 `DBManager` 导出已移除——如有消费方自行 `new DBManager()` 打 Meteor 后端，
  v0.11.0 起需自备（内核走注入式 `SceneStoreAdapter`）；需要 GIS 底图的宿主传 `tile-map-token`。
- **未改（在册）**：`window.editor` 总线（P3，决定不替换，已在 PATCHES.md 登记为已知边界）；
  `MtSceneViewer` 定位（P2）；pinia store id / 保存桥模块单例 / `three >=0.150` 过宽的 peer 范围（M5）；
  内核非 vendor 代码注释里以宿主/后端名举例的说明文字（纯注释，不影响耦合）。

### 批次 R20：label 绑定位置兼容对象形（v0.11.1，2026-12-03）

- **现象**：`label` 绑定的 `config.position` 若是对象形 `{x,y,z}`，`evalBinding` 输出 `position: undefined`，
  落地层只能回退到对象自身位置——数值牌挂错地方。现有数据全是对象形：只读清点 rs-iot 的 7 个场景，
  10 条 label 绑定的 `config.position` **10/10 为对象形**（hmi-studio 绑定面板写入的形状）。
- **根因**：`evalBinding` 只认元组形（`Array.isArray(pos) ? pos : undefined`）。R18-8（A10）只让落地层
  `applyBindingEffect` 兼容了两种形状，求值层在它之前就把对象形丢了——那一批没做完的一半。
  此前 v2 运行页用的是自己的一份 `applyBinding`（直接读对象形），所以消费侧没暴露；
  R19-2 之后 v2 要复用内核路径，做等价性比对时才发现。
- R20-1 | `src/scene3d/position.ts`（新，**内部工具、不从 `./3d` 导出**，故本次为 patch）：
  `toPositionTuple(p)`——元组形 / 对象形都归一为 `[x,y,z]`，非法输入（非数值/缺轴/NaN）返回 `undefined`。
- R20-2 | `src/scene3d/runtime.ts`：`evalBinding` 的 label 分支改用它；`viewer-effects.ts` 的本地转换
  删除、改用同一函数（求值层与落地层共用一处判定，不再两套规则）。
- **验证**：`tests/scene3d-runtime.test.ts` +3（修复前 2 红：`expected undefined to deeply equal [1.5, 2, -3]`、
  `[1, NaN, 3]` 未被拒绝）；`tests/scene3d-viewer-effects.test.ts` +1（配置位置优先于对象位置）；
  typecheck 两遍 0 / 单测 46 文件 418/418 / build 0 告警 / `dist/scene3d/3d.d.ts` 无 `toPositionTuple`
  （公开面未扩大）。消费侧回归见 v2 仓（`adapter/bindings.test.ts` 的对象形位置用例：v0.11.0 红 → v0.11.1 绿）。

### 批次 R21：深度审查修复 + 3D 架构债 P2/P3（v0.12.0，2026-12-03）

**A. 审查修复（6 项）**

| # | 位置 | 改动 |
|---|---|---|
| R21-1 | `mt-scene-editor.vue` | `sceneId` prop 切换时重置 `dirty`/`conflict` 并重载语义文档（此前只有 `<Viewport :key>` 重新挂载，壳层 `doc` 残留旧场景 → 保存会把旧 bindings 写进新场景） |
| R21-2 | `doc-merge.ts` / `runtime-context.ts` / `Viewport.vue` / `mt-scene-editor.vue` | 乐观锁冲突回调 `onConflict` 贯通到桥：vendor 工具栏 💾 撞 409 也立即停壳层自动保存并通知宿主；`persist()` 成功后返回桥里的**真实**服务端版本（此前硬编码 `-1`） |
| R21-3 | `mt-scene-editor.vue` | 卸载时 `setSceneServiceBridge(null)`，不再让模块级单例持有已卸载组件闭包 |
| R21-4 | `mt-scene-viewer.vue` | `setDocument` / 卸载时清空 `createdLabels`（换文档后同名 binding 不会误走 `updateLabel` 跳过 `createLabel`） |
| R21-5 | `doc-merge.ts` | `canonicalJson` 数组分支把 `undefined` 规范为 `'null'`（与 `JSON.stringify` 往返一致，稀疏数组不误判脏） |
| R21-6 | v2 `Scene3DHost.vue` | `watch(sceneId)` + 并发序号守卫重判 v1/v2，子视图 `:key="sceneId"`（同路由切场景不再停留在旧场景） |

**B. P2——3D 运行壳统一与加载通道收敛**

- R21-7 | **P2-1** | v2 `Scene3DRunView.vue` 改消费内核 `MtSceneViewer`（唯一运行壳）：`MtSceneViewer` 新增可选 `doc` prop
  （宿主已加载则跳过内部 GET）与 `loaded` / `load-error` 事件（宿主据此装配 SceneManager）；运行页不再自己 GET，
  由分派页 `Scene3DHost` 把已取回的文档经 `initial-doc` 传入（编辑器/运行页实测各 **1 次 GET**）。
  删除宿主 `adapter/bindings.applyPointToBindings`（含 WeakMap 标签集合）与内核未被消费的 `setPrioByDev`
  （内核 3 色默认与宿主 5 档告警色板不等价）；点位落地统一走 `viewer.setObjectField`。
- R21-8 | **P2-2** | `doc-merge.ts` 新增 `onLoaded(sceneId, doc, version)`、`SceneRuntime.onDocLoaded`、`Viewport` 透传：
  vendor `loadScene` 成为唯一 GET 通道，`MtSceneEditor` 不再自己 `adapter.load`——消除同一场景首次挂载两次 GET。
- R21-13 | vendor `Toolbar.vue`（PATCH-03 补充） | 409 分支 `return`，不再弹第二条告警：提示由壳层
  `MtSceneEditor.onConflict` 统一发出（存储桥已回调）；修复前 e2e RT-4 出现两条相同 warning（strict mode 冲突）。
- R21-9 | **P2-3** | v2 `RsIotSceneAdapter.load`：404 返回 `null`（契约的「不存在」分支），其它错误照常抛。

**C. P3——边界与门禁**

- R21-10 | **P3-1** | `src/scene3d/editor-bus.ts`（新）：`window.editor` 总线的内核 typed 访问器（`getEditorBus()`，只声明用到的字段、未装配返回 null）；
  `MtSceneEditor` 3 处强转改走它；总线仍由 vendor 写入，边界登记在 architecture §5 / PATCHES.md「已知边界」。
- R21-11 | **P3-2** | `tsconfig.strict.json` 纳入 `src/scene3d/**/*.vue`（3D 自研组件层严格检查；0 错误）。收敛顺序与剩余阶段登记在 architecture §6。
- R21-12 | **P3-3** | `SceneRuntime.saveThumbnail` + `MtSceneEditor` `thumbnail-store` prop：场景封面存储成为宿主注入点，
  `sceneService.uploadSceneThumbnail` 委派给它；未注入仍显式报错（不谎报成功）。

**验证（v0.12.0 发版前）**

- `hmi-core`：typecheck 两遍 0（第二遍含 3D `.vue`）；单测 47 文件 **424/424**（新增 doc-merge onLoaded/冲突回调/undefined 签名、
  thumbnail 委派共 5 条）；build 0 告警；`npm run gate` 静态项全绿（唯一红项 = `dist/` 新鲜度，因本批改动尚未提交，
  按 §4.1 dist 须与源码同批提交）。
- `hmi-studio-v2`（升级到 `#v0.12.0` 后验证；tag commit `0f5e4b8`）：
  typecheck 0；单测 **834/834**；build 通过；**Playwright e2e 58/58**（含 RT-4 冲突单提示、3D 组态 11 项、往返 6 项、
  拖放 PD-1、视觉一致性 6 项）；临时探针实测编辑器/运行页首次挂载各 **1 次场景 GET**（探针用后即删）；
  rs-iot `e2e-v2-*` 零残留（screens 28 / scenes 7，与跑前一致）。
- **升级须知**：`MtSceneViewer` 新增 `doc` prop 与 `loaded`/`load-error` 事件、`SceneRuntime.saveThumbnail`、
  `MtSceneEditor` 的 `thumbnail-store`——均为可选新增，旧消费方零改动；`setPrioByDev` 已移除（内核 3 色默认，
  宿主告警色板应在应用层实现）。


### 批次 R22：R-P2 动画 / timer / model 的编辑器 UI 支撑（v0.13.0，2026-12-03）

引擎与 JSON 契约在 v0.4.0 已就绪（B2 帧动画 / E1 timer 动作 / E2 model 子画面），本批补右侧属性面板入口，
此前只能改画面 JSON。**不改运行时语义**：Preview 侧既有消费链路（AnimationRunner / runPenActions /
model-render）原样。

| # | 位置 | 改动 |
|---|---|---|
| R22-1 | `src/components/mt-edit/animations-edit.ts`（新） | 帧动画纯函数层：`createAnimation/createFrame`、`nextAnimationName`、`sanitizeAnimations`（严格：去空名/重名加后缀/next 链校验/属性白名单/数值夹取）、`normalizeAnimationsForEdit`（宽松：保留半成品）、`toggleFrameProperty/setFrameProperty` |
| R22-2 | `src/components/mt-edit/components/layout/right-aside/select-item-animate-setting/select-item-animations-setting.vue`（新） | 帧动画面板：动画列表（名称/循环次数/衔接动画）+ 帧列表（时长/缓动/6 属性开关与目标值）；编辑用宽松归一，历史快照不被污染 |
| R22-3 | `src/components/mt-edit/actions-edit.ts`（新） | 动作表纯函数层：8 类型 `createAction`、`sanitizeAction/sanitizeActions`（严格：必填校验、timer 子序列禁嵌套、timeout 仅非注册型）、`normalizeActionsForEdit`（宽松）、`moveAction`、`coerceValue` |
| R22-4 | `src/components/mt-edit/components/layout/right-aside/action-sequence-editor.vue`（新） | 声明式动作编辑器（自递归）：类型选择 + 按类型字段（target/setProps/js/emit params/timer 周期+模式+子序列/延迟）；子编辑器禁用 timer/clearTimer |
| R22-5 | `select-item-event-setting/index.vue` | 每个图元事件下新增「动作表（按序执行，可配定时器）」分区（与旧式 `event.action` 并存） |
| R22-6 | `select-item-setting.vue` | 「配置」tab 增加「帧动画（关键帧）」与「子画面（model）」（后者仅 `type==='model'`）；原「动画配置」标题改为「动画配置（CSS）」以区分 |
| R22-7 | `src/components/mt-edit/model-edit.ts`（新） + `select-item-model-setting.vue`（新） | 子画面 JSON 解析（整份画面 / `{json:[]}` / 裸 items，非法输入显式报错）、画布尺寸、子图元数、文件导入/清空 |
| R22-8 | `store/config.ts` + `layout/main-panel/index.vue` | 左面板内置「子画面」拖入项（`sys-model`）：拖入即建 model 图元（默认 400×300、空子画面） |
| R22-9 | `layout/left-aside/index.vue` | 拖拽项加稳定 `data-item-id`（宿主 e2e 定位用；无行为变化） |
| R22-10 | `store/types.ts` | `IDoneJson` 补 `model_json?: {canvasCfg,gridCfg,json}`（运行时早已消费，类型此前只挂 ConfigItem） |

**验证（v0.13.0 发版前，v2 侧为本地覆盖 dist）**

- `hmi-core`：typecheck 两遍 0；单测 **51 文件 448/448**（+24：三个纯函数层 19 条 + 面板挂载冒烟 5 条，
  覆盖「添加帧动画写回」「model 面板应用 JSON」「动作表删除写回」「timer 子序列渲染」）；build 0 告警。
- `hmi-studio-v2`（本地覆盖新 dist）：typecheck 0；单测 834/834；build 通过；**e2e 60/60**
  （新增 `e2e/rp2-panels.spec.ts` 2 项：帧动画落库、model 面板落库）。
- **未覆盖（在册）**：页面级 `eventList` 的动作表 UI（页级事件仍走 JSON）；model 子画面的可视化子编辑（当前导入/粘贴 JSON）。
- **升级须知**：左面板系统组新增「子画面」项（`sys-model`）——宿主若按项数/索引定位系统组件需改用 `data-item-id`；
  其余为纯新增面板，无 API 破坏。

### 批次 R23：P3 收口——严格类型全仓化（v0.13.0，2026-12-03）

目标：`tsconfig.strict.json` 从「自研目录」扩到**全仓 src + tests**（含 2D 派生层与 vendor 之外的
一切 `.vue`），把 architecture §6 的收敛表走完。探针先分清了两类债务：
**strictNullChecks 层 0 错误**（派生层实际是 lint 债务不是类型债务），真正要清的是 src 侧 41 处
未用 import/局部 + tests 侧 11 处（`noUnusedLocals/noUnusedParameters`）+ 1 处真实类型错。
（计数按 diff 复核更正于 R24-6：此处原写「41 处 / 16 个文件」，未计入 tests 侧。）

| # | 位置 | 改动 |
|---|---|---|
| R23-1 | `layout/left-aside/index.vue:246` | **真实类型错**（strict 下才暴露）：`active_names = ref([])` 推成 `Ref<never[]>`，`collapse_model.set(v: string[])` 赋值必红 → `ref<string[]>([])`。运行时行为不变（本来就只放 string） |
| R23-2 | 11 个派生层文件（src 侧） | 未用 import/局部清理 41 处（全部为**未用**，逐一 grep 复核后才删）：kv-vue（EP 表格组件与 PropType，模板是原生 table）、drag-canvas（props 变量名）、draw-line-render/line-render（grid_align_size、getRealityXY 等 5 个 utils 与 reactive）、render-core（reactive）、left-aside（SvgAnalysis；handleCheckChange 第三参改 `_indeterminate`——el-tree 回调签名占位）、main-panel（`_e`/`_item` 前缀化）、page-setting/event-setting（ElInput）、props-setting/select-item-setting（EP 组件 import 收敛到实际使用集） |
| R23-3 | `mt-preview/index.vue` + `tests/preview-lifecycle-regressions.test.ts` | `setItemAttrByIDAsync` 原为**注释声称供宿主、实际从未暴露**的死代码（Chesterton：不删——改为接入 `defineExpose`，名正言顺成为实例面 API），+1 条行为回归（同步读旧值、推进定时器后才写入；与 M4 的 window 同步句柄互不干扰） |
| R23-4 | `tsconfig.strict.json` | include 扩为 `src/**/*.{ts,vue}` + `tests/**/*.ts`；**vendor 保持排除**（§5 升级重放纪律）。主 tsconfig 不动（构建转译用，strict 二遍把关） |
| R23-5 | `tests/shims.d.ts`（新） | 测试消费面的 ambient 声明：`scripts/fuxa-lib.mjs`/`svg-rewrite.mjs`/`core-purity.mjs`（构建工具不补发布 d.ts）与 vendor `TileMapManager.js`（PATCH-08 测试构造面），消严格程序 TS7016 |
| R23-6 | 10 个测试文件 | strict 下的输入修正：未用 import/局部删除；`exports.test.ts` 的 `_` 断言常量改 `export const`（编译期断言仍生效）；`symbol-pack` 的 `f3!`（已有 toBeDefined 前置）；`local-file-storage` 回调补参数类型 |

**验证（v0.13.0 发版前）**

- `npm run typecheck` → 两遍 0（第二遍现为全仓严格程序：src+tests，vendor 排除）
- `npm test` → 51 文件 **449/449**（+1：setItemAttrByIDAsync 行为回归）
- `npm run build` → exit 0（dts 阶段 `custom-svg-render` 的 3 条 TS2339 为**既有**现象：
  vite-plugin-dts 诊断不阻断构建，v0.11.x 各次构建日志中同样存在；主程序与严格程序均不含它们——
  该文件走 `*.vue` shim 的 `defineAsyncComponent` 分支在 dts 独立程序里的推导差异，登记在此不扩面处理）
- `npm run smoke:umd`（借 v2 的 playwright：`PW_BASE=…`）→ **3/3**
- A–F 双跑探针 `l5-probe.mjs`（maotu alias 兼容）→ **8/8**

**升级须知**：`MtPreview` 实例 expose 面新增 `setItemAttrByIDAsync`（纯增）；其余为清理与门禁，无 API 破坏。

### 批次 R24：P3 深度审查修复（v0.13.0，2026-12-03）

审查对象 = R23 与 v0.12.0 的 P3 三项。清理部分无误（删除项经 PascalCase / kebab-case 双向核对、
抑制注释 0、严格程序文件集只少 10 个 vendor `.vue`）；修的是审查发现的 2 中 + 4 低。

| # | 位置 | 改动 |
|---|---|---|
| R24-1 | `mt-preview/index.vue` + `tests/preview-lifecycle-regressions.test.ts` | **M1** `setItemAttrByIDAsync` 补装载代次守卫：调用时记下 `loadGeneration`，回调里「已卸载 / 代次已变」即丢弃（与 mounted 页级事件的 N1/N2 同规矩）。审查探针实证修复前的行为：排队后同 tick 卸载 → 旧画面页级脚本仍执行 1 次、值仍写入；排队后同 tick 换文档 → 新文档页级事件被触发 1 次、旧值覆盖新装载值。+3 条回归（卸载后不执行 / 换文档后不落到新文档 / 文档未变照常延迟写入），先红后绿 |
| R24-2 | `package.json`（`scripts.build`） | **M2** `build` 接入严格遍。此前严格遍只在手动 `npm run typecheck` 时执行——`gate` 调的 `build` 只跑宽松遍，仓内无 CI / git hook。负向验证：仅违反 strict 的文件让 `npm run build` exit 2，不进入 vite 构建 |
| R24-3 | `tests/shims.d.ts` | **L2** `TileMapManager` 只保留测试用到的成员：删去真实类里不存在的 `visible`、未用的 `zoom` / `updateMap`（其第二参原写 `force`，实为 `clippingEnabled`）；`minTile` / `maxTile` 改 `… \| undefined`（构造时不初始化） |
| R24-4 | `tsconfig.json` / `tsconfig.strict.json` | **L3** 删去零匹配的 `exclude: src/**/__tests__/*`（上游 0.3.1 遗留）——此前放进该目录的文件两遍都不查。负向验证：该目录下的未用变量现在被严格遍抓到（TS6133） |
| R24-5 | `scripts/check-dts-diagnostics.mjs`（新）+ `artifact-gate.sh` 第 1 步 + `tests/gate-dts-diagnostics.test.ts`（新，5 条） | **L4** dts 阶段诊断绊线：vite-plugin-dts 的诊断不阻断构建，此前无门禁接住；已知基线（`custom-svg-render` 的 TS2339）之外的任何 `error TS` 判红。端到端负向验证：假 `npm` 替身产出含基线外错误的日志 → gate exit 1 |
| R24-6 | `AGENTS.md` §4 / `docs/roadmap.md` / `docs/architecture.md` §6 / 本文件 R23 | **L1** 文档漂移：「自研目录 strict」→ 全仓、build / gate 的步骤说明、R23-2 计数更正 |

**验证（v0.13.0 发版前；v2 侧为本地覆盖 dist）**

- `hmi-core`：`npm run typecheck` 两遍 0（宽松 9.0s + 严格 10.3s）；单测 52 文件 **457/457**（+8）；
  `npm run gate` 静态项全绿 + 新增绊线项 ✅（真实构建日志：基线 3 条、基线外 0 条），唯一红项 = dist 新鲜度（本批未提交）；
  UMD 冒烟 3/3；A–F 探针 8/8。
- `hmi-studio-v2`（本地覆盖新 dist）：typecheck 0；单测 834/834；build 通过；**e2e 60/60**（空闲机器）。
  **第一次全量跑 58/60**——`batch-f` 的「拖入后保存」与「动力与辅件拖入」两条失败，当时与 v2 的
  typecheck / 单测 / build、UMD 冒烟并行执行；同机空闲后单独跑该 spec 5/5、全量重跑 60/60，两条在套件
  相同位置通过 → 判定为负载 flake，非回归。**在册**：`batch-f` 的拖拽 / 保存等待用例对机器负载敏感，
  e2e 不得与构建类任务并行。rs-iot `e2e-v2-*` 零残留（screens 28）。
- 附带：`style.css` 随 `mt-preview/index.vue` 源码变化而变（Vue 作用域 ID `data-v-*` 由路径 + 源码哈希得出），
  非样式内容变化。

**升级须知**：`setItemAttrByIDAsync` 语义明确——排队后若实例卸载或文档被重新装载，该次写入丢弃；
v0.12.0 未暴露该 API，无兼容影响。`npm run build` 自此含严格遍（约 +10s）。

**v0.13.0 发版验证**（tag commit `2f24de9`，2026-12-03）

- `hmi-core`：提交并打 tag 后 `npm run gate` **64 项全绿**（重建 dist 与提交逐字节一致；tag 与版本一致）。
- `hmi-studio-v2` 升级到 `#v0.13.0`（commit `7a51d27`）：lock 解析 `2f24de9` = tag 提交；安装产物与本仓 `dist/`
  逐字节一致；typecheck 0；单测 834/834；build 通过；**e2e 60/60**（空闲机器）；rs-iot `e2e-v2-*` 零残留。

### 批次 R25：宿主集成出口——MtEdit 选中态上报（v0.14.0，2026-12-03）

背景：hmi-studio-v2 接入 AI 助手后，需要把「用户正在改哪个图元」作为上下文带给模型。而 `MtEdit` 此前
只 `defineExpose` 了 `setImportJson`，emits 里没有选中事件——选中态在内部 `globalStore.selected_items_id`
（不导出）。旁证：hmi-studio 的 `setAgentPageSelection` 在两个仓里都只有预埋、从未有生产调用者。

| # | 位置 | 改动 |
|---|---|---|
| R25-1 | `src/components/mt-edit/index.vue` | 新增 emit `onSelectionChange(ids: string[])`：浅 watch `globalStore.selected_items_id` 上报（该 store 每次选中/清空都整体替换数组）。**只在变化时触发**（不 initial emit）；换文档重置选中并上报空数组，宿主据此清掉上一画面的选中上下文。不改内核选中逻辑 |
| R25-2 | `tests/editor-selection-event.test.ts`（新） | 4 条：单选上报、清空上报空数组、多选保序、换文档重置并上报空数组 |
| R25-3 | `docs/architecture.md` §3 | 注入点表补 `onSelectionChange` 一行（宿主可读的选中态事件） |

**验证（v0.14.0 发版前）**

- `npm run typecheck` 两遍 0；`npm test` **53 文件 461/461**（+4）；`npm run build` / `gate` 全绿（含 dist 与 tag 一致）。

**升级须知**：emit 为纯增，旧宿主零改动；消费方需在模板上写 `@on-selection-change`（与既有
`@on-save-click` 等命名一致）。

**v0.14.0 发版验证**（tag commit `66a40d1`，2026-12-03）

- `hmi-core`：提交并打 tag 后 `npm run gate` **64 项全绿**；UMD 冒烟 3/3。
- `hmi-studio-v2` 升级到 `#v0.14.0`（commit `17d5349`）：lock 解析 `66a40d1` = tag 提交；安装产物与本仓
  `dist/` 逐字节一致；typecheck 0；单测 868/868；build 通过；**e2e 67/67**（新增 AI 面板 7 项，含
  「编辑器选中图元进入 AI 上下文」——即本出口的首个消费方）；rs-iot `e2e-v2-*` 零残留。

### 批次 R26：3D 选中态上报（v0.15.0，2026-12-03）

背景：AI 助手支持 3D 组态需要「用户正在改哪个 3D 对象」。2D 已在 v0.14.0 有 `MtEdit.onSelectionChange`；
3D 侧 `MtSceneEditor` 内部早已计算 `selectedBid`（vendor `editorStore.selectedObject.userData.bid`），
但从未上报，宿主拿不到。

| # | 位置 | 改动 |
|---|---|---|
| R26-1 | `src/scene3d/components/mt-scene-editor.vue` | 新增 emit `onSelectionChange(bid: string)`：`watch(selectedBid)` 上报，未选中为 `''`。只上报，不改内核选中逻辑 |
| R26-2 | `docs/architecture.md` §3 | 注入点表补 3D 一行（与 2D `MtEdit` 同义） |

**验证（v0.15.0 发版前）**

- `npm run typecheck` 两遍 0；`npm test` 53 文件 461/461（组件级 emit 需挂 vendor 编辑器，jsdom 不可行——
  由 v2 的 3D 页 e2e 覆盖端到端）；`npm run gate` 全绿（含 dist 与 tag 一致）。

**升级须知**：emit 为纯增，旧宿主零改动；消费方写 `@on-selection-change`。

**v0.15.0 发版验证**（tag commit `b7c2485`，2026-12-03）

- `hmi-core`：提交并打 tag 后 `npm run gate` **64 项全绿**。
- `hmi-studio-v2` 升级到 `#v0.15.0`（commit `7e46ef1`）：lock 解析 `b7c2485` = tag 提交；typecheck 0；
  单测 869/869；build 通过；**e2e 69/69**（新增 3D 上下文 2 项：`/view3d`、`/edit3d` 的模式/场景名/分组
  精确断言——本出口的首个消费方）；rs-iot screens 28 / scenes 7，`e2e-v2-*` 零残留。
