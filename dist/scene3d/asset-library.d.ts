/**
 * 3D 资产库接口（里程碑 B1）
 *
 * 行业部件（一台水表 = 多个基础几何子件，各自独立 bid 可单独绑点位）是**宿主资产**：
 * 内核只认「参数化基础几何 spec」的通用形态，行业枚举与配色是宿主资产包的事
 * （五问 Q2/Q3）。来源：hmi-studio `adapter/industrial-parts.ts`（MIT）——
 * 其 `PartSpec/PartRecord` 形状在此固化为契约；`buildIndustrialPart` 类工厂
 * （three 对象数组）属渲染端，由 B2 的 `SceneRuntimeContext.assetLibrary` 桥接。
 *
 * 替代 hmi-studio 的 `window.__hmi3d.buildIndustrialPart`（PATCH-05）——
 * 内核组件不再从 window 拉工厂。
 */
/** 一个子件的参数化几何 + 材质（与 three 内建几何类一一对应；内核不枚举类型串） */
export interface ScenePartSpec {
    /** 子件名（拼成 `<位号>/<子件名>` 便于场景树归属） */
    name: string;
    geometry: {
        type: string;
        parameters: Record<string, number | boolean>;
    };
    position: [number, number, number];
    rotation?: [number, number, number];
    scale?: [number, number, number];
    material: {
        color: number;
        roughness?: number;
        metalness?: number;
        emissive?: number;
        emissiveIntensity?: number;
        opacity?: number;
        transparent?: boolean;
    };
}
/** 一条资产（一个可拖入图元 = 一组子件） */
export interface SceneAssetEntry {
    /** 资产 id（拖放 type 形如 `Asset:<id>`，由宿主定义命名空间） */
    id: string;
    name: string;
    /** 物料库分类（宿主自定义；内核不枚举） */
    category: string;
    specs: ScenePartSpec[];
}
export interface SceneAssetLibrary {
    /** 全部资产（物料库渲染用；宿主负责排序/分组展示） */
    list(): SceneAssetEntry[];
    /** 按 id 取单条；未知 id 返回 undefined（拖放侧降级提示） */
    byId(id: string): SceneAssetEntry | undefined;
}
/** 默认空库：无注入时编辑器物料库为空（不报错），内置基础几何拖放不受影响 */
export declare function emptyAssetLibrary(): SceneAssetLibrary;
