/**
 * 设备树注入类型（里程碑 B2）。
 *
 * 绑定面板的「选点位」需要宿主的设备树——那是**后端能力**（rs-iot 在线设备），
 * 内核只定义形状。hmi-studio 的 `fetchDeviceTreeRich`（lib/device-tree，MIT）是
 * v2 侧的实现；形状在此固化（保持复制来的 BindingPanel 零逻辑改动）。
 */
export interface RichDeviceNode {
    /** 设备 id（= devid） */
    id: string;
    /** 展示名 */
    label: string;
    desc: string;
    children: RichTagNode[];
    [k: string]: unknown;
}
export interface RichTagNode {
    /** 点位 id = 完整 field（`<devid>.<tag>`，bind 寻址唯一格式） */
    id: string;
    label: string;
    desc: string;
    /** 单位（缺省空串） */
    unit: string;
    [k: string]: unknown;
}
/** 宿主注入：返回完整设备树（在线设备；空数组 = 暂无设备，面板显示空态） */
export type DeviceTreeProvider = () => Promise<RichDeviceNode[]>;
