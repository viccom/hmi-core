import { BindingEffect } from './runtime';
import { SceneViewPoint } from './scene-doc';
/**
 * 3D 运行器绑定效果落地（审查 A10，2026-12-02：从 MtSceneViewer 抽出为可单测纯模块）。
 * 约定：管理器缺失或无法落地时诚实返回 `false`，不假报 `true`。
 */
export interface ViewerMaterialLike {
    color?: {
        setHex(h: number): void;
    };
    emissive?: {
        setHex(h: number): void;
    };
    emissiveIntensity?: number;
}
export interface ViewerObjectLike {
    visible?: boolean;
    position?: {
        x: number;
        y: number;
        z: number;
    };
    material?: ViewerMaterialLike | ViewerMaterialLike[];
    children?: ViewerObjectLike[];
}
export interface ViewerSceneManagerLike {
    findObjectByBid(bid: string): unknown;
    labelManager?: {
        createLabel(opts: {
            id: string;
            position: SceneViewPoint;
            content: string;
            offset?: {
                x: number;
                y: number;
            };
            style?: Record<string, string>;
        }): string;
        updateLabel(id: string, cfg: {
            content: string;
        }): void;
        removeLabel?(id: string): void;
    };
    animationManager?: {
        setAnimationSpeed(obj: ViewerObjectLike, speed: number): boolean;
    };
}
/** 把一条 BindingEffect 落到场景对象；成功落地返回 true，否则 false */
export declare function applyBindingEffect(sm: ViewerSceneManagerLike | null | undefined, bid: string, effect: BindingEffect, createdLabels?: Set<string>): boolean;
