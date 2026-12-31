// v8.1 W0 content schema 入口。
export { SCHEMA_VERSION, validateValue, isPlainObject, issue } from './kernel.js';
export * from './common.js';
export { OBJECT_SCHEMAS, SCHEMA_ALIASES, CONTEXTUAL_TYPES } from './objects.js';
export { HOOK_IDS, HOOK_ID_SET, FORBIDDEN_HOOK_IDS, HOOK_MIN_PARAMS, HOOK_FORBIDDEN_PARAM_KEYS } from './hooks.js';
