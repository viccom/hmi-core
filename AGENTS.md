# AGENTS.md —— hmi-core 工作区约定

自研 Web 组态基础库。派生自 maotu-webtopo 0.3.1（LGPL-3.0），目标是在保持
maotu 0.6.5 兼容 API 的前提下由团队自主演进。

---

## 1. 不可协商的底线

1. **许可证义务**：本仓 LGPL-3.0。保留上游 `LICENSE`；所有派生文件在 `CHANGES.md` 登记来源与改动；不声明对上游内容的版权。
2. **派生源唯一**：只能从 `maotu-reverse/work/upstream/0.3.1/` 迁入代码。
   **严禁**把 `maotu-reverse/work/l6/`（格式化 bundle）、任何 0.6.x 反编译内容复制进本仓。
3. **不碰兄弟仓**：本轮不改 hmi-studio / maotu-reverse 的任何已提交文件。
4. **不谎报**：门禁未跑就不说通过；失败/跳过/不可达必须说明。

---

## 2. 唯一出口

`src/index.ts` 是**唯一公共出口**。任何对 `src/components/**` 的直接 import
只允许在 `src/index.ts` 与 `src/components/**` 内部发生。
新增对外能力必须在该文件登记，并在 `tests/exports.test.ts` 加断言。

---

## 3. 兼容的四层契约（改任何一层都要跑 A–F 探针）

| 层 | 内容 | 验证 |
|---|---|---|
| 导出名 | 4 值 + 12 类型同 maotu | `tests/exports.test.ts` |
| 组件 API | `MtEdit`/`MtPreview` 的方法、事件、插槽 | A–F 探针 + hmi-studio 双跑 |
| done_json schema + 归一化 | props 描述符↔平面值、binds/triggers、CompareOperator | `tests/document.test.ts` |
| DOM/CSS | `#mtCanvasArea`/`#mt-edit`/`.break-words` 等锚点 | hmi-studio e2e（双跑阶段） |

---

## 4. 常用命令

```bash
npm install          # 本仓用 npm lock
npm run typecheck    # 全量 vue-tsc + 自研目录 strict（tsconfig.strict.json）两步
npm test             # vitest run
npm run build        # typecheck + vite build --mode lib（产出 dist/）
npm run gate         # 产物门禁：先构建，再查新鲜度/形态/第二份运行时/体积/版本纪律
npm run smoke:umd    # UMD <script> 加载冒烟（需 playwright；可用 PW_BASE 借用）

# 双跑对照（A–F 探针）
./node_modules/.bin/vite --config vite.verification.ts &     # :5293，把 maotu alias 到本仓
node ../maotu-reverse/e2e/l5-probe.mjs http://127.0.0.1:5293 hmi-core
```

**验收底线**：typecheck / test / gate / A–F 探针全绿；`git status` 无反编译产物。

**改完 `src/` 必须重建并提交 `dist/`**：`npm run gate` 会构建并检查新鲜度，
漏提交产物会直接失败（2026-12-01 曾有 7 个修复提交漏了重建 dist）。

### 4.1 发版约定（git 依赖形态，踩过的坑）

hmi-studio-v2 通过 `github:viccom/hmi-core#<tag>` 消费本仓，npm 12 对 git 依赖有
`allow-git` 门禁（消费者侧 `.npmrc` 设 `allow-git=root`）。**tag 与 `package.json`
的 `version` 必须一致**，否则 npm 判定该依赖边 INVALID → 报
`EALLOWGIT: Fetching non-root packages of type "git" have been disabled`。

发版步骤（缺一不可）：

```bash
# 1. 改 package.json 的 version（必须与 tag 一致）
# 2. 提交源码 + dist（dist/ 入库，git 依赖直接消费产物）
git add -A && git commit -m "..."
# 3. 打 tag（版本号与 package.json 一致）
git tag -a v<version> -m "..."
# 4. 推送 main 与 tag
git push origin main && git push origin v<version>
# 5. 消费者侧更新依赖版本号后 npm install 验证
```

**`dist/` 必须与源码同批提交**：git 依赖消费的是仓库里的 `dist/`，不重新构建。

---

## 5. 分期与停止点

- **P0（本轮）**：兼容骨架 + 归一化层 + binds 求值器 + 双跑对照。**完成即停**，等用户验收。
- **P1（后续立项）**：事件流插件（按 L6 缺陷清单做修正版）、设备绑定面板、model/reg-combin、hmi-studio 正式切换依赖。
- 不在范围：改 hmi-studio 现有依赖、引入 x6 三件套、重写 0.6.x 全量 UI。

---

## 6. 证据来源

逆向结论在 `/home/ncpe/iot-git/maotu-reverse/`（独立仓，只读参考）：
- `maps/field-gap-0.3.1-vs-0.6.6.json` —— 字段缺口
- `report/l6-implementation-notes.md` —— 实现级笔记与缺陷 D-1~D-10
- `docs/maotu-0.6.6-reverse-findings.md` —— 结论摘要
