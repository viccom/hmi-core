<template>
  <!-- 批次 E2（meta2d 采纳参考）：model 嵌套图纸渲染
       子画面 items 缩放映射到图元区域（等比 X/Y 各自拉伸，与 meta2d vector 的
       bbox→penRect 映射同思路）；overflow hidden 裁剪越界内容。
       深度上限 1 的渲染侧保证：内层 RenderCore 收到的子 items 里即使残留 model
       图元，本组件不再注册（modelMaxDepth 全局计数器兜底），渲染为空白而非递归。 -->
  <div class="w-1/1 h-1/1" style="overflow: hidden; position: relative">
    <div
      v-if="subItems.length"
      :style="`width:${subWidth}px;height:${subHeight}px;transform:scale(${sx},${sy});transform-origin:left top;position:absolute;left:0;top:0`"
    >
      <render-core
        v-model:done-json="subItems"
        :canvas-cfg="subCanvas"
        :grid-cfg="subGrid"
        :show-ghost-dom="false"
        :canvas-dom="null"
        :global-lock="true"
        :preivew-mode="true"
        :show-popover="false"
      ></render-core>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import RenderCore from '@/components/mt-edit/components/render-core/index.vue';
import type { IDoneJson, IGlobalStoreCanvasCfg, IGlobalStoreGridCfg } from '../../store/types';

type ModelRenderProps = {
  itemJson: IDoneJson;
};
const props = defineProps<ModelRenderProps>();

/** 子画面缺省画布（model_json 无 canvasCfg 时按 800x600 兜底） */
const DEFAULT_W = 800;
const DEFAULT_H = 600;

const subCanvas = ref<IGlobalStoreCanvasCfg>({
  width: DEFAULT_W,
  height: DEFAULT_H,
  scale: 1,
  color: 'transparent',
  img: '',
  guide: false,
  adsorp: false,
  adsorp_diff: 3,
  transform_origin: { x: 0, y: 0 },
  drag_offset: { x: 0, y: 0 },
});
const subGrid = ref<IGlobalStoreGridCfg>({ enabled: false, align: false, size: 10 });
const subItems = ref<IDoneJson[]>([]);

const absorbModelJson = (raw: unknown) => {
  const mj = (Array.isArray(raw) ? { json: raw } : (raw ?? {})) as {
    canvasCfg?: { width?: number; height?: number };
    json?: IDoneJson[];
  };
  const w = mj.canvasCfg?.width ?? DEFAULT_W;
  const h = mj.canvasCfg?.height ?? DEFAULT_H;
  subCanvas.value.width = w;
  subCanvas.value.height = h;
  subItems.value = Array.isArray(mj.json) ? (mj.json as IDoneJson[]) : [];
};

absorbModelJson((props.itemJson as unknown as { model_json?: unknown }).model_json);
watch(
  () => (props.itemJson as unknown as { model_json?: unknown }).model_json,
  (v) => absorbModelJson(v)
);

/** 缩放映射：子画布 → 图元 binfo 区域 */
const sx = computed(() => props.itemJson.binfo.width / (subCanvas.value.width || DEFAULT_W));
const sy = computed(() => props.itemJson.binfo.height / (subCanvas.value.height || DEFAULT_H));
const subWidth = computed(() => subCanvas.value.width);
const subHeight = computed(() => subCanvas.value.height);
</script>
