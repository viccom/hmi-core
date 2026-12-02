import { reactive } from 'vue';
import type { ILeftAside, ILeftAsideConfigItemPublic, ILeftAsideConfigItem } from './types';
import { ElMessage } from 'element-plus';
import { svgToSymbol } from '../utils';
import { configStore } from './config';
import {
  DEFAULT_GROUP_LABELS,
  GROUP_LOCAL,
  GROUP_SYS,
  RESERVED_GROUP_IDS,
  normalizeGroupKey,
} from './groups';

/**
 * 图库注册表（五问 A2 后的形态）：
 *  - `config` 的 key 是**逻辑键**（保留组 = '@sys'/'@local'；宿主注册组 = 传入的 key 本身，
 *    兼容旧用法——传中文组名时 key 就是该中文，展示不变）；
 *  - 展示名走 `setGroupLabel` / `registerConfig(key, items, { label })`，
 *    默认表 `DEFAULT_GROUP_LABELS` 提供 zh-CN；
 *  - 旧保留名（'系统组件'/'本地文件'）经 `normalizeGroupKey` 归一到逻辑 id，
 *    宿主老代码不会静默建出第二组。
 */
export const leftAsideStore: ILeftAside = reactive({
  config: new Map<string, ILeftAsideConfigItem[]>([
    [GROUP_LOCAL, []],
    [GROUP_SYS, configStore.sysComponent]
  ]),
  groupLabels: new Map<string, string>(Object.entries(DEFAULT_GROUP_LABELS)),
  setGroupLabel: (key: string, label: string) => {
    leftAsideStore.groupLabels.set(normalizeGroupKey(key), label);
  },
  getGroupLabel: (key: string) => {
    const id = normalizeGroupKey(key);
    return leftAsideStore.groupLabels.get(id) ?? id;
  },
  registerConfig: (
    title: string,
    config: ILeftAsideConfigItemPublic[],
    options?: { label?: string }
  ) => {
    // 归一 + 保留键守卫（旧版用中文保留名判定，行为一致）
    const key = normalizeGroupKey(title);
    if (RESERVED_GROUP_IDS.has(key)) {
      ElMessage.info(`title:${leftAsideStore.getGroupLabel(key)}已被系统占用，请更换名称！`);
      return;
    }

    if (leftAsideStore.config.has(key)) {
      ElMessage.info(`title:${leftAsideStore.getGroupLabel(key)}已存在，已经将其配置覆盖`);
    }
    const cfg: ILeftAsideConfigItem[] = config.map((m) => {
      if (m.type == 'svg') {
        const { symbol_str, width, height } = svgToSymbol(m.svg!, m.id);
        return {
          ...m,
          symbol: {
            symbol_id: m.id,
            symbol_str,
            width,
            height
          },
          common_animations: {
            val: '',
            delay: 'delay-0s',
            speed: 'slow',
            repeat: 'infinite'
          }
        };
      }
      return {
        ...m,
        common_animations: {
          val: '',
          delay: 'delay-0s',
          speed: 'slow',
          repeat: 'infinite'
        }
      };
    });
    leftAsideStore.config.set(key, cfg);
    // 展示名：显式 label 优先；否则 key 即展示名（行业包传中文组名的旧行为不变）
    if (options?.label) leftAsideStore.groupLabels.set(key, options.label);
  }
});
