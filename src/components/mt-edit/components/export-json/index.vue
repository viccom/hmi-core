<template>
  <div>
    <v-ace-editor
      v-model:value="export_json"
      lang="json"
      theme="monokai"
      style="height: 400px"
      :options="{
        useWorker: true,
        enableBasicAutocompletion: true,
        enableSnippets: true,
        enableLiveAutocompletion: true
      }"
    />
  </div>
</template>
<script setup lang="ts">
import { VAceEditor } from 'vue3-ace-editor';
import { computed } from 'vue';
import type { IDoneJson, IGlobalStoreCanvasCfg, IGlobalStoreGridCfg } from '../../store/types';
import { serializeDocument } from '@/compat/document';
type ExportProps = {
  doneJson: IDoneJson[];
  canvasCfg: IGlobalStoreCanvasCfg;
  gridCfg: IGlobalStoreGridCfg;
  /** 页级事件 / 事件流（审查 M2：与保存路径同一实现，不再丢失） */
  eventList?: unknown[];
  eventFlow?: unknown[];
};
const exportProps = withDefaults(defineProps<ExportProps>(), { eventList: () => [], eventFlow: () => [] });
const export_json = computed({
  get: () => {
    const { exportJson } = serializeDocument(
      exportProps.canvasCfg,
      exportProps.gridCfg,
      exportProps.doneJson,
      exportProps.eventList,
      exportProps.eventFlow
    );
    return JSON.stringify(exportJson, null, 2);
  },
  set: () => {}
});
</script>
