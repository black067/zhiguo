#!/usr/bin/env node
// 《执国》v8.1 W0 内容 lint（lint-content）。
// 检查：术语注册表结构 / can_generate_current 反向审计 / 正例夹具必须 0 error / 反例夹具必须命中期望规则 / canonical 硬结构。
// 用法（从项目根 projects/games/zhiguo 运行）：
//   node v8/tools/lint-content.mjs            文本报告；全部通过 exit 0，任一失败 exit 1
//   node v8/tools/lint-content.mjs --json     JSON 报告到 stdout
//   node v8/tools/lint-content.mjs --fixture  强制用 content-fixtures/canonical-test 校验 canonical 段
//   node v8/tools/lint-content.mjs --canonical <path>  指定 canonical 模块
//   node v8/tools/lint-content.mjs --no-canonical      跳过 canonical 段（只查 schema/术语/夹具）
//   node v8/tools/lint-content.mjs --quiet    只输出结论与失败项
// 注意：反例夹具是“必须报错”的工程夹具（v8/content-fixtures/negative），不是可发布内容。
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  validateBag, validateContent, validateTermRegistry, validateCanonical, canGenerateCurrent,
} from '../src/content/validate.js';
import { TERMS, TERM_REGISTRY, PRE_ANNOUNCEMENT_PATTERN, UI_FORBIDDEN_DISPLAY_TERMS } from '../src/content/terms/registry.js';
import { POSITIVE_FIXTURES } from '../content-fixtures/positive/manifest.js';
import { NEGATIVE_FIXTURES } from '../content-fixtures/negative/manifest.js';
import { AREA_PACK_LOAD, getAreaCoverageReport, AREA_IDS, scanSeatPackages } from '../src/content/packs/index.js';
import { validateLibRegistry, LIB_STATUS } from '../src/content/lib/index.js';
import { scanExtensionSeats } from '../src/content/extension/20c/loader.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const V8_ROOT = path.resolve(HERE, '..');
export const CANONICAL_ENTRY = path.join(V8_ROOT, 'src', 'content', 'canonical', 'index.js');
export const FIXTURE_ENTRY = path.join(V8_ROOT, 'content-fixtures', 'canonical-test', 'index.js');

const MODERN_TERMS = ['term.modern.liberalism', 'term.modern.nationalism', 'term.modern.socialism', 'term.modern.human-rights', 'term.modern.civil-society', 'term.modern.ideology', 'term.modern.secularism'];
const MODERN_CONDITIONS = ['individual_legal_subject', 'contract_market', 'print_or_public_discussion', 'representative_institutions', 'separation_of_state_church_or_lordly_power', 'commercial_cities_literate_network', 'reformation_or_enlightenment', 'industrial_capitalism', 'wage_labour_experience', 'workers_associations', 'labour_party_or_union', 'natural_rights_discourse', 'constitutional_state', 'print_press_publications', 'voluntary_associations', 'salons_or_clubs', 'parliament_or_public_forum', 'urban_publics', 'vernacular_print_or_mass_education', 'state_bureaucracy_or_centralizing_state', 'national_imagined_community', 'partisan_politics', 'intellectual_publics', 'separation_of_state_church_or_lordly_power', 'religions_institutionalized'];
const MODERN_CARRIERS = ['bourgeois_publicists', 'lawyers_publishers_network', 'representative_assembly', 'commercial_city_publics', 'worker_associations', 'labour_press', 'socialist_parties', 'trade_unions', 'revolutionary_assemblies', 'rights_declaration_pamphlets', 'courts_and_publicists', 'press', 'voluntary_associations', 'salons_clubs', 'parliament_or_public_forum', 'vernacular_press', 'national_movement_intellectuals', 'public_assembly_or_party', 'political_writers', 'parties_or_clubs', 'secularist_movements', 'liberal_parties', 'public_schools_or_states'];

function gateContext(termId, { year, band_id, conditions = [], carriers = [], local_name, gloss, borrow, appears_if = ['w0: gate audit'] }) {
  const term = TERM_REGISTRY[termId];
  return {
    local_name: local_name || term.display_term,
    gloss: gloss || '',
    year, band_id, region: 'w0-gate-audit',
    conditions, carriers,
    tradition_refs: ['w0:audit-tradition'],
    grievances: ['w0:audit-grievance'],
    appears_if,
    ...(borrow ? { borrow } : {}),
  };
}

/** can_generate_current 双向审计：早档条件齐也不得生成；1895 条件齐可生成 */
export function runGateAudit() {
  const checks = [];
  const add = (id, expectOk, result, note) => {
    const passed = result.ok === expectOk;
    checks.push({ id, expect_ok: expectOk, actual_ok: result.ok, pass: passed, failures: result.failures, note });
  };
  // ① 早档（B0/B1/B2/B3/B4）即使把条件与载体都列上，现代范畴仍因档位/年份禁入
  for (const termId of MODERN_TERMS) {
    const term = TERM_REGISTRY[termId];
    for (const [year, band] of [[-9000, 'B0'], [-3000, 'B1'], [-800, 'B2']]) {
      const res = canGenerateCurrent(gateContext(termId, { year, band_id: band, conditions: MODERN_CONDITIONS, carriers: MODERN_CARRIERS }), TERM_REGISTRY);
      add(`early:${termId}:${band}`, false, res, `${term.display_term} 不应在 ${band}（${year}）生成，即使条件列表齐全`);
    }
    // ② 早于首见年 10 年（B5 内）条件齐备也不行（provenance 未到）
    const preYear = term.first_plausible_period.start_year - 10;
    add(`predate:${termId}:${preYear}`, false, canGenerateCurrent(gateContext(termId, { year: preYear, band_id: 'B5', conditions: MODERN_CONDITIONS, carriers: MODERN_CARRIERS }), TERM_REGISTRY), `${term.display_term} 不应在首见年（${term.first_plausible_period.start_year}）之前的 ${preYear} 生成`);
  }
  // ③ 1895 条件齐备→各现代范畴（含自由主义/社会主义）可生成（正例）
  for (const termId of MODERN_TERMS) {
    const term = TERM_REGISTRY[termId];
    add(`late:${termId}:1895`, true, canGenerateCurrent(gateContext(termId, { year: 1895, band_id: 'B5', conditions: MODERN_CONDITIONS, carriers: MODERN_CARRIERS }), TERM_REGISTRY), `1895 条件/载体齐备时 ${term.display_term} 可生成（正例；须条件与载体）`);
  }
  // ④ 1895 条件齐备但缺载体→不可生成
  add('late:liberalism:no-carriers', false, canGenerateCurrent(gateContext('term.modern.liberalism', { year: 1895, band_id: 'B5', conditions: MODERN_CONDITIONS, carriers: [] }), TERM_REGISTRY), '缺载体不得生成');
  // ⑤ 1895 缺 tradition → 不可生成
  { const c = gateContext('term.modern.liberalism', { year: 1895, band_id: 'B5', conditions: MODERN_CONDITIONS, carriers: MODERN_CARRIERS }); c.tradition_refs = []; add('late:liberalism:no-tradition', false, canGenerateCurrent(c, TERM_REGISTRY), '无可援引传统不得生成'); }
  // ⑥ 改名/注释绕过：祖先之道 + gloss 自由主义 at B0 → 不可生成
  add('bypass:ancestor-gloss-b0', false, canGenerateCurrent(gateContext('term.modern.liberalism', { year: -9000, band_id: 'B0', conditions: [], carriers: MODERN_CARRIERS, local_name: '祖先之道', gloss: '今语注：自由主义在远古的对应物' }), TERM_REGISTRY), '改名/今语注不能绕过条件与 provenance');
  // ⑦ 预告式命名在晚清条件齐时也不得生成
  add('preannounce:late', false, canGenerateCurrent(gateContext('term.modern.liberalism', { year: 1895, band_id: 'B5', conditions: MODERN_CONDITIONS, carriers: MODERN_CARRIERS, local_name: '前自由主义思潮', gloss: '' }), TERM_REGISTRY), '禁止“前自由主义”式预告');
  // ⑧ 早期术语正例：祖先—互惠在 B1 条件齐备可生成（非现代范畴）
  {
    const res = canGenerateCurrent({
      local_name: '祖先—互惠—神圣秩序', gloss: '', year: -3000, band_id: 'B1', region: 'w0-gate-audit',
      conditions: ['ancestor_ritual', 'lineage_order', 'gift_exchange', 'kinship_obligation', 'local_custom', 'cosmology_myth', 'ritual_specialists'],
      carriers: ['lineage_elders', 'ritual_specialists', 'community_councils', 'gift_partners', 'temple_or_shrine'],
      tradition_refs: ['w0:audit-tradition'], grievances: ['w0:audit-grievance'], appears_if: ['lineage_order'],
    }, TERM_REGISTRY);
    add('early:ancestor-order:B1', true, res, '早期社会正例：祖先—互惠—神圣秩序可在 B1 生成');
  }
  return { ok: checks.every((c) => c.pass), total: checks.length, failed: checks.filter((c) => !c.pass), checks };
}

async function tryImport(entry) {
  let target = entry;
  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.js');
  if (!fs.existsSync(target)) { const e = new Error('missing'); e.code = 'ENOENT_CANONICAL'; throw e; }
  return import(pathToFileURL(target).href);
}

/**
 * 区域包检查（W1）：真实 packs/areas/oz-XX.js 的加载/校验报告。
 * - present 但校验失败/载入失败 → error（不静默吞）
 * - 缺失区包 → 默认记为缺口 warning；opts.requireAreas 时视为 error（W1 收尾要求 13/13）
 */
export function buildAreasSection({ requireAreas = false } = {}) {
  const load = AREA_PACK_LOAD || {};
  const reports = load.reports || {};
  const errors = [];
  const warnings = [];
  const invalidPacks = [];
  for (const [areaId, rep] of Object.entries(reports)) {
    if (rep.ok) continue;
    invalidPacks.push(areaId);
    for (const e of rep.errors) errors.push({ ...e, areaId, pack: areaId });
  }
  for (const le of load.loadErrors || []) {
    errors.push({ rule_id: 'E-PACK-LOAD', severity: 'error', path: `packs/areas/${le.file}`, areaId: le.areaId, message: `区域包载入失败（${le.file}）：${le.error}` });
  }
  const missing = (load.missing || []).map((m) => m.areaId);
  if (requireAreas) {
    for (const m of load.missing || []) errors.push({ rule_id: 'E-PACK-MISSING', severity: 'error', path: `packs/areas/${m.file}`, areaId: m.areaId, message: `区域包缺失：${m.file}（W1 要求 13/13 区包）` });
  } else {
    for (const m of load.missing || []) warnings.push({ rule_id: 'E-PACK-MISSING', severity: 'warning', path: `packs/areas/${m.file}`, areaId: m.areaId, message: `区域包暂缺：${m.file}（W1 进行中；--require-areas 可强制 13/13）` });
  }
  for (const [areaId, rep] of Object.entries(reports)) for (const w of rep.warnings || []) warnings.push({ ...w, areaId });
  const cov = getAreaCoverageReport();
  const ok = errors.length === 0;
  return {
    ok, expected: AREA_IDS.length, loaded: load.summary?.loaded ?? 0, valid: load.summary?.valid ?? 0, invalid: load.summary?.invalid ?? 0,
    missing, loadErrors: load.loadErrors || [], invalidPacks,
    cells: load.summary?.cells ?? 0, playableCells: load.summary?.playableCells ?? 0, nonPlayableCells: load.summary?.nonPlayableCells ?? 0,
    coverage: { ok: cov.ok, presentCells: cov.presentCells, matchingCells: cov.matchingCells, canonicalCells: cov.canonicalCells, mismatches: cov.mismatches },
    declaredGaps: cov.declaredGaps, errors, warnings,
    reports: Object.fromEntries(Object.entries(reports).map(([id, r]) => [id, { ok: r.ok, errors: r.errors.length, warnings: r.warnings.length, gaps: r.gaps, counts: r.counts }])),
  };
}

/**
 * W2：seat pack 段（试点 10 席文件表 + 已发现席包）。present 但校验失败/载入失败 → error；
 * 缺失试点默认记缺口 warning；opts.requireSeats 时 required 7 席缺失视为 error（W2 收尾门）。
 */
export async function buildSeatSection({ requireSeats = false } = {}) {
  const scan = await scanSeatPackages();
  const errors = scan.errors.slice();
  const warnings = scan.warnings.slice();
  const missing = [];
  for (const id of scan.requiredMissing) {
    missing.push(id);
    if (requireSeats) errors.push({ rule_id: 'E-PACK-MISSING', severity: 'error', path: `packs/seats/${id}.js`, seatId: id, message: `W7 必做席位包缺失或未通过校验：${id}（W2 必选 7 + W3 新 12 + W4 新 16 + W5 新 20 + W6 新 24 + W7 新 20 = 99）` });
    else warnings.push({ rule_id: 'E-PACK-MISSING', severity: 'warning', path: `packs/seats/${id}.js`, seatId: id, message: `W7 必做席位包缺失/未通过：${id}（--require-seats 可强制 99 席齐全）` });
  }
  for (const id of scan.optionalMissing) warnings.push({ rule_id: 'E-PACK-MISSING-OPT', severity: 'warning', path: `packs/seats/${id}.js`, seatId: id, message: `可选席位包未落盘：${id}` });
  return {
    ok: errors.length === 0, expected: scan.expected, present: scan.present, valid: scan.valid, invalid: scan.invalid,
    required: scan.required, requiredPresent: scan.requiredPresent, requiredMissing: scan.requiredMissing,
    w2Required: scan.w2Required, w2RequiredPresent: scan.w2RequiredPresent, w3Required: scan.w3Required, w3Present: scan.w3Present,
    w4Required: scan.w4Required, w4Present: scan.w4Present,
    w5Required: scan.w5Required, w5Present: scan.w5Present,
    w6Required: scan.w6Required, w6Present: scan.w6Present,
    w7Required: scan.w7Required, w7Present: scan.w7Present,
    entryPolicySeats: scan.entryPolicySeats || [], entryPolicyMissing: scan.entryPolicyMissing || [],
    entryPolicyW6Seats: scan.entryPolicyW6Seats || [], entryPolicyW6Missing: scan.entryPolicyW6Missing || [],
    entryPolicyW5Seats: scan.entryPolicyW5Seats || [], entryPolicyW5Missing: scan.entryPolicyW5Missing || [],
    entryPolicyW4Seats: scan.entryPolicyW4Seats || [], entryPolicyW4Missing: scan.entryPolicyW4Missing || [],
    w6Han: scan.w6Han || null, w7Han: scan.w7Han || null, hanCounts: scan.hanCounts || {},
    optional: scan.optional, optionalPresent: scan.optionalPresent, optionalMissing: scan.optionalMissing,
    missing: scan.missing, loadErrors: scan.loadErrors, discovered: scan.discovered,
    reports: Object.fromEntries(Object.entries(scan.reports).map(([id, r]) => [id, { ok: r.ok, status: r.status, entryYear: r.entryYear, bandId: r.bandId, hanCount: r.hanCount, counts: r.counts || {}, hasObjects: r.hasObjects === true, errors: (r.errors || []).length, warnings: (r.warnings || []).length, entryPolicy: r.entryPolicy ? { eligible: r.entryPolicy.eligible, withExecution: r.entryPolicy.withExecution } : null }])),
    errors, warnings,
  };
}

/** W7：20c 扩展独立段（不混入 canonical 80/100/120）。seed 6 席 + 3 节点 + 自动发现 events/failureConditions。 */
export async function buildExt20Section({ requireSeats = false } = {}) {
  const scan = await scanExtensionSeats();
  const errors = scan.errors.slice();
  const warnings = scan.warnings.slice();
  if (requireSeats) {
    for (const id of scan.requiredMissing) errors.push({ rule_id: 'E-EXT20-MISSING', severity: 'error', path: `extension/20c/seats/${id}.js`, seatId: id, message: `W7 20c 种子席缺失/未通过：${id}（--require-seats 强制 20c seed ${scan.required}/${scan.required}）` });
  }
  return {
    ok: errors.length === 0, skipped: false, extension: '20c',
    expected: scan.expected, present: scan.present, valid: scan.valid, invalid: scan.invalid, missing: scan.missing, loadErrors: scan.loadErrors,
    required: scan.required, requiredPresent: scan.requiredPresent, requiredMissing: scan.requiredMissing,
    seedCount: scan.seedCount, plannedCount: scan.plannedCount, reservedMissing: scan.reservedMissing,
    nodeSpecs: scan.nodeSpecs, nodeIds: scan.nodeIds, missingNodeIds: scan.missingNodeIds,
    eventIds: scan.eventIds, eventIdPrefix: scan.eventIdPrefix, failureConditionIds: scan.failureConditionIds,
    countsNote: '20c 独立计数，不混入 canonical 80/100/120；W7 仅种子 6 席 + 3 节点，规划 20 席（余 14 W8+）',
    reports: Object.fromEntries(Object.entries(scan.reports || {}).map(([id, r]) => [id, { ok: r.ok, status: r.status, entryYear: r.entryYear, entryPeriod: r.entryPeriod, bandId: r.bandId, counts: r.counts || {}, hanCount: r.hanCount, errors: (r.errors || []).length, warnings: (r.warnings || []).length, entryPolicy: r.entryPolicy ? { eligible: r.entryPolicy.eligible, withExecution: r.entryPolicy.withExecution } : null }])),
    errors, warnings,
  };
}

/** W2：共享库种子段（traditions / formation；validateLibRegistry） */
export function buildLibSection() {
  const r = validateLibRegistry();
  const warnings = r.warnings.slice();
  const errors = r.errors.slice();
  if (r.counts.traditions === 0 && r.counts.formation === 0) {
    warnings.push({ rule_id: 'E-LIB-W00', severity: 'warning', path: 'v8/src/content/lib', message: `W2 共享库种子未落盘（traditions 0 / formation 0；missing=${JSON.stringify(LIB_STATUS.missing)}）` });
  }
  for (const le of LIB_STATUS.loadErrors) errors.push({ rule_id: 'E-LIB-LOAD', severity: 'error', path: 'v8/src/content/lib', message: `共享库模块载入失败：${le.file} — ${String(le.error).slice(0, 200)}` });
  return { ok: errors.length === 0, counts: r.counts, traditions: r.counts.traditions, formation: r.counts.formation, status: LIB_STATUS, errors, warnings };
}

/**
 * 运行全部 lint 检查。
 * @param {{forceFixture?: boolean, canonicalPath?: string|null, noCanonical?: boolean, noAreas?: boolean, requireAreas?: boolean}} [opts]
 */
export async function runLint(opts = {}) {
  const report = {
    tool: 'v8-lint-content',
    generatedFor: 'W0/W1 工程 lint（不是完整内容验收）',
    sections: {},
    ok: false,
  };
  // 1) term registry
  const tr = validateTermRegistry(TERMS);
  report.sections.termRegistry = { ok: tr.ok, count: tr.count, by_class: tr.by_class, errors: tr.errors, warnings: tr.warnings };
  // 2) gate audit
  const ga = runGateAudit();
  report.sections.gateAudit = ga;
  // 3) positive fixtures
  const bag = validateBag(POSITIVE_FIXTURES, { checkRefs: true });
  report.sections.positive = { ok: bag.ok, count: POSITIVE_FIXTURES.length, errors: bag.errors, warnings: bag.warnings };
  // 4) negative fixtures
  const neg = { ok: true, count: NEGATIVE_FIXTURES.length, results: [], failures: [] };
  for (const f of NEGATIVE_FIXTURES) {
    const r = validateContent(f.data, { type: f.type, catalog: f.useCatalog ? bag.catalog : undefined });
    const rules = r.errors.map((e) => e.rule_id);
    const missing = f.expect_rules.filter((x) => !rules.includes(x));
    const pass = !r.ok && missing.length === 0;
    neg.results.push({ id: f.id, type: f.type, expect_rules: f.expect_rules, got_rules: [...new Set(rules)], pass, note: f.note });
    if (!pass) { neg.ok = false; neg.failures.push({ id: f.id, missing, ok: r.ok, errors: r.errors.slice(0, 5) }); }
  }
  report.sections.negative = neg;
  // 5) 区域包（W1；真实 packs/areas/oz-XX.js）
  if (opts.noAreas) {
    report.sections.areas = { ok: true, skipped: true };
  } else {
    report.sections.areas = buildAreasSection({ requireAreas: opts.requireAreas === true });
  }
  // 5b) W2–W7 seat packs（文件表 + 已发现）与共享库种子
  if (opts.noSeats) {
    report.sections.seatPacks = { ok: true, skipped: true };
    report.sections.lib = { ok: true, skipped: true };
  } else {
    report.sections.seatPacks = await buildSeatSection({ requireSeats: opts.requireSeats === true });
    report.sections.lib = buildLibSection();
  }
  // 5c) W7：20c 扩展独立段（不计入 canonical 席数；--no-seats 时跳过）
  if (opts.noSeats) report.sections.ext20c = { ok: true, skipped: true };
  else report.sections.ext20c = await buildExt20Section({ requireSeats: opts.requireSeats === true });
  // 6) canonical hard structure
  if (opts.noCanonical) {
    report.sections.canonical = { ok: true, skipped: true };
  } else {
    let loaded = null; let note = null;
    try {
      if (!opts.forceFixture) {
        const p = opts.canonicalPath ? path.resolve(opts.canonicalPath) : CANONICAL_ENTRY;
        loaded = await tryImport(p);
        if (loaded) { loaded = { raw: loaded, source: 'canonical', sourcePath: p }; }
      }
    } catch (e) {
      if (e.code !== 'ENOENT_CANONICAL') throw e;
      if (opts.canonicalPath) {
        report.sections.canonical = { ok: false, source: 'none', errors: [{ rule_id: 'E-CANON-000', severity: 'error', path: '$', message: `指定的 canonical 不存在：${opts.canonicalPath}` }], warnings: [] };
        loaded = null;
      }
    }
    if (!report.sections.canonical && !loaded) {
      const raw = await tryImport(FIXTURE_ENTRY);
      loaded = { raw, source: 'fixture', sourcePath: FIXTURE_ENTRY, note: '真实 canonical 未落盘或不可用，canonical 段用工程夹具（非终稿名单）校验' };
    }
    if (loaded) {
      const v = validateCanonical(loaded.raw);
      report.sections.canonical = {
        ok: v.ok, source: loaded.source, sourcePath: loaded.sourcePath, note: loaded.note || null,
        counts: v.counts, errors: v.errors, warnings: v.warnings,
      };
    }
  }
  report.ok = !!(
    report.sections.termRegistry.ok && report.sections.gateAudit.ok && report.sections.positive.ok
    && report.sections.negative.ok && report.sections.canonical.ok && report.sections.areas.ok
    && report.sections.seatPacks.ok && report.sections.lib.ok
    && (!report.sections.ext20c || report.sections.ext20c.ok)
  );
  return report;
}

function formatText(r, quiet = false) {
  const L = [];
  const s = r.sections;
  L.push('《执国》v8.1 W0 内容 lint（lint-content）');
  L.push(`${s.termRegistry.ok ? 'PASS' : 'FAIL'} 术语注册表：${s.termRegistry.count} 条（A ${s.termRegistry.by_class.A} / B ${s.termRegistry.by_class.B} / C ${s.termRegistry.by_class.C}），errors ${s.termRegistry.errors.length}`);
  for (const e of s.termRegistry.errors.slice(0, 10)) L.push(`   ✗ ${e.rule_id} ${e.path} ${e.message}`);
  L.push(`${s.gateAudit.ok ? 'PASS' : 'FAIL'} can_generate_current 审计：${s.gateAudit.total} 项，失败 ${s.gateAudit.failed.length}`);
  for (const f of s.gateAudit.failed.slice(0, 10)) L.push(`   ✗ ${f.id}（期望 ok=${f.expect_ok}，实得 ${f.actual_ok}）${f.note || ''}`);
  L.push(`${s.positive.ok ? 'PASS' : 'FAIL'} 正例夹具：${s.positive.count} 个对象 ${s.positive.ok ? '0 error' : s.positive.errors.length + ' error'}（含引用完整性）`);
  if (!s.positive.ok) { for (const e of s.positive.errors.slice(0, 20)) L.push(`   ✗ ${e.rule_id} ${e.object || ''} ${e.path} ${e.message}`); }
  L.push(`${s.negative.ok ? 'PASS' : 'FAIL'} 反例夹具：${s.negative.count} 个，${s.negative.count - s.negative.failures.length} 个按期望报错`);
  for (const f of s.negative.failures) L.push(`   ✗ ${f.id} 期望 ${f.missing.join(',') || '非零错误'}；实得 ${f.ok ? '无错误通过' : f.errors.map((e) => e.rule_id).join(',')}`);
  if (!quiet) {
    for (const x of s.negative.results) L.push(`   - ${x.id} [${x.type}] expect ${x.expect_rules.join(',')} got ${x.got_rules.join(',')}${x.pass ? '' : '  <-- FAIL'}`);
  }
  if (s.areas.skipped) L.push('SKIP 区域包段（--no-areas）');
  else {
    const a = s.areas;
    L.push(`${a.ok ? 'PASS' : 'FAIL'} 区域包（W1，packs/areas）：${a.valid}/${a.expected} 有效，缺失 ${a.missing.length}，无效 ${a.invalid}，载入失败 ${a.loadErrors.length}；格 ${a.cells}（●${a.playableCells}/○${a.nonPlayableCells}），与 canonical COVERAGE 对账 ${a.coverage.matchingCells}/${a.coverage.canonicalCells}`);
    if (a.missing.length) L.push(`   ! 暂缺区包：${a.missing.join(', ')}${a.errors.some((e) => e.rule_id === 'E-PACK-MISSING') ? '' : '（记为缺口；--require-areas 强制 13/13）'}`);
    for (const e of a.errors.slice(0, 30)) L.push(`   ✗ [${e.areaId || '?'}] ${e.rule_id} ${e.path} ${e.message.slice(0, 180)}`);
    if (!quiet) {
      for (const [id, r] of Object.entries(a.reports || {})) L.push(`   - ${id} ${r.ok ? 'OK' : 'INVALID'}：${r.counts?.cells ?? 0} 格（●${r.counts?.playable ?? 0}），warnings ${r.warnings}${r.gaps?.length ? `，声明缺口 ${r.gaps.length}` : ''}`);
      for (const w of a.warnings.slice(0, 12)) L.push(`   ! [${w.areaId || '?'}] ${w.rule_id} ${w.path || ''}`);
    }
    const dg = a.declaredGaps || [];
    if (dg.length) L.push(`   区包声明的研究缺口 ${dg.length} 条（均为 writers 记录，非错误；见 packages gaps）`);
  }
  if (s.seatPacks && !s.seatPacks.skipped) {
    const sp = s.seatPacks;
    L.push(`${sp.ok ? 'PASS' : 'FAIL'} seat packs（W2/W3/W4/W5/W6/W7 批次，canonical ${sp.valid}/${sp.expected} of 120）：有效 ${sp.valid}/${sp.expected}，必做 ${sp.requiredPresent}/${sp.required}（W2 必选 ${sp.w2RequiredPresent}/${sp.w2Required} + W3 新 ${sp.w3Present}/${sp.w3Required} + W4 新 ${sp.w4Present}/${sp.w4Required} + W5 新 ${sp.w5Present}/${sp.w5Required} + W6 新 ${sp.w6Present}/${sp.w6Required} + W7 新 ${sp.w7Present}/${sp.w7Required}），可选 ${sp.optionalPresent}/${sp.optional}，缺失 ${sp.missing.length}，无效 ${sp.invalid}，载入失败 ${sp.loadErrors.length}`);
    if (sp.requiredMissing.length) L.push(`   ! 必做缺/未通过：${sp.requiredMissing.join(', ')}${sp.errors.some((e) => e.rule_id === 'E-PACK-MISSING') ? '' : '（记为缺口；--require-seats 强制 99 席）'}`);
    if (sp.w7Required) L.push(`   W7 入口可提且带 execution 的 policyTemplate（data 侧静态启发式）：${(sp.entryPolicySeats || []).length}/${sp.w7Required} 席${(sp.entryPolicyMissing || []).length ? '；待补：' + sp.entryPolicyMissing.join(', ') : ''}`);
    if (sp.w6Required) L.push(`   W6 入口可提且带 execution 的 policyTemplate（历史口径）：${(sp.entryPolicyW6Seats || []).length}/${sp.w6Required} 席`);
    if (sp.w5Required) L.push(`   W5 入口可提且带 execution 的 policyTemplate（历史口径）：${(sp.entryPolicyW5Seats || []).length}/${sp.w5Required} 席`);
    if (sp.w7Required && sp.w7Han) L.push(`   W7 篇幅（汉字数，目标 4–12k/席，不硬阻断）：${sp.w7Han.count}/${sp.w7Required} 席；范围 ${sp.w7Han.min}–${sp.w7Han.max}，均值 ${sp.w7Han.avg}${sp.w7Han.over.length ? '；超 12k：' + sp.w7Han.over.map((x) => x.split('.').pop()).join(', ') : ''}${sp.w7Han.under.length ? '；<4k：' + sp.w7Han.under.map((x) => x.split('.').pop()).join(', ') : ''}`);
    if (sp.w7Han && sp.w7Han.seats && sp.w7Han.seats.length) L.push(`   W7 汉字数：${sp.w7Han.seats.map((x) => `${x.seatId.split('.').pop()}=${x.hanCount}`).join(' ')}`);
    if (sp.w4Required) L.push(`   W4 入口可提且带 execution 的 policyTemplate（历史口径）：${(sp.entryPolicyW4Seats || []).length}/${sp.w4Required} 席`);
    if (sp.w6Required && sp.w6Han) L.push(`   W6 篇幅（汉字数，目标 4–12k/席，不硬阻断）：${sp.w6Han.count}/${sp.w6Required} 席；范围 ${sp.w6Han.min}–${sp.w6Han.max}，均值 ${sp.w6Han.avg}${sp.w6Han.over.length ? '；超 12k：' + sp.w6Han.over.map((x) => x.split('.').pop()).join(', ') : ''}${sp.w6Han.under.length ? '；<4k：' + sp.w6Han.under.map((x) => x.split('.').pop()).join(', ') : ''}`);
    if (sp.w6Han && sp.w6Han.seats && sp.w6Han.seats.length) L.push(`   W6 汉字数：${sp.w6Han.seats.map((x) => `${x.seatId.split('.').pop()}=${x.hanCount}`).join(' ')}`);
    for (const w of sp.warnings.filter((x) => x.rule_id === 'E-PACK-W46').slice(0, 20)) L.push(`   ! [${w.seatId || '?'}] E-PACK-W46 ${String(w.message).slice(0, 150)}`);
    for (const e of sp.errors.slice(0, 30)) L.push(`   ✗ [${e.seatId || '?'}] ${e.rule_id} ${e.path} ${String(e.message).slice(0, 180)}`);
    if (!quiet) {
      for (const [id, r] of Object.entries(sp.reports || {})) L.push(`   - ${id} ${r.status.toUpperCase()}${r.entryYear !== undefined ? ` entryYear=${r.entryYear}` : ''}${typeof r.hanCount === 'number' ? ` 汉字 ${r.hanCount}` : ''}${r.ok ? `：actor ${r.counts.actors || 0}/rel ${r.counts.relations || 0}/curr ${r.counts.currents || 0}/prog ${r.counts.programs || 0}/goal ${r.counts.goalClusters || 0}/clause ${r.counts.policies || 0}/obl ${r.counts.obligations || 0}/fact ${r.counts.facts || 0}` : ''}${r.errors ? `，errors ${r.errors}` : ''}`);
      for (const d of sp.discovered || []) L.push(`   + 发现额外席位文件：${d.file}`);
    }
  } else if (s.seatPacks && s.seatPacks.skipped) L.push('SKIP seat packs 段（--no-seats）');
  // W7：20c 扩展独立段（不混入 canonical 80/100/120）
  if (s.ext20c && s.ext20c.skipped) L.push('SKIP 20c 扩展段（--no-seats）');
  else if (s.ext20c) {
    const x = s.ext20c;
    L.push(`${x.ok ? 'PASS' : 'FAIL'} 20c 扩展（独立计数，不混入 canonical 80/100/120）：seed ${x.requiredPresent}/${x.required} 有效（已落盘 ${x.present}，无效 ${x.invalid}，缺失 ${x.missing.length}，载入失败 ${x.loadErrors.length}；规划 ${x.plannedCount} 席，预留未写 ${x.reservedMissing.length}）；真实节点 ${x.nodeIds.length}/3${x.missingNodeIds.length ? '（缺：' + x.missingNodeIds.join(', ') + '）' : ''}；真实事件 ${x.eventIds.length}；failureConditions ${x.failureConditionIds.length}`);
    if (x.requiredMissing.length) L.push(`   ! 20c 种子缺/未通过：${x.requiredMissing.join(', ')}${x.errors.some((e) => e.rule_id === 'E-EXT20-MISSING') ? '' : '（记为缺口；--require-seats 强制 seed 6/6）'}`);
    for (const e of x.errors.slice(0, 30)) L.push(`   ✗ [${e.seatId || '20c'}] ${e.rule_id} ${e.path} ${String(e.message).slice(0, 180)}`);
    for (const [id, r] of Object.entries(x.reports || {})) {
      if (r.status === 'missing') continue;
      L.push(`   - ${id} ${r.status.toUpperCase()} ${r.entryPeriod || ''}${r.entryYear !== undefined ? ' @' + r.entryYear : ''}${typeof r.hanCount === 'number' ? ' 汉字 ' + r.hanCount : ''}${r.entryPolicy ? ' entry=' + (r.entryPolicy.eligible || []).join(',') : ''}${r.errors ? '，errors ' + r.errors : ''}`);
    }
  }
  if (s.lib && !s.lib.skipped) {
    const lb = s.lib;
    L.push(`${lb.ok ? 'PASS' : 'FAIL'} 共享库种子（W2）：tradition ${lb.traditions}，formation_schema ${lb.formation}${lb.traditions === 0 && lb.formation === 0 ? '（未落盘，记 warning 缺口）' : ''}`);
    for (const e of (lb.errors || []).slice(0, 15)) L.push(`   ✗ ${e.rule_id} ${e.object || ''} ${e.path || ''} ${String(e.message).slice(0, 160)}`);
    if (!quiet) for (const w of (lb.warnings || []).slice(0, 6)) L.push(`   ! ${w.rule_id} ${String(w.message).slice(0, 130)}`);
  } else if (s.lib && s.lib.skipped) L.push('SKIP 共享库段（--no-seats）');
  if (s.canonical.skipped) L.push('SKIP canonical 段（--no-canonical）');
  else {
    const c = s.canonical;
    L.push(`${c.ok ? 'PASS' : 'FAIL'} canonical 硬结构（来源：${c.source || 'none'}${c.note ? '；' + c.note : ''}）`);
    if (c.counts) L.push(`   ${c.counts.auditRegions}/9 区·${c.counts.areas}/13 操作区·${c.counts.subregions}/54 次区域·${c.counts.bands}/6 档·${c.counts.entryPeriods}/10 入局年段·${c.counts.seats}/120 席（${c.counts.mainListSeats}+${c.counts.sameBatchSeats}）·${c.counts.networks}/14 网络·${c.counts.coverageCells} 格（${c.counts.playableCells}●/${c.counts.aiCells}○）·欧洲 ${c.counts.europeSeats}/120`);
    for (const e of (c.errors || []).slice(0, 20)) L.push(`   ✗ ${e.rule_id} ${e.message}`);
    for (const w of (c.warnings || []).slice(0, 8)) L.push(`   ! ${w.rule_id} ${w.message}`);
  }
  L.push('');
  L.push(r.ok ? '结论：lint 全部通过（W0 正例通过；反例按期望报错；不证明完整内容已写满/配额达标）。' : '结论：lint 失败（见上）。');
  return L.join('\n');
}

function parseArgs(argv) {
  const out = { json: false, fixture: false, canonical: null, noCanonical: false, noAreas: false, requireAreas: false, noSeats: false, requireSeats: false, quiet: false, help: false, targets: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--json') out.json = true;
    else if (a === '--fixture') out.fixture = true;
    else if (a === '--canonical') out.canonical = argv[++i];
    else if (a === '--no-canonical') out.noCanonical = true;
    else if (a === '--no-areas') out.noAreas = true;
    else if (a === '--require-areas') out.requireAreas = true;
    else if (a === '--no-seats') out.noSeats = true;
    else if (a === '--require-seats') out.requireSeats = true;
    else if (a === '--quiet' || a === '-q') out.quiet = true;
    else if (a === '--help' || a === '-h') out.help = true;
    else if (a.startsWith('-')) { console.error(`未知参数：${a}（--help 查看用法）`); process.exitCode = 2; return null; }
    else out.targets.push(a);
  }
  return out;
}

const HELP = `用法：
  node v8/tools/lint-content.mjs [--json] [--fixture] [--canonical path] [--no-canonical] [--no-areas] [--require-areas] [--no-seats] [--require-seats] [--quiet]
      运行全套：术语注册表 / can_generate_current 审计 / 正例夹具（须 0 error）/ 反例夹具（须命中期望规则）
                / 区域包（W1：真实 packs/areas/oz-01..13.js；缺包默认记缺口 warning，present 但校验失败报 error）
                / seat packs（W2：packs/seats/<seatId>.js 试点 10 席 + 已发现文件；validateSeatPack 完整校验；缺失默认 warning）
                / 共享库种子（traditions / formation，validateLibRegistry）
                / canonical 硬结构。
      --require-areas  区包缺失也视为失败（W1 收尾要求 13/13）；--no-areas 跳过区包段（只跑 W0 段）。
      --require-seats  W7 必做 99 席（W2 7 + W3 12 + W4 16 + W5 20 + W6 24 + W7 20）与 20c seed 6/6 缺失/未通过视为失败；--no-seats 跳过 seat packs、共享库与 20c 段。
  node v8/tools/lint-content.mjs <file.mjs> [<file2.mjs> ...]
      单独校验指定模块（export type + export data → 单对象；export default 数组 → bag；export default 对象 → 自动判型）。有 error 即 exit 1。
退出码：0 通过；1 有错误/反例未按期望报错；2 参数或加载错误。
说明：正例/反例夹具位于 v8/content-fixtures/，均为 W0 工程夹具（非内容正文）。`;

/** 校验单个模块文件（供 CLI target 模式与测试断言“负例非零退出”） */
export async function lintTargets(files) {
  const results = [];
  let ok = true;
  for (const f of files) {
    const p = path.resolve(f);
    try {
      const mod = await import(pathToFileURL(p).href);
      let r;
      if (typeof mod.type === 'string' && mod.data && typeof mod.data === 'object') {
        r = validateContent(mod.data, { type: mod.type });
      } else if (Array.isArray(mod.default)) {
        r = validateBag(mod.default, { checkRefs: true });
      } else if (mod.default && typeof mod.default === 'object') {
        r = validateContent(mod.default);
      } else {
        r = { ok: false, errors: [{ rule_id: 'E-STRUCT-000', severity: 'error', path: '$', message: '模块未导出可校验的 data/default 内容对象' }], warnings: [], type: null };
      }
      results.push({ file: f, ok: r.ok, type: r.type || null, errors: r.errors || [], warnings: r.warnings || [] });
      if (!r.ok) ok = false;
    } catch (e) {
      results.push({ file: f, ok: false, type: null, errors: [{ rule_id: 'E-LOAD', severity: 'error', path: '$', message: String(e && e.message || e) }], warnings: [] });
      ok = false;
    }
  }
  return { tool: 'v8-lint-content(targets)', ok, results };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args) return;
  if (args.help) { console.log(HELP); return; }
  if (args.targets.length) {
    const report = await lintTargets(args.targets);
    if (args.json) console.log(JSON.stringify(report, null, 2));
    else {
      for (const r of report.results) {
        console.log(`${r.ok ? 'PASS' : 'FAIL'} ${r.file} [${r.type || 'auto'}] errors=${r.errors.length}`);
        if (!args.quiet) for (const e of r.errors.slice(0, 15)) console.log(`   ✗ ${e.rule_id} ${e.path} ${e.message}`);
      }
      console.log(report.ok ? '结论：目标文件校验通过。' : '结论：目标文件校验失败（见上）。');
    }
    process.exitCode = report.ok ? 0 : 1;
    return;
  }
  const report = await runLint({ forceFixture: args.fixture, canonicalPath: args.canonical, noCanonical: args.noCanonical, noAreas: args.noAreas, requireAreas: args.requireAreas, noSeats: args.noSeats, requireSeats: args.requireSeats });
  if (args.json) console.log(JSON.stringify(report, null, 2));
  else console.log(formatText(report, args.quiet));
  process.exitCode = report.ok ? 0 : 1;
}

const IS_MAIN = process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;
if (IS_MAIN) main().catch((e) => { console.error(e && e.stack || e); process.exitCode = 1; });

export { UI_FORBIDDEN_DISPLAY_TERMS, PRE_ANNOUNCEMENT_PATTERN };
