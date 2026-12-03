<template>
  <div class="model-setting">
    <el-text class="model-hint">
      model 图元把一份子画面缩放到图元区域渲染（深度上限 1：子画面内的 model 不再展开）。
      可粘贴整份画面 JSON，或只粘贴 items 数组。
    </el-text>

    <el-form label-width="72px" label-position="left" size="small" class="mt-6px">
      <el-form-item label="子画面宽">
        <el-input-number
          :model-value="canvasWidth"
          :min="1"
          :step="10"
          @update:model-value="(v: number | undefined) => patchCanvas({ width: v ?? 800 })"
        />
      </el-form-item>
      <el-form-item label="子画面高">
        <el-input-number
          :model-value="canvasHeight"
          :min="1"
          :step="10"
          @update:model-value="(v: number | undefined) => patchCanvas({ height: v ?? 600 })"
        />
      </el-form-item>
      <el-form-item label="子图元数">
        <el-text>{{ itemCount }}</el-text>
      </el-form-item>
    </el-form>

    <el-input
      v-model="text"
      type="textarea"
      :rows="8"
      placeholder="粘贴子画面 JSON（{canvasCfg?, gridCfg?, json: []} 或 items 数组）"
    />
    <div class="model-actions">
      <el-button size="small" type="primary" @click="applyText">应用 JSON</el-button>
      <el-button size="small" @click="pickFile">导入文件</el-button>
      <el-button size="small" @click="clearAll">清空子画面</el-button>
      <input ref="fileInput" type="file" accept=".json,application/json" hidden @change="onFile" />
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * model（子画面）配置面板（R-P2）：右侧属性面板的 `item.model_json` 编辑入口。
 * 渲染契约由 `model-render` 消费；本面板只在「应用」时解析（避免每次击键都覆盖 JSON）。
 */
import { computed, ref, watch } from 'vue'
import { ElButton, ElForm, ElFormItem, ElInput, ElInputNumber, ElMessage, ElText } from 'element-plus'
import { blankModelJson, parseModelJsonInput, stringifyModelJson, type ModelJsonDoc } from '../../../model-edit'

const props = defineProps<{ modelJson?: unknown }>()
const emits = defineEmits<{ (e: 'update:modelJson', value: ModelJsonDoc): void }>()

const text = ref('')
const fileInput = ref<HTMLInputElement>()

const model = computed(() => props.modelJson as ModelJsonDoc | undefined)
const canvasWidth = computed(() => Number(model.value?.canvasCfg?.width ?? 800))
const canvasHeight = computed(() => Number(model.value?.canvasCfg?.height ?? 600))
const itemCount = computed(() => (Array.isArray(model.value?.json) ? model.value!.json.length : 0))

// 外部（撤销/切换选中图元）变化时同步文本；用户正在编辑时不强刷（仅在内容不同才写）
watch(
  () => props.modelJson,
  (m) => {
    const s = stringifyModelJson(m)
    if (s && s !== text.value) text.value = s
    if (!s) text.value = ''
  },
  { immediate: true },
)

function emitModel(next: ModelJsonDoc): void {
  emits('update:modelJson', next)
  text.value = stringifyModelJson(next)
}

function patchCanvas(patch: Partial<Record<string, unknown>>): void {
  const base = model.value ?? blankModelJson()
  emitModel({ ...base, canvasCfg: { ...(base.canvasCfg ?? {}), ...patch } as ModelJsonDoc['canvasCfg'] })
}

function applyText(): void {
  try {
    const parsed = parseModelJsonInput(text.value)
    emitModel(parsed)
    ElMessage.success(`已应用子画面（${parsed.json.length} 个子图元）`)
  } catch (e) {
    ElMessage.error((e as Error).message)
  }
}

function pickFile(): void {
  fileInput.value?.click()
}

async function onFile(ev: Event): Promise<void> {
  const input = ev.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = '' // 允许重复导入同一文件
  if (!file) return
  try {
    text.value = await file.text()
    applyText()
  } catch (e) {
    ElMessage.error(`读取文件失败：${(e as Error).message}`)
  }
}

function clearAll(): void {
  emitModel(blankModelJson())
  ElMessage.info('已清空子画面')
}
</script>

<style scoped>
.model-hint {
  display: block;
  font-size: 12px;
  line-height: 1.5;
}
.model-actions {
  display: flex;
  gap: 6px;
  margin-top: 6px;
  flex-wrap: wrap;
}
</style>
