// W9 数据 QA / 测试扩充（content-w9-qa）：全量统计（字数/来源/对象/结构）、来源完整性（每席 dossier.sources ≥3 且实质非占位）、
// 占位/模板残留（硬占位=0；JS 泄漏 undefined/NaN/[object Object]=0；双省略号/截断标记=0；单 … 结尾为列举未尽风格·仅诊断）、
// 多入口 canonical 席清单（entryYears>1）、20c 结构（10 节点/22 事件/3 FC/5 边/入口 20/20）、对象最低要求、共享库动态计数、
// 覆盖配额统计（不阻断）、QA 统计自洽、lint/coverage 的 W9 QA 段（JSON+文本、--no-seats 跳过、不阻断 exit 0）。
// 说明：数字随 writers 压缩/共享库扩充而变动——本文件不硬编码总字数；来源数按“不减少”记下限；统计以实测为准（t.diagnostic 输出）。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildQaSection, scanQaText, scanQaPack, qaSummaryLines, QA_OBJECT_KEYS, QA_HARD_PATTERNS, QA_LEAK_RE, runLint,
} from '../tools/lint-content.mjs';
import { scanSeatPackages, loadSeatPackById, ALL_SEAT_PACK_FILES, normalizeSeatObjects, createContentRuntime } from '../src/content/packs/index.js';
import { countHanChars } from '../src/content/packs/seat-pack.js';
import { scanExtensionSeats } from '../src/content/extension/20c/loader.js';
import { EXT20_SEAT_IDS, EXT20_SEAT_PACK_FILES, EXT20_NODE_IDS, EXT20_NODE_SPECS, EXT20_SUCCESSOR_EDGES, EXT20_EDGE_IDS, validateExtensionEdges } from '../src/content/extension/20c/manifest.js';
import { LIB_STATUS, LIB_TRADITION_LIST, LIB_FORMATION_LIST, validateLibRegistry } from '../src/content/lib/index.js';
import * as canonical from '../src/content/canonical/index.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const EXT_BASE = new URL('../src/content/extension/20c/seats/', import.meta.url).href;
const Q = await buildQaSection(); // 一次加载/统计，后续测试共用（只读）

async function loadExtPacks() {
  const out = [];
  for (const [seatId, file] of Object.entries(EXT20_SEAT_PACK_FILES)) {
    const mod = await import(new URL(file, EXT_BASE).href);
    const raw = mod.EXT20_SEAT ? mod.EXT20_SEAT : (mod.SEAT_PACK || mod.default);
    if (raw) out.push({ seatId, raw });
  }
  return out;
}
const srcText = (s) => (typeof s === 'string' ? s.trim() : (s && typeof s === 'object' ? Object.values(s).filter((v) => typeof v === 'string').map((v) => v.trim()).filter(Boolean).join(' ') : ''));
const countOf = (raw) => { const n = normalizeSeatObjects(raw); const c = {}; for (const it of n.items) c[it.out] = (c[it.out] || 0) + 1; return c; };
const sum = (arr, f) => arr.reduce((a, x) => a + f(x), 0);

// 对象最低要求（W9 汇总抽检口径：canonical 120 席 / 20c 20 席实测最低值；压缩不得减对象）
const MIN_CANONICAL = { actors: 3, relations: 2, institutions: 1, venues: 1, traditions: 2, currents: 2, programs: 2, goalClusters: 1, policyTemplates: 2, policies: 1, obligations: 1, outcomes: 1, facts: 3, registers: 1 };
const MIN_EXT20 = { ...MIN_CANONICAL, facts: 2, registers: 2 };
// 多入口 canonical 席必需清单（W9 任务书点名 + 设计线；完整清单以 canonical.SEATS entryYears>1 为准，动态计算）
const MULTI_ENTRY_REQUIRED = ['seat.north-america.british-north-america-usa', 'seat.andes-south-america.brazil', 'seat.inner-asia.liao-jin', 'seat.southeast-asia.pagan-konbaung', 'seat.europe-mediterranean.frankish-carolingian', 'seat.australia-melanesia.australia-colony'];
// 来源数下限（W9 规则：压缩只删描述/重复，来源数量不减少；W8 终态 canonical 739 / 20c 117）
const SOURCES_FLOOR_CANON = 739;
const SOURCES_FLOOR_EXT = 117;

test('W9 QA-1 canonical 120 席清单：scanSeatPackages 120/120 有效 0E0W、必做 119/119、W8 20/20、入口 20/20；每席 loadSeatPackById 可载入且 han 与 countHanChars 一致；QA canonical.seats=120', async () => {
  const scan = await scanSeatPackages();
  assert.equal(scan.expected, 120);
  assert.equal(scan.valid, 120, `canonical 应 120/120 有效，实际 ${scan.valid}/120（invalid ${scan.invalid}）`);
  assert.equal(scan.invalid, 0);
  assert.equal(scan.required, 119); assert.equal(scan.requiredPresent, 119);
  assert.equal(scan.w8Required, 20); assert.equal(scan.w8Present, 20);
  assert.equal((scan.entryPolicySeats || []).length, 20, 'W8 入口可提 execution 模板应 20/20');
  assert.equal((scan.entryPolicyW7Seats || []).length, 20);
  assert.equal((scan.entryPolicyW6Seats || []).length, 24);
  assert.equal((scan.entryPolicyW4Seats || []).length, 16);
  assert.equal(scan.warnings.length, 0, `canonical 0 警告，实际 ${scan.warnings.length}：${scan.warnings.slice(0, 5).map((w) => w.rule_id + ':' + (w.seatId || '')).join(', ')}`);
  assert.equal(scan.warnings.filter((w) => w.rule_id === 'E-PACK-W46').length, 0);
  for (const id of Object.keys(ALL_SEAT_PACK_FILES)) {
    const raw = await loadSeatPackById(id);
    assert.ok(raw && raw.seat && raw.dossier, `canonical 席 ${id} 载入失败/缺 seat/dossier`);
    assert.equal(countHanChars(raw), scan.reports[id].hanCount, `${id} han 不一致`);
  }
  assert.equal(Q.canonical.seats, 120);
  assert.equal(Q.canonical.perSeat.length, 120);
  assert.equal(Q.canonical.han.total, sum(Q.canonical.perSeat, (s) => s.han), 'QA han.total 应等于逐席求和');
  assert.equal(Q.canonical.han.count, 120);
  assert.ok(Q.canonical.han.min > 0 && Q.canonical.han.max >= Q.canonical.han.min);
  assert.ok(Q.canonical.han.total > 120 * 1000, 'canonical 总字数应 > 12 万（防统计口径错误）');
});

test('W9 QA-2 20c 20 席清单与 0E0W：scanExtensionSeats ok、seed 20/20、invalid 0、节点 10/10、事件 22、FC 3、边 5；QA ext20c.seats=20、独立计数（不混入 canonical）', async () => {
  const ext = await scanExtensionSeats();
  assert.equal(ext.ok, true, `20c scan 应 ok（invalid ${ext.invalid}；errors ${ext.errors.slice(0, 3).map((e) => e.rule_id + ':' + e.path).join(', ')}）`);
  assert.equal(ext.required, 20); assert.equal(ext.requiredPresent, 20);
  assert.equal(ext.present, 20); assert.equal(ext.invalid, 0); assert.equal(ext.missing.length, 0);
  assert.equal(ext.warnings.length, 0, `20c 应 0 警告，实际 ${ext.warnings.length}：${ext.warnings.slice(0, 5).map((w) => w.rule_id + ':' + (w.seatId || '')).join(', ')}`);
  assert.equal(ext.nodeIds.length, 10); assert.equal(ext.missingNodeIds.length, 0);
  assert.equal(ext.eventIds.length, 22);
  assert.equal(ext.failureConditionIds.length, 3);
  assert.equal(ext.edgeCount, 5);
  assert.equal(ext.edgeValidation.ok, true);
  assert.equal(Q.ext20c.seats, 20);
  assert.equal(Q.ext20c.perSeat.length, 20);
  assert.equal(Q.ext20c.objects.totals.events, 22);
  assert.equal(Q.ext20c.objects.totals.nodes, 10);
  assert.equal(Q.ext20c.objects.totals.failureConditions, 3);
  // 独立计数：QA 的 canonical.perSeat 只含 canonical 席、ext20c.perSeat 只含 seat.20c.*
  assert.ok(Q.canonical.perSeat.every((s) => !s.seatId.startsWith('seat.20c.')));
  assert.equal(Q.ext20c.perSeat.filter((s) => s.seatId.startsWith('seat.20c.')).length, 20);
  // 每席 0E0W + 入口 eligible ≥1
  for (const id of EXT20_SEAT_IDS) {
    const r = ext.reports[id];
    assert.ok(r && r.ok, `20c 席 ${id} 应 ok`);
    assert.equal((r.errors || []).length, 0);
    assert.equal((r.warnings || []).length, 0);
    assert.ok(r.entryPolicy && r.entryPolicy.eligible.length >= 1, `${id} 应 ≥1 严格 eligible 入口模板`);
  }
});

test('W9 QA-3 canonical 120 席来源完整性：dossier.sources 每席 ≥3 条、每条实质（字符串或对象 label/note，≥4 字符、非占位/非泄漏）；合计与 QA 一致且不低于 739 条', async (t) => {
  let total = 0; const bad = []; const shapes = {};
  for (const id of Object.keys(ALL_SEAT_PACK_FILES)) {
    const raw = await loadSeatPackById(id);
    const src = raw && raw.dossier && raw.dossier.sources;
    if (!Array.isArray(src)) { bad.push(`${id}:sources 非数组`); continue; }
    if (src.length < 3) bad.push(`${id}:仅 ${src.length} 条`);
    total += src.length;
    for (const s of src) {
      const k = typeof s === 'string' ? 'string' : (s && typeof s === 'object' ? 'object' : typeof s);
      shapes[k] = (shapes[k] || 0) + 1;
      const text = srcText(s);
      if (text.length < 4) bad.push(`${id}:空/过短来源 ${JSON.stringify(s).slice(0, 40)}`);
      for (const [name, re] of QA_HARD_PATTERNS) if (re.test(text)) bad.push(`${id}:来源含占位标记 ${name}`);
      if (QA_LEAK_RE.test(text)) bad.push(`${id}:来源含泄漏 ${text.slice(0, 30)}`);
    }
  }
  assert.deepEqual(bad, [], `来源完整性失败：${bad.slice(0, 8).join(' | ')}`);
  assert.deepEqual(Q.canonical.sources.below3, []);
  assert.deepEqual(Q.canonical.sources.bad, []);
  assert.equal(Q.canonical.sources.total, total, 'QA 来源合计应与逐席重算一致');
  assert.equal(Q.canonical.sources.total, sum(Q.canonical.perSeat, (s) => s.sources));
  assert.ok(total >= SOURCES_FLOOR_CANON, `canonical 来源数不得减少（≥${SOURCES_FLOOR_CANON}；实际 ${total}）`);
  assert.equal(Q.canonical.sources.count, 120);
  assert.ok(Q.canonical.sources.min >= 3);
  t.diagnostic(`canonical sources=${total} min=${Q.canonical.sources.min} max=${Q.canonical.sources.max} avg=${Q.canonical.sources.avg1} shapes=${JSON.stringify(shapes)}`);
});

test('W9 QA-4 20c 20 席来源完整性：每席 ≥3 条、每条实质非占位/非泄漏；合计与 QA 一致且不低于 117 条；对象来源（label/note/type）可读', async (t) => {
  const packs = await loadExtPacks();
  assert.equal(packs.length, 20);
  let total = 0; const bad = [];
  for (const { seatId, raw } of packs) {
    const src = raw.dossier && raw.dossier.sources;
    if (!Array.isArray(src)) { bad.push(`${seatId}:sources 非数组`); continue; }
    if (src.length < 3) bad.push(`${seatId}:仅 ${src.length} 条`);
    total += src.length;
    for (const s of src) {
      const text = srcText(s);
      if (text.length < 4) bad.push(`${seatId}:空/过短来源`);
      for (const [name, re] of QA_HARD_PATTERNS) if (re.test(text)) bad.push(`${seatId}:来源含占位标记 ${name}`);
      if (QA_LEAK_RE.test(text)) bad.push(`${seatId}:来源含泄漏`);
    }
  }
  assert.deepEqual(bad, [], `20c 来源完整性失败：${bad.slice(0, 8).join(' | ')}`);
  assert.deepEqual(Q.ext20c.sources.below3, []);
  assert.deepEqual(Q.ext20c.sources.bad, []);
  assert.equal(Q.ext20c.sources.total, total);
  assert.equal(Q.ext20c.sources.total, sum(Q.ext20c.perSeat, (s) => s.sources));
  assert.ok(total >= SOURCES_FLOOR_EXT, `20c 来源数不得减少（≥${SOURCES_FLOOR_EXT}；实际 ${total}）`);
  assert.ok(Q.ext20c.sources.min >= 3);
  t.diagnostic(`20c sources=${total} min=${Q.ext20c.sources.min} max=${Q.ext20c.sources.max} avg=${Q.ext20c.sources.avg1}`);
});

test('W9 QA-5 硬占位/模板残留：canonical 120 + 20c 20 全席 0 处（TODO/FIXME/TBD/XXX、PLACEHOLDER、待补/待填/待写/待完善/待替换/占位符/此处省略/模板待、@@SECTION/{{}}/${}/<ALLCAPS>/[insert、lorem ipsum）', async () => {
  const c = Q.canonical.placeholders; const x = Q.ext20c.placeholders;
  assert.equal(c.hard, 0, `canonical 硬占位应为 0，实际 ${c.hard}：${JSON.stringify(c.hardHits.slice(0, 3))}`);
  assert.equal(x.hard, 0, `20c 硬占位应为 0，实际 ${x.hard}：${JSON.stringify(x.hardHits.slice(0, 3))}`);
  assert.equal(c.hardHits.length, 0); assert.equal(x.hardHits.length, 0);
  // 直接重扫 20c（独立于 QA 聚合的行内扫描）：同样 0
  for (const { seatId, raw } of await loadExtPacks()) {
    const s = scanQaPack(raw);
    assert.equal(s.hard.length, 0, `${seatId} 硬占位：${JSON.stringify(s.hard.slice(0, 2))}`);
  }
  // 规则清单存在且为 5 类（防规则被悄悄删空）
  assert.equal(QA_HARD_PATTERNS.length, 5);
  // 合法方法论词不误报：这些在内容中大量出现，必须不判占位
  for (const okText of ['W3 规则试点占位系数（非历史规律/非制度 buff；仅同区同期模拟用）', '100 为 W2 规则占位，不作史实读数，待 W3/W6 校准', '后果模板为规则示例，不是史实统计', 'W7 示意/待校准', '未定人物细节']) {
    assert.deepEqual(scanQaText(okText), [], `合法叙述不应误报：${okText}`);
  }
});

test('W9 QA-6 JS 泄漏（生成器 undefined 插值/NaN/[object Object]）：canonical 120 + 20c 20 全席 0 处；泄漏清单为空', async (t) => {
  const c = Q.canonical.placeholders; const x = Q.ext20c.placeholders;
  const leaks = [...c.leakSeats.map((s) => ({ ...s, pack: 'canonical' })), ...x.leakSeats.map((s) => ({ ...s, pack: '20c' }))];
  assert.equal(c.leaks, 0, `canonical 不应有 undefined/NaN/[object Object] 泄漏`);
  assert.equal(x.leaks, 0, `20c 泄漏 ${x.leaks} 处（seat: fields）：${x.leakSeats.map((s) => `${s.seatId.split('.').pop()}(${s.count}:${s.fields.join(',')})`).join(' | ')}`);
  assert.deepEqual(leaks, [], '泄漏清单应为空');
  assert.equal(c.leakDetails.length + x.leakDetails.length, 0);
  t.diagnostic(`leaks canonical=${c.leaks} 20c=${x.leaks}`);
});

test('W9 QA-7 截断痕迹：双省略号（……/四点以上）与截断标记（下略/从略/余略/未列/此处省略/（略））= 0；单 … 结尾仅为“列举未尽”风格，按席诊断输出、不判占位', async (t) => {
  const c = Q.canonical.placeholders; const x = Q.ext20c.placeholders;
  assert.equal(c.doubleEllipsis, 0, 'canonical 不应有 …… 双省略号');
  assert.equal(x.doubleEllipsis, 0, '20c 不应有 …… 双省略号');
  assert.equal(c.truncMarkers, 0, `canonical 不应有截断标记，实际 ${c.truncMarkers}`);
  assert.equal(x.truncMarkers, 0);
  // 单 … 结尾：仅统计诊断（writers 用来表示“列举未尽”），不阻断；确认结构字段无省略号（events/nodes 的 id/options 等规则字段不在其中）
  assert.ok(Number.isInteger(c.ellipsisEnd) && c.ellipsisEnd >= 0);
  assert.ok(Array.isArray(c.ellipsisEndSeats));
  assert.equal(c.ellipsisEnd, sum(c.ellipsisEndSeats, (s) => s.count));
  for (let i = 1; i < c.ellipsisEndSeats.length; i++) assert.ok(c.ellipsisEndSeats[i - 1].count >= c.ellipsisEndSeats[i].count, 'ellipsisEndSeats 应按数量降序');
  t.diagnostic(`单…结尾 canonical=${c.ellipsisEnd}（${c.ellipsisEndSeats.length} 席：${c.ellipsisEndSeats.slice(0, 6).map((s) => s.seatId.split('.').pop() + '=' + s.count).join(' ')}…）；20c=${x.ellipsisEnd}；双省略号=0；截断标记=0`);
});

test('W9 QA-8 扫描器自检（正/负例）：硬占位/泄漏/双省略号/截断标记命中；合法方法论词与罗马数字来源不误报；id 引用键（triggering_facts）豁免 placeholder 扫描', () => {
  // 硬占位正例
  assert.ok(scanQaText('TODO: 补写本节').some((h) => h.startsWith('hard:')));
  assert.ok(scanQaText('这里待补').some((h) => h.startsWith('hard:')));
  assert.ok(scanQaText('占位符未替换').some((h) => h.startsWith('hard:')));
  assert.ok(scanQaText('@@SECTION_ONE@@').some((h) => h.startsWith('hard:')));
  assert.ok(scanQaText('{{name}} 未替换').some((h) => h.startsWith('hard:')));
  assert.ok(scanQaText('PLACEHOLDER text').some((h) => h.startsWith('hard:')));
  assert.ok(scanQaText('lorem ipsum dolor').some((h) => h.startsWith('hard:')));
  // 泄漏正例
  assert.deepEqual(scanQaText('undefined；入场即具。'), ['leak:undefined/NaN/[object Object]']);
  assert.ok(scanQaText('value NaN').some((h) => h.startsWith('leak:')));
  assert.ok(scanQaText('[object Object]').some((h) => h.startsWith('leak:')));
  // 省略号/截断正例
  assert.ok(scanQaText('王廷—王族—僧侣顾问—儒臣（初起）…').includes('ellipsis-end'));
  assert.ok(scanQaText('故事未完……').includes('double-ellipsis'));
  assert.ok(scanQaText('此处（下略）').includes('trunc-marker'));
  // 合法词/来源不误报
  assert.deepEqual(scanQaText('W2 规则占位，不作史实读数，待 W3/W6 校准'), []);
  assert.deepEqual(scanQaText('FRUS 1964–1968 Vol. XXXI（美国对外关系文件）'), [], 'Vol. XXXI 罗马数字不应误报 XXX');
  assert.deepEqual(scanQaText('Vol. XXVII（罗马数字卷次）与 Vol. XXXI'), []);
  // scanQaPack：id 引用键豁免；正文不豁免；泄漏/省略号路径统计正确
  const idOnly = scanQaPack({ objects: { currents: [{ derived_from: { triggering_facts: ['fact.x_conditions_placeholder（330 未发生）'] } }] } });
  assert.equal(idOnly.hard.length, 0, 'triggering_facts 中的 _placeholder id 引用不应判硬占位');
  const bodyHit = scanQaPack({ objects: { currents: [{ gloss: 'placeholder text' }] } });
  assert.equal(bodyHit.hard.length, 1);
  assert.equal(bodyHit.hard[0].path, 'objects.currents[].gloss');
  const leakPack = scanQaPack({ objects: { programs: [{ gloss: 'undefined；条件性。', diagnosis: 'undefined：多行动者/条件性/代价/争议。' }] } });
  assert.equal(leakPack.leaks.length, 2);
  assert.equal(leakPack.leaks[0].path, 'objects.programs[].gloss');
  const ellPack = scanQaPack({ seat: { arena: { forums: ['王廷—王族—僧侣顾问（初起）…'] } } });
  assert.equal(ellPack.ellipsisEnd.length, 1); assert.equal(ellPack.ellipsisEnd[0].path, 'seat.arena.forums[]');
});

test('W9 QA-9 多入口 canonical 席清单：存在且完整（动态=canonical.SEATS 中 entryYears>1 的全部席，当前 30 席）；点名 6 席均在列；每条 entryYears.length ≥2', async (t) => {
  const expectedIds = canonical.SEATS.filter((s) => Array.isArray(s.entryYears) && s.entryYears.length > 1).map((s) => s.id);
  assert.ok(expectedIds.length >= 30, `canonical 多入口席应至少 30（设计线；实际 ${expectedIds.length}）`);
  assert.equal(Q.multiEntry.count, expectedIds.length, 'QA 多入口清单应与 canonical 动态口径一致');
  assert.deepEqual([...Q.multiEntry.seats.map((m) => m.seatId)].sort(), [...expectedIds].sort());
  for (const id of MULTI_ENTRY_REQUIRED) assert.ok(Q.multiEntry.seats.some((m) => m.seatId === id), `多入口必需席缺：${id}`);
  for (const m of Q.multiEntry.seats) {
    assert.ok(Array.isArray(m.entryYears) && m.entryYears.length >= 2, `${m.seatId} entryYears 应 ≥2`);
    assert.ok(m.entryYears.every((y) => Number.isInteger(y)), `${m.seatId} entryYears 应为整数`);
    assert.ok(new Set(m.entryYears).size === m.entryYears.length, `${m.seatId} entryYears 不应重复`);
  }
  // 典型席的入口年（如英属北美 1607/1776/1789、巴西 1500/1822、辽金 907/1115、蒲甘—贡榜 1044/1752、法兰克—卡洛林 481/800、澳大利亚殖民地 1788/1830）
  const pick = (slug) => Q.multiEntry.seats.find((m) => m.slug === slug);
  assert.deepEqual(pick('british-north-america-usa').entryYears, [1607, 1776, 1789]);
  assert.deepEqual(pick('brazil').entryYears, [1500, 1822]);
  assert.deepEqual(pick('liao-jin').entryYears, [907, 1115]);
  assert.deepEqual(pick('pagan-konbaung').entryYears, [1044, 1752]);
  assert.deepEqual(pick('frankish-carolingian').entryYears, [481, 800]);
  assert.deepEqual(pick('australia-colony').entryYears, [1788, 1830]);
  t.diagnostic(`多入口 canonical ${Q.multiEntry.count} 席：${Q.multiEntry.seats.map((m) => m.slug + '[' + m.entryYears.join('/') + ']').join(' ')}`);
});

test('W9 QA-10 多入口席条目结构：每席 entryOptions 与 entryYears 对齐（数量相等、option year ∈ entryYears、label/bandId 非空）；canonical entryYear 为 entryYears 之一', () => {
  for (const m of Q.multiEntry.seats) {
    assert.equal(m.entryOptionCount, m.entryOptions.length, `${m.seatId} entryOptionCount 与 entryOptions 长度不符`);
    assert.equal(m.entryOptions.length, m.entryYears.length, `${m.seatId} entryOptions（${m.entryOptions.length}）应与 entryYears（${m.entryYears.length}）对齐`);
    for (const o of m.entryOptions) {
      assert.ok(Number.isInteger(o.year) && m.entryYears.includes(o.year), `${m.seatId} option.year=${o.year} 不在 entryYears`);
      assert.ok(typeof o.label === 'string' && o.label.trim().length > 0, `${m.seatId} option ${o.year} 缺 label`);
      assert.ok(typeof o.bandId === 'string' && /^B\d$/.test(o.bandId), `${m.seatId} option ${o.year} bandId 非法：${o.bandId}`);
    }
    assert.ok(m.entryYears.includes(m.canonicalEntryYear), `${m.seatId} canonical entryYear=${m.canonicalEntryYear} 不在 entryYears`);
  }
});

test('W9 QA-11 多入口席当前 pack 入口年：每席 seat.entry_year 为整数且 ∈ canonical entryYears；当前 pack 只实现单入口年（W9 不做多年变体）；与 canonical 默认入口年不同的席（3 席：prussia-germany/tang-song/umayyad-abbasid）单列并输出', async (t) => {
  for (const m of Q.multiEntry.seats) {
    assert.ok(Number.isInteger(m.packEntryYear), `${m.seatId} pack seat.entry_year 应为整数，实际 ${JSON.stringify(m.packEntryYear)}`);
    assert.equal(m.packEntryYearInEntryYears, true, `${m.seatId} pack entry_year=${m.packEntryYear} 不在 canonical entryYears ${JSON.stringify(m.entryYears)}`);
    const raw = await loadSeatPackById(m.seatId);
    assert.equal(raw.seat.entry_year, m.packEntryYear, `${m.seatId} pack 入口年读取不一致`);
  }
  const diff = Q.multiEntry.seats.filter((m) => !m.packEntryYearIsCanonicalDefault);
  assert.deepEqual(diff.map((m) => m.slug).sort(), ['prussia-germany', 'tang-song', 'umayyad-abbasid'], '与 canonical 默认入口年不同的多入口席应恰为 3 席（其余 pack 入口年 = canonical entryYear / 首个入口年）');
  for (const m of diff) assert.ok(m.packEntryYearInEntryYears, `${m.slug} pack 入口年仍应是该席合法入口年`);
  assert.equal(diff.find((m) => m.slug === 'umayyad-abbasid').packEntryYear, 750);
  assert.equal(diff.find((m) => m.slug === 'prussia-germany').packEntryYear, 1871);
  assert.equal(diff.find((m) => m.slug === 'tang-song').packEntryYear, 960);
  t.diagnostic(`pack 入口年≠canonical 默认：${diff.map((m) => `${m.slug}(canonical ${m.canonicalEntryYear}→pack ${m.packEntryYear})`).join(' ')}；其余 ${Q.multiEntry.count - diff.length} 席 pack 入口年=canonical 默认（首个入口年）`);
});

test('W9 QA-12 20c 结构断言：节点 10（=EXT20_NODE_IDS 且 EXT20_NODE_SPECS 对齐）、事件 22（event.20c.*、唯一）、FC 3、edges 5（EXT-SUC-01..05 校验通过、from/to 为 20c 席、year 整数）、入口 eligible 20/20', async () => {
  const ext = await scanExtensionSeats();
  assert.deepEqual([...ext.nodeIds].sort(), [...EXT20_NODE_IDS].sort());
  assert.equal(EXT20_NODE_IDS.length, 10);
  assert.equal(EXT20_NODE_SPECS.length, 10);
  for (const spec of EXT20_NODE_SPECS) { assert.ok(EXT20_NODE_IDS.includes(spec.id)); assert.ok(Number.isInteger(spec.year)); assert.ok(EXT20_SEAT_IDS.includes(spec.seatId), `${spec.id} 的 seatId 应在 20c 席内`); }
  assert.equal(ext.eventIds.length, 22);
  assert.equal(new Set(ext.eventIds).size, 22, '20c event id 不应重复');
  for (const id of ext.eventIds) assert.ok(/^event\.20c\./.test(id), `20c event id 应以 event.20c. 开头：${id}`);
  assert.equal(ext.failureConditionIds.length, 3);
  assert.equal(new Set(ext.failureConditionIds).size, 3);
  assert.equal(ext.edgeCount, 5);
  assert.deepEqual([...ext.edgeIds].sort(), [...EXT20_EDGE_IDS].sort());
  assert.deepEqual([...EXT20_EDGE_IDS], ['EXT-SUC-01', 'EXT-SUC-02', 'EXT-SUC-03', 'EXT-SUC-04', 'EXT-SUC-05']);
  assert.equal(EXT20_SUCCESSOR_EDGES.length, 5);
  const v = validateExtensionEdges();
  assert.equal(v.ok, true, `edges 校验失败：${JSON.stringify(v.errors.slice(0, 3))}`);
  const seatIds = new Set(EXT20_SEAT_IDS);
  for (const e of EXT20_SUCCESSOR_EDGES) {
    assert.ok(seatIds.has(e.from), `${e.edgeId} from 不是 20c 席：${e.from}`);
    assert.ok(seatIds.has(e.to), `${e.edgeId} to 不是 20c 席：${e.to}`);
    assert.ok(Number.isInteger(e.year), `${e.edgeId} year 应为整数`);
    assert.equal(e.certainty, 'conditional', '20c 继任边均为条件性史例');
  }
  let eligibleTotal = 0;
  for (const id of EXT20_SEAT_IDS) { const r = ext.reports[id]; assert.ok(r && r.ok); assert.ok(r.entryPolicy.eligible.length >= 1); eligibleTotal += r.entryPolicy.eligible.length; }
  assert.ok(eligibleTotal >= 20);
});

test('W9 QA-13 20c 事件/节点/FC/thresholds 数据结构（直接读 20 席 raw pack）：22 事件（id/name/options≥1/trigger/defaultOutcome；43 个 option 均 id+label+effects+H）；10 节点（2–3 步、每步 options≥1、trigger.action/deadlineYears、defaultOutcome/aftermath；50 个 option 均齐全）；3 FC（id/kind/yearsToTrigger≥2/thresholds）；3 条事件阈值（soviet consumer_goods / brazil protest-actions / nigeria nigeria1960_oil）', async (t) => {
  const packs = await loadExtPacks();
  const events = []; const nodes = []; const fcs = [];
  for (const { seatId, raw } of packs) {
    const o = raw.objects || {};
    for (const e of (o.events || [])) events.push({ seatId, e });
    for (const n of (o.nodes || [])) nodes.push({ seatId, n });
    for (const c of (o.failureConditions || [])) fcs.push({ seatId, c });
  }
  assert.equal(events.length, 22);
  assert.equal(nodes.length, 10);
  assert.equal(fcs.length, 3);
  const evIds = new Set(); let evOpts = 0; const th = [];
  for (const { seatId, e } of events) {
    assert.ok(typeof e.id === 'string' && /^event\.20c\./.test(e.id), `${seatId} 事件 id 非法`);
    assert.ok(!evIds.has(e.id), `事件 id 重复：${e.id}`); evIds.add(e.id);
    assert.ok(typeof e.name === 'string' && e.name.trim().length > 0, `${e.id} 缺 name`);
    assert.ok(Array.isArray(e.options) && e.options.length >= 1, `${e.id} options 应 ≥1`);
    assert.ok(e.defaultOutcome && typeof e.defaultOutcome === 'object', `${e.id} 缺 defaultOutcome`);
    const tr = e.trigger || {};
    assert.ok((Array.isArray(tr.appears_if) && tr.appears_if.length >= 1) || (Array.isArray(tr.thresholds) && tr.thresholds.length >= 1), `${e.id} trigger 应有 appears_if 或 thresholds`);
    for (const op of e.options) {
      evOpts += 1;
      assert.ok(typeof op.id === 'string' && op.id.length > 0, `${e.id} option 缺 id`);
      assert.ok(typeof op.label === 'string' && op.label.trim().length > 0, `${e.id}:${op.id} option 缺 label`);
      assert.ok(Array.isArray(op.effects) && op.effects.length >= 1, `${e.id}:${op.id} option 缺 effects`);
      assert.notEqual(op.H, undefined, `${e.id}:${op.id} option 缺 H`);
    }
    for (const x of (tr.thresholds || [])) {
      assert.ok(typeof x.register === 'string' && x.register.length > 0, `${e.id} threshold 缺 register`);
      assert.ok(['gte', 'lte', 'gt', 'lt'].includes(x.op), `${e.id} threshold op 非法：${x.op}`);
      assert.ok(typeof x.value === 'number' && Number.isFinite(x.value), `${e.id} threshold value 非法`);
      assert.ok(Number.isInteger(x.years) && x.years >= 1, `${e.id} threshold years 应为 ≥1 整数`);
      th.push({ event: e.id, seat: seatId.split('.').pop(), register: x.register, op: x.op, value: x.value, years: x.years });
    }
  }
  assert.equal(evOpts, 43, '20c 22 事件的 option 总数应 43（结构完整性）');
  const ndIds = new Set(); let ndOpts = 0;
  for (const { seatId, n } of nodes) {
    assert.ok(typeof n.id === 'string' && /^node\.20c\./.test(n.id), `${seatId} 节点 id 非法：${n.id}`);
    assert.ok(!ndIds.has(n.id), `节点 id 重复：${n.id}`); ndIds.add(n.id);
    assert.ok(EXT20_NODE_IDS.includes(n.id), `节点 ${n.id} 不在 EXT20_NODE_IDS`);
    assert.ok(typeof n.name === 'string' && n.name.length > 0, `${n.id} 缺 name`);
    assert.ok(Array.isArray(n.steps) && n.steps.length >= 2 && n.steps.length <= 3, `${n.id} steps 应 2–3 步（实际 ${(n.steps || []).length}）`);
    assert.ok(n.trigger && typeof n.trigger === 'object', `${n.id} 缺 trigger`);
    assert.ok(Array.isArray(n.trigger.appears_if) && n.trigger.appears_if.length >= 1, `${n.id} trigger.appears_if 应非空`);
    assert.ok(Number.isInteger(n.trigger.deadlineYears) && n.trigger.deadlineYears >= 1, `${n.id} trigger.deadlineYears 应 ≥1 整数`);
    assert.ok(n.defaultOutcome && typeof n.defaultOutcome === 'object', `${n.id} 缺 defaultOutcome`);
    assert.ok(n.aftermath && typeof n.aftermath === 'object', `${n.id} 缺 aftermath`);
    for (const st of n.steps) {
      assert.ok(Array.isArray(st.options) && st.options.length >= 1, `${n.id}:${st.id} step 缺 options`);
      assert.notEqual(st.default, undefined, `${n.id}:${st.id} step 缺 default`);
      for (const op of st.options) {
        ndOpts += 1;
        assert.ok(typeof op.id === 'string' && op.id.length > 0, `${n.id}:${st.id} option 缺 id`);
        assert.ok(typeof op.label === 'string' && op.label.trim().length > 0, `${n.id}:${st.id}:${op.id} option 缺 label`);
        assert.ok(Array.isArray(op.effects) && op.effects.length >= 1, `${n.id}:${st.id}:${op.id} option 缺 effects`);
        assert.notEqual(op.H, undefined, `${n.id}:${st.id}:${op.id} option 缺 H`);
      }
    }
  }
  assert.equal(ndOpts, 50, '20c 10 节点的 option 总数应 50（2–3 步 × 每步 2 项）');
  const fcIds = new Set();
  for (const { seatId, c } of fcs) {
    assert.ok(typeof c.id === 'string' && c.id.length > 0, `${seatId} FC 缺 id`); assert.ok(!fcIds.has(c.id)); fcIds.add(c.id);
    assert.ok(typeof c.kind === 'string' && c.kind.length > 0, `${c.id} FC 缺 kind`);
    assert.ok(Number.isInteger(c.yearsToTrigger) && c.yearsToTrigger >= 2, `${c.id} FC yearsToTrigger 应 ≥2`);
    assert.ok(Array.isArray(c.thresholds) && c.thresholds.length >= 1, `${c.id} FC 应有 thresholds`);
    assert.ok(Array.isArray(c.appears_if) && c.appears_if.length >= 1, `${c.id} FC 应有 appears_if`);
  }
  // 事件阈值样本（W8 真实样本 3 条）：soviet consumer_goods lte 30/2、brazil protest-actions gte 20/2、nigeria nigeria1960_oil gte 60/2
  assert.deepEqual(th.map((x) => `${x.seat}:${x.register}:${x.op}:${x.value}:${x.years}`).sort(), [
    'brazil-1964:protest-actions:gte:20:2', 'nigeria-1960:nigeria1960_oil:gte:60:2', 'soviet-1985:consumer_goods:lte:30:2',
  ]);
  t.diagnostic(`20c 事件 22（options ${evOpts}）· 节点 10（steps options ${ndOpts}）· FC ${fcs.length}（${[...fcIds].join(', ')}）· 事件阈值 ${th.length}：${th.map((x) => x.seat + ':' + x.register).join(' ')}`);
});

test('W9 QA-14 对象最低要求汇总抽检：canonical 120 席与 20c 20 席每席满足对象最低（actors≥3、relations≥2、traditions≥2、currents≥2、programs≥2、policyTemplates≥2、facts≥3/2、registers≥1/2 等）；对象合计与 perSeat 求和一致', async (t) => {
  const packs = await loadExtPacks();
  for (const [label, list, minimums] of [['canonical', Q.canonical.perSeat, MIN_CANONICAL], ['20c', Q.ext20c.perSeat, MIN_EXT20]]) {
    assert.equal(list.length, label === 'canonical' ? 120 : 20);
    for (const s of list) {
      for (const [k, min] of Object.entries(minimums)) {
        assert.ok((s.counts[k] || 0) >= min, `${s.seatId} ${k}=${s.counts[k] || 0} 低于最低要求 ${min}`);
      }
    }
    // 聚合与逐席求和一致
    for (const k of QA_OBJECT_KEYS) assert.equal(Q[label === 'canonical' ? 'canonical' : 'ext20c'].objects.totals[k], sum(list, (s) => s.counts[k] || 0), `${label} ${k} 合计不一致`);
  }
  // 20c：raw pack 直接重算与 QA 一致（独立于 QA 聚合）；events/nodes/FC 的席级合计吻合
  let c0 = 0; const evCounts = {}; let nTotal = 0;
  for (const { raw } of packs) {
    const c = countOf(raw); c0 += 1;
    for (const k of QA_OBJECT_KEYS) assert.ok((c[k] || 0) >= (MIN_EXT20[k] || 0), `20c 席对象不足：${k}`);
    evCounts.events = (evCounts.events || 0) + (c.events || 0); evCounts.nodes = (evCounts.nodes || 0) + (c.nodes || 0); evCounts.failureConditions = (evCounts.failureConditions || 0) + (c.failureConditions || 0);
  }
  assert.equal(c0, 20);
  assert.equal(evCounts.events, 22); assert.equal(evCounts.nodes, 10); assert.equal(evCounts.failureConditions, 3);
  t.diagnostic(`objects 合计 canonical=${Q.canonical.objectsTotal} 20c=${Q.ext20c.objectsTotal}（20c：actors ${Q.ext20c.objects.totals.actors} relations ${Q.ext20c.objects.totals.relations} policyTemplates ${Q.ext20c.objects.totals.policyTemplates} facts ${Q.ext20c.objects.totals.facts} registers ${Q.ext20c.objects.totals.registers}）`);
});

test('W9 QA-15 共享库动态计数（不硬编码 60/27）：LIB_STATUS.traditions ≥60、formation ≥27；列表长度/去重/validateLibRegistry 一致；QA.lib 与 LIB_STATUS 同步（若 v7-hist-modes 扩充则自动跟随）', (t) => {
  assert.ok(LIB_STATUS.traditions >= 60, `tradition 应 ≥60（当前 ${LIB_STATUS.traditions}）`);
  assert.ok(LIB_STATUS.formation >= 27, `formation_schema 应 ≥27（当前 ${LIB_STATUS.formation}）`);
  assert.equal(LIB_TRADITION_LIST.length, LIB_STATUS.traditions);
  assert.equal(LIB_FORMATION_LIST.length, LIB_STATUS.formation);
  const tids = LIB_TRADITION_LIST.map((x) => x.id); const fids = LIB_FORMATION_LIST.map((x) => x.id);
  assert.equal(new Set(tids).size, tids.length, 'tradition id 不应重复');
  assert.equal(new Set(fids).size, fids.length, 'formation id 不应重复');
  const v = validateLibRegistry();
  assert.equal(v.ok, true, `共享库校验失败：${JSON.stringify((v.errors || []).slice(0, 3))}`);
  assert.equal(v.counts.traditions, LIB_STATUS.traditions);
  assert.equal(v.counts.formation, LIB_STATUS.formation);
  assert.equal(Q.lib.traditions, LIB_STATUS.traditions, 'QA.lib 应与 LIB_STATUS 同步（动态）');
  assert.equal(Q.lib.formation, LIB_STATUS.formation);
  assert.equal(Q.lib.ok, true);
  t.diagnostic(`共享库动态：tradition ${LIB_STATUS.traditions} / formation_schema ${LIB_STATUS.formation}（W2 种子 60/27 为下限；v7-hist-modes 扩充后自动跟随）`);
});

test('W9 QA-16 覆盖配额统计输出（不阻断）：9 审核大区/13 操作区/120 席；席位占比按 canonical 实算且合计 120；<10% 审核大区如实列出（4 个：东南亚/南亚/中亚—内亚/大洋洲—太平洋）；欧洲 ≤20% 达标', (t) => {
  const q = Q.quotas;
  assert.equal(q.auditRegionCount, 9);
  assert.equal(q.areaCount, 13);
  assert.equal(q.totalSeats, 120);
  assert.equal(q.auditRegions.length, 9); assert.equal(q.areas.length, 13);
  assert.equal(sum(q.auditRegions, (r) => r.seats), 120, '9 审核大区席位合计应 120');
  assert.equal(sum(q.areas, (a) => a.seats), 120, '13 操作区席位合计应 120');
  for (const r of q.auditRegions) {
    assert.ok(r.seats > 0, `审核大区 ${r.name} 应 >0 席`);
    assert.ok(r.sharePct > 0 && r.sharePct <= 100);
    assert.equal(r.below10, r.seats / 120 < 0.1, `${r.name} below10 计算应一致`);
  }
  for (const a of q.areas) assert.ok(a.seats >= 3, `操作区 ${a.name} 应有 ≥3 席（实际 ${a.seats}）`);
  // 欧洲—地中海 ≤20%（canonical 配额目标；当前 15/120=12.5%）
  assert.ok(q.europeSharePct !== null && q.europeSharePct <= 20, `欧洲占比应 ≤20%，实际 ${q.europeSharePct}%`);
  assert.equal(q.europeSharePct, 12.5);
  // <10% 审核大区如实列为结构性缺口（报告项，不阻断/不改冻结名单）
  assert.deepEqual([...q.below10Regions].sort(), ['东南亚', '南亚', '中亚—内亚', '大洋洲—太平洋'].sort());
  assert.ok(/结构性缺口/.test(q.note));
  t.diagnostic(`审核大区：${q.auditRegions.map((r) => `${r.name} ${r.seats}/${q.totalSeats}=${r.sharePct}%`).join(' · ')}；操作区席位范围 ${Math.min(...q.areas.map((a) => a.seats))}–${Math.max(...q.areas.map((a) => a.seats))}；<10%：${q.below10Regions.join('/')}`);
});

test('W9 QA-17 QA 统计自洽：perSeat 求和 === 汇总（han/sources/objects）；top5/over10k 排序与集合正确；canonical 与 20c 互不混计；QA 两次调用结果稳定（纯只读）', async () => {
  for (const [key, agg] of [['canonical', Q.canonical], ['ext20c', Q.ext20c]]) {
    const n = key === 'canonical' ? 120 : 20;
    assert.equal(agg.perSeat.length, n);
    assert.equal(agg.han.total, sum(agg.perSeat, (s) => s.han));
    assert.equal(agg.sources.total, sum(agg.perSeat, (s) => s.sources));
    assert.equal(agg.objectsTotal, sum(agg.perSeat, (s) => QA_OBJECT_KEYS.reduce((a, k) => a + (s.counts[k] || 0), 0)));
    for (const k of QA_OBJECT_KEYS) assert.equal(agg.objects.totals[k], sum(agg.perSeat, (s) => s.counts[k] || 0), `${key} ${k}`);
    assert.equal(agg.han.min, Math.min(...agg.perSeat.map((s) => s.han)));
    assert.equal(agg.han.max, Math.max(...agg.perSeat.map((s) => s.han)));
    assert.equal(agg.han.avg, Math.round(agg.han.total / n));
    for (const o of agg.han.over10k) assert.ok(o.han > 10000, `${o.seatId} over10k 记录应 >10k`);
    assert.equal(agg.han.over10k.length, agg.perSeat.filter((s) => s.han > 10000).length);
  }
  if (Q.canonical.han.top5) { for (let i = 1; i < Q.canonical.han.top5.length; i++) assert.ok(Q.canonical.han.top5[i - 1].han >= Q.canonical.han.top5[i].han, 'top5 应降序'); }
  // 二次调用（只读）一致：不依赖易变 time/random
  const Q2 = await buildQaSection();
  assert.deepEqual({ han: Q2.canonical.han, sources: Q2.canonical.sources, multi: Q2.multiEntry.count, lib: Q2.lib, quotas: Q2.quotas.auditRegions.map((r) => r.seats) }, { han: Q.canonical.han, sources: Q.canonical.sources, multi: Q.multiEntry.count, lib: Q.lib, quotas: Q.quotas.auditRegions.map((r) => r.seats) });
  assert.deepEqual(Q2.ext20c.placeholders, Q.ext20c.placeholders);
});

test('W9 QA-18 lint 的 W9 QA 段：--json --require-seats --require-areas exit 0，sections.qa 存在且与 buildQaSection 一致（canonical 120/20c 20 + 10 节点 + 22 事件 + 3 FC + 5 边）；文本含数据 QA 行（canonical 120/120 席、20c 20/20 + 10 节点、多入口 canonical N 席、覆盖配额、共享库动态数）；qa 不阻断（ok/nonBlocking 恒真）', () => {
  const r = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'lint-content.mjs'), '--json', '--require-seats', '--require-areas'], { cwd: ROOT, encoding: 'utf8', timeout: 180000 });
  assert.equal(r.status, 0, `lint --json --require-seats --require-areas 应 exit 0；stderr=${String(r.stderr).slice(0, 300)} stdout=${String(r.stdout).slice(-300)}`);
  const rep = JSON.parse(r.stdout);
  assert.equal(rep.ok, true);
  const qa = rep.sections.qa;
  assert.ok(qa, 'sections.qa 应存在');
  assert.equal(qa.ok, true); assert.equal(qa.skipped, false); assert.equal(qa.nonBlocking, true);
  assert.equal(qa.canonical.seats, 120); assert.equal(qa.ext20c.seats, 20);
  assert.equal(qa.ext20c.objects.totals.nodes, 10); assert.equal(qa.ext20c.objects.totals.events, 22); assert.equal(qa.ext20c.objects.totals.failureConditions, 3);
  assert.equal(qa.multiEntry.count, Q.multiEntry.count);
  assert.equal(qa.canonical.sources.total, Q.canonical.sources.total);
  assert.equal(qa.canonical.han.total, Q.canonical.han.total);
  assert.equal(qa.ext20c.han.total, Q.ext20c.han.total);
  assert.equal(qa.lib.traditions, LIB_STATUS.traditions); assert.equal(qa.lib.formation, LIB_STATUS.formation);
  assert.equal(qa.quotas.auditRegionCount, 9); assert.equal(qa.quotas.areaCount, 13);
  // lint 其它门禁不回归
  assert.equal(rep.sections.seatPacks.valid, 120); assert.equal(rep.sections.seatPacks.requiredPresent, 119);
  assert.equal(rep.sections.ext20c.requiredPresent, 20); assert.equal(rep.sections.ext20c.edgeCount, 5);
  assert.equal(rep.sections.lib.ok, true);
  // 文本（--quiet）含 QA 行
  const rt = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'lint-content.mjs'), '--require-seats', '--require-areas', '--quiet'], { cwd: ROOT, encoding: 'utf8', timeout: 180000 });
  assert.equal(rt.status, 0, rt.stderr + rt.stdout.slice(-300));
  assert.match(rt.stdout, /PASS 数据 QA（W9：统计\/诊断，不阻断 canonical 冻结）：canonical 120\/120 席（有效 120）、20c 20\/20 \+ 10 节点/);
  assert.match(rt.stdout, /来源 canonical \d+ 条（120\/120 席 ≥3/);
  assert.match(rt.stdout, /多入口 canonical 30 席/);
  assert.match(rt.stdout, /覆盖配额（报告项）：审核大区/);
  assert.match(rt.stdout, new RegExp(`共享库 tradition ${LIB_STATUS.traditions} \\/ formation_schema ${LIB_STATUS.formation}（动态）`));
  assert.match(rt.stdout, /占位\/残留扫描/);
  // qaSummaryLines 直接调用也包含核心行
  const lines = qaSummaryLines(qa, { quiet: true });
  assert.ok(lines.length >= 4);
  assert.ok(lines.some((l) => /canonical 120\/120 席/.test(l) && /20c 20\/20 \+ 10 节点/.test(l)));
});

test('W9 QA-19 coverage 的 W9 QA 段：--json --strict-areas --strict-seats exit 0，report.qa 与 lint 同口径（canonical 120/20c 20 + 10 节点 + 22 事件 + 3 FC + 5 边 + 多入口 30 席）；文本含 — 数据 QA（W9）— 与 PASS 行；不改变既有硬结构/配额字段', () => {
  const r = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'coverage.mjs'), '--json', '--strict-areas', '--strict-seats'], { cwd: ROOT, encoding: 'utf8', timeout: 180000 });
  assert.equal(r.status, 0, `coverage --json --strict-areas --strict-seats 应 exit 0；stderr=${String(r.stderr).slice(0, 300)}`);
  const rep = JSON.parse(r.stdout);
  assert.equal(rep.hard.ok, true);
  assert.ok(rep.qa && !rep.qa.skipped, 'coverage report.qa 应存在');
  assert.equal(rep.qa.ok, true); assert.equal(rep.qa.nonBlocking, true);
  assert.equal(rep.qa.canonical.seats, 120); assert.equal(rep.qa.ext20c.seats, 20);
  assert.equal(rep.qa.ext20c.objects.totals.nodes, 10); assert.equal(rep.qa.ext20c.objects.totals.events, 22); assert.equal(rep.qa.ext20c.objects.totals.failureConditions, 3);
  assert.equal(rep.qa.multiEntry.count, Q.multiEntry.count);
  assert.equal(rep.qa.canonical.sources.total, Q.canonical.sources.total);
  assert.equal(rep.qa.lib.traditions, LIB_STATUS.traditions);
  // 既有硬结构/扩展字段不回归
  assert.equal(rep.counts.seats, 120); assert.equal(rep.counts.auditRegions, 9); assert.equal(rep.counts.areas, 13);
  assert.equal(rep.seatPacks.valid, 120); assert.equal(rep.extension20c.requiredPresent, 20); assert.equal(rep.extension20c.edgeCount, 5);
  assert.equal(rep.extension20c.invalidEdges.length, 0);
  // 文本含 QA 段
  const rt = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'coverage.mjs'), '--strict-areas', '--strict-seats'], { cwd: ROOT, encoding: 'utf8', timeout: 180000 });
  assert.equal(rt.status, 0, rt.stderr + rt.stdout.slice(-300));
  assert.match(rt.stdout, /— 数据 QA（W9；统计\/诊断，不阻断 canonical 冻结） —/);
  assert.match(rt.stdout, /PASS 数据 QA（W9：统计\/诊断，不阻断 canonical 冻结）：canonical 120\/120 席（有效 120）、20c 20\/20 \+ 10 节点/);
});

test('W9 QA-20 --no-seats 时 QA 段跳过（lint sections.qa.skipped=true、buildQaSection({skip:true})、qaSummaryLines 输出 SKIP）；空参 buildQaSection() 仍只读、不修改任何内容', async () => {
  const sk = await buildQaSection({ skip: true });
  assert.equal(sk.skipped, true); assert.equal(sk.ok, true);
  assert.deepEqual(qaSummaryLines(sk, { quiet: true }), ['SKIP 数据 QA 段（--no-seats）']);
  const r = await runLint({ noSeats: true, noAreas: true, noCanonical: true });
  assert.equal(r.sections.qa.skipped, true, '--no-seats 时 lint sections.qa 应 skipped');
  assert.equal(r.sections.seatPacks.skipped, true);
  assert.equal(r.ok, true, '--no-seats/--no-areas/--no-canonical 时 lint 仍应通过（QA 不阻断）');
  // --no-canonical 但席段运行：QA 仍能给出统计（独立于 canonical 段跳过）
  const r2 = await runLint({ noAreas: true, noCanonical: true });
  assert.equal(r2.sections.qa.skipped, false);
  assert.equal(r2.sections.qa.canonical.seats, 120);
  assert.equal(r2.ok, true, `--no-areas/--no-canonical 时 lint 应通过；errors=${JSON.stringify((r2.sections.qa && r2.sections.qa.errors) || [])}`);
});

test('W9 QA-21（W10 更新）多入口席「可加载入口年」运行时实测：W9 时每席仅 pack 年 1 个可加载、3 席 canonical 默认入口年不可加载（tang-song 618→960、umayyad-abbasid 661→750、prussia-germany 1713→1871）；W10 落盘 36 变体后 → 30 席全部 canonical entryYears 可加载（可加载年 = pack 年 + 变体年；默认入口年不可加载 0 席；缺变体年 0 个）；base 年仍走 base（variant:false），变体年走变体（variant:true）', async (t) => {
  const rt = createContentRuntime({});
  assert.equal(Q.multiEntry.count, 30);
  // W10 落盘态：36/36 → 每席可加载年 = canonical entryYears 全集；loadableCounts = {2: 24 席, 3: 6 席}（66 个可加载年 = 30 base + 36 变体）
  assert.equal(Q.multiEntry.variantsLanded, 36, `W10 变体应 36/36 落盘有效（实际 ${Q.multiEntry.variantsLanded}）`);
  assert.deepEqual(Q.multiEntry.loadableCounts, { 2: 24, 3: 6 }, 'W10：24 席 2 个可加载年 + 6 席 3 个可加载年');
  assert.deepEqual(Q.multiEntry.defaultEntryYearUnloadable, [], 'W10：canonical 默认入口年不可加载应为 0 席（W9 时 3 席已消除）');
  assert.deepEqual(Q.multiEntry.missingEntryYears, [], 'W10：仍缺变体年应为 0 个');
  for (const m of Q.multiEntry.seats) {
    assert.deepEqual(m.loadableEntryYears, [...m.entryYears].sort((a, b) => a - b), `${m.slug} 可加载年应 = canonical entryYears 全集`);
    assert.deepEqual(m.missingEntryYears, []);
    assert.ok(m.loadableEntryYears.includes(m.canonicalEntryYear), `${m.slug} canonical 默认入口年应可加载`);
    for (const y of m.entryYears) {
      const r = await rt.loadSeatContent(m.seatId, y);
      assert.equal(r.ok, true, `${m.slug}@${y} 应可加载（W10 30 席全部 canonical entryYears）`);
      if (y === m.packEntryYear) { assert.equal(r.variant, false, `${m.slug}@${y}（base 年）应走 base pack`); assert.equal(r.variantYear, null); assert.equal(r.bundle.variant, undefined, 'base bundle 不应带 variant 键'); }
      else { assert.equal(r.variant, true, `${m.slug}@${y} 应走变体`); assert.equal(r.variantYear, y); assert.equal(r.bundle.variant, true); assert.equal(r.bundle.variantYear, y); }
    }
  }
  // 点验 W9 曾不可加载的 3 席默认年：现在全部成功并走变体
  for (const [slug, y] of [['tang-song', 618], ['umayyad-abbasid', 661], ['prussia-germany', 1713]]) {
    const m = Q.multiEntry.seats.find((x) => x.slug === slug);
    const r = await rt.loadSeatContent(m.seatId, y);
    assert.equal(r.ok, true, `${slug}@${y}（canonical 默认入口年）W10 应可加载`);
    assert.equal(r.variant, true); assert.equal(r.variantYear, y); assert.equal(r.bundle.variantYear, y);
    assert.equal(m.loadableEntryYears.includes(y), true);
  }
  t.diagnostic(`多入口 30 席（W10）：可加载年 = pack 年 + 36 变体年 → 66 个可加载年（2 个/席×24 + 3 个/席×6）；W9 的“每席仅 1 个 / 默认不可加载 3 席（tang-song 618、umayyad-abbasid 661、prussia-germany 1713）”已消除；缺变体年 = 0`);
});
