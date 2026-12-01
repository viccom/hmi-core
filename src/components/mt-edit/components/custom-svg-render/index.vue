<template>
  <img v-if="img_url" draggable="false" class="w-1/1 h-1/1" :src="img_url" />
  <div v-else class="custom-svg-placeholder" title="自定义图元渲染中…"></div>
</template>
<script setup lang="ts">
/**
 * custom-svg 型图元渲染：把默认插槽里的 Vue 组件 SSR 成字符串，再转成 SVG data URI。
 *
 * 第二次审查 L22（review-2026-12-01-b）修三处：
 *  1. 并发覆盖：props 高频更新会并发触发 renderToString，慢的旧渲染可能**后完成**，
 *     把较新的结果覆盖成陈旧画面。加自增 token，只接受最新一次的结果。
 *  2. 无错误处理：renderToString 抛错（组件 setup 用 DOM / 异步 setup）时 img_url 停在 ''，
 *     只显示空白且无任何日志。改为 try/catch + warn + 占位。
 *  3. 空插槽：slots.default() 为空时 renderToString(undefined) 产出 `<!---->` 的破图。
 *     改为提前返回、保留占位。
 */
import { onMounted, ref, useSlots, watch } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { svgToImgSrc } from '../../utils';
const img_url = ref('');
const slots = useSlots();
/** 只接受最新一次渲染的结果（防止慢的旧结果覆盖新结果） */
let renderToken = 0;
const setImgUrl = async () => {
  const token = ++renderToken;
  try {
    const slotNodes = slots.default ? slots.default() : [];
    const node = slotNodes && slotNodes[0];
    if (!node) return;
    const slotStrings = await renderToString(node);
    if (token !== renderToken) return; // 已有更新的渲染在途/已完成
    if (!slotStrings || slotStrings.includes('<!---->')) return;
    img_url.value = svgToImgSrc(slotStrings);
  } catch (err) {
    if (token === renderToken) {
      img_url.value = '';
      console.warn('[hmi-core] custom-svg 渲染失败（已降级为空占位）', err);
    }
  }
};
onMounted(async () => {
  await setImgUrl();
});
watch(
  () => slots.default?.(),
  async () => {
    await setImgUrl();
  },
  { deep: true }
);
</script>
<style scoped>
.custom-svg-placeholder {
  width: 100%;
  height: 100%;
  border: 1px dashed #b0b4bb;
  box-sizing: border-box;
}
</style>
