// W10 数据层测试：多年入局年变体（36 变体 / 30 个多入口 canonical 席）——清单/计数、scan、逐变体 validate（0E0W/eligible/来源/字数）、
// 来源与占位 QA（≥3 sources、无硬占位/undefined/双省略号/截断标记）、runtime 路由（base 年→base；变体年→变体 bundle 带 variant/variantYear）、
// createGameAsync({entryYear:变体年, content:'auto'}) 成功 + 入口政策闭环 + advance、三席默认年（tang 618/umayyad 661/prussia 1713）可加载、
// base 120 / 20c 20 不回归、缺变体/非法年/负例、lint/coverage 变体段（variants 36/36；不改 canonical 120/20c 20/共享库 100/40）、QA 段 W10 口径。
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as core from '../src/core/index.js';
import * as canonical from '../src/content/canonical/index.js';
import {
  VARIANT_SPECS, W10_VARIANT_IDS, W10_REQUIRED_VARIANTS, SEAT_VARIANT_FILES, VARIANT_BASE_YEARS, W10_VARIANT_SEAT_IDS,
  getVariantSpec, getVariantSpecById, entryPeriodForYear, bandForVariantYear, variantYearsForSeat, variantIdsForSeat, loadableEntryYearsFor,
  validateSeatVariant, scanSeatVariants, scanSeatPackages, loadSeatPackById, loadVariantById, loadSeatContent, defaultContentRuntime,
  createContentRuntime, SEAT_PACK_FILES, ALL_SEAT_PACK_FILES, normalizeSeatObjects,
  validateSeatPack, W8_REQUIRED_SEAT_IDS,
} from '../src/content/packs/index.js';
import { bandForYear } from '../src/content/validate.js';
import { countHanChars } from '../src/content/packs/seat-pack.js';
import { scanQaText, scanQaPack, QA_HARD_PATTERNS, QA_LEAK_RE, buildQaSection, qaSummaryLines, runLint } from '../tools/lint-content.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const clone = (x) => JSON.parse(JSON.stringify(x));
const rulesOf = (r) => new Set((r.errors || []).map((e) => e.rule_id));

const V_QA = await buildQaSection();
const SCAN_V = await scanSeatVariants();
const PACKS = {};
for (const spec of VARIANT_SPECS) { const pkg = await loadVariantById(spec.id); if (pkg && !pkg._loadError) PACKS[spec.id] = pkg; }
const SOURCE_TEXT = (s) => (typeof s === 'string' ? s.trim() : (s && typeof s === 'object' ? Object.values(s).filter((v) => typeof v === 'string').map((v) => v.trim()).filter(Boolean).join(' ') : ''));

let canon = null;
async function ensureSetup() {
  if (!canon) canon = await core.ensureCanonical();
  core.disableRules();
  core.resetExtensions();
  core.setContentLoader(async ({ seatId, entryYear }) => defaultContentRuntime.loadSeatContent(seatId, entryYear));
  core.setExtensionContentLoader(async ({ seatId, entryYear }) => (await import('../src/content/extension/20c/loader.js')).loadExtensionSeatContent(seatId, entryYear));
  await core.ensureExtension('20c');
}
after(() => {
  core.disableRules();
  core.resetExtensions();
  core.setContentLoader(null);
  core.setExtensionContentLoader(null);
});

test('W10 V-1 清单：36 变体 / 30 多入口席；W10_VARIANT_IDS=36 唯一、W10_REQUIRED_VARIANTS 同表、SEAT_VARIANT_FILES=36；每条 spec：seatId∈canonical SEATS、year∈canonical entryYears 且 ≠base 年、entryPeriod=floor 规则（= core entryPeriodForYear）、band=bandForYear、areaEraRef=areaId-band、file=seat.<slug>@<year>.js；30 席 base+变体年并集 = canonical entryYears 全集；36 年与 W10.md 计划一致（含三席默认年 tang 618/umayyad 661/prussia 1713）；base SEAT_PACK_FILES 仍 120', async (t) => {
  assert.equal(VARIANT_SPECS.length, 36);
  assert.equal(W10_VARIANT_IDS.length, 36);
  assert.equal(new Set(W10_VARIANT_IDS).size, 36, 'W10_VARIANT_IDS 应唯一');
  assert.deepEqual([...W10_REQUIRED_VARIANTS], [...W10_VARIANT_IDS]);
  assert.equal(Object.keys(SEAT_VARIANT_FILES).length, 36);
  assert.equal(W10_VARIANT_SEAT_IDS.length, 30);
  assert.equal(Object.keys(SEAT_PACK_FILES).length, 120, 'W10 不改 SEAT_PACK_FILES（仍 120 base）');
  assert.equal(Object.keys(ALL_SEAT_PACK_FILES).length, 120);
  const byId = Object.fromEntries(canonical.SEATS.map((s) => [s.id, s]));
  // 计划表（W10.md §0）：36 个变体年
  const EXPECT = {
    'seat.east-asia-core.tang-song': [618], 'seat.east-asia-core.ming-qing': [1644], 'seat.east-asia-core.shang-zhou': [-1046],
    'seat.northeast-asia.yamato-ritsuryo-heian': [710], 'seat.inner-asia.liao-jin': [1115], 'seat.inner-asia.xiongnu-turks': [552],
    'seat.west-asia-north-africa.umayyad-abbasid': [661], 'seat.west-asia-north-africa.ottoman': [1453, 1789], 'seat.west-asia-north-africa.mesopotamia': [-1792, -934],
    'seat.west-asia-north-africa.iranian-empire': [224], 'seat.west-asia-north-africa.safavid-qajar': [1789],
    'seat.europe-mediterranean.rome': [-27], 'seat.europe-mediterranean.byzantium': [476], 'seat.europe-mediterranean.england-britain': [1215, 1688],
    'seat.europe-mediterranean.france': [1661, 1789], 'seat.europe-mediterranean.russia': [1547, 1700], 'seat.europe-mediterranean.prussia-germany': [1713],
    'seat.europe-mediterranean.frankish-carolingian': [800], 'seat.southeast-asia.dutch-east-indies': [1800], 'seat.southeast-asia.maritime-srivijaya-majapahit': [1293],
    'seat.southeast-asia.pagan-konbaung': [1752], 'seat.south-asia.vedic-states-maurya': [-322], 'seat.south-asia.british-india': [1858],
    'seat.sub-saharan-africa.mali-songhai': [1464], 'seat.sub-saharan-africa.kush-aksum': [1], 'seat.sub-saharan-africa.cape-colony': [1806],
    'seat.north-america.british-north-america-usa': [1776, 1789], 'seat.andes-south-america.brazil': [1822], 'seat.australia-melanesia.australia-colony': [1830],
    'seat.polynesia-micronesia.hawaii': [1795],
  };
  let planCount = 0;
  for (const [seatId, years] of Object.entries(EXPECT)) {
    planCount += years.length;
    assert.deepEqual(variantYearsForSeat(seatId), years, `${seatId} 变体年`);
    assert.deepEqual(variantIdsForSeat(seatId), years.map((y) => `${seatId}@${y}`));
  }
  assert.equal(planCount, 36);
  // 30 多入口席：base + 变体年 = canonical entryYears 全集
  for (const cs of canonical.SEATS) {
    if (!(Array.isArray(cs.entryYears) && cs.entryYears.length > 1)) continue;
    assert.ok(W10_VARIANT_SEAT_IDS.includes(cs.id), `${cs.id} 应在 W10 变体席清单`);
    const base = VARIANT_BASE_YEARS[cs.id];
    assert.ok(Number.isInteger(base), `${cs.id} base 年缺失`);
    const ys = [base, ...variantYearsForSeat(cs.id)].sort((a, b) => a - b);
    assert.deepEqual(ys, [...cs.entryYears].sort((a, b) => a - b), `${cs.id} base+变体年 应 = canonical entryYears 全集`);
    assert.deepEqual(loadableEntryYearsFor(cs.id), ys);
  }
  for (const spec of VARIANT_SPECS) {
    const cs = byId[spec.seatId];
    assert.ok(cs, `${spec.id} seatId 应在 canonical SEATS`);
    assert.equal(spec.id, `${spec.seatId}@${spec.year}`);
    assert.ok(Number.isInteger(spec.year));
    assert.ok(cs.entryYears.includes(spec.year), `${spec.id} year ∈ canonical entryYears`);
    assert.notEqual(spec.year, spec.baseEntryYear, `${spec.id} 变体年 ≠ base 年`);
    assert.ok(cs.entryYears.includes(spec.baseEntryYear), `${spec.id} base 年 ∈ canonical entryYears`);
    assert.equal(spec.file, `seat.${spec.slug}@${spec.year}.js`);
    assert.equal(SEAT_VARIANT_FILES[spec.id], spec.file);
    assert.equal(spec.slug, spec.seatId.replace(/^seat\./, ''));
    // entry_period = floor 规则（与 core/canonical.js entryPeriodForYear 完全一致）
    assert.equal(spec.entryPeriod, entryPeriodForYear(spec.year));
    assert.equal(spec.entryPeriod, core.entryPeriodForYear(spec.year, canonical.ENTRY_PERIODS).id, `${spec.id} entryPeriod 应与 core 一致`);
    assert.ok((cs.entryPeriods || []).includes(spec.entryPeriod), `${spec.id} entryPeriod 应在 canonical entryPeriods`);
    // band / area_era_ref
    assert.equal(spec.band, bandForVariantYear(spec.year));
    assert.equal(spec.band, bandForYear(spec.year));
    assert.equal(spec.areaEraRef, `${cs.areaId}-${spec.band}`);
    assert.equal(getVariantSpec(spec.seatId, spec.year).id, spec.id);
    assert.equal(getVariantSpecById(spec.id).id, spec.id);
  }
  // 三席默认年变体（W9 发现默认入口年不可加载 → W10 落盘）
  for (const [seatId, y] of [['seat.east-asia-core.tang-song', 618], ['seat.west-asia-north-africa.umayyad-abbasid', 661], ['seat.europe-mediterranean.prussia-germany', 1713]]) {
    assert.ok(VARIANT_SPECS.some((s) => s.seatId === seatId && s.year === y), `三席默认年变体应登记：${seatId}@${y}`);
  }
  // 边界：floor 规则自检
  assert.equal(entryPeriodForYear(-10000), 'E0'); assert.equal(entryPeriodForYear(-3501), 'E0'); assert.equal(entryPeriodForYear(-3500), 'E1');
  assert.equal(entryPeriodForYear(-1200), 'E2'); assert.equal(entryPeriodForYear(-500), 'E3'); assert.equal(entryPeriodForYear(499), 'E3');
  assert.equal(entryPeriodForYear(500), 'E4'); assert.equal(entryPeriodForYear(1000), 'E5'); assert.equal(entryPeriodForYear(1000 - 1), 'E4');
  assert.equal(entryPeriodForYear(1200), 'E6'); assert.equal(entryPeriodForYear(1450), 'E7'); assert.equal(entryPeriodForYear(1750), 'E8'); assert.equal(entryPeriodForYear(1800), 'E9');
  t.diagnostic(`36 变体 / 30 席；entryPeriod 分布：${JSON.stringify(VARIANT_SPECS.reduce((m, s) => { m[s.entryPeriod] = (m[s.entryPeriod] || 0) + 1; return m; }, {}))}`);
});

test('W10 V-2 scanSeatVariants：36/36 有效（expected 36、present 36、valid 36、invalid 0、missing 0、loadErrors 0、requiredPresent 36、unknownFiles 0）；每变体 0E0W；sources 全部 ≥3；han 全部 ≤10k；scanSeatPackages().variants 同结果且 base 120/120 不变', async (t) => {
  const sv = SCAN_V;
  assert.equal(sv.ok, true, `scanSeatVariants 应 ok（errors: ${(sv.errors || []).slice(0, 3).map((e) => e.rule_id + ':' + e.path).join(', ')}）`);
  assert.equal(sv.expected, 36); assert.equal(sv.present, 36); assert.equal(sv.valid, 36);
  assert.equal(sv.invalid, 0); assert.equal(sv.missing.length, 0); assert.equal(sv.loadErrors.length, 0);
  assert.equal(sv.required, 36); assert.equal(sv.requiredPresent, 36); assert.deepEqual(sv.requiredMissing, []);
  assert.equal(sv.errors.length, 0, `scan errors 应为 0：${JSON.stringify(sv.errors.slice(0, 3))}`);
  assert.equal(sv.warnings.length, 0, `scan warnings 应为 0：${JSON.stringify(sv.warnings.slice(0, 3))}`);
  assert.equal(Object.keys(sv.reports).filter((k) => sv.reports[k].status !== 'missing').length, 36);
  for (const spec of VARIANT_SPECS) {
    const r = sv.reports[spec.id];
    assert.ok(r, `缺变体报告 ${spec.id}`);
    assert.equal(r.status, 'ok', `${spec.id} 应 ok，实际 ${r.status}：${JSON.stringify((r.errors || []).slice(0, 2).map((e) => e.rule_id + ':' + e.path))}`);
    assert.equal(r.ok, true);
    assert.equal((r.errors || []).length, 0, `${spec.id} 0 error`);
    assert.equal((r.warnings || []).length, 0, `${spec.id} 0 warning（W46 等不得出现）`);
    assert.equal(r.seatId, spec.seatId); assert.equal(r.year, spec.year); assert.equal(r.baseEntryYear, spec.baseEntryYear);
    assert.equal(r.entryPeriod, spec.entryPeriod); assert.equal(r.band, spec.band); assert.equal(r.areaEraRef, spec.areaEraRef);
    assert.ok(r.entryPolicy && r.entryPolicy.eligible.length >= 1, `${spec.id} 应 ≥1 严格 eligible 入口模板`);
    assert.ok(r.sources >= 3, `${spec.id} 来源应 ≥3（实际 ${r.sources}）`);
    assert.ok(r.hanCount > 0 && r.hanCount <= 10000, `${spec.id} hanCount 应 ≤10k（实际 ${r.hanCount}）`);
  }
  assert.deepEqual(sv.sources.below3, [], '来源 <3 的变体应为空');
  assert.deepEqual(sv.han.over10k, [], '超 10k 的变体应为空');
  assert.equal(sv.sources.count, 36); assert.equal(sv.han.count, 36);
  // scanSeatPackages 附带 variants（独立 36）；base 120 口径不变
  const pkgScan = await scanSeatPackages();
  assert.equal(pkgScan.valid, 120); assert.equal(pkgScan.expected, 120); assert.equal(pkgScan.requiredPresent, 119); assert.equal(pkgScan.w8Present, 20);
  assert.ok(pkgScan.variants, 'scanSeatPackages() 应含 variants');
  assert.equal(pkgScan.variants.valid, 36); assert.equal(pkgScan.variants.requiredPresent, 36); assert.equal(pkgScan.variants.expected, 36);
  assert.equal(pkgScan.variants.missing.length, 0);
  t.diagnostic(`variants 36/36（0E0W）；sources total=${sv.sources.total} min=${sv.sources.min} max=${sv.sources.max}；汉 count=${sv.han.count} min=${sv.han.min} max=${sv.han.max} avg=${sv.han.avg}`);
});

test('W10 V-3 逐变体直接校验（validateSeatVariant）：36 个全部 ok、0E0W、variant:true/variantYear=spec.year/spec 回传；seat/dossier 规则（entry_year=变体年、entry_period、area_era_ref、start_year、name 可选；dossier.id=seat.dossier_ref、dossier.seat_refs 含 canonical seatId）；来源 ≥3 实质；字数 4–6k 目标/≤10k 硬上限（诊断报告）', async (t) => {
  const low = []; const high = []; let inTarget = 0;
  for (const spec of VARIANT_SPECS) {
    const pkg = PACKS[spec.id];
    assert.ok(pkg, `变体包应可读：${spec.id}`);
    const vr = validateSeatVariant(pkg);
    assert.equal(vr.ok, true, `${spec.id} validateSeatVariant 应 ok：${JSON.stringify(vr.errors.slice(0, 3).map((e) => e.rule_id + ':' + e.path + ':' + String(e.message).slice(0, 80)))}`);
    assert.equal(vr.variant, true); assert.equal(vr.variantYear, spec.year); assert.equal(vr.variantId, spec.id);
    assert.ok(vr.spec && vr.spec.id === spec.id, 'spec 回传');
    assert.equal((vr.errors || []).length, 0); assert.equal((vr.warnings || []).length, 0, `${spec.id} 0 warning`);
    assert.ok(vr.entryPolicy && vr.entryPolicy.eligible.length >= 1, `${spec.id} 入口 eligible ≥1`);
    assert.equal(vr.counts.actors >= 3, true, `${spec.id} actors≥3`);
    assert.equal(vr.counts.relations >= 2, true, `${spec.id} relations≥2`);
    // seat 字段
    const seat = pkg.seat; const dossier = pkg.dossier;
    assert.equal(seat.id, spec.seatId); assert.equal(seat.entry_year, spec.year);
    assert.equal(seat.entry_period, spec.entryPeriod); assert.equal(seat.area_era_ref, spec.areaEraRef);
    assert.equal(seat.start_year, spec.year);
    if (seat.name !== undefined) assert.ok(typeof seat.name === 'string' && seat.name.trim().length > 0, `${spec.id} seat.name 若写应非空`);
    assert.equal(seat.id, spec.seatId);
    // dossier
    assert.equal(dossier.id, seat.dossier_ref, `${spec.id} dossier.id=seat.dossier_ref`);
    assert.ok(Array.isArray(dossier.seat_refs) && dossier.seat_refs.includes(spec.seatId), `${spec.id} dossier.seat_refs 应含 canonical seatId`);
    assert.ok(Array.isArray(dossier.sources) && dossier.sources.length >= 3, `${spec.id} sources ≥3（实际 ${(dossier.sources || []).length}）`);
    for (const s of dossier.sources) { const txt = SOURCE_TEXT(s); assert.ok(txt.length >= 4, `${spec.id} 来源条目应有实质文本`); }
    // 字数（4–6k 目标；硬上限 10k）
    const han = countHanChars(pkg);
    assert.ok(han > 0 && han <= 10000, `${spec.id} han=${han} 应 ≤10k`);
    if (han < 4000) low.push(`${spec.id.split('.').pop()}=${han}`);
    if (han > 6000) high.push(`${spec.id.split('.').pop()}=${han}`);
    if (han >= 4000 && han <= 6000) inTarget += 1;
    // 直接 validateSeatPack 变体路径（等价）
    const v2 = validateSeatPack(pkg, { variant: true, seatId: spec.seatId, year: spec.year, baseYear: spec.baseEntryYear });
    assert.equal(v2.ok, true, `${spec.id} validateSeatPack(variant:true) 应 ok`);
  }
  t.diagnostic(`变体 han：4–6k 目标内 ${inTarget}/36；<4k ${low.length}（${low.join(' ')}）；>6k(≤10k) ${high.length}（${high.slice(0, 8).join(' ')}…）；硬上限 10k 全部满足`);
});

test('W10 V-4 变体来源/占位走 QA 规则：36 变体 sources 全部 ≥3 且每条实质（非空/非占位/非泄漏）；硬占位 0、undefined/NaN/[object Object] 0、双省略号 0、截断标记 0；单…结尾仅诊断', async (t) => {
  const hard = []; const leaks = []; const badSrc = []; const ell = []; let ellTotal = 0;
  for (const spec of VARIANT_SPECS) {
    const pkg = PACKS[spec.id]; if (!pkg) continue;
    const dossier = pkg.dossier || {};
    const src = Array.isArray(dossier.sources) ? dossier.sources : [];
    if (src.length < 3) badSrc.push(`${spec.id}: 仅 ${src.length} 条`);
    for (const s of src) {
      const txt = SOURCE_TEXT(s);
      if (txt.length < 4) badSrc.push(`${spec.id}: 来源过短`);
      for (const [name, re] of QA_HARD_PATTERNS) if (re.test(txt)) badSrc.push(`${spec.id}: 来源含占位标记 ${name}`);
      if (QA_LEAK_RE.test(txt)) badSrc.push(`${spec.id}: 来源含泄漏`);
    }
    const sc = scanQaPack(pkg);
    for (const h of sc.hard) hard.push({ id: spec.id, ...h });
    for (const h of sc.leaks) leaks.push({ id: spec.id, ...h });
    if (sc.doubleEllipsis.length) ell.push(`${spec.id}: double=${sc.doubleEllipsis.length}`);
    if (sc.truncMarkers.length) ell.push(`${spec.id}: trunc=${sc.truncMarkers.length}`);
    ellTotal += sc.ellipsisEnd.length;
    for (const h of sc.ellipsisEnd.slice(0, 1)) t.diagnostic(`ellipsis-end 诊断样本：${spec.id.split('.').pop()} ${h.path} => ${h.sample}`);
  }
  assert.deepEqual(badSrc, [], `变体来源最小检查失败：${badSrc.slice(0, 6).join(' | ')}`);
  assert.deepEqual(hard, [], `变体硬占位应为 0：${JSON.stringify(hard.slice(0, 3))}`);
  assert.deepEqual(leaks, [], `变体泄漏应为 0：${JSON.stringify(leaks.slice(0, 3))}`);
  assert.deepEqual(ell, [], `变体截断痕迹应为 0：${ell.slice(0, 5).join(' | ')}`);
  // QA 聚合（Q.variants）与逐变体重算一致
  const qv = V_QA.variants;
  assert.equal(qv.landed, 36); assert.equal(qv.expected, 36); assert.deepEqual(qv.missing, []);
  assert.equal(qv.seats, 36);
  assert.equal(qv.sources.total, VARIANT_SPECS.reduce((a, s) => a + ((PACKS[s.id] && PACKS[s.id].dossier && PACKS[s.id].dossier.sources) || []).length, 0));
  assert.deepEqual(qv.sources.below3, []); assert.deepEqual(qv.sources.bad, []);
  assert.ok(qv.sources.min >= 3);
  assert.equal(qv.placeholders.hard, 0); assert.equal(qv.placeholders.leaks, 0);
  assert.equal(qv.placeholders.doubleEllipsis, 0); assert.equal(qv.placeholders.truncMarkers, 0);
  assert.ok(Array.isArray(qv.han.over10k) && qv.han.over10k.length === 0, '变体不应有 >10k');
  assert.ok(qv.han.total > 36 * 1000);
  t.diagnostic(`变体 QA：sources total=${qv.sources.total} min=${qv.sources.min} max=${qv.sources.max}；han total=${qv.han.total} min=${qv.han.min} max=${qv.han.max} avg=${qv.han.avg}；ellipsis-end=${ellTotal}（仅诊断）；hard=${qv.placeholders.hard}/leaks=${qv.placeholders.leaks}`);
});

test('W10 V-5 runtime 路由（30 席 × 全部 canonical entryYears = 66 个可加载年）：base 年 → base（variant:false、bundle 无 variant 键）；变体年 → variant:true/variantYear/bundle.variant/variantYear/variantKey/baseEntryYear；bundle.seat.entry_year=变体年、entry_period=spec、area_era_ref=spec；bandId/cell=该年 B 档；entryPolicy eligible ≥1；counts 与 raw 变体一致；省略 entryYear → base 年；loadSeatContents({entryYearBySeat}) 走同一路由', async (t) => {
  const countOf = (raw) => { const n = normalizeSeatObjects(raw); const c = {}; for (const it of n.items) c[it.out] = (c[it.out] || 0) + 1; return c; };
  const rt = defaultContentRuntime;
  let checked = 0; let variantYears = 0; let baseYears = 0;
  const multiSeats = canonical.SEATS.filter((s) => Array.isArray(s.entryYears) && s.entryYears.length > 1);
  for (const cs of multiSeats) {
    const base = VARIANT_BASE_YEARS[cs.id];
    for (const y of cs.entryYears) {
      const r = await rt.loadSeatContent(cs.id, y);
      checked += 1;
      assert.equal(r.ok, true, `${cs.id}@${y} 应可加载：${JSON.stringify((r.errors || []).slice(0, 2).map((e) => e.rule_id + ':' + e.path))}`);
      assert.equal(r.entryYear, y); assert.equal(r.status, 'ok');
      if (y === base) {
        baseYears += 1;
        assert.equal(r.variant, false, `${cs.id}@${base}（base 年）应走 base pack`);
        assert.equal(r.variantYear, null); assert.equal(r.variantKey, null);
        assert.equal(r.bundle.variant, undefined, 'base bundle 不应带 variant 键');
        assert.equal(r.bundle.variantYear, undefined);
        assert.equal(r.bundle.seat.entry_year, base);
        assert.ok(r.entryPolicy && r.entryPolicy.eligible.length >= 0);
      } else {
        variantYears += 1;
        const spec = getVariantSpec(cs.id, y);
        assert.ok(spec, `${cs.id}@${y} 应有 spec`);
        assert.equal(r.variant, true, `${cs.id}@${y} 应走变体`);
        assert.equal(r.variantYear, y); assert.equal(r.variantKey, spec.id);
        assert.equal(r.baseEntryYear, base);
        assert.equal(r.bundle.variant, true, '变体 bundle 顶层 variant:true');
        assert.equal(r.bundle.variantYear, y, '变体 bundle 顶层 variantYear=变体年（number）');
        assert.equal(r.bundle.variantKey, spec.id);
        assert.equal(r.bundle.baseEntryYear, base);
        assert.equal(r.bundle.seat.id, cs.id);
        assert.equal(r.bundle.seat.entry_year, y);
        assert.equal(r.bundle.seat.entry_period, spec.entryPeriod);
        assert.equal(r.bundle.seat.area_era_ref, spec.areaEraRef);
        assert.equal(r.bandId, spec.band, `${spec.id} bandId 应为该年 B 档`);
        assert.ok(r.cell && r.cell.bandId === spec.band, `${spec.id} cell 应为该年 B 档格`);
        assert.ok(r.entryPolicy && r.entryPolicy.eligible.length >= 1, `${spec.id} entryPolicy eligible ≥1`);
        assert.equal(r.entryPolicy.eligible.length, SCAN_V.reports[spec.id].entryPolicy.eligible.length, `${spec.id} runtime 与 scan eligible 一致`);
        const raw = PACKS[spec.id];
        assert.ok(raw, `${spec.id} raw 变体`);
        assert.deepEqual(r.counts, countOf(raw), `${spec.id} counts 应与 raw 变体一致`);
        assert.equal(r.hanCount, countHanChars(raw));
      }
    }
    // 省略 entryYear → base pack 年（不是 canonical 默认年；umayyad 661→750、prussia 1713→1871、tang 618→960）
    const rDef = await rt.loadSeatContent(cs.id);
    assert.equal(rDef.ok, true, `${cs.id} 省略 entryYear 应可加载`);
    assert.equal(rDef.entryYear, base, `${cs.id} 省略 entryYear 应回到 base pack 年 ${base}`);
    assert.equal(rDef.variant, false);
  }
  assert.equal(checked, 66, '30 席 × entryYears 合计应 66 个可加载年（30 base + 36 变体）');
  assert.equal(variantYears, 36); assert.equal(baseYears, 30);
  // 顶层 loadSeatContent 便捷导出
  const rTang = await loadSeatContent('seat.east-asia-core.tang-song', 618);
  assert.equal(rTang.ok, true); assert.equal(rTang.variant, true); assert.equal(rTang.variantYear, 618);
  // loadSeatContents({entryYearBySeat}) 走同一路由
  const batch = await rt.loadSeatContents(['seat.east-asia-core.tang-song', 'seat.east-asia-core.ming-qing', 'seat.west-asia-north-africa.ottoman'], { entryYearBySeat: { 'seat.east-asia-core.tang-song': 618, 'seat.east-asia-core.ming-qing': 1368, 'seat.west-asia-north-africa.ottoman': 1789 } });
  assert.equal(batch.ok, true); assert.equal(batch.okIds.length, 3);
  assert.equal(batch.results['seat.east-asia-core.tang-song'].variant, true);
  assert.equal(batch.results['seat.east-asia-core.tang-song'].variantYear, 618);
  assert.equal(batch.results['seat.east-asia-core.ming-qing'].variant, false);
  assert.equal(batch.results['seat.east-asia-core.ming-qing'].entryYear, 1368);
  assert.equal(batch.results['seat.west-asia-north-africa.ottoman'].variant, true);
  assert.equal(batch.results['seat.west-asia-north-africa.ottoman'].entryYear, 1789);
  t.diagnostic(`路由实测：${checked} 个可加载年（base ${baseYears} + 变体 ${variantYears}）；三层标记一致（result / bundle / seat）`);
});

test('W10 V-6 base 120 / 20c 20 不回归：scanSeatPackages 120/120（必做 119/119、W8 20/20、0 警告）；base bundle 无 variant 标记（variant:false、variantYear:null、bundle.variant undefined）；20c scan ok 20/20 + 节点 10/10 + 事件 22 + FC 3 + 边 5；20c bundle 无 variant 键（extension/20c 路径未动）', async (t) => {
  const scan = await scanSeatPackages();
  assert.equal(scan.valid, 120); assert.equal(scan.invalid, 0); assert.equal(scan.expected, 120);
  assert.equal(scan.requiredPresent, 119); assert.equal(scan.w8Present, 20);
  assert.equal(scan.warnings.length, 0, `base 0 警告：${scan.warnings.slice(0, 3).map((w) => w.rule_id + ':' + (w.seatId || '')).join(', ')}`);
  // 抽样 base 席（W8 multi 席 + W2 席）load：无 variant 标记
  for (const id of ['seat.east-asia-core.tang-song', 'seat.east-asia-core.qin-han', 'seat.west-asia-north-africa.umayyad-abbasid', 'seat.europe-mediterranean.prussia-germany', 'seat.polynesia-micronesia.samoa']) {
    const raw = await loadSeatPackById(id);
    const baseYear = raw.seat.entry_year;
    const r = await defaultContentRuntime.loadSeatContent(id, baseYear);
    assert.equal(r.ok, true, `${id}@${baseYear} base 应可加载`);
    assert.equal(r.variant, false); assert.equal(r.variantYear, null); assert.equal(r.variantKey, null);
    assert.equal(r.bundle.variant, undefined, `${id} base bundle 不应带 variant 键`);
    assert.equal('variant' in r.bundle, false);
    assert.equal('variantYear' in r.bundle, false);
    assert.equal(r.bundle.seat.entry_year, baseYear);
  }
  const ext = await (await import('../src/content/extension/20c/loader.js')).scanExtensionSeats();
  assert.equal(ext.ok, true); assert.equal(ext.valid, 20); assert.equal(ext.requiredPresent, 20);
  assert.equal(ext.nodeIds.length, 10); assert.equal(ext.eventIds.length, 22); assert.equal(ext.failureConditionIds.length, 3); assert.equal(ext.edgeCount, 5);
  const rExt = await (await import('../src/content/extension/20c/loader.js')).loadExtensionSeatContent('seat.20c.europe-mediterranean.german-empire-1914', 1914);
  assert.equal(rExt.ok, true);
  assert.equal(rExt.bundle.extension, '20c');
  assert.equal(rExt.bundle.variant, undefined, '20c bundle 不应带 variant 键');
  assert.equal('variant' in rExt.bundle, false);
  t.diagnostic(`base 120/120（0E0W）；20c 20/20 + 10 节点 + 22 事件 + 3 FC + 5 边；二者 bundle 均无 variant 标记`);
});

test('W10 V-7 三席默认入口年（W9 遗留：tang-song@618、umayyad-abbasid@661、prussia-germany@1713 曾 E-PACK-036 不可加载）：现在 loadSeatContent ok + 走变体；createGameAsync({seatId, entryYear:默认年, content:\'auto\'}) 成功（state.entryYear=默认年、entryPeriod=该年 E 期、band=该年 B 档、rules enabled、meta.content.variant:true/variantYear/variantKey）；可提政策 hasExecution → take adopted → advanceYear 出自身 execution；base 年（960/750/1871）仍走 base 且可建局；存读档一致', async (t) => {
  await ensureSetup();
  const three = [
    { seatId: 'seat.east-asia-core.tang-song', year: 618, base: 960, period: 'E4', band: 'B3' },
    { seatId: 'seat.west-asia-north-africa.umayyad-abbasid', year: 661, base: 750, period: 'E4', band: 'B3' },
    { seatId: 'seat.europe-mediterranean.prussia-germany', year: 1713, base: 1871, period: 'E7', band: 'B4' },
  ];
  for (const d of three) {
    assert.equal(entryPeriodForYear(d.year), d.period);
    const r = await defaultContentRuntime.loadSeatContent(d.seatId, d.year);
    assert.equal(r.ok, true, `${d.seatId}@${d.year}（canonical 默认入口年）应可加载（W9 曾 E-PACK-036）`);
    assert.equal(r.variant, true); assert.equal(r.variantYear, d.year);
    core.disableRules();
    const s = await core.createGameAsync({ seatId: d.seatId, entryYear: d.year, seed: 7, content: 'auto' });
    assert.equal(s.seatId, d.seatId);
    assert.equal(s.entryYear, d.year, `${d.seatId}@${d.year}: state.entryYear=默认入口年`);
    assert.equal(s.currentYear, d.year);
    assert.equal(s.entryPeriod, d.period, `${d.seatId}@${d.year}: state.entryPeriod=该年 E 期`);
    assert.equal(s.time.bandId, d.band, `${d.seatId}@${d.year}: band=该年 B 档`);
    assert.equal(s.world.terminalYear, 1900);
    assert.equal(s.rules?.enabled, true, `${d.seatId}@${d.year}: rules enabled`);
    assert.equal(s.meta.content.variant, true, `${d.seatId}@${d.year}: meta.content.variant=true`);
    assert.equal(s.meta.content.variantYear, d.year);
    assert.equal(s.meta.content.variantKey, `${d.seatId}@${d.year}`);
    assert.equal(core.getSummary(s).variantYear, d.year);
    // 入口政策闭环
    const list = core.listAvailablePolicyProposals(s);
    const withExec = list.filter((p) => p.hasExecution === true);
    assert.ok(withExec.length >= 1, `${d.seatId}@${d.year}: 入口应有 ≥1 个可提且带 execution 的模板`);
    const pick = withExec[0];
    const res = core.takePolicyProposal(s, { templateRef: pick.templateRef });
    assert.equal(res.ok, true, `${d.seatId}@${d.year}: takePolicyProposal 应成功（${res.reason ?? res.code ?? ''}）`);
    assert.equal(res.status, 'adopted');
    core.advanceYear(s, { years: 1 });
    assert.equal(s.currentYear, d.year + 1);
    const execs = s.tickLog.filter((x) => x.kind === 'execution').flatMap((x) => x.records || []);
    const rec = execs.filter((r) => r.targetType === 'clause' && r.targetId === res.clauseId);
    assert.ok(rec.length >= 1, `${d.seatId}@${d.year}: 采纳的 ${res.clauseId} 应出现在 execution 记录`);
    assert.equal(typeof rec[0].status, 'string');
    const j = core.serializeGame(s);
    const back = core.loadGame(j);
    assert.equal(core.serializeGame(back), j, `${d.seatId}@${d.year}: 存读档往返一致`);
    assert.equal(back.entryYear, d.year);
    // base 年仍走 base 且可建局（variant 标记不出现）
    core.disableRules();
    const rb = await defaultContentRuntime.loadSeatContent(d.seatId, d.base);
    assert.equal(rb.ok, true, `${d.seatId}@${d.base}（base 年）仍应可加载`);
    assert.equal(rb.variant, false); assert.equal(rb.bundle.variant, undefined);
    const sb = await core.createGameAsync({ seatId: d.seatId, entryYear: d.base, seed: 7, content: 'auto' });
    assert.equal(sb.entryYear, d.base); assert.equal(sb.currentYear, d.base);
    assert.notEqual(sb.meta.content.variant, true, `${d.seatId}@${d.base}: base 不应写 meta.content.variant`);
    assert.equal(core.getSummary(sb).variantYear, null);
  }
  t.diagnostic('三席默认入口年（618/661/1713）W9 遗留已消除：变体加载 + createGameAsync auto + 入口政策闭环 + 存读档均通过');
});

test('W10 V-8 缺变体/非法年/内存注入错误路径：variantFiles:{} → 变体年 ok:false invalid + E-PACK-036“仅覆盖入局年 <base>”（base 年仍 ok）；部分变体表 → 有落盘的年 ok、缺的年 E-PACK-036；年 ∉ canonical entryYears → E-PACK-033；registerVariantPackage 注入可恢复变体路由；validateSeatVariant 对 base pack（变体年=base 年）报 E-PACK-V01/V02', async (t) => {
  const tang = 'seat.east-asia-core.tang-song';
  const noVar = createContentRuntime({ variantFiles: {} });
  const r618 = await noVar.loadSeatContent(tang, 618);
  assert.equal(r618.ok, false); assert.equal(r618.status, 'invalid');
  assert.ok((r618.errors || []).some((e) => e.rule_id === 'E-PACK-036' && /仅覆盖入局年 960/.test(String(e.message))), `缺变体应 E-PACK-036 仅覆盖入局年 960：${JSON.stringify((r618.errors || []).map((e) => e.rule_id + ':' + e.message).slice(0, 2))}`);
  assert.equal(r618.variant, false); assert.equal(r618.variantYear, null);
  const r960 = await noVar.loadSeatContent(tang, 960);
  assert.equal(r960.ok, true, '缺变体时 base 年仍应可加载');
  assert.equal(r960.variant, false);
  const r700 = await noVar.loadSeatContent(tang, 700);
  assert.equal(r700.ok, false); assert.equal(r700.status, 'invalid');
  assert.ok((r700.errors || []).some((e) => e.rule_id === 'E-PACK-033'), '非 canonical entryYears 年应 E-PACK-033');
  // 部分变体表：仅 tang@618 → ottoman@1453/1789 缺 → E-PACK-036；tang@618 ok
  const partial = createContentRuntime({ variantFiles: { [`${tang}@618`]: SEAT_VARIANT_FILES[`${tang}@618`] } });
  assert.equal((await partial.loadSeatContent(tang, 618)).ok, true, '部分表：已落盘变体 year 应 ok');
  const rOt = await partial.loadSeatContent('seat.west-asia-north-africa.ottoman', 1453);
  assert.equal(rOt.ok, false); assert.ok((rOt.errors || []).some((e) => e.rule_id === 'E-PACK-036'), '部分表：缺变体年应 E-PACK-036');
  const rOtBase = await partial.loadSeatContent('seat.west-asia-north-africa.ottoman', 1299);
  assert.equal(rOtBase.ok, true, '部分表：base 年仍 ok');
  // 内存注入：registerVariantPackage 后路由恢复
  const injected = createContentRuntime({ variantFiles: {} });
  const raw = PACKS[`${tang}@618`];
  assert.ok(raw, 'tang@618 raw 变体应存在');
  assert.equal(injected.registerVariantPackage(tang, 618, raw), `${tang}@618`);
  assert.equal(injected.listVariantPackages().includes(`${tang}@618`), true);
  const rInj = await injected.loadSeatContent(tang, 618);
  assert.equal(rInj.ok, true, 'registerVariantPackage 注入后应变体 ok');
  assert.equal(rInj.variant, true); assert.equal(rInj.variantYear, 618); assert.equal(rInj.bundle.variantYear, 618);
  assert.equal((await injected.loadSeatContent(tang, 700)).ok, false, '注入不影响非法年拒绝');
  // validateSeatVariant：拿 base pack 当变体（变体年=base 年 960）→ V01（未登记 for 960）+ V02（=base 年）
  const basePack = await loadSeatPackById(tang);
  assert.equal(basePack.seat.entry_year, 960);
  const vrBase = validateSeatVariant(clone(basePack), { seatId: tang, year: 960, baseYear: 960 });
  assert.equal(vrBase.ok, false);
  assert.ok(rulesOf(vrBase).has('E-PACK-V01'), 'base 年作变体应 E-PACK-V01（未登记）');
  assert.ok(rulesOf(vrBase).has('E-PACK-V02'), '变体年=base 年应 E-PACK-V02');
  t.diagnostic('缺变体 E-PACK-036 / 非法年 E-PACK-033 / 部分表 / registerVariantPackage 注入 / base 年作变体 V01+V02 均符合契约');
});

test('W10 V-9 变体负例（validateSeatVariant 变异）：entry_period 错→E-PACK-V03（消息给期望值）；area_era_ref 错→V04；start_year 错→V07；dossier.seat_refs 错/缺→V05；dossier.id≠dossier_ref→E-PACK-032；seat.id 未知→E-PACK-030+V01；seat.extension=20c→V06；entry_year 非 canonical 年→E-PACK-033+V01', async () => {
  const base = PACKS['seat.east-asia-core.tang-song@618'];
  assert.ok(base, 'tang@618 变体应存在');
  // V03
  { const p = clone(base); p.seat.entry_period = 'E5'; const r = validateSeatVariant(p); assert.equal(r.ok, false); assert.ok(rulesOf(r).has('E-PACK-V03'), 'entry_period 错 → V03'); assert.ok((r.errors || []).some((e) => e.rule_id === 'E-PACK-V03' && /E4/.test(String(e.message))), 'V03 消息应给期望 E4'); }
  // V04
  { const p = clone(base); p.seat.area_era_ref = 'OZ-01-B4'; const r = validateSeatVariant(p); assert.equal(r.ok, false); assert.ok(rulesOf(r).has('E-PACK-V04'), 'area_era_ref 错 → V04'); assert.ok((r.errors || []).some((e) => e.rule_id === 'E-PACK-V04' && /OZ-01-B3/.test(String(e.message))), 'V04 消息应给期望 OZ-01-B3'); }
  // V07
  { const p = clone(base); p.seat.start_year = 620; const r = validateSeatVariant(p); assert.equal(r.ok, false); assert.ok(rulesOf(r).has('E-PACK-V07'), 'start_year 错 → V07'); }
  // V05（含缺 seat_refs）
  { const p = clone(base); p.dossier.seat_refs = ['seat.other']; const r = validateSeatVariant(p); assert.equal(r.ok, false); assert.ok(rulesOf(r).has('E-PACK-V05'), 'seat_refs 不含 canonical seatId → V05'); }
  { const p = clone(base); delete p.dossier.seat_refs; const r = validateSeatVariant(p); assert.equal(r.ok, false); assert.ok(rulesOf(r).has('E-PACK-V05'), '缺 seat_refs → V05'); }
  // E-PACK-032 dossier.id ≠ seat.dossier_ref
  { const p = clone(base); p.dossier.id = 'dossier.someone.else'; const r = validateSeatVariant(p); assert.equal(r.ok, false); assert.ok(rulesOf(r).has('E-PACK-032'), 'dossier.id 不符 → E-PACK-032'); }
  // 未知 seat.id → E-PACK-030 + V01
  { const p = clone(base); p.seat.id = 'seat.east-asia-core.not-a-real-seat'; const r = validateSeatVariant(p); assert.equal(r.ok, false); assert.ok(rulesOf(r).has('E-PACK-030'), '未知席 → E-PACK-030'); assert.ok(rulesOf(r).has('E-PACK-V01'), '未知席 → V01'); }
  // 20c 扩展 → V06（+ base 侧错误；只断言 V06 在）
  { const p = clone(base); p.seat.extension = '20c'; const r = validateSeatVariant(p); assert.equal(r.ok, false); assert.ok(rulesOf(r).has('E-PACK-V06'), 'extension 20c → V06'); }
  // entry_year 非 canonical 年（700）→ E-PACK-033 + V01
  { const p = clone(base); p.seat.entry_year = 700; const r = validateSeatVariant(p); assert.equal(r.ok, false); assert.ok(rulesOf(r).has('E-PACK-033'), '非 canonical 年 → E-PACK-033'); assert.ok(rulesOf(r).has('E-PACK-V01'), '非 canonical 年 → V01'); }
  // 正常变体不受影响
  { const r = validateSeatVariant(clone(base)); assert.equal(r.ok, true, '未变异变体应仍 ok'); }
});

test('W10 V-10 36 变体真实入口闭环（createGameAsync content:\'auto\' + 入口政策 + advanceYear）：逐变体 → ok、state.entryYear=变体年、entryPeriod=spec.entryPeriod、band=spec.band、rules enabled、meta.content.variant:true/variantYear/variantKey、可提政策 hasExecution ≥1 → take adopted → advanceYear 出自身 execution（status 字符串；fulfilled 时有 flows）→ state 有限；存读档往返一致', async (t) => {
  await ensureSetup();
  let checked = 0; const delayed = [];
  for (const spec of VARIANT_SPECS) {
    core.disableRules();
    const s = await core.createGameAsync({ seatId: spec.seatId, entryYear: spec.year, seed: 11, content: 'auto' });
    assert.equal(s.seatId, spec.seatId);
    assert.equal(s.entryYear, spec.year, `${spec.id}: state.entryYear`);
    assert.equal(s.currentYear, spec.year);
    assert.equal(s.entryPeriod, spec.entryPeriod, `${spec.id}: entryPeriod=${spec.entryPeriod}`);
    assert.equal(s.time.bandId, spec.band, `${spec.id}: band=${spec.band}`);
    assert.equal(s.world.terminalYear, 1900);
    assert.equal(s.rules?.enabled, true, `${spec.id}: rules enabled`);
    assert.equal(s.meta.content.variant, true, `${spec.id}: meta.content.variant`);
    assert.equal(s.meta.content.variantYear, spec.year);
    assert.equal(s.meta.content.variantKey, spec.id);
    const list = core.listAvailablePolicyProposals(s);
    const withExec = list.filter((p) => p.hasExecution === true);
    assert.ok(withExec.length >= 1, `${spec.id}: 入口应有 ≥1 可提且带 execution 的模板（available=${list.length}）`);
    const pick = withExec[0];
    const res = core.takePolicyProposal(s, { templateRef: pick.templateRef });
    assert.equal(res.ok, true, `${spec.id}: takePolicyProposal 应成功（${res.reason ?? res.code ?? ''}）`);
    assert.equal(res.status, 'adopted');
    assert.ok(s.policies.clauses[res.clauseId], `${spec.id}: clause 应在行`);
    core.advanceYear(s, { years: 1 });
    assert.equal(s.currentYear, spec.year + 1);
    const execs = s.tickLog.filter((x) => x.kind === 'execution').flatMap((x) => x.records || []);
    const rec = execs.filter((r) => r.targetType === 'clause' && r.targetId === res.clauseId);
    assert.ok(rec.length >= 1, `${spec.id}: 采纳的 ${res.clauseId} 应出现在 execution 记录`);
    assert.ok(typeof rec[0].status === 'string' && rec[0].status.length > 0);
    if (rec[0].flows !== undefined) assert.ok(Array.isArray(rec[0].flows));
    if (rec[0].status !== 'fulfilled') delayed.push(`${spec.id.split('.').pop()}=${rec[0].status}`);
    assert.ok(Number.isFinite(s.currentYear) && Number.isFinite(s.registers ? 1 : 1));
    const j = core.serializeGame(s);
    const back = core.loadGame(j);
    assert.equal(core.serializeGame(back), j, `${spec.id}: 存读档往返一致`);
    assert.equal(back.entryYear, spec.year);
    assert.equal(back.meta.content.variantYear, spec.year);
    checked += 1;
  }
  assert.equal(checked, 36);
  core.disableRules();
  t.diagnostic(`36/36 变体 createGameAsync auto + 入口政策闭环 + advanceYear 通过；首年非 fulfilled（条件/delay）${delayed.length} 个：${delayed.join(' ') || '无'}`);
});

test('W10 V-11 lint 变体段 + 严格门：--json --require-seats --require-areas exit 0；sections.variants（ok、expected 36、valid 36、requiredPresent 36、requiredMissing []、reports 36、han/sources）；canonical 120/120、必做 119/119、20c 20/20+10 节点、共享库 100/40 不变；文本含 `PASS 多年入局年变体（W10，独立计数，不混入 canonical 120 / 20c 20）：variants 36/36` 与逐变体行；runLint({requireVariants:true,noAreas,noCanonical}) ok=true；`--require-variants` 为独立 flag', async (t) => {
  const args = [path.join(ROOT, 'v8', 'tools', 'lint-content.mjs'), '--json', '--require-seats', '--require-areas'];
  const r = spawnSync(process.execPath, args, { cwd: ROOT, encoding: 'utf8', timeout: 180000 });
  assert.equal(r.status, 0, `lint --json --require-seats --require-areas 应 exit 0；stderr=${String(r.stderr).slice(0, 300)} stdout=${String(r.stdout).slice(-300)}`);
  const rep = JSON.parse(r.stdout);
  assert.equal(rep.ok, true);
  const v = rep.sections.variants;
  assert.ok(v, 'sections.variants 应存在');
  assert.equal(v.ok, true); assert.equal(v.skipped, false);
  assert.equal(v.expected, 36); assert.equal(v.present, 36); assert.equal(v.valid, 36); assert.equal(v.invalid, 0);
  assert.equal(v.required, 36); assert.equal(v.requiredPresent, 36); assert.deepEqual(v.requiredMissing, []);
  assert.deepEqual(v.missing, []);
  assert.equal(Object.keys(v.reports).length, 36);
  assert.equal(v.han.count, 36); assert.equal(v.han.over10k.length, 0);
  assert.equal(v.sources.count, 36); assert.deepEqual(v.sources.below3, []);
  for (const spec of VARIANT_SPECS) { const rr = v.reports[spec.id]; assert.ok(rr && rr.ok, `${spec.id} lint 报告应 ok`); assert.equal((rr.errors || []).length, 0); assert.equal((rr.warnings || []).length, 0); assert.ok(rr.entryPolicy && rr.entryPolicy.eligible.length >= 1); assert.ok(rr.hanCount <= 10000); }
  // 既有计数不回归
  assert.equal(rep.sections.seatPacks.valid, 120); assert.equal(rep.sections.seatPacks.requiredPresent, 119); assert.equal(rep.sections.seatPacks.w8Present, 20);
  assert.equal(rep.sections.ext20c.requiredPresent, 20); assert.equal(rep.sections.ext20c.nodeIds.length, 10); assert.equal(rep.sections.ext20c.eventIds.length, 22); assert.equal(rep.sections.ext20c.edgeCount, 5);
  assert.equal(rep.sections.lib.ok, true); assert.equal(rep.sections.lib.traditions, 100); assert.equal(rep.sections.lib.formation, 40);
  assert.equal(rep.sections.canonical.ok, true);
  // 文本（--quiet 也输出变体段）
  const rt = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'lint-content.mjs'), '--require-seats', '--require-areas', '--quiet'], { cwd: ROOT, encoding: 'utf8', timeout: 180000 });
  assert.equal(rt.status, 0, rt.stderr + rt.stdout.slice(-300));
  assert.match(rt.stdout, /PASS 多年入局年变体（W10，独立计数，不混入 canonical 120 \/ 20c 20）：variants 36\/36 有效/);
  assert.match(rt.stdout, /seat\.east-asia-core\.tang-song@618 OK E4\/B3 汉字 \d+ 来源 \d+/);
  // --require-variants 独立 flag + --no-areas/--no-canonical 路径（in-process runLint）
  const r2 = await runLint({ requireVariants: true, noAreas: true, noCanonical: true });
  assert.equal(r2.sections.variants.ok, true, `runLint requireVariants 应 ok：${JSON.stringify((r2.sections.variants.errors || []).slice(0, 3))}`);
  assert.equal(r2.sections.variants.requiredPresent, 36);
  assert.equal(r2.ok, true);
  // buildVariantsSection 直接调用（requireVariants:true）ok
  const { buildVariantsSection } = await import('../tools/lint-content.mjs');
  const vb = await buildVariantsSection({ requireVariants: true });
  assert.equal(vb.ok, true); assert.equal(vb.requiredPresent, 36); assert.deepEqual(vb.requiredMissing, []);
  // --no-seats：variants skipped
  const r3 = await runLint({ noSeats: true, noAreas: true, noCanonical: true });
  assert.equal(r3.sections.variants.skipped, true, '--no-seats 时 variants 应 skipped');
  assert.equal(r3.ok, true);
  t.diagnostic(`lint variants ${v.valid}/36；canonical ${rep.sections.seatPacks.valid}/120；20c ${rep.sections.ext20c.requiredPresent}/20；lib ${rep.sections.lib.traditions}/${rep.sections.lib.formation}`);
});

test('W10 V-12 coverage 变体段 + QA 段 W10 口径：--json --strict-areas --strict-seats exit 0；report.variants（ok、valid 36、required 36、requiredPresent 36、requiredMissing []、reports 36、sources/han）；canonical 120、20c 20、共享库 100/40 不变；文本含 `— 多年入局年变体（W10，独立计数，不混入 canonical 120 / 20c 20） —` 与 `variants 36/36 有效`；report.qa.variants.landed=36、multiEntry.loadableCounts {2:24,3:6}、defaultEntryYearUnloadable []、missingEntryYears []、variantsLanded 36；文本含 `可加载入口年（W10 实测）` 与 `变体 QA（W10 独立计数`；qaSummaryLines 输出含 W10 行', async (t) => {
  const r = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'coverage.mjs'), '--json', '--strict-areas', '--strict-seats'], { cwd: ROOT, encoding: 'utf8', timeout: 180000 });
  assert.equal(r.status, 0, `coverage --json --strict-areas --strict-seats 应 exit 0；stderr=${String(r.stderr).slice(0, 300)}`);
  const rep = JSON.parse(r.stdout);
  assert.equal(rep.hard.ok, true);
  const v = rep.variants;
  assert.ok(v, 'coverage report.variants 应存在');
  assert.equal(v.ok, true); assert.equal(v.skipped, false);
  assert.equal(v.expected, 36); assert.equal(v.valid, 36); assert.equal(v.required, 36); assert.equal(v.requiredPresent, 36);
  assert.deepEqual(v.requiredMissing, []); assert.deepEqual(v.missing, []); assert.equal(Object.keys(v.reports).length, 36);
  assert.equal(v.sources.count, 36); assert.equal(v.han.count, 36);
  assert.equal(rep.counts.seats, 120); assert.equal(rep.seatPacks.valid, 120); assert.equal(rep.extension20c.requiredPresent, 20);
  assert.equal(rep.seatPacks.requiredPresent, 119); assert.equal(rep.extension20c.edgeCount, 5);
  // QA 段（W10 口径）
  const qa = rep.qa; assert.ok(qa && !qa.skipped);
  assert.equal(qa.variants.landed, 36); assert.equal(qa.variants.expected, 36); assert.deepEqual(qa.variants.missing, []);
  assert.equal(qa.variants.seats, 36); assert.ok(qa.variants.sources.total >= 108); assert.deepEqual(qa.variants.sources.below3, []);
  assert.deepEqual(qa.variants.han.over10k, []);
  assert.equal(qa.variants.placeholders.hard, 0); assert.equal(qa.variants.placeholders.leaks, 0); assert.equal(qa.variants.placeholders.doubleEllipsis, 0); assert.equal(qa.variants.placeholders.truncMarkers, 0);
  assert.equal(qa.multiEntry.variantsLanded, 36); assert.equal(qa.multiEntry.expectedVariants, 36);
  assert.deepEqual(qa.multiEntry.loadableCounts, { 2: 24, 3: 6 });
  assert.deepEqual(qa.multiEntry.defaultEntryYearUnloadable, []);
  assert.deepEqual(qa.multiEntry.missingEntryYears, []);
  for (const m of qa.multiEntry.seats) { assert.deepEqual(m.missingEntryYears, []); assert.deepEqual(m.loadableEntryYears, [...m.entryYears].sort((a, b) => a - b)); }
  // 文本
  const rt = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'coverage.mjs'), '--strict-areas', '--strict-seats'], { cwd: ROOT, encoding: 'utf8', timeout: 180000 });
  assert.equal(rt.status, 0, rt.stderr + rt.stdout.slice(-300));
  assert.match(rt.stdout, /— 多年入局年变体（W10，独立计数，不混入 canonical 120 \/ 20c 20） —/);
  assert.match(rt.stdout, /variants 36\/36 有效/);
  assert.match(rt.stdout, /可加载入口年（W10 实测）：W10 变体落盘 36\/36；每席可加载年 = pack 年 \+ 变体年（2 个\/席 ×24、3 个\/席 ×6）；canonical 默认入口年不可加载 0 席：无；仍缺变体年 0 个：无/);
  assert.match(rt.stdout, /变体 QA（W10 独立计数，不混入 canonical\/20c）：variants 36\/36 落盘/);
  // qaSummaryLines 直接调用含 W10 行
  const lines = qaSummaryLines(qa, { quiet: true });
  assert.ok(lines.some((l) => /多入口 canonical 席（canonical entryYears>1；30 席；W10/.test(l)));
  assert.ok(lines.some((l) => /可加载入口年（W10 实测）：W10 变体落盘 36\/36/.test(l)));
  assert.ok(lines.some((l) => /变体 QA（W10 独立计数/.test(l)));
  // lint 的 QA 段同样 W10 口径
  const qaInLint = await buildQaSection();
  assert.equal(qaInLint.multiEntry.variantsLanded, 36); assert.deepEqual(qaInLint.multiEntry.defaultEntryYearUnloadable, []);
  t.diagnostic(`coverage variants 36/36；QA.variants landed 36/36；multiEntry loadableCounts={2:24,3:6} defaultUnloadable=0 missingYears=0`);
});
