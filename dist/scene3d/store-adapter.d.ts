import { SceneDoc } from './scene-doc';
export interface SceneLoadResult {
    doc: SceneDoc;
    /** 服务端当前版本（save 的 expectedVersion 基准） */
    version: number;
}
export type SceneSaveResult = {
    ok: true;
    version: number;
} | {
    ok: false;
    reason: 'conflict';
    currentVersion: number;
} | {
    ok: false;
    reason: 'invalid';
    message: string;
};
export interface SceneVersionMeta {
    seq: number;
    time: string;
    author?: string;
    comment?: string;
}
export interface SceneStoreAdapter {
    /** 加载场景文档（含服务端版本）。不存在时抛宿主语义的异常或返回 null——实现自定，TSDoc 写明 */
    load(id: string): Promise<SceneLoadResult | null>;
    /**
     * 保存场景（乐观锁）。`expectedVersion` 缺省 = 不做版本检查（新建场景）。
     * 实现必须保证：conflict 时**不写入**。
     */
    save(id: string, doc: SceneDoc, expectedVersion?: number): Promise<SceneSaveResult>;
    /** 全部场景 id（列表页） */
    list(): Promise<string[]>;
    /** 版本元数据列表（无版本能力的实现返回空数组） */
    versions(id: string): Promise<SceneVersionMeta[]>;
    /** 回滚到指定版本（走宿主的版本机制）；返回回滚后的当前版本 */
    rollback(id: string, toVersion: number, expectedVersion?: number): Promise<SceneSaveResult>;
    /** 删除场景（列表页；实现自行处理级联语义） */
    remove(id: string): Promise<void>;
}
