<template>
  <div class="animations-editor">
    <el-text class="animations-hint">
      运行页挂载后自动播放列表**第一段**；`循环次数` 到达后按 `衔接动画` 链式续播（0 = 无限循环）。
    </el-text>

    <el-button size="small" class="w-1/1 mt-6px" @click="addAnimation">添加帧动画</el-button>

    <el-collapse v-if="list.length" v-model="activeNames" class="mt-6px">
      <el-collapse-item v-for="(anim, ai) in list" :key="`${anim.name}-${ai}`" :name="String(ai)">
        <template #title>
          <div class="flex justify-between items-center w-1/1 pr-6px">
            <el-text>{{ anim.name || '未命名' }}</el-text>
            <el-popconfirm title="删除该帧动画?" @confirm="removeAnimation(ai)">
              <template #reference>
                <el-button text circle size="small" @click.stop>
                  <el-icon title="删除" :size="18"><svg-analysis name="delete"></svg-analysis></el-icon>
                </el-button>
              </template>
            </el-popconfirm>
          </div>
        </template>

        <el-form label-width="72px" label-position="left" size="small">
          <el-form-item label="名称">
            <el-input :model-value="anim.name" @update:model-value="(v: string) => patchAnimation(ai, { name: v })" />
          </el-form-item>
          <el-form-item label="循环次数">
            <el-input-number
              :model-value="anim.cycle ?? 0"
              :min="0"
              :step="1"
              step-strictly
              @update:model-value="(v: number | undefined) => patchAnimation(ai, { cycle: v ?? 0 })"
            />
            <el-text class="ml-6px">0 = 无限</el-text>
          </el-form-item>
          <el-form-item label="衔接动画">
            <el-select
              :model-value="anim.next ?? ''"
              placeholder="不衔接"
              clearable
              @update:model-value="(v: string) => patchAnimation(ai, { next: v || undefined })"
            >
              <el-option
                v-for="other in chainOptions(ai)"
                :key="other"
                :label="other"
                :value="other"
              />
            </el-select>
          </el-form-item>
        </el-form>

        <div class="frame-list">
          <div v-for="(frame, fi) in anim.frames" :key="fi" class="frame-card">
            <div class="flex justify-between items-center">
              <el-text>帧 {{ fi + 1 }}</el-text>
              <div class="flex items-center gap-4px">
                <el-button text size="small" :disabled="fi === 0" @click="moveFrame(ai, fi, -1)">上移</el-button>
                <el-button text size="small" :disabled="fi === anim.frames.length - 1" @click="moveFrame(ai, fi, 1)">下移</el-button>
                <el-button text size="small" :disabled="anim.frames.length <= 1" @click="removeFrame(ai, fi)">删除</el-button>
              </div>
            </div>
            <el-form label-width="72px" label-position="left" size="small" class="mt-4px">
              <el-form-item label="时长(ms)">
                <el-input-number
                  :model-value="frame.duration"
                  :min="1"
                  :step="100"
                  @update:model-value="(v: number | undefined) => patchFrame(ai, fi, { duration: v ?? 1 })"
                />
              </el-form-item>
              <el-form-item label="缓动">
                <el-select
                  :model-value="frame.timing_function ?? 'linear'"
                  @update:model-value="(v: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut') => patchFrame(ai, fi, { timing_function: v })"
                >
                  <el-option v-for="t in TIMING_OPTIONS" :key="t.value" :label="t.label" :value="t.value" />
                </el-select>
              </el-form-item>
              <el-form-item label="目标属性">
                <div class="prop-grid">
                  <div v-for="key in ANIMATABLE_KEYS" :key="key" class="prop-row">
                    <el-checkbox
                      :model-value="isPropertyEnabled(frame, key)"
                      @update:model-value="(v: boolean | string | number) => toggleProp(ai, fi, key, v === true)"
                    >{{ ANIMATABLE_LABELS[key] }}</el-checkbox>
                    <el-input-number
                      v-if="isPropertyEnabled(frame, key)"
                      :model-value="propValue(frame, key)"
                      :step="key === 'opacity' ? 0.05 : 1"
                      :precision="key === 'opacity' ? 2 : 0"
                      size="small"
                      @update:model-value="(v: number | undefined) => setProp(ai, fi, key, v ?? 0)"
                    />
                  </div>
                </div>
              </el-form-item>
            </el-form>
          </div>
          <el-button size="small" class="w-1/1 mt-6px" @click="addFrame(ai)">添加帧</el-button>
        </div>
      </el-collapse-item>
    </el-collapse>
    <el-empty v-else description="尚未配置帧动画" :image-size="48" />
  </div>
</template>

<script setup lang="ts">
/**
 * 帧动画编辑面板（R-P2）：右侧属性面板的 `item.animations` 编辑入口。
 * 运行时由 MtPreview 的 AnimationRunner 消费（首段自动播放，cycle→next 链式续播）。
 * 写入前统一经 `sanitizeAnimations`（重名/链断/非法值在此收敛）。
 */
import { computed, ref } from 'vue'
import {
  ElButton,
  ElCheckbox,
  ElCollapse,
  ElCollapseItem,
  ElEmpty,
  ElForm,
  ElFormItem,
  ElIcon,
  ElInput,
  ElInputNumber,
  ElOption,
  ElPopconfirm,
  ElSelect,
  ElText,
} from 'element-plus'
import SvgAnalysis from '@/components/mt-edit/components/svg-analysis/index.vue'
import type { IAnimation, IAnimationFrame } from '../../../../../../data-plane/animation'
import {
  ANIMATABLE_KEYS,
  ANIMATABLE_LABELS,
  TIMING_OPTIONS,
  cloneAnimations,
  createAnimation,
  createFrame,
  isPropertyEnabled,
  nextAnimationName,
  normalizeAnimationsForEdit,
  setFrameProperty,
  toggleFrameProperty,
  type AnimatableKey,
} from '../../../../animations-edit'

const props = withDefaults(defineProps<{ animations?: IAnimation[] }>(), { animations: () => [] })
const emits = defineEmits<{ (e: 'update:animations', value: IAnimation[]): void }>()

const activeNames = ref<string[]>([])

/** 只读视图（每次从 props 克隆；编辑通过 commit 写回，历史快照不被污染）。
 *  编辑态用**宽松**归一：清空名称/新增空帧等半成品不能在选择过程中被清洗掉。 */
const list = computed(() => normalizeAnimationsForEdit(props.animations))

function commit(next: IAnimation[]): void {
  emits('update:animations', normalizeAnimationsForEdit(next))
}

function addAnimation(): void {
  const base = cloneAnimations(props.animations)
  const anim = createAnimation(nextAnimationName(base))
  commit([...base, anim])
  activeNames.value = [String(base.length)]
}

function removeAnimation(index: number): void {
  const base = cloneAnimations(props.animations)
  base.splice(index, 1)
  commit(base)
  activeNames.value = []
}

function patchAnimation(index: number, patch: Partial<IAnimation>): void {
  const base = cloneAnimations(props.animations)
  if (!base[index]) return
  base[index] = { ...base[index], ...patch }
  commit(base)
}

function chainOptions(index: number): string[] {
  return list.value.filter((_, i) => i !== index).map((a) => a.name).filter(Boolean)
}

function addFrame(animIndex: number): void {
  const base = cloneAnimations(props.animations)
  base[animIndex]?.frames.push(createFrame())
  commit(base)
}

function removeFrame(animIndex: number, frameIndex: number): void {
  const base = cloneAnimations(props.animations)
  const frames = base[animIndex]?.frames
  if (!frames || frames.length <= 1) return
  frames.splice(frameIndex, 1)
  commit(base)
}

function moveFrame(animIndex: number, frameIndex: number, delta: -1 | 1): void {
  const base = cloneAnimations(props.animations)
  const frames = base[animIndex]?.frames
  if (!frames) return
  const j = frameIndex + delta
  if (j < 0 || j >= frames.length) return
  const [f] = frames.splice(frameIndex, 1)
  frames.splice(j, 0, f)
  commit(base)
}

function patchFrame(animIndex: number, frameIndex: number, patch: Partial<IAnimationFrame>): void {
  const base = cloneAnimations(props.animations)
  const frame = base[animIndex]?.frames[frameIndex]
  if (!frame) return
  base[animIndex].frames[frameIndex] = { ...frame, ...patch }
  commit(base)
}

function toggleProp(animIndex: number, frameIndex: number, key: AnimatableKey, enabled: boolean): void {
  const base = cloneAnimations(props.animations)
  const frame = base[animIndex]?.frames[frameIndex]
  if (!frame) return
  base[animIndex].frames[frameIndex] = toggleFrameProperty(frame, key, enabled)
  commit(base)
}

function setProp(animIndex: number, frameIndex: number, key: AnimatableKey, value: number): void {
  const base = cloneAnimations(props.animations)
  const frame = base[animIndex]?.frames[frameIndex]
  if (!frame) return
  base[animIndex].frames[frameIndex] = setFrameProperty(frame, key, value)
  commit(base)
}

function propValue(frame: IAnimationFrame, key: AnimatableKey): number {
  const v = (frame.properties as Record<string, unknown>)?.[key]
  return typeof v === 'number' && Number.isFinite(v) ? v : 0
}
</script>

<style scoped>
.animations-hint {
  display: block;
  font-size: 12px;
  line-height: 1.5;
}
.frame-list {
  border-top: 1px dashed var(--el-border-color-lighter);
  padding-top: 6px;
}
.frame-card {
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 4px;
  padding: 6px 8px;
  margin-bottom: 6px;
}
.prop-grid {
  display: grid;
  grid-template-columns: 1fr;
  width: 100%;
}
.prop-row {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 28px;
}
.prop-row :deep(.el-input-number) {
  width: 96px;
}
</style>
