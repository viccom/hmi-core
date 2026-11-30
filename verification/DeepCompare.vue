<script setup lang="ts">
/**
 * 深度比对探针：hmi-core vs maotu 0.6.5
 * 在同一页面挂载 MtPreview，暴露 window.__dp 给 Playwright 做逐项行为 diff。
 * import 'maotu' 由 vite alias 决定指向哪个实现，探针文件本身零改动。
 */
import { ref } from 'vue'
import { MtPreview, leftAsideStore } from 'maotu'

const svg = '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" fill="#52c41a"/></svg>'

/** 运行时态文档（props 为描述符）——含 group 嵌套、bind_mapping、无 operator trigger */
const runtimeDoc: any = {
  canvasCfg: { width: 600, height: 300, scale: 1, color: '#1f1f1f', img: '', guide: false, adsorp: false, adsorp_diff: 3, transform_origin: { x: 0, y: 0 }, drag_offset: { x: 0, y: 0 } },
  gridCfg: { enabled: false, align: false, size: 10 },
  json: [
    {
      id: 'top', title: '顶层图元', type: 'svg', tag: 'x',
      symbol: { symbol_id: 'x1', symbol_str: svg, width: '64', height: '64' },
      binfo: { left: 20, top: 20, width: 80, height: 80, angle: 0 },
      props: { txt: { title: '文本', type: 'input', val: 'init' }, flag: { title: '开关', type: 'switch', val: false } },
      resize: true, rotate: true, lock: false, active: false, hide: false,
      common_animations: { val: '', delay: '', speed: '', repeat: '' },
      ports: [],
      events: [
        // 事件类型扩充：input / change（0.6.x 有，0.3.1 无）
        { id: 'ev_input', type: 'input', action: 'customCode', change_attr: [], custom_code: 'window.__dp.evInput = true;', event_flow_ids: [], trigger_rule: {} },
        { id: 'ev_change', type: 'change', action: 'customCode', change_attr: [], custom_code: 'window.__dp.evChange = true;', event_flow_ids: [], trigger_rule: {} },
      ],
      binds: [
        {
          id: 'b1', pel_id: 'top', bind_id: 'dev.state', bind_name: '状态', bind_attr: 'props.txt.val',
          // bind_mapping：值映射（0.6.x 有）
          bind_mapping: [{ source: 0, target: '停' }, { source: 1, target: '运行' }],
          triggers: [
            // 无 operator 的 trigger（maotu BP() 规则不全时返回 true 放行）
            { id: 'tg_noop', rule: {}, action: 'changeAttr', change_attr: [{ id: 'c1', target_id: 'top', target_attr: 'props.flag.val', target_value: 'true' }], custom_code: '' },
          ],
        },
        {
          id: 'b2', pel_id: 'top', bind_id: 'dev.level', bind_name: '液位', bind_attr: '',
          bind_mapping: [],
          triggers: [
            // range 操作符（0.6.x 9 种之一）
            { id: 'tg_range', rule: { operator: 'range', value: [30, 70] }, action: 'changeAttr', change_attr: [{ id: 'c2', target_id: 'top', target_attr: 'props.txt.val', target_value: 'IN_RANGE' }], custom_code: '' },
          ],
        },
      ],
    },
    {
      id: 'grp', title: '组合', type: 'group', tag: 'group',
      binfo: { left: 200, top: 20, width: 200, height: 120, angle: 0 },
      props: {}, resize: true, rotate: true, lock: false, active: false, hide: false,
      common_animations: { val: '', delay: '', speed: '', repeat: '' }, events: [], ports: [],
      children: [
        {
          id: 'child', title: '子图元', type: 'svg', tag: 'x',
          symbol: { symbol_id: 'x2', symbol_str: svg, width: '64', height: '64' },
          binfo: { left: 10, top: 10, width: 60, height: 60, angle: 0 },
          props: { txt: { title: '文本', type: 'input', val: 'child-init' } },
          resize: true, rotate: true, lock: false, active: false, hide: false,
          common_animations: { val: '', delay: '', speed: '', repeat: '' }, events: [], ports: [],
          // binds 挂在 group 子图元上——测试 applyPoint 是否递归 children
          binds: [{ id: 'bc', pel_id: 'child', bind_id: 'dev.child_tag', bind_name: '子点', bind_attr: 'props.txt.val', bind_mapping: [], triggers: [] }],
        },
      ],
    },
  ],
  eventList: [], eventFlow: [],
}

/** 保存态文档（props 为平面值）——测归一化 */
const savedDoc: any = {
  canvasCfg: { width: 400, height: 200, scale: 1, color: '#fff', img: '', guide: false, adsorp: false, adsorp_diff: 3, transform_origin: { x: 0, y: 0 }, drag_offset: { x: 0, y: 0 } },
  gridCfg: { enabled: false, align: false, size: 10 },
  json: [{
    id: 'sv', title: '保存态', type: 'svg', tag: 'unregistered-tag-xyz',
    binfo: { left: 0, top: 0, width: 50, height: 50, angle: 0 },
    props: { fill: '#123456', unknownKey: 'U1' },
    events: [], ports: [], binds: [],
  }],
  eventList: [], eventFlow: [],
}

const pv = ref<any>()
const state: Record<string, unknown> = { evInput: false, evChange: false }
;(window as any).__dp = {
  state,
  impl: new URLSearchParams(location.search).get('impl') || 'unknown',
  loadRuntime: () => pv.value?.setImportJson(runtimeDoc),
  loadSaved: () => pv.value?.setImportJson(savedDoc),
  /** 任意文档加载（供驱动脚本注入保存态/运行态） */
  loadCustom: (doc: any) => pv.value?.setImportJson(doc),
  /** 读当前内部文档（通过 setItemAttrByID 无法读取，这里暴露 getInternal 走 Pv 的 done_json 不可得 → 用外部对象引用观察） */
  readProp: (id: string, path: string) => {
    const o = (window as any).__lastDoc
    return o ? path.split('.').reduce((a: any, k) => a?.[k], o) : undefined
  },
  push: (id: string, v: unknown) => pv.value?.setDevicePointByID(id, v),
  setAttr: (id: string, k: string, v: unknown) => pv.value?.setItemAttrByID(id, k, v),
  snap: () => JSON.parse(JSON.stringify({
    topTxt: runtimeDoc.json[0].props.txt.val,
    topFlag: runtimeDoc.json[0].props.flag.val,
    childTxt: runtimeDoc.json[1].children[0].props.txt.val,
    savedProps: savedDoc.json[0].props,
  })),
  /** custom_code 可见的 window 全局（maotu 注入面） */
  globals: () => ({
    $mtEventCallBack: typeof (window as any).$mtEventCallBack,
    $setItemAttrByID: typeof (window as any).$setItemAttrByID,
    $getItemAttrByID: typeof (window as any).$getItemAttrByID,
    $previewCompareVal: typeof (window as any).$previewCompareVal,
    $mtElMessage: typeof (window as any).$mtElMessage,
    $mtElMessageBox: typeof (window as any).$mtElMessageBox,
  }),
  /** DOM 锚点 */
  dom: () => ({
    mtCanvasArea: !!document.querySelector('#mtCanvasArea'),
    mtEdit: !!document.querySelector('#mt-edit'),
    breakWords: !!document.querySelector('.break-words'),
    imgCount: document.querySelectorAll('img').length,
    canvasAreaClass: !!document.querySelector('.canvasArea'),
  }),
  /** 注册 tag=x 图元，消除"未注册"混杂变量 */
  register: () => {
    leftAsideStore.registerConfig('dp组', [{
      id: 'x', title: 'X', type: 'svg', thumbnail: '',
      props: { txt: { title: '文本', type: 'input', val: 'init' }, flag: { title: '开关', type: 'switch', val: false } },
      symbol: { symbol_id: 'x1', symbol_str: '<svg viewBox="0 0 64 64"><rect width="64" height="64"/></svg>', width: '64', height: '64' },
    }] as never)
    return true
  },
  // 图元 DOM 句柄（用于 click）
  pel: () => document.querySelectorAll('img')[0] as HTMLElement | null,
}
</script>

<template>
  <MtPreview ref="pv" :show-popover="false" style="height:100vh" />
</template>
