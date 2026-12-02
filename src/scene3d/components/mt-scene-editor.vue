<template>
  <div class="mt-scene-editor">
    <!-- 3D 编辑器壳（B2）：vendor 面板 + 注入式存储/资产。
         与宿主页面的分工：导航/登录/主题/预览开窗属宿主；本组件只管编辑器本体。 -->
    <div class="mt-scene-body">
      <aside class="mt-scene-left">
        <div class="mt-scene-tree"><SceneTree /></div>
        <div class="mt-scene-library"><LibraryPanel /></div>
      </aside>

      <section class="mt-scene-center">
        <div class="mt-scene-stage">
          <!-- [B2] PATCH-02 重写：sceneId 经 SceneRuntimeContext 注入，Viewport 不再读 route -->
          <Viewport :key="sceneId" />
        </div>
      </section>

      <aside class="mt-scene-right">
        <div class="mt-scene-tabs">
          <button
            v-for="t in tabs"
            :key="t.id"
            class="mt-scene-tab"
            :class="{ active: activeTab === t.id }"
            @click="activeTab = t.id"
          >{{ t.label }}</button>
        </div>
        <div class="mt-scene-panel">
          <PropertiesPanel v-show="activeTab === 'properties'" />
          <MaterialPanel v-show="activeTab === 'material'" />
          <AnimationPanel v-show="activeTab === 'animation'" />
          <SceneSettingsPanel v-show="activeTab === 'settings'" />
          <BindingPanel
            v-if="doc"
            v-show="activeTab === 'binding'"
            :doc="doc" :selected-bid="selectedBid" :selected-name="selectedName"
            :has-animation="hasAnimation"
            :device-tree="deviceTree"
            @update-doc="onDocUpdate"
          />
          <EventPanel
            v-if="doc"
            v-show="activeTab === 'event'"
            :doc="doc" :selected-bid="selectedBid" :selected-name="selectedName"
            @update-doc="onDocUpdate"
          />
        </div>
      </aside>
    </div>

    <!-- C1：底栏 40px（与 2D el-footer 同度量）；vendor Toolbar 从舞台底部移入 -->
    <footer class="mt-scene-footer">
      <Toolbar class="mt-scene-toolbar" />
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import Viewport from '../vendor/meteor3d/editor/components/Viewport.vue';
import SceneTree from '../vendor/meteor3d/editor/components/SceneTree.vue';
import PropertiesPanel from '../vendor/meteor3d/editor/components/PropertiesPanel.vue';
import MaterialPanel from '../vendor/meteor3d/editor/components/MaterialPanel.vue';
import AnimationPanel from '../vendor/meteor3d/editor/components/AnimationPanel.vue';
import SceneSettingsPanel from '../vendor/meteor3d/editor/components/SceneSettingsPanel.vue';
import LibraryPanel from '../vendor/meteor3d/editor/components/LibraryPanel.vue';
import Toolbar from '../vendor/meteor3d/editor/components/Toolbar.vue';
import BindingPanel from './BindingPanel.vue';
import EventPanel from './EventPanel.vue';
import { useEditorStore } from '../vendor/meteor3d/editor/stores/editorStore.js';
import { setSceneServiceBridge } from '../vendor/meteor3d/editor/services/sceneService.js';
import { provideSceneRuntime } from '../runtime-context';
import type { SceneStoreAdapter, SceneSaveResult } from '../store-adapter';
import type { SceneAssetLibrary } from '../asset-library';
import type { SceneDoc } from '../scene-doc';

type MtSceneEditorProps = {
  sceneId: string;
  /** 宿主的场景存储实现（rs-iot `/api/v1/scenes` 等） */
  storeAdapter: SceneStoreAdapter;
  /** 宿主的行业资产库（缺省 = 空物料库） */
  assetLibrary?: SceneAssetLibrary;
  /** 自动保存间隔毫秒；0 = 关闭（默认 0——宿主决定节奏） */
  autoSaveMs?: number;
  /** [B3] 宿主设备树提供者（绑定面板「选点位」用；后端能力注入，内核不做 IO） */
  deviceTree?: () => Promise<import('../device-tree-types').RichDeviceNode[]>;
};

const props = withDefaults(defineProps<MtSceneEditorProps>(), {
  assetLibrary: undefined,
  autoSaveMs: 0,
});

const emits = defineEmits([
  /** 文档变化（绑定/事件面板写回；宿主可同步自己的状态） */
  'docChange',
  /** 保存完成（成功与否 + 结果） */
  'saved',
]);

const tabs = [
  { id: 'properties', label: '属性' },
  { id: 'material', label: '材质' },
  { id: 'animation', label: '动画' },
  { id: 'binding', label: '绑定' },
  { id: 'event', label: '事件' },
  { id: 'settings', label: '场景' },
] as const;

const activeTab = ref<(typeof tabs)[number]['id']>('properties');
const doc = ref<SceneDoc | null>(null);
const dirty = ref(false);

/** [B2] 注入运行时上下文——vendor 组件（Viewport/Toolbar/LibraryPanel）经 useSceneRuntime 消费 */
provideSceneRuntime({
  get sceneId() { return props.sceneId; },
  storeAdapter: props.storeAdapter,
  get assetLibrary() { return props.assetLibrary as SceneAssetLibrary ?? emptyFallback; },
  autoSaveMs: props.autoSaveMs,
  // 保存初始视角的唯一写路径：走 B3 的语义层合并 + adapter.save（见 saveDoc）
  saveInitialView: async (view: { position?: [number, number, number]; target?: [number, number, number] }) => {
    if (!doc.value) throw new Error('场景未加载，无法保存初始视角');
    doc.value = {
      ...doc.value,
      scene: { ...(doc.value.scene ?? {}), initialView: view },
    };
    dirty.value = true;
    return saveDoc();
  },
});
import { emptyAssetLibrary } from '../asset-library';
const emptyFallback = emptyAssetLibrary();

const editorStore = useEditorStore();
const selectedBid = computed(() => (editorStore.selectedObject as { userData?: { bid?: string } } | null)?.userData?.bid ?? '');
const selectedName = computed(() => (editorStore.selectedObject as { name?: string } | null)?.name ?? '');
const hasAnimation = computed(() => {
  const o = editorStore.selectedObject as { animations?: unknown[] } | null;
  return Array.isArray(o?.animations) && o.animations.length > 0;
});

/** 语义层实时同步（hmi-studio 静默丢数据教训）：任何保存路径都带上最新 bindings/events/meta */
watch(doc, (d) => { if (d) emits('docChange', d); }, { deep: true });

/** 面板改动写回本地 doc 并置脏（不立即保存——由宿主/自动保存决定时机） */
function onDocUpdate(next: SceneDoc): void {
  doc.value = next;
  dirty.value = true;
}

/**
 * 保存当前编辑态并等待真正落库（成功返回 true）。
 * 与 vendor Toolbar 的 💾 同一条链路（上游序列化 objects/scene → 宿主适配器落库），但可 await。
 * 上游 vendor 的保存面挂在 `window.editor.persistenceManager`（vendor 内部装配）。
 */
type UpstreamPersistence = { saveScene(opts?: { allowIncomplete?: boolean }): Promise<void> };
function upstreamPersistence(): UpstreamPersistence | null {
  const ed = (window as unknown as { editor?: { persistenceManager?: UpstreamPersistence } }).editor;
  return ed?.persistenceManager ?? null;
}

/** 语义层合并：bindings/events 上游序列化不携带，由本组件经 docChange 前置入适配器。
 *  B2 阶段适配器由宿主实现——宿主的 save() 收到完整 SceneDoc（含语义层），无合并缺口。 */

async function saveDoc(): Promise<boolean> {
  if (!doc.value) return false;
  const pm = upstreamPersistence();
  if (!pm) return false;
  try {
    await pm.saveScene();
    dirty.value = false;
    return true;
  } catch (e) {
    console.error('[hmi-core] 场景保存失败', e);
    return false;
  }
}

/** 手动保存（供宿主顶栏「保存」按钮经 ref 调用；也可由自动保存触发） */
async function save(): Promise<SceneSaveResult> {
  if (!doc.value) return { ok: false, reason: 'invalid', message: '场景未加载完成' };
  const pm = upstreamPersistence();
  if (!pm) return { ok: false, reason: 'invalid', message: '编辑器尚未就绪' };
  try {
    await pm.saveScene();
    dirty.value = false;
    const r: SceneSaveResult = { ok: true, version: -1 };
    emits('saved', r);
    return r;
  } catch (e) {
    const r: SceneSaveResult = { ok: false, reason: 'invalid', message: (e as Error).message ?? String(e) };
    emits('saved', r);
    return r;
  }
}

let autoTimer = 0;
/** [C3] 主题切换 → 视口重算（背景/网格）；观察 html.dark（宿主主题链的唯一出口） */
let themeObserver: MutationObserver | null = null;
function watchViewportTheme(): void {
  if (themeObserver || typeof document === 'undefined') return;
  themeObserver = new MutationObserver(() => {
    const ed = (window as unknown as { editor?: { sceneManager?: { setViewportTheme?: () => void } } }).editor;
    ed?.sceneManager?.setViewportTheme?.();
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
}
onBeforeUnmount(() => { themeObserver?.disconnect(); themeObserver = null; });
onMounted(async () => {
  // 保存桥（SceneSettingsPanel 的「保存初始视角」经 sceneService 走这里；视角本体
  // 已在 provideSceneRuntime 的 saveInitialView 里写入 doc.scene.initialView）
  setSceneServiceBridge({ saveInitialView: async () => saveDoc() });

  // 初始文档从宿主适配器装载（bindings/events 语义层供面板编辑）
  try {
    const r = await props.storeAdapter.load(props.sceneId);
    if (r) doc.value = r.doc;
  } catch (e) {
    console.error('[hmi-core] 场景读取失败', e);
  }

  watchViewportTheme();

  // 自动保存：只在脏时保存；间隔 0 = 关闭
  if (props.autoSaveMs > 0) {
    autoTimer = window.setInterval(() => {
      if (!dirty.value || !doc.value) return;
      void saveDoc();
    }, props.autoSaveMs);
  }
});
onBeforeUnmount(() => {
  if (autoTimer) { window.clearInterval(autoTimer); autoTimer = 0; }
});

defineExpose({
  save,
  /** 当前文档（宿主只读） */
  getDoc: () => doc.value,
  /** 脏标记（宿主顶栏「未保存」徽标） */
  isDirty: () => dirty.value,
});
</script>

<style scoped>
.mt-scene-editor { height: 100%; display: flex; flex-direction: column; background: var(--el-bg-color); }
.mt-scene-body { flex: 1; min-height: 0; display: flex; }
.mt-scene-left {
  width: 200px; flex-shrink: 0; display: flex; flex-direction: column;
  border-right: 1px solid var(--hmi-border, var(--el-border-color-light));
}
/* C1：底栏 40px——vendor Toolbar（原在舞台内约 50px）整体收纳，与 2D footer 同度量 */
.mt-scene-footer {
  height: 40px; flex: 0 0 40px; display: flex; align-items: center;
  border-top: 1px solid var(--hmi-border, var(--el-border-color-light));
  overflow: hidden;
}
.mt-scene-footer :deep(.toolbar) { padding: 4px 10px; background: transparent; }
.mt-scene-tree { flex: 1; min-height: 0; overflow: auto; }
.mt-scene-library { flex: 0 0 45%; min-height: 0; overflow: auto; border-top: 1px solid var(--hmi-border, var(--el-border-color-light)); }
.mt-scene-center { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.mt-scene-stage { flex: 1; min-height: 0; position: relative; }
.mt-scene-stage :deep(.viewport-container) { width: 100%; height: 100%; }
.mt-scene-toolbar { flex-shrink: 0; }
.mt-scene-right {
  width: 260px; flex-shrink: 0; display: flex; flex-direction: column;
  border-left: 1px solid var(--hmi-border, var(--el-border-color-light));
}
.mt-scene-tabs { display: flex; flex-shrink: 0; border-bottom: 1px solid var(--hmi-border, var(--el-border-color-light)); }
.mt-scene-tab {
  flex: 1; padding: 7px 0; font-size: 12px; cursor: pointer;
  background: transparent; border: none; color: var(--hmi-text-2, var(--el-text-color-regular));
  border-bottom: 2px solid transparent;
}
.mt-scene-tab.active { color: var(--hmi-accent, var(--el-color-primary)); border-bottom-color: var(--hmi-accent, var(--el-color-primary)); font-weight: 600; }
.mt-scene-panel { flex: 1; min-height: 0; overflow: auto; }
</style>
