// 《执国》v8.1 W10 规则测试：多年入局年变体（canonical entryYears）引擎支持。
// 引擎按请求入局年初始化：entryYear=变体年、entryPeriod=该年 canonical E 期、band=该年 canonical B 档、terminal 1900、规则随 content 启用；
// data 变体 bundle 可带 variant/variantYear 标记 → state.meta.content.variant/variantYear/variantKey/variantName（base/20c 不出现）。
import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from '../src/core/index.js';

const SIX_DIMS = ['production', 'policies', 'ideas', 'goals', 'consequences', 'accountability'];

// 30 个多入口席（canonical slug 去掉 seat.）+ data base pack 年 + 需补的变体年（W10.md 表；36 个变体年）
const VARIANT_PLAN = [
  { slug: 'east-asia-core.tang-song', base: 960, variants: [618] },
  { slug: 'east-asia-core.ming-qing', base: 1368, variants: [1644] },
  { slug: 'east-asia-core.shang-zhou', base: -1250, variants: [-1046] },
  { slug: 'northeast-asia.yamato-ritsuryo-heian', base: 538, variants: [710] },
  { slug: 'inner-asia.liao-jin', base: 907, variants: [1115] },
  { slug: 'inner-asia.xiongnu-turks', base: -209, variants: [552] },
  { slug: 'west-asia-north-africa.umayyad-abbasid', base: 750, variants: [661] },
  { slug: 'west-asia-north-africa.ottoman', base: 1299, variants: [1453, 1789] },
  { slug: 'west-asia-north-africa.mesopotamia', base: -3200, variants: [-1792, -934] },
  { slug: 'west-asia-north-africa.iranian-empire', base: -550, variants: [224] },
  { slug: 'west-asia-north-africa.safavid-qajar', base: 1501, variants: [1789] },
  { slug: 'europe-mediterranean.rome', base: -509, variants: [-27] },
  { slug: 'europe-mediterranean.byzantium', base: 330, variants: [476] },
  { slug: 'europe-mediterranean.england-britain', base: 1066, variants: [1215, 1688] },
  { slug: 'europe-mediterranean.france', base: 987, variants: [1661, 1789] },
  { slug: 'europe-mediterranean.russia', base: 882, variants: [1547, 1700] },
  { slug: 'europe-mediterranean.prussia-germany', base: 1871, variants: [1713] },
  { slug: 'europe-mediterranean.frankish-carolingian', base: 481, variants: [800] },
  { slug: 'southeast-asia.dutch-east-indies', base: 1602, variants: [1800] },
  { slug: 'southeast-asia.maritime-srivijaya-majapahit', base: 700, variants: [1293] },
  { slug: 'southeast-asia.pagan-konbaung', base: 1044, variants: [1752] },
  { slug: 'south-asia.vedic-states-maurya', base: -600, variants: [-322] },
  { slug: 'south-asia.british-india', base: 1757, variants: [1858] },
  { slug: 'sub-saharan-africa.mali-songhai', base: 1235, variants: [1464] },
  { slug: 'sub-saharan-africa.kush-aksum', base: -800, variants: [1] },
  { slug: 'sub-saharan-africa.cape-colony', base: 1652, variants: [1806] },
  { slug: 'north-america.british-north-america-usa', base: 1607, variants: [1776, 1789] },
  { slug: 'andes-south-america.brazil', base: 1500, variants: [1822] },
  { slug: 'australia-melanesia.australia-colony', base: 1788, variants: [1830] },
  { slug: 'polynesia-micronesia.hawaii', base: 1600, variants: [1795] },
].map((x) => ({ seatId: `seat.${x.slug}`, base: x.base, variants: x.variants }));
const ALL_VARIANTS = VARIANT_PLAN.flatMap((p) => p.variants.map((y) => ({ seatId: p.seatId, year: y, base: p.base })));
// 三席默认入口年不可加载问题（W9 发现）：W10 变体落盘后应可加载
const THREE_DEFAULT = [
  { seatId: 'seat.east-asia-core.tang-song', year: 618 },
  { seatId: 'seat.west-asia-north-africa.umayyad-abbasid', year: 661 },
  { seatId: 'seat.europe-mediterranean.prussia-germany', year: 1713 },
];

let packs = null, rt = null, canon = null;
async function ensureSetup() {
  if (!canon) canon = await core.ensureCanonical();
  if (!packs) packs = await import('../src/content/packs/index.js');
  rt = packs.defaultContentRuntime;
  core.disableRules();
  core.resetExtensions();
  core.setContentLoader(async ({ seatId, entryYear }) => rt.loadSeatContent(seatId, entryYear));
  core.setExtensionContentLoader(async ({ seatId, entryYear }) => (await import('../src/content/extension/20c/loader.js')).loadExtensionSeatContent(seatId, entryYear));
  await core.ensureExtension('20c');
}

/** 最小变体夹具 bundle（带 variant 标记；用于引擎年/期/档/规则/标识纯路径验证，不代表真实内容）。 */
function fixtureVariantBundle(seatId, year, { marker = true } = {}) {
  const b = {
    seat: { id: seatId, name: `变体夹具（${year}）`, entry_year: year, entry_period: core.entryPeriodForYear(year, canon.entryPeriods).id },
    dossier: { id: `dossier.variant.${seatId.split('.').pop()}.${year}` },
    objects: {
      conditions: { crisis: true },
      actors: [{ id: `actor.variant.${year}`, name: `书吏（${year}）`, position: { region: 'OZ-01', role: 'intermediary_executor' } }],
    },
  };
  if (marker) {
    b.variant = true;
    b.variantYear = year;
  }
  return b;
}
function fixtureBaseBundle(seatId, year) {
  return {
    seat: { id: seatId, name: `基准夹具（${year}）`, entry_year: year },
    dossier: { id: `dossier.base.${seatId.split('.').pop()}` },
    objects: { conditions: { crisis: true }, actors: [{ id: `actor.base.${year}`, name: '书吏' }] },
  };
}

test.after(() => {
  core.disableRules();
  core.resetTickHooks();
  core.resetExtensions();
  core.setContentLoader(null);
  core.setExtensionContentLoader(null);
});

// ---------------------------------------------------------------------------
// 1) canonical 多入口清单 + resolveEntryYear 支持变体年
// ---------------------------------------------------------------------------
test('W10 变体清单：canonical 30 个多入口席 / 36 个额外入局年；entryOptionsYears = base ∪ variants；resolveEntryYear 接受全部变体年、拒绝非允许年（E_ENTRY_YEAR_MISMATCH/INVALID）；三席默认年 618/661/1713 可解析', async (t) => {
  await ensureSetup();
  assert.equal(VARIANT_PLAN.length, 30, '多入口席应为 30');
  assert.equal(ALL_VARIANTS.length, 36, '变体年应 36 个');
  assert.equal(new Set(ALL_VARIANTS.map((v) => `${v.seatId}@${v.year}`)).size, 36, '变体 key 唯一');
  const multi = canon.seats.filter((s) => Array.isArray(s.entryOptionsYears) && s.entryOptionsYears.length > 1);
  assert.equal(multi.length, 30, 'canonical 多入口席 30（data 未改 canonical）');
  const extra = multi.reduce((n, s) => n + s.entryOptionsYears.length - 1, 0);
  assert.equal(extra, 36, 'canonical 额外入局年 36');
  for (const p of VARIANT_PLAN) {
    const seat = canon.seatById[p.seatId];
    assert.ok(seat, `canonical 应含 ${p.seatId}`);
    const want = [...new Set([p.base, ...p.variants])].sort((a, b) => a - b);
    assert.deepEqual([...seat.entryOptionsYears].sort((a, b) => a - b), want, `${p.seatId}: entryOptionsYears 应 = base ∪ variants`);
    assert.equal(core.allowedEntryYears(seat).includes(p.base), true);
    for (const y of p.variants) {
      assert.equal(core.resolveEntryYear(seat, y), y, `${p.seatId}@${y}: resolveEntryYear 应接受变体年`);
      assert.equal(core.resolveEntryYear(seat, y), y);
    }
    // 非允许年仍拒绝
    let notAllowed = p.base + 4;
    while (want.includes(notAllowed)) notAllowed += 4;
    assert.throws(() => core.resolveEntryYear(seat, notAllowed), (e) => e.code === 'E_ENTRY_YEAR_MISMATCH' && Array.isArray(e.details?.allowed));
    assert.throws(() => core.resolveEntryYear(seat, p.base + 0.5), (e) => e.code === 'E_ENTRY_YEAR_INVALID');
  }
  for (const d of THREE_DEFAULT) {
    assert.equal(core.resolveEntryYear(canon.seatById[d.seatId], d.year), d.year, `三席默认年 ${d.seatId}@${d.year} 可解析`);
  }
  // 允许集合完整 = 全部 canonical allowedEntryYears
  const allAllowed = multi.flatMap((s) => s.entryOptionsYears);
  assert.equal(allAllowed.length, 36 + 30);
  t.diagnostic(`W10 plan: multi-entry seats=${multi.length} variants=${ALL_VARIANTS.length}; three default years resolvable: ${THREE_DEFAULT.map((d) => `${d.seatId.split('.').pop()}@${d.year}`).join(', ')}`);
});

// ---------------------------------------------------------------------------
// 2) 夹具：36 变体年引擎初始化（年/E 期/B 档/entryPeriodIndex/terminal/规则/变体标识/摘要/存读档）；base 不出现 variant 标记
// ---------------------------------------------------------------------------
test('W10 夹具：36 变体年 createGame → entryYear=变体年/entryPeriod=该年 E 期/time.bandId=该年 B 档/entryPeriodIndex/terminal 1900/规则启用/meta.content.variant+variantYear+variantKey+variantName/getSummary.variantYear；base 年不带 variant 标记', () => {
  core.disableRules();
  void canon;
  const seenBands = new Set();
  for (const v of ALL_VARIANTS) {
    const y = v.year;
    const seat = canon.seatById[v.seatId];
    assert.ok(seat, `canonical seat ${v.seatId}`);
    const s = core.createGame({ seatId: v.seatId, entryYear: y, seed: 7, canonical: canon, content: fixtureVariantBundle(v.seatId, y) });
    assert.equal(s.seatId, v.seatId);
    assert.equal(s.entryYear, y, `${v.seatId}@${y}: state.entryYear`);
    assert.equal(s.currentYear, y);
    assert.equal(s.entryPeriod, core.entryPeriodForYear(y, canon.entryPeriods).id, `${v.seatId}@${y}: entryPeriod = 该年 canonical E 期`);
    assert.equal(s.entryPeriodIndex, canon.entryPeriods.find((p) => p.id === s.entryPeriod).index);
    const wantBand = core.bandForYear(y, canon.baseBands).id;
    assert.equal(s.time.bandId, wantBand, `${v.seatId}@${y}: time.bandId = 该年 canonical B 档`);
    assert.equal(s.time.periodYears, canon.baseBands.find((b) => b.id === wantBand).periodYears);
    seenBands.add(s.time.bandId);
    assert.equal(s.time.bandStartYear !== undefined, true);
    assert.equal(s.world.terminalYear, 1900, '主盘终年 1900（不因变体年改变）');
    assert.equal(s.terminalYear, 1900);
    assert.equal(s.extension, undefined, '变体仍主盘席（非 20c）');
    assert.equal(s.rules?.enabled, true, `${v.seatId}@${y}: 内容有效 → 规则启用`);
    assert.equal(s.seat.entryYear, y);
    assert.equal(s.seat.bandId, wantBand);
    assert.ok(Array.isArray(s.seat.entryOptionYears) && s.seat.entryOptionYears.includes(y));
    assert.ok(s.seat.entryOptionYears.includes(v.base));
    // 变体标识（bundle 带 variant:true + variantYear）
    assert.equal(s.meta.content.variant, true, `${v.seatId}@${y}: meta.content.variant`);
    assert.equal(s.meta.content.variantYear, y);
    assert.equal(s.meta.content.variantKey, `${v.seatId}@${y}`);
    assert.equal(s.meta.content.variantName, `变体夹具（${y}）`);
    assert.equal(s.meta.content.seatId, v.seatId);
    assert.equal(s.meta.content.entryYear, y);
    assert.equal(typeof s.meta.content.counts, 'object');
    assert.ok(s.log.some((l) => l.kind === 'initialize_content' && l.variantYear === y), 'initialize_content log 带 variantYear');
    const summary = core.getSummary(s);
    assert.equal(summary.entryYear, y);
    assert.equal(summary.entryPeriod, s.entryPeriod);
    assert.equal(summary.bandId, wantBand);
    assert.equal(summary.variantYear, y);
    assert.equal(summary.terminalYear, 1900);
    // 存读档保留
    const j = core.serializeGame(s);
    const back = core.loadGame(j);
    assert.equal(core.serializeGame(back), j, `${v.seatId}@${y}: 存读档往返一致`);
    assert.equal(back.entryYear, y);
    assert.equal(back.entryPeriod, s.entryPeriod);
    assert.equal(back.time.bandId, wantBand);
    assert.equal(back.meta.content.variantYear, y);
    assert.equal(back.meta.content.variant, true);
    // 可推进（夹具内容无规则动作）：advanceYear 1 年 → 年份/时钟一致
    core.advanceYear(s, { years: 1 });
    assert.equal(s.currentYear, y + 1);
    assert.equal(s.time.year, y + 1);
  }
  assert.ok(seenBands.size >= 4, `36 变体年应覆盖多个年代档（实际 ${[...seenBands].join(',')}）`);
  // 三席默认年单独确认（E 期/B 档）
  const three = { 'seat.east-asia-core.tang-song': 618, 'seat.west-asia-north-africa.umayyad-abbasid': 661, 'seat.europe-mediterranean.prussia-germany': 1713 };
  for (const [sid, y] of Object.entries(three)) {
    const s = core.createGame({ seatId: sid, entryYear: y, seed: 7, canonical: canon, content: fixtureVariantBundle(sid, y) });
    assert.equal(s.entryYear, y);
    assert.equal(s.entryPeriod, core.entryPeriodForYear(y, canon.entryPeriods).id);
    assert.equal(s.time.bandId, core.bandForYear(y, canon.baseBands).id);
    assert.equal(s.rules?.enabled, true);
    assert.equal(s.meta.content.variantYear, y);
  }
  // base 夹具 bundle 不带 variant 标记 → meta.content 不出现 variant 字段（base/20c 形状不变）；带标记才出现
  for (const p of VARIANT_PLAN.slice(0, 6)) {
    const b = core.createGame({ seatId: p.seatId, entryYear: p.base, seed: 7, canonical: canon, content: fixtureBaseBundle(p.seatId, p.base) });
    assert.equal('variant' in b.meta.content, false, `${p.seatId} base: meta.content 不应带 variant`);
    assert.equal('variantYear' in b.meta.content, false);
    assert.equal('variantKey' in b.meta.content, false);
    assert.equal('variantName' in b.meta.content, false);
    assert.equal(core.getSummary(b).variantYear, null);
    assert.equal(b.entryYear, p.base);
    assert.equal(b.entryPeriod, core.entryPeriodForYear(p.base, canon.entryPeriods).id);
    assert.equal(b.time.bandId, core.bandForYear(p.base, canon.baseBands).id);
    assert.equal(b.rules?.enabled, true);
  }
  // 变体标记别名兼容：variant:<year>（数字/字符串）、variant:{year}、只有 variantYear、isVariant:true、seat.variant:true
  const sid = 'seat.europe-mediterranean.rome';
  const seat = canon.seatById[sid];
  for (const [label, patch] of [
    ['variant:number', { variant: -27 }],
    ['variant:string', { variant: '-27' }],
    ['variant:object', { variant: { year: -27 } }],
    ['variantYear-only', { variantYear: -27 }],
    ['isVariant', { isVariant: true }],
    ['seat.variant', { seatVariant: true }],
  ]) {
    const b = fixtureBaseBundle(sid, -27);
    if (label === 'seat.variant') {
      b.seat.entry_year = -27;
      b.seat.variant = true;
    } else {
      if (patch.seatVariant === undefined) Object.assign(b, patch);
      else b.seat.variant = true;
    }
    const s = core.createGame({ seatId: sid, entryYear: -27, seed: 7, canonical: canon, content: b });
    assert.equal(s.entryYear, -27);
    assert.equal(s.meta.content.variant, true, `variant marker alias ${label}`);
    assert.equal(s.meta.content.variantYear, -27);
    assert.equal(s.entryPeriod, core.entryPeriodForYear(-27, canon.entryPeriods).id, '前 27 年属 E 期 canonical 映射');
    assert.equal(s.time.bandId, core.bandForYear(-27, canon.baseBands).id);
    assert.equal(seat.entryOptionsYears.includes(-27), true);
  }
  core.disableRules();
});

// ---------------------------------------------------------------------------
// 3) 真实数据自动发现：36 变体年 content:'auto'（未落盘如实 skip + 报 missing；落盘后自动运行）
// ---------------------------------------------------------------------------
test('W10 真实变体自动发现：36 变体年 loadSeatContent→createGameAsync(content:\'auto\') → entryYear/entryPeriod(E 期)/time.bandId(B 档)/entryPeriodIndex/terminal 1900/rules enabled/meta.content（若 bundle 带标记则 variantYear）/存读档；未落盘变体如实 skip 并诊断 missing', async (t) => {
  await ensureSetup();
  const landed = [];
  const missing = [];
  for (const v of ALL_VARIANTS) {
    let r = null;
    try {
      r = await rt.loadSeatContent(v.seatId, v.year);
    } catch {
      r = null;
    }
    if (r && r.ok && r.bundle) landed.push({ ...v, bundle: r.bundle });
    else missing.push(`${v.seatId.split('.').pop()}@${v.year}:${(r && (r.status || (r.errors || [])[0] || 'unavailable')) || 'err'}`);
  }
  t.diagnostic(`W10 real variants: landed=${landed.length}/36 missing=${missing.length}${missing.length ? ' [' + missing.slice(0, 8).join(' | ') + (missing.length > 8 ? ' …' : '') + ']' : ''}`);
  if (landed.length === 0) {
    t.skip('W10 变体 36 年尚未落盘（packs/variants 未就绪；当前 loadSeatContent 变体年返回 invalid）→ 真实用例暂跳过；夹具用例已覆盖 36 变体年引擎初始化。data 落盘后本用例自动运行。');
    core.resetExtensions();
    core.disableRules();
    return;
  }
  let markerCount = 0;
  let noMarkerCount = 0;
  const bands = new Set();
  for (const v of landed) {
    core.disableRules();
    const s = await core.createGameAsync({ seatId: v.seatId, entryYear: v.year, seed: 7, content: 'auto' });
    assert.equal(s.seatId, v.seatId);
    assert.equal(s.entryYear, v.year, `${v.seatId}@${v.year}: state.entryYear=变体年`);
    assert.equal(s.currentYear, v.year);
    assert.equal(s.entryPeriod, core.entryPeriodForYear(v.year, canon.entryPeriods).id, `${v.seatId}@${v.year}: entryPeriod=该年 canonical E 期`);
    assert.equal(s.entryPeriodIndex, canon.entryPeriods.find((p) => p.id === s.entryPeriod).index);
    const wantBand = core.bandForYear(v.year, canon.baseBands).id;
    assert.equal(s.time.bandId, wantBand, `${v.seatId}@${v.year}: band=该年 canonical B 档`);
    assert.equal(s.time.year, v.year);
    assert.equal(s.world.terminalYear, 1900);
    assert.equal(s.extension, undefined);
    assert.equal(s.rules?.enabled, true, `${v.seatId}@${v.year}: 真实变体内容应启用规则`);
    assert.ok(s.meta.content && typeof s.meta.content === 'object', 'meta.content 应存在');
    assert.equal(s.meta.content.seatId, v.seatId);
    assert.equal(s.meta.content.entryYear, v.year);
    assert.ok(s.meta.content.counts && typeof s.meta.content.counts === 'object');
    bands.add(s.time.bandId);
    // data 标记（推荐 variant:true + variantYear）→ 引擎写入 meta.content；无标记时引擎不猜（如实诊断，不失败）
    const rawHasMarker = !!(v.bundle && (v.bundle.variant !== undefined || v.bundle.variantYear !== undefined || v.bundle.isVariant === true || (v.bundle.seat && (v.bundle.seat.variant === true || v.bundle.seat.is_variant === true || v.bundle.seat.isVariant === true))));
    if (rawHasMarker) {
      markerCount += 1;
      assert.equal(s.meta.content.variant, true, `${v.seatId}@${v.year}: bundle 带变体标记 → meta.content.variant=true`);
      assert.equal(s.meta.content.variantYear, v.year);
      assert.equal(s.meta.content.variantKey, `${v.seatId}@${v.year}`);
      assert.equal(core.getSummary(s).variantYear, v.year);
    } else {
      noMarkerCount += 1;
      assert.equal('variantYear' in s.meta.content, false, '无标记 bundle → 不臆造 variantYear');
    }
    // 存读档一致
    const j = core.serializeGame(s);
    const back = core.loadGame(j);
    assert.equal(core.serializeGame(back), j, `${v.seatId}@${v.year}: 存读档往返一致`);
    assert.equal(back.entryYear, v.year);
    assert.equal(back.entryPeriod, s.entryPeriod);
    assert.equal(back.time.bandId, wantBand);
    // 历史/摘要可读
    const h = core.evaluateHistory(s);
    assert.equal(h.ok, true);
    for (const k of SIX_DIMS) assert.ok(h.dimensions[k], `history.${k}`);
    assert.equal(core.getSummary(s).entryYear, v.year);
    assert.equal(core.getSummary(s).bandId, wantBand);
  }
  t.diagnostic(`W10 real variants OK: ${landed.length}/36 (missing ${missing.length}); parsed bands=[${[...bands].join(',')}]; bundle marker present=${markerCount} absent=${noMarkerCount}`);
  core.resetExtensions();
  core.disableRules();
});

// ---------------------------------------------------------------------------
// 4) 三席默认入口年（tang-song@618 / umayyad-abbasid@661 / prussia-germany@1713）：真实变体 init + 入口政策闭环 + 推进
// ---------------------------------------------------------------------------
test('W10 关键：三席默认入口年 tang-song@618、umayyad-abbasid@661、prussia-germany@1713 → content:\'auto\' 成功（年/E 期/B 档/规则）；可提政策 hasExecution → take adopted → advanceYear 自身 execution（fulfilled/flows）；advancePeriod；存读档/同 seed 确定性', async (t) => {
  await ensureSetup();
  const avail = [];
  for (const d of THREE_DEFAULT) {
    let r = null;
    try {
      r = await rt.loadSeatContent(d.seatId, d.year);
    } catch {
      r = null;
    }
    if (r && r.ok && r.bundle) avail.push({ ...d, bundle: r.bundle });
  }
  if (avail.length < THREE_DEFAULT.length) {
    const missing = THREE_DEFAULT.filter((d) => !avail.some((a) => a.seatId === d.seatId)).map((d) => `${d.seatId.split('.').pop()}@${d.year}`);
    t.skip(`三席默认入口年变体尚未全部落盘：missing=${missing.join(', ')}；夹具已覆盖这三年的引擎初始化（entryYear/E 期/B 档/meta.content.variantYear）。data 落盘后本用例自动运行。`);
    core.resetExtensions();
    core.disableRules();
    return;
  }
  const runOnce = async (d) => {
    core.disableRules();
    const s = await core.createGameAsync({ seatId: d.seatId, entryYear: d.year, seed: 7, content: 'auto' });
    assert.equal(s.entryYear, d.year, `${d.seatId}@${d.year}: entryYear`);
    assert.equal(s.currentYear, d.year);
    assert.equal(s.entryPeriod, core.entryPeriodForYear(d.year, canon.entryPeriods).id);
    assert.equal(s.time.bandId, core.bandForYear(d.year, canon.baseBands).id);
    assert.equal(s.world.terminalYear, 1900);
    assert.equal(s.rules?.enabled, true);
    assert.equal(s.extension, undefined);
    const list = core.listAvailablePolicyProposals(s);
    const withExec = list.filter((p) => p.hasExecution === true);
    assert.ok(withExec.length >= 1, `${d.seatId}@${d.year}: 入口应有 ≥1 个可提且带 execution 的模板（实际 available=${list.length}, hasExec=${withExec.length}）`);
    const pick = withExec[0];
    const regBefore = JSON.stringify(s.registers);
    const res = core.takePolicyProposal(s, { templateRef: pick.templateRef });
    assert.equal(res.ok, true, `${d.seatId}@${d.year}: takePolicyProposal 应成功（${res.reason ?? res.code ?? ''}）`);
    assert.equal(res.status, 'adopted');
    assert.ok(res.clauseId, '应生成 clauseId');
    assert.ok(s.policies.clauses[res.clauseId], 'clause 应在行');
    // 推进 2 年（自身 execution 应在某一年出现）
    core.advanceYear(s, { years: 1 });
    core.advanceYear(s, { years: 1 });
    assert.equal(s.currentYear, d.year + 2);
    const execs = s.tickLog.filter((x) => x.kind === 'execution').flatMap((x) => x.records || []);
    const rec = execs.filter((r) => r.targetType === 'clause' && r.targetId === res.clauseId);
    assert.ok(rec.length >= 1, `${d.seatId}@${d.year}: 采纳的 ${res.clauseId} 应出现在 execution 记录`);
    const first = rec[0];
    assert.ok(typeof first.status === 'string' && first.status.length > 0);
    // execution.js：flows 仅在有 flowResults 时出现（delayYears/distortion/条件未满足等可能无 flows）→ 有则必须是数组
    if (first.flows !== undefined) assert.ok(Array.isArray(first.flows), 'execution 记录的 flows 若存在应为数组');
    if (first.status === 'fulfilled') {
      assert.ok(Array.isArray(first.flows) && first.flows.length >= 1, 'fulfilled 时应有 flows');
      assert.ok(first.flows.every((f) => f.ok === true), 'flows 应成功应用');
      assert.notEqual(JSON.stringify(s.registers), regBefore, '领域量应发生变化');
    } else {
      t.diagnostic(`note: ${d.seatId}@${d.year} clause ${res.clauseId} 首年 execution status=${first.status}（非 fulfilled，flows=${JSON.stringify(first.flows || [])}；内容/条件性，不强制）`);
    }
    // 存读档一致 + 史评
    const j = core.serializeGame(s);
    const back = core.loadGame(j);
    assert.equal(core.serializeGame(back), j, `${d.seatId}@${d.year}: 存读档往返一致`);
    assert.equal(back.entryYear, d.year);
    const h = core.evaluateHistory(s);
    assert.equal(h.ok, true);
    return { summary: `adopted=${pick.templateRef} clause=${res.clauseId} exec=${rec.length} firstStatus=${first.status} flows=${(first.flows || []).length} year→${s.currentYear}`, json: j, state: s, clauseId: res.clauseId };
  };
  for (const d of avail) {
    const r1 = await runOnce(d);
    // 同 seed 确定性：再跑一次（create→take 同一首个 hasExec→advance 2 年）序列化应逐字节一致
    const r2 = await runOnce(d);
    assert.equal(r2.json, r1.json, `${d.seatId}@${d.year}: 同 seed 同操作应逐字节一致`);
    // advancePeriod：fresh state 逐拍推进 1 拍
    const s = await core.createGameAsync({ seatId: d.seatId, entryYear: d.year, seed: 7, content: 'auto' });
    const before = s.currentYear;
    const periodEndBefore = s.time.periodEndYear;
    assert.ok(s.time.periodEndYear > before || s.time.periodEndYear === 1900, '入局年在拍内');
    core.advancePeriod(s, { periods: 1 });
    assert.equal(s.currentYear, periodEndBefore, 'advancePeriod 到该拍结束年（入局年所在拍的 endYear）');
    assert.ok(s.currentYear >= before);
    t.diagnostic(`W10 three-default ${d.seatId.split('.').pop()}@${d.year}: entryPeriod=${r1.state.entryPeriod} band=${r1.state.time.bandId} ${r1.summary} advancePeriod→${s.currentYear}/${s.time.bandId} deterministic=true`);
  }
  core.resetExtensions();
  core.disableRules();
});

// ---------------------------------------------------------------------------
// 5) 全部已落盘变体：引擎真实入口政策闭环（hasExecution → take adopted → advanceYear 自身 execution）+ 存读档
// ---------------------------------------------------------------------------
test('W10 全部真实变体：每个已落盘变体年 createGameAsync→entry hasExecution 模板→take adopted→advanceYear 自身 execution（clause 记录+flows）→存读档；缺样本如实 skip/诊断', async (t) => {
  await ensureSetup();
  const landed = [];
  for (const v of ALL_VARIANTS) {
    let r = null;
    try {
      r = await rt.loadSeatContent(v.seatId, v.year);
    } catch {
      r = null;
    }
    if (r && r.ok && r.bundle) landed.push(v);
  }
  t.diagnostic(`W10 loop over real variants: landed=${landed.length}/36`);
  if (landed.length === 0) {
    t.skip('W10 变体尚未落盘 → 全部变体入口闭环用例暂跳过；data 落盘后自动运行。');
    core.resetExtensions();
    core.disableRules();
    return;
  }
  let okCount = 0;
  let noExec = 0;
  const lines = [];
  for (const v of landed) {
    core.disableRules();
    const s = await core.createGameAsync({ seatId: v.seatId, entryYear: v.year, seed: 7, content: 'auto' });
    assert.equal(s.rules?.enabled, true, `${v.seatId}@${v.year}: rules enabled`);
    const list = core.listAvailablePolicyProposals(s);
    const withExec = list.filter((p) => p.hasExecution === true);
    if (withExec.length === 0) {
      noExec += 1;
      throw new assert.AssertionError({ message: `${v.seatId}@${v.year}: 入口应有 ≥1 个可提且带 execution 的模板（available=${list.map((p) => p.templateRef).join(',') || 'none'}）` });
    }
    const pick = withExec[0];
    const res = core.takePolicyProposal(s, { templateRef: pick.templateRef });
    assert.equal(res.ok, true, `${v.seatId}@${v.year}: takePolicyProposal 应成功（${res.reason ?? res.code ?? ''}）`);
    assert.equal(res.status, 'adopted');
    assert.ok(res.clauseId);
    core.advanceYear(s, { years: 1 });
    core.advanceYear(s, { years: 1 });
    const execs = s.tickLog.filter((x) => x.kind === 'execution').flatMap((x) => x.records || []);
    const rec = execs.find((r) => r.targetType === 'clause' && r.targetId === res.clauseId);
    assert.ok(rec, `${v.seatId}@${v.year}: 采纳的 ${res.clauseId} 应出现在 execution 记录（自身执行）`);
    assert.ok(typeof rec.status === 'string' && rec.status.length > 0);
    // flows 仅在有 flowResults 时出现（见 execution.js）；有则必须是数组
    if (rec.flows !== undefined) assert.ok(Array.isArray(rec.flows), 'execution 记录的 flows 若存在应为数组');
    // 存读档一致
    const j = core.serializeGame(s);
    assert.equal(core.serializeGame(core.loadGame(j)), j, `${v.seatId}@${v.year}: 存读档往返一致`);
    okCount += 1;
    lines.push(`${v.seatId.split('.').pop()}@${v.year}:${pick.templateRef.split('.').pop()}→${rec.status}${Array.isArray(rec.flows) ? '(flows=' + rec.flows.length + ')' : ''}`);
  }
  t.diagnostic(`W10 variants entry-loop OK: ${okCount}/${landed.length} (landed); noExecSlots=${noExec}; ${lines.slice(0, 10).join(' | ')}${lines.length > 10 ? ' …' : ''}`);
  core.resetExtensions();
  core.disableRules();
});

// ---------------------------------------------------------------------------
// 6) base 120 席原年 & 20c 不回归
// ---------------------------------------------------------------------------
test('W10 base/20c 不回归：多入口席 base 年（tang-song@960、umayyad-abbasid@750、prussia-germany@1871、ottoman@1299）content:\'auto\' 仍成功且 meta.content 不带 variant；20c german-1914 仍 EXT20/X1914/2000 且不带 variant', async (t) => {
  await ensureSetup();
  for (const [seatId, baseYear] of [
    ['seat.east-asia-core.tang-song', 960],
    ['seat.west-asia-north-africa.umayyad-abbasid', 750],
    ['seat.europe-mediterranean.prussia-germany', 1871],
    ['seat.west-asia-north-africa.ottoman', 1299],
  ]) {
    core.disableRules();
    const s = await core.createGameAsync({ seatId, entryYear: baseYear, seed: 7, content: 'auto' });
    assert.equal(s.entryYear, baseYear, `${seatId}@${baseYear}: base 年仍按请求年`);
    assert.equal(s.currentYear, baseYear);
    assert.equal(s.entryPeriod, core.entryPeriodForYear(baseYear, canon.entryPeriods).id);
    assert.equal(s.time.bandId, core.bandForYear(baseYear, canon.baseBands).id);
    assert.equal(s.world.terminalYear, 1900);
    assert.equal(s.rules?.enabled, true, `${seatId}@${baseYear}: base 内容应启用规则`);
    assert.equal('variant' in s.meta.content, false, `${seatId}@${baseYear}: base bundle 不带变体标记 → meta.content 无 variant`);
    assert.equal('variantYear' in s.meta.content, false);
    assert.equal(core.getSummary(s).variantYear, null);
    const j = core.serializeGame(s);
    assert.equal(core.serializeGame(core.loadGame(j)), j);
  }
  // 20c 不回归
  core.disableRules();
  core.resetExtensions();
  await core.ensureExtension('20c');
  const g = await core.createGameAsync({ seatId: 'seat.20c.europe-mediterranean.german-empire-1914', entryYear: 1914, centuryExtension: true, seed: 7, content: 'ext20c' });
  assert.equal(g.extension, '20c');
  assert.equal(g.entryYear, 1914);
  assert.equal(g.entryPeriod, 'X1914');
  assert.equal(g.time.bandId, 'EXT20');
  assert.equal(g.world.terminalYear, 2000);
  assert.equal(g.rules?.enabled, true);
  assert.equal('variant' in g.meta.content, false, '20c 不带 variant 标记');
  assert.equal('variantYear' in g.meta.content, false);
  assert.equal(core.getSummary(g).variantYear, null);
  core.resetExtensions();
  core.disableRules();
});
