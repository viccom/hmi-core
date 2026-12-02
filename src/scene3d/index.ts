/** 3D 场景契约子入口（里程碑 B1）：`@iotgit/hmi-core/scene3d`。纯逻辑，零 IO，无 three */
export {
  SCENE3D_SCHEMA_VERSION,
  isSceneDoc,
  blankSceneDoc,
  sceneBindFields,
  sceneDevs,
  isEditorScene,
  migrateSceneDoc,
  isSyntheticSceneField,
} from './scene-doc'
export type {
  Vec3,
  SceneNode,
  SceneLink,
  SceneBinding,
  SceneEventAction,
  SceneEventRule,
  SceneDoc,
} from './scene-doc'

export type {
  SceneStoreAdapter,
  SceneLoadResult,
  SceneSaveResult,
  SceneVersionMeta,
} from './store-adapter'

export type { ScenePartSpec, SceneAssetEntry, SceneAssetLibrary } from './asset-library'
export { emptyAssetLibrary } from './asset-library'

export {
  defaultFieldPolicy,
  defaultNavParser,
  devIdOfField,
  boundFieldsOf,
  boundDevsOf,
  bindingsForField,
  evalBinding,
  evalPointToBindings,
  prioToHighlightHex,
  resolveEventAction,
  evalEventAction,
} from './runtime'
export type {
  SceneFieldPolicy,
  NavParser,
  BindingEffect,
} from './runtime'
