#!/usr/bin/env node
// 《执国》v8.1 W0 覆盖统计（coverage）。读取 canonical，校验硬结构并输出覆盖/配额缺口。
// 用法（从项目根 projects/games/zhiguo 运行）：
//   node v8/tools/coverage.mjs                 文本报告（默认读 v8/src/content/canonical/index.js；未落盘时回退夹具并提示）
//   node v8/tools/coverage.mjs --json          JSON 到 stdout
//   node v8/tools/coverage.mjs --out report.json   文本到 stdout，同时写 JSON 文件
//   node v8/tools/coverage.mjs --fixture       强制用 content-fixtures/canonical-test（工程夹具，非终稿）
//   node v8/tools/coverage.mjs --canonical <path>  指定模块路径（.js/.mjs）或目录（其 index.js）
//   node v8/tools/coverage.mjs --strict-canonical  真实 canonical 不可用即失败（exit 2）
//   node v8/tools/coverage.mjs --strict        有配额缺口（fail）也返回 1
// 退出码：0 硬结构通过；1 硬结构错误（或 --strict 下有缺口）；2 无法加载 canonical。
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { validateCanonical, normalizeCanonical, deriveCoverage } from '../src/content/validate.js';
import { AREA_PACK_LOAD, getAreaCoverageReport, AREA_IDS, scanSeatPackages, scanSeatVariants, SEAT_VARIANT_FILES } from '../src/content/packs/index.js';
import { LIB_STATUS } from '../src/content/lib/index.js';
import { scanExtensionSeats } from '../src/content/extension/20c/loader.js';
import { buildQaSection, qaSummaryLines } from './lint-content.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const V8_ROOT = path.resolve(HERE, '..');
export const CANONICAL_ENTRY = path.join(V8_ROOT, 'src', 'content', 'canonical', 'index.js');
export const FIXTURE_ENTRY = path.join(V8_ROOT, 'content-fixtures', 'canonical-test', 'index.js');

async function importModule(entry) {
  let target = entry;
  try {
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.js');
    const st = fs.statSync(target);
    if (!st.isFile()) throw new Error('不是文件');
  } catch (e) {
    const err = new Error(`找不到 canonical 模块：${entry}`); err.code = 'ENOENT_CANONICAL'; throw err;
  }
  return import(pathToFileURL(target).href);
}

/** 加载 canonical（真实优先，夹具回退；带来源标记） */
export async function loadCanonical({ forceFixture = false, canonicalPath = null, strictCanonical = false } = {}) {
  if (forceFixture) {
    const raw = await importModule(FIXTURE_ENTRY);
    return { raw, source: 'fixture', sourcePath: FIXTURE_ENTRY, isFixture: true };
  }
  const real = canonicalPath ? path.resolve(canonicalPath) : CANONICAL_ENTRY;
  try {
    const raw = await importModule(real);
    return { raw, source: 'canonical', sourcePath: real, isFixture: false };
  } catch (e) {
    if (e.code !== 'ENOENT_CANONICAL') throw e;
    if (strictCanonical || canonicalPath) {
      const err = new Error(`真实 canonical 不可用：${real}（${canonicalPath ? '--canonical 指定路径不存在' : '尚未落盘'}）`);
      err.code = 'CANONICAL_UNAVAILABLE'; throw err;
    }
    const raw = await importModule(FIXTURE_ENTRY);
    return { raw, source: 'fixture', sourcePath: FIXTURE_ENTRY, isFixture: true, note: `真实 canonical 未找到（${real}），已回退到工程夹具（非终稿名单）` };
  }
}

function pct(n, d) { return d ? Math.round((n / d) * 1000) / 10 : null; }
function fmtPct(n, d) { const p = pct(n, d); return p === null ? '—' : `${p}%`; }

/**
 * 区域包覆盖报告（W1）：真实 packs/areas/oz-01..13.js 的加载/对账状态。
 * 缺包/校验失败都如实列为缺口；不影响 canonical 硬结构结论（可用 --strict-areas 让 CLI 失败）。
 */
export function buildAreasCoverage() {
  const load = AREA_PACK_LOAD || {};
  const cov = getAreaCoverageReport();
  const missing = (load.missing || []).map((m) => m.areaId);
  const invalid = load.invalid || [];
  const loadErrors = load.loadErrors || [];
  const declaredGaps = cov.declaredGaps || [];
  const gaps = [];
  for (const id of missing) gaps.push({ id: `area-pack:${id}`, status: 'missing', detail: `${id} 区包未落盘/未加载（writers 产出在 v8/src/content/packs/areas/oz-XX.js）` });
  for (const le of loadErrors) gaps.push({ id: `area-pack-load:${le.areaId}`, status: 'load_error', detail: `区包 ${le.file} 载入失败：${String(le.error).slice(0, 200)}` });
  for (const id of invalid) {
    const rep = (load.reports || {})[id];
    gaps.push({ id: `area-pack-invalid:${id}`, status: 'invalid', detail: `${id} 区包校验失败 ${rep ? rep.errors.length : '?'} 条：${rep ? rep.errors.slice(0, 2).map((e) => `${e.rule_id} ${e.message}`).join(' ；') : ''}`.slice(0, 300) });
  }
  for (const m of cov.mismatches || []) gaps.push({ id: `area-cell:${m.areaId}:${m.bandId}`, status: 'mismatch', detail: `${m.areaId} ${m.bandId} 期望 ${m.expected} 实为 ${m.actual}（${m.reason}）` });
  for (const g of declaredGaps) gaps.push({ id: `area-declared-gap:${g.areaId}`, status: 'declared', detail: g.gap });
  return {
    ok: invalid.length === 0 && loadErrors.length === 0 && (cov.mismatches || []).length === 0,
    expected: AREA_IDS.length, loaded: load.summary?.loaded ?? 0, valid: load.summary?.valid ?? 0, invalid: invalid.length, invalidPacks: invalid, missing, loadErrors,
    cells: load.summary?.cells ?? 0, playableCells: load.summary?.playableCells ?? 0, nonPlayableCells: load.summary?.nonPlayableCells ?? 0,
    coverageCells: cov.canonicalCells ?? 78, presentCells: cov.presentCells ?? 0, matchingCells: cov.matchingCells ?? 0,
    mismatches: cov.mismatches || [], declaredGaps, declaredGapCount: declaredGaps.length, gaps,
  };
}

/**
 * W2：seat pack 覆盖报告（由 scanSeatPackages 结果构造；CLI 里 await 后传入 analyzeCoverage）。
 * 必选 7 席缺失/未通过 → gaps（requiredMissing）；可选 3 席未落盘 → optional-missing gaps；校验失败/载入失败如实列。
 */
export function buildSeatPacksCoverage(scan) {
  const gaps = [];
  for (const id of scan.requiredMissing) {
    const r = scan.reports ? scan.reports[id] : null;
    const status = r ? (r.status === 'invalid' ? 'invalid' : r.status === 'load_error' ? 'load_error' : 'missing') : 'missing';
    gaps.push({ id: `seat-pack:${id}`, status, detail: status === 'invalid' ? `${id} seat pack 校验失败（${(r.errors || []).length} 条；见 v8:lint seatPacks 段）` : status === 'load_error' ? `${id} seat pack 载入失败` : `${id} seat pack 未落盘（W2 必选试点）` });
  }
  for (const id of scan.optionalMissing) gaps.push({ id: `seat-pack-optional:${id}`, status: 'optional-missing', detail: `${id}（W2 可选试点）未落盘` });
  const reports = Object.fromEntries(Object.entries(scan.reports || {}).map(([id, r]) => [id, { status: r.status, ok: r.ok, entryYear: r.entryYear, bandId: r.bandId, hanCount: r.hanCount, hasObjects: r.hasObjects === true, counts: r.counts || {}, errors: (r.errors || []).length, warnings: (r.warnings || []).length, entryPolicy: r.entryPolicy ? { eligible: r.entryPolicy.eligible, withExecution: r.entryPolicy.withExecution, templateCount: r.entryPolicy.templateCount } : null }]));
  return {
    ok: scan.invalid === 0 && scan.loadErrors.length === 0,
    expected: scan.expected, present: scan.present, valid: scan.valid, invalid: scan.invalid,
    missing: scan.missing, loadErrors: scan.loadErrors, discovered: scan.discovered || [],
    required: scan.required, requiredPresent: scan.requiredPresent, requiredMissing: scan.requiredMissing,
    w2Required: scan.w2Required, w2RequiredPresent: scan.w2RequiredPresent, w3Required: scan.w3Required, w3Present: scan.w3Present,
    w4Required: scan.w4Required, w4Present: scan.w4Present,
    w5Required: scan.w5Required, w5Present: scan.w5Present,
    w6Required: scan.w6Required, w6Present: scan.w6Present,
    w7Required: scan.w7Required, w7Present: scan.w7Present,
    w8Required: scan.w8Required, w8Present: scan.w8Present,
    entryPolicySeats: scan.entryPolicySeats || [], entryPolicyMissing: scan.entryPolicyMissing || [],
    entryPolicyW7Seats: scan.entryPolicyW7Seats || [], entryPolicyW7Missing: scan.entryPolicyW7Missing || [],
    entryPolicyW6Seats: scan.entryPolicyW6Seats || [], entryPolicyW6Missing: scan.entryPolicyW6Missing || [],
    entryPolicyW5Seats: scan.entryPolicyW5Seats || [], entryPolicyW5Missing: scan.entryPolicyW5Missing || [],
    entryPolicyW4Seats: scan.entryPolicyW4Seats || [], entryPolicyW4Missing: scan.entryPolicyW4Missing || [],
    w6Han: scan.w6Han || null, w7Han: scan.w7Han || null, w8Han: scan.w8Han || null, hanCounts: scan.hanCounts || {},
    optional: scan.optional, optionalPresent: scan.optionalPresent, optionalMissing: scan.optionalMissing,
    reports, gaps,
  };
}

/** W8：20c 扩展覆盖段（独立计数，不混入 canonical 120/120）。seed 20 + 10 节点 + 5 继任边 + 自动发现 events/failureConditions。 */
export function buildExt20Coverage(scan) {
  const gaps = [];
  for (const id of scan.requiredMissing || []) gaps.push({ id: `ext20c-seat:${id}`, status: (scan.reports && scan.reports[id] && scan.reports[id].status === 'invalid') ? 'invalid' : 'missing', detail: `20c 种子席 ${id} ${(scan.reports && scan.reports[id] && scan.reports[id].status) === 'invalid' ? '校验失败' : '未落盘'}（W8 seed 20/20）` });
  for (const nid of scan.missingNodeIds || []) gaps.push({ id: `ext20c-node:${nid}`, status: 'missing', detail: `20c 真实节点 ${nid} 未落盘/未在对象中（W8 目标 10/10）` });
  return {
    ok: scan.invalid === 0 && (scan.loadErrors || []).length === 0 && (scan.invalidEdges || []).length === 0,
    skipped: false, extension: '20c', countsNote: '20c 独立计数，不混入 canonical 80/120；W8 起 20/20 席 + 10 节点 + 5 继任边',
    expected: scan.expected, present: scan.present, valid: scan.valid, invalid: scan.invalid, missing: scan.missing, loadErrors: scan.loadErrors,
    required: scan.required, requiredPresent: scan.requiredPresent, requiredMissing: scan.requiredMissing,
    seedCount: scan.seedCount, plannedCount: scan.plannedCount, reservedMissing: scan.reservedMissing,
    nodeSpecs: scan.nodeSpecs, nodeIds: scan.nodeIds, missingNodeIds: scan.missingNodeIds, nodeCount: scan.nodeIds.length, requiredNodeCount: scan.requiredNodeCount,
    eventIds: scan.eventIds, eventIdPrefix: scan.eventIdPrefix, failureConditionIds: scan.failureConditionIds,
    edges: scan.edges || [], edgeIds: scan.edgeIds || [], edgeCount: scan.edgeCount || 0, invalidEdges: scan.invalidEdges || [],
    reports: Object.fromEntries(Object.entries(scan.reports || {}).map(([id, r]) => [id, { ok: r.ok, status: r.status, entryYear: r.entryYear, entryPeriod: r.entryPeriod, bandId: r.bandId, hanCount: r.hanCount, counts: r.counts || {}, errors: (r.errors || []).length, warnings: (r.warnings || []).length, entryPolicy: r.entryPolicy ? { eligible: r.entryPolicy.eligible, withExecution: r.entryPolicy.withExecution } : null }])),
    gaps,
  };
}

/**
 * 覆盖/配额分析。硬结构来自 validateCanonical；配额目标是“报告项”，不篡改为达标。
 * @param {object} raw canonical 模块命名空间
 * @param {{source?: string, sourcePath?: string, isFixture?: boolean, noAreas?: boolean}} meta
 */
/** W10：多年入局年变体覆盖（独立 36；不混入 canonical 120/20c 20）。 */
export function buildVariantsCoverage(scan) {
  const gaps = [];
  for (const id of scan.requiredMissing || []) {
    const r = scan.reports && scan.reports[id];
    const status = r && r.status === 'invalid' ? 'invalid' : 'missing';
    gaps.push({ id: `variant:${id}`, status, detail: `W10 变体 ${id} ${status === 'invalid' ? '校验失败' : '未落盘'}（variants ${scan.requiredPresent || 0}/${scan.required || 36}；见 v8:lint 变体段）` });
  }
  return {
    ok: scan.invalid === 0 && (scan.loadErrors || []).length === 0,
    skipped: false, kind: 'w10-variants', countsNote: 'W10 变体独立计数（36），不混入 canonical 120 / 20c 20',
    expected: scan.expected, present: scan.present, valid: scan.valid, invalid: scan.invalid, missing: scan.missing, loadErrors: scan.loadErrors,
    required: scan.required, requiredPresent: scan.requiredPresent, requiredMissing: scan.requiredMissing,
    ids: scan.ids, han: scan.han, sources: scan.sources, unknownFiles: scan.unknownFiles, reports: scan.reports,
    gaps,
  };
}

export function analyzeCoverage(raw, meta = {}) {
  const v = validateCanonical(raw);
  const { norm, counts, stats } = v;
  const seats = norm.seats;
  const total = seats.length;
  const areaName = Object.fromEntries(norm.areas.map((a) => [a.id, a.name]));
  const arName = Object.fromEntries(norm.auditRegions.map((a) => [a.id, a.name]));

  // 每区类型数
  const typesByArea = {};
  for (const a of norm.areas) typesByArea[a.id] = new Set();
  for (const s of seats) if (s.areaId && typesByArea[s.areaId] && s.type) typesByArea[s.areaId].add(s.type);

  // 非国家/游牧/联盟/城市网络≈25%（能统计多少算多少）
  const NON_STATE_LIKE_TYPES = new Set(['non_state', 'chiefdom', 'league', 'confederation', 'city_state']);
  const nonStateLikeSeats = seats.filter((s) => s.isNonState === true || NON_STATE_LIKE_TYPES.has(s.type));
  const hasTypeField = seats.some((s) => !!s.type);
  const hasIsNonStateField = seats.every((s) => typeof s.isNonState === 'boolean');

  // 配额/覆盖目标（targets are reporting checks, W0 不要求全部达标）
  const quotaChecks = [];
  const add = (id, label, status, detail) => quotaChecks.push({ id, label, status, detail });

  // 欧洲—地中海 15/120=12.5%，≤20%
  const eu = counts.europeSeats;
  add('europe-share', '欧洲—地中海 ≤20%（canonical 目标 15/120=12.5%）', eu === null ? 'missing_data' : (eu / total <= 0.2 && eu === 15 ? 'pass' : 'fail'), eu === null ? '缺 OZ-07/欧洲 区字段' : `${eu}/${total} = ${fmtPct(eu, total)}`);

  // 每审核大区 ≥10%
  for (const [arId, n] of Object.entries(stats.perAuditRegion)) {
    const share = total ? n / total : 0;
    add(`ar-share:${arId}`, `审核大区 ${arName[arId] || arId} 席位占比 ≥10%（区域均衡目标）`, share >= 0.1 ? 'pass' : 'gap', `${n}/${total} = ${fmtPct(n, total)}${share < 0.1 ? '（低于 10% 目标；终稿名单已冻结，W0 记录为覆盖缺口，不擅改名单）' : ''}`);
  }

  // 每区 ≥2 类型
  for (const a of norm.areas) {
    const n = typesByArea[a.id]?.size || 0;
    add(`area-types:${a.id}`, `操作区 ${a.name}（${a.id}）≥2 种政体/社会类型`, !hasTypeField ? 'missing_data' : (n >= 2 ? 'pass' : 'gap'), hasTypeField ? `${n} 种：${[...(typesByArea[a.id] || [])].join(', ') || '无'}` : '缺 type/polityType 字段');
  }

  // 每区 ≥1 非国家/早期社会（能统计则统计）
  if (hasIsNonStateField || hasTypeField) {
    for (const a of norm.areas) {
      const list = seats.filter((s) => s.areaId === a.id);
      const n = list.filter((s) => s.isNonState === true || NON_STATE_LIKE_TYPES.has(s.type)).length;
      add(`area-nonstate:${a.id}`, `操作区 ${a.name}（${a.id}）≥1 非国家/早期/联盟类`, n >= 1 ? 'pass' : 'gap', `${n}/${list.length}`);
    }
  } else add('area-nonstate', '每区 ≥1 非国家/早期社会', 'missing_data', '缺 isNonState 与 type 字段');

  // 非国家/游牧/联盟/城市网络≈25%
  if (hasTypeField || hasIsNonStateField) {
    const share = nonStateLikeSeats.length / total;
    add('nonstate-share', '非国家/游牧/联盟/城市网络类 ≈25%', share >= 0.2 && share <= 0.32 ? 'pass' : 'gap', `${nonStateLikeSeats.length}/${total} = ${fmtPct(nonStateLikeSeats.length, total)}（口径：isNonState=true 或 type ∈ non_state/chiefdom/league/confederation/city_state；游牧无独立字段，未计）`);
  } else add('nonstate-share', '非国家/游牧/联盟/城市网络类 ≈25%', 'missing_data', '缺 type/isNonState 字段');

  // 每档至少一可玩入口（硬结构已验证：bandPlayable 1/7/13/13/13/13）
  const bp = stats.bandPlayable || {};
  const everyBand = ['B0', 'B1', 'B2', 'B3', 'B4', 'B5'].every((b) => (bp[b] || 0) >= 1);
  add('every-band-playable', '6 档每档至少 1 个可玩入口', everyBand ? 'pass' : 'fail', JSON.stringify(bp));

  // 每届/届次/批次字段
  add('roster', '120 席 = 64 主名单 + 56 同批', counts.mainListSeats === 64 && counts.sameBatchSeats === 56 ? 'pass' : 'fail', `main=${counts.mainListSeats}, same_batch=${counts.sameBatchSeats}`);

  // AI 实体
  add('ai-entities', 'AI-only/世界体系实体 60–80（W1：已枚举）', counts.aiEntities >= 60 && counts.aiEntities <= 80 ? 'pass' : 'gap', counts.aiEntities ? `${counts.aiEntities} 个${counts.aiEntitiesPlanned ? '；计划 ' + JSON.stringify(counts.aiEntitiesPlanned) : ''}` : `缺数据：AI_ENTITIES.entities 为空，status=${stats.aiStatus}；计划 ${JSON.stringify(counts.aiEntitiesPlanned)}`);

  // 继任边
  add('successor-edges', '继任边 450–600（W1：已补）', counts.successorEdges >= 450 && counts.successorEdges <= 600 ? 'pass' : 'gap', `现 ${counts.successorEdges} 条${stats.successorEdgePlan ? '；计划 ' + JSON.stringify(stats.successorEdgePlan) : ''}`);

  // 非欧内部动力：canonical 无字段 → 缺数据（W1+ 由 area-era/dossier 内容承载并审校）
  add('non-europe-internal', '每区 ≥1 条非欧洲中心内部动力（需内容层字段）', 'missing_data', 'canonical 无对应字段；W1 起由区域包/档案内容承载并审校（见 areas/ 与后续 dossier）');

  // AI-only 构成：不得只给原住民/非国家/殖民地（按 AI_ENTITIES 实体的 categoryId/polityClass 统计）
  {
    const aiEntities = norm.ai.entities || [];
    if (!aiEntities.length) add('ai-only-balance', 'AI-only 不得只给原住民/非国家/殖民地', 'missing_data', 'AI_ENTITIES.entities 为空，无法统计');
    else {
      const cats = {};
      for (const e of aiEntities) {
        const c = e.categoryId ?? e.category_id ?? e.polityClass ?? e.polity_class ?? e.type ?? 'unknown';
        cats[c] = (cats[c] || 0) + 1;
      }
      const ONLY_MARGINAL = new Set(['foragers_horticulturalists', 'stateless_tribes_confederacies', 'maroon_migrant_frontier_societies', 'foragers', 'stateless', 'maroon_frontier']);
      const nonMarginal = Object.entries(cats).filter(([k]) => !ONLY_MARGINAL.has(k)).reduce((n, [, v]) => n + v, 0);
      const diverse = nonMarginal > 0 && Object.keys(cats).length >= 3;
      add('ai-only-balance', 'AI-only 不得只给原住民/非国家/殖民地', diverse ? 'pass' : 'gap', `${aiEntities.length} 个实体，${Object.keys(cats).length} 类：${Object.entries(cats).map(([k, v]) => `${k}=${v}`).join('，')}；非边缘类（城邦/商业/王国/教团等）${nonMarginal}/${aiEntities.length}`);
    }
  }

  // 非国家分类另给原始统计（不混入报价判断）
  const statsOut = {
    ...stats,
    typesByArea: Object.fromEntries(Object.entries(typesByArea).map(([k, set]) => [k, [...set]])),
    nonStateLikeSeats: nonStateLikeSeats.length,
    nonStateLikeShare: total ? nonStateLikeSeats.length / total : null,
    areaNames: areaName,
    auditRegionNames: arName,
    entryPeriods: stats.entryPeriods,
  };

  const gaps = quotaChecks.filter((q) => q.status !== 'pass').map((q) => ({ id: q.id, status: q.status, detail: q.detail }));
  const areas = meta.noAreas ? { skipped: true, ok: true, gaps: [] } : buildAreasCoverage();
  if (areas.gaps) gaps.push(...areas.gaps);
  const seatPacks = meta.seatScan ? buildSeatPacksCoverage(meta.seatScan) : { skipped: true, ok: true, gaps: [] };
  if (seatPacks.gaps) gaps.push(...seatPacks.gaps);
  const extension20c = meta.extScan ? buildExt20Coverage(meta.extScan) : { skipped: true, ok: true, gaps: [] };
  const variants = meta.variantScan ? buildVariantsCoverage(meta.variantScan) : { skipped: true, ok: true, gaps: [] };
  if (variants.gaps) gaps.push(...variants.gaps);

  return {
    tool: 'v8-coverage',
    schemaVersion: v.ok !== undefined ? 'v8.1-w0.1' : null,
    generatedFor: 'W0 工程验收（覆盖统计；不是完整内容验收，不宣称配额全部达标）',
    source: meta.source || 'unknown',
    sourcePath: meta.sourcePath || null,
    isFixture: meta.isFixture === true,
    note: meta.note || null,
    hard: { ok: v.ok, errors: v.errors, warnings: v.warnings },
    counts,
    stats: statsOut,
    areas,
    seatPacks,
    extension20c,
    // W10：多年入局年变体（独立 36；不混入 canonical 120 / 20c 20）
    variants,
    lib: { status: LIB_STATUS.status ?? LIB_STATUS },
    matrix: (() => {
      const map = new Map(norm.coverageCells.map((c) => [`${c.areaId}|${c.bandId}`, c]));
      return norm.areas.map((a) => ({
        areaId: a.id, name: a.name,
        cells: norm.bands.map((b) => {
          const c = map.get(`${a.id}|${b.id}`);
          return { bandId: b.id, marker: c ? (c.playable ? '●' : '○') : '?', playable: c ? c.playable : null, seatCount: c ? c.seatCount : null };
        }),
      }));
    })(),
    quotaChecks,
    gaps,
  };
}

/** 文本报告（可直接给人读） */
export function formatCoverageText(r) {
  const L = [];
  const { counts, stats } = r;
  L.push('《执国》v8.1 W0 覆盖报告（coverage）');
  L.push(`来源：${r.source}${r.isFixture ? '（工程夹具，非终稿名单）' : ''}  ${r.sourcePath || ''}`);
  if (r.note) L.push(`注意：${r.note}`);
  L.push('');
  L.push('— 硬结构 —');
  L.push(`审核大区 ${counts.auditRegions}/9 ｜ 操作区 ${counts.areas}/13 ｜ 次区域 ${counts.subregions}/54 ｜ 年代档 ${counts.bands}/6 ｜ 入局年段 ${counts.entryPeriods}/10`);
  L.push(`可玩席 ${counts.seats}/120（主名单 ${counts.mainListSeats}/64 + 同批 ${counts.sameBatchSeats}/56） ｜ 网络 ${counts.networks}/14（${counts.networkFamilies} 族）`);
  L.push(`覆盖矩阵 ${counts.coverageCells}/78 格：● ${counts.playableCells}/60、○ ${counts.aiCells}/18 ｜ 每档 ●：B0=${stats.bandPlayable?.B0} B1=${stats.bandPlayable?.B1} B2=${stats.bandPlayable?.B2} B3=${stats.bandPlayable?.B3} B4=${stats.bandPlayable?.B4} B5=${stats.bandPlayable?.B5}`);
  L.push(`欧洲—地中海：${counts.europeSeats}/120 = ${counts.europeShare === null ? '—' : (counts.europeShare * 100).toFixed(1) + '%'}（≤20% 目标）`);
  L.push(`硬结构校验：${r.hard.ok ? 'PASS' : 'FAIL（' + r.hard.errors.length + ' 个错误）'}`);
  for (const e of r.hard.errors) L.push(`  ✗ ${e.rule_id} ${e.message}`);
  L.push('');
  L.push('— 覆盖矩阵（行=操作区，列=B0..B5） —');
  for (const row of r.matrix) L.push(`${row.areaId} ${row.name.padEnd(16, '　')} ${row.cells.map((c) => c.marker + (c.seatCount ? c.seatCount : '')).join('  ')}`);
  L.push('');
  L.push('— 每区席位（按主归属；主名单/同批） —');
  for (const [id, a] of Object.entries(stats.perArea)) L.push(`${id} ${a.name}：总 ${a.total}（主 ${a.main} + 同批 ${a.sameBatch}）`);
  L.push('');
  L.push('— 每审核大区席位 —');
  for (const [id, n] of Object.entries(stats.perAuditRegion)) L.push(`${id} ${stats.auditRegionNames?.[id] || ''}：${n}/120 = ${fmtPct(n, counts.seats)}`);
  L.push('');
  L.push('— 类型/属性统计 —');
  L.push(`类型分布：${JSON.stringify(stats.types)}${stats.typeMissing ? `（缺 type 字段 ${stats.typeMissing} 席）` : ''}`);
  L.push(`isNonState=true：${stats.nonState}（缺字段 ${stats.nonStateFieldMissing}）；非国家/联盟/城市网络类合计 ${stats.nonStateLikeSeats}/120 = ${fmtPct(stats.nonStateLikeSeats, 120)}；colonial=${stats.colonial}；industrial=${stats.industrial}；compositeMark≠none=${stats.compositeSeats}`);
  L.push('');
  L.push('— 区域包（W1，packs/areas/oz-01..13.js） —');
  if (!r.areas || r.areas.skipped) L.push('SKIP（--no-areas）');
  else {
    const a = r.areas;
    L.push(`区包有效 ${a.valid}/${a.expected}（已读取 ${a.loaded}，缺失 ${a.missing.length}，无效 ${typeof a.invalid === 'number' ? a.invalid : (a.invalidPacks || a.invalid || []).length}，载入失败 ${a.loadErrors.length}）；格 ${a.cells}（●${a.playableCells} / ○${a.nonPlayableCells}）；与 canonical COVERAGE 对账一致 ${a.matchingCells}/${a.coverageCells}（已有格 ${a.presentCells}）`);
    if (a.missing.length) L.push(`缺失区包：${a.missing.join(', ')}`);
    if (a.invalidPacks && a.invalidPacks.length) L.push(`无效区包：${a.invalidPacks.join(', ')}（见 v8:lint 的逐条错误）`);
    for (const le of a.loadErrors) L.push(`载入失败：${le.areaId} ${le.file} — ${String(le.error).slice(0, 160)}`);
    L.push(`区包声明的 W1 研究缺口：${a.declaredGapCount} 条（writers 记录；非错误，见 JSON areas.declaredGaps）`);
  }
  L.push('');
  L.push('— seat packs（W2–W8 批次，canonical X/120，packs/seats/<seatId>.js） —');
  if (!r.seatPacks || r.seatPacks.skipped) L.push('SKIP（--no-seats）');
  else {
    const sp = r.seatPacks;
    L.push(`有效 ${sp.valid}/${sp.expected}（canonical 冻结 120；已落盘 ${sp.present}，无效 ${sp.invalid}，载入失败 ${sp.loadErrors.length}）；必做 ${sp.requiredPresent}/${sp.required}（W2 必选 ${sp.w2RequiredPresent}/${sp.w2Required} + W3 新 ${sp.w3Present}/${sp.w3Required} + W4 新 ${sp.w4Present}/${sp.w4Required} + W5 新 ${sp.w5Present}/${sp.w5Required} + W6 新 ${sp.w6Present}/${sp.w6Required} + W7 新 ${sp.w7Present}/${sp.w7Required} + W8 新 ${sp.w8Present}/${sp.w8Required}）${sp.requiredMissing.length ? '（缺/未通过：' + sp.requiredMissing.join(', ') + '）' : ''}；可选 ${sp.optionalPresent}/${sp.optional}`);
    if (sp.w8Required) L.push(`W8 入口可提且带 execution 的 policyTemplate（data 侧静态启发式，engine 硬验）：${(sp.entryPolicySeats || []).length}/${sp.w8Required} 席${(sp.entryPolicyMissing || []).length ? '；待补：' + sp.entryPolicyMissing.join(', ') : ''}`);
    if (sp.w7Required) L.push(`W7 入口可提且带 execution 的 policyTemplate（历史口径）：${(sp.entryPolicyW7Seats || []).length}/${sp.w7Required} 席`);
    if (sp.w6Required) L.push(`W6 入口可提且带 execution 的 policyTemplate（历史口径）：${(sp.entryPolicyW6Seats || []).length}/${sp.w6Required} 席`);
    if (sp.w5Required) L.push(`W5 入口可提且带 execution 的 policyTemplate（历史口径）：${(sp.entryPolicyW5Seats || []).length}/${sp.w5Required} 席`);
    if (sp.w4Required) L.push(`W4 入口可提且带 execution 的 policyTemplate（历史口径）：${(sp.entryPolicyW4Seats || []).length}/${sp.w4Required} 席`);
    if (sp.w8Required && sp.w8Han) L.push(`W8 篇幅（汉字数，目标 4–6k/席、上限约 10k，不硬阻断；超 10k 标名）：${sp.w8Han.count}/${sp.w8Required} 席；范围 ${sp.w8Han.min}–${sp.w8Han.max}，均值 ${sp.w8Han.avg}${sp.w8Han.over.length ? '；超 10k：' + sp.w8Han.over.map((x) => x.split('.').pop()).join(', ') : ''}${sp.w8Han.under.length ? '；<4k：' + sp.w8Han.under.map((x) => x.split('.').pop()).join(', ') : ''}`);
    if (sp.w8Han && sp.w8Han.seats && sp.w8Han.seats.length) L.push(`W8 汉字数：${sp.w8Han.seats.map((x) => `${x.seatId.split('.').pop()}=${x.hanCount}`).join(' ')}`);
    if (sp.w7Required && sp.w7Han) L.push(`W7 篇幅（汉字数，目标 4–12k/席，不硬阻断）：${sp.w7Han.count}/${sp.w7Required} 席；范围 ${sp.w7Han.min}–${sp.w7Han.max}，均值 ${sp.w7Han.avg}${sp.w7Han.over.length ? '；超 12k：' + sp.w7Han.over.map((x) => x.split('.').pop()).join(', ') : ''}${sp.w7Han.under.length ? '；<4k：' + sp.w7Han.under.map((x) => x.split('.').pop()).join(', ') : ''}`);
    if (sp.w7Han && sp.w7Han.seats && sp.w7Han.seats.length) L.push(`W7 汉字数：${sp.w7Han.seats.map((x) => `${x.seatId.split('.').pop()}=${x.hanCount}`).join(' ')}`);
    if (sp.w6Required && sp.w6Han) L.push(`W6 篇幅（汉字数，目标 4–12k/席，不硬阻断）：${sp.w6Han.count}/${sp.w6Required} 席；范围 ${sp.w6Han.min}–${sp.w6Han.max}，均值 ${sp.w6Han.avg}${sp.w6Han.over.length ? '；超 12k：' + sp.w6Han.over.map((x) => x.split('.').pop()).join(', ') : ''}${sp.w6Han.under.length ? '；<4k：' + sp.w6Han.under.map((x) => x.split('.').pop()).join(', ') : ''}`);
    if (sp.w6Han && sp.w6Han.seats && sp.w6Han.seats.length) L.push(`W6 汉字数：${sp.w6Han.seats.map((x) => `${x.seatId.split('.').pop()}=${x.hanCount}`).join(' ')}`);
    for (const [id, rr] of Object.entries(sp.reports || {})) {
      if (rr.entryPolicy && rr.entryPolicy.eligible && rr.entryPolicy.eligible.length) L.push(`  ${id} 入口可提 execution 模板：${rr.entryPolicy.eligible.join(', ')}`);
    }
    for (const [id, rr] of Object.entries(sp.reports || {})) {
      L.push(`  ${rr.ok ? 'OK ' : 'BAD'} ${id}${rr.entryYear !== undefined ? ' @' + rr.entryYear : ''}${typeof rr.hanCount === 'number' ? ' 汉字 ' + rr.hanCount : ''}${rr.ok ? `：actors ${rr.counts.actors || 0} / relations ${rr.counts.relations || 0} / currents ${rr.counts.currents || 0} / programs ${rr.counts.programs || 0} / goals ${rr.counts.goalClusters || 0} / clauses ${rr.counts.policies || 0} / obligations ${rr.counts.obligations || 0} / facts ${rr.counts.facts || 0}` : `（errors ${rr.errors}；见 v8:lint）`}`);
    }
    for (const d of sp.discovered || []) L.push(`  + 发现额外席位文件：${d.file}`);
    L.push(`共享库种子：tradition ${LIB_STATUS.traditions}，formation_schema ${LIB_STATUS.formation}${LIB_STATUS.traditions === 0 && LIB_STATUS.formation === 0 ? '（未落盘；W2 种子待 v7-hist-modes 落盘）' : ''}`);
  }
  L.push('');
  L.push('— 20c 扩展（独立计数，不混入 canonical 80/120） —');
  if (!r.extension20c || r.extension20c.skipped) L.push('SKIP（--no-seats）');
  else {
    const x = r.extension20c;
    L.push(`seed ${x.requiredPresent}/${x.required} 有效（已落盘 ${x.present}，无效 ${x.invalid}，缺失 ${x.missing.length}，载入失败 ${x.loadErrors.length}；规划 ${x.plannedCount} 席，预留未写 ${x.reservedMissing.length}）${x.requiredMissing.length ? '（缺/未通过：' + x.requiredMissing.join(', ') + '）' : ''}`);
    L.push(`真实节点 ${x.nodeIds.length}/${x.requiredNodeCount || 10}${x.missingNodeIds.length ? '（缺：' + x.missingNodeIds.join(', ') + '）' : ''}；真实事件 ${x.eventIds.length}${x.eventIds.length ? '（' + x.eventIds.join(', ') + '）' : ''}；failureConditions ${x.failureConditionIds.length}；继任边 ${x.edgeCount || 0}${(x.edgeIds || []).length ? '（' + x.edgeIds.join(', ') + '）' : ''}；边校验 ${(x.invalidEdges || []).length === 0 ? 'PASS' : 'FAIL ' + x.invalidEdges.length}`);
    const hc = Object.values(x.reports || {}).map((rr) => rr && rr.hanCount).filter((n) => typeof n === 'number');
    if (hc.length) {
      const over = Object.entries(x.reports || {}).filter(([, rr]) => rr && typeof rr.hanCount === 'number' && rr.hanCount > 10000).map(([id]) => id);
      L.push(`20c 篇幅（汉字数，目标 4–6k/席、上限约 10k，报告项不阻断）：${hc.length} 席；范围 ${Math.min(...hc)}–${Math.max(...hc)}，均值 ${Math.round(hc.reduce((a, b) => a + b, 0) / hc.length)}${over.length ? '；超 10k：' + over.map((s) => s.split('.').pop()).join(', ') : ''}`);
    }
    for (const [id, rr] of Object.entries(x.reports || {})) {
      if (rr.status !== 'missing') L.push(`  ${rr.ok ? 'OK ' : 'BAD'} ${id} ${rr.entryPeriod || ''} @${rr.entryYear}${rr.entryPolicy ? ' 入口 ' + (rr.entryPolicy.eligible || []).join(',') : ''}${typeof rr.hanCount === 'number' ? ' 汉字 ' + rr.hanCount : ''}${rr.ok ? '' : '（errors ' + rr.errors + '；见 v8:lint 20c 段）'}`);
    }
  }
  L.push('');
  L.push('— 多年入局年变体（W10，独立计数，不混入 canonical 120 / 20c 20） —');
  if (!r.variants || r.variants.skipped) L.push('SKIP（--no-seats）');
  else {
    const v = r.variants;
    L.push(`variants ${v.valid}/${v.required} 有效（present ${v.present}，invalid ${v.invalid}，缺失 ${v.missing.length}；required ${v.requiredPresent}/${v.required}）；来源 ${v.sources.total} 条（${v.sources.count} 席，min ${v.sources.min}/max ${v.sources.max}${v.sources.below3.length ? '；<3：' + v.sources.below3.join(', ') : ''}）；字数 ${v.han.count} 席，min ${v.han.min}/max ${v.han.max}/均 ${v.han.avg}${v.han.over10k.length ? '；超 10k：' + v.han.over10k.map((x) => x.split('.').pop()).join(', ') : ''}`);
    if (v.requiredMissing.length) L.push(`缺失/未通过：${v.requiredMissing.join(', ')}`);
    for (const [id, rr] of Object.entries(v.reports || {})) {
      if (rr.status === 'missing') continue;
      L.push(`  ${rr.ok ? 'OK ' : 'BAD'} ${id} ${rr.entryPeriod || ''}/${rr.band || ''}${rr.entryPolicy ? ' 入口 ' + (rr.entryPolicy.eligible || []).join(',') : ''}${typeof rr.hanCount === 'number' ? ' 汉字 ' + rr.hanCount : ''}${rr.ok ? '' : '（errors ' + (rr.errors || []).length + '；见 v8:lint 变体段）'}`);
    }
  }
  L.push('');
  L.push('— 数据 QA（W9；统计/诊断，不阻断 canonical 冻结） —');
  if (!r.qa || r.qa.skipped) L.push('SKIP（--no-seats）');
  else for (const line of qaSummaryLines(r.qa)) L.push(line);
  L.push('');
  L.push('— 配额/覆盖目标（报告项；W0/W1 不要求全部达标） —');
  for (const q of r.quotaChecks) L.push(`[${q.status === 'pass' ? '通过' : q.status === 'gap' ? '缺口' : q.status === 'fail' ? '失败' : '缺数据'}] ${q.label} — ${q.detail}`);
  L.push('');
  L.push('— W0/W1 缺口 —');
  if (!r.gaps.length) L.push('（无）');
  for (const g of r.gaps) L.push(`- ${g.id}：${g.status}，${g.detail}`);
  L.push('');
  L.push('说明：本报告只证明 canonical 硬结构与可统计覆盖；不证明内容完整、不证明配额全部达标、不称 W0 为交付。');
  return L.join('\n');
}

function parseArgs(argv) {
  const out = { json: false, out: null, fixture: false, canonical: null, strictCanonical: false, strict: false, strictAreas: false, noAreas: false, noSeats: false, strictSeats: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--json') out.json = true;
    else if (a === '--out') out.out = argv[++i];
    else if (a === '--fixture') out.fixture = true;
    else if (a === '--canonical') out.canonical = argv[++i];
    else if (a === '--strict-canonical') out.strictCanonical = true;
    else if (a === '--strict') out.strict = true;
    else if (a === '--strict-areas' || a === '--require-areas') out.strictAreas = true;
    else if (a === '--no-areas') out.noAreas = true;
    else if (a === '--no-seats') out.noSeats = true;
    else if (a === '--strict-seats' || a === '--require-seats') out.strictSeats = true;
    else if (a === '--help' || a === '-h') out.help = true;
    else { console.error(`未知参数：${a}（--help 查看用法）`); process.exitCode = 2; return null; }
  }
  return out;
}

const HELP = `用法：node v8/tools/coverage.mjs [--json] [--out file.json] [--canonical path] [--fixture] [--strict-canonical] [--strict] [--strict-areas|--require-areas] [--no-areas] [--strict-seats|--require-seats] [--no-seats]
默认读取 v8/src/content/canonical/index.js；未落盘时回退 content-fixtures/canonical-test 并提示。
W1：同时统计 packs/areas/oz-01..13.js 的加载/校验/与 canonical COVERAGE 对账状态（缺失/无效如实列为缺口）。
W2：同时扫描 packs/seats/<seatId>.js（试点 10 席 + 已发现）并用 validateSeatPack 完整校验；缺/无效列缺口；共享库种子计数。
退出码：0 硬结构通过；1 硬结构错误（--strict 有缺口也算；--strict-areas 要求 13 区包齐全且有效/对账一致；--strict-seats 要求 W8 canonical 必做 119 席有效且 20c seed 20/20 + 10 真实节点 + 继任边校验通过）；2 无法加载 canonical / 参数错误。`;

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args) return;
  if (args.help) { console.log(HELP); return; }
  let loaded;
  try {
    loaded = await loadCanonical({ forceFixture: args.fixture, canonicalPath: args.canonical, strictCanonical: args.strictCanonical });
  } catch (e) {
    console.error(e.message);
    process.exitCode = 2;
    return;
  }
  let seatScan = null;
  if (!args.noSeats) {
    try { seatScan = await scanSeatPackages(); } catch (e) { console.error(`seat pack 扫描异常（不中断硬结构报告）：${e && e.message || e}`); seatScan = null; }
  }
  let extScan = null;
  if (!args.noSeats) {
    try { extScan = await scanExtensionSeats(); } catch (e) { console.error(`20c 扩展扫描异常（不中断硬结构报告）：${e && e.message || e}`); extScan = null; }
  }
  let variantScan = null;
  if (!args.noSeats) {
    try { variantScan = await scanSeatVariants(); } catch (e) { console.error(`W10 变体扫描异常（不中断硬结构报告）：${e && e.message || e}`); variantScan = null; }
  }
  const report = analyzeCoverage(loaded.raw, { ...loaded, noAreas: args.noAreas, seatScan, extScan, variantScan });
  // W9：数据 QA 段（统计/诊断；不阻断；--no-seats 时 skipped；不参与 exit code）
  try { report.qa = await buildQaSection({ skip: args.noSeats === true }); } catch (e) { report.qa = { ok: true, skipped: false, nonBlocking: true, error: String((e && e.message) || e) }; }
  if (args.out) {
    const outPath = path.resolve(args.out);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + '\n', 'utf8');
    console.error(`已写入 ${outPath}`);
  }
  if (report.isFixture) console.error(`注意：${loaded.note || '正在使用工程夹具（非终稿名单）'}`);
  if (args.json) console.log(JSON.stringify(report, null, 2));
  else console.log(formatCoverageText(report));
  let code = report.hard.ok ? 0 : 1;
  if (args.strict && report.gaps.length) code = 1;
  if (args.strictAreas && !report.areas.skipped && (!report.areas.ok || report.areas.missing.length > 0)) code = 1;
  if (args.strictSeats && !report.seatPacks.skipped && (!report.seatPacks.ok || report.seatPacks.requiredMissing.length > 0)) code = 1;
  if (args.strictSeats && report.extension20c && !report.extension20c.skipped && (!report.extension20c.ok || report.extension20c.requiredMissing.length > 0 || (report.extension20c.missingNodeIds || []).length > 0)) code = 1;
  if (args.strictSeats && report.extension20c && !report.extension20c.skipped && (report.extension20c.invalidEdges || []).length > 0) code = 1;
  // W10：--strict-seats 要求变体 36/36 有效（缺失/无效/载入失败 → 1）；--strict 时变体缺口已计入 report.gaps
  if (args.strictSeats && report.variants && !report.variants.skipped && (!report.variants.ok || report.variants.invalid > 0 || (report.variants.requiredMissing || []).length > 0 || (report.variants.missing || []).length > 0)) code = 1;
  process.exitCode = code;
}

const IS_MAIN = process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;
if (IS_MAIN) main().catch((e) => { console.error(e && e.stack || e); process.exitCode = 1; });
