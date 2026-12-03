import { SceneStoreAdapter, SceneSaveResult } from '../store-adapter';
import { SceneAssetLibrary } from '../asset-library';
type MtSceneEditorProps = {
    sceneId: string;
    /** 宿主的场景存储实现（rs-iot `/api/v1/scenes` 等） */
    storeAdapter: SceneStoreAdapter;
    /** 宿主的行业资产库（缺省 = 空物料库） */
    assetLibrary?: SceneAssetLibrary;
    /** 自动保存间隔毫秒；0 = 关闭（默认 0——宿主决定节奏） */
    autoSaveMs?: number;
    /** [B3] 宿主设备树提供者（绑定面板「选点位」用；后端能力注入，内核不做 IO） */
    deviceTree?: () => Promise<import('../device-tree-types').RichDeviceNode[]>;
    /** GIS 底图瓦片服务密钥（宿主自己的 key；内核不内置凭据，缺省 = 不加载底图瓦片） */
    tileMapToken?: string;
    /** 场景封面缩略图存储（宿主后端能力；缺省 = 面板保存封面时显式提示失败） */
    thumbnailStore?: (sceneId: string, blob: unknown) => Promise<string>;
};
/** 手动保存（供宿主顶栏「保存」按钮经 ref 调用） */
declare function save(): Promise<SceneSaveResult>;
declare const _default: import('vue').DefineComponent<MtSceneEditorProps, {
    save: typeof save;
    /** 当前文档（宿主只读） */
    getDoc: () => {
        $schema: typeof import('../scene-doc').SCENE3D_SCHEMA_VERSION;
        meta: {
            name: string;
            description?: string;
            group: string;
            unit_m: number;
            home: {
                pos: [number, number, number];
                target: [number, number, number];
            };
        };
        nodes: {
            id: string;
            kind: string;
            devId?: string;
            pos: [number, number, number];
            rotY?: number;
            scale?: number;
            label?: string;
            points?: {
                value?: string;
                status?: string;
            };
        }[];
        links: {
            from: string;
            to: string;
            kind: string;
            flow?: string;
        }[];
        objects?: readonly unknown[];
        scene?: Record<string, unknown>;
        bindings?: readonly {
            id: string;
            targetBid: string;
            field: string;
            devId?: string;
            kind: string;
            config: Record<string, unknown>;
        }[];
        events?: readonly {
            id: string;
            on: {
                type: "click";
                targetBid?: string;
            };
            do: {
                type: "navigate";
                slug: string;
                dev?: string;
            } | {
                type: "focus";
                targetBid: string;
            } | {
                type: "setCamera";
                view: {
                    position: [number, number, number];
                    target: [number, number, number];
                };
            } | {
                type: "command";
                targetBid: string;
                cmd: string;
                params?: Record<string, unknown>;
            };
        }[];
    };
    /** 脏标记（宿主顶栏「未保存」徽标） */
    isDirty: () => boolean;
    /** 乐观锁冲突中（自动保存已停；宿主应提示刷新/重载，重新挂载即恢复） */
    hasConflict: () => boolean;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    onSelectionChange: (...args: any[]) => void;
    conflict: (...args: any[]) => void;
    docChange: (...args: any[]) => void;
    saved: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<MtSceneEditorProps> & Readonly<{
    onOnSelectionChange?: (...args: any[]) => any;
    onConflict?: (...args: any[]) => any;
    onDocChange?: (...args: any[]) => any;
    onSaved?: (...args: any[]) => any;
}>, {
    assetLibrary: SceneAssetLibrary;
    autoSaveMs: number;
    tileMapToken: string;
    thumbnailStore: (sceneId: string, blob: unknown) => Promise<string>;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
export default _default;
