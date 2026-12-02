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
            stroke="var(--hmi-grid-minor)"
            stroke-width="0.5"
          />
        </pattern>
        <pattern id="grid" :width="bigGrid" :height="bigGrid" patternUnits="userSpaceOnUse">
          <rect v-if="showSmall" :width="bigGrid" :height="bigGrid" fill="url(#smallGrid)" />
          <path
            :d="`M ${bigGrid} 0 L 0 0 0 ${bigGrid}`"
            fill="none"
            stroke="var(--hmi-grid-major)"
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
// A6：主题色已下沉到 CSS 变量层（--hmi-grid-*），组件不再需要 isDark。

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

// A6（五问）：网格线不再硬编码两套色——CSS 变量层按主题解析（css-vars.css 的
// --hmi-grid-minor/major 由 --hmi-border/--hmi-workspace-bg 派生，深浅自动跟随）。
const rectStyle = computed(() => ({
  '--border-color': 'var(--hmi-grid-major)',
  '--border-color-minor': 'var(--hmi-grid-minor)'
}));
</script>

<style scoped>
.grid-rect {
  width: 100%;
  height: 100%;
  border-right: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
}
</style>
