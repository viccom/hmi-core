import { SceneAssetEntry } from './asset-library';
/**
 * 3D 资产工厂（审查 B 类 · P1 批次 1，2026-12-03）：`AssetLibrary` spec → three Mesh 数组。
 *
 * 一个图元 = 一组基础几何子件，**每个子件独立 Mesh（不包 Group）**：vendor 按对象序列化，
 * Group 会吞掉子件的 bid/几何，绑定点位也无从谈起。子件名 `<图元名> <序号>/<子件名>`，
 * 序号按工厂实例递增（同拖两台不同名——设备反查按名称前缀分组）。
 *
 * 来源：hmi-studio `Scene3DEditView.buildIndustrialPart`（MIT）；B2 迁入时被放进 vendor
 * `Viewport.vue` 的 `onMounted` 回调内部，而拖放处理 `onDrop` 在 setup 作用域——词法上取不到，
 * 拖入工业图元直接 `ReferenceError`（v0.10.6 实测，回归见消费仓 e2e `scene3d-part-drop`）。
 * 现抽到本模块（非 vendor，可单测），Viewport 经 import 取用。
 */
/** three 构造面的结构化最小面——内核 TS 不 import three 类型（同 `MtSceneViewer` 的 MinimalSceneManager 约定） */
export interface PartFactoryThree {
    BoxGeometry: new (width?: number, height?: number, depth?: number) => object;
    SphereGeometry: new (radius?: number, widthSegments?: number, heightSegments?: number) => object;
    CylinderGeometry: new (radiusTop?: number, radiusBottom?: number, height?: number, radialSegments?: number) => object;
    ConeGeometry: new (radius?: number, height?: number, radialSegments?: number) => object;
    PlaneGeometry: new (width?: number, height?: number) => object;
    MeshStandardMaterial: new (parameters?: Record<string, unknown>) => unknown;
    Mesh: new (geometry?: object, material?: unknown) => PartMesh;
}
/** 工厂产出的子件（three Mesh 的内核视角） */
export interface PartMesh {
    name: string;
    userData: Record<string, unknown>;
    position: {
        set(x: number, y: number, z: number): unknown;
    };
    rotation: {
        set(x: number, y: number, z: number): unknown;
    };
    scale: {
        set(x: number, y: number, z: number): unknown;
    };
}
export interface PartFactory {
    /** 资产 spec → 子件数组（顺序同 `entry.specs`）；各子件按 `origin` 平移 */
    build(entry: SceneAssetEntry, origin: {
        x: number;
        y: number;
        z: number;
    }): PartMesh[];
}
/** 创建一个工厂实例（序号按实例递增——一个编辑器实例一个工厂，命名不跨实例串号） */
export declare function createPartFactory(T: PartFactoryThree): PartFactory;
