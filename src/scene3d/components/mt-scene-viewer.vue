<template>
  <div class="mt-scene-viewer">
    <div ref="host" class="mt-scene-stage">
      <div v-if="loadError" class="mt-scene-error">场景加载失败：{{ loadError }}</div>
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 3D 运行壳（里程碑 B2；P2-1 起是**唯一**运行器壳）。
 *
 * 与 2D MtPreview 的分工同构：内核装场景 + 应用绑定求值；
 * **实时数据由宿主喂**——`setObjectField(field, value)`（宿主 SSE onPoint 调它），
 * 内核经 B1 的 evalPointToBindings 求值出效果决策，落到 vendor SceneManager。
 *
 * 两种装配方式（同一份落地面，宿主不得再复制）：
 *   1) 全托管：只传 `sceneId` + `storeAdapter`，本组件自己 `adapter.load`；
 *   2) 宿主已加载：额外传 `doc`（v2 运行页在分派前已 GET 过）——**不再二次 GET**。
 * 装配完成后宿主调 `registerSceneManager(sm)`，再经 `setObjectField` 喂点位。
 *
 * B2 范围说明：设备 HUD、相机联动、hover 提示、告警色板等宿主语义在应用层；
 * 本组件保证「文档 + 数据驱动渲染」的核心闭环。
 */
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { provideSceneRuntime } from '../runtime-context';
import { evalPointToBindings, evalBinding } from '../runtime';
import type { SceneStoreAdapter } from '../store-adapter';
import type { SceneDoc } from '../scene-doc';
import type { ViewerSceneManagerLike } from '../viewer-effects';
import { applyBindingEffect } from '../viewer-effects';

type MtSceneViewerProps = {
  sceneId: string;
  storeAdapter: SceneStoreAdapter;
  /** 宿主已加载的文档（提供后跳过内部加载，避免重复 GET） */
  doc?: SceneDoc | null;
};

const props = withDefaults(defineProps<MtSceneViewerProps>(), { doc: null });

const emits = defineEmits<{
  /** 文档就绪（内部加载完成或宿主传入 doc）：宿主据此装配 SceneManager */
  (e: 'loaded', doc: SceneDoc): void;
  /** 内部加载失败（宿主可据此显示状态；内核不吞错） */
  (e: 'load-error', message: string): void;
}>();

const host = ref<HTMLElement>();
const loadError = ref('');

let sceneManager: ViewerSceneManagerLike | null = null;
let doc: SceneDoc | null = props.doc ?? null;

provideSceneRuntime({
  sceneId: props.sceneId,
  storeAdapter: props.storeAdapter,
  assetLibrary: { list: () => [], byId: () => undefined },
});

const createdLabels = new Set<string>();

/** 把一条效果决策落到场景对象（B1 的 BindingEffect 渲染端；实现见 viewer-effects.ts） */
function applyEffect(bid: string, effect: ReturnType<typeof evalBinding>): boolean {
  return applyBindingEffect(sceneManager, bid, effect, createdLabels);
}

/**
 * 宿主喂数据入口（与 2D `setDevicePointByID` 同构）：SSE onPoint 调它。
 * 返回应用到的绑定数（宿主可据此更新「订阅 N 点」状态）。
 */
function setObjectField(field: string, value: number): number {
  if (!doc) return 0;
  let n = 0;
  for (const { binding, effect } of evalPointToBindings(doc, field, value)) {
    if (applyEffect(binding.targetBid, effect)) n++;
  }
  return n;
}

/**
 * 注册场景工厂（宿主装配 vendor SceneManager 后调它——vendor 装配依赖 three 环境，
 * 由宿主页面负责 import three 并构建；内核只消费最小面）。
 */
function registerSceneManager(sm: ViewerSceneManagerLike): void {
  sceneManager = sm;
}

/** 注册加载好的文档（宿主自己 load 后交回；切换文档时清空标签集合） */
function setDocument(d: SceneDoc): void {
  createdLabels.clear();
  doc = d;
  emits('loaded', d);
}

// 宿主传入已加载文档（v2 运行页）：同步内部引用；后续换文档同走这里
watch(
  () => props.doc,
  (d) => {
    if (!d) return;
    createdLabels.clear();
    doc = d;
  },
  { immediate: true },
);

onMounted(async () => {
  // 宿主已给文档则不再 GET（P2-1：消除运行页与壳层的重复加载）。
  // 在 onMounted 发 loaded 而不是 immediate watch：宿主监听方要等自己的 slot DOM
  // （canvas 容器）就绪后才能装配引擎。
  if (doc) {
    emits('loaded', doc);
    return;
  }
  try {
    const r = await props.storeAdapter.load(props.sceneId);
    if (r) {
      doc = r.doc;
      emits('loaded', r.doc);
    }
  } catch (e) {
    const msg = (e as Error).message ?? String(e);
    loadError.value = msg;
    emits('load-error', msg);
  }
});
onBeforeUnmount(() => {
  createdLabels.clear();
  sceneManager = null;
});

defineExpose({
  setObjectField,
  registerSceneManager,
  setDocument,
  getDoc: () => doc,
});
</script>

<style scoped>
.mt-scene-viewer { width: 100%; height: 100%; position: relative; }
.mt-scene-stage { width: 100%; height: 100%; position: relative; background: var(--hmi-workspace-bg, var(--el-bg-color-page, #040b16)); }
.mt-scene-error {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  color: var(--el-color-danger, #c25353); font-size: 14px;
}
</style>
