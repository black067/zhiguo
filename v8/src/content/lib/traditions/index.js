// W2 共享库种子 + W5 扩充 + W9 扩充 · 长期思想资源（traditions）索引入口。
// 说明：这是「种子/分批扩充」，不是 700–1000 全量；W2 36 + W5 24 = 60，W9 再扩 40（20 世纪 17 + 未覆盖地区/时代 23）= 100 条；W10+ 继续。
// 形状：每个条目严格按 content/schema/objects.js 的 tradition；concepts 仅列已注册 term_id；
// linked_currents 在 W2 统一为 []（避免独立校验悬空；可援引关系见 notes / reinterpretation_evidence）。
import { TRADITIONS_EAST_ASIA } from './east-asia.js';
import { TRADITIONS_ASIA_AFRICA_OCEANIA } from './asia-africa-oceania.js';
import { TRADITIONS_EUROPE_AMERICAS } from './europe-americas.js';
import { TRADITIONS_W5_EAST_INNER_ASIA } from './w5-east-inner-asia.js';
import { TRADITIONS_W5_SOUTH_SEASIA } from './w5-south-seasia.js';
import { TRADITIONS_W5_WEST_AFRICA_OCEANIA } from './w5-west-africa-oceania.js';
import { TRADITIONS_W9_20C } from './w9-20c.js';
import { TRADITIONS_W9_REGIONS } from './w9-regions.js';

export { TRADITIONS_EAST_ASIA } from './east-asia.js';
export { TRADITIONS_ASIA_AFRICA_OCEANIA } from './asia-africa-oceania.js';
export { TRADITIONS_EUROPE_AMERICAS } from './europe-americas.js';
export { TRADITIONS_W5_EAST_INNER_ASIA } from './w5-east-inner-asia.js';
export { TRADITIONS_W5_SOUTH_SEASIA } from './w5-south-seasia.js';
export { TRADITIONS_W5_WEST_AFRICA_OCEANIA } from './w5-west-africa-oceania.js';
export { TRADITIONS_W9_20C } from './w9-20c.js';
export { TRADITIONS_W9_REGIONS } from './w9-regions.js';

/** 长期思想资源种子数组（tradition[]；非固定家族、非配额）。 */
export const TRADITIONS = Object.freeze([
  ...TRADITIONS_EAST_ASIA,
  ...TRADITIONS_ASIA_AFRICA_OCEANIA,
  ...TRADITIONS_EUROPE_AMERICAS,
  ...TRADITIONS_W5_EAST_INNER_ASIA,
  ...TRADITIONS_W5_SOUTH_SEASIA,
  ...TRADITIONS_W5_WEST_AFRICA_OCEANIA,
  ...TRADITIONS_W9_20C,
  ...TRADITIONS_W9_REGIONS,
]);

/** 供 data-dev loader/registry 使用的别名（= TRADITIONS）。 */
export const LIB_TRADITIONS = TRADITIONS;

/** id → tradition，便于引用解析（tradition_refs / linked_traditions）。 */
export const TRADITION_BY_ID = Object.freeze(
  Object.fromEntries(TRADITIONS.map((t) => [t.id, t])),
);

/** 按 id 取 tradition；不存在返回 null（不抛异常，由调用方/校验报告悬空引用）。 */
export function getTradition(id) {
  return TRADITION_BY_ID[id] || null;
}

/** 列出所有 tradition id（稳定顺序 = 文件顺序）。 */
export function listTraditionIds() {
  return TRADITIONS.map((t) => t.id);
}

export default TRADITIONS;
