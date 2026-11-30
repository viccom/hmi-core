<script setup lang="ts">
/**
 * maotu 0.6.6-beta.3 运行时黑盒探针（L5）。
 * 移植 hmi-studio/src/dev/Probe.vue 的 A–D 断言，并修正 F 的事件监听拼写：
 * 原探针写 @on-event-callback（kebab）静默失效；正确 emit 名是 @onEventCallBack。
 *
 * 验证项（对应 docs/maotu-rsiot-architecture.md §1）：
 *   A  setItemAttrByID 直改属性
 *   B  bind + setDevicePointByID 触发 trigger(>80) → changeAttr 变色
 *   C  阈值下先直写 bind_attr（连续量直通）
 *   D  click custom_code 执行（含 window 访问）
 *   E  onEventCallBack 回传（显式调用 $mtEventCallBack）
 *   F  svg 图元经 dataURL 渲染（DOM 用 img）
 */
import { ref } from 'vue'
import { MtPreview } from 'maotu'
import type { IExportJson } from 'maotu'

const svg = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="56" height="56" rx="6" fill="#52c41a"/><text x="32" y="36" text-anchor="middle" font-size="10" fill="#fff">PUMP</text></svg>`

const exportJson: IExportJson = {
  canvasCfg: { width: 600, height: 300, scale: 1, color: '#1f1f1f', img: '', guide: false, adsorp: false, adsorp_diff: 3, transform_origin: { x: 0, y: 0 }, drag_offset: { x: 0, y: 0 } },
  gridCfg: { enabled: false, align: false, size: 10 },
  json: [{
    id: 'p1',
    title: '泵',
    type: 'svg',
    symbol: { symbol_id: 'probe-pump', symbol_str: svg, width: '64', height: '64' },
    binfo: { left: 100, top: 100, width: 120, height: 120, angle: 0 },
    props: { fill: { title: '填充', type: 'color', val: '#52c41a' } } as never,
    resize: true, rotate: true, lock: false, active: false, hide: false,
    common_animations: { val: '', delay: '', speed: '', repeat: '' },
    events: [
      {
        id: 'ev_custom', type: 'click', action: 'customCode', change_attr: [],
        custom_code: 'window.__probe.customCodeRan = true;',
        event_flow_ids: [], trigger_rule: {},
      },
      {
        id: 'ev_callback', type: 'click', action: 'customCode', change_attr: [],
        // $mtEventCallBack 是 maotu 挂在 window 上的全局函数，签名 (type, item_id, ...args)
        custom_code: '$mtEventCallBack("probe-tag", $item_info.id, {from:"beta3"});',
        event_flow_ids: [], trigger_rule: {},
      },
    ],
    ports: [],
    binds: [{
      id: 'bd1', pel_id: 'p1', bind_id: 'rsiot.cpu_percent', bind_name: 'CPU', bind_attr: 'props.fill.val',
      bind_mapping: [],
      triggers: [{
        id: 'tg1',
        rule: { operator: '>', value: 80 },
        action: 'changeAttr',
        change_attr: [{ id: 'ca1', target_id: 'p1', target_attr: 'props.fill.val', target_value: '#ff4d4f' }],
        custom_code: '',
      }],
    }],
  }] as never,
  eventList: [],
}

const pv = ref<InstanceType<typeof MtPreview>>()
const probe = {
  customCodeRan: false,
  eventCb: [] as unknown[],
  async setAttr(id: string, key: string, val: unknown) {
    return pv.value?.setItemAttrByID(id, key, val)
  },
  setPoint(id: string, val: unknown) {
    return pv.value?.setDevicePointByID(id, val)
  },
  getPelFill(): string {
    const p = (exportJson.json as unknown as Array<{ id: string; props?: { fill?: { val: string } } }>).find(n => n.id === 'p1')
    return p?.props?.fill?.val ?? 'no-prop'
  },
  pelCount(): number {
    return document.querySelectorAll('img').length
  },
  // 版本由 URL query 指定（?v=0.6.5 / ?v=0.6.6-beta.3），便于同一探针对比两版行为
  version: new URLSearchParams(location.search).get('v') || '0.6.6-beta.3',
}
;(window as unknown as Record<string, unknown>).__probe = probe
</script>

<template>
  <div>
    <MtPreview
      ref="pv"
      :export-json="exportJson"
      :show-popover="false"
      style="height: 100vh"
      @onEventCallBack="(...a: unknown[]) => probe.eventCb.push(a)"
    />
  </div>
</template>
