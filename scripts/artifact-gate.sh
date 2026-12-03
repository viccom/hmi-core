#!/usr/bin/env bash
# 构建产物门禁（审查 review-2026-12-01 M7 重写）
#
# 旧版的判别力不足：只断言产物「存在且含某些字符串」，发现不了「产物过期」与「产物内容错」
# ——v0.5.0 带着已知渲染缺陷 7 项全绿；v0.6.0 之后 7 个修复提交漏了重建 dist 也照样通过。
#
# 新版顺序（任一步失败即退出非零）：
#   1. 构建（dist 必须是本次源码构建出来的，不接受"上次留下的产物"；含两遍 typecheck）
#      + dts 阶段诊断绊线：vite-plugin-dts 的诊断不阻断构建，基线外的 error TS 在这里判红
#   2. 新鲜度：构建后 dist 与工作树逐字节一致（提交前若没同步 dist，这里就红）
#   3. 产物形态：文件齐备、ES/UMD 外置框架运行时、无第二份 Vue、样式与 sprite 就位
#   4. 体积预算：超过即红（防止第二份运行时或死依赖再次被打进来）
#   5. 版本纪律：package-lock 与 package.json 一致；HEAD 正好打在本版本 tag 上时两者必须一致
#      （tag 与版本不一致会让 npm 判依赖边 INVALID → EALLOWGIT）
#
# 用法：
#   scripts/artifact-gate.sh              # 构建 + 全部门禁
#   scripts/artifact-gate.sh --no-build   # 跳过构建（仅用于确认「当前 dist 与源码一致」的复核）
set -uo pipefail
cd "$(dirname "$0")/.."

DO_BUILD=1
for arg in "$@"; do
  case "$arg" in
    --no-build) DO_BUILD=0 ;;
    -h|--help) sed -n '2,20p' "$0"; exit 0 ;;
    *) echo "未知参数: $arg（支持 --no-build）" >&2; exit 2 ;;
  esac
done

fail=0
ok()  { echo "  ✅ $1"; }
bad() { echo "  ❌ $1"; fail=1; }
# check <说明> <命令...>
check() { local desc="$1"; shift; if "$@" >/dev/null 2>&1; then ok "$desc"; else bad "$desc"; fi; }

VERSION=$(node -p "require('./package.json').version")
ES=dist/hmi-core.es.js
UMD=dist/hmi-core.umd.js
CSS=dist/style.css
DTS=dist/index.d.ts

# ── 0. 纯净度（五问 A5：先于构建，秒级失败） ─────────────────────
echo "=== 0. core 纯净度（五问）==="
if node scripts/core-purity.mjs; then
  ok "五问扫描零违规（Q1/Q2/Q4/Q5）"
else
  bad "core 纯净度违规（见上）——先清违规再谈构建"
  echo; echo "=== 产物门禁失败 ==="; exit 1
fi

# ── 1. 构建 ─────────────────────────────────────────────────────
echo "=== 1. 构建（版本 $VERSION）==="
if [ "$DO_BUILD" -eq 1 ]; then
  if npm run -s build > /tmp/hmi-core-artifact-gate-build.log 2>&1; then
    ok "npm run build（两遍 typecheck + lib 构建）"
    # dts 阶段诊断绊线（P3 深度审查 L4）：vite-plugin-dts 的类型诊断只打印、不阻断构建——
    # 这条信号此前没有任何门禁接住。基线只有 custom-svg-render 的 TS2339（CHANGES R23），
    # 基线之外的 error TS 在这里判红并打印原文。
    if node scripts/check-dts-diagnostics.mjs /tmp/hmi-core-artifact-gate-build.log > /tmp/hmi-core-artifact-gate-dts-diag.txt 2>&1; then
      ok "dts 阶段无基线外的 TS 诊断（$(head -1 /tmp/hmi-core-artifact-gate-dts-diag.txt)）"
    else
      bad "dts 阶段出现基线外的 TS 诊断（vite-plugin-dts 不阻断构建，不查就会静默发布）："
      sed 's/^/      /' /tmp/hmi-core-artifact-gate-dts-diag.txt
    fi
  else
    bad "npm run build 失败，后续断言不再可信——构建输出末尾："
    tail -25 /tmp/hmi-core-artifact-gate-build.log | sed 's/^/      /'
    echo; echo "=== 产物门禁失败 ==="; exit 1
  fi
else
  echo "  ⏭  跳过构建（--no-build）：产物按现状校验"
fi

# ── 2. 新鲜度 ───────────────────────────────────────────────────
echo "=== 2. dist 新鲜度（构建产物与工作树一致）==="
if [ "$DO_BUILD" -eq 0 ]; then
  # 不重建就无从判断产物是否过期：构建后 dist 有无变化才是判据。
  # 这里明说跳过，避免"跑过了门禁"被误读成"产物是新的"。
  echo "  ⏭  跳过（--no-build）：未重建，无法判断 dist 是否过期；正式门禁请不带 --no-build"
elif ! git rev-parse --git-dir >/dev/null 2>&1; then
  echo "  ⏭  非 git 工作树，跳过新鲜度检查"
else
  dirty=$(git status --porcelain -- dist/ 2>/dev/null)
  if [ -z "$dirty" ]; then
    ok "dist/ 与源码同步（构建后无产物改动）"
  else
    bad "dist/ 与源码不同步——构建后产物有改动，说明提交的 dist 是过期的（AGENTS §4.1：dist 必须与源码同批提交）："
    echo "$dirty" | sed 's/^/      /'
    echo "      处理：git add dist/ 纳入同一提交；若产物变化不是本次源码改动带来的，先查原因"
  fi
fi

# ── 3. 产物形态 ─────────────────────────────────────────────────
echo "=== 3. 产物形态 ==="
for f in "$ES" "$UMD" "$CSS" "$DTS"; do
  if [ -f "$f" ]; then ok "$f 存在（$(du -h "$f" | cut -f1)）"; else bad "$f 缺失"; fi
done

# exports 映射：宿主按 "@iotgit/hmi-core" 与 ".../dist/style.css" 消费，两处都不能丢
check "package.json exports 声明了 dist/style.css" \
  node -e "process.exit(require('./package.json').exports['./dist/style.css'] ? 0 : 1)"
check "package.json exports 根入口指向 dist/index.d.ts" \
  node -e "process.exit(require('./package.json').exports['.'].types === './dist/index.d.ts' ? 0 : 1)"
check "产物外置依赖 ⊆ package.json 声明面（审查 A4）" \
  node scripts/check-externals.mjs

# 3D 样式产物（审查 B 类 P1，2026-12-03）：./3d 组件的样式打进独立的 dist/hmi-core.css，
# 宿主须与 style.css 一起引入（v2 main.ts）——此前未在 exports 显式声明、门禁也不查，丢了没人发现。
check "package.json exports 显式声明 dist/hmi-core.css（3D 样式产物）" \
  node -e "process.exit(require('./package.json').exports['./dist/hmi-core.css'] === './dist/hmi-core.css' ? 0 : 1)"
if [ -f dist/hmi-core.css ]; then ok "dist/hmi-core.css 存在（$(du -h dist/hmi-core.css | cut -f1)）"; else bad "dist/hmi-core.css 缺失"; fi
check "dist/hmi-core.css 含 3D 壳层样式与 C2 控件/主题桥（.mt-scene-editor / .right-panel）" \
  node -e "const s=require('fs').readFileSync('dist/hmi-core.css','utf8'); process.exit(s.includes('mt-scene-editor') && s.includes('right-panel') ? 0 : 1)"

if [ -f "$ES" ]; then
  # ES 产物：框架运行时必须是外置 import，而不是被打进来
  for pkg in vue element-plus "@vueuse/core" "vue/server-renderer"; do
    if grep -qE "^import [^;]*from ?\"$pkg\";" "$ES"; then
      ok "ES 外置 $pkg（顶层 import）"
    else
      bad "ES 未外置 $pkg——应出现在顶层 import 而非被打进产物"
    fi
  done

  # 第二份 Vue 运行时的指纹：版本串与内部标记（审查 H5）——ES 与 UMD 都查
  #（浏览器真正加载的是 UMD；H5 的崩溃正是 UMD 路径暴露的）
  vue_ver=$(node -p "require('vue/package.json').version")
  for f in "$ES" "$UMD"; do
    [ -f "$f" ] || continue
    tag=$(basename "$f")
    n_ver=$(grep -o "\"$vue_ver\"" "$f" | wc -l | tr -d ' ')
    n_mark=$(grep -o '__v_isRef' "$f" | wc -l | tr -d ' ')
    n_env=$(grep -o 'process\.env\.NODE_ENV' "$f" | wc -l | tr -d ' ')
    [ "$n_ver" -eq 0 ] && ok "$tag 无 Vue 版本串 \"$vue_ver\"" || bad "$tag 含 $n_ver 处 Vue 版本串（第二份运行时）"
    [ "$n_mark" -eq 0 ] && ok "$tag 无 __v_isRef" || bad "$tag 含 $n_mark 处 __v_isRef（第二份运行时）"
    [ "$n_env" -eq 0 ] && ok "$tag 无未替换的 process.env.NODE_ENV" || bad "$tag 含 $n_env 处 process.env.NODE_ENV"
  done

  # M11（第二次审查）：ace 的 `?url` 资源会以 base64 内联（Vite 库模式强制），
  # 实测 8 段 ≈1155KB（占 ES 的 49%）。外置需宿主配合（ace 无 ESM 入口 / 库模式不落盘），
  # 故本轮保留内联，但用上限锁住，防止继续膨胀。
  n_b64=$(grep -o 'data:text/javascript;base64,' "$ES" | wc -l | tr -d ' ')
  b64_len=$(grep -o 'data:text/javascript;base64,[A-Za-z0-9+/=]*' "$ES" | wc -c | tr -d ' ')
  b64_kb=$((b64_len / 1024))
  [ "$b64_kb" -le 1300 ] && ok "base64 内联资源 $n_b64 段 / ${b64_kb}KB ≤ 1300KB" \
    || bad "base64 内联资源 ${b64_kb}KB 超出上限 1300KB（新增了内联资源？）"

  # UMD：同一份外置清单必须映射到全局名
  if [ -f "$UMD" ]; then
    # 形参名会被压缩（ns→U），按「实参里的 .Vue / .ElementPlus …」断言
    for g in Vue ElementPlus VueUse VueServerRenderer; do
      if grep -qE "\.${g}[,)]" "$UMD"; then ok "UMD globals 含 .$g"; else bad "UMD globals 缺 .$g（宿主 <script> 加载会拿到 undefined）"; fi
    done
  fi

  n_sym=$(grep -o '<symbol' "$ES" | wc -l | tr -d ' ')
  [ "$n_sym" -gt 30 ] && ok "SVG sprite：$n_sym 个 symbol（>30）" || bad "SVG sprite 仅 $n_sym 个"

  grep -q "npmjs.com/package/maotu" "$ES" && ok "footer npm 锚点保留（e2e w7 依赖）" \
    || bad "footer npm 锚点缺失（e2e w7 依赖）"
fi

if [ -f "$CSS" ]; then
  for cls in 'display:flex' 'items-center' 'w-200px' 'break-words' 'myDarkBgColor'; do
    n=$(grep -c "$cls" "$CSS" || true)
    [ "${n:-0}" -gt 0 ] && ok "UnoCSS 原子类：$cls" || bad "UnoCSS 原子类缺失：$cls"
  done
  # M11：本库样式不应再含全量 Element Plus 主题（EP 是 peerDependency，由宿主引入）。
  # 注意不能用 .el-button 之类选择器判断——本库自己有 #mt-edit.dark .el-button 深色覆盖；
  # 用 EP 主题自己的变量定义作指纹（只有全量 EP 主题才会定义它们）。
  n_ep=0
  for marker in '--el-color-primary:#409eff' '--el-font-size-base:' '--el-border-radius-base:'; do
    n=$(grep -c -- "$marker" "$CSS" || true)
    n_ep=$((n_ep + ${n:-0}))
  done
  [ "$n_ep" -eq 0 ] && ok "样式不含全量 EP 主题（EP 由宿主引入）" \
    || bad "样式含 $n_ep 处 EP 主题变量定义——EP CSS 又被副作用导入了"
fi

# ── 3.5 入口分离（五问 A1：默认出口不得夹带行业资产） ──────────
echo "=== 3.5 入口分离（packs/industry 子入口） ==="
check "dist/packs/industry.js 存在（子入口产物）" test -s dist/packs/industry.js
check "dist/packs/industry.d.ts 存在（子入口类型）" test -s dist/packs/industry.d.ts
check "package.json exports 声明 ./packs/industry" \
  node -e "process.exit(require('./package.json').exports['./packs/industry'] ? 0 : 1)"
if [ -f "$ES" ]; then
  for f in "$ES" "$UMD" "$DTS"; do
    [ -f "$f" ] || continue
    tag=$(basename "$f")
    if grep -qE "procEquipmentPackItems|pidInstrumentPackItems|SYMBOL_PACK_TOTAL" "$f"; then
      bad "$tag 仍含行业包符号（应从默认出口移除，只留在 packs 子入口）"
    else
      ok "$tag 无行业包符号（默认出口干净）"
    fi
  done
  # 行业数据指纹：主产物不应再被打进 142 图元的 SVG/中文名
  if grep -q "离心泵" "$ES"; then bad "ES 仍内联行业图元数据（离心泵）"; else ok "ES 无行业图元数据内联"; fi
  if grep -q "离心泵" dist/packs/industry.js 2>/dev/null; then ok "packs 子入口含行业数据（离心泵）"; else bad "packs 子入口缺行业数据"; fi
fi

# ── 3.6 3D 子入口（里程碑 B2）──────────────────────────────────
echo "=== 3.6 3D 子入口（./3d）==="
check "dist/3d/hmi-3d.js 存在（3D 子入口产物）" test -s dist/3d/hmi-3d.js
check "package.json exports 声明 ./3d" \
  node -e "process.exit(require('./package.json').exports['./3d'] ? 0 : 1)"
if [ -f "$ES" ]; then
  # 2D 消费者零负担：主 bundle 不得内联 three 运行时（three 是 3D 子入口的 optional peer）
  if grep -q "THREE.WebGLRenderer" "$ES"; then bad "主 ES 产物含 three 运行时（应只在 ./3d）"; else ok "主 ES 无 three 运行时"; fi
  if grep -q "THREE.WebGLRenderer" "$UMD"; then bad "主 UMD 产物含 three 运行时"; else ok "主 UMD 无 three 运行时"; fi
  if grep -q "THREE.WebGLRenderer" dist/3d/hmi-3d.js 2>/dev/null; then ok "3D 子入口含 three 引用"; else bad "3D 子入口缺 three 引用（外置失效？）"; fi
  # 3D 子入口外置面：vue/three/pinia 顶层 import（宿主提供）。
  # import 不必在物理行首（tree-shaking 后前序语句同段）；按「from "pkg"」存在性断言。
  for pkg in "vue" "three" "pinia"; do
    if grep -q "from \"$pkg\"" "dist/3d/hmi-3d.js"; then ok "3D 外置 $pkg"; else bad "3D 未外置 $pkg"; fi
  done
fi

# 3D 出口面（审查 B 类 P1，2026-12-03）：
# - 上游后端客户端 DBManager 不再从 ./3d 导出，且其代码不得残留在产物里（地址指纹 localhost:3001）
# - 宿主自装配运行页要复用的内核逻辑必须在出口上（否则消费仓又会复制一份）
# - vendor 里不得内置瓦片服务密钥（上游写死了作者的天地图 token）
check "3D 子入口不导出 DBManager（上游后端客户端；存储面是注入式 SceneStoreAdapter）" \
  node -e "const s=require('fs').readFileSync('dist/3d/hmi-3d.js','utf8'); process.exit(/[A-Za-z0-9_$]+ as DBManager\b/.test(s) ? 1 : 0)"
check "3D 子入口产物不含上游后端客户端代码（localhost:3001 指纹）" \
  node -e "const s=require('fs').readFileSync('dist/3d/hmi-3d.js','utf8'); process.exit(s.includes('localhost:3001') ? 1 : 0)"
check "3D 子入口导出 docToUpstream 与 applyBindingEffect（宿主自装配运行页复用）" \
  node -e "const s=require('fs').readFileSync('dist/3d/hmi-3d.js','utf8'); process.exit(/[A-Za-z0-9_$]+ as docToUpstream\b/.test(s) && /[A-Za-z0-9_$]+ as applyBindingEffect\b/.test(s) ? 0 : 1)"
check "3D 子入口不含内置瓦片密钥（token 类标识 = 32 位十六进制字面量）" \
  node -e "const s=require('fs').readFileSync('dist/3d/hmi-3d.js','utf8'); process.exit(/\b(?:token|tk|key)\w*\s*[:=]\s*['\"][0-9a-f]{32}['\"]/i.test(s) ? 1 : 0)"

# ── 4. 体积预算 ─────────────────────────────────────────────────
echo "=== 4. 体积预算（超出说明有第二份运行时或死依赖被打进来）==="
budget() { # budget <文件> <上限字节> <说明>
  [ -f "$1" ] || return 0
  local size; size=$(stat -c %s "$1")
  if [ "$size" -le "$2" ]; then
    ok "$3：$((size / 1024))KB ≤ $(( $2 / 1024 ))KB"
  else
    bad "$3：$((size / 1024))KB 超出 $(( $2 / 1024 ))KB（查是否又把框架运行时/死依赖打进来了）"
  fi
}
budget "$ES" 2700000 "ES 产物（约 2.3MB；含 ace 内联资源≈1.15MB）"
budget "$UMD" 2400000 "UMD 产物（约 2.0MB）"
budget "$CSS" 200000 "样式产物（约 88KB）"
budget "dist/3d/hmi-3d.js" 2200000 "3D 子入口（约 1.4MB；three 外置后 vendor 引擎本体）"

# ── 5. 版本纪律 ─────────────────────────────────────────────────
echo "=== 5. 版本纪律 ==="
lock_ver=$(node -p "require('./package-lock.json').packages[''].version" 2>/dev/null || echo "")
[ "$lock_ver" = "$VERSION" ] && ok "package-lock 版本与 package.json 一致（$VERSION）" \
  || bad "package-lock 版本（$lock_ver）与 package.json（$VERSION）不一致——跑 npm install 更新 lock"

if git rev-parse --git-dir >/dev/null 2>&1; then
  head_tag=$(git tag --points-at HEAD 2>/dev/null | grep -E '^v[0-9]' | head -1)
  if [ -n "$head_tag" ]; then
    [ "$head_tag" = "v$VERSION" ] && ok "HEAD 上的 tag 与版本一致（$head_tag）" \
      || bad "HEAD 上的 tag 是 $head_tag，但版本是 $VERSION——tag 与版本不一致会让 npm 判依赖边 INVALID（EALLOWGIT）"
  else
    echo "  ⏭  HEAD 未打版本 tag（发版时再校验）"
  fi
fi

echo
if [ "$fail" -eq 0 ]; then echo "=== 产物门禁全部通过（版本 $VERSION）==="; else echo "=== 产物门禁失败 ==="; fi
exit $fail
