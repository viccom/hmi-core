/**
 * FUXA 工艺图元提取库（批次 F1/F2）
 *
 * 来源：frangoteam/FUXA（MIT License, Copyright (c) 2019-2025 frangoteam）
 * `client/src/assets/lib/svgeditor/shapes/proc-shapes.js` 的图元几何定义。
 * 提取的是**纯几何 path 数据**（FUXA 图元本身无描边色，仅个别 fill:'#000000'
 * 实心元素），不复制其 Angular 编辑器代码。许可登记见 CHANGES.md。
 *
 * F2 配色规则（COLOR_RULES）：
 *   - 描边统一 `var(--mt-hp-line, #8A939D)`（HP-HMI 静态线色，可被主题覆盖）
 *   - `fill:'#000000'` 实心元素 → `var(--mt-hp-ink, #1F2328)`
 *   - 其余任何硬色 fill → 清除（继承描边策略），保证零硬编码品牌色
 */

/** 解析 FUXA shapes 源码 → [{ name, elements:[{type, attr}] }]，跨包同名去重（取先出现者） */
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
      elements.push({ type: e[1], attr })
    }
    out.push({ name, elements })
  }
  return out
}

/**
 * 从几何元素推 bbox。**保守超集策略**：path 的 d 里所有数字同时计入 x/y 值域——
 * 逐对解析会被 arc 命令的 flags（`A rx,ry rot large-arc sweep x,y` 中的 0/1）
 * 污染配对而丢失真实极值（diaph 实证：y=40 被拆丢 → 视图裁剪）；坐标值域相互
 * 重叠（40×40 网格），超集只会多留白、绝不裁剪显示。
 * ellipse 用 cx±rx / cy±ry 精确参与。
 */
export function computeBbox(shape) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
  const absorb = (n) => {
    if (n < minX) minX = n; if (n > maxX) maxX = n
    if (n < minY) minY = n; if (n > maxY) maxY = n
  }
  for (const el of shape.elements) {
    if (el.type === 'path' && el.attr.d) {
      for (const t of el.attr.d.match(/-?\d*\.?\d+/g) ?? []) {
        const v = parseFloat(t)
        if (Number.isFinite(v)) absorb(v)
      }
    } else if (el.type === 'ellipse') {
      const cx = parseFloat(el.attr.cx), cy = parseFloat(el.attr.cy)
      const rx = parseFloat(el.attr.rx ?? 0), ry = parseFloat(el.attr.ry ?? 0)
      absorb(cx - rx); absorb(cx + rx); absorb(cy - ry); absorb(cy + ry)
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
    if (fill === '#000000' || fill === '#000') return 'var(--mt-hp-ink,#1F2328)'
    if (/^#?[0-9a-fA-F]{3,8}$/.test(fill)) return null
    return null
  },
}

/**
 * 生成 `<symbol>` SVG 字符串。
 * opts: { id, strokeVar='var(--mt-hp-line,#8A939D)', strokeWidth=2 }
 * viewBox 由 bbox 计算（四舍五入 + pad 1），保证不同尺寸族图元完整显示。
 */
export function toSymbolStr(shape, opts = {}) {
  const { id, strokeVar = 'var(--mt-hp-line,#8A939D)', strokeWidth = 2 } = opts
  const bbox = computeBbox(shape)
  const pad = 1
  const vx = Math.floor(bbox.minX - pad)
  const vy = Math.floor(bbox.minY - pad)
  const vw = Math.ceil(bbox.maxX + pad) - vx
  const vh = Math.ceil(bbox.maxY + pad) - vy
  const parts = shape.elements.map((el) => {
    const attrEntries = Object.entries(el.attr)
      .filter(([k]) => k !== 'fill')
      .map(([k, v]) => `${k}="${v}"`)
      .join(' ')
    const fill = COLOR_RULES.resolve(el.attr.fill)
    const fillAttr = fill ? `fill="${fill}"` : 'fill="none"'
    return `  <${el.type} ${attrEntries} ${fillAttr} stroke="${strokeVar}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>`
  })
  return `<symbol id="${id}" viewBox="${vx} ${vy} ${vw} ${vh}" xmlns="http://www.w3.org/2000/svg">\n${parts.join('\n')}\n</symbol>`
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
