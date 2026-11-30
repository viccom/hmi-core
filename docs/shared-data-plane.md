# 2D/3D 共用数据面设计

> 依据：`hmi-studio/docs/plans/2026-11-26-3d-hmi-editor-design.md:623-637`
> 与 `.../3d-editor-plan-review.md:20-22`（五通路修正）。
> 本轮只出设计，代码下沉到 hmi-studio `src/lib/` 属后续立项。

## 1. 核心判断

3D 设计原文（design.md:637）：交互壳（物料/属性/撤销/场景树/视角）已够用，
"类似 2D 的低代码体验"缺口集中在**数据面：绑定 / 运行驱动 / 事件三块，无论选哪个候选都必须自研**。

系统级审查补充（plan-review.md:20-22）：实际是**五条通路**，不能只接第一条：

| # | 通路 | hmi-studio 现有实现 |
|---|---|---|
| 1 | SSE 实时值 | `src/lib/sse.ts` |
| 2 | 告警流 | `src/lib/alarms.ts` |
| 3 | 合成点位 | `src/lib/synthetic.ts` |
| 4 | 命令桥 | `src/lib/bridge.ts` |
| 5 | AI 页面上下文 | `src/lib/agent-context.ts` |

**2D 自研库恰好要做同样的事**——这不是重复劳动，而是一次投入两处受益。

## 2. 分层原则

```
┌─ 共用层（hmi-studio/src/lib/）────────────────────────┐
│  binds.ts / nav.ts / sse / alarms / synthetic /       │
│  bridge / agent-context / trigger-value / bi-contract │
│  → 纯逻辑：字段解析、订阅面计算、事件求值、目标引用    │
└────────────────────────────────────────────────────────┘
              ▲ import                    │ import
┌─────────────┴─────────────┐   ┌──────────┴──────────────┐
│ 2D 自研渲染 sink          │   │ 3D 渲染 sink            │
│ hmi-core 的 MtPreview：   │   │ RuntimeSceneManager：     │
│ setDevicePointByID /      │   │ findObjectByBid /         │
│ setItemAttrs → props 路径 │   │ highlight/label/anim     │
└───────────────────────────┘   └──────────────────────────┘
```

**硬边界**：共用层只放纯逻辑，不 import 任何渲染器；渲染 sink 各自实现。
证据：3D `src/modules3d/adapter/bindings.ts:60-66` 已定义 `RuntimeSceneManager`
窄接口刻意避免 import vendor 类型；`check-layers.mjs:60-63` 规定 module3d 只能依赖 lib 等。

## 3. 统一概念：targetRef

2D 与 3D 的绑定目标表达不同：

| | 2D（maotu/hmi-core） | 3D（Meteor） |
|---|---|---|
| 目标键 | `bind_id` + `bind_attr`（`props.fill.val`） | `bid`（场景对象 id） |
| 写入 | `setDevicePointByID` → 属性路径 | `applyBinding` → 材质/标签/动画 |

共用层应定义抽象的 `targetRef`：
```ts
type TargetRef =
  | { kind: '2d-prop'; pelId: string; path: string }   // → props.<key>.val
  | { kind: '3d-object'; bid: string; aspect: 'color'|'label'|'anim'|'visible' }
```
两侧各自映射到自己的 sink。这避免把 2D 的 props 路径概念泄漏给 3D，反之亦然。

## 4. 已可复用的 3D 逻辑（下沉到 lib 即可）

| 能力 | 3D 位置 | 复用方式 |
|---|---|---|
| 订阅面计算（只含被绑定字段、`__` 合成点排除） | `modules3d/adapter/bindings.ts:33-51` | 下沉为 `lib/bind-collect.ts` |
| 绑定/事件悬空校验 | `modules3d/adapter/binding-ops.ts:85-107` | 下沉为纯函数 |
| 事件动作解析（精确 targetBid > 兜底规则） | `modules3d/adapter/events.ts:24-34` | 与 2D trigger 求值合并 |
| 五通路接线 | `modules3d/views/Scene3DRunView.vue:31-36,93-126` | 抽成 `lib/runtime-plane.ts` 接线器 |
| 存储/乐观锁 | `modules3d/adapter/store-adapter.ts:57-105` | 通过注入 client 服务 2D/3D |

## 5. hmi-core 与共用层的关系

hmi-core 作为**库**不直接依赖 hmi-studio 的 `src/lib/`（反向依赖会破坏分层）。
正确做法：
1. hmi-core 定义**数据面契约**（本文件 §3 的 targetRef、binds/trigger 语义、五通路接口）；
2. hmi-studio 在接入层实现适配（把 `lib/*` 的共用逻辑接到 hmi-core 的 sink）；
3. 3D 侧继续用 `RuntimeSceneManager` 实现同一契约。

## 6. 本轮结论

- 文档化共用契约（本文件）——**已完成**。
- 代码下沉（把 3D 的纯逻辑移到 `src/lib/`）属 hmi-studio 侧改造，**不在 hmi-core P0 范围**。
- hmi-core 的 `data-plane/bindings.ts` 已按这套语义实现（bind_attr 直通 + trigger 求值 +
  CompareOperator 9 种），可作为 2D sink 的参考实现。
