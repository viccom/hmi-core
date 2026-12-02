import { InjectionKey } from 'vue';
import { SceneStoreAdapter } from './store-adapter';
import { SceneAssetLibrary, emptyAssetLibrary } from './asset-library';
export interface SceneRuntime {
    /** 场景 id（替代 PATCH-02 的 route.params 读取；props 传入） */
    sceneId: string;
    /** 存储适配器（替代 PATCH-01 的 window.__hmi3d.createDbManager） */
    storeAdapter: SceneStoreAdapter;
    /** 资产库（替代 PATCH-05 的 buildIndustrialPart + PATCH-06 的物料清单） */
    assetLibrary: SceneAssetLibrary;
    /** 自动保存间隔毫秒（PATCH-03；0 = 关闭——与 rs-iot 乐观锁的实测冲突见 PATCHES.md） */
    autoSaveMs?: number;
    /** 保存初始视角的唯一写路径（替代 sceneService 的 window.__hmi3d.saveInitialView 委派） */
    saveInitialView?: (view: {
        position?: [number, number, number];
        target?: [number, number, number];
    }) => Promise<unknown>;
}
export declare const SCENE_RUNTIME_KEY: InjectionKey<SceneRuntime>;
/** vendor 组件侧读取；脱离提供方单独渲染时抛错（缺 storeAdapter 无法加载场景，属配置错误） */
export declare function useSceneRuntime(): SceneRuntime;
/** MtSceneEditor/MtSceneViewer 侧提供 */
export declare function provideSceneRuntime(runtime: SceneRuntime): void;
/** 空库兜底（物料库可缺省；storeAdapter 不可缺省） */
export declare const defaultAssetLibrary: typeof emptyAssetLibrary;
