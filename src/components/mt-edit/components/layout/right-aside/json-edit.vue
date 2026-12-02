<template>
  <div>
    <el-button type="primary" plain round @click="dialogVisible = true">点击编辑</el-button>
    <el-dialog v-model="dialogVisible" title="配置编辑" width="60%">
      <v-ace-editor
        v-model:value="content"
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
      <template #footer>
        <span class="dialog-footer">
          <el-button type="primary" @click="onYesBtnClick">确定</el-button>
          <el-button type="primary" @click="dialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>
<script setup lang="ts">
import { VAceEditor } from 'vue3-ace-editor';
import { ElButton, ElDialog, ElMessage } from 'element-plus';
import { ref, watch } from 'vue';
const props = defineProps({
  contentObj: {
    type: Object,
    default: () => {}
  }
});
const dialogVisible = ref(false);
const emits = defineEmits(['update:contentObj']);
const content = ref(JSON.stringify(props.contentObj, null, 2));
// 子代理审查（2026-12-02）：打开时从 prop 重新快照——只在 setup 快照会让「对话框开着时
// 外部改了属性（绑定数据/其它面板）」被旧文本覆盖（实测 emit 回旧值）。
watch(dialogVisible, (open) => {
  if (open) content.value = JSON.stringify(props.contentObj, null, 2);
});
const onYesBtnClick = () => {
  // 非法 JSON：提示并保持对话框打开（此前 JSON.parse 直接抛，点确定毫无反应）
  try {
    const parsed = JSON.parse(content.value);
    emits('update:contentObj', parsed);
    dialogVisible.value = false;
  } catch {
    ElMessage.error('JSON 格式错误，请检查后再提交');
  }
};
</script>
