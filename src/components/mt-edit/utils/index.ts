import type { MoveItemBoundingInfo } from '../components/render-core/types';
import type {
  CacheBoundingBox,
  IDoneJson,
  IDoneJsonBinfo,
  ILeftAsideConfigItemPublicProps
} from '../store/types';
import { useUpdateSysLine } from '@/components/mt-edit/composables/sys-line';
// hmi-core：比较语义统一到 data-plane（9 操作符），避免 utils 与 bindings 两套实现漂移
import { compare, isSafePath } from '@/data-plane/bindings';
// 审查 H2：图元事件走结构化解释器（不再拼接 JS 源码）
import { runItemEvents, windowRuntime, type ItemEventRuntime } from '@/data-plane/item-events';
import type { IDoneJsonEventList } from '../store/types';
export const createGroupInfo = (
  selected_items: IDoneJson[],
  canvas_dom: HTMLElement,
  scale_ratio: number
): IDoneJson => {
  //定义组合后的组件信息
  let min_left = Infinity;
  let min_top = Infinity;
  let max_left = -Infinity;
  let max_top = -Infinity;
  //获取画布的信息
  const canvas_dom_rect = canvas_dom.getBoundingClientRect();
  selected_items.forEach((item) => {
    // 获取旋转后left和top
    const itemRect = document.getElementById(item.id!)!.getBoundingClientRect();
    // 最小left
    min_left = Math.min(min_left, (itemRect.left - canvas_dom_rect.left) / scale_ratio);
    // 最大left
    max_left = Math.max(max_left, (itemRect.right - canvas_dom_rect.left) / scale_ratio);
    // 最小top
    min_top = Math.min(min_top, (itemRect.top - canvas_dom_rect.top) / scale_ratio);
    // 最大top
    max_top = Math.max(max_top, (itemRect.bottom - canvas_dom_rect.top) / scale_ratio);
  });
  //定义组合元素的边界信息
  // 第二次审查 M8：共线图元（如两条同 y 的水平连线）组合宽度/高度为 0，
  // 百分比换算 0/0 = NaN → JSON 后变 null，文档被破坏。这里对除数与存储尺寸取最小 1。
  const group_width = Math.max(max_left - min_left, 1);
  const group_height = Math.max(max_top - min_top, 1);
  const group_binfo = {
    left: min_left,
    top: min_top,
    width: group_width,
    height: group_height,
    angle: 0
  };
  // 计算子元素相对父元素的位置
  selected_items.forEach((item) => {
    item.binfo.left = item.binfo.left! - min_left;
    item.binfo.top = item.binfo.top! - min_top;
    item.binfo = {
      width: 100 * (item.binfo.width / group_width),
      height: 100 * (item.binfo.height / group_height),
      left: 100 * (item.binfo.left / group_width),
      top: 100 * (item.binfo.top / group_height),
      angle: item.binfo.angle || 0
    };
    item.active = false;
  });

  // 组合组件信息
  return {
    id: 'group-' + randomString(),
    title: '组合',
    type: 'group',
    binfo: group_binfo,
    resize: true,
    rotate: true,
    lock: false,
    active: true,
    hide: false,
    use_proportional_scaling: true,
    props: {},
    common_animations: {
      val: '',
      delay: 'delay-0s',
      speed: 'slow',
      repeat: 'infinite'
    },
    children: [...selected_items],
    events: [],
    tag: 'group'
  };
};
/**
 * 取消组合
 * @param elements 元素列表
 * @param editorRect 画布react信息
 * @returns 拆分后的列表
 */
export const cancelGroup = (
  selected_item: IDoneJson,
  canvas_dom: HTMLElement,
  scale_ratio: number,
  grid_align_size: number
) => {
  //获取画布的信息
  const canvas_dom_rect = canvas_dom.getBoundingClientRect();
  // 获取组合元素的子元素列表
  const split_items = selected_item.children!.map((item) => {
    // 子组件相对于浏览器视口位置大小
    const itemRect = document.getElementById(item.id!)!.getBoundingClientRect();
    // 获取元素的中心点坐标
    const center = {
      x: itemRect.left - canvas_dom_rect.left + itemRect.width / 2,
      y: itemRect.top - canvas_dom_rect.top + itemRect.height / 2
    };
    // 拆分后的宽高
    const width = alignToGrid(
      selected_item.binfo.width * (item.binfo.width / 100),
      grid_align_size
    );
    const height = alignToGrid(
      selected_item.binfo.height * (item.binfo.height / 100),
      grid_align_size
    );
    // 根据拆分后的宽高计算边界信息
    const binfo = {
      width,
      height,
      left: center.x / scale_ratio - width / 2,
      top: center.y / scale_ratio - height / 2,
      angle: (item.binfo.angle || 0) + (selected_item.binfo.angle || 0)
    };
    //让拆分后的图形处于选中状态
    return {
      ...item,
      active: true,
      binfo
    };
  });
  return split_items;
};
export const svgToSymbol = (svgStr: string, id: string) => {
  const svgDocument = new DOMParser().parseFromString(svgStr, 'image/svg+xml').children[0];
  let width = '0';
  let height = '0';
  const viewBox = svgDocument.getAttribute('viewBox');
  const symbol = document.createElementNS('http://www.w3.org/2000/svg', 'symbol');
  if (viewBox) {
    const [, , w, h] = viewBox.split(' ');
    symbol.setAttributeNS(null, 'viewBox', viewBox);
    width = w;
    height = h;
  } else {
    width = svgDocument.getAttribute('width') || '0';
    height = svgDocument.getAttribute('height') || '0';
    symbol.setAttributeNS(null, 'viewBox', '0 0 ' + width + ' ' + height);
  }
  symbol.setAttributeNS(null, 'id', id);
  symbol.innerHTML = svgDocument.innerHTML
    .replaceAll('stroke:currentColor', '')
    .replaceAll('stroke: currentColor', '')
    .replaceAll('stroke="currentColor"', '');
  return { symbol_str: symbol.outerHTML, width, height };
};
/** XML 属性值转义（第二次审查 M7：属性值来自绑定数据/用户输入，裸拼会破坏 SVG 结构） */
const escapeXmlAttr = (v: unknown) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
/**
 * CSS 值净化：只去掉能提前闭合声明块/样式属性的 `{` `}`。
 * N4（review-2026-12-02）：不可再删 `;`——`url("data:image/svg+xml;utf8,…")` 这类合法值
 * 会被截断成半截 URL；引号/`&`/`<` 由外层 XML 转义（escapeXmlAttr）负责，不需要删。
 */
const sanitizeCssValue = (v: unknown) => String(v ?? '').replace(/[{}]/g, '').trim();
/** symbol id 只保留安全字符（它进 `xlink:href="#id"` 与 `id=""`） */
const sanitizeSymbolId = (id: unknown) => String(id ?? '').replace(/[^A-Za-z0-9_-]/g, '_');
/** 属性名白名单：字母/下划线开头，允许数字、`-`、`_`、`.`；`--` 开头为自定义属性 */
const isSafeAttrName = (key: string) => /^(--[A-Za-z0-9_-]+|[A-Za-z_][A-Za-z0-9_.-]*)$/.test(key)

export const symbolGenSvg = (
  symbol_id: string,
  symbol_str: string,
  width: string,
  height: string,
  props_str: string
) => {
  return `<svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink"
  version="1.1"
  width="${escapeXmlAttr(width)}"
  height="${escapeXmlAttr(height)}"
>
  ${symbol_str}
  <use
  xlink:href="#${sanitizeSymbolId(symbol_id)}"
  ${props_str}
  x="0"
  y="0"
></use>
</svg>
`;
};
export const svgToImgSrc = (svgStr: string) => {
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svgStr);
};
/**
 * 生成dom可用的属性字符串
 * @param props
 * @returns
 */
export const genDomPropstr = (props: ILeftAsideConfigItemPublicProps) => {
  let res = '';
  // hmi-core：以 `--` 开头的 prop 是自定义属性 → 汇总写入 <use style>。
  // 画布上 svg 图元经 symbolGenSvg → data URI → <img> 渲染，宿主页的 CSS 变量到不了
  // img 文档内部；prop → <use> 属性 → 继承进 symbol 是唯一通道（图元包的可改色/可绑定基础）。
  // 存量图元无 `--` 开头的 prop，行为不变。
  const cssVars: string[] = [];
  for (const key in props) {
    // M7：属性名/值都来自不可信数据——名字走白名单、值做 XML/CSS 转义；
    // 描述符缺失（undefined）时按空值处理，避免 `props[key].val` 抛错中断整个图元渲染。
    if (!isSafeAttrName(key)) continue;
    const raw = (props[key] as { val?: unknown } | undefined)?.val;
    if (key.startsWith('--')) cssVars.push(`${key}:${sanitizeCssValue(raw)}`);
    else res += ` ${key}="${escapeXmlAttr(raw)}"`;
  }
  // N4：值里的引号/`&` 必须走 XML 转义（data URI 值是合法 CSS），整串最后统一转义。
  if (cssVars.length) res += ` style="${escapeXmlAttr(cssVars.join(';'))}"`;
  return res;
};
/**
 * 本地上传图元的 id 避让（第三次审查 C1，最优解）：
 * id 与内置/其它组图元同名时会被 render-item 按 tag 命中成**别的图元**（如文件名叫
 * `text-vue.png` → 渲染成内置文本图元）。给新上传加 `-local` 后缀避让；同名覆盖与存量
 * id 保持不变（存量画面不受影响）。
 */
export const nextLocalFileId = (
  base: string,
  taken: ReadonlySet<string>,
  existsInLocal: boolean
) => {
  if (!base || existsInLocal || !taken.has(base)) return base;
  let id = `${base}-local`;
  let i = 1;
  while (taken.has(id)) {
    i += 1;
    id = `${base}-local${i}`;
  }
  return id;
};
/**
 * 生成随机字符串
 * @param len 生成个数
 */
export const randomString = (len?: number) => {
  len = len || 10;
  const str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const maxPos = str.length;
  let random_str = '';
  for (let i = 0; i < len; i++) {
    random_str += str.charAt(Math.floor(Math.random() * maxPos));
  }
  return random_str;
};
function isTouchEvent(val: unknown): val is TouchEvent {
  const typeStr = Object.prototype.toString.call(val);
  return typeStr.substring(8, typeStr.length - 1) === 'TouchEvent';
}
/**
 * 获取当前点击坐标 根据pc端和移动端获取
 * @param e
 * @returns
 */
export function getRealityXY(
  e: DragEvent | TouchEvent | MouseEvent,
  canvas_dom_rect: DOMRect | undefined
) {
  let realityX = 0,
    realityY = 0;
  if (isTouchEvent(e)) {
    const touch = e.targetTouches[0];
    realityX = canvas_dom_rect ? touch.clientX - canvas_dom_rect.x : 0;
    realityY = canvas_dom_rect ? touch.clientY - canvas_dom_rect.y : 0;
  } else {
    realityX = canvas_dom_rect ? e.clientX - canvas_dom_rect.x : e.clientX;
    realityY = canvas_dom_rect ? e.clientY - canvas_dom_rect.y : e.clientY;
  }

  return { realityX, realityY };
}
export const blobToBase64 = (file: Blob) => {
  return new Promise(function (resolve, reject) {
    const reader = new FileReader();
    let img_src: string | ArrayBuffer = '';
    reader.readAsDataURL(file);
    reader.onload = function () {
      img_src = reader.result ?? '';
    };
    reader.onerror = function (error) {
      reject(error);
    };
    reader.onloadend = function () {
      resolve(img_src);
    };
  });
};
/**
 * 根据坐标对齐到网格
 * @param position 当前坐标
 * @param grid 网格大小
 * @returns 对应网格的坐标
 */
/**
 * 对齐到最近的网格线。
 * 第二次审查 L5：原实现 floor + `%` 在负数上不对称（-4 → -10，应回到 0）。
 * Math.round 对正负都按"最近格"取整，且与原有正数行为等价（.5 向上）。
 */
export const alignToGrid = (position: number, grid = 1) => {
  if (!grid) return position;
  const snapped = Math.round(position / grid) * grid;
  return snapped === 0 ? 0 : snapped; // 归一化 -0
};
/**
 * json对象深拷贝
 * @param object
 * @param default_val
 * @returns
 */
export const objectDeepClone = <T>(object: object, default_val: any = {}) => {
  if (!object) {
    return default_val as T;
  }
  return JSON.parse(JSON.stringify(object)) as T;
};
export const prosToVBind = (item: ILeftAsideConfigItemPublicProps) => {
  let temp = {};
  for (const key in item) {
    temp = { ...temp, ...{ [key]: item[key].val } };
  }
  return temp;
};
/**
 * 计算y轴参考线属性和需要吸附的偏移距离
 * @param cacheStore_boundingBox
 * @param adsorp_diff
 * @param move_item_bounding_info
 */
export const calculateGuideY = (
  cacheStore_boundingBox: CacheBoundingBox[],
  adsorp_diff: number,
  move_item_bounding_info: MoveItemBoundingInfo[],
  canvas_bounding_info: DOMRect,
  scale: number
) => {
  for (let index = 0; index < move_item_bounding_info.length; index++) {
    // 拿到移动时的边界信息
    const { left, right, width } = move_item_bounding_info[index];
    // 左左 左中 左右
    const ll = cacheStore_boundingBox.find((f) => Math.abs(f.left - left) < adsorp_diff);
    const lc = cacheStore_boundingBox.find(
      (f) => Math.abs(f.left - (left + width / 2)) < adsorp_diff
    );
    const lr = cacheStore_boundingBox.find((f) => Math.abs(f.left - right) < adsorp_diff);
    // 中左 中中 中右
    const cl = cacheStore_boundingBox.find(
      (f) => Math.abs(f.left + f.width / 2 - left) < adsorp_diff
    );
    const cc = cacheStore_boundingBox.find(
      (f) => Math.abs(f.left + f.width / 2 - (left + width / 2)) < adsorp_diff
    );
    const cr = cacheStore_boundingBox.find(
      (f) => Math.abs(f.left + f.width / 2 - right) < adsorp_diff
    );
    // 右左 右中 右右
    const rr = cacheStore_boundingBox.find((f) => Math.abs(f.right - right) < adsorp_diff);
    const rc = cacheStore_boundingBox.find(
      (f) => Math.abs(f.right - (left + width / 2)) < adsorp_diff
    );
    const rl = cacheStore_boundingBox.find((f) => Math.abs(f.right - left) < adsorp_diff);
    if (ll) {
      return {
        y_info: {
          display: true,
          left: (ll.left - canvas_bounding_info.left) / scale
        },
        move_x: ll.left - left
      };
    } else if (lc) {
      return {
        y_info: {
          display: true,
          left: (lc.left - canvas_bounding_info.left) / scale
        },
        move_x: lc.left - (left + width / 2)
      };
    } else if (lr) {
      return {
        y_info: {
          display: true,
          left: (lr.left - canvas_bounding_info.left) / scale
        },
        move_x: lr.left - right
      };
    } else if (cl) {
      return {
        y_info: {
          display: true,
          left: (cl.left + cl.width / 2 - canvas_bounding_info.left) / scale
        },
        move_x: cl.left + cl.width / 2 - left
      };
    } else if (cc) {
      return {
        y_info: {
          display: true,
          left: (cc.left + cc.width / 2 - canvas_bounding_info.left) / scale
        },
        move_x: cc.left + cc.width / 2 - (left + width / 2)
      };
    } else if (cr) {
      return {
        y_info: {
          display: true,
          left: (cr.left + cr.width / 2 - canvas_bounding_info.left) / scale
        },
        move_x: cr.left + cr.width / 2 - right
      };
    } else if (rl) {
      return {
        y_info: {
          display: true,
          left: (rl.right - canvas_bounding_info.left) / scale
        },
        move_x: rl.right - left
      };
    } else if (rc) {
      return {
        y_info: {
          display: true,
          left: (rc.right - canvas_bounding_info.left) / scale
        },
        move_x: rc.right - (left + width / 2)
      };
    } else if (rr) {
      return {
        y_info: {
          display: true,
          left: (rr.right - canvas_bounding_info.left) / scale
        },
        move_x: rr.right - right
      };
    }
  }
  return {
    y_info: {
      display: false,
      left: 0
    },
    move_x: 0
  };
};
/**
 * 计算x轴参考线属性和需要吸附的偏移距离
 * @param cacheStore_boundingBox
 * @param adsorp_diff
 * @param move_item_bounding_info
 */
export const calculateGuideX = (
  cacheStore_boundingBox: CacheBoundingBox[],
  adsorp_diff: number,
  move_item_bounding_info: MoveItemBoundingInfo[],
  canvas_bounding_info: DOMRect,
  scale: number
) => {
  for (let index = 0; index < move_item_bounding_info.length; index++) {
    // 拿到移动时的边界信息
    const { top, bottom, height } = move_item_bounding_info[index];
    // 上上 上中 上下
    const tt = cacheStore_boundingBox.find((f) => Math.abs(f.top - top) < adsorp_diff);
    const tc = cacheStore_boundingBox.find(
      (f) => Math.abs(f.top - (top + height / 2)) < adsorp_diff
    );
    const tb = cacheStore_boundingBox.find((f) => Math.abs(f.top - bottom) < adsorp_diff);
    // 中上 中中 中下
    const ct = cacheStore_boundingBox.find(
      (f) => Math.abs(f.top + f.height / 2 - top) < adsorp_diff
    );
    const cc = cacheStore_boundingBox.find(
      (f) => Math.abs(f.top + f.height / 2 - (top + height / 2)) < adsorp_diff
    );
    const cb = cacheStore_boundingBox.find(
      (f) => Math.abs(f.top + f.height / 2 - bottom) < adsorp_diff
    );
    // 下上 下中 下右
    const bt = cacheStore_boundingBox.find((f) => Math.abs(f.bottom - bottom) < adsorp_diff);
    const bc = cacheStore_boundingBox.find(
      (f) => Math.abs(f.bottom - (top + height / 2)) < adsorp_diff
    );
    const br = cacheStore_boundingBox.find((f) => Math.abs(f.bottom - top) < adsorp_diff);
    if (tt) {
      return {
        x_info: {
          display: true,
          top: (tt.top - canvas_bounding_info.top) / scale
        },
        move_y: tt.top - top
      };
    } else if (tc) {
      return {
        x_info: {
          display: true,
          top: (tc.top - canvas_bounding_info.top) / scale
        },
        move_y: tc.top - (top + height / 2)
      };
    } else if (tb) {
      return {
        x_info: {
          display: true,
          top: (tb.top - canvas_bounding_info.top) / scale
        },
        move_y: tb.top - bottom
      };
    } else if (ct) {
      return {
        x_info: {
          display: true,
          top: (ct.top + ct.height / 2 - canvas_bounding_info.top) / scale
        },
        move_y: ct.top + ct.height / 2 - top
      };
    } else if (cc) {
      return {
        x_info: {
          display: true,
          top: (cc.top + cc.height / 2 - canvas_bounding_info.top) / scale
        },
        move_y: cc.top + cc.height / 2 - (top + height / 2)
      };
    } else if (cb) {
      return {
        x_info: {
          display: true,
          top: (cb.top + cb.height / 2 - canvas_bounding_info.top) / scale
        },
        move_y: cb.top + cb.height / 2 - bottom
      };
    } else if (br) {
      return {
        x_info: {
          display: true,
          top: (br.bottom - canvas_bounding_info.top) / scale
        },
        move_y: br.bottom - top
      };
    } else if (bc) {
      return {
        x_info: {
          display: true,
          top: (bc.bottom - canvas_bounding_info.top) / scale
        },
        move_y: bc.bottom - (top + height / 2)
      };
    } else if (bt) {
      return {
        x_info: {
          display: true,
          top: (bt.bottom - canvas_bounding_info.top) / scale
        },
        move_y: bt.bottom - bottom
      };
    }
  }
  return {
    x_info: {
      display: false,
      top: 0
    },
    move_y: 0
  };
};
/**
 * 坐标数组转换成path路径
 * @param position_arr
 * @returns
 */
export const positionArrarToPath = (
  position_arr: { x: number; y: number }[],
  offset_x = 0,
  offset_y = 0
) => {
  // N10：非数组（画面 JSON 被改坏）→ 空路径（svg 不画），坐标非有限的坏点跳过。
  if (!Array.isArray(position_arr)) return '';
  const valid = position_arr.filter(
    (p) => p && Number.isFinite(p.x) && Number.isFinite(p.y)
  );
  let path_str = '';
  for (let index = 0; index < valid.length; index++) {
    if (index === 0) {
      path_str += `M ${valid[index].x + offset_x} ${valid[index].y + offset_y}`;
    } else {
      path_str += ` L ${valid[index].x + offset_x} ${valid[index].y + offset_y}`;
    }
  }
  return path_str;
};
/**
 * 取两点之间坐标
 * @param x1
 * @param y1
 * @param x2
 * @param y2
 * @returns
 */
export const getCenterXY = (x1: number, y1: number, x2: number, y2: number) => {
  return {
    x: (x1 + x2) / 2,
    y: (y1 + y2) / 2
  };
};
/**
 * 计算旋转之后的坐标
 * @param x 旋转之前x坐标
 * @param y 旋转之前y坐标
 * @param centerX 旋转中心x坐标
 * @param centerY 旋转中心y坐标
 * @param angleRad 旋转角度
 * @returns 旋转之后的xy坐标
 */
export const rotatePoint = (
  x: number,
  y: number,
  centerX: number,
  centerY: number,
  angleRad: number
) => {
  const newX = centerX + (x - centerX) * Math.cos(angleRad) - (y - centerY) * Math.sin(angleRad);
  const newY = centerY + (x - centerX) * Math.sin(angleRad) + (y - centerY) * Math.cos(angleRad);
  return { x: newX, y: newY };
};
// 获取四角坐标
export const getRectCoordinate = (item: IDoneJsonBinfo) => {
  const topLeft = { x: item.left, y: item.top };
  const topRight = { x: item.left + item.width, y: item.top };
  const bottomLeft = { x: item.left, y: item.top + item.height };
  const bottomRight = {
    x: item.left + item.width,
    y: item.top + item.height
  };
  return {
    topLeft,
    topRight,
    bottomLeft,
    bottomRight
  };
};
//获取四条边中点坐标
export const getRectCenterCoordinate = (
  topLeft: { x: any; y: any },
  topRight: { x: any; y: any },
  bottomLeft: { x: any; y: any },
  bottomRight: { x: any; y: any }
) => {
  const topCenter = {
    x: (topLeft.x + topRight.x) / 2,
    y: (topLeft.y + topRight.y) / 2
  };
  const bottomCenter = {
    x: (bottomLeft.x + bottomRight.x) / 2,
    y: (bottomLeft.y + bottomRight.y) / 2
  };
  const leftCenter = {
    x: (topLeft.x + bottomLeft.x) / 2,
    y: (topLeft.y + bottomLeft.y) / 2
  };
  const rightCenter = {
    x: (topRight.x + bottomRight.x) / 2,
    y: (topRight.y + bottomRight.y) / 2
  };
  return {
    topCenter,
    bottomCenter,
    leftCenter,
    rightCenter
  };
};

export const handleAlign = (
  type:
    | 'left'
    | 'horizontally'
    | 'right'
    | 'top'
    | 'vertically'
    | 'bottom'
    | 'horizontal-distribution'
    | 'vertical-distribution',
  selected_done_json: IDoneJson[],
  canvasDom: HTMLElement,
  scale: number,
  global_done_json: IDoneJson[]
) => {
  switch (type) {
    case 'left': {
      // 取出最左边的元素 记录最左边的坐标
      const left_x = Math.min(
        ...selected_done_json.filter((f) => f.type !== 'sys-line').map((m) => m.binfo.left)
      );
      // 将所有元素的坐标都设置成最左边
      selected_done_json
        .filter((f) => f.type !== 'sys-line')
        .forEach((m) => {
          m.binfo.left = left_x;
        });
      break;
    }
    case 'horizontally': {
      // 取出第一个元素的中点坐标 将其余元素的中点坐标都设置成这个
      const center_x =
        selected_done_json.filter((f) => f.type !== 'sys-line')[0].binfo.left +
        selected_done_json[0].binfo.width / 2;
      selected_done_json
        .filter((f) => f.type !== 'sys-line')
        .forEach((m) => {
          m.binfo.left = center_x - m.binfo.width / 2;
        });
      break;
    }

    case 'right': {
      // 取出最右边的元素 记录最右边的坐标
      const right_x = Math.max(
        ...selected_done_json
          .filter((f) => f.type !== 'sys-line')
          .map((m) => m.binfo.left + m.binfo.width)
      );
      // 将所有元素的坐标都设置成最右边
      selected_done_json
        .filter((f) => f.type !== 'sys-line')
        .forEach((m) => {
          m.binfo.left = right_x - m.binfo.width;
        });
      break;
    }

    case 'top': {
      // 取出最上边的元素 记录最上边的坐标
      const top_y = Math.min(
        ...selected_done_json.filter((f) => f.type !== 'sys-line').map((m) => m.binfo.top)
      );
      // 将所有元素的坐标都设置成最上边
      selected_done_json
        .filter((f) => f.type !== 'sys-line')
        .forEach((m) => {
          m.binfo.top = top_y;
        });
      break;
    }

    case 'vertically': {
      // 取出第一个元素的中点坐标 将其余元素的中点坐标都设置成这个
      const center_y =
        selected_done_json.filter((f) => f.type !== 'sys-line')[0].binfo.top +
        selected_done_json[0].binfo.height / 2;
      selected_done_json
        .filter((f) => f.type !== 'sys-line')
        .forEach((m) => {
          m.binfo.top = center_y - m.binfo.height / 2;
        });
      break;
    }

    case 'bottom': {
      // 取出最下边的元素 记录最下边的坐标
      const bottom_y = Math.max(
        ...selected_done_json
          .filter((f) => f.type !== 'sys-line')
          .map((m) => m.binfo.top + m.binfo.height)
      );
      // 将所有元素的坐标都设置成最下边
      selected_done_json
        .filter((f) => f.type !== 'sys-line')
        .forEach((m) => {
          m.binfo.top = bottom_y - m.binfo.height;
        });
      break;
    }
    case 'horizontal-distribution': {
      // 将选中的元素按照水平方向中点坐标从小到大排序
      selected_done_json.sort(
        (a, b) =>
          a.binfo.left + a.binfo.width / 2 - (b.binfo.left + b.binfo.width / 2)
      );
      const max_info = selected_done_json[selected_done_json.length - 1];
      const min_info = selected_done_json[0];
      const point_interval_x =
        (max_info.binfo.left +
          max_info.binfo.width / 2 -
          (min_info.binfo.left + min_info.binfo.width / 2)) /
        (selected_done_json.length - 1);
      selected_done_json.forEach((f, index) => {
        if (index == 0 || index == selected_done_json.length - 1) {
          return;
        }
        const new_x = min_info.binfo.left + min_info.binfo.width / 2 + point_interval_x * index;
        f.binfo = {
          ...f.binfo,
          left: new_x - f.binfo.width / 2
        };
      });
      break;
    }
    case 'vertical-distribution': {
      // 将选中的元素按照垂直方向中点坐标从小到大排序
      selected_done_json.sort(
        (a, b) =>
          a.binfo.top + a.binfo.height / 2 - (b.binfo.top + b.binfo.height / 2)
      );
      const max_info = selected_done_json[selected_done_json.length - 1];
      const min_info = selected_done_json[0];
      const point_interval_y =
        (max_info.binfo.top +
          max_info.binfo.height / 2 -
          (min_info.binfo.top + min_info.binfo.height / 2)) /
        (selected_done_json.length - 1);
      selected_done_json.forEach((f, index) => {
        if (index == 0 || index == selected_done_json.length - 1) {
          return;
        }
        const new_y = min_info.binfo.top + min_info.binfo.height / 2 + point_interval_y * index;
        f.binfo = {
          ...f.binfo,
          top: new_y - f.binfo.height / 2
        };
      });
      break;
    }
  }
  // 更新绑定连线
  const sys_lines = global_done_json.filter((f) => f.type === 'sys-line');
  // 第二次审查 H3：必须传**全量**文档。传选中子集会让"端点绑在未选中图元"的连线被判为
  // 找不到目标 → bind_anchors.start/end 被置 null（几何不变、绑定静默丢失）。
  useUpdateSysLine(sys_lines, global_done_json, canvasDom, scale);
  return selected_done_json;
};
/**
 * 按点分路径读取对象属性（maotu 0.6.x `getObjValByKey` 等价物）
 *
 * 与 maotu 的实现差异：maotu 用 `eval` 做路径求值，本实现改为显式下钻，
 * 避免 key 含用户数据时的代码注入，也避免 eval 在严格模式下报错。
 *
 * @param obj 根对象
 * @param key 点分路径，如 `props.text.val`
 * @returns 命中返回值；未命中返回 undefined
 */
export const getObjValByKey = <T = unknown>(obj: unknown, key: string): T | undefined => {
  // 审查 H1：拒绝原型链段（画面 JSON 可控的路径）
  if (!isSafePath(key)) return undefined;
  const parts = key.split('.');
  let cur: unknown = obj;
  for (const part of parts) {
    if (cur === null || cur === undefined || typeof cur !== 'object') return undefined;
    // 只读自有属性，不沿原型链取值
    if (!Object.prototype.hasOwnProperty.call(cur, part)) return undefined;
    cur = (cur as Record<string, unknown>)[part];
  }
  return cur as T | undefined;
};

/**
 * 拍平图元树（maotu 0.6.x `flatTree` 等价物）
 *
 * @param tree 图元数组
 * @param keepParent 为 true 时保留 group 节点自身；false 时只保留其 children
 * @returns 拍平后的数组
 */
export const flatTree = (tree: IDoneJson[], keepParent = false): IDoneJson[] => {
  const out: IDoneJson[] = [];
  const walk = (items: IDoneJson[]) => {
    for (const item of items) {
      const { children, ...rest } = item;
      if (children && children.length) {
        if (keepParent) out.push(item);
        else out.push(rest as IDoneJson);
        walk(children);
      } else {
        out.push(item);
      }
    }
  };
  walk(tree);
  return out;
};

/**
 * 收集某图元可被 setItemAttrByID 修改的属性清单
 * （maotu 0.6.x `getCanSetPropsById` 等价物）
 *
 * @param doneJson 全量图元
 * @param id 目标图元 id
 * @returns 属性描述符数组（id / binfo.* / props.*）
 */
export const getCanSetPropsById = (
  doneJson: IDoneJson[],
  id: string
): { label: string; value: string; type: string; options?: { label: string; value: any }[] }[] => {
  const found = flatTree(doneJson, true).find((f) => f.id === id);
  if (!found) return [];
  const attrs: {
    label: string;
    value: string;
    type: string;
    options?: { label: string; value: any }[];
  }[] = [
    { label: '图元id', value: 'id', type: 'input' },
    { label: 'x轴坐标', value: 'binfo.left', type: 'number' },
    { label: 'y轴坐标', value: 'binfo.top', type: 'number' },
    { label: '宽度', value: 'binfo.width', type: 'number' },
    { label: '高度', value: 'binfo.height', type: 'number' },
    { label: '旋转角度', value: 'binfo.angle', type: 'number' }
  ];
  for (const props_key in found.props) {
    const p = found.props[props_key];
    if (!p || p.disabled) continue;
    attrs.push({
      label: p.title,
      value: `props.${props_key}.val`,
      type: p.type,
      options: p.options
    });
  }
  return attrs;
};

/**
 * 按点分路径写入对象属性（maotu 0.6.x `setItemAttr` 的路径语义）
 *
 * maotu 用 `eval('find_item.' + key + ' = val')`；本实现改为显式下钻，
 * 中途缺失的层级自动补 {}，语义等价但无注入面。
 *
 * @returns 是否写入成功
 */
export const setItemAttrByPath = (item: IDoneJson, key: string, val: any): boolean => {
  // 审查 H1：拒绝原型链段（画面 JSON 可控的路径）
  if (!isSafePath(key)) return false;
  const parts = key.split('.');
  let cur: Record<string, any> = item as unknown as Record<string, any>;
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    if (cur[part] === null || cur[part] === undefined || typeof cur[part] !== 'object') {
      cur[part] = {};
    }
    cur = cur[part];
  }
  cur[parts[parts.length - 1]] = val;
  return true;
};

/**
 * 为一组图元重新生成 id，并同步全部跨图元引用（审查 M1，review-2026-12-01）。
 *
 * 用于「把一份图元复制成新的一份」的场景：粘贴、组合模板（reg-combin）展开。
 * 此前粘贴只改 `f.id`：binds[].pel_id、事件/触发器的 target_id、trigger_id 仍指向原图元——
 * 粘贴出来的泵不随自己的绑定变色，反而去改原泵；events/binds 的自身 id 还与原件重复。
 *
 * 同步范围：children 递归；binds.pel_id；events[].change_attr.target_id；
 * events[].trigger_rule.trigger_id；events[].actions 中 setProps.target；
 * binds[].triggers[].rule.trigger_id 与 change_attr.target_id。
 * 同时重新生成 events / binds / triggers / change_attr 的自身 id。
 * 引用了不在本次范围内的图元（如画布上已有的）保持原样。
 *
 * 就地修改并返回同一数组——调用方负责传入克隆。
 *
 * @param items 待重编号的图元
 * @param idOf 新 id 生成器，缺省 `<tag>-<随机串>`（粘贴的既有约定）
 */
export const remapItemIds = (items: IDoneJson[], idOf?: (item: IDoneJson, oldId: string) => string): IDoneJson[] => {
  const idMap = new Map<string, string>();
  const newId = idOf ?? ((item) => `${item.tag ?? 'item'}-${randomString()}`);
  const renumber = (list?: IDoneJson[]) => {
    list?.forEach((item) => {
      const oldId = item.id;
      item.id = newId(item, oldId);
      idMap.set(oldId, item.id);
      item.events?.forEach((ev) => {
        ev.id = randomString();
        ev.change_attr?.forEach((ca) => {
          ca.id = randomString();
        });
      });
      item.binds?.forEach((bind) => {
        bind.id = randomString();
        bind.pel_id = item.id;
        bind.triggers?.forEach((tr) => {
          tr.id = randomString();
          tr.change_attr?.forEach((ca) => {
            ca.id = randomString();
          });
        });
      });
      renumber(item.children);
    });
  };
  renumber(items);
  const mapped = (id: string | undefined): string | undefined => (id ? (idMap.get(id) ?? id) : id);
  const remapRefs = (list?: IDoneJson[]) => {
    list?.forEach((item) => {
      item.events?.forEach((ev) => {
        ev.change_attr?.forEach((ca) => {
          ca.target_id = mapped(ca.target_id) ?? ca.target_id;
        });
        if (ev.trigger_rule?.trigger_id) ev.trigger_rule.trigger_id = mapped(ev.trigger_rule.trigger_id);
        ev.actions?.forEach((a) => {
          if (a.type === 'setProps' && a.target) a.target = mapped(a.target) ?? a.target;
        });
      });
      item.binds?.forEach((bind) =>
        bind.triggers?.forEach((tr) => {
          if (tr.rule.trigger_id) tr.rule.trigger_id = mapped(tr.rule.trigger_id);
          tr.change_attr?.forEach((ca) => {
            ca.target_id = mapped(ca.target_id) ?? ca.target_id;
          });
        })
      );
      remapRefs(item.children);
    });
  };
  remapRefs(items);
  return items;
};

/**
 * 设置图形属性
 * @param id
 * @param key
 * @param val
 * @param json_arr
 * @returns
 */
export const setItemAttr = (id: string, key: string, val: any, json_arr: IDoneJson[]) => {
  return new Promise((res) => {
    const find_item = flatTree(json_arr, true).find((f) => f.id === id);
    if (!find_item) {
      res({
        status: false,
        msg: '要设置的id不存在'
      });
      return;
    }
    // hmi-core：改用路径下钻（等价 maotu 0.6.x 的 setItemAttr，去掉 eval 注入面）
    setItemAttrByPath(find_item, key, val);
    res({
      status: true,
      msg: '操作成功'
    });
  });
};
export const getItemAttr = (id: string, key: string, json_arr: IDoneJson[]) => {
  const find_item = flatTree(json_arr, true).find((f) => f.id === id);
  if (!find_item) {
    return null;
  }
  // hmi-core：改用路径读取（等价 maotu 0.6.x 的 getItemAttr，去掉 eval 注入面）
  return getObjValByKey(find_item, key);
};
export const previewCompareVal = (val1: any, operator: '>' | '<' | '=' | '!=', val2: any) => {
  // hmi-core：统一走 data-plane 的 9 操作符比较（maotu 0.6.x 的 previewCompareVal 也是 9 种）
  return compare(val1, operator, val2);
};
/**
 * 图元事件类型 → DOM 事件名映射（hmi-core）
 *
 * - `focus` / `blur` 原生不冒泡：事件绑在图元组件根 div 上时收不到子元素焦点，
 *   故映射到冒泡版本 `focusin` / `focusout`。
 * - 其余事件名与 DOM 原生名一致。
 */
export const toDomEventName = (eventType: string): string => {
  switch (eventType) {
    case 'focus':
      return 'focusin';
    case 'blur':
      return 'focusout';
    default:
      return eventType;
  }
};

/**
 * 将图元事件转换成 v-on 对象。
 *
 * 审查 H2：不再把事件数据拼成 JS 源码——按 DOM 事件类型归组，触发时走结构化解释器
 * （data-plane/item-events）。值按原样传递（含单引号/换行的字符串不再导致整条事件失效）。
 *
 * @param item 图元
 * @param runtime 事件运行时；缺省回退到 window 全局（$setItemAttrByID 等）。
 *                MtPreview 会 provide 实例绑定的运行时，render-core 经 inject 传入（多实例互不串扰）。
 */
export const eventToVOn = (item: IDoneJson, runtime?: ItemEventRuntime) => {
  const byType: Record<string, IDoneJsonEventList[]> = {};
  for (const event of item.events ?? []) {
    (byType[event.type] ??= []).push(event);
  }
  const on_event: Record<string, (...args: unknown[]) => void> = {};
  for (const event_key in byType) {
    const events = byType[event_key];
    on_event[toDomEventName(event_key)] = (...args: unknown[]) => {
      runItemEvents(events, item, args, runtime ?? windowRuntime());
    };
  }
  return on_event;
};
