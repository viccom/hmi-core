import type { IDoneJsonPort, IDoneJsonBindList } from '../../../compat/compat-types';

export type ILeftAsideConfig = Map<string, ILeftAsideConfigItem[]>;
export type ILeftAsideConfigItemPublicPropsType =
  | 'input'
  | 'color'
  | 'select'
  | 'switch'
  | 'number'
  | 'jsonEdit'
  | 'textArea';
// 开放注册配置
export type ILeftAsideConfigItemPublicProps = Record<
  string,
  {
    title: string; //显示在属性面板的标题
    type: ILeftAsideConfigItemPublicPropsType; //属性的类型决定了修改属性的方式
    val: any;
    options?: any; //比如说修改属性的时候用到了下拉框，这里面就可以放下拉框的选项
    disabled?: boolean; //如果禁用了将不会显示到右侧属性面板里，但是仍然可以通过代码修改属性
  }
>;
// hmi-core 扩展（审查 B4）：补 0.6.x 的 model（引用子画面）与 reg-combin（注册组合）
export type ILeftAsideConfigItemPublicType = 'svg' | 'vue' | 'img' | 'custom-svg' | 'model' | 'reg-combin';
export type ILeftAsideConfigItemPrivateType = 'group' | 'sys-line';
export interface ILeftAsideConfigItemPublic {
  id: string; //图形的标识 值必须唯一
  title: string; //要显示的标题，一般用中文表示
  type: ILeftAsideConfigItemPublicType | ILeftAsideConfigItemPrivateType; //图形的类型
  thumbnail: string; //显示到左侧时候的缩略图
  svg?: string; //图形的svg代码
  props: ILeftAsideConfigItemPublicProps;
  // ── hmi-core 扩展（对齐 maotu 0.6.5，审查 M16）──
  events?: IDoneJsonEventList[];
  ports?: IDoneJsonPort[];
  width?: number;
  height?: number;
  model_json?: { canvasCfg: unknown; gridCfg: unknown; json: unknown[] } // IExportJson 结构（避免跨文件循环）
  combin_json?: IDoneJson;
  alt_move?: boolean;
}
export interface ILeftAsideConfigItemPrivateSymbol {
  symbol_id: string;
  symbol_str: string;
  width: string;
  height: string;
}
export interface ICommonAnimations {
  val: string;
  delay: string;
  speed: string;
  repeat: string;
}
export interface ILeftAsideConfigItemPrivate {
  symbol?: ILeftAsideConfigItemPrivateSymbol;
  common_animations: ICommonAnimations;
}
export type ILeftAsideConfigItem = ILeftAsideConfigItemPublic & ILeftAsideConfigItemPrivate;

export type GlobalStoreIntention =
  | 'none'
  | 'create'
  | 'beginMulSelect'
  | 'adsorbStart'
  | 'adsorbEnd'
  | 'beginDragCanvas'
  | 'runDragCanvas'
  | 'endDragCanvas'
  | 'showContextMenu'
  | 'drawSysLineStart';
export interface IGlobalStoreCreateItemInfo {
  config_key: string; //也就是折叠面板的值
  item_id: string; //要创建组件的id
}

export interface IGlobalStoreCanvasCfg {
  width: number;
  height: number;
  scale: number;
  color: string;
  img: string;
  guide: boolean; //参考线
  adsorp: boolean; //吸附
  adsorp_diff: number;
  // 缩放中心
  transform_origin: {
    x: number;
    y: number;
  };
  // 拖动偏移量
  drag_offset: {
    x: number;
    y: number;
  };
}
export interface IGlobalStoreGridCfg {
  enabled: boolean;
  align: boolean;
  size: number;
}
export interface IDoneJsonActionChangeAttr {
  id: string;
  target_id: string;
  target_attr: string | undefined;
  target_value: any;
}
// hmi-core 扩展（对齐 maotu 0.6.5）：事件类型扩充 + eventFlow 挂载点
export type DoneJsonEventListType =
  | 'click' | 'dblclick' | 'mouseover' | 'mouseout'
  | 'setItemAttrByID' | 'focus' | 'blur' | 'input' | 'change' | 'mounted';
export type DoneJsonEventListAction = 'changeAttr' | 'customCode' | 'eventFlow';
export interface IDoneJsonEventList {
  id: string;
  type: DoneJsonEventListType;
  action: DoneJsonEventListAction;
  change_attr: IDoneJsonActionChangeAttr[];
  custom_code: string;
  trigger_rule: {
    trigger_id?: string;
    trigger_attr?: string;
    operator?: string;
    value?: any;
  };
  /** 事件流挂载（0.6.x） */
  event_flow_ids?: string[];
  /** 事件流形参（0.6.x） */
  event_flow_formal_parameter?: Array<{
    id: string;
    node_title: string;
    node_cfg: Array<{ id: string; alias: string; val: any }>;
  }>;
  /** 声明式动作表（hmi-core 扩展，meta2d 采纳；与 action 字段并列执行，可选） */
  actions?: import('../../../data-plane/actions').IPenAction[];
}
export interface IDoneJson {
  id: string; //必须唯一
  title: string; //标题
  type: ILeftAsideConfigItemPublicType | ILeftAsideConfigItemPrivateType; //类型 由配置文件决定
  symbol?: ILeftAsideConfigItemPrivateSymbol; //类型是svg的时候需要用这个将svg转换成symbol
  binfo: IDoneJsonBinfo;
  props: ILeftAsideConfigItemPublicProps;
  resize: boolean; //开启缩放
  rotate: boolean; //开启旋转
  lock: boolean; //锁定
  active: boolean; //激活
  hide: boolean; //隐藏
  common_animations: ICommonAnimations; //通用动画
  use_proportional_scaling?: boolean; //使用等比缩放
  children?: IDoneJson[];
  tag?: string;
  thumbnail?: string;
  events: IDoneJsonEventList[];
  // ── hmi-core 扩展（对齐 maotu 0.6.5 IDoneJson，审查 B5）──
  ports?: IDoneJsonPort[];
  separate?: boolean;
  is_ghost?: boolean;
  binds?: IDoneJsonBindList[];
  x_mirror?: boolean;
  y_mirror?: boolean;
  alt_move?: boolean;
  /** 组合图元：组合前的精确绝对像素 binfo（取消组合反算用） */
  _original_binfo?: IDoneJsonBinfo;
  /**
   * 帧动画（hmi-core 扩展，meta2d 采纳）：Animation[]；只插值 binfo + opacity，
   * 与绑定数据面（props）互不干扰。可选字段，旧画面 JSON 无此字段照常工作。
   */
  animations?: import('../../../data-plane/animation').IAnimation[];
  /**
   * 整体不透明度 0~1（hmi-core 扩展）：帧动画的 opacity 关键帧写到此处，mt-dzr 绑定到根元素 style。
   * 审查 M4（review-2026-12-01）：此前动画引擎输出 opacity 但没有渲染通道，关键帧完全无效。
   */
  opacity?: number;
  /**
   * model（子画面）图元的子画面文档（R-P2 补齐类型；运行时早已经 render-item/model-render 消费）。
   * 渲染契约宽容接受 {canvasCfg?, gridCfg?, json: items[]}，归一化见 compat/document.ts（批次 E2）。
   */
  model_json?: { canvasCfg: unknown; gridCfg: unknown; json: unknown[] };
}
//图形边界信息
export interface IDoneJsonBinfo {
  left: number;
  top: number;
  width: number;
  height: number;
  angle: number;
}
export interface CacheBoundingBox {
  id: string;
  type: ILeftAsideConfigItemPublicType | ILeftAsideConfigItemPrivateType;
  left: number;
  top: number;
  width: number;
  height: number;
  bottom: number;
  right: number;
}
export type AdsorbPointType = 'tc' | 'bc' | 'lc' | 'rc';
export interface IContextMenuInfo {
  title: string;
  hot_key: string;
  enable: boolean;
}
export type ContextMenuInfoType =
  | 'copy'
  | 'paste'
  | 'delete'
  | 'group'
  | 'ungroup'
  | 'selectAll'
  | 'moveTop'
  | 'moveUp'
  | 'moveDown'
  | 'moveBottom';
export interface IContextMenuDetail {
  left: number;
  top: number;
  info: {
    [key in ContextMenuInfoType]: IContextMenuInfo;
  };
}
export interface IRealTimeData {
  show: boolean;
  text: string;
}
// 全局状态
export interface IGlobalStore {
  intention: GlobalStoreIntention;
  create_item_info: IGlobalStoreCreateItemInfo | null;
  done_json: IDoneJson[];
  /** 页级事件（hmi-core 对齐 maotu 0.6.x，审查 H2） */
  eventList: IDoneJsonEventList[];
  /** 事件流配置（0.6.x；P1 执行器） */
  eventFlow: Array<{ id: string; name: string; flow_cfg: unknown }>;
  selected_items_id: string[];
  canvasCfg: IGlobalStoreCanvasCfg;
  gridCfg: IGlobalStoreGridCfg;
  guideCfg: {
    x: {
      display: boolean;
      top: number;
    };
    y: {
      display: boolean;
      left: number;
    };
  };
  lock: boolean;
  real_time_data: IRealTimeData;
  adsorp_diff: {
    x: number;
    y: number;
  };
  setIntention: (val: GlobalStoreIntention) => void;
  setCreateItemInfo: (val: IGlobalStoreCreateItemInfo | null) => void;
  setGlobalStoreDoneJson: (val: IDoneJson[]) => void;
  cancelAllSelect: () => void;
  refreshSelectedItemsId: () => void;
  deleteSelectedItems: () => void;
  setSingleSelect: (id: string) => void;
  setSelectItems: (ids: string[]) => void;
  setRealTimeData: (val: IRealTimeData) => void;
}
// 左侧配置
export interface ILeftAside {
  config: ILeftAsideConfig;
  /**
   * 逻辑键 → 展示名（五问 A2）。默认含 zh-CN 保留组名；
   * 宿主可经 registerConfig 的 options.label 或 setGroupLabel 覆盖。
   */
  groupLabels: Map<string, string>;
  setGroupLabel: (key: string, label: string) => void;
  getGroupLabel: (key: string) => string;
  registerConfig: (
    title: string,
    config: ILeftAsideConfigItemPublic[],
    options?: { label?: string }
  ) => void;
}
// 缓存配置

/**
 * 单个图元的历史变更（批次 A1，meta2d 采纳：delta 栈替代 20 条全量快照；
 * 设计参考 le5le-com/meta2d.js（MIT）Action 栈，实现为「影子 + delta」）
 */
export interface IHistItemChange {
  id: string;
  /** undefined = 该步之前不存在（新增图元） */
  before?: IDoneJson;
  /** undefined = 该步之后不存在（删除图元） */
  after?: IDoneJson;
}
export interface IHistDelta {
  changes: IHistItemChange[];
  /** 该步之前顶层图元顺序（id） */
  orderBefore: string[];
  /** 该步之后顶层图元顺序（id） */
  orderAfter: string[];
}
export interface ICache {
  boundingBox: CacheBoundingBox[];
  setBoundingBox: (val: CacheBoundingBox[]) => void;
  adsorbPoint: { type: AdsorbPointType; x: number; y: number; id: string }[];
  setAdsorbPoint: (val: { type: AdsorbPointType; x: number; y: number; id: string }[]) => void;
  copy: IDoneJson[];
  setCopy: (val: IDoneJson[]) => void;
  /** delta 栈（不再存全量快照）；historyIndex 指向已应用的最后一步 */
  history: IHistDelta[];
  historyIndex: number;
  addHistory: (done_json: IDoneJson[]) => Promise<void>;
  /** 回退一步，返回新的全量状态（克隆）；到头返回 undefined */
  undo: () => IDoneJson[] | undefined;
  /** 前进一步，返回新的全量状态（克隆）；到头返回 undefined */
  redo: () => IDoneJson[] | undefined;
  /** 重置整个历史栈（导入画面场景） */
  reset: (done_json: IDoneJson[]) => void;
  /** 当前状态预览（克隆；调试/测试用） */
  getCurrentState: () => IDoneJson[];
}
// 杂项配置
export interface IConfig {
  sysComponent: ILeftAsideConfigItem[];
  lineRenderOffset: number; //因为连线是使用svg进行渲染的，所以需要一个偏移量和div的画布进行重叠
}
/**
 * 右键菜单
 */
export interface IContextMenu {
  menuInfo: IContextMenuDetail;
  setMenuInfo: (val: IContextMenuDetail) => void;
  setDisplayItem: (val: ContextMenuInfoType[]) => void;
}

// ── hmi-core 补齐（审查 M11/M12）：maotu 0.6.5 store/types.d.ts:278-284 等 ──
export interface ITriggerRule {
  trigger_id?: string;
  trigger_attr?: string;
  operator?: string; // CompareOperator（9 种，见 compat/compat-types）
  value?: any;
}
export interface ISetItemAttrOptions {
  deep?: boolean;
}
export interface IBatchSetDataByIndex {
  index: number;
  attr: string;
  val: any;
}
