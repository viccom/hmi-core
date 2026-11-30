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
/** 比较操作符（0.6.x 的 9 种 + hmi-core 扩展的集合操作 in/notIn，value 为数组；0.3.1 仅为 string） */
export type CompareOperator = '>' | '<' | '=' | '!=' | '>=' | '<=' | 'range' | 'includes' | 'excludes' | 'in' | 'notIn';
/** 图元端口：0.6.x 新增。形状对齐 maotu 0.6.5 store/types.d.ts:126-139（审查 B3） */
export interface IDoneJsonPort {
    type: string;
    position: 'leftTop' | 'leftBottom' | 'rightTop';
    offset: {
        x: {
            value: number;
            unit: 'px' | '%';
        };
        y: {
            value: number;
            unit: 'px' | '%';
        };
    };
}
/** 绑定条目：0.6.x 新增，是 hmi-studio 数据推送的基础 */
/** 映射行形状对齐 maotu 0.6.5（审查 M13）：source 命中 → 值替换为 target；未命中跳过整条 bind */
export interface IDoneJsonBindMappingCfg {
    id: string;
    exp?: string;
    source: {
        type: string;
        val: unknown;
    };
    target: unknown;
}
export interface IDoneJsonBindTrigger {
    id: string;
    rule: {
        trigger_id?: string;
        trigger_attr?: string;
        operator?: CompareOperator;
        value?: unknown;
    };
    action: 'changeAttr' | 'customCode';
    change_attr: Array<{
        id: string;
        target_id: string;
        target_attr: string;
        target_value: unknown;
    }>;
    custom_code: string;
}
export interface IDoneJsonBindList {
    id: string;
    pel_id: string;
    bind_id: string;
    bind_name: string;
    bind_attr: string;
    bind_mapping: IDoneJsonBindMappingCfg[];
    triggers: IDoneJsonBindTrigger[];
    /**
     * 状态表语义（hmi-core 扩展，meta2d 采纳）：true 时 triggers 按序互斥、
     * 首个命中即停（适合告警/开关状态切换）。缺省 false = 各 trigger 独立求值（maotu 行为）。
     */
    exclusive?: boolean;
}
/** 事件流形参（0.6.x 新增，L5b 已验证其运行时语义） */
export interface IEventFlowFormalParameter {
    id: string;
    node_title: string;
    node_cfg: Array<{
        id: string;
        alias: string;
        val: unknown;
    }>;
}
export type { IDoneJsonEventList, IDoneJson, ILeftAsideConfigItemPublic, } from '../components/mt-edit/store/types';
/** 画面文档扩展：0.6.x 新增 eventList / eventFlow */
export interface IExportDocShape {
    eventList?: unknown[];
    eventFlow?: unknown[];
    previewSign?: string;
}
