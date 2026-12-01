/**
 * 共享 window 全局句柄的归属表（第二次审查 M2，review-2026-12-01-b）。
 *
 * 为什么单独成模块：`<script setup>` 顶层的一切声明都是**每实例**的。
 * 原先的 `sharedUsers = new Map<string, number>()` 就写在那里，于是计数永不跨实例聚合——
 * 两个 MtPreview 同时存活时，先卸载的那个减到 0 就 `delete window['$mtElMessage']`，
 * 把**仍存活的兄弟实例**的句柄一起删掉；存活实例里的 custom_code 调用即抛错，
 * 被 runCustomCode 的 try/catch 吞掉后**后续语句静默不执行**。
 *
 * 这里按「名字 → 实例 token 集合」记录归属：只有集合空了才允许删全局名。
 * 由 `shim/global` 之类的值与组件解耦，便于单测。
 */
export const sharedOwners = new Map<string, Set<object>>()

/** 每个组件实例一个 token（用对象身份区分实例，不用可枚举的 id） */
export function createInstanceToken(): object {
  return {}
}

/** 登记：本实例声明自己依赖某个共享全局名 */
export function claimShared(name: string, token: object): void {
  let set = sharedOwners.get(name)
  if (!set) {
    set = new Set()
    sharedOwners.set(name, set)
  }
  set.add(token)
}

/**
 * 释放：本实例不再依赖任何共享名。
 * 返回「最后一个使用者已离开」的名字列表——调用方据此删 window 上对应的键。
 */
export function releaseShared(token: object): string[] {
  const dropped: string[] = []
  for (const [name, owners] of sharedOwners) {
    owners.delete(token)
    if (owners.size === 0) {
      sharedOwners.delete(name)
      dropped.push(name)
    }
  }
  return dropped
}
