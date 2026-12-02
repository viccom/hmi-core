/**
 * 图库分组的逻辑键（五问约束 A2，2026-12-02）
 *
 * 起因：`leftAsideStore.config` 的 Map key 原本是**展示名**（'本地文件'/'系统组件'），
 * 且 `'本地文件'` 同时是存储桶、树节点 id、删除按钮判定——换语言的宿主改不了这两个名字，
 * 改了还会把本地上传图库弄丢（localStorage 值按组名索引）。五问 Q3「换语言必须改代码」。
 *
 * 现约定：
 *  - Map key = 本文件的稳定 id（ASCII，永不本地化、永不随品牌改名）；
 *  - 展示名 = `labels[key] ?? key`——宿主注册时可用 `registerConfig(key, items, { label })`
 *    或注入 `groupLabels`；未注入时 key 即展示名（行业包传中文组名，行为与旧版一致）。
 *  - 兼容：宿主若仍用旧保留名 `'系统组件'`/`'本地文件'` 调 registerConfig / config.get，
 *    自动归一到对应保留 id（`normalizeGroupKey`），不会静默建出第二组。
 */

/** 内置系统组件组（自由连线等 configStore.sysComponent） */
export const GROUP_SYS = '@sys'
/** 本地图库组（用户上传图片，localStorage 持久化） */
export const GROUP_LOCAL = '@local'

/** 旧「展示名即 key」时代的保留名 → 逻辑 id */
const LEGACY_RESERVED: Record<string, string> = {
  '系统组件': GROUP_SYS,
  '本地文件': GROUP_LOCAL,
}

/** 逻辑 id 的默认展示名（zh-CN 包；宿主经 groupLabels 覆盖） */
export const DEFAULT_GROUP_LABELS: Readonly<Record<string, string>> = Object.freeze({
  [GROUP_SYS]: '系统组件',
  [GROUP_LOCAL]: '本地文件',
})

/** 保留逻辑 id 集合（registerConfig 拒绝直接注册，由 core 预置） */
export const RESERVED_GROUP_IDS: ReadonlySet<string> = new Set([GROUP_SYS, GROUP_LOCAL])

/**
 * 归一分组 key：旧保留名 → 逻辑 id；其余原样返回。
 * 空串/非字符串按原样返回（调用方自行防御）。
 */
export function normalizeGroupKey(key: string): string {
  return LEGACY_RESERVED[key] ?? key
}
