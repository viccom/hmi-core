import { IGlobalStoreCanvasCfg, IGlobalStoreGridCfg } from '../../../store/types';
import { UploadUserFile, UploadFile } from 'element-plus';
type RightAsideProps = {
    canvasCfg: IGlobalStoreCanvasCfg;
    gridCfg: IGlobalStoreGridCfg;
};
declare const _default: import('vue').DefineComponent<RightAsideProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:canvasCfg": (...args: any[]) => void;
    "update:gridCfg": (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<RightAsideProps> & Readonly<{
    "onUpdate:canvasCfg"?: (...args: any[]) => any;
    "onUpdate:gridCfg"?: (...args: any[]) => any;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    canvasBgImgUploadRef: {
        $: import('vue').ComponentInternalInstance;
        $data: {};
        $props: {
            readonly beforeUpload?: import('element-plus').UploadHooks["beforeUpload"];
            readonly beforeRemove?: import('element-plus').UploadHooks["beforeRemove"];
            readonly onRemove?: import('element-plus').UploadHooks["onRemove"];
            readonly onChange?: import('element-plus').UploadHooks["onChange"];
            readonly onPreview?: import('element-plus').UploadHooks["onPreview"];
            readonly onSuccess?: import('element-plus').UploadHooks["onSuccess"];
            readonly onProgress?: import('element-plus').UploadHooks["onProgress"];
            readonly onError?: import('element-plus').UploadHooks["onError"];
            readonly onExceed?: import('element-plus').UploadHooks["onExceed"];
            readonly crossorigin?: import('element-plus').Crossorigin;
            readonly action?: string;
            readonly headers?: Headers | Record<string, any>;
            readonly method?: string;
            readonly data?: import('element-plus/es/utils/typescript.mjs').Awaitable<import('element-plus').UploadData> | ((rawFile: import('element-plus').UploadRawFile) => import('element-plus/es/utils/typescript.mjs').Awaitable<import('element-plus').UploadData>);
            readonly multiple?: boolean;
            readonly name?: string;
            readonly drag?: boolean;
            readonly withCredentials?: boolean;
            readonly showFileList?: boolean;
            readonly accept?: string;
            readonly fileList?: UploadUserFile[];
            readonly autoUpload?: boolean;
            readonly listType?: import('element-plus').ListType;
            readonly httpRequest?: import('element-plus').UploadRequestHandler;
            readonly disabled?: boolean;
            readonly limit?: number;
            readonly directory?: boolean;
        } & import('vue').VNodeProps & import('vue').AllowedComponentProps & import('vue').ComponentCustomProps;
        $attrs: import('vue').Attrs;
        $refs: {
            [x: string]: unknown;
        };
        $slots: Readonly<{
            [name: string]: import('vue').Slot<any>;
        }>;
        $root: import('vue').ComponentPublicInstance | null;
        $parent: import('vue').ComponentPublicInstance | null;
        $host: Element | null;
        $emit: (event: string, ...args: any[]) => void;
        $el: any;
        $options: import('vue').ComponentOptionsBase<Readonly<import('element-plus').UploadProps> & Readonly<{}>, {
            abort: (file?: UploadFile) => void;
            submit: () => void;
            clearFiles: (states?: import('element-plus').UploadStatus[]) => void;
            handleStart: (rawFile: import('element-plus').UploadRawFile) => void;
            handleRemove: (file: UploadFile | import('element-plus').UploadRawFile) => void;
        }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, {
            onChange: (uploadFile: UploadFile, uploadFiles: import('element-plus').UploadFiles) => void;
            disabled: boolean;
            name: string;
            onError: (error: Error, uploadFile: UploadFile, uploadFiles: import('element-plus').UploadFiles) => void;
            onProgress: (evt: import('element-plus').UploadProgressEvent, uploadFile: UploadFile, uploadFiles: import('element-plus').UploadFiles) => void;
            data: import('element-plus/es/utils/typescript.mjs').Awaitable<import('element-plus/es/utils/typescript.mjs').Mutable<Record<string, any>>> | ((rawFile: import('element-plus').UploadRawFile) => import('element-plus/es/utils/typescript.mjs').Awaitable<import('element-plus').UploadData>);
            beforeUpload: (rawFile: import('element-plus').UploadRawFile) => import('element-plus/es/utils/typescript.mjs').Awaitable<void | undefined | null | boolean | File | Blob>;
            onRemove: (uploadFile: UploadFile, uploadFiles: import('element-plus').UploadFiles) => void;
            onPreview: (uploadFile: UploadFile) => void;
            onSuccess: (response: any, uploadFile: UploadFile, uploadFiles: import('element-plus').UploadFiles) => void;
            onExceed: (files: File[], uploadFiles: UploadUserFile[]) => void;
            action: string;
            method: string;
            showFileList: boolean;
            accept: string;
            fileList: UploadUserFile[];
            autoUpload: boolean;
            listType: import('element-plus').ListType;
            httpRequest: import('element-plus').UploadRequestHandler;
        }, {}, string, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, import('vue').ComponentProvideOptions> & {
            beforeCreate?: (() => void) | (() => void)[];
            created?: (() => void) | (() => void)[];
            beforeMount?: (() => void) | (() => void)[];
            mounted?: (() => void) | (() => void)[];
            beforeUpdate?: (() => void) | (() => void)[];
            updated?: (() => void) | (() => void)[];
            activated?: (() => void) | (() => void)[];
            deactivated?: (() => void) | (() => void)[];
            beforeDestroy?: (() => void) | (() => void)[];
            beforeUnmount?: (() => void) | (() => void)[];
            destroyed?: (() => void) | (() => void)[];
            unmounted?: (() => void) | (() => void)[];
            renderTracked?: ((e: import('vue').DebuggerEvent) => void) | ((e: import('vue').DebuggerEvent) => void)[];
            renderTriggered?: ((e: import('vue').DebuggerEvent) => void) | ((e: import('vue').DebuggerEvent) => void)[];
            errorCaptured?: ((err: unknown, instance: import('vue').ComponentPublicInstance | null, info: string) => boolean | void) | ((err: unknown, instance: import('vue').ComponentPublicInstance | null, info: string) => boolean | void)[];
        };
        $forceUpdate: () => void;
        $nextTick: typeof import('vue').nextTick;
        $watch<T extends string | ((...args: any) => any)>(source: T, cb: T extends (...args: any) => infer R ? (...args: [R, R, import('@vue/reactivity').OnCleanup]) => any : (...args: [any, any, import('@vue/reactivity').OnCleanup]) => any, options?: import('vue').WatchOptions): import('vue').WatchStopHandle;
    } & Readonly<{
        onChange: (uploadFile: UploadFile, uploadFiles: import('element-plus').UploadFiles) => void;
        disabled: boolean;
        name: string;
        onError: (error: Error, uploadFile: UploadFile, uploadFiles: import('element-plus').UploadFiles) => void;
        onProgress: (evt: import('element-plus').UploadProgressEvent, uploadFile: UploadFile, uploadFiles: import('element-plus').UploadFiles) => void;
        data: import('element-plus/es/utils/typescript.mjs').Awaitable<import('element-plus/es/utils/typescript.mjs').Mutable<Record<string, any>>> | ((rawFile: import('element-plus').UploadRawFile) => import('element-plus/es/utils/typescript.mjs').Awaitable<import('element-plus').UploadData>);
        beforeUpload: (rawFile: import('element-plus').UploadRawFile) => import('element-plus/es/utils/typescript.mjs').Awaitable<void | undefined | null | boolean | File | Blob>;
        onRemove: (uploadFile: UploadFile, uploadFiles: import('element-plus').UploadFiles) => void;
        onPreview: (uploadFile: UploadFile) => void;
        onSuccess: (response: any, uploadFile: UploadFile, uploadFiles: import('element-plus').UploadFiles) => void;
        onExceed: (files: File[], uploadFiles: UploadUserFile[]) => void;
        action: string;
        method: string;
        showFileList: boolean;
        accept: string;
        fileList: UploadUserFile[];
        autoUpload: boolean;
        listType: import('element-plus').ListType;
        httpRequest: import('element-plus').UploadRequestHandler;
    }> & Omit<Readonly<import('element-plus').UploadProps> & Readonly<{}>, "abort" | "submit" | "name" | "data" | "onChange" | "onError" | "onProgress" | "disabled" | "beforeUpload" | "onRemove" | "onPreview" | "onSuccess" | "onExceed" | "action" | "method" | "showFileList" | "accept" | "fileList" | "autoUpload" | "listType" | "httpRequest" | "clearFiles" | "handleStart" | "handleRemove"> & {
        abort: (file?: UploadFile) => void;
        submit: () => void;
        clearFiles: (states?: import('element-plus').UploadStatus[]) => void;
        handleStart: (rawFile: import('element-plus').UploadRawFile) => void;
        handleRemove: (file: UploadFile | import('element-plus').UploadRawFile) => void;
    } & {} & import('vue').ComponentCustomProperties & {} & {
        $slots: {
            file?: (props: {
                file: UploadFile;
                index: number;
            }) => any;
        } & {
            trigger?: (props: {}) => any;
        } & {
            default?: (props: {}) => any;
        } & {
            trigger?: (props: {}) => any;
        } & {
            default?: (props: {}) => any;
        } & {
            default?: (props: {}) => any;
        } & {
            tip?: (props: {}) => any;
        } & {
            file?: (props: {
                file: UploadFile;
                index: number;
            }) => any;
        };
    };
}, any>;
export default _default;
