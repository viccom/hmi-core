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

      <aside class="mt-scene-right right-panel">
        <div class="mt-scene-tabs">
          <button
            v-for="t in tabs"
            :key="t.id"
            class="mt-scene-tab"
            :class="{ active: activeTab === t.id }"
            @click="activeTab = t.id"
          >{{ t.label }}</button>
        </div>
        <div class="mt-scene-panel panel-content">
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
      <Toolbar class="mt-scene-toolbar edit3d-toolbar" />
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, toRaw, watch } from 'vue';
import { ElMessage } from 'element-plus';
// 审查 A5（2026-12-02）：接回 C2 滑块/主题桥 CSS——此前两份样式从未被任何组件 import
import '../vendor/meteor3d/editor/assets/sidebar-controls.css';
import '../vendor/meteor3d/editor/assets/theme-bridge.css';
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
import { isSceneConflict } from '../doc-merge';
import { getEditorBus, type EditorPersistenceFace } from '../editor-bus';
import type { SceneStoreAdapter, SceneSaveResult } from '../store-adapter';
import type { SceneAssetLibrary } from '../asset-library';
import type { SceneDoc, SceneView } from '../scene-doc';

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
  /** GIS 底图瓦片服务密钥（宿主自己的 key；内核不内置凭据，缺省 = 不加载底图瓦片） */
  tileMapToken?: string;
  /** 场景封面缩略图存储（宿主后端能力；缺省 = 面板保存封面时显式提示失败） */
  thumbnailStore?: (sceneId: string, blob: unknown) => Promise<string>;
};

const props = withDefaults(defineProps<MtSceneEditorProps>(), {
  assetLibrary: undefined,
  autoSaveMs: 0,
  tileMapToken: '',
  thumbnailStore: undefined,
});

const emits = defineEmits([
  /** 文档变化（绑定/事件面板写回；宿主可同步自己的状态） */
  'docChange',
  /** 手动保存（`save()`）完成（成功与否 + 结果；冲突为 `{ok:false, reason:'conflict', currentVersion}`） */
  'saved',
  /**
   * 乐观锁冲突（任何保存路径首次撞 409 时发一次，含 vendor 工具栏 💾 与自动保存）：
   * 自动保存已停——内核不自动重试（重试 = 用本窗口的旧对象覆盖他人修改），宿主应提示刷新/重载。
   */
  'conflict',
  /**
   * 选中对象变化（v0.15.0，宿主集成出口）：载荷是选中对象的 binding id（`bid`），
   * 未选中为 `''`。与 2D 的 `MtEdit.onSelectionChange` 同义——宿主可把「用户正在改哪个
   * 3D 对象」带给 AI 助手等外部能力。只上报，不改变内核选中逻辑。
   */
  'onSelectionChange',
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
/** 乐观锁冲突后置位：自动保存已停，等宿主提示刷新/重载（重新挂载即清除） */
const conflict = ref(false);

/**
 * [B2] 注入运行时上下文——vendor 组件（Viewport/Toolbar/LibraryPanel）经 useSceneRuntime 消费。
 * `doc` 是语义层（bindings/events/meta/initialView）的**唯一真相**：存储桥在每次保存时经
 * `getDoc` 读取（审查 H1，2026-12-02：此前桥只认加载时的文档，面板改动保存即丢）。
 */
provideSceneRuntime({
  get sceneId() { return props.sceneId; },
  storeAdapter: props.storeAdapter,
  get assetLibrary() { return props.assetLibrary as SceneAssetLibrary ?? emptyFallback; },
  // 审查 A2（2026-12-02）：关掉 vendor Toolbar 的无条件定时器，由本组件脏检查自动保存接管（同 hmi-studio Scene3DEditView）
  autoSaveMs: 0,
  getDoc: () => (doc.value ? toRaw(doc.value) : null),
  saveInitialView: (view) => saveInitialViewDoc(view),
  get tileMapToken() { return props.tileMapToken; },
  onConflict: (v) => onConflict(v),
  // [P2-2] 唯一加载通道：vendor loadScene → 桥 → 这里（壳层不再自己 adapter.load）
  onDocLoaded: (id, d) => {
    if (id !== props.sceneId) return; // 切场景瞬间未取消的旧加载
    doc.value = d;
  },
  // [P3-3] 封面存储：宿主注入才可用；未注入时 sceneService 显式报错，不谎报成功
  saveThumbnail: props.thumbnailStore
    ? (id, blob) => props.thumbnailStore!(id, blob)
    : undefined,
});
import { emptyAssetLibrary } from '../asset-library';
const emptyFallback = emptyAssetLibrary();

const editorStore = useEditorStore();
const selectedBid = computed(() => (editorStore.selectedObject as { userData?: { bid?: string } } | null)?.userData?.bid ?? '');
const selectedName = computed(() => (editorStore.selectedObject as { name?: string } | null)?.name ?? '');
// 选中态上报（v0.15.0）：vendor editorStore 的选中对象变化时通知宿主（空串 = 未选中）
watch(selectedBid, (bid) => emits('onSelectionChange', bid));
const hasAnimation = computed(() => {
  const o = editorStore.selectedObject as { animations?: unknown[] } | null;
  return Array.isArray(o?.animations) && o.animations.length > 0;
});

/**
 * vendor 的保存面挂在 `window.editor.persistenceManager`（vendor Viewport 装配后写入）。
 * 本组件与 vendor Toolbar 的 💾 走**同一条链路**：上游序列化 objects/scene → 存储桥
 * （doc-merge）合并本组件文档的语义层 → 宿主 storeAdapter.save（带乐观锁版本）。
 */
function upstreamPersistence(): EditorPersistenceFace | null {
  return getEditorBus()?.persistenceManager ?? null;
}

/** 语义层实时同步：面板改动写进 doc 后上抛（宿主可同步自己的状态） */
watch(doc, (d) => { if (d) emits('docChange', d); }, { deep: true });

/** 面板改动写回本地 doc 并置脏（不立即保存——由宿主/自动保存决定时机） */
function onDocUpdate(next: SceneDoc): void {
  doc.value = next;
  dirty.value = true;
}

/** 冲突处置：停自动保存 + 通知宿主一次（内核不自动重试——重试 = 用本窗口的旧对象覆盖他人修改） */
function onConflict(currentVersion: number): void {
  stopAutosave();
  if (conflict.value) return;
  conflict.value = true;
  ElMessage.warning('场景已被其他窗口修改，自动保存已暂停——请刷新页面后继续编辑');
  emits('conflict', currentVersion);
}

/**
 * 落库（唯一保存入口，可 await）。
 * 冲突不是故障而是业务分支：映射为契约的 `{ok:false, reason:'conflict', currentVersion}`，
 * 由宿主决定提示/重载——不再被压成 'invalid'。
 */
async function persist(): Promise<SceneSaveResult> {
  if (!doc.value) return { ok: false, reason: 'invalid', message: '场景未加载完成' };
  const pm = upstreamPersistence();
  if (!pm) return { ok: false, reason: 'invalid', message: '编辑器尚未就绪' };
  try {
    await pm.saveScene();
    dirty.value = false;
    const version = getEditorBus()?.dbManager?.getVersion?.() ?? -1;
    return { ok: true, version };
  } catch (e) {
    if (isSceneConflict(e)) {
      onConflict(e.currentVersion);
      return { ok: false, reason: 'conflict', currentVersion: e.currentVersion };
    }
    console.error('[hmi-core] 场景保存失败', e);
    return { ok: false, reason: 'invalid', message: (e as Error).message ?? String(e) };
  }
}

/**
 * 保存初始视角：写入本组件文档（scene.initialView）并立即落库。
 * 成功返回已保存的视角（SceneSettingsPanel 据此更新 store）；失败**抛错**（面板显示「保存失败」），
 * 不再把布尔值当成视角写回去。
 */
async function saveInitialViewDoc(view: SceneView): Promise<SceneView> {
  if (!doc.value) throw new Error('场景未加载，无法保存初始视角');
  const pt = (p: SceneView['position']): SceneView['position'] => ({ x: p.x, y: p.y, z: p.z });
  const clean: SceneView = { position: pt(view.position), target: pt(view.target) };
  doc.value = { ...doc.value, scene: { ...(doc.value.scene ?? {}), initialView: clean } };
  dirty.value = true;
  const r = await persist();
  if (r.ok === true) return clean; // 非 strict 主配置：布尔判别式按真值不收窄
  throw new Error(r.reason === 'conflict'
    ? `场景已被其他窗口修改（服务端当前版本 ${r.currentVersion}），请刷新后重试`
    : (r.message ?? '保存失败'));
}

/** 手动保存（供宿主顶栏「保存」按钮经 ref 调用） */
async function save(): Promise<SceneSaveResult> {
  const r = await persist();
  emits('saved', r);
  return r;
}

let autoTimer = 0;
/** 停自动保存（卸载 / 乐观锁冲突后） */
function stopAutosave(): void {
  if (autoTimer) { window.clearInterval(autoTimer); autoTimer = 0; }
}
/** [C3] 主题切换 → 视口重算（背景/网格）；观察 html.dark（宿主主题链的唯一出口） */
let themeObserver: MutationObserver | null = null;
function watchViewportTheme(): void {
  if (themeObserver || typeof document === 'undefined') return;
  themeObserver = new MutationObserver(() => {
    getEditorBus()?.sceneManager?.setViewportTheme?.();
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
}
onBeforeUnmount(() => { themeObserver?.disconnect(); themeObserver = null; });
/**
 * sceneId 切换：[B2] 模板里 `<Viewport :key="sceneId">` 会重新挂载并联调 loadScene，
 * 加载结果经 `onDocLoaded` 回填——此处只重置壳层状态（脏/冲突），不再自己发 GET。
 */
watch(() => props.sceneId, (id, prev) => {
  if (!id || id === prev) return;
  doc.value = null;
  dirty.value = false;
  conflict.value = false;
});

onMounted(() => {
  // 保存桥（SceneSettingsPanel 的「保存视角/封面」经 sceneService 走这里）：
  // 与 SceneRuntime.saveInitialView 同一实现——写 doc.scene.initialView 并落库，返回视角
  setSceneServiceBridge({
    saveInitialView: (view: SceneView) => saveInitialViewDoc(view),
    uploadThumbnail: props.thumbnailStore
      ? (id: string, blob: unknown) => props.thumbnailStore!(id, blob)
      : undefined,
  });

  watchViewportTheme();

  // 自动保存：只在脏时保存；间隔 0 = 关闭；冲突后停（见 onConflict）
  if (props.autoSaveMs > 0) {
    autoTimer = window.setInterval(() => {
      if (!dirty.value || !doc.value || conflict.value) return;
      void persist();
    }, props.autoSaveMs);
  }
});
onBeforeUnmount(() => {
  stopAutosave();
  setSceneServiceBridge(null);
});

defineExpose({
  save,
  /** 当前文档（宿主只读） */
  getDoc: () => doc.value,
  /** 脏标记（宿主顶栏「未保存」徽标） */
  isDirty: () => dirty.value,
  /** 乐观锁冲突中（自动保存已停；宿主应提示刷新/重载，重新挂载即恢复） */
  hasConflict: () => conflict.value,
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
