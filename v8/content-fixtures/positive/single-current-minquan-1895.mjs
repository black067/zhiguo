// 单文件正例（供命令行/测试断言“正例退出 0”）：1895 年条件与载体齐备的民权—议会思潮（晚清正例）。
// 用法：node v8/tools/lint-content.mjs v8/content-fixtures/positive/single-current-minquan-1895.mjs  → exit 0
import { POSITIVE_DATA } from './objects.js';
export const type = 'current_idea';
export const data = POSITIVE_DATA['current.east-asia.minquan-1895'];
export default data;
