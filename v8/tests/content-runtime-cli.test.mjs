// W1 CLI 测试：v8:lint / v8:coverage 的区域包段（真实 writers 包）、--require-areas / --strict-areas 语义。
// 不假设 13 区包一定已全部落盘：断言“退出码与报告状态自洽”；齐备时另断言 78 格 60●18○ 全绿。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AREA_PACK_LOAD, AREA_PACKS, getAreaCoverageReport } from '../src/content/packs/index.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const NODE = process.execPath;
const LINT = path.join(ROOT, 'v8', 'tools', 'lint-content.mjs');
const COVERAGE = path.join(ROOT, 'v8', 'tools', 'coverage.mjs');
const run = (script, args = []) => spawnSync(NODE, [script, ...args], { cwd: ROOT, encoding: 'utf8', timeout: 120000 });

test('lint-content 默认运行包含区域包段；输出与退出码和 sections 自洽（不静默吞无效包）', () => {
  const r = run(LINT, ['--json']);
  const rep = JSON.parse(r.stdout);
  assert.ok(rep.sections.areas, '缺 areas 段');
  const a = rep.sections.areas;
  assert.equal(a.expected, 13);
  assert.equal(a.valid, Object.keys(AREA_PACKS).length);
  assert.equal(a.loaded, a.valid + a.invalid);
  assert.equal(a.ok, a.errors.length === 0);
  // 退出码：报告 ok ⇔ exit 0（无参数下）
  assert.equal(r.status, rep.ok ? 0 : 1, r.stderr + r.stdout.slice(-500));
  // 每个 present 但无效的包必须给出可读错误（rule_id + message）
  for (const e of a.errors) { assert.ok(e.rule_id && typeof e.message === 'string' && e.message.length > 0); }
  if (a.invalid > 0 || a.loadErrors.length > 0) {
    assert.equal(rep.ok, false);
    assert.ok(a.errors.length > 0, '存在无效/载入失败的区包却没有错误明细');
  }
  // 文本输出（非 quiet）含区域包段标题
  const rt = run(LINT, ['--quiet']);
  assert.match(rt.stdout, /区域包（W1，packs\/areas）/);
  assert.equal(rt.status, rep.ok ? 0 : 1);
});

test('lint-content --no-areas：只跑 W0 段（区域包段 skipped），W0 退出码不受区包影响', () => {
  const r = run(LINT, ['--json', '--no-areas', '--no-seats']);
  const rep = JSON.parse(r.stdout);
  assert.equal(rep.sections.areas.skipped, true);
  assert.equal(r.status, rep.ok ? 0 : 1);
  // W0 段本身应通过
  assert.equal(rep.sections.termRegistry.ok, true);
  assert.equal(rep.sections.gateAudit.ok, true);
  assert.equal(rep.sections.positive.ok, true);
  assert.equal(rep.sections.negative.ok, true);
  assert.equal(rep.sections.canonical.ok, true);
});

test('lint-content --require-areas：13 区包齐全有效才 exit 0；否则如实 exit 1 且报 E-PACK-MISSING/校验错误', () => {
  const r = run(LINT, ['--json', '--require-areas', '--no-seats']);
  const rep = JSON.parse(r.stdout);
  const a = rep.sections.areas;
  const ready = a.invalid === 0 && a.loadErrors.length === 0 && a.missing.length === 0;
  assert.equal(a.ok, ready);
  assert.equal(r.status, ready ? 0 : 1, `ready=${ready} status=${r.status}`);
  if (!ready) {
    for (const id of a.missing) assert.ok(a.errors.some((e) => e.rule_id === 'E-PACK-MISSING' && e.areaId === id) || a.invalid.includes(id), `缺失 ${id} 应报 E-PACK-MISSING`);
  }
});

test('coverage --json：区域包统计与 canonical 对账；退出码默认只看硬结构；--strict-areas 才因区包不全/无效失败', () => {
  const r = run(COVERAGE, ['--json']);
  const rep = JSON.parse(r.stdout);
  assert.equal(rep.hard.ok, true, 'canonical 硬结构应通过');
  assert.ok(rep.areas && !rep.areas.skipped);
  const a = rep.areas;
  assert.equal(a.expected, 13);
  assert.equal(a.valid, a.loaded - a.invalid);
  assert.equal(a.loaded + a.missing.length + a.loadErrors.length, 13);
  assert.equal(a.cells, a.valid * 6);
  assert.equal(a.matchingCells, a.presentCells);
  assert.equal(a.coverageCells, 78);
  // mismatches 里只允许“尚未落盘的区包”（missing-pack）；已落盘格的 ●/○ 必须与 canonical 一致
  assert.equal(a.mismatches.filter((m) => m.reason !== 'missing-pack').length, 0, JSON.stringify(a.mismatches.slice(0, 3)));
  // 未进入 AREA_PACKS 的区（未落盘 / 载入失败 / 校验未通过）在报告里都按 missing-pack 计 6 格
  assert.equal(a.mismatches.filter((m) => m.reason === 'missing-pack').length, 78 - a.valid * 6);
  assert.equal(r.status, 0, r.stderr);
  for (const id of a.missing) assert.ok(rep.gaps.some((g) => g.id === `area-pack:${id}` && g.status === 'missing'));
  for (const id of a.invalidPacks || []) assert.ok(rep.gaps.some((g) => g.id === `area-pack-invalid:${id}`));
  // --strict-areas：ready ⇔ exit 0
  const rs = run(COVERAGE, ['--json', '--strict-areas']);
  const reps = JSON.parse(rs.stdout);
  assert.equal(typeof reps.areas.invalid, 'number');
  const ready = reps.areas.invalid === 0 && reps.areas.loadErrors.length === 0 && reps.areas.mismatches.length === 0 && reps.areas.missing.length === 0;
  assert.equal(rs.status, ready ? 0 : 1, `ready=${ready}`);
});

test('coverage --no-areas：跳过区域包段（W0 行为），文本中区域包段标 SKIP', () => {
  const r = run(COVERAGE, ['--json', '--no-areas']);
  assert.equal(r.status, 0, r.stderr);
  const rep = JSON.parse(r.stdout);
  assert.equal(rep.areas.skipped, true);
  assert.equal(rep.areas.ok, true);
  const rt = run(COVERAGE, ['--no-areas']);
  assert.equal(rt.status, 0);
  assert.match(rt.stdout, /SKIP（--no-areas）/);
});

test('W1 收尾（13 区包齐全且有效时自动生效）：v8:lint / v8:lint --require-areas / v8:coverage --strict-areas 全部 exit 0，78 格 60●18○ 对账一致', (t) => {
  const load = AREA_PACK_LOAD;
  if (load.missing.length || load.invalid.length || load.loadErrors.length) {
    t.skip(`区包尚未齐全：valid=${load.summary.valid}/13 missing=${load.missing.length} invalid=${load.invalid.length} loadErrors=${load.loadErrors.length}`);
    return;
  }
  const cov = getAreaCoverageReport();
  assert.equal(cov.ok, true);
  assert.equal(cov.presentCells, 78);
  assert.equal(cov.matchingCells, 78);
  assert.equal(cov.playableCells, 60);
  assert.equal(cov.nonPlayableCells, 18);
  const r1 = run(LINT, ['--quiet', '--no-seats']); // W1 收尾门只看区包段；seat packs 另有 W2 收尾门
  assert.equal(r1.status, 0, r1.stdout + r1.stderr);
  assert.match(r1.stdout, /13\/13 有效/);
  const r2 = run(LINT, ['--json', '--require-areas', '--no-seats']);
  assert.equal(r2.status, 0, r2.stdout.slice(-400));
  const r3 = run(COVERAGE, ['--json', '--strict-areas']);
  assert.equal(r3.status, 0, r3.stderr);
  const rep3 = JSON.parse(r3.stdout);
  assert.equal(rep3.areas.valid, 13);
  assert.equal(rep3.areas.missing.length, 0);
  assert.equal(rep3.areas.cells, 78);
  assert.equal(rep3.areas.playableCells, 60);
  assert.equal(rep3.areas.nonPlayableCells, 18);
});
