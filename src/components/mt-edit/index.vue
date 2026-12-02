<template>
  <div id="mt-edit" class="relative flex-auto w-1/1 h-1/1 dark">
    <el-container class="h-1/1">
      <el-header
        height="45px"
        class="dark:bg-myDarkBgColor cb-border p-0 select-none"
        @mousedown="mainPanelRef?.stopListenerKeyDown()"
      >
        <header-panel
          v-model:leftAside="aside_state.left_show"
          v-model:rightAside="aside_state.right_show"
          v-model:lock-state="globalStore.lock"
          :selected-items-id="globalStore.selected_items_id"
          :use-theme-toggle="mtEidtProps.useThemeToggle"
          :use-full-screen="mtEidtProps.useFullScreen"
          :group-enabled="header_group_enabled"
          :un-group-enabled="header_un_group_enabled"
          :align-enabled="header_align_enabled"
          :delete-enabled="header_delete_enabled"
          :undo-enabled="cacheStore.historyIndex > 0"
          :redo-enabled="cacheStore.historyIndex < cacheStore.history.length"
          :real-time-data="globalStore.real_time_data"
          :use-thumbnail="mtEidtProps.useThumbnail"
          @on-group-click="mainPanelRef?.createGroupItem"
          @on-ungroup-click="mainPanelRef?.onUngroup"
          @on-delete-click="onDeleteClick"
          @on-export-click="onExportClick"
          @on-tree-click="done_json_tree_visiable = true"
          @on-help-click="onHelpClick"
          @align-selected="onAlignSelected"
          @on-redo-click="onRedoClick"
          @on-undo-click="onUndoClick"
          @on-import-click="onImportClick"
          @on-return-click="emits('onReturnClick')"
          @on-save-click="onSaveClick"
          @on-preview-click="onPreviewClick"
          @on-thumbnail-click="onThumbnailClick"
          @on-draw-line-click="onDrawLineClick"
        ></header-panel>
      </el-header>
      <el-container class="h-[calc(100%-45px-40px)]">
        <el-aside
          :width="aside_state.left_show ? '200px' : '0px'"
          class="dark:bg-myDarkBgColor cr-border mt-edit-aside h-1/1 select-none"
          @mousedown="mainPanelRef?.stopListenerKeyDown()"
        >
          <left-aside :leftAsideConfig="leftAsideStore.config"></left-aside>
        </el-aside>
        <el-main
          class="dark:bg-myMainDarkBgColor"
          @mousedown="mainPanelRef?.beginListenerKeyDown()"
        >
          <main-panel
            ref="mainPanelRef"
            :group-enabled="header_group_enabled"
            :un-group-enabled="header_un_group_enabled"
            :delete-enabled="header_delete_enabled"
            :line-append-enable="line_append_enable"
          ></main-panel>
        </el-main>
        <el-aside
          :width="aside_state.right_show ? '260px' : '0px'"
          class="dark:bg-myDarkBgColor cl-border mt-edit-aside select-none"
          @mousedown="mainPanelRef?.stopListenerKeyDown()"
        >
          <right-aside>
            <template v-if="hasDeviceBindSlot" #deviceBind="{ item }">
              <slot name="deviceBind" :item="item" />
            </template>
          </right-aside>
        </el-aside>
      </el-container>
      <el-footer height="40px" class="dark:bg-myDarkBgColor ct-border select-none">
        <footer-panel></footer-panel>
      </el-footer>
    </el-container>
    <el-dialog
      v-model="import_visible"
      title="数据导入"
      @close="mainPanelRef?.beginListenerKeyDown()"
    >
      <import-json ref="importJsonRef"></import-json>
      <template #footer>
        <el-button type="primary" @click="onImportYes">确定</el-button>
      </template>
    </el-dialog>
    <el-dialog
      v-model="export_visible"
      title="数据导出"
      @close="mainPanelRef?.beginListenerKeyDown()"
    >
      <export-json
        :done-json="objectDeepClone(globalStore.done_json)"
        :canvas-cfg="globalStore.canvasCfg"
        :grid-cfg="globalStore.gridCfg"
        :event-list="globalStore.eventList ?? []"
        :event-flow="globalStore.eventFlow ?? []"
      ></export-json>
    </el-dialog>
    <el-drawer v-model="done_json_tree_visiable" title="图形结构树" direction="ltr" size="30%">
      <done-tree
        :done-json="globalStore.done_json"
        :selected-items-id="globalStore.selected_items_id"
        @update-selected-items-id="onTreeUpdateSelectedItemsId"
        @update-selected-id-hide="onDoneTreeUpdateSelectedIdHide"
      ></done-tree>
    </el-drawer>
  </div>
</template>
<script setup lang="ts">
import HeaderPanel from '@/components/mt-edit/components/layout/header-panel/index.vue';
import LeftAside from '@/components/mt-edit/components/layout/left-aside/index.vue';
import MainPanel from '@/components/mt-edit/components/layout/main-panel/index.vue';
import RightAside from '@/components/mt-edit/components/layout/right-aside/index.vue';
import { registerBuiltinVueSymbols } from '@/components/custom-components/register';
import FooterPanel from '@/components/mt-edit/components/layout/footer-panel/index.vue';
import { leftAsideStore } from '@/components/mt-edit/store/left-aside';
import {
  ElContainer,
  ElHeader,
  ElAside,
  ElMain,
  ElFooter,
  ElDialog,
  ElDrawer,
  ElButton,
  ElMessage
} from 'element-plus';
import { globalStore } from '@/components/mt-edit/store/global';
import { computed, reactive, ref, useSlots, getCurrentInstance } from 'vue';
import DoneTree from '@/components/mt-edit/components/done-tree/index.vue';
import { cacheStore } from './store/cache';
import { resetEditorTransientState } from './store/editor-state';
import ExportJson from '@/components/mt-edit/components/export-json/index.vue';
import ImportJson from '@/components/mt-edit/components/import-json/index.vue';
import { objectDeepClone } from './utils';
import { normalizeDocument, serializeDocument } from '../../compat/document';
import type { IExportJson } from './components/types';
// hmi-core 扩展（审查 H3/M7）：对齐 maotu 0.6.5 MtEditProps
type MtEditProps = {
  useThumbnail?: boolean;
  /** 隐藏自带主题切换按钮（hmi-studio 用自有主题链，须传 false 防双源分叉） */
  useThemeToggle?: boolean;
  /** 隐藏自带全屏按钮 */
  useFullScreen?: boolean;
  /** 设备树（喂给右侧绑定面板；当前内置面板未实现，仅透传给 #deviceBind 上下文） */
  deviceInfo?: IDeviceInfo[];
  /** 组合编辑模式（0.6.x） */
  groupEditMode?: boolean;
};
export interface IDeviceInfo {
  label: string;
  value: string;
  children?: IDeviceInfo[];
}
{
  const _app = getCurrentInstance()?.appContext.app;
  if (_app) registerBuiltinVueSymbols(_app);
}
const mtEidtProps = withDefaults(defineProps<MtEditProps>(), {
  useThumbnail: false,
  useThemeToggle: true,
  useFullScreen: true,
  deviceInfo: () => [],
  groupEditMode: false
});
const emits = defineEmits([
  'onPreviewClick',
  'onReturnClick',
  'onSaveClick',
  'onThumbnailClick',
  'onItemResizeDone',
  'canvasChange',
  // 子代理审查（2026-12-02）：帮助按钮此前在库内直接 window.open('http://mt.yaolm.top')，
  // 宿主拿不到点击、内网/离线点了没反应、外链还是 http。改为交给宿主处理。
  'onHelpClick'
]);
const slots = useSlots();
const mainPanelRef = ref<InstanceType<typeof MainPanel>>();
const importJsonRef = ref<InstanceType<typeof ImportJson>>();
const aside_state = reactive({
  left_show: true,
  right_show: true
});
const hasDeviceBindSlot = computed(() => {
  return !!slots.deviceBind;
});
const header_delete_enabled = computed(() => {
  return globalStore.selected_items_id.length > 0;
});
const header_group_enabled = computed(() => {
  return globalStore.selected_items_id.length > 1;
});
const header_un_group_enabled = computed(() => {
  if (globalStore.selected_items_id.length === 1) {
    const item = globalStore.done_json.find((f) => f.id === globalStore.selected_items_id[0]);
    return item?.type === 'group';
  }
  return false;
});
const header_align_enabled = computed(() => {
  const selected_items = globalStore.done_json.filter(
    (f) => globalStore.selected_items_id.includes(f.id) && f.type !== 'sys-line'
  );
  return selected_items.length > 1;
});
const import_visible = ref(false);
const export_visible = ref(false);
const done_json_tree_visiable = ref(false);
const line_append_enable = ref(false);
const onDeleteClick = () => {
  globalStore.deleteSelectedItems();
  cacheStore.addHistory(globalStore.done_json);
};
const onImportClick = () => {
  import_visible.value = true;
  mainPanelRef.value?.stopListenerKeyDown();
};
const onExportClick = () => {
  export_visible.value = true;
  mainPanelRef.value?.stopListenerKeyDown();
};
const onTreeUpdateSelectedItemsId = (id: string) => {
  globalStore.setSingleSelect(id);
};
const onDoneTreeUpdateSelectedIdHide = (id: string) => {
  const item = globalStore.done_json.find((f) => f.id === id);
  if (item) {
    item.hide = !item.hide;
  }
};
const onAlignSelected = (
  type:
    | 'left'
    | 'horizontally'
    | 'right'
    | 'top'
    | 'vertically'
    | 'bottom'
    | 'horizontal-distribution'
    | 'vertical-distribution'
) => {
  mainPanelRef.value?.onAlignSelected(type);
};
const onHelpClick = () => {
  emits('onHelpClick');
};
const onRedoClick = () => {
  mainPanelRef.value?.onRedo();
};
const onUndoClick = () => {
  mainPanelRef.value?.onUndo();
};
const onImportYes = async () => {
  const res = await importJsonRef.value?.onImport();
  if (res) {
    import_visible.value = false;
    // 第二次审查 M10：导入对话框此前直接写 store 再 addHistory——旧选中/剪贴板/绘制意图/
    // 锁定全部残留，历史栈也没重置（导入变成可撤销的一步，shadow 语义混乱）。
    // 与 setImportJson 走同一套：重置瞬态状态 + 重置历史栈。
    resetEditorTransientState();
    cacheStore.reset(globalStore.done_json);
  } else {
    ElMessage.error('导入失败,请检查数据格式');
  }
};
const onPreviewClick = () => {
  // 审查 M2：预览与保存走同一实现（此前走 0.3.1 legacy：丢 eventList/eventFlow）
  const { exportJson } = serializeDocument(
    globalStore.canvasCfg,
    globalStore.gridCfg,
    globalStore.done_json,
    globalStore.eventList ?? [],
    globalStore.eventFlow ?? []
  );
  emits('onPreviewClick', exportJson);
};
const onSaveClick = () => {
  // hmi-core（审查 H2）：走 serializeDocument，payload 带 eventList/eventFlow（对齐 maotu 0.6.5）
  const { exportJson } = serializeDocument(
    globalStore.canvasCfg,
    globalStore.gridCfg,
    globalStore.done_json,
    globalStore.eventList ?? [],
    globalStore.eventFlow ?? []
  );
  emits('onSaveClick', exportJson);
};
const onThumbnailClick = () => {
  emits('onThumbnailClick');
};
const onDrawLineClick = (val: boolean) => {
  line_append_enable.value = val;
};
const setImportJson = (exportJson: IExportJson) => {
  // hmi-core（审查 H1）：走 normalizeDocument，回填 eventList/eventFlow（对齐 maotu 0.6.5）；
  // 未注册属性兜底保留（修正 D-1），不再抛 TypeError
  const { canvasCfg, gridCfg, importDoneJson, eventList, eventFlow } = normalizeDocument(
    exportJson as IExportJson & { eventList?: unknown[]; eventFlow?: unknown[]; previewSign?: string },
    leftAsideStore as unknown as import('../../compat/document').RegisteredConfig,
    (msg) => console.warn('[hmi-core]', msg)
  );
  globalStore.canvasCfg = canvasCfg;
  globalStore.gridCfg = gridCfg;
  globalStore.eventList = eventList as never;
  globalStore.eventFlow = eventFlow as never;
  globalStore.setGlobalStoreDoneJson(importDoneJson);
  // 审查低危项（globalStore 单例残留）：换文档时把编辑器的瞬态状态一并重置。
  // 第二次审查 M10：抽成 resetEditorTransientState，供「导入对话框」共用（那条路径此前完全绕过）。
  resetEditorTransientState();
  // 批次 A1：导入重置整个历史栈（旧实现直改 history[0]，有历史时会留下不一致快照链）
  cacheStore.reset(importDoneJson);
  return true;
};
defineExpose({
  setImportJson
});
</script>
<style scoped>
.mt-edit-aside {
  transition: width 0.3s;
}
</style>
