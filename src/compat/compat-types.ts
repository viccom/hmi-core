/**
 * hmi-core 兼容类型扩展（0.6.x 契约）
 *
 * 来源说明：
 * - 基础类型来自 maotu-webtopo 0.3.1（LGPL-3.0），见 src/components/mt-edit/store/types.ts
 * - 扩展字段依据逆向结论补齐（maotu-reverse/maps/field-gap-0.3.1-vs-0.6.6.json），
 *   仅为字段形状，不含任何 0.6.x 反编译代码。
 *
 * 本文件是公共导出的一部分，所有新增字段均为可选，保证 0.3.1 文档可无损加载。
 */
import type {
  IDoneJson as BaseIDoneJson,
  IDoneJsonEventList as BaseIDoneJsonEventList,
  ILeftAsideConfigItemPublic as BaseILeftAsideConfigItemPublic,
} from '../components/mt-edit/store/types'

/** 比较操作符（0.6.x 的 9 种，0.3.1 仅为 string） */
export type CompareOperator = '>' | '<' | '=' | '!=' | '>=' | '<=' | 'range' | 'includes' | 'excludes'

/** 图元端口：0.6.x 新增，事件流与连线使用 */
export interface IDoneJsonPort {
  id: string
  [key: string]: unknown
}

/** 绑定条目：0.6.x 新增，是 hmi-studio 数据推送的基础 */
export interface IDoneJsonBindMappingCfg {
  [key: string]: unknown
}
export interface IDoneJsonBindTrigger {
  id: string
  rule: {
    trigger_id?: string
    trigger_attr?: string
    operator?: CompareOperator
    value?: unknown
  }
  action?: 'changeAttr' | 'customCode'
  change_attr?: Array<{
    id: string
    target_id: string
    target_attr: string
    target_value: unknown
  }>
  custom_code?: string
}
export interface IDoneJsonBindList {
  id: string
  pel_id: string
  bind_id: string
  bind_name: string
  bind_attr: string
  bind_mapping: IDoneJsonBindMappingCfg[]
  triggers: IDoneJsonBindTrigger[]
}

/** 事件流形参（0.6.x 新增，L5b 已验证其运行时语义） */
export interface IEventFlowFormalParameter {
  id: string
  node_title: string
  node_cfg: Array<{ id: string; alias: string; val: unknown }>
}

/** 事件条目扩展：0.6.x 新增 eventFlow 挂载点与形参 */
export interface IDoneJsonEventList extends BaseIDoneJsonEventList {
  event_flow_ids?: string[]
  event_flow_formal_parameter?: IEventFlowFormalParameter[]
  // 0.6.x 把 trigger_rule 的 operator 收紧为 CompareOperator；此处保持 string 以兼容旧文档
}

/** 画布项扩展：0.6.x 新增绑定/端口等字段 */
export interface IDoneJson extends BaseIDoneJson {
  ports?: IDoneJsonPort[]
  separate?: boolean
  is_ghost?: boolean
  binds?: IDoneJsonBindList[]
  x_mirror?: boolean
  y_mirror?: boolean
  alt_move?: boolean
  _original_binfo?: BaseIDoneJson['binfo']
  events: IDoneJsonEventList[]
}

/** 图元注册项扩展：0.6.x 新增组合/模型能力 */
export interface ILeftAsideConfigItemPublic extends BaseILeftAsideConfigItemPublic {
  events?: IDoneJsonEventList[]
  ports?: IDoneJsonPort[]
  width?: number
  height?: number
  model_json?: unknown
  combin_json?: unknown
  alt_move?: boolean
}

/** 画面文档扩展：0.6.x 新增 eventList / eventFlow */
export interface IExportDocShape {
  eventList?: unknown[]
  eventFlow?: unknown[]
  previewSign?: string
}
