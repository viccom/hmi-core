<template>
  <div class="action-sequence-editor">
    <div v-if="!list.length" class="action-empty">
      <el-text>{{ depth === 0 ? '尚未配置动作' : '定时器到点后执行的动作（至少一条）' }}</el-text>
    </div>

    <div v-for="(action, ai) in list" :key="ai" class="action-card">
      <div class="action-head">
        <el-select
          :model-value="action.type"
          size="small"
          class="action-type"
          @update:model-value="(v: IPenAction['type']) => changeType(ai, v)"
        >
          <el-option v-for="t in typeOptions" :key="t.value" :label="t.label" :value="t.value" />
        </el-select>
        <div class="action-tools">
          <el-button text size="small" :disabled="ai === 0" @click="move(ai, -1)">上移</el-button>
          <el-button text size="small" :disabled="ai === list.length - 1" @click="move(ai, 1)">下移</el-button>
          <el-button text size="small" @click="remove(ai)">删除</el-button>
        </div>
      </div>

      <el-form label-width="76px" label-position="left" size="small" class="action-body">
        <el-form-item v-if="targetLabel(action.type)" :label="targetLabel(action.type) as string">
          <el-input
            :model-value="action.target ?? ''"
            :placeholder="targetPlaceholder(action.type)"
            @update:model-value="(v: string) => patch(ai, { target: v })"
          />
        </el-form-item>

        <template v-if="action.type === 'setProps'">
          <el-form-item label="属性路径">
            <el-input
              :model-value="String(action.payload?.key ?? '')"
              placeholder="如 props.text.val"
              @update:model-value="(v: string) => patchPayload(ai, { key: v })"
            />
          </el-form-item>
          <el-form-item label="目标值">
            <el-input
              :model-value="String(action.payload?.value ?? '')"
              placeholder="数字/布尔自动识别，其余按字符串"
              @update:model-value="(v: string) => patchPayload(ai, { value: coerceValue(v) })"
            />
          </el-form-item>
        </template>

        <el-form-item v-else-if="action.type === 'js'" label="脚本">
          <el-input
            type="textarea"
            :rows="3"
            :model-value="String(action.payload?.code ?? '')"
            placeholder="函数体；可用 $item_info / $args"
            @update:model-value="(v: string) => patchPayload(ai, { code: v })"
          />
        </el-form-item>

        <el-form-item v-else-if="action.type === 'emit'" label="参数(JSON)">
          <el-input
            type="textarea"
            :rows="2"
            :model-value="paramsText(action)"
            placeholder='如 {"level":1}；留空 = 无参数'
            @update:model-value="(v: string) => patchPayload(ai, { params: parseParams(v) })"
          />
        </el-form-item>

        <template v-else-if="action.type === 'timer'">
          <el-form-item label="周期(ms)">
            <el-input-number
              :model-value="Number(action.payload?.interval ?? 1000)"
              :min="1"
              :step="100"
              @update:model-value="(v: number | undefined) => patchPayload(ai, { interval: v ?? 1 })"
            />
          </el-form-item>
          <el-form-item label="触发模式">
            <el-select
              :model-value="action.payload?.mode ?? 'interval'"
              @update:model-value="(v: 'interval' | 'timeout') => patchPayload(ai, { mode: v })"
            >
              <el-option label="循环触发" value="interval" />
              <el-option label="单次触发" value="timeout" />
            </el-select>
          </el-form-item>
          <el-form-item label="到点动作">
            <action-sequence-editor
              :actions="action.payload?.actions ?? []"
              :depth="depth + 1"
              @update:actions="(sub: IPenAction[]) => patchPayload(ai, { actions: sub })"
            />
          </el-form-item>
        </template>

        <el-form-item v-if="action.type !== 'timer' && action.type !== 'clearTimer'" label="延迟(ms)">
          <el-input-number
            :model-value="action.timeout ?? 0"
            :min="0"
            :step="100"
            @update:model-value="(v: number | undefined) => patch(ai, { timeout: v || undefined })"
          />
        </el-form-item>
      </el-form>
    </div>

    <el-select
      :model-value="''"
      size="small"
      class="w-1/1 mt-6px"
      placeholder="添加动作…"
      @update:model-value="(v: IPenAction['type']) => add(v)"
    >
      <el-option v-for="t in typeOptions" :key="t.value" :label="t.label" :value="t.value" />
    </el-select>
  </div>
</template>

<script setup lang="ts">
/**
 * 声明式动作表编辑器（R-P2）：`event.actions: IPenAction[]` 的通用编辑入口。
 * 自递归用于 timer 的到点子序列（`depth>0` 时禁用 timer/clearTimer——引擎本来就会忽略，
 * 这里从源头阻止无效配置）。写入前经 `sanitizeActions` 清洗。
 */
import { computed } from 'vue'
import {
  ElButton,
  ElForm,
  ElFormItem,
  ElInput,
  ElInputNumber,
  ElOption,
  ElSelect,
  ElText,
} from 'element-plus'
import type { IPenAction } from '../../../../../data-plane/actions'
import {
  ACTION_TYPE_OPTIONS,
  NESTED_FORBIDDEN,
  coerceValue,
  createAction,
  moveAction,
  normalizeActionsForEdit,
} from '../../../actions-edit'

const props = withDefaults(defineProps<{ actions?: IPenAction[]; depth?: number }>(), {
  actions: () => [],
  depth: 0,
})
const emits = defineEmits<{ (e: 'update:actions', value: IPenAction[]): void }>()

/** 宽松归一（编辑态）：保留未填完的动作，仅剔除引擎不执行的嵌套 timer/clearTimer */
const list = computed(() => normalizeActionsForEdit(props.actions, props.depth))
const typeOptions = computed(() =>
  props.depth > 0 ? ACTION_TYPE_OPTIONS.filter((t) => !NESTED_FORBIDDEN.includes(t.value)) : ACTION_TYPE_OPTIONS,
)

const clone = (): IPenAction[] => JSON.parse(JSON.stringify(props.actions ?? [])) as IPenAction[]
const commit = (next: IPenAction[]): void => emits('update:actions', normalizeActionsForEdit(next, props.depth))

function add(type: IPenAction['type']): void {
  commit([...clone(), createAction(type)])
}
function remove(index: number): void {
  const next = clone()
  next.splice(index, 1)
  commit(next)
}
function move(index: number, delta: -1 | 1): void {
  commit(moveAction(clone(), index, delta))
}
function patch(index: number, p: Partial<IPenAction>): void {
  const next = clone()
  if (!next[index]) return
  next[index] = { ...next[index], ...p }
  commit(next)
}
function patchPayload(index: number, p: Record<string, unknown>): void {
  const next = clone()
  if (!next[index]) return
  next[index] = { ...next[index], payload: { ...(next[index].payload ?? {}), ...p } }
  commit(next)
}
function changeType(index: number, type: IPenAction['type']): void {
  const next = clone()
  next[index] = createAction(type)
  commit(next)
}

function targetLabel(type: IPenAction['type']): string | null {
  switch (type) {
    case 'link':
    case 'dialog':
      return '地址'
    case 'navigate':
      return '画面'
    case 'emit':
      return '事件名'
    case 'setProps':
      return '目标图元'
    case 'clearTimer':
      return '定时器标识'
    default:
      return null
  }
}
function targetPlaceholder(type: IPenAction['type']): string {
  switch (type) {
    case 'link':
      return 'https://…'
    case 'navigate':
      return '画面 slug'
    case 'emit':
      return '宿主监听的事件名'
    case 'setProps':
      return '图元 id（空 = 触发者自身）'
    case 'clearTimer':
      return '与 timer 的标识一致'
    case 'dialog':
      return '弹窗 URL'
    default:
      return ''
  }
}

/** emit.params 的文本视图：对象 → JSON 文本；字符串原样保存 */
function paramsText(action: IPenAction): string {
  const p = action.payload?.params
  if (p === undefined || p === null) return ''
  return typeof p === 'string' ? p : JSON.stringify(p)
}
/** 文本 → params：合法 JSON 用解析值；否则保留原字符串（不误伤普通文本、不吞输入） */
function parseParams(text: string): unknown {
  const t = text.trim()
  if (t === '') return undefined
  try {
    return JSON.parse(t)
  } catch {
    return text
  }
}
</script>

<style scoped>
.action-card {
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 4px;
  padding: 6px 8px;
  margin-bottom: 6px;
}
.action-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
}
.action-type {
  width: 132px;
}
.action-tools {
  display: flex;
  align-items: center;
  gap: 2px;
}
.action-body {
  margin-top: 4px;
}
.action-empty {
  margin-bottom: 4px;
}
</style>
