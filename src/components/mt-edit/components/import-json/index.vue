<template>
  <div>
    <v-ace-editor
      v-model:value="import_json"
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
import { ref } from 'vue';
import type { IExportJson } from '../types';
import { globalStore } from '../../store/global';
import { leftAsideStore } from '../../store/left-aside';
import { normalizeDocument } from '@/compat/document';
import type { RegisteredConfig } from '@/compat/document';
const import_json = ref('');
const onImport = () => {
  return new Promise((resolve) => {
    try {
      const json: IExportJson = JSON.parse(import_json.value);
      // 审查 M2：与 setImportJson 走同一归一化层——未注册的属性/tag 不再抛 TypeError（值兜底保留），
      // binds / eventList / eventFlow 等扩展字段随文档恢复
      const { canvasCfg, gridCfg, importDoneJson, eventList, eventFlow } = normalizeDocument(
        json as IExportJson & { eventList?: unknown[]; eventFlow?: unknown[]; previewSign?: string },
        leftAsideStore as unknown as RegisteredConfig,
        (msg) => console.warn('[hmi-core]', msg)
      );
      globalStore.canvasCfg = canvasCfg;
      globalStore.gridCfg = gridCfg;
      globalStore.setGlobalStoreDoneJson(importDoneJson);
      globalStore.eventList = eventList as never;
      globalStore.eventFlow = eventFlow as never;
      resolve(true);
    } catch (error) {
      console.error('[hmi-core] 导入失败', error);
      resolve(false);
    }
  });
};
defineExpose({
  onImport
});
</script>
