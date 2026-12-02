<template>
  <div class="grid-rect" :style="rectStyle">
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern
          v-if="showSmall"
          id="smallGrid"
          :width="grid"
          :height="grid"
          patternUnits="userSpaceOnUse"
        >
          <path
            :d="`M ${grid} 0 L 0 0 0 ${grid}`"
            fill="none"
            :stroke="color.grid"
            stroke-width="0.5"
          />
        </pattern>
        <pattern id="grid" :width="bigGrid" :height="bigGrid" patternUnits="userSpaceOnUse">
          <rect v-if="showSmall" :width="bigGrid" :height="bigGrid" fill="url(#smallGrid)" />
          <path
            :d="`M ${bigGrid} 0 L 0 0 0 ${bigGrid}`"
            fill="none"
            :stroke="color.bigGrid"
            stroke-width="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useEditorTheme } from '../../store/theme';
// 中危2：主题从 MtEdit 注入（同时修正原 `isDark ? 0 : 1` 的 ref 真值误用）
const { isDark } = useEditorTheme();

const props = defineProps({
  grid: {
    // 小网格的大小
    type: Number,
    default: 10
  },
  gridCount: {
    // 小网格的数量，默认为5个
    type: Number,
    default: 5
  },
  showSmall: {
    // 是否显示小网格
    type: Boolean,
    default: true
  }
});

// 计算大网格的大小
const bigGrid = computed(() => props.grid * props.gridCount);

// 处理网站皮肤，可忽略
const color = computed(() => {
  const colors = [
    ['#e4e4e4', '#ebebeb'],
    ['#414141', '#363636']
  ];
  // 子代理审查（2026-12-02）：原来写成 `isDark ? 0 : 1`——isDark 是 ref，对象恒为真值，
  // 深色主题下网格仍取浅色配色。必须取 `.value`。
  const [bigGrid, grid] = colors[isDark.value ? 0 : 1];
  return { bigGrid, grid };
});

const rectStyle = computed(() => ({ '--border-color': color.value.bigGrid }));
</script>

<style scoped>
.grid-rect {
  width: 100%;
  height: 100%;
  border-right: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
}
</style>
