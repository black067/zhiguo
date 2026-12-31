// 单文件反例（供命令行/测试断言“反例必须非零退出”）：旧石器时代语境写“自由主义”。
// 用法：node v8/tools/lint-content.mjs v8/content-fixtures/negative/single-anachron-b0-liberalism.mjs  → exit 1
import { NEGATIVE_FIXTURES } from './objects.js';
const f = NEGATIVE_FIXTURES.find((x) => x.id === 'neg-anachron-b0-liberalism');
export const type = f.type;
export const data = f.data;
export const expect_rules = f.expect_rules;
export default f.data;
