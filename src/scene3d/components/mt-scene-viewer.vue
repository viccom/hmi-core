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
 * 3D 运行壳（里程碑 B2）。
 *
 * 与 2D MtPreview 的分工同构：内核装场景 + 应用绑定求值；
 * **实时数据由宿主喂**——`setObjectField(field, value)`（宿主 SSE onPoint 调它），
 * 内核经 B1 的 evalPointToBindings 求值出效果决策，落到 vendor SceneManager。
 *
 * B2 范围说明：完整运行页（设备 HUD、相机联动、hover 提示）的宿主接线在 B3 由
 * v2 页面壳承担；本组件保证「载入文档 + 数据驱动渲染」的核心闭环。
 */
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { provideSceneRuntime } from '../runtime-context';
import { evalPointToBindings, evalBinding, prioToHighlightHex } from '../runtime';
import type { SceneStoreAdapter } from '../store-adapter';
import type { SceneDoc } from '../scene-doc';

type MtSceneViewerProps = {
  sceneId: string;
  storeAdapter: SceneStoreAdapter;
};

const props = defineProps<MtSceneViewerProps>();

const host = ref<HTMLElement>();
const loadError = ref('');
/** 求值落点：vendor SceneManager 的最小面（避免 import vendor JS 类型） */
type AnyObj = {
  material?: unknown;
  visible?: boolean;
  children?: AnyObj[];
};
type AnyMat = { color?: { setHex(n: number): void }; emissive?: { setHex(n: number): void }; emissiveIntensity?: number };
type MinimalSceneManager = {
  findObjectByBid(bid: string): unknown;
  highlightManager?: { enable(obj: unknown, opts?: Record<string, unknown>): boolean; disable(obj: unknown): boolean };
};

let sceneManager: MinimalSceneManager | null = null;
let doc: SceneDoc | null = null;

provideSceneRuntime({
  sceneId: props.sceneId,
  storeAdapter: props.storeAdapter,
  assetLibrary: { list: () => [], byId: () => undefined },
});

function materialsOf(obj: AnyObj): AnyMat[] {
  const out: AnyMat[] = [];
  const push = (m: unknown) => { if (m) out.push(m as AnyMat) };
  const mat = obj?.material;
  if (Array.isArray(mat)) mat.forEach(push);
  else push(mat);
  if (Array.isArray(obj?.children)) for (const k of obj.children) out.push(...materialsOf(k));
  return out;
}

/** 把一条效果决策落到场景对象（B1 的 BindingEffect 渲染端） */
function applyEffect(bid: string, effect: ReturnType<typeof evalBinding>): boolean {
  if (!sceneManager || effect.kind === 'none') return false;
  const obj = sceneManager.findObjectByBid(bid) as AnyObj | null;
  if (!obj) return false;
  switch (effect.kind) {
    case 'color':
      for (const m of materialsOf(obj)) m.color?.setHex(effect.hex);
      return true;
    case 'emissive':
      for (const m of materialsOf(obj)) {
        m.emissive?.setHex(effect.hex);
        if (typeof m.emissiveIntensity === 'number') m.emissiveIntensity = effect.intensity;
      }
      return true;
    case 'visible':
      obj.visible = effect.visible;
      return true;
    case 'animationSpeed':
      return true; // vendor AnimationManager 面在 B3 接入
    default:
      return false;
  }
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

/** 告警优先级批量应用（`__prio` 合成点 → 高亮；0 = 关） */
function setPrioByDev(prioByDev: ReadonlyMap<string, number>): number {
  if (!sceneManager || !doc) return 0;
  let n = 0;
  for (const b of doc.bindings ?? []) {
    const prio = prioByDev.get(b.devId ?? '') ?? 0;
    const obj = sceneManager.findObjectByBid(b.targetBid);
    if (!obj) continue;
    if (prio > 0) {
      if (sceneManager.highlightManager?.enable(obj, { color: prioToHighlightHex(prio), intensity: 0.55 })) n++;
    } else {
      sceneManager.highlightManager?.disable(obj);
    }
  }
  return n;
}

/**
 * 注册场景工厂（宿主装配 vendor SceneManager 后调它——vendor 装配依赖 three 环境，
 * B3 的 v2 页面负责 import three 并构建；内核只消费最小面）。
 */
function registerSceneManager(sm: MinimalSceneManager): void {
  sceneManager = sm;
}
/** 注册加载好的文档（B3 的 v2 页面 load 后交回；内核不自己做 IO 以外的校验） */
function setDocument(d: SceneDoc): void { doc = d; }

onMounted(async () => {
  try {
    const r = await props.storeAdapter.load(props.sceneId);
    if (r) doc = r.doc;
  } catch (e) {
    loadError.value = (e as Error).message ?? String(e);
  }
});
onBeforeUnmount(() => { sceneManager = null; });

defineExpose({
  setObjectField,
  setPrioByDev,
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
