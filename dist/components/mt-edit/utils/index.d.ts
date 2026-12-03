import { MoveItemBoundingInfo } from '../components/render-core/types';
import { CacheBoundingBox, IDoneJson, IDoneJsonBinfo, ILeftAsideConfigItemPublicProps, IDoneJsonEventList } from '../store/types';
import { ItemEventRuntime } from '../../../data-plane/item-events';
export declare const createGroupInfo: (selected_items: IDoneJson[], canvas_dom: HTMLElement, scale_ratio: number) => IDoneJson;
/**
 * 取消组合
 * @param elements 元素列表
 * @param editorRect 画布react信息
 * @returns 拆分后的列表
 */
export declare const cancelGroup: (selected_item: IDoneJson, canvas_dom: HTMLElement, scale_ratio: number, grid_align_size: number) => {
    active: boolean;
    binfo: {
        width: number;
        height: number;
        left: number;
        top: number;
        angle: number;
    };
    id: string;
    title: string;
    type: import('../store/types').ILeftAsideConfigItemPublicType | import('../store/types').ILeftAsideConfigItemPrivateType;
    symbol?: import('../store/types').ILeftAsideConfigItemPrivateSymbol;
    props: ILeftAsideConfigItemPublicProps;
    resize: boolean;
    rotate: boolean;
    lock: boolean;
    hide: boolean;
    common_animations: import('../store/types').ICommonAnimations;
    use_proportional_scaling?: boolean;
    children?: IDoneJson[];
    tag?: string;
    thumbnail?: string;
    events: IDoneJsonEventList[];
    ports?: import('../../..').IDoneJsonPort[];
    separate?: boolean;
    is_ghost?: boolean;
    binds?: import('../../..').IDoneJsonBindList[];
    x_mirror?: boolean;
    y_mirror?: boolean;
    alt_move?: boolean;
    _original_binfo?: IDoneJsonBinfo;
    animations?: import('../../..').IAnimation[];
    opacity?: number;
    model_json?: {
        canvasCfg: unknown;
        gridCfg: unknown;
        json: unknown[];
    };
}[];
export declare const svgToSymbol: (svgStr: string, id: string) => {
    symbol_str: string;
    width: string;
    height: string;
};
export declare const symbolGenSvg: (symbol_id: string, symbol_str: string, width: string, height: string, props_str: string) => string;
export declare const svgToImgSrc: (svgStr: string) => string;
/**
 * 生成dom可用的属性字符串
 * @param props
 * @returns
 */
export declare const genDomPropstr: (props: ILeftAsideConfigItemPublicProps) => string;
/**
 * 本地上传图元的 id 避让（第三次审查 C1，最优解）：
 * id 与内置/其它组图元同名时会被 render-item 按 tag 命中成**别的图元**（如文件名叫
 * `text-vue.png` → 渲染成内置文本图元）。给新上传加 `-local` 后缀避让；同名覆盖与存量
 * id 保持不变（存量画面不受影响）。
 */
export declare const nextLocalFileId: (base: string, taken: ReadonlySet<string>, existsInLocal: boolean) => string;
/**
 * 生成随机字符串
 * @param len 生成个数
 */
export declare const randomString: (len?: number) => string;
/**
 * 获取当前点击坐标 根据pc端和移动端获取
 * @param e
 * @returns
 */
export declare function getRealityXY(e: DragEvent | TouchEvent | MouseEvent, canvas_dom_rect: DOMRect | undefined): {
    realityX: number;
    realityY: number;
};
export declare const blobToBase64: (file: Blob) => Promise<unknown>;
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
export declare const alignToGrid: (position: number, grid?: number) => number;
/**
 * json对象深拷贝
 * @param object
 * @param default_val
 * @returns
 */
export declare const objectDeepClone: <T>(object: object, default_val?: any) => T;
export declare const prosToVBind: (item: ILeftAsideConfigItemPublicProps) => {};
/**
 * 计算y轴参考线属性和需要吸附的偏移距离
 * @param cacheStore_boundingBox
 * @param adsorp_diff
 * @param move_item_bounding_info
 */
export declare const calculateGuideY: (cacheStore_boundingBox: CacheBoundingBox[], adsorp_diff: number, move_item_bounding_info: MoveItemBoundingInfo[], canvas_bounding_info: DOMRect, scale: number) => {
    y_info: {
        display: boolean;
        left: number;
    };
    move_x: number;
};
/**
 * 计算x轴参考线属性和需要吸附的偏移距离
 * @param cacheStore_boundingBox
 * @param adsorp_diff
 * @param move_item_bounding_info
 */
export declare const calculateGuideX: (cacheStore_boundingBox: CacheBoundingBox[], adsorp_diff: number, move_item_bounding_info: MoveItemBoundingInfo[], canvas_bounding_info: DOMRect, scale: number) => {
    x_info: {
        display: boolean;
        top: number;
    };
    move_y: number;
};
/**
 * 坐标数组转换成path路径
 * @param position_arr
 * @returns
 */
export declare const positionArrarToPath: (position_arr: {
    x: number;
    y: number;
}[], offset_x?: number, offset_y?: number) => string;
/**
 * 取两点之间坐标
 * @param x1
 * @param y1
 * @param x2
 * @param y2
 * @returns
 */
export declare const getCenterXY: (x1: number, y1: number, x2: number, y2: number) => {
    x: number;
    y: number;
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
export declare const rotatePoint: (x: number, y: number, centerX: number, centerY: number, angleRad: number) => {
    x: number;
    y: number;
};
export declare const getRectCoordinate: (item: IDoneJsonBinfo) => {
    topLeft: {
        x: number;
        y: number;
    };
    topRight: {
        x: number;
        y: number;
    };
    bottomLeft: {
        x: number;
        y: number;
    };
    bottomRight: {
        x: number;
        y: number;
    };
};
export declare const getRectCenterCoordinate: (topLeft: {
    x: any;
    y: any;
}, topRight: {
    x: any;
    y: any;
}, bottomLeft: {
    x: any;
    y: any;
}, bottomRight: {
    x: any;
    y: any;
}) => {
    topCenter: {
        x: number;
        y: number;
    };
    bottomCenter: {
        x: number;
        y: number;
    };
    leftCenter: {
        x: number;
        y: number;
    };
    rightCenter: {
        x: number;
        y: number;
    };
};
export declare const handleAlign: (type: "left" | "horizontally" | "right" | "top" | "vertically" | "bottom" | "horizontal-distribution" | "vertical-distribution", selected_done_json: IDoneJson[], canvasDom: HTMLElement, scale: number, global_done_json: IDoneJson[]) => IDoneJson[];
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
export declare const getObjValByKey: <T = unknown>(obj: unknown, key: string) => T | undefined;
/**
 * 拍平图元树（maotu 0.6.x `flatTree` 等价物）
 *
 * @param tree 图元数组
 * @param keepParent 为 true 时保留 group 节点自身；false 时只保留其 children
 * @returns 拍平后的数组
 */
export declare const flatTree: (tree: IDoneJson[], keepParent?: boolean) => IDoneJson[];
/**
 * 收集某图元可被 setItemAttrByID 修改的属性清单
 * （maotu 0.6.x `getCanSetPropsById` 等价物）
 *
 * @param doneJson 全量图元
 * @param id 目标图元 id
 * @returns 属性描述符数组（id / binfo.* / props.*）
 */
export declare const getCanSetPropsById: (doneJson: IDoneJson[], id: string) => {
    label: string;
    value: string;
    type: string;
    options?: {
        label: string;
        value: any;
    }[];
}[];
/**
 * 按点分路径写入对象属性（maotu 0.6.x `setItemAttr` 的路径语义）
 *
 * maotu 用 `eval('find_item.' + key + ' = val')`；本实现改为显式下钻，
 * 中途缺失的层级自动补 {}，语义等价但无注入面。
 *
 * @returns 是否写入成功
 */
export declare const setItemAttrByPath: (item: IDoneJson, key: string, val: any) => boolean;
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
export declare const remapItemIds: (items: IDoneJson[], idOf?: (item: IDoneJson, oldId: string) => string) => IDoneJson[];
/**
 * 设置图形属性
 * @param id
 * @param key
 * @param val
 * @param json_arr
 * @returns
 */
export declare const setItemAttr: (id: string, key: string, val: any, json_arr: IDoneJson[]) => Promise<unknown>;
export declare const getItemAttr: (id: string, key: string, json_arr: IDoneJson[]) => unknown;
export declare const previewCompareVal: (val1: any, operator: ">" | "<" | "=" | "!=", val2: any) => boolean;
/**
 * 图元事件类型 → DOM 事件名映射（hmi-core）
 *
 * - `focus` / `blur` 原生不冒泡：事件绑在图元组件根 div 上时收不到子元素焦点，
 *   故映射到冒泡版本 `focusin` / `focusout`。
 * - 其余事件名与 DOM 原生名一致。
 */
export declare const toDomEventName: (eventType: string) => string;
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
export declare const eventToVOn: (item: IDoneJson, runtime?: ItemEventRuntime) => Record<string, (...args: unknown[]) => void>;
