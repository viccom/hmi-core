<template>
  <div id="mt-left-aside" class="pt-10px h-1/1 box-border p-x-10px">
    <el-input
      v-model="search_str"
      class="pb-10px pr-10px"
      placeholder="请输入关键字进行搜索"
    ></el-input>
    <div class="h-85/100">
      <el-scrollbar class="pr-10px" :view-style="{ height: '100%' }">
        <el-collapse v-model="collapse_model">
          <el-collapse-item
            v-for="config_item_key in checked_keys"
            :key="config_item_key"
            :title="groupLabel(config_item_key)"
            :name="config_item_key"
          >
            <div class="flex flex-wrap">
              <div
                draggable="true"
                @dragstart="onDragStart(config_item_key, item.id, $event)"
                @dragend="onDragCancel"
                @touchstart.passive="onDragStart(config_item_key, item.id, undefined, true)"
                class="w-40px h-40px"
                v-for="(item, index) in getFilteritems(
                  leftAsideProps.leftAsideConfig.get(config_item_key)
                )"
                :key="item.id"
              >
                <el-tooltip
                  v-model:visible="is_show_tooltip[`${config_item_key}${item.id}`]"
                  placement="right"
                  :width="200"
                  :effect="isDark ? 'dark' : 'light'"
                  :show-arrow="false"
                  :hide-after="0"
                  trigger="hover"
                  :enterable="false"
                  :offset="getOffset(index + 1)"
                >
                  <el-image
                    draggable="false"
                    class="w-30px h-30px select-none"
                    :class="isDark ? 'bg-amber-50' : ''"
                    :src="item.thumbnail"
                  />
                  <template #content>
                    <div class="flex justify-center items-center">
                      <div class="flex flex-col">
                        <el-text>{{ item.title }}</el-text>
                        <el-image
                          class="w-100px h-100px pt-5px"
                          :class="isDark ? 'bg-amber-50' : ''"
                          :src="item.thumbnail"
                        />
                      </div>
                    </div>
                  </template>
                </el-tooltip>
              </div>
            </div>
          </el-collapse-item>
        </el-collapse>
      </el-scrollbar>
    </div>
    <div class="h-[calc(10%-1px)] flex justify-center items-center ct-border">
      <el-button class="w-80/100" @click="onManageClick">管理</el-button>
    </div>
    <el-dialog v-model="manage_dialog_visiable" title="图库管理" width="80%" destroy-on-close>
      <div class="flex">
        <div>
          <div>
            <div class="flex justify-center">
              <el-checkbox v-model="check_all" :indeterminate="is_indeterminate">全选</el-checkbox>
            </div>
            <el-scrollbar height="50vh">
              <el-tree
                ref="treeRef"
                :data="classify_list"
                :highlight-current="true"
                show-checkbox
                @check-change="handleCheckChange"
                node-key="id"
                :default-checked-keys="checked_keys"
                @node-click="onNodeClick"
              ></el-tree>
            </el-scrollbar>
            <el-upload
              ref="uploadRef"
              class="w-24px h-24px"
              v-model:file-list="up_img_list"
              :auto-upload="false"
              :limit="1"
              :show-file-list="false"
              :on-change="onUpLoadChange"
              accept="image/*"
            >
              <el-button type="primary">本地上传</el-button>
            </el-upload>
          </div>
        </div>

        <el-divider direction="vertical" class="h-50vh ml-40px"></el-divider>
        <div v-if="selected_node_key">
          <el-scrollbar height="50vh">
            <div class="flex flex-wrap">
              <div
                v-for="item in leftAsideProps.leftAsideConfig.get(selected_node_key)"
                :key="item.id"
                class="w-160px h-160px flex flex-wrap justify-center items-center cursor-pointer relative"
                @mouseenter="show_del_local_file = item.id"
                @mouseleave="show_del_local_file = null"
              >
                <el-tooltip
                  :effect="isDark ? 'dark' : 'light'"
                  :content="item.title"
                  placement="top"
                >
                  <div>
                    <el-image
                      class="w-60px h-60px"
                      :class="isDark ? 'bg-amber-50' : ''"
                      :src="item.thumbnail"
                    />
                    <div class="w-60px h-60px flex justify-center items-center">
                      <el-text truncated>{{ item.title }}</el-text>
                    </div>
                    <div
                      v-if="selected_node_key == GROUP_LOCAL && show_del_local_file == item.id"
                      class="absolute w-160px h-160px left-0 top-0 opacity-80 bg-light-300 flex justify-center items-center"
                    >
                      <el-button type="danger" @click="onDelLocalFile(item)">删除</el-button>
                    </div>
                  </div>
                </el-tooltip>
              </div>
            </div>
          </el-scrollbar>
        </div>
      </div>
    </el-dialog>
  </div>
</template>
<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import {
  ElInput,
  ElCollapse,
  ElCollapseItem,
  ElButton,
  ElScrollbar,
  ElImage,
  ElTooltip,
  ElText,
  ElDialog,
  ElCheckbox,
  ElDivider,
  ElTree,
  ElUpload,
  type UploadUserFile,
  ElMessage,
  type UploadFile
} from 'element-plus';
import SvgAnalysis from '@/components/mt-edit/components/svg-analysis/index.vue';
import { useLocalStorage } from '@vueuse/core';
import type {
  ILeftAsideConfig,
  ILeftAsideConfigItem,
  ILeftAsideConfigItemPublic
} from '@/components/mt-edit/store/types';
import { globalStore } from '@/components/mt-edit/store/global';
import { leftAsideStore } from '@/components/mt-edit/store/left-aside';
import { useEditorTheme } from '@/components/mt-edit/store/theme';
import {
  MT_SYMBOL_DRAG_MIME,
  type MtSymbolDragPayload
} from '@/components/mt-edit/store/drag';
import { blobToBase64, nextLocalFileId } from '@/components/mt-edit/utils';
import {
  resolveLocalFileStorage,
  type MtLocalFileStorageChoice
} from '@/components/mt-edit/store/local-files';
import {
  DEFAULT_GROUP_LABELS,
  GROUP_LOCAL,
  normalizeGroupKey,
} from '@/components/mt-edit/store/groups';
type LeftAsideProps = {
  leftAsideConfig: ILeftAsideConfig;
  /** 五问 A2：逻辑键 → 展示名 覆盖表（宿主可本地化/改品牌名）。空 = 用 core 默认包 */
  groupLabels?: Record<string, string>;
  /**
   * 五问 A3：本地图库持久化注入。'local'（默认，localStorage 行为不变）/ 'memory'（会话内存）
   * / 自定义 { load, save, budgetBytes? }（宿主可换 IndexedDB、后端或禁用）。
   */
  localFileStorage?: MtLocalFileStorageChoice;
};
const leftAsideProps = withDefaults(defineProps<LeftAsideProps>(), {
  leftAsideConfig: () => new Map<string, ILeftAsideConfigItem[]>(),
  groupLabels: () => ({}),
  localFileStorage: 'local'
});
/**
 * 展示名解析：config 的 key 是逻辑键；显示一律过这里。
 * 优先级：props.groupLabels（宿主按实例注入）→ leftAsideStore.groupLabels
 *（setGroupLabel / registerConfig(…,{label}) 写入的全局表）→ zh-CN 默认包 → key 本身。
 * 审查 BUG-1 修复：原实现漏了 store 一层，导致 setGroupLabel 改名在组件上不生效。
 */
const groupLabel = (key: string): string => {
  const id = normalizeGroupKey(key);
  return (
    leftAsideProps.groupLabels[id] ??
    leftAsideStore.getGroupLabel(id) ??
    DEFAULT_GROUP_LABELS[id] ??
    id
  );
};
// 中危2：主题从 MtEdit 注入
const { isDark } = useEditorTheme();
const uploadRef = ref();
// 从本地储存中查被禁用的类别（A2 起存**逻辑键**；旧数据是展示名，读出后归一）
const disable_classify = useLocalStorage<string[]>('mt-disable-classify', []);
disable_classify.value = [...new Set(disable_classify.value.map(normalizeGroupKey))];
// ── 本地图库（五问 A3：持久化注入）─────────────────────────────────────────
// local_file 是**响应式真源**（仅会话内存视图）；落盘经 storage.save()：
//   'local'（默认）= localStorage['mt-local-file']，预算拒绝 + 失败回滚（行为与旧版一致）；
//   'memory' = 不落任何持久层；自定义 = 宿主自己实现（IndexedDB/后端/禁用）。
// 旧版「写满只 console.error、刷新即丢」的缺陷在默认实现里仍按 低3 的语义处理：
// save() 返回 false → 提示 + 回滚到上次成功内容。
const storage = resolveLocalFileStorage(leftAsideProps.localFileStorage)
const local_file = ref<ILeftAsideConfigItem[]>(storage.load());
// A2：本地图库是 core 预置的保留组（存储桶），直接落到逻辑键上，不走 registerConfig
const putLocalBucket = () => leftAsideProps.leftAsideConfig.set(GROUP_LOCAL, local_file.value);
/** 变更统一出口：内存视图 + config 桶 + 落盘（失败回滚提示） */
const commitLocalFiles = () => {
  putLocalBucket();
  if (!storage.save(local_file.value)) {
    ElMessage.error('本地图库保存失败（容量已满或存储不可用）：本次改动刷新后会丢失');
    local_file.value = storage.load();
    putLocalBucket();
  }
};
putLocalBucket();
const treeRef = ref();
const is_show_tooltip: Record<string, boolean> = reactive({});
const active_names = ref([]);
const search_str = ref();
// 子代理审查（2026-12-02，低7）：搜索只过滤组内条目，分组折叠时命中项不可见（看起来像搜不到）。
// 搜索期间强制展开全部已启用分组——用 computed，不改用户自己的折叠状态，清空搜索后恢复。
const collapse_model = computed({
  get: () => (search_str.value ? checked_keys.value : active_names.value),
  set: (v: string[]) => {
    active_names.value = v
  }
});
const manage_dialog_visiable = ref(false);
const up_img_list = ref<UploadUserFile[]>([]);
const show_del_local_file = ref<null | string>(null);
const classify_list = computed(() =>
  [...leftAsideProps.leftAsideConfig.keys()].map((k) => {
    return { id: normalizeGroupKey(k), label: groupLabel(k) };
  })
);
const checked_keys = ref<string[]>(
  classify_list.value.filter((f) => !disable_classify.value.includes(f.id)).map((m) => m.id)
);
// hmi-core 修复（0.3.1 → 0.6.x 行为差异）：checked_keys 原为 setup 期一次性快照。
// 0.3.1 的 demo 在组件挂载前注册图元，故快照够用；但 maotu 0.6.x 允许挂载后再
// 注册（hmi-studio EditView 在 onMounted 调 registerSymbols），此时新组不会出现在
// 左面板。此 watch 把 config 新增的组补入 checked_keys（已取消勾选的组不受影响）。
const known_group_keys = new Set<string>(checked_keys.value);
watch(
  () => classify_list.value.map((m) => m.id),
  (ids) => {
    for (const id of ids) {
      if (known_group_keys.has(id)) continue;
      known_group_keys.add(id);
      if (!disable_classify.value.includes(id)) checked_keys.value.push(id);
    }
  }
);
const selected_node_key = ref();
const check_all = computed({
  get: () => {
    return classify_list.value.length == checked_keys.value.length;
  },
  set: (val) => {
    if (val) {
      checked_keys.value = classify_list.value.map((m) => m.id);
    } else {
      checked_keys.value = [];
      treeRef.value?.setCheckedNodes([]);
    }
  }
});
const is_indeterminate = computed(() => {
  return checked_keys.value.length > 0 && checked_keys.value.length < classify_list.value.length;
});
const getOffset = (index: number) => {
  return index % 4 == 0 ? 40 : index % 4 == 3 ? 80 : index % 4 == 2 ? 120 : 160;
};
const getFilteritems = (
  arr: ILeftAsideConfigItemPublic[] | undefined
): ILeftAsideConfigItemPublic[] => {
  if (!arr) {
    return [];
  }
  if (search_str.value) {
    return arr.filter((f) => f.title.includes(search_str.value));
  }
  return arr;
};
const onDragStart = (
  config_item_key: string,
  item_id: string,
  e?: DragEvent,
  byTouch?: boolean
) => {
  if (!config_item_key || !item_id) {
    console.error('拖拽初始化失败', config_item_key, item_id);
    return;
  }
  // 触摸没有 dragstart/dragend：再点同一个已 arming 的图元 = 取消（给触摸用户一个取消手段）
  if (
    byTouch &&
    globalStore.intention === 'create' &&
    globalStore.create_item_info?.item_id === item_id &&
    globalStore.create_item_info?.config_key === config_item_key
  ) {
    onDragCancel();
    return;
  }
  is_show_tooltip[`${config_item_key}${item_id}`] = false;
  globalStore.setIntention('create');
  globalStore.setCreateItemInfo({
    config_key: config_item_key,
    item_id
  });
  // 低5：模板信息进 dataTransfer，drop 侧据此确认是内部图元拖拽
  if (e?.dataTransfer) {
    const payload: MtSymbolDragPayload = { config_key: config_item_key, item_id };
    e.dataTransfer.setData(MT_SYMBOL_DRAG_MIME, JSON.stringify(payload));
    e.dataTransfer.effectAllowed = 'copy';
  }
};
/** 拖拽取消（落在画布外 / Esc / 浏览器中断）：清掉创建意图，避免下次落点误建图元 */
const onDragCancel = () => {
  if (globalStore.intention === 'create') {
    globalStore.setIntention('none');
    globalStore.setCreateItemInfo(null);
  }
};
const onManageClick = () => {
  manage_dialog_visiable.value = true;
};
const handleCheckChange = (data: { id: string }, checked: boolean, indeterminate: boolean) => {
  if (checked && !checked_keys.value.includes(data.id)) {
    checked_keys.value.push(data.id);
  } else if (!checked) {
    checked_keys.value = checked_keys.value.filter((f) => f !== data.id);
  }
  disable_classify.value = classify_list.value
    .filter((f) => !checked_keys.value.includes(f.id))
    .map((m) => m.id);
};
const onNodeClick = ({ id }: { id: string }) => {
  selected_node_key.value = id;
};
const onUpLoadChange = (e: UploadFile) => {
  if (!e.raw!.type.includes('image/')) {
    ElMessage.error('只能上传图片!');
    uploadRef.value?.clearFiles();
    up_img_list.value = [];
    return false;
  } else if (e.raw!.size / 1024 / 1024 > 1) {
    ElMessage.error('不能上传超过1MB的图像!');
    uploadRef.value?.clearFiles();
    up_img_list.value = [];
    return false;
  }
  blobToBase64(e.raw!).then((base64) => {
    const base_id = e.name.split('.')[0];
    // C1：避开与内置/其它组图元同名的 tag（存量 id 与同名覆盖语义不变）
    const taken = new Set<string>();
    for (const [group, items] of leftAsideProps.leftAsideConfig) {
      if (group === GROUP_LOCAL) continue;
      for (const it of items) taken.add(it.id);
    }
    const id = nextLocalFileId(
      base_id,
      taken,
      local_file.value.some((f) => f.id === base_id)
    );
    const config: ILeftAsideConfigItem = {
      id: id,
      title: base_id,
      type: 'img',
      thumbnail: base64 as string,
      props: {},
      common_animations: {
        val: '',
        delay: 'delay-0s',
        speed: 'slow',
        repeat: 'infinite'
      }
    };
    // 先估算写入后的总大小，超预算直接拒绝（避免写失败又回滚的闪烁；自定义实现可自报预算）
    const projected = [...local_file.value.filter((f) => f.id !== id), config];
    if (storage.budgetBytes && JSON.stringify(projected).length > storage.budgetBytes) {
      ElMessage.error('本地图库总容量已满，请先删除不用的图元再上传');
      up_img_list.value = [];
      uploadRef.value?.clearFiles();
      return;
    }
    const find_index = local_file.value.findIndex((f) => f.id == id);
    if (find_index != -1) {
      ElMessage.info('存在同名文件,已覆盖!');
      local_file.value.splice(find_index, 1);
    }
    local_file.value.push(config);
    commitLocalFiles();
    uploadRef.value?.clearFiles();
    up_img_list.value = [];
    selected_node_key.value = GROUP_LOCAL;
    treeRef.value?.setCurrentKey(GROUP_LOCAL);
  }).catch((err) => {
    // 子代理审查（2026-12-02）：FileReader 失败此前是未处理的 Promise 拒绝（无提示、无回滚）
    console.error('[hmi-core] 读取本地文件失败', err);
    ElMessage.error('读取文件失败');
    up_img_list.value = [];
    uploadRef.value?.clearFiles();
  });
};
const onDelLocalFile = ({ id }: ILeftAsideConfigItem) => {
  const find_index = local_file.value.findIndex((f) => f.id == id);
  if (find_index != -1) {
    local_file.value.splice(find_index, 1);
  }
  commitLocalFiles();
};
</script>
<style>
#mt-left-aside .el-collapse-item__header,
#mt-left-aside .el-collapse-item__wrap {
  background-color: transparent !important;
}
</style>
