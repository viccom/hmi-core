import { describe, it, expect, beforeEach } from 'vitest'
import { claimShared, createInstanceToken, releaseShared, sharedOwners } from '../src/components/mt-preview/shared-globals'

/**
 * 第二次审查 M2（review-2026-12-01-b）：共享全局句柄的归属必须跨实例记账。
 * 触发场景：同页两个 live MtPreview，先挂载者卸载不得删掉存活者的 `$mtElMessage`。
 */
beforeEach(() => sharedOwners.clear())

describe('共享全局句柄归属表', () => {
  it('两个实例都认领 → 释放一个不返回该名字', () => {
    const a = createInstanceToken()
    const b = createInstanceToken()
    claimShared('$mtElMessage', a)
    claimShared('$mtElMessage', b)
    expect(releaseShared(a)).toEqual([])
    expect(sharedOwners.get('$mtElMessage')!.size).toBe(1)
  })

  it('最后一个实例释放 → 返回该名字（调用方据此删 window）', () => {
    const a = createInstanceToken()
    const b = createInstanceToken()
    claimShared('$mtElMessage', a)
    claimShared('$mtElMessage', b)
    releaseShared(a)
    expect(releaseShared(b)).toEqual(['$mtElMessage'])
    expect(sharedOwners.has('$mtElMessage')).toBe(false)
  })

  it('同一实例重复认领不重复计数（幂等）', () => {
    const a = createInstanceToken()
    claimShared('$mtElMessageBox', a)
    claimShared('$mtElMessageBox', a)
    expect(releaseShared(a)).toEqual(['$mtElMessageBox'])
  })

  it('释放未认领的 token 不影响他人', () => {
    const a = createInstanceToken()
    const stranger = createInstanceToken()
    claimShared('$mtElMessage', a)
    expect(releaseShared(stranger)).toEqual([])
    expect(sharedOwners.has('$mtElMessage')).toBe(true)
  })

  it('多个名字一起释放时全部返回', () => {
    const a = createInstanceToken()
    claimShared('$mtElMessage', a)
    claimShared('$mtElMessageBox', a)
    expect(releaseShared(a).sort()).toEqual(['$mtElMessage', '$mtElMessageBox'])
  })
})
