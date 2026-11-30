#!/usr/bin/env bash
# 构建产物门禁（审查 review-2026-11-30 §7 门禁 4）：
# 断言 dist 产物含 UnoCSS 原子类、SVG sprite、类型声明与正确的 exports 形态。
# 任一断言失败即退出非零。
set -u
cd "$(dirname "$0")/.."
fail=0
check() { # check <说明> <实际命令>
  local desc="$1"; shift
  if "$@" >/dev/null 2>&1; then echo "  ✅ $desc"; else echo "  ❌ $desc"; fail=1; fi
}

echo "=== 构建产物门禁 ==="
[ -f dist/style.css ] || { echo "  ❌ dist/style.css 存在"; fail=1; }
[ -f dist/hmi-core.es.js ] || { echo "  ❌ dist/hmi-core.es.js 存在"; fail=1; }
[ -f dist/index.d.ts ] && echo "  ✅ d.ts 类型产物存在" || { echo "  ❌ d.ts 类型产物缺失"; fail=1; }

n_sym=$(grep -o '<symbol' dist/hmi-core.es.js 2>/dev/null | wc -l)
[ "$n_sym" -gt 30 ] && echo "  ✅ SVG sprite: $n_sym 个 symbol（>30）" || { echo "  ❌ SVG sprite 仅 $n_sym 个"; fail=1; }

for cls in 'display:flex' 'items-center' 'w-200px' 'break-words' 'myDarkBgColor'; do
  n=$(grep -c "$cls" dist/style.css 2>/dev/null || echo 0)
  [ "$n" -gt 0 ] && echo "  ✅ UnoCSS: $cls 命中" || { echo "  ❌ UnoCSS: $cls 缺失"; fail=1; }
done

grep -q "npmjs.com/package/maotu" dist/hmi-core.es.js && echo "  ✅ footer npm 锚点保留" || { echo "  ❌ footer npm 锚点缺失（e2e w7 依赖）"; fail=1; }

grep -q '"./dist/style.css"' package.json && grep -q '"\. /\*"\|"\.\/\*"' package.json 2>/dev/null
grep -q '"\./dist/style.css"' package.json && echo "  ✅ exports.style.css 声明" || { echo "  ❌ exports.style.css 缺失"; fail=1; }

echo
if [ "$fail" -eq 0 ]; then echo "=== 产物门禁全部通过 ==="; else echo "=== 产物门禁失败 ==="; fi
exit $fail
