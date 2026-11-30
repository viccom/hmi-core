<template>
  <div style="height: 100vh">
    <el-scrollbar
      ref="elScrollbarRef"
      class="w-1/1 h-1/1"
      :max-height="canvas_cfg.height"
      @scroll="onScroll"
    >
      <div
        ref="canvasAreaRef"
        :class="`canvasArea ${mtPreviewProps.canDrag ? 'cursor-grab' : ''} `"
        @mousedown="onMouseDown"
        @wheel="onMouseWheel"
      >
        <render-core
          v-model:done-json="done_json"
          :canvas-cfg="canvas_cfg"
          :grid-cfg="grid_cfg"
          :show-ghost-dom="false"
          :canvas-dom="canvasAreaRef"
          :global-lock="false"
          :preivew-mode="true"
          :show-popover="mtPreviewProps.showPopover"
        ></render-core>
      </div>
      <drag-canvas
        ref="dragCanvasRef"
        :scale-ratio="canvas_cfg.scale"
        @drag-canvas-mouse-down="dragCanvasMouseDown"
        @drag-canvas-mouse-move="dragCanvasMouseMove"
        @drag-canvas-mouse-up="dragCanvasMouseUp"
      ></drag-canvas>
    </el-scrollbar>
  </div>
</template>
<script setup lang="ts">
import { ref, reactive, computed, provide, onMounted, onUnmounted, getCurrentInstance } from 'vue';
import RenderCore from '@/components/mt-edit/components/render-core/index.vue';
import type { IExportJson } from '../mt-edit/components/types';
import { normalizeDocument } from '../../compat/document';
import { leftAsideStore } from '../mt-edit/store/left-aside';
import { applyPoint, compare } from '../../data-plane/bindings';
// 页级事件执行器（maotu 0.6.x eventList 语义）
import { dispatchMountedEvents, dispatchPageEvents, type AttrChangeContext } from '../../data-plane/page-events';
// 声明式动作表（批次 B1，meta2d 采纳）
import { runPenActions, ActionTimerRegistry, type IPenAction } from '../../data-plane/actions';
// 帧动画引擎（批次 B2，meta2d 采纳）
import { AnimationRunner, type AnimatableState } from '../../data-plane/animation';
// 图元事件运行时（审查 H2/H4：实例绑定，多实例互不串扰）
import { ITEM_EVENT_RUNTIME, noopRuntime, type ItemEventRuntime } from '../../data-plane/item-events';
import type { IDoneJson } from '../mt-edit/store/types';
import type { IDoneJsonEventList } from '../../compat/compat-types';
import { getItemAttr, setItemAttr } from '../mt-edit/utils';
import { ElScrollbar, ElMessage, ElMessageBox } from 'element-plus';
import DragCanvas from '@/components/mt-edit/components/drag-canvas/index.vue';
import { registerBuiltinVueSymbols } from '@/components/custom-components/register';

/**
 * mode（审查 H4，review-2026-12-01）：
 * - `live`（缺省）：完整运行页——执行页级事件/动作/定时器/动画，注册 window 全局句柄；
 * - `thumbnail`：只渲染。给列表页缩略图等场景用——不执行任何画面脚本、不启动定时器与动画、
 *   不注册全局句柄、图元事件为空操作。此前缩略图也走完整逻辑：用户只是打开画面列表，
 *   每张可见卡片的挂载脚本/定时器就会跑，同页十几个实例还会互相覆盖全局句柄。
 */
type MtPreviewMode = 'live' | 'thumbnail';
type MtPreviewProps = {
  exportJson?: IExportJson;
  canZoom?: boolean;
  canDrag?: boolean;
  showPopover?: boolean;
  mode?: MtPreviewMode;
};

const mtPreviewProps = withDefaults(defineProps<MtPreviewProps>(), {
  canDrag: true,
  canZoom: true,
  showPopover: true,
  mode: 'live'
});
const emits = defineEmits(['onEventCallBack', 'onAction']);
const isLive = computed(() => mtPreviewProps.mode !== 'thumbnail');
const canvasAreaRef = ref();
const canvas_cfg = ref({
  width: 1920,
  height: 1080,
  scale: 1,
  color: '',
  img: '',
  guide: true,
  adsorp: true,
  adsorp_diff: 3,
  transform_origin: {
    x: 0,
    y: 0
  },
  drag_offset: {
    x: 0,
    y: 0
  }
});
const grid_cfg = ref({
  enabled: true,
  align: true,
  size: 10
});
const done_json = ref<IDoneJson[]>([]);
/** 页级事件列表（maotu 0.6.x 的 eventList） */
const event_list = ref<IDoneJsonEventList[]>([]);
/** 多实例隔离后缀（maotu 0.6.x 约定：非空时 window 全局名带后缀） */
const preview_sign = ref('');
const elScrollbarRef = ref<InstanceType<typeof ElScrollbar>>();
const dragCanvasRef = ref<InstanceType<typeof DragCanvas>>();
const scroll_info = reactive({
  begin_left: 0,
  begin_top: 0,
  left: 0,
  top: 0
});
const onScroll = ({ scrollLeft, scrollTop }: { scrollLeft: number; scrollTop: number }) => {
  scroll_info.left = scrollLeft;
  scroll_info.top = scrollTop;
};
const onMouseDown = (e: MouseEvent) => {
  if (mtPreviewProps.canDrag) {
    dragCanvasRef.value?.onMouseDown(e);
  }
};
const dragCanvasMouseDown = () => {
  scroll_info.begin_left = scroll_info.left;
  scroll_info.begin_top = scroll_info.top;
};
const dragCanvasMouseMove = (move_x: number, move_y: number) => {
  let new_left = scroll_info.begin_left - move_x;
  let new_top = scroll_info.begin_top - move_y;
  elScrollbarRef.value?.setScrollLeft(new_left);
  elScrollbarRef.value?.setScrollTop(new_top);
};
/**
 * 画布拖动结束事件
 */
const dragCanvasMouseUp = () => {};

/** 实时取当前文档（审查 H3：定时器等延迟回调不得捕获旧文档） */
const currentDoc = () => done_json.value as unknown as IDoneJson[];

/** E1：动作表定时器注册表（换文档与卸载时 dispose） */
const actionTimers = new ActionTimerRegistry();

/** $item_info：被操作图元的精简视图 */
const buildItemInfo = (id: string) => {
  const pel = done_json.value.find((f) => f.id === id);
  return pel ? { id: pel.id, title: pel.title, props: pel.props } : { id };
};
/** 动作表 `js` 的执行器：既定语义是执行任意代码，这里只做异常隔离 */
const runJsFor = (code: string, itemId: string) => {
  try {
    // eslint-disable-next-line no-new-func
    new Function('$item_info', '$args', code)(buildItemInfo(itemId), []);
  } catch (err) {
    console.error('[hmi-core] 动作 js 执行失败', err);
  }
};
/**
 * 页级事件的 customCode 执行器
 *
 * maotu 用 `new Function('$item_info','$args', code)` 编译执行；hmi-core 同样允许执行
 * （这是 customCode 的既定语义），但捕获异常，避免一条坏代码打断整条事件链；
 * $item_info 传入被改图元（含 id / title / props），比 maotu 的 undefined 更有用。
 */
const runCustomCode = (code: string, ctx: AttrChangeContext) => runJsFor(code, ctx.id);

/** 动作表执行上下文：doneJson 用 getter 实时取值（审查 H3） */
const actionContext = (item?: IDoneJson) => ({
  get doneJson() {
    return currentDoc();
  },
  item,
  timers: actionTimers,
  emit: (_type: 'onAction', payload: { itemId: string; action: IPenAction }) => {
    emits('onAction', payload);
  },
  runJs: (code: string) => runJsFor(code, item?.id ?? '')
});

/** 页级事件的 actions 动作表（item 为 undefined，target 必须显式给） */
const dispatchPageActions = (eventList: IDoneJsonEventList[], eventId: string) => {
  const event = eventList.find((e) => e.id === eventId);
  if (!event?.actions?.length) return;
  runPenActions(event.actions, actionContext());
};
/**
 * 图元事件的 actions 动作表入口（render-core 经注入的运行时调用）
 * setProps/js 库内执行，link/navigate/dialog/emit 经 onAction 事件结构化上抛宿主
 * （window.open / 路由 / 弹窗属于宿主 app，内核不做 IO 与导航）。
 */
const runActionsForEvent = (itemId: string, eventId: string) => {
  const item = done_json.value.find((f) => f.id === itemId);
  const event = item?.events?.find((e) => e.id === eventId);
  if (!event?.actions?.length) return;
  runPenActions(event.actions, actionContext(item));
};

const setItemAttrByID = (id: string, key: string, val: any) => {
  // 对齐 maotu 0.6.x bundle:76156：页级 setItemAttrByID 事件在**实际写入前**触发
  const results = dispatchPageEvents(event_list.value, { id, key, val } as AttrChangeContext, currentDoc(), runCustomCode);
  results.filter((r) => r.matched).forEach((r) => dispatchPageActions(event_list.value, r.eventId));
  return setItemAttr(id, key, val, done_json.value);
};
const setItemAttrs = (info: { id: string; key: string; val: any }[]) => {
  info.forEach((f) => {
    setItemAttr(f.id, f.key, f.val, done_json.value);
  });
};
const getItemAttrByID = (id: string, key: string, _val?: any) => {
  return getItemAttr(id, key, done_json.value);
};
const onMouseWheel = (e: any) => {
  if (e.ctrlKey && mtPreviewProps.canZoom) {
    e.preventDefault();
    e.stopPropagation();
    if (e.deltaY > 0) {
      canvas_cfg.value.scale = (canvas_cfg.value.scale * 10 - 1) / 10;
    } else if (e.deltaY < 0) {
      canvas_cfg.value.scale = (canvas_cfg.value.scale * 10 + 1) / 10;
    }
  }
};
const setItemAttrByIDAsync = (id: string, key: string, val: any) => {
  // 通过改变属性的事件去设置值时 需要转换成宏任务 不然多个事件判断会有问题
  setTimeout(() => {
    setItemAttrByID(id, key, val);
  }, 0);
};

// ── 图元事件运行时（实例绑定）──────────────────────────────────────────────
const liveRuntime: ItemEventRuntime = {
  getItemAttr: (id, path) => getItemAttrByID(id, path),
  // 与 window.$setItemAttrByID 一致：经宏任务写入（见 setItemAttrByIDAsync 的说明）
  setItemAttr: (id, path, val) => setItemAttrByIDAsync(id, path, val),
  compare: (a, op, b) => compare(a, op, b),
  runCustomCode: (code, item, args) => {
    try {
      // eslint-disable-next-line no-new-func
      new Function('$item_info', '$args', code)(item, args);
    } catch (err) {
      console.error('[hmi-core] 图元自定义代码执行失败', err);
    }
  },
  runActions: (itemId, eventId) => runActionsForEvent(itemId, eventId)
};
provide(ITEM_EVENT_RUNTIME, computed<ItemEventRuntime>(() => (isLive.value ? liveRuntime : noopRuntime())));

// ── window 全局句柄（审查 H4）─────────────────────────────────────────────
// custom_code 里按既定写法直接引用这些全局名。只有实时模式注册；记录归属，
// 卸载时只删仍属于本实例的句柄（被后挂实例覆盖的不动），共享值按引用计数删。
const SHARED_GLOBALS: Record<string, unknown> = { $mtElMessage: ElMessage, $mtElMessageBox: ElMessageBox };
const sharedUsers = new Map<string, number>();
let ownedGlobals: Array<{ name: string; fn: unknown }> = [];
const gwin = () => window as unknown as Record<string, unknown>;
const unregisterGlobals = () => {
  for (const { name, fn } of ownedGlobals) {
    if (gwin()[name] === fn) delete gwin()[name];
  }
  ownedGlobals = [];
  for (const name of sharedUsers.keys()) {
    const left = (sharedUsers.get(name) ?? 0) - 1;
    if (left <= 0) {
      delete gwin()[name];
      sharedUsers.delete(name);
    } else {
      sharedUsers.set(name, left);
    }
  }
};
const registerGlobals = () => {
  unregisterGlobals();
  if (!isLive.value) return;
  const suffix = preview_sign.value;
  for (const [base, value] of Object.entries(SHARED_GLOBALS)) {
    const name = base + suffix;
    gwin()[name] = value;
    sharedUsers.set(name, (sharedUsers.get(name) ?? 0) + 1);
  }
  const own: Record<string, unknown> = {
    $setItemAttrByID: (id: string, key: string, val: any) => setItemAttrByIDAsync(id, key, val),
    $getItemAttrByID: getItemAttrByID,
    $previewCompareVal: (val1: unknown, operator: string, val2: unknown) => compare(val1, operator, val2),
    $mtEventCallBack: (type: string, item_id: string, ...args: any[]) => emits('onEventCallBack', type, item_id, ...args),
    $mtRunActions: runActionsForEvent
  };
  for (const [base, fn] of Object.entries(own)) {
    const name = base + suffix;
    gwin()[name] = fn;
    ownedGlobals.push({ name, fn });
  }
};

// ── 帧动画生命周期（批次 B2）─────────────────────────────────────────────
const animRunners = new Map<string, AnimationRunner>();
const teardownAnimations = () => {
  animRunners.forEach((r) => r.stop());
  animRunners.clear();
};
const setupAnimations = () => {
  if (!isLive.value) return;
  teardownAnimations();
  for (const item of done_json.value) {
    const anims = (item as IDoneJson).animations;
    if (!anims?.length) continue;
    const initial: AnimatableState = {
      left: item.binfo.left,
      top: item.binfo.top,
      width: item.binfo.width,
      height: item.binfo.height,
      angle: item.binfo.angle,
      opacity: (item as IDoneJson).opacity ?? 1
    };
    const runner = new AnimationRunner(anims, initial, (state) => {
      // 写回响应式数据（render-core 据此渲染）
      item.binfo.left = state.left;
      item.binfo.top = state.top;
      item.binfo.width = state.width;
      item.binfo.height = state.height;
      item.binfo.angle = state.angle;
      // 审查 M4：opacity 写到图元的 opacity 字段，由 mt-dzr 绑定到根元素 style
      (item as IDoneJson).opacity = state.opacity;
    });
    animRunners.set(item.id, runner);
    // autoPlay：首个动画（meta2d 的 play 字段简化为首动画自动启动）
    runner.play(anims[0].name);
  }
};

/**
 * 装载文档（onMounted 与 setImportJson 共用）。
 * 审查 H3：换文档前先 dispose 上一份文档注册的定时器——否则操作员切到别的画面后，
 * 旧画面的定时器仍在跑：继续上抛 navigate/link、继续执行 js。
 */
const loadDocument = (exportJson: IExportJson) => {
  actionTimers.dispose();
  const { canvasCfg, gridCfg, importDoneJson, eventList, previewSign } = normalizeDocument(
    exportJson as IExportJson & { eventList?: unknown[]; eventFlow?: unknown[]; previewSign?: string },
    leftAsideStore as unknown as import('../../compat/document').RegisteredConfig,
    (msg) => console.warn('[hmi-core]', msg)
  );
  canvas_cfg.value = canvasCfg;
  grid_cfg.value = gridCfg;
  done_json.value = importDoneJson as unknown as typeof done_json.value;
  event_list.value = (eventList ?? []) as IDoneJsonEventList[];
  if (preview_sign.value !== (previewSign ?? '')) {
    preview_sign.value = previewSign ?? '';
    registerGlobals();
  }
  if (isLive.value) {
    // 对齐 maotu 0.6.x：装载完成后执行一次 mounted 页级事件，再装载帧动画
    const results = dispatchMountedEvents(event_list.value, currentDoc(), runCustomCode);
    results.filter((r) => r.matched).forEach((r) => dispatchPageActions(event_list.value, r.eventId));
    setupAnimations();
  }
  return true;
};

{
  const _app = getCurrentInstance()?.appContext.app;
  if (_app) registerBuiltinVueSymbols(_app);
}
onMounted(() => {
  registerGlobals();
  if (mtPreviewProps.exportJson) loadDocument(mtPreviewProps.exportJson);
});
onUnmounted(() => {
  teardownAnimations();
  actionTimers.dispose();
  unregisterGlobals();
});
const setImportJson = (exportJson: IExportJson) => loadDocument(exportJson);

/** 点位直写（bind_attr 连续量直通 + trigger 离散求值） */
const setDevicePointByID = (bindId: string, val: unknown) => {
  const result = applyPoint(done_json.value as unknown as IDoneJson[], bindId, val);
  // customCode 由宿主执行（本层不执行任意代码）；沿用已有的 window.$ 全局约定
  for (const code of result.customCodes) {
    try {
      // eslint-disable-next-line no-new-func
      new Function('$item_info', code)({ id: bindId });
    } catch (err) {
      console.error('[hmi-core] customCode 执行失败', err);
    }
  }
  return result;
};

defineExpose({
  setItemAttrByID,
  setImportJson,
  setItemAttrs,
  setDevicePointByID,
});
</script>
<style scoped>
.canvasArea {
  position: relative;
  transform: v-bind('`scale(${canvas_cfg.scale})`');
  transform-origin: left top;
  width: v-bind('canvas_cfg.width + "px"');
  height: v-bind('canvas_cfg.height + "px"');
  background-color: v-bind('canvas_cfg.color');
  background-image: v-bind('"url("+canvas_cfg.img+")"');
}
</style>
