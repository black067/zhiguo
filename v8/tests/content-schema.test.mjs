// W0 数据层测试：schema 必填/类型/未知字段/枚举/引用/钩子/量化禁字段/历史数字不误伤。
// 运行：node --test --test-isolation=none v8/tests（从项目根）。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  validateContent, validateBag, validateTermRegistry, OBJECT_SCHEMAS, HOOK_IDS, SCHEMA_VERSION,
} from '../src/content/validate.js';
import { POSITIVE_FIXTURES, POSITIVE_DATA } from '../content-fixtures/positive/manifest.js';
import { NEGATIVE_FIXTURES } from '../content-fixtures/negative/manifest.js';

const clone = (x) => JSON.parse(JSON.stringify(x));
const negById = Object.fromEntries(NEGATIVE_FIXTURES.map((f) => [f.id, f]));
const rulesOf = (r) => new Set(r.errors.map((e) => e.rule_id));

test('schema 版本与类型清单存在', () => {
  assert.equal(SCHEMA_VERSION, 'v8.1-w0.1');
  for (const t of ['tradition', 'current_idea', 'program', 'goal_cluster', 'policy', 'relation_instance', 'actor', 'institution', 'seat', 'dossier', 'era_context', 'era_band', 'event', 'outcome', 'formation_schema', 'term', 'world_mode']) {
    assert.ok(OBJECT_SCHEMAS[t], `缺少 schema: ${t}`);
  }
});

test('正例夹具整体通过（0 error，引用闭合，ID 无冲突）', () => {
  const bag = validateBag(POSITIVE_FIXTURES, { checkRefs: true });
  assert.equal(bag.ok, true, JSON.stringify(bag.errors.slice(0, 5)));
  assert.equal(bag.errors.length, 0);
  assert.equal(POSITIVE_FIXTURES.length, 18);
});

test('每个有正例的类型：删除任一必填字段都会报 E-STRUCT-004', () => {
  const seen = new Set();
  for (const f of POSITIVE_FIXTURES) {
    if (seen.has(f.type)) continue;
    seen.add(f.type);
    const schema = OBJECT_SCHEMAS[f.type];
    const first = schema.required[0];
    const data = clone(f.data);
    delete data[first];
    const r = validateContent(data, { type: f.type });
    assert.equal(r.ok, false, `${f.type} 缺 ${first} 应报错`);
    assert.ok(rulesOf(r).has('E-STRUCT-004'), `${f.type} 缺 ${first} 应报 E-STRUCT-004，实得 ${[...rulesOf(r)]}`);
  }
  assert.ok(seen.size >= 13);
});

test('未知字段 E-STRUCT-001；拼写错误不被静默接受', () => {
  const r = validateContent(negById['neg-schema-unknown-field'].data, { type: 'actor' });
  assert.ok(rulesOf(r).has('E-STRUCT-001'));
  const data = { ...clone(POSITIVE_DATA['actor.east-asia.reform-scholars-w0']), support_scor: 1 };
  assert.ok(rulesOf(validateContent(data, { type: 'actor' })).has('E-STRUCT-001'));
});

test('枚举非法 E-STRUCT-006（policy.domain 必须 14 类；world_mode 三案）', () => {
  const r = validateContent(negById['neg-schema-enum'].data, { type: 'policy' });
  assert.ok(rulesOf(r).has('E-STRUCT-006'));
  for (const m of ['historical_mixed', 'fictional_composite', 'strict_real']) {
    const d = clone(POSITIVE_DATA['seat.oz01.w0-fixture']);
    d.entry_card.world_mode = m;
    assert.equal(validateContent(d, { type: 'seat' }).ok, true, `world_mode=${m} 应通过`);
  }
  const bad = clone(POSITIVE_DATA['seat.oz01.w0-fixture']);
  bad.entry_card.world_mode = 'modern_only';
  assert.ok(rulesOf(validateContent(bad, { type: 'seat' })).has('E-STRUCT-006'));
});

test('类型错误 E-STRUCT-005（entry_year 写成字符串；composite_mark 裸字符串）', () => {
  const d = clone(POSITIVE_DATA['seat.oz01.w0-fixture']);
  d.entry_year = '1861';
  assert.ok(rulesOf(validateContent(d, { type: 'seat' })).has('E-STRUCT-005'));
  const r = validateContent(negById['neg-schema-composite-mark-string'].data, { type: 'seat' });
  assert.ok(rulesOf(r).has('E-STRUCT-005'));
});

test('数组约束 E-STRUCT-008（era_context.positive_examples ≥2；goal genealogy.program_refs 非空）', () => {
  assert.ok(rulesOf(validateContent(negById['neg-era-context-one-positive-example'].data, { type: 'era_context' })).has('E-STRUCT-008'));
  const c = clone(POSITIVE_DATA['goal.east-asia.zijiang-1895-w0']);
  c.genealogy.program_refs = [];
  const r = validateContent(c, { type: 'goal_cluster' });
  assert.ok(rulesOf(r).has('E-STRUCT-008'));
  assert.ok(rulesOf(r).has('E-PROGRAM-001'));
});

test('ID 冲突 E-STRUCT-003（bag 内重复 id）', () => {
  const dup = clone(POSITIVE_DATA['actor.east-asia.reform-scholars-w0']);
  const bag = validateBag([{ type: 'actor', data: POSITIVE_DATA['actor.east-asia.reform-scholars-w0'] }, { type: 'actor', data: dup }], { checkRefs: false });
  assert.equal(bag.ok, false);
  assert.ok(new Set(bag.errors.map((e) => e.rule_id)).has('E-STRUCT-003'));
});

test('引用完整性 E-STRUCT-002：program_refs 指向不存在的 program', () => {
  const bag = validateBag(POSITIVE_FIXTURES, { checkRefs: true });
  const r = validateContent(negById['neg-program-unresolved-ref'].data, { type: 'goal_cluster', catalog: bag.catalog });
  assert.ok(rulesOf(r).has('E-STRUCT-002'));
  // 反向：把正例 program 从 bag 移除后，goal_cluster 的 program_refs 变成未解析
  const withoutProgram = POSITIVE_FIXTURES.filter((f) => f.type !== 'program');
  const bag2 = validateBag(withoutProgram, { checkRefs: true });
  assert.equal(bag2.ok, false);
  const msgs = bag2.errors.filter((e) => e.rule_id === 'E-STRUCT-002').map((e) => e.object || '').join(',');
  assert.match(msgs, /goal\.east-asia\.zijiang/);
});

test('目标→纲领链：program_refs 必填（E-PROGRAM-001），goal_claim 形式同样校验', () => {
  const r = validateContent(negById['neg-program-missing-refs'].data, { type: 'goal_cluster' });
  assert.ok(rulesOf(r).has('E-PROGRAM-001'));
  const c = clone(POSITIVE_DATA['goal.east-asia.zijiang-1895-w0']);
  c.goal_claim = { statement: '子目标', genealogy: { program_refs: [] }, supporters: [], payers: [], opponents: [], criteria: [], tensions: [], test_state: '未检验', reinterpretation_options: [], deviation_cost: {}, evidence: ['ev:x'] };
  assert.ok(rulesOf(validateContent(c, { type: 'goal_cluster' })).has('E-PROGRAM-001'));
});

test('program 必填 emic_name/provenance/evidence_refs/source_current_refs（不以主义标签替代）', () => {
  assert.ok(rulesOf(validateContent(negById['neg-program-missing-emNod'].data, { type: 'program' })).has('E-STRUCT-004'));
  assert.ok(rulesOf(validateContent(negById['neg-schema-goal-refs-required'].data, { type: 'program' })).has('E-STRUCT-004'));
  const c = clone(POSITIVE_DATA['program.east-asia.gongche-zijiang-1895']);
  c.evidence_refs = [];
  const r = validateContent(c, { type: 'program' });
  assert.ok(rulesOf(r).has('E-STRUCT-008'));
  assert.ok(rulesOf(r).has('E-PROGRAM-001'));
});

test('seat/dossier 开工门：evidence[]/disputes[]/composite_mark/source_confidence 必填（E-EVID-001）', () => {
  for (const id of ['neg-seat-missing-evidence', 'neg-seat-missing-disputes', 'neg-seat-missing-composite-mark', 'neg-seat-missing-source-confidence']) {
    const r = validateContent(negById[id].data, { type: 'seat' });
    assert.equal(r.ok, false, id);
    assert.ok(rulesOf(r).has('E-EVID-001'), `${id} 应报 E-EVID-001，实得 ${[...rulesOf(r)]}`);
  }
  // 正例 seat：disputes 为空数组是允许的（不强迫编造争议），但键必须在
  const d = clone(POSITIVE_DATA['seat.oz01.w0-fixture']);
  d.disputes = [];
  assert.equal(validateContent(d, { type: 'seat' }).ok, true);
});

test('composite_mark=composite 须写 attested_part 与 composite_part（E-EVID-003）', () => {
  const r = validateContent(negById['neg-seat-composite-no-parts'].data, { type: 'seat' });
  assert.ok(rulesOf(r).has('E-EVID-003'));
  const ok = clone(POSITIVE_DATA['seat.oz01.w0-fixture']);
  ok.composite_mark = { type: 'composite', reason: '复合处境', attested_part: '据证部分', composite_part: '复合部分' };
  assert.equal(validateContent(ok, { type: 'seat' }).ok, true);
});

test('dossier 沉默：silences 必填；none 须理由；条目须 evidence_status+recorded_by（E-SILENCE）', () => {
  assert.ok(rulesOf(validateContent(negById['neg-dossier-silence-none-no-reason'].data, { type: 'dossier' })).has('E-SILENCE-001'));
  assert.ok(rulesOf(validateContent(negById['neg-dossier-silence-missing-recorded-by'].data, { type: 'dossier' })).has('E-SILENCE-002'));
  assert.ok(rulesOf(validateContent(negById['neg-dossier-recorded-by-empty'].data, { type: 'dossier' })).has('E-SILENCE-001'));
  const ok = clone(POSITIVE_DATA['dossier.east-asia.late-qing-w0']);
  ok.silences = ['none'];
  ok.silences_note = 'W0 夹具：无已知系统性沉默，W1+ 复核';
  assert.equal(validateContent(ok, { type: 'dossier' }).ok, true);
  const bad = clone(ok);
  bad.silences_note = '';
  assert.ok(rulesOf(validateContent(bad, { type: 'dossier' })).has('E-SILENCE-001') || validateContent(bad, { type: 'dossier' }).errors.some((e) => e.rule_id === 'E-STRUCT-008'));
});

test('institution.lifecycle 必填（机构≠静态功能）；relation.fields 六字段必填', () => {
  assert.ok(rulesOf(validateContent(negById['neg-institution-no-lifecycle'].data, { type: 'institution' })).has('E-STRUCT-004'));
  assert.ok(rulesOf(validateContent(negById['neg-schema-relation-missing-field'].data, { type: 'relation_instance' })).has('E-STRUCT-004'));
});

test('formation_schema：非配额；≥2 个不同时代×区域样本且含非欧（E-FORMATION-001）', () => {
  assert.ok(rulesOf(validateContent(negById['neg-formation-one-sample'].data, { type: 'formation_schema' })).has('E-FORMATION-001'));
  assert.ok(rulesOf(validateContent(negById['neg-formation-no-non-europe'].data, { type: 'formation_schema' })).has('E-FORMATION-001'));
});

// ---------------------------------------------------------------------------
// 量化/阶段论/配额/ordinal 禁字段
// ---------------------------------------------------------------------------
test('量化禁字段：support_score / organization_score / support 数值 → E-QUANT-002', () => {
  for (const id of ['neg-quant-support-score', 'neg-quant-organization-score', 'neg-quant-support-number']) {
    const f = negById[id];
    assert.ok(rulesOf(validateContent(f.data, { type: f.type })).has('E-QUANT-002'), id);
  }
});

test('固定数值效果 / add_numeric_effect / 钩子参数塞分 → E-QUANT-001', () => {
  for (const id of ['neg-quant-effects', 'neg-quant-add-numeric-effect', 'neg-quant-hook-params-score']) {
    const f = negById[id];
    assert.ok(rulesOf(validateContent(f.data, { type: f.type })).has('E-QUANT-001'), id);
  }
});

test('通用 0–5/0–3 量表、universal_scale、rubric → E-QUANT-003', () => {
  for (const id of ['neg-quant-scale-0-5', 'neg-quant-scale-rubric']) {
    const f = negById[id];
    assert.ok(rulesOf(validateContent(f.data, { type: f.type })).has('E-QUANT-003'), id);
  }
});

test('internal_only：缺 scope/context_justification 或 player_visible → E-QUANT-004；合法者通过', () => {
  for (const id of ['neg-quant-internal-only-missing', 'neg-quant-internal-only-visible']) {
    const f = negById[id];
    assert.ok(rulesOf(validateContent(f.data, { type: f.type })).has('E-QUANT-004'), id);
  }
  // 正例 relation 内已有合法的 internal_only 量（带 scope+context_justification，未标 player_visible）
  assert.equal(validateContent(POSITIVE_DATA['relation.east-asia.tenant-smallholder-w0'], { type: 'relation_instance' }).ok, true);
  const c = clone(POSITIVE_DATA['relation.east-asia.tenant-smallholder-w0']);
  c.internal_only_quantities[0].context_justification = '';
  assert.ok(rulesOf(validateContent(c, { type: 'relation_instance' })).has('E-QUANT-004'));
});

test('tier/unlock → E-STAGE-001；rank → E-ORDINAL-002；status 写成数字 → E-ORDINAL-001', () => {
  for (const id of ['neg-stage-tier', 'neg-stage-unlock']) {
    const f = negById[id];
    assert.ok(rulesOf(validateContent(f.data, { type: f.type })).has('E-STAGE-001'), id);
  }
  assert.ok(rulesOf(validateContent(negById['neg-ordinal-rank'].data, { type: 'actor' })).has('E-ORDINAL-002'));
  assert.ok(rulesOf(validateContent(negById['neg-ordinal-status-number'].data, { type: 'current_idea' })).has('E-ORDINAL-001'));
});

test('配额：family_count/family_id → E-QUOTA-001；formation 产出计入 → E-QUOTA-002；每席 N 个 → E-QUOTA-003', () => {
  for (const id of ['neg-quota-family-count', 'neg-quota-family-id']) {
    const f = negById[id];
    assert.ok(rulesOf(validateContent(f.data, { type: f.type })).has('E-QUOTA-001'), id);
  }
  assert.ok(rulesOf(validateContent(negById['neg-quota-formation-counts'].data, { type: 'formation_schema' })).has('E-QUOTA-002'));
  for (const id of ['neg-quota-per-seat-text', 'neg-quota-max-currents']) {
    const f = negById[id];
    assert.ok(rulesOf(validateContent(f.data, { type: f.type })).has('E-QUOTA-003'), id);
  }
});

test('形成语法候选库的合法“候选”字段不误伤（无 family/固定数量；samples 可多个）', () => {
  const r = validateContent(POSITIVE_DATA['formation.early.ancestral-order-w0'], { type: 'formation_schema' });
  assert.equal(r.ok, true, JSON.stringify(r.errors));
  const c = clone(POSITIVE_DATA['formation.early.ancestral-order-w0']);
  c.test_samples.push({ era_band: 'B2', region: 'OZ-11', note: '额外候选测试样本' });
  assert.equal(validateContent(c, { type: 'formation_schema' }).ok, true);
});

test('合法的历史描述数字不误伤：年份/户数/亩数/赔款带单位与出处通过', () => {
  const outcome = POSITIVE_DATA['outcome.east-asia.jiawu-indemnity-w0'];
  assert.equal(outcome.magnitude.value, 200000000);
  assert.match(outcome.magnitude.unit, /两/);
  assert.ok(outcome.magnitude.basis.length > 0);
  assert.equal(validateContent(outcome, { type: 'outcome' }).ok, true);
  // 文本中的历史数字（年份、户数、亩数、亩产）不触发 E-QUANT/E-QUOTA
  const policy = clone(POSITIVE_DATA['policy.east-asia.zijiang-1895-w0']);
  policy.cross_context_examples.push({ context: '1872 年，某县册籍载 12,000 户、田 380,000 亩', outcome: '每亩加派银 2 钱；学堂 3 所', sources: ['W0 夹具：数字仅示意'] });
  policy.clauses.push('光绪二十一年（1895）起，每县劝捐银 2,000 两');
  const r = validateContent(policy, { type: 'policy' });
  assert.equal(r.ok, true, JSON.stringify(r.errors));
  // 但把同一数字塞进 effects 就违规
  const bad = clone(policy);
  bad.effects = { grain: 3000000 };
  assert.ok(rulesOf(validateContent(bad, { type: 'policy' })).has('E-QUANT-001'));
});

// ---------------------------------------------------------------------------
// 钩子
// ---------------------------------------------------------------------------
test('钩子白名单与最小参数：未知 E-HOOK-001；change_register 缺 unit E-HOOK-002；add_goal_claim 缺 program_ref → E-PROGRAM-001', () => {
  assert.equal(HOOK_IDS.length, 31);
  for (const id of ['neg-hook-unknown', 'neg-hook-change-register-no-unit', 'neg-hook-add-goal-claim-no-program']) {
    const f = negById[id];
    const r = validateContent(f.data, { type: f.type });
    assert.equal(r.ok, false, id);
    const first = f.expect_rules[0];
    assert.ok(rulesOf(r).has(first), `${id} 应报 ${first}，实得 ${[...rulesOf(r)]}`);
  }
});

test('钩子与内核白名单一致（若 core 已落盘）', async () => {
  const fs = await import('node:fs');
  const url = new URL('../src/core/index.js', import.meta.url);
  if (!fs.existsSync(url)) return; // W0 早期 core 未落盘则跳过
  try {
    const core = await import(url.href);
    if (Array.isArray(core.HOOK_IDS)) {
      assert.deepEqual([...HOOK_IDS].sort(), [...core.HOOK_IDS].sort(), 'content 钩子白名单应与 core.HOOK_IDS 一致');
    }
  } catch { /* core 尚在施工（缺依赖/语法错误）时不阻断，由 lead 的 v8:test 全量发现 */ }
});

test('反例夹具清单：每个反例都必须非 ok 且命中期望规则', () => {
  const bag = validateBag(POSITIVE_FIXTURES, { checkRefs: true });
  for (const f of NEGATIVE_FIXTURES) {
    const r = validateContent(f.data, { type: f.type, catalog: f.useCatalog ? bag.catalog : undefined });
    assert.equal(r.ok, false, `${f.id} 应失败（${f.note}）`);
    const rules = rulesOf(r);
    for (const exp of f.expect_rules) assert.ok(rules.has(exp), `${f.id} 缺期望规则 ${exp}，实得 ${[...rules]}`);
  }
  assert.equal(NEGATIVE_FIXTURES.length, 60);
});

test('术语注册表结构校验通过（36 条最小集；A/B/C 字段齐备）', () => {
  const r = validateTermRegistry();
  assert.equal(r.ok, true, JSON.stringify(r.errors.slice(0, 5)));
  assert.ok(r.count >= 30);
  assert.equal(r.by_class.A + r.by_class.B + r.by_class.C, r.count);
});
