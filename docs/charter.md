# hmi-core 章程与风险登记

> 工程模板沿用 `hmi-studio/docs/plans/2026-11-26-3d-editor-meteor-implementation-plan.md` §6.1 / §13.7，
> 并结合本次自研目标调整。

## 1. 目标与硬约束

**一句话**：在 maotu 0.6.5 兼容 API 下，由团队自主演进一个 Web 组态基础库。

硬约束（带实测数字）：
- **C1 兼容**：hmi-studio 29 个 import 文件零改动；A–F 探针 8/8。
- **C2 授权**：只从 LGPL 0.3.1 派生；0.6.x 反编译产物零入库。
- **C3 可控**：单一公共出口 `src/index.ts`；新增能力必须登记导出面单测。

## 2. 证据基线（实测，非自述）

| 结论 | 证据 |
|---|---|
| 0.6.x 无公开源码、无 sourcemap | `maotu-reverse/report/maotu-0.6.6-beta.3-reverse.md` §1 |
| 0.3.1 有 75 模块 / ~9,800 行可用骨架 | `maotu-reverse/work/upstream/0.3.1/src/` |
| 0.6.x 增量 37 模块（30 事件流） | `maotu-reverse/maps/api-surface-diff.json` |
| 0.6.x 有 10 条实现缺陷 | `maotu-reverse/report/l6-implementation-notes.md` D-1~D-10 |
| hmi-studio 把 maotu 当数据管线内核 | `hmi-studio/src/views/ViewView.vue:182,287` 等 |
| 3D 侧数据面已有可复用语义层 | `hmi-studio/src/modules3d/adapter/bindings.ts` 等 |

## 3. 内核选型三方案对比

| 方案 | 能否打补丁 | 构建链 | 离线构建 | 许可 | 结论 |
|---|---|---|---|---|---|
| **LGPL 0.3.1 fork**（选用） | 能（自有仓） | 统一 Vite/TS | 能 | 须保留版权+改动登记 | ✅ 选用 |
| Clean-room 自研 | 能 | 统一 | 能 | 自由 | 周期过长，P1 可逐步clean-room 化 |
| 继续闭源 maotu | 不能 | 外部 | 依赖 npm | 商业分发负债 | ❌ |

## 4. 风险登记（风险 / 等级 / 应对）

| 风险 | 等级 | 应对 |
|---|---|---|
| LGPL 合规误判 | 高 | `CHANGES.md` 逐条登记；商用分发前法务确认 |
| 0.3.1 继承债务（57 处 any / 1282 行巨文件 / 无有效测试） | 中 | P0 单测兜住归一化面；后续逐步收敛 |
| hmi-studio e2e 大量依赖 maotu 内部 DOM | 中高 | 四层兼容；e2e 全套不改选择器作为验收判据 |
| 上游（我们现在）单人维护 | 中 | P0 起就按团队规范（唯一出口/单测/门禁） |
| 2D/3D 数据面漂移 | 中 | 共用层下沉 lib，定义 `targetRef` 统一抽象 |
| 0.6.x 反编译内容误入库 | 高 | AGENTS.md 红线 + `git ls-files` 门禁 |

## 5. 分期与停止点

- **P0**：兼容骨架 + 归一化 + binds + 双跑 → **已完成，停，等验收**
- **P1**：事件流（修正版）/ 设备绑定 / model+组合 / hmi-studio 切换 → 单独立项
- 每期"步骤→验证"，出口门禁不通过不进下一期。

## 6. 待决事项

| 事项 | 建议 | 阻塞期 |
|---|---|---|
| LGPL 商用合规 | 法务确认（本仓理解非法律意见） | 正式对外分发前 |
| hmi-studio 切换时机 | P1 事件流完成后 | P1 |
| 是否 clean-room 化扩展模块 | 团队决定 | P1+ |

## 7. 不在范围

不改 hmi-studio 现有依赖、不引入 x6 三件套、不碰 0.6.x 反编译产物、不实现 30 个事件流模块（P1）。

## 8. 架构决策登记

| 日期 | 决策 | 依据 |
|---|---|---|
| 2026-11-30 | LGPL fork 0.3.1 作为骨架 | 上游 LICENSE + README 明确可链接商用 |
| 2026-11-30 | 保持 maotu 四层兼容 | hmi-studio 迁移面分析（29 import / 7 生成器 / e2e 选择器） |
| 2026-11-30 | 数据面共用 2D/3D 抽象 | 3D design.md:637 五通路结论 |
| 2026-11-30 | 事件流推到 P1 | 避免 P0 引入 x6 重依赖 |
