<template>
  <div id="mt-right-aside" class="px-4">
    <select-item-setting
      v-if="globalStore.selected_items_id.length == 1"
      v-model:item-json="globalStore.done_json[find_index_item_json]"
      :done-json="globalStore.done_json"
      @add-history="onAddHistory"
    >
      <template v-if="hasDeviceBindSlot" #deviceBind="{ item }">
        <slot name="deviceBind" :item="item" /> </template
    ></select-item-setting>
    <page-setting
      v-else
      v-model:canvasCfg="globalStore.canvasCfg"
      v-model:grid-cfg="globalStore.gridCfg"
    ></page-setting>
  </div>
</template>
<script setup lang="ts">
import { computed, useSlots } from 'vue';
import PageSetting from './page-setting.vue';
import SelectItemSetting from './select-item-setting.vue';
import { globalStore } from '@/components/mt-edit/store/global';
import { cacheStore } from '@/components/mt-edit/store/cache';
const slots = useSlots();
const find_index_item_json = computed(() => {
  return globalStore.done_json.findIndex((f) => f.id == globalStore.selected_items_id[0]);
});
const onAddHistory = () => {
  cacheStore.addHistory(globalStore.done_json);
};
const hasDeviceBindSlot = computed(() => {
  return !!slots.deviceBind;
});
</script>
<style>
#mt-right-aside .el-collapse-item__header,
#mt-right-aside .el-collapse-item__wrap {
  background-color: transparent !important;
}

/* 属性标题过长时不再压行（上游 maotu 0.6.5 的遗留缺陷，新旧编辑器都有）。
   EP 的 .el-form-item__label 是固定 height:24px，像「报警优先级（0 正常 / 1 P1 … 4 P4）」
   这种标题会在 24px 的盒子里折成 4~5 行、溢出压到下面几行。
   修法：label 随内容增高、行内换行；form-item 顶端对齐使控件仍与首行对齐。 */
#mt-right-aside .el-form-item {
  align-items: flex-start;
}
#mt-right-aside .el-form-item__label {
  height: auto;
  min-height: 24px;
  line-height: 24px;
  white-space: normal;
  overflow-wrap: anywhere;
}
</style>
