/**
 * FUXA 工艺图元提取库（批次 F1/F2）
 *
 * 来源：frangoteam/FUXA（MIT License, Copyright (c) 2019-2025 frangoteam）
 * `client/src/assets/lib/svgeditor/shapes/proc-shapes.js` 的图元几何定义。
 * 提取的是**纯几何 path 数据**（FUXA 图元本身无描边色，仅个别 fill:'#000000'
 * 实心元素），不复制其 Angular 编辑器代码。许可登记见 CHANGES.md。
 *
 * F2 配色规则（COLOR_RULES）——取 HP-HMI 色板里语义正确的变量，保证在
 * 浅灰工业底（hmi-studio hp-hmi.ts bgL1 #F0F0F0）与深色演示底（#141414）均可见：
 *   - 描边：`var(--mt-hp-line,#8A939D)`（"静态线条/边框"）
 *   - `fill:'#000000'` 实心：`var(--mt-hp-static,#5B6570)`（"静态设备填充"；
 *     曾误映射 ink 文字色 #1F2328，深底上不可见——2026-11-30 渲染预览实证）
 *   - 其余任何硬色 fill → 清除（继承描边策略），保证零硬编码品牌色
 */

/** 解析 FUXA shapes 源码 → [{ name, elements:[{type, attr}] }]，跨包同名去重（取先出现者）
 *
 * 审查 M10：源是外部代码，解析失败必须**抛错**而不是少解析几个图元照常返回——
 * 生成器跑完就没人再看产物，静默少图元等于悄悄丢功能。
 */
export function parseShapes(src) {
  const out = []
  const seen = new Set()
  // 逐条目匹配：name: 'xxx' ... content: [ ... ]（宽松但按条目边界切）
  const entryRe = /name:\s*'([^']+)'\s*,\s*ico:\s*'[^']*'\s*,\s*content:\s*\[([\s\S]*?)\]\s*\}/g
  let m
  while ((m = entryRe.exec(src)) !== null) {
    const name = m[1]
    if (seen.has(name)) continue
    seen.add(name)
    const elements = []
    const elRe = /type:\s*'([a-z]+)'\s*,\s*attr:\s*\{([^}]*)\}/g
    let e
    while ((e = elRe.exec(m[2])) !== null) {
      const attr = {}
      // 键值对：key: 'value'（值均为字符串）
      const kvRe = /([a-zA-Z]+):\s*'([^']*)'/g
      let kv
      while ((kv = kvRe.exec(e[2])) !== null) attr[kv[1]] = kv[2]
      if (!Object.keys(attr).length) throw new Error(`图元 ${name} 的元素缺少 attr 内容：${e[0]}`)
      elements.push({ type: e[1], attr })
    }
    // 元素声明数 ≠ 成功解析数（如某条缺 attr）→ 抛错，不静默丢
    const declared = (m[2].match(/type:\s*'[a-z]+'/g) ?? []).length
    if (declared !== elements.length) {
      throw new Error(`图元 ${name} 的 content 有 ${declared} 个元素声明，只解析出 ${elements.length} 个（某条缺 attr？）：${m[2].slice(0, 160)}`)
    }
    out.push({ name, elements })
  }
  return out
}

// ── SVG path 语法解析（求真实包围盒）─────────────────────────────────────────
// 早期实现把 d 里所有数字同时计入 x/y（"保守超集"）：等于把每个图元强制算成方形
// （feeder3 几何 300×50 被算成 300×300 → 符号缩成一小条）。改为按语法分离 x/y，
// 同时保持"绝不裁剪"：贝塞尔取控制点凸包上界，弧取完整椭圆包围盒上界。

/** 各命令的参数个数 */
const ARG_COUNT = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 }

/** 弧命令里两个「标志位」参数的下标（取值 0/1，SVG 允许紧贴前一个数字写成 015 这种紧凑形式） */
const ARC_FLAG_INDEXES = [3, 4]

/**
 * 分词：命令字母 | 数字。返回 [{cmd, args:number[]}]（含隐式重复展开）
 *
 * 审查 M10：旧实现用一个大正则切 token，遇到紧凑弧参数（`A5 5 0 015 5`，SVG 语法允许
 * flag 不带分隔符）会把 `015` 当成一个数字 → 参数个数不足 → 整段弧被丢弃、包围盒算小。
 * 这里改为按 SVG 语法逐字符扫描：弧的两个 flag 是单字符 0/1。
 * 同时不再静默容忍坏输入：未知命令、参数不足、非有限数一律抛错。
 */
export function tokenizePath(d) {
  const s = String(d)
  const cmds = []
  let i = 0
  const isCmdChar = (c) => /[A-Za-z]/.test(c)
  const skipWs = () => {
    while (i < s.length && (s[i] === ',' || /\s/.test(s[i]))) i++
  }
  // 读一个数字（含符号、小数、指数）；返回 null 表示此处不是数字
  const readNumber = () => {
    const start = i
    if (s[i] === '+' || s[i] === '-') i++
    let digits = 0
    while (i < s.length && /\d/.test(s[i])) { i++; digits++ }
    if (s[i] === '.') {
      i++
      while (i < s.length && /\d/.test(s[i])) { i++; digits++ }
    }
    if (digits === 0) { i = start; return null }
    if (s[i] === 'e' || s[i] === 'E') {
      const save = i
      i++
      if (s[i] === '+' || s[i] === '-') i++
      let expDigits = 0
      while (i < s.length && /\d/.test(s[i])) { i++; expDigits++ }
      if (expDigits === 0) i = save
    }
    const raw = s.slice(start, i)
    const n = Number(raw)
    if (!Number.isFinite(n)) throw new Error(`path 参数不是有限数：${raw}`)
    return n
  }
  // 读一个弧 flag：单个 0/1 字符
  const readFlag = () => {
    const c = s[i]
    if (c !== '0' && c !== '1') throw new Error(`弧 flag 参数非法（应为 0 或 1）：${c ?? 'EOF'}`)
    i++
    return c === '1' ? 1 : 0
  }
  const readArgs = (up, cmd) => {
    const n = ARG_COUNT[up]
    const args = []
    for (let k = 0; k < n; k++) {
      skipWs()
      const v = up === 'A' && ARC_FLAG_INDEXES.includes(k) ? readFlag() : readNumber()
      if (v === null) throw new Error(`path 命令 ${cmd} 参数不足（需要 ${n} 个，第 ${k + 1} 个缺失）`)
      args.push(v)
    }
    return args
  }
  while (i < s.length) {
    skipWs()
    if (i >= s.length) break
    const t = s[i]
    if (!isCmdChar(t)) throw new Error(`path 中出现无法识别的字符：${t}（位置 ${i}）`)
    i++
    const up = t.toUpperCase()
    if (ARG_COUNT[up] === undefined) throw new Error(`path 中出现未知命令：${t}`)
    if (ARG_COUNT[up] === 0) { cmds.push({ cmd: t, args: [] }); continue }
    cmds.push({ cmd: t, args: readArgs(up, t) })
    // 隐式重复：后续裸数字沿用同一命令（M → L）
    for (;;) {
      skipWs()
      if (i >= s.length || isCmdChar(s[i])) break
      const repeatCmd = up === 'M' ? (t === 'M' ? 'L' : 'l') : t
      cmds.push({ cmd: repeatCmd, args: readArgs(up, repeatCmd) })
    }
  }
  return cmds
}

/**
 * 弧 → 完整椭圆的轴对齐包围盒（SVG F.6.5 端点参数化转圆心）。
 * 椭圆包围盒 ⊇ 弧，故为安全上界；整圆（两段弧）时即精确值。
 */
function addArcEllipseBBox(add, x1, y1, rx, ry, phiDeg, largeArc, sweep, x2, y2) {
  add(x2, y2)
  if (x1 === x2 && y1 === y2) return // 端点重合 = 空弧（规范语义）
  rx = Math.abs(rx); ry = Math.abs(ry)
  if (rx === 0 || ry === 0) return // 退化为直线（端点已计入）
  const phi = (phiDeg * Math.PI) / 180
  const cosP = Math.cos(phi), sinP = Math.sin(phi)
  const dx2 = (x1 - x2) / 2, dy2 = (y1 - y2) / 2
  const x1p = cosP * dx2 + sinP * dy2
  const y1p = -sinP * dx2 + cosP * dy2
  const lambda = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry)
  if (lambda > 1) { const s = Math.sqrt(lambda); rx *= s; ry *= s } // 半径过小 → 放大
  const numer = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p
  const denom = rx * rx * y1p * y1p + ry * ry * x1p * x1p
  const coef = denom > 0 ? (largeArc === sweep ? -1 : 1) * Math.sqrt(Math.max(0, numer) / denom) : 0
  const cxp = (coef * rx * y1p) / ry
  const cyp = (-coef * ry * x1p) / rx
  const cx = cosP * cxp - sinP * cyp + (x1 + x2) / 2
  const cy = sinP * cxp + cosP * cyp + (y1 + y2) / 2
  const halfW = Math.sqrt((rx * cosP) ** 2 + (ry * sinP) ** 2)
  const halfH = Math.sqrt((rx * sinP) ** 2 + (ry * cosP) ** 2)
  add(cx - halfW, cy - halfH)
  add(cx + halfW, cy + halfH)
}

/** 单条 path 的包围盒（绝对/相对命令、隐式重复、贝塞尔凸包上界、弧椭圆上界） */
export function pathBBox(d) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
  const add = (x, y) => {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return
    if (x < minX) minX = x; if (x > maxX) maxX = x
    if (y < minY) minY = y; if (y > maxY) maxY = y
  }
  let cx = 0, cy = 0, sx = 0, sy = 0 // 当前点 / 子路径起点
  let lastCtrl = null // 上一曲线命令的第二控制点（S/T 反射用）
  for (const { cmd, args } of tokenizePath(d)) {
    const up = cmd.toUpperCase()
    const rel = cmd !== up
    const ox = rel ? cx : 0, oy = rel ? cy : 0
    if (up !== 'M' && up !== 'Z') add(cx, cy)
    switch (up) {
      case 'M':
        cx = args[0] + ox; cy = args[1] + oy; sx = cx; sy = cy; add(cx, cy); lastCtrl = null
        break
      case 'L':
        cx = args[0] + ox; cy = args[1] + oy; add(cx, cy); lastCtrl = null
        break
      case 'H': cx = args[0] + ox; add(cx, cy); lastCtrl = null; break
      case 'V': cy = args[0] + oy; add(cx, cy); lastCtrl = null; break
      case 'C': {
        add(args[0] + ox, args[1] + oy); add(args[2] + ox, args[3] + oy)
        lastCtrl = [args[2] + ox, args[3] + oy]
        cx = args[4] + ox; cy = args[5] + oy; add(cx, cy)
        break
      }
      case 'S': {
        // 第一控制点 = 上一 C/S 第二控制点关于当前点的反射；无前驱则为当前点
        const c1 = lastCtrl ? [2 * cx - lastCtrl[0], 2 * cy - lastCtrl[1]] : [cx, cy]
        add(c1[0], c1[1]); add(args[0] + ox, args[1] + oy)
        lastCtrl = [args[0] + ox, args[1] + oy]
        cx = args[2] + ox; cy = args[3] + oy; add(cx, cy)
        break
      }
      case 'Q': {
        add(args[0] + ox, args[1] + oy)
        lastCtrl = [args[0] + ox, args[1] + oy]
        cx = args[2] + ox; cy = args[3] + oy; add(cx, cy)
        break
      }
      case 'T': {
        const c1 = lastCtrl ? [2 * cx - lastCtrl[0], 2 * cy - lastCtrl[1]] : [cx, cy]
        add(c1[0], c1[1])
        cx = args[0] + ox; cy = args[1] + oy; add(cx, cy)
        lastCtrl = c1
        break
      }
      case 'A': {
        const x2 = args[5] + ox, y2 = args[6] + oy
        addArcEllipseBBox(add, cx, cy, args[0], args[1], args[2], !!args[3], !!args[4], x2, y2)
        cx = x2; cy = y2; lastCtrl = null
        break
      }
      case 'Z':
        cx = sx; cy = sy; lastCtrl = null
        break
    }
  }
  if (!Number.isFinite(minX)) return null
  return { minX, minY, maxX, maxY }
}

/**
 * 从几何元素推 bbox：path 按 pathBBox；ellipse 用 cx±rx / cy±ry。
 * 分离 x/y 值域（真实比例），且各类曲线均取上界保证不裁剪。
 */
export function computeBbox(shape) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
  const absorb = (b) => {
    if (b.minX < minX) minX = b.minX; if (b.maxX > maxX) maxX = b.maxX
    if (b.minY < minY) minY = b.minY; if (b.maxY > maxY) maxY = b.maxY
  }
  for (const el of shape.elements) {
    if (el.type === 'path' && el.attr.d) {
      const b = pathBBox(el.attr.d)
      if (b) absorb(b)
    } else if (el.type === 'ellipse') {
      const cx = parseFloat(el.attr.cx), cy = parseFloat(el.attr.cy)
      // 审查 M10：负半径取绝对值（否则 cx-rx 会算到另一侧，包围盒错位）
      const rx = Math.abs(parseFloat(el.attr.rx ?? 0)), ry = Math.abs(parseFloat(el.attr.ry ?? 0))
      if (Number.isFinite(cx) && Number.isFinite(cy) && Number.isFinite(rx) && Number.isFinite(ry)) {
        absorb({ minX: cx - rx, maxX: cx + rx, minY: cy - ry, maxY: cy + ry })
      }
    } else if (el.type === 'path') {
      throw new Error(`图元 ${shape.name} 的 path 元素缺少 d 属性`)
    } else {
      // 审查 M10：此前静默忽略未知元素（bbox 可能只剩别的元素 → 比例错）
      throw new Error(`computeBbox：图元 ${shape.name} 含未处理的元素类型 ${el.type}`)
    }
  }
  if (!Number.isFinite(minX)) return { minX: 0, minY: 0, maxX: 40, maxY: 40 }
  return { minX, minY, maxX, maxY }
}

/** F2 配色规则 */
export const COLOR_RULES = {
  /** 硬色 fill → 变量引用；非黑硬色返回 null（清除）。 */
  resolve(fill) {
    if (!fill) return null
    if (fill === '#000000' || fill === '#000') return 'var(--mt-hp-static,#5B6570)'
    return null
  },
}

const round3 = (n) => Math.round(n * 1000) / 1000

/** 允许出现在 symbol 元素上的属性键白名单（审查 M10：源是外部数据，不把任意键写进 SVG） */
const ALLOWED_ATTRS = new Set([
  'd', 'cx', 'cy', 'rx', 'ry', 'r', 'x', 'y', 'x1', 'y1', 'x2', 'y2',
  'width', 'height', 'points', 'fill', 'stroke', 'stroke-width',
  'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'fill-rule', 'clip-rule',
  'transform', 'opacity', 'fill-opacity', 'stroke-opacity',
])

/** 允许生成的元素类型（FUXA 源里实际出现的是 path / ellipse） */
const ALLOWED_ELEMENTS = new Set(['path', 'ellipse', 'circle', 'line', 'rect', 'polyline', 'polygon', 'text', 'g'])

/** XML 属性值转义（审查 M10：此前原样拼接，值里有 & < > " 就产出非法 XML） */
const xmlEscape = (v) =>
  String(v)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

/**
 * 生成 `<symbol>` SVG 字符串。
 * opts: { id, strokeVar, strokeWidth?（缺省 = min(w,h)/20，使不同原生栅格的图元视觉重量一致） }
 * viewBox 由真实 bbox 计算，四周留 pad = max(1, strokeWidth/2 + 0.5)（半笔宽防裁切）。
 */
export function toSymbolStr(shape, opts = {}) {
  const { id, strokeVar = 'var(--mt-hp-line,#8A939D)' } = opts
  if (!id) throw new Error('toSymbolStr：缺少 id')
  const bbox = computeBbox(shape)
  const w = bbox.maxX - bbox.minX
  const h = bbox.maxY - bbox.minY
  const strokeWidth = opts.strokeWidth ?? round3(Math.min(w, h) / 20)
  const pad = Math.max(1, strokeWidth / 2 + 0.5)
  const vx = round3(bbox.minX - pad)
  const vy = round3(bbox.minY - pad)
  const vw = round3(w + pad * 2)
  const vh = round3(h + pad * 2)
  const parts = shape.elements.map((el) => {
    if (!ALLOWED_ELEMENTS.has(el.type)) {
      throw new Error(`toSymbolStr：不支持的图元元素类型 ${el.type}（图元 ${shape.name}）`)
    }
    const unknown = Object.keys(el.attr).filter((k) => !ALLOWED_ATTRS.has(k))
    if (unknown.length) {
      throw new Error(`toSymbolStr：图元 ${shape.name} 含未登记属性 ${unknown.join(', ')}——确认无害后加入白名单`)
    }
    const attrEntries = Object.entries(el.attr)
      .filter(([k]) => k !== 'fill')
      .map(([k, v]) => `${k}="${xmlEscape(v)}"`)
      .join(' ')
    const fill = COLOR_RULES.resolve(el.attr.fill)
    const fillAttr = fill ? `fill="${fill}"` : 'fill="none"'
    return `  <${el.type} ${attrEntries} ${fillAttr} stroke="${strokeVar}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>`
  })
  return `<symbol id="${xmlEscape(id)}" viewBox="${vx} ${vy} ${vw} ${vh}" xmlns="http://www.w3.org/2000/svg">\n${parts.join('\n')}\n</symbol>`
}

/**
 * 112 图元中文名映射（键 = FUXA name）。
 * 语义按工艺惯例译名；同一设备多变体以 (型式) 区分。
 */
export const CN_NAMES = {
  // 泵（pump*）
  centrifugal: '离心泵', pumpcentri1: '离心泵(卧式)', pumpcentri2: '离心泵(立式)',
  pumpturbi: '涡轮泵', pumpgear: '齿轮泵', pumpgear2: '齿轮泵(二)',
  pumpscreew: '螺杆泵', pumpscreew2: '螺杆泵(二)', pumpvacuum: '真空泵',
  pumpjet: '喷射泵', pumpperis: '屏蔽泵', pumphorizo: '卧式泵',
  pumphidra: '液压泵', pumpfeed: '进料泵', pumpblower: '鼓风机',
  diaph: '隔膜泵',
  // 压缩机（comp*）
  compair: '空压机', compdiaph: '隔膜压缩机', compejector: '喷射器',
  compfan: '风扇压缩机', comppiston: '活塞压缩机', compreci: '往复压缩机',
  compreci2: '往复压缩机(二)', compring: '环状压缩机', compring2: '环状压缩机(二)',
  comprotary: '旋转压缩机', comprotary2: '旋转压缩机(二)', compscrew: '螺杆压缩机',
  compsilence: '消音压缩机', compturbo: '透平压缩机', compvoid: '真空压缩机',
  // 离心/分离
  centrifuge1: '离心机(一)', centrifuge2: '离心机(二)', centrifuge3: '离心机(三)', centrifuge4: '离心机(四)',
  // 破碎
  crusher1: '破碎机(颚式)', crusher2: '破碎机(圆锥)', crusher3: '破碎机(辊式)',
  crusher4: '破碎机(锤式)', crusher5: '破碎机(冲击)', crusher6: '破碎机(环锤)', crusher7: '破碎机(选)',
  // 干燥
  drier1: '干燥器(滚筒)', drier2: '干燥器(箱式)', drier3: '干燥器(喷雾)',
  drier4: '干燥器(流化床)', drier5: '干燥器(选)',
  // 换热
  exchanger1: '换热器(一)', exchanger2: '换热器(二)', exchanger3: '换热器(三)',
  exchanger4: '换热器(四)', exchanger5: '换热器(五)', exchanger6: '换热器(六)',
  exchanger7: '换热器(七)', exchanger8: '换热器(八)', exchanger9: '换热器(九)',
  exchfilter: '过滤式换热器', exchheat: '加热器', exchtube: '套管换热器',
  // 罐
  tank1: '贮罐(立式)', tank2: '贮罐(卧式)', tank3: '贮罐(球罐)', tank4: '贮罐(锥顶)',
  tank5: '贮罐(浮顶)', tank6: '贮罐(选一)', tank7: '贮罐(选二)', tank8: '贮罐(选三)', tank9: '贮罐(选四)',
  // 过滤/进料/喷嘴
  filter2: '过滤器(一)', filter3: '过滤器(二)',
  feeder: '给料机', feeder2: '给料机(二)', feeder3: '给料机(三)',
  nozzle: '喷嘴', nozzle2: '喷嘴(二)',
  // 搅拌
  'agitator-prop': '推进式搅拌器', 'agitator-turbo': '涡轮式搅拌器',
  'agitator-disc': '圆盘式搅拌器', 'agitator-paddle': '桨式搅拌器',
  // 阀/电机/管件/杂项
  valveax: '轴流阀', valvebx: '角阀', valvecx: '截止阀',
  motor: '电机',
  fitting1: '管件(法兰)', fitting2: '管件(弯头)', fitting3: '管件(三通)',
  fitting4: '管件(四通)', fitting5: '管件(变径)', fitting6: '管件(堵头)',
  fitting7: '管件(选一)', fitting8: '管件(选二)', fitting9: '管件(选三)',
  fitting10: '管件(选四)', fitting11: '管件(选五)', fitting12: '管件(选六)', fitting13: '管件(选七)',
  pipi1: '管段(一)', pipi2: '管段(二)', pipi3: '管段(三)', pipi4: '管段(四)',
  pipi5: '管段(五)', pipi6: '管段(六)', pipi7: '管段(七)',
  misc1: '辅件(一)', misc2: '辅件(二)', misc3: '辅件(三)', misc4: '辅件(四)',
  misc5: '辅件(五)', misc6: '辅件(六)', misc7: '辅件(七)', misc8: '辅件(八)',
  webcam: '摄像头',
}

/** F1 中文名完整性校验（配合产物生成时使用） */
export function validateCnNames(names) {
  return names.filter((n) => !CN_NAMES[n])
}
