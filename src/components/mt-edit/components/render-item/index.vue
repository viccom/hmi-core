<template>
  <div class="w-1/1 h-1/1">
    <svg-render
      v-if="item_json.type === 'svg' && item_json.symbol"
      draggable="false"
      :symbol-id="item_json.symbol.symbol_id"
      :symbol-str="item_json.symbol.symbol_str"
      :width="item_json.symbol.width"
      :height="item_json.symbol.height"
      :props="item_json.props"
    ></svg-render>
    <!--
      未注册 tag 的 svg 图元：降级为占位。
      此前这里写的是 `item_json.symbol!.symbol_id`——`!` 是**假的**非空断言：未注册 tag 的
      图元（插件被移除 / 手工构造 / agent-hmi 旧格式）在归一化时按"浅展开透传"处理，没有
      symbol 字段 → 取 symbol_id 抛 TypeError → **整个画布渲染中断**（整屏白掉，
      不是这个图元坏）。上游 maotu 0.6.5 同样如此；本仓的修复是有意优于上游。
    -->
    <div
      v-else-if="item_json.type === 'svg'"
      class="orphan-symbol"
      :title="`图元 ${item_json.id} 的 tag(${item_json.tag}) 未注册，无法渲染`"
    >
      <span class="orphan-symbol__tag">{{ item_json.tag || '(无 tag)' }}</span>
      <span class="orphan-symbol__hint">未注册图元</span>
    </div>
    <group-render
      v-else-if="item_json.type === 'group'"
      :item-json="item_json"
      :grid="renderItemProps.grid"
      :canvas-cfg="renderItemProps.canvasCfg"
      :canvas-dom="renderItemProps.canvasDom"
    ></group-render>
    <component
      v-else-if="item_json.type === 'vue'"
      draggable="false"
      :is="item_json.tag"
      v-bind="prosToVBind(item_json.props)"
      :paused="renderItemProps.thumbnail && item_json.tag === 'now-time-vue' ? true : undefined"
      @update:modelValue="(val: any) => onUpdateModelValue(item_json.props, val)"
    ></component>
    <img
      v-else-if="item_json.type === 'img'"
      draggable="false"
      class="w-1/1 h-1/1"
      :src="item_json.thumbnail"
    />
    <custom-svg-render v-else-if="item_json.type === 'custom-svg'">
      <component
        :is="item_json.tag"
        v-bind="prosToVBind(item_json.props)"
        :id="item_json.id"
      ></component>
    </custom-svg-render>
    <line-render
      v-else-if="item_json.type === 'sys-line'"
      v-model:item-json="item_json"
      :canvas-cfg="renderItemProps.canvasCfg"
      :grid="renderItemProps.grid"
      :canvas-dom="renderItemProps.canvasDom"
      :done-json="renderItemProps.doneJson"
      :lock-state="renderItemProps.lockState"
      :mode="renderItemProps.lineAppendEnable ? 'line-edit' : 'normal'"
      @set-intention="(val) => emits('setIntention', val)"
      @line-mouse-up="emits('lineMouseUp')"
    ></line-render>
    <!-- 批次 E2：model 嵌套图纸（子画面缩放映射；深度上限 1） -->
    <model-render v-else-if="item_json.type === 'model'" :item-json="item_json"></model-render>
  </div>
</template>
<script setup lang="ts">
import type {
  IDoneJson,
  IGlobalStoreCanvasCfg,
  IGlobalStoreGridCfg,
  ILeftAsideConfigItemPublicProps
} from '../../store/types';
import SvgRender from '@/components/mt-edit/components/svg-render/index.vue';
import GroupRender from '@/components/mt-edit/components/group-render/index.vue';
import { prosToVBind } from '@/components/mt-edit/utils';
import LineRender from '@/components/mt-edit/components/line-render/index.vue';
import CustomSvgRender from '@/components/mt-edit/components/custom-svg-render/index.vue';
// 批次 E2：model 嵌套图纸渲染
import ModelRender from '@/components/mt-edit/components/model-render/index.vue';
import { computed, watch } from 'vue';
type RenderItemProps = {
  itemJson: IDoneJson;
  canvasCfg: IGlobalStoreCanvasCfg;
  grid: IGlobalStoreGridCfg;
  canvasDom: HTMLElement | null;
  doneJson?: IDoneJson[];
  lockState: boolean;
  lineAppendEnable?: boolean;
  /** 缩略图模式（见 render-core）：只影响自走图元是否暂停 */
  thumbnail?: boolean;
};
const renderItemProps = withDefaults(defineProps<RenderItemProps>(), {
  doneJson: () => [],
  lineAppendEnable: false,
  thumbnail: false
});
const emits = defineEmits(['update:itemJson', 'setIntention', 'lineMouseUp']);
const item_json = computed({
  get: () => renderItemProps.itemJson,
  set: (value) => {
    emits('update:itemJson', value);
  }
});
const onUpdateModelValue = (props: ILeftAsideConfigItemPublicProps, value: any) => {
  if (props.modelValue) {
    emits('update:itemJson', {
      ...item_json.value,
      props: {
        ...item_json.value.props,
        modelValue: {
          ...item_json.value.props.modelValue,
          val: value
        }
      }
    });
  }
};
/**
 * 未注册 tag 的告警：按图元 id 去重（重渲染不刷屏）。
 * 组件渲染被反复触发（拖拽/缩放/数据推送），每帧都 warn 会淹没控制台。
 */
const warnedOrphans = new Set<string>();
const warnOrphan = (id: string, tag: string | undefined) => {
  if (warnedOrphans.has(id)) return;
  warnedOrphans.add(id);
  console.warn(`[hmi-core] 图元 ${id} 的 tag(${tag ?? '(无 tag)'}) 未注册，无法渲染——已用占位代替`);
};
watch(
  () => [item_json.value.id, item_json.value.tag, !!item_json.value.symbol],
  () => {
    if (item_json.value.type === 'svg' && !item_json.value.symbol) {
      warnOrphan(item_json.value.id, item_json.value.tag);
    }
  },
  { immediate: true }
);
</script>
<style scoped>
/* 未注册图元的占位：虚线框 + tag 名，让人一眼看出缺哪个图元（而不是整屏空白） */
.orphan-symbol {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  border: 1px dashed #b0b4bb;
  color: #8a939d;
  font-size: 12px;
  text-align: center;
  overflow: hidden;
}
.orphan-symbol__tag {
  font-weight: 600;
  word-break: break-all;
}
.orphan-symbol__hint {
  opacity: 0.8;
}
</style>
