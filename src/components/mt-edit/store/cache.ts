import { nextTick, reactive } from 'vue';
import type { CacheBoundingBox, ICache, IDoneJson, IHistDelta, IHistItemChange } from './types';
import { objectDeepClone } from '../utils';

/**
 * 历史栈（批次 A1，meta2d 采纳）
 *
 * 旧实现：20 条全量 JSON 快照（483 图元画面每步克隆整份文档）。
 * 新实现：**1 份影子（shadow）+ item 级 delta 栈**，深度上限 HISTORY_MAX。
 * - `addHistory` 接口与调用点不变；内部与影子 diff 生成 delta；
 * - `undo`/`redo` 按 delta 对调 before/after 并按 order 重排；
 * - 影子是**非响应式**模块变量——它只服务于 diff/恢复，放 reactive 会白白代理整份文档。
 *
 * 行为变化（记录于 CHANGES.md）：`setImportJson` 从「直改 history[0]」改为
 * `reset()` 重置整个栈——旧实现在有历史时导入会留下不一致的快照链，属隐性缺陷。
 */

const HISTORY_MAX = 200;

/** 当前状态影子（非响应式；其中 active 恒为 false） */
let shadow: IDoneJson[] = [];

/**
 * 克隆并清掉选中态（审查 M5c，review-2026-12-01）。
 * `active` 是瞬态 UI 状态，不属于文档内容：进 delta 会让「只是点了选」也占一步撤销，
 * 还会在撤销/重做时把旧的选中态带回来。
 */
function snapshot(list: IDoneJson[]): IDoneJson[] {
  const copy = objectDeepClone<IDoneJson[]>(list);
  const clearActive = (items: IDoneJson[]) => {
    for (const item of items) {
      item.active = false;
      if (item.children?.length) clearActive(item.children);
    }
  };
  clearActive(copy);
  return copy;
}

const serialize = (v: unknown) => JSON.stringify(v);

/** 与影子 diff，生成 item 级变更集 */
function diffItems(next: IDoneJson[]): {
  changes: IHistItemChange[];
  orderBefore: string[];
  orderAfter: string[];
} {
  const orderBefore = shadow.map((f) => f.id);
  const orderAfter = next.map((f) => f.id);
  const beforeMap = new Map(shadow.map((f) => [f.id, f]));
  const changes: IHistItemChange[] = [];
  const seen = new Set<string>();
  for (const f of next) {
    seen.add(f.id);
    const before = beforeMap.get(f.id);
    if (!before) {
      changes.push({ id: f.id, after: objectDeepClone(f) });
    } else if (serialize(before) !== serialize(f)) {
      changes.push({ id: f.id, before: objectDeepClone(before), after: objectDeepClone(f) });
    }
  }
  for (const f of shadow) {
    if (!seen.has(f.id)) {
      changes.push({ id: f.id, before: objectDeepClone(f) });
    }
  }
  return { changes, orderBefore, orderAfter };
}

let flushPromise: Promise<void> | null = null;
let pendingVal: IDoneJson[] | null = null;

/** 把挂起的文档落为一步历史（只对最后一次 addHistory 传入的文档 diff） */
function flushPending(): void {
  if (!pendingVal) return;
  const current = pendingVal;
  pendingVal = null;
  commit(current);
}

/** 把一次文档状态落为一步历史（空步不记、也不截断 redo 尾） */
function commit(current: IDoneJson[]): void {
  const nextSnap = snapshot(current);
  const { changes, orderBefore, orderAfter } = diffItems(nextSnap);
  const sameOrder = orderBefore.length === orderAfter.length && orderBefore.every((id, i) => id === orderAfter[i]);
  if (changes.length === 0 && sameOrder) {
    shadow = nextSnap; // 文档内容没变（例如只是选中了别的图元）：不占撤销步
    return;
  }
  if (cacheStore.historyIndex < cacheStore.history.length) {
    // 新编辑分叉：截断 index 处及之后的未应用 redo（delta 栈中 index 指向"已应用的最后一步"）
    cacheStore.history.splice(cacheStore.historyIndex);
  }
  cacheStore.history.push({ changes, orderBefore, orderAfter });
  shadow = nextSnap;
  cacheStore.historyIndex = cacheStore.history.length;
  if (cacheStore.history.length > HISTORY_MAX) {
    cacheStore.history.shift();
    cacheStore.historyIndex = cacheStore.history.length;
  }
}

/** 按方向应用 delta 到影子，返回新状态克隆 */
function applyDelta(delta: IHistDelta, direction: 'undo' | 'redo'): IDoneJson[] {
  const map = new Map(shadow.map((f) => [f.id, f]));
  for (const ch of delta.changes) {
    const target = direction === 'undo' ? ch.before : ch.after;
    if (target === undefined) {
      map.delete(ch.id);
    } else {
      map.set(ch.id, objectDeepClone(target));
    }
  }
  const order = direction === 'undo' ? delta.orderBefore : delta.orderAfter;
  shadow = order.map((id) => map.get(id)).filter((f): f is IDoneJson => !!f);
  return objectDeepClone(shadow);
}

export const cacheStore: ICache = reactive({
  boundingBox: [],
  setBoundingBox: (val: CacheBoundingBox[]) => {
    cacheStore.boundingBox = val;
  },
  adsorbPoint: [],
  setAdsorbPoint(val) {
    cacheStore.adsorbPoint = val;
  },
  copy: [],
  setCopy(val) {
    cacheStore.copy = val;
  },
  history: [],
  historyIndex: 0,
  addHistory(val: IDoneJson[]): Promise<void> {
    // 审查 M5a：同一 tick 内的多次调用合并为一次 diff（此前每次都记一步，多出空步，
    // 让第一次撤销等于没撤）。多次调用取最后一次传入的文档；返回同一个 flush Promise。
    pendingVal = val;
    if (!flushPromise) {
      flushPromise = nextTick(() => {
        flushPromise = null;
        flushPending();
      });
    }
    return flushPromise;
  },
  undo(): IDoneJson[] | undefined {
    // 先落盘同 tick 内挂起的编辑：调用点都不 await addHistory，直接 undo 时撤销的必须是刚做的这次编辑
    flushPending();
    if (cacheStore.historyIndex <= 0) return undefined;
    const delta = cacheStore.history[cacheStore.historyIndex - 1];
    cacheStore.historyIndex -= 1;
    return applyDelta(delta, 'undo');
  },
  redo(): IDoneJson[] | undefined {
    flushPending();
    if (cacheStore.historyIndex >= cacheStore.history.length) return undefined;
    const delta = cacheStore.history[cacheStore.historyIndex];
    cacheStore.historyIndex += 1;
    return applyDelta(delta, 'redo');
  },
  reset(val: IDoneJson[]) {
    pendingVal = null; // 载入新文档：同 tick 内尚未落盘的 addHistory 指的是旧文档，一并丢弃
    shadow = snapshot(val);
    cacheStore.history.splice(0, cacheStore.history.length);
    cacheStore.historyIndex = 0;
  },
  getCurrentState(): IDoneJson[] {
    return objectDeepClone(shadow);
  }
});
