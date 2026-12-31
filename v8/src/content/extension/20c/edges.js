// W8：20c 继任/换席边（独立于 canonical 480 边；不改 canonical SUCCESSOR_EDGES / SEATS）。
// 每条边是【条件性史例】——不是唯一正史/强制剧本；engine 读 EXT20_SUCCESSOR_EDGES（manifest/loader 均 re-export）。
// 字段：edgeId（唯一）、id（=edgeId 别名）、from/fromSeatId、to/toSeatId、year（继任年份建议）、certainty（conditional/contested/long-run…）、
//       conditions（字符串数组：条件/前兆，描述性；engine 可作提示）、evidenceStatus（interpretive/contested/…）、note。
import { EXT20_ALL_SEAT_IDS, EXT20_YEAR_BY_PERIOD } from './manifest.js';

/** 20c 继任/换席边（W8 v1：5 条核心边；全部条件性、非唯一正史） */
const RAW_EXT20_EDGES = [
  Object.freeze({
    edgeId: 'EXT-SUC-01', id: 'EXT-SUC-01',
    from: 'seat.20c.europe-mediterranean.german-empire-1914', fromSeatId: 'seat.20c.europe-mediterranean.german-empire-1914',
    to: 'seat.20c.europe-mediterranean.weimar-1919', toSeatId: 'seat.20c.europe-mediterranean.weimar-1919',
    year: 1919, entryYear: 1919, certainty: 'conditional',
    conditions: ['一战战败与军事崩溃', '1918 十一月革命/威廉二世退位', '国民议会与魏玛宪法选择'], evidenceStatus: 'interpretive',
    note: '德意志帝国 1914 → 魏玛 1919：条件性继任（战败—革命—制宪）；非“必然魏玛”，也不含纳粹 1933 已到。',
  }),
  Object.freeze({
    edgeId: 'EXT-SUC-02', id: 'EXT-SUC-02',
    from: 'seat.20c.east-asia-core.china-republic-1911', fromSeatId: 'seat.20c.east-asia-core.china-republic-1911',
    to: 'seat.20c.east-asia-core.prc-1949', toSeatId: 'seat.20c.east-asia-core.prc-1949',
    year: 1949, entryYear: 1949, certainty: 'conditional',
    conditions: ['共和实验受挫—军阀/内战/外患', '抗日战争与战后秩序重组', '1949 年政权更替（非 1911 直接法律继承）'], evidenceStatus: 'interpretive',
    note: '中国 1911 共和 → 1949 中华人民共和国：长期/条件性继任（跨 38 年），不是 1911 的直接继承；1911 席内不写 1949 已到。',
  }),
  Object.freeze({
    edgeId: 'EXT-SUC-03', id: 'EXT-SUC-03',
    from: 'seat.20c.east-asia-core.prc-1949', fromSeatId: 'seat.20c.east-asia-core.prc-1949',
    to: 'seat.20c.east-asia-core.china-reform-1978', toSeatId: 'seat.20c.east-asia-core.china-reform-1978',
    year: 1978, entryYear: 1978, certainty: 'conditional',
    conditions: ['文革后秩序调整与党内路线争论', '1978 十一届三中全会与改革开放转向'], evidenceStatus: 'interpretive',
    note: '中国 1949 → 1978 改革开放：同一政权内的路线/阶段继任（条件性）；1949 席内不写 1958/1966/1978 已发生。',
  }),
  Object.freeze({
    edgeId: 'EXT-SUC-04', id: 'EXT-SUC-04',
    from: 'seat.20c.south-asia.india-colonial-1919', fromSeatId: 'seat.20c.south-asia.india-colonial-1919',
    to: 'seat.20c.south-asia.india-1947', toSeatId: 'seat.20c.south-asia.india-1947',
    year: 1947, entryYear: 1947, certainty: 'conditional',
    conditions: ['反殖民运动与二战后的帝国重整', '1947 蒙巴顿方案/印巴分治与独立'], evidenceStatus: 'interpretive',
    note: '英属印度 1919 → 印度/分治 1947：条件性继任（殖民统治结束—分治—独立）；不写 1947 前“已独立”。',
  }),
  Object.freeze({
    edgeId: 'EXT-SUC-05', id: 'EXT-SUC-05',
    from: 'seat.20c.europe-mediterranean.russian-revolution-1917', fromSeatId: 'seat.20c.europe-mediterranean.russian-revolution-1917',
    to: 'seat.20c.europe-mediterranean.soviet-1985', toSeatId: 'seat.20c.europe-mediterranean.soviet-1985',
    year: 1985, entryYear: 1985, certainty: 'conditional',
    conditions: ['苏俄—苏联的国家建构与长期制度演化', '1985 戈尔巴乔夫改革起点（长期继任/条件性）'], evidenceStatus: 'interpretive',
    note: '俄国革命 1917 → 苏联 1985：长期/条件性继任（同一国家谱系的不同阶段，跨 68 年）；1917 席内不写苏联/斯大林/冷战已定；1985 席内不写 1989/1991 已发生。',
  }),
];
const EDGE_LABELS = {
  'EXT-SUC-01': '德意志帝国 1914 → 魏玛德国 1919（条件性继任）',
  'EXT-SUC-02': '中国 1911 共和 → 中国 1949（长期/条件性继任）',
  'EXT-SUC-03': '中国 1949 → 中国 1978 改革开放（同一政权内阶段继任）',
  'EXT-SUC-04': '英属印度 1919 → 印度/分治 1947（条件性继任）',
  'EXT-SUC-05': '俄国革命 1917 → 苏联 1985（长期/条件性继任）',
};
/** engine 归一化兼容字段：kind/edgeKind/label/status/evidence/disputes（条件性边；非唯一正史） */
export const EXT20_SUCCESSOR_EDGES = Object.freeze(RAW_EXT20_EDGES.map((e) => Object.freeze({
  kind: 'succession', edgeKind: 'succession', status: 'active', label: EDGE_LABELS[e.edgeId] || `${e.edgeId}`,
  evidence: [], disputes: [], ...e,
})));
export const EXT20_EDGE_IDS = Object.freeze(EXT20_SUCCESSOR_EDGES.map((e) => e.edgeId));

/**
 * 校验 20c 继任边（纯函数）。检查：edgeId 唯一；from/to/toSeatId 为 20c 20 席之一且 from≠to；year 为整数（1900–2000）；
 * certainty/evidenceStatus 为非空字符串；conditions 为字符串数组；note 为字符串。
 * @param {Array<object>} edges 缺省 EXT20_SUCCESSOR_EDGES
 * @param {{seatIds?: string[], yearRange?: [number, number]}} [opts]
 * @returns {{ok:boolean, count:number, edgeIds:string[], errors:{rule_id:string,path:string,message:string}[], warnings:any[]}}
 */
export function validateExtensionEdges(edges = EXT20_SUCCESSOR_EDGES, opts = {}) {
  const list = Array.isArray(edges) ? edges : [];
  const seatIds = new Set(opts.seatIds || EXT20_ALL_SEAT_IDS);
  const [minY, maxY] = opts.yearRange || [1900, 2000];
  const errors = []; const warnings = [];
  const seen = new Set(); const edgeIds = [];
  list.forEach((e, i) => {
    const p = `$.edges[${i}]`;
    if (!e || typeof e !== 'object') { errors.push({ rule_id: 'E-EXT20-EDGE-001', severity: 'error', path: p, message: 'edge 须为对象' }); return; }
    const eid = e.edgeId || e.id;
    if (typeof eid !== 'string' || !eid.trim()) errors.push({ rule_id: 'E-EXT20-EDGE-001', severity: 'error', path: `${p}.edgeId`, message: 'edge 缺 edgeId（唯一字符串）' });
    else if (seen.has(eid)) errors.push({ rule_id: 'E-EXT20-EDGE-002', severity: 'error', path: `${p}.edgeId`, message: `edgeId 重复：${eid}` });
    else { seen.add(eid); edgeIds.push(eid); }
    const from = e.from || e.fromSeatId; const to = e.to || e.toSeatId;
    if (!seatIds.has(from)) errors.push({ rule_id: 'E-EXT20-EDGE-003', severity: 'error', path: `${p}.from`, message: `edge.from 未解析（须为 20c 20 席之一）：${from}` });
    if (!seatIds.has(to)) errors.push({ rule_id: 'E-EXT20-EDGE-003', severity: 'error', path: `${p}.to`, message: `edge.to 未解析（须为 20c 20 席之一）：${to}` });
    if (e.toSeatId !== undefined && e.to !== undefined && e.toSeatId !== e.to) errors.push({ rule_id: 'E-EXT20-EDGE-004', severity: 'error', path: `${p}.toSeatId`, message: `to 与 toSeatId 不一致：${e.to} vs ${e.toSeatId}` });
    if (from && to && from === to) errors.push({ rule_id: 'E-EXT20-EDGE-005', severity: 'error', path: `${p}.to`, message: 'from 与 to 不得相同（非自环）' });
    if (typeof e.year !== 'number' || !Number.isInteger(e.year) || e.year < minY || e.year > maxY) errors.push({ rule_id: 'E-EXT20-EDGE-006', severity: 'error', path: `${p}.year`, message: `edge.year 须为 ${minY}–${maxY} 整数：${JSON.stringify(e.year)}` });
    if (typeof e.certainty !== 'string' || !e.certainty.trim()) errors.push({ rule_id: 'E-EXT20-EDGE-007', severity: 'error', path: `${p}.certainty`, message: 'edge 须有 certainty（如 conditional/contested/long-run）' });
    if (!Array.isArray(e.conditions) || e.conditions.some((c) => typeof c !== 'string')) errors.push({ rule_id: 'E-EXT20-EDGE-008', severity: 'error', path: `${p}.conditions`, message: 'edge.conditions 须为字符串数组（条件/前兆说明）' });
    if (typeof e.evidenceStatus !== 'string' || !e.evidenceStatus.trim()) errors.push({ rule_id: 'E-EXT20-EDGE-009', severity: 'error', path: `${p}.evidenceStatus`, message: 'edge 须有 evidenceStatus（如 interpretive/contested）' });
    if (typeof e.note !== 'string' || !e.note.trim()) warnings.push({ rule_id: 'E-EXT20-EDGE-W01', severity: 'warning', path: `${p}.note`, message: `edge ${eid || '?'} 缺 note（建议说明条件性/非唯一正史）` });
    // 年份与目标席 entryPeriod 一致性（提示性 warning，不阻断：长期继任可跨期）
    const targetYear = EXT20_YEAR_BY_PERIOD[`X${e.year}`];
    if (targetYear === undefined && !warnings.some((w) => w.path === `${p}.year`)) warnings.push({ rule_id: 'E-EXT20-EDGE-W02', severity: 'warning', path: `${p}.year`, message: `edge.year=${e.year} 不对应 20c 扩展 X 期（仅提示）` });
  });
  return { ok: errors.length === 0, count: list.length, edgeIds, errors, warnings };
}

export default { EXT20_SUCCESSOR_EDGES, EXT20_EDGE_IDS, validateExtensionEdges };
