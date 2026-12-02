import { ILeftAside } from './types';
/**
 * 图库注册表（五问 A2 后的形态）：
 *  - `config` 的 key 是**逻辑键**（保留组 = '@sys'/'@local'；宿主注册组 = 传入的 key 本身，
 *    兼容旧用法——传中文组名时 key 就是该中文，展示不变）；
 *  - 展示名走 `setGroupLabel` / `registerConfig(key, items, { label })`，
 *    默认表 `DEFAULT_GROUP_LABELS` 提供 zh-CN；
 *  - 旧保留名（'系统组件'/'本地文件'）经 `normalizeGroupKey` 归一到逻辑 id，
 *    宿主老代码不会静默建出第二组。
 */
export declare const leftAsideStore: ILeftAside;
