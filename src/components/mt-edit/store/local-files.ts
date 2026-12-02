import type { ILeftAsideConfigItem } from './types'

/**
 * 本地图库存储抽象（五问约束 A3，2026-12-02）
 *
 * 五问 Q5：原实现把上传图元（base64）直接写死在 `localStorage['mt-local-file']`——
 * 宿主无法换成 IndexedDB / 后端存储 / 完全禁用，且基座存储被内核占用。
 * 现在 LeftAside/MtEdit 接受 `localFileStorage` 注入；默认 `'local'` 保持既有行为
 * （预算拒绝 + 配额失败回滚），`'memory'` 为纯会话内存，或传自定义实现。
 */
export interface MtLocalFileStorage {
  /** 读取已存图库；异常应自处理并返回空数组（不得抛穿渲染） */
  load(): ILeftAsideConfigItem[]
  /** 落盘全量；返回 false = 保存失败（组件会回滚到 load() 的内容并提示） */
  save(items: ILeftAsideConfigItem[]): boolean
  /**
   * 上传前的总量预算（序列化字节数，0/undefined = 不做预检，save() 兜底）。
   * 预检是为了在 push 前拒绝而不是写入-失败-回滚的闪烁。
   */
  budgetBytes?: number
  /** 存储身份名（仅用于日志/提示），默认 local */
  name?: string
}

/** `'local'` = localStorage 持久化（旧默认行为）；`'memory'` = 会话内存；或自定义实现 */
export type MtLocalFileStorageChoice = 'local' | 'memory' | MtLocalFileStorage

/** 与旧实现一致的默认预算（单文件上限 1MB，总量 ≈4MB，给宿主基座留余量） */
export const DEFAULT_LOCAL_FILE_BUDGET = 3.5 * 1024 * 1024
export const LOCAL_FILE_STORAGE_KEY = 'mt-local-file'

/** 默认实现：localStorage + 预算 + 写失败回滚到上次成功落盘内容 */
export function createLocalStorageFileStorage(
  key: string = LOCAL_FILE_STORAGE_KEY,
  budgetBytes: number = DEFAULT_LOCAL_FILE_BUDGET
): MtLocalFileStorage {
  const readRaw = (): ILeftAsideConfigItem[] => {
    try {
      const raw = window.localStorage.getItem(key)
      const parsed = raw ? (JSON.parse(raw) as unknown) : []
      return Array.isArray(parsed) ? (parsed as ILeftAsideConfigItem[]) : []
    } catch {
      return []
    }
  }
  // 上次成功落盘的快照——save 失败时 load() 回滚到这里（与旧 handleLocalFileStorageError 同语义）
  let lastGood = readRaw()
  return {
    name: 'local',
    budgetBytes,
    load: () => lastGood,
    save: (items) => {
      try {
        const str = JSON.stringify(items)
        if (str.length > budgetBytes) return false
        window.localStorage.setItem(key, str)
        lastGood = items.map((m) => ({ ...m }))
        return true
      } catch {
        return false
      }
    },
  }
}

/** 会话内存实现：不落任何持久层 */
export function createMemoryFileStorage(): MtLocalFileStorage {
  let items: ILeftAsideConfigItem[] = []
  return {
    name: 'memory',
    load: () => items.map((m) => ({ ...m })),
    save: (next) => {
      items = next.map((m) => ({ ...m }))
      return true
    },
  }
}

export function resolveLocalFileStorage(
  choice: MtLocalFileStorageChoice | undefined
): MtLocalFileStorage {
  if (!choice || choice === 'local') return createLocalStorageFileStorage()
  if (choice === 'memory') return createMemoryFileStorage()
  if (typeof choice.load === 'function' && typeof choice.save === 'function') return choice
  // 非法值（宿主配置错误）：回落默认实现而不是崩面板
  console.warn('[hmi-core] localFileStorage 配置无效，回落 localStorage 默认实现')
  return createLocalStorageFileStorage()
}
