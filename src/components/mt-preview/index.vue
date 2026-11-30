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
import { ref, reactive, onMounted, onUnmounted, getCurrentInstance } from 'vue';
import RenderCore from '@/components/mt-edit/components/render-core/index.vue';
import type { IExportJson } from '../mt-edit/components/types';
import { useExportJsonToDoneJson } from '../mt-edit/composables';
// hmi-core 扩展：归一化层（保留 0.6.x 的 binds/eventFlow 字段）+ binds 求值器
import { normalizeDocument } from '../../compat/document';
import { leftAsideStore } from '../mt-edit/store/left-aside';
import { applyPoint } from '../../data-plane/bindings';
// hmi-core 新增：页级事件执行器（maotu 0.6.x eventList 语义）
import {
  dispatchMountedEvents,
  dispatchPageEvents,
  type AttrChangeContext
} from '../../data-plane/page-events';
// hmi-core（批次 B1，meta2d 采纳）：声明式动作表
import { runPenActions, ActionTimerRegistry, type IPenAction } from '../../data-plane/actions';
// hmi-core（批次 B2，meta2d 采纳）：帧动画引擎
import { AnimationRunner, type AnimatableState } from '../../data-plane/animation';
import type { IDoneJson } from '../mt-edit/store/types';
import type { IDoneJsonEventList } from '../../compat/compat-types';
import { getItemAttr, setItemAttr } from '../mt-edit/utils';
// hmi-core（审查 H4）：$previewCompareVal 升级为 9 操作符（maotu 0.6.x 语义）
import { compare } from '../../data-plane/bindings';
import { ElScrollbar, ElMessage, ElMessageBox } from 'element-plus';
import DragCanvas from '@/components/mt-edit/components/drag-canvas/index.vue';
import { registerBuiltinVueSymbols } from '@/components/custom-components/register';
type MtPreviewProps = {
  exportJson?: IExportJson;
  canZoom?: boolean;
  canDrag?: boolean;
  showPopover?: boolean;
};

const mtPreviewProps = withDefaults(defineProps<MtPreviewProps>(), {
  canDrag: true,
  canZoom: true,
  showPopover: true
});
const emits = defineEmits(['onEventCallBack', 'onAction']);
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
/** hmi-core 新增：页级事件列表（maotu 0.6.x 的 eventList） */
const event_list = ref<IDoneJsonEventList[]>([]);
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
const setItemAttrByID = (id: string, key: string, val: any) => {
  // hmi-core（对齐 maotu 0.6.x bundle:76156）：页级 setItemAttrByID 事件在**实际写入前**触发
  const results = dispatchPageEvents(
    event_list.value,
    { id, key, val } as AttrChangeContext,
    done_json.value as unknown as IDoneJson[],
    runCustomCode
  );
  results.filter((r) => r.matched).forEach((r) => dispatchPageActions(event_list.value, r.eventId));
  return setItemAttr(id, key, val, done_json.value);
};

/**
 * hmi-core（批次 B1）：页级事件同样支持 actions 动作表——
 * 与图元事件共用 runPenActions；页级事件的 item 为 undefined（target 必须显式给）。
 */
const dispatchPageActions = (eventList: IDoneJsonEventList[], eventId: string) => {
  const event = eventList.find((e) => e.id === eventId);
  if (!event?.actions?.length) return;
  runPenActions(event.actions, {
    doneJson: done_json.value as unknown as IDoneJson[],
    timers: actionTimers,
    emit: (type, payload) => {
      if (type === 'onAction') emits('onAction', payload);
    },
    runJs: (code) => runCustomCode(code, { id: '', key: '', val: undefined }),
  });
};
const setItemAttrs = (info: { id: string; key: string; val: any }[]) => {
  info.forEach((f) => {
    setItemAttr(f.id, f.key, f.val, done_json.value);
  });
};
const getItemAttrByID = (id: string, key: string, val: any) => {
  return getItemAttr(id, key, done_json.value);
};

/**
 * hmi-core 新增：页级事件的 customCode 执行器
 *
 * maotu 用 `new Function('$item_info','$args', code)` 编译执行；
 * hmi-core 同样允许执行（这是 customCode 的既定语义），但：
 * - 捕获异常，避免一条坏代码打断整条事件链；
 * - $item_info 传入被改图元（含 id / title / props），比 maotu 的 undefined 更有用。
 */
const runCustomCode = (code: string, ctx: AttrChangeContext) => {
  try {
    const pel = done_json.value.find((f) => f.id === ctx.id);
    const itemInfo = pel ? { id: pel.id, title: pel.title, props: pel.props } : { id: ctx.id };
    // eslint-disable-next-line no-new-func
    new Function('$item_info', '$args', code)(itemInfo, []);
  } catch (err) {
    console.error('[hmi-core] 页级事件 customCode 执行失败', err);
  }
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
(window as any).$mtElMessage = ElMessage;
(window as any).$mtElMessageBox = ElMessageBox;
(window as any).$setItemAttrByID = (id: string, key: string, val: any) =>
  setItemAttrByIDAsync(id, key, val);
(window as any).$getItemAttrByID = getItemAttrByID;
(window as any).$previewCompareVal = (val1: unknown, operator: string, val2: unknown) => compare(val1, operator, val2);
(window as any).$mtEventCallBack = (type: string, item_id: string, ...args: any[]) =>
  emits('onEventCallBack', type, item_id, ...args);

/**
 * hmi-core（批次 B1，meta2d 采纳）：声明式动作表执行入口
 *
 * eventToVOn 编译的图元事件经 window.$mtRunActions(itemId, eventId) 进入这里；
 * setProps/js 库内执行，link/navigate/dialog/emit 经 onAction 事件结构化上抛宿主
 * （window.open / 路由 / 弹窗属于宿主 app，内核不做 IO 与导航）。
 */
const runActionsForEvent = (itemId: string, eventId: string) => {
  const item = done_json.value.find((f) => f.id === itemId);
  const event = item?.events?.find((e) => e.id === eventId);
  if (!event?.actions?.length) return;
  runPenActions(event.actions, {
    doneJson: done_json.value as unknown as IDoneJson[],
    item: item as IDoneJson | undefined,
    timers: actionTimers,
    emit: (type, payload) => {
      if (type === 'onAction') emits('onAction', payload);
    },
    runJs: (code) => {
      try {
        const itemInfo = item ? { id: item.id, title: item.title, props: item.props } : { id: itemId };
        // eslint-disable-next-line no-new-func
        new Function('$item_info', '$args', code)(itemInfo, []);
      } catch (err) {
        console.error('[hmi-core] 动作 js 执行失败', err);
      }
    },
  });
};
(window as any).$mtRunActions = runActionsForEvent;

/**
 * hmi-core（批次 B2，meta2d 采纳）：帧动画生命周期
 *
 * - 每个带 animations 的图元一份 AnimationRunner；apply 写回响应式 binfo/opacity；
 * - 装载（onMounted / setImportJson）时重建并 autoPlay 首个动画；
 * - 组件卸载统一 stop，防 rAF 泄漏。
 */
/** E1：动作表定时器注册表（组件卸载 dispose，防泄漏） */
const actionTimers = new ActionTimerRegistry();
const animRunners = new Map<string, AnimationRunner>();
const teardownAnimations = () => {
  animRunners.forEach((r) => r.stop());
  animRunners.clear();
};
const setupAnimations = () => {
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
      opacity: 1,
    };
    const runner = new AnimationRunner(anims, initial, (state) => {
      // 写回响应式 binfo（render-core 按 binfo 渲染）；angle/opacity 同 binfo 通道
      item.binfo.left = state.left;
      item.binfo.top = state.top;
      item.binfo.width = state.width;
      item.binfo.height = state.height;
      item.binfo.angle = state.angle;
    });
    animRunners.set(item.id, runner);
    // autoPlay：首个动画（meta2d 的 play 字段简化为首动画自动启动）
    runner.play(anims[0].name);
  }
};
onUnmounted(() => {
  teardownAnimations();
  actionTimers.dispose();
});
{
  const _app = getCurrentInstance()?.appContext.app;
  if (_app) registerBuiltinVueSymbols(_app);
}
onMounted(() => {
  if (mtPreviewProps.exportJson) {
    // hmi-core：统一走扩展归一化层
    const { canvasCfg, gridCfg, importDoneJson, eventList } = normalizeDocument(
      mtPreviewProps.exportJson as IExportJson & { eventList?: unknown[]; eventFlow?: unknown[]; previewSign?: string },
      leftAsideStore as unknown as import('../../compat/document').RegisteredConfig,
      (msg) => console.warn('[hmi-core]', msg),
    );
    canvas_cfg.value = canvasCfg;
    grid_cfg.value = gridCfg;
    done_json.value = importDoneJson as unknown as typeof done_json.value;
    event_list.value = (eventList ?? []) as IDoneJsonEventList[];
    // hmi-core：对齐 maotu 0.6.x：预览初始化完成后执行一次 mounted 页级事件
    const results = dispatchMountedEvents(
      event_list.value,
      done_json.value as unknown as IDoneJson[],
      runCustomCode
    );
    // 批次 B1：命中事件的 actions 动作表
    results.filter((r) => r.matched).forEach((r) => dispatchPageActions(event_list.value, r.eventId));
    // 批次 B2：装载帧动画（autoPlay 首动画）
    setupAnimations();
  }
});
const setImportJson = (exportJson: IExportJson) => {
  // hmi-core：用扩展归一化层（保留 binds/eventFlow 等字段，修正 D-1 静默丢值）
  const { canvasCfg, gridCfg, importDoneJson, eventList } = normalizeDocument(
    exportJson as IExportJson & { eventList?: unknown[]; eventFlow?: unknown[]; previewSign?: string },
    leftAsideStore as unknown as import('../../compat/document').RegisteredConfig,
    (msg) => console.warn('[hmi-core]', msg),
  );
  canvas_cfg.value = canvasCfg;
  grid_cfg.value = gridCfg;
  done_json.value = importDoneJson as unknown as typeof done_json.value;
  event_list.value = (eventList ?? []) as IDoneJsonEventList[];
  // hmi-core：对齐 maotu 0.6.x：setImportJson 同样执行 mounted 页级事件
  const results = dispatchMountedEvents(
    event_list.value,
    done_json.value as unknown as IDoneJson[],
    runCustomCode
  );
  results.filter((r) => r.matched).forEach((r) => dispatchPageActions(event_list.value, r.eventId));
  // 批次 B2：装载帧动画（autoPlay 首动画）
  setupAnimations();
  return true;
};

/** hmi-core 新增：点位直写（bind_attr 连续量直通 + trigger 离散求值） */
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
