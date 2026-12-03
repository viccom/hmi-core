# AGENTS.md —— hmi-core 工作区约定

**定位：2D + 3D 组态编辑器/查看器的通用核心设施**（行业无关、后端无关、宿主无关）。
派生自 maotu-webtopo 0.3.1（LGPL-3.0），在保持 maotu 0.6.5 兼容 API 的前提下由团队自主演进。
消费者：hmi-studio-v2 等「应用仓」——应用负责后端对接、行业资产、页面壳；内核只提供
编辑器/查看器/数据面/主题 token/注入式扩展点。

**边界判据（「五问」，准入 core 的硬约束，`npm run gate` 第 0 步自动执行）**——
以下任一为「是」的代码**不得**进入 `src/`（行业资产除外，见 §2 入口规则）：

1. 绑定具体后端/协议（rs-iot、SSE、MQTT、auth）？
2. 含行业词汇与行业语义（水表/锅炉/厂区/P1 告警/工艺设备…）？
3. 换一个行业或换一个后端时必须改这段代码？
4. 依赖应用生命周期（路由、登录、列表页、弹窗宿主）？
5. 做 IO（fetch / 存储 / 开窗）？

扫描器：`scripts/core-purity.mjs`（`npm run purity`）。白名单是显式清单（脚本头部），
新增条目 = 有意识扩大内核 IO 面，必须登记理由；行内豁免用 `/* purity-allow: <理由> */`。

---

## 1. 不可协商的底线

1. **许可证义务**：本仓 LGPL-3.0。保留上游 `LICENSE`；所有派生文件在 `CHANGES.md` 登记来源与改动；不声明对上游内容的版权。
2. **派生源唯一**：只能从 `maotu-reverse/work/upstream/0.3.1/` 迁入代码。
   **严禁**把 `maotu-reverse/work/l6/`（格式化 bundle）、任何 0.6.x 反编译内容复制进本仓。
3. **不碰兄弟仓**：不改 hmi-studio / maotu-reverse / rs-iot 的任何已提交文件。
4. **不谎报**：门禁未跑就不说通过；失败/跳过/不可达必须说明。
5. **五问即法律**：给内核加功能前先过五问；行业资产进 `packs/`，后端能力走注入接口（如 `localFileStorage`、`SceneStoreAdapter`），宿主特有 UI 留在应用仓。
6. **视觉变更必须出证据**：改 chrome 色/布局度量（`--hmi-*` token、壳层结构）属于产品视觉决策——双主题（light/dark）截图 + 像素采样验证进 `docs/plans/assets/`，并在 CHANGES 标注「有意变更」。教训（v0.9.3）：改 `uno.config` 等构建配置后必须 grep dist 验证编译产物，不能只信脚本改写成功。

---

## 2. 出口与子入口

| 入口 | 消费方式 | 内容 | 约束 |
|---|---|---|---|
| `@iotgit/hmi-core`（默认） | ES + UMD + `dist/style.css` | 编辑器/查看器/数据面/兼容层/注入点类型 | **零行业资产、零 IO**（白名单除外） |
| `@iotgit/hmi-core/packs/industry` | 仅 ES（`dist/packs/industry.js`） | 行业图元包（FUXA 112 + Consigne 30，MIT） | 纯数据、对内核只 `import type`、无样式副作用；**ESM-only，UMD `<script>` 不可用** |

- `src/index.ts` 是默认出口唯一文件；新增导出必须登记 `tests/exports.test.ts` 快照（增删都会红）。
- 默认出口**不得**出现行业符号——`tests/exports.test.ts` 有回归锁，`gate` §3.5 有产物级检查。
- 行业资产新增一个领域 = 新建 `src/packs/<领域>.ts` 子入口，不改默认出口。

---

## 3. 兼容的四层契约（改任何一层都要跑 A–F 探针）

| 层 | 内容 | 验证 |
|---|---|---|
| 导出名 | 4 值 + 12 类型同 maotu（行业包符号是本仓扩展，不在此契约内） | `tests/exports.test.ts` |
| 组件 API | `MtEdit`/`MtPreview` 的方法、事件、插槽；**新增 prop 必须默认值 = 旧行为** | A–F 探针 + 消费仓双跑 |
| done_json schema + 归一化 | props 描述符↔平面值、binds/triggers、CompareOperator | `tests/document.test.ts` |
| DOM/CSS | `#mtCanvasArea`/`#mt-edit`/`.break-words` 等锚点；`--hmi-*` 语义 token | 消费仓 e2e |

**注入点契约**（宿主可替换，内核不绑死）：`localFileStorage`（本地图库持久化）、
`groupLabels`（分组展示名）、`exposeGlobals`/`registerBuiltins`（宿主命名空间退出）、
`data-hmi-theme="host"`（宿主主题色板接管）。未来 3D：`SceneStoreAdapter` / `AssetLibrary` 同规。

**CSS 加载顺序契约**：宿主须在 `hmi-core/dist/style.css` **之后**加载自己的 `--hmi-*` 覆盖
（v2 的 theme-bridge 即此模式）——顺序颠倒宿主会被内核默认值压掉。

---

## 4. 常用命令

```bash
npm install          # 本仓用 npm lock
npm run purity       # 五问纯净度扫描（gate 第 0 步，可单独跑）
npm run typecheck    # 全量 vue-tsc + 全仓 strict（tsconfig.strict.json，vendor 除外）两步
npm test             # vitest run
npm run build        # purity + 两遍 typecheck（同上）+ 主构建 + packs / 3D 子构建（dist/ 三入口）
npm run gate         # 产物门禁：purity → 构建（含两遍 typecheck）+ dts 诊断绊线 → 新鲜度/形态/入口分离/体积/版本纪律
npm run smoke:umd    # UMD <script> 加载冒烟（需 playwright；可用 PW_BASE 借用）

# 双跑对照（A–F 探针）
./node_modules/.bin/vite --config vite.verification.ts &     # :5293，把 maotu alias 到本仓
node ../maotu-reverse/e2e/l5-probe.mjs http://127.0.0.1:5293 hmi-core
```

**验收底线**：typecheck / test / gate / A–F 探针全绿；`git status` 无反编译产物。

**改完 `src/` 必须重建并提交 `dist/`**：`npm run gate` 会构建并检查新鲜度，漏提交产物直接失败
（2026-12-01 曾有 7 个修复提交漏了重建 dist；v0.9.3 又因改构建配置未验证 dist 而重打 tag）。

### 4.1 发版约定（git 依赖形态，踩过的坑）

hmi-studio-v2 通过 `github:viccom/hmi-core#<tag>` 消费本仓。**tag 与 `package.json` 的
`version` 必须一致**，否则 npm 判依赖边 INVALID → `EALLOWGIT`。

发版步骤（缺一不可）：改 version → `git add -A && git commit`（**dist 与源码同批**）→
`git tag -a v<version>` → push main + tag → 消费仓升级验证。
**语义化版本**：默认出口增删公开符号 = minor 起步（v0.9.0 先例）；新 prop 带默认值 = patch。

**变卦重打 tag 的纪律**：tag 已推送后发现缺陷（v0.9.3 先例），若确认无消费者拉过旧 tag
才可 force-move，且 commit message 必须写明「补正」与原因；否则走新版本。

### 4.2 消费者联动

发布后**同批**升级 hmi-studio-v2（改依赖 → `npm_config_allow_git=all npm install` 刷 lock →
typecheck/test/build/e2e 全绿 → 提交推送）。core 的每一次发版都必须有消费侧回归记录，
否则视为未完成发版。

---

## 5. 测试与回归纪律

- 仓内测试是**行为断言**，不是实现快照；新增修复必须带「修复前红、修复后绿」的用例。
- 有区分性存疑时做**变异校验**（临时回退修复看测试是否变红），并把结论如实标注
  （v0.9.4 先例：H2 用例被证实无区分性，已在测试注释中声明）。
- 新 API 必须带三件套：实现 + 用例 + CHANGES 登记（R 批次表）。
- 深色/浅色双主题是**两个一等公民**：涉及颜色的改动双主题都要看。

---

## 6. 分期与停止点

- **里程碑 A（已完成，v0.9.0–v0.9.4）**：五问约束落地——A1 行业包出默认出口、
  A2 分组逻辑键/展示名分离、A3 持久化注入、A4 命名空间退出、A5 purity 门禁、A6 `--hmi-*` 语义 token。
- **里程碑 B（已完成，v0.10.0–v0.10.4）**：3D 内核化 `./3d` 子入口——契约
  （`SceneDoc`/`SceneStoreAdapter`/`AssetLibrary`/求值运行时，全注入零 IO）+ vendor 迁入
  （唯一副本，`window.__hmi3d`×3 与 vue-router×1 改 `SceneRuntimeContext` 注入）+
  `MtSceneEditor`/`MtSceneViewer` + gate §3.6。
- **里程碑 C（已完成，v0.10.5）**：视觉一致性收尾——3D 壳层度量对齐 2D、vendor 覆盖契约
  补齐、视口主题化（PATCH-07）。
- 契约权威快照：`docs/architecture.md`。
- 不在范围：事件流 x6 全量重写、0.6.x 全量 UI 复刻。

---

## 7. 证据来源

逆向结论在 `/home/ncpe/iot-git/maotu-reverse/`（独立仓，只读参考）：
- `maps/field-gap-0.3.1-vs-0.6.6.json` —— 字段缺口
- `report/l6-implementation-notes.md` —— 实现级笔记与缺陷 D-1~D-10
- `docs/maotu-0.6.6-reverse-findings.md` —— 结论摘要

方案与审查记录：`../hmi-studio-v2/docs/plans/2026-12-02-3d-2d-visual-coherence.md`
（五问定义、里程碑、R-1~R-6 已知边界）、本仓 `docs/review-2026-12-0*.md`（三轮审查 + 修复复核）。
