// W0 数据层测试：命令行可独立运行；正例 exit 0、反例 exit 1；coverage 输出 JSON/文本；参数错误 exit 2。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync, rmSync, existsSync, mkdirSync } from 'node:fs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const NODE = process.execPath;
const LINT = path.join(ROOT, 'v8', 'tools', 'lint-content.mjs');
const COVERAGE = path.join(ROOT, 'v8', 'tools', 'coverage.mjs');

function run(script, args = [], opts = {}) {
  return spawnSync(NODE, [script, ...args], { cwd: ROOT, encoding: 'utf8', timeout: 120000, ...opts });
}

test('lint-content：W0 段（--no-areas，真实 canonical）exit 0，输出 PASS', () => {
  const r = run(LINT, ['--quiet', '--no-areas', '--no-seats']);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /术语注册表/);
  assert.match(r.stdout, /反例夹具：60 个，60 个按期望报错/);
  assert.match(r.stdout, /结论：lint 全部通过/);
});

test('lint-content --json：可解析；sections 全 ok；正例 18/18、反例 60/60', () => {
  const r = run(LINT, ['--json', '--no-areas', '--no-seats']);
  assert.equal(r.status, 0, r.stderr);
  const rep = JSON.parse(r.stdout);
  assert.equal(rep.ok, true);
  assert.equal(rep.sections.areas.skipped, true);
  assert.equal(rep.sections.termRegistry.ok, true);
  assert.equal(rep.sections.gateAudit.ok, true);
  assert.equal(rep.sections.positive.ok, true);
  assert.equal(rep.sections.negative.ok, true);
  assert.equal(rep.sections.negative.count, 60);
  assert.equal(rep.sections.negative.results.filter((x) => x.pass).length, 60);
  assert.equal(rep.sections.canonical.ok, true);
  assert.equal(rep.sections.canonical.source, 'canonical');
  assert.equal(rep.sections.canonical.counts.seats, 120);
});

test('lint-content --no-canonical 与 --fixture 均可独立运行（不依赖真实 canonical；W0 段用 --no-areas 隔离 writer 区包）', () => {
  const r1 = run(LINT, ['--no-canonical', '--no-areas', '--no-seats', '--json']);
  assert.equal(r1.status, 0, r1.stderr);
  const rep1 = JSON.parse(r1.stdout);
  assert.equal(rep1.sections.canonical.skipped, true);
  assert.equal(rep1.ok, true);
  const r2 = run(LINT, ['--fixture', '--no-areas', '--no-seats', '--quiet']);
  assert.equal(r2.status, 0, r2.stdout + r2.stderr);
  assert.match(r2.stdout, /来源：fixture/);
});

test('lint-content 单文件：正例 exit 0；反例（石器时代→自由主义）exit 1 且报 E-ANACHRON-001', () => {
  const pos = path.join(ROOT, 'v8', 'content-fixtures', 'positive', 'single-current-minquan-1895.mjs');
  const neg = path.join(ROOT, 'v8', 'content-fixtures', 'negative', 'single-anachron-b0-liberalism.mjs');
  const rp = run(LINT, [pos]);
  assert.equal(rp.status, 0, rp.stdout + rp.stderr);
  assert.match(rp.stdout, /PASS/);
  const rn = run(LINT, [neg]);
  assert.equal(rn.status, 1, '反例必须非零退出');
  assert.match(rn.stdout, /E-ANACHRON-001/);
  assert.match(rn.stdout, /结论：目标文件校验失败/);
});

test('coverage：默认 exit 0，输出 9/13/54/6/10/120/14、78 格 60●/18○、欧洲 15/120=12.5%，并诚实列缺口', () => {
  const r = run(COVERAGE);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /审核大区 9\/9 ｜ 操作区 13\/13 ｜ 次区域 54\/54 ｜ 年代档 6\/6 ｜ 入局年段 10\/10/);
  assert.match(r.stdout, /可玩席 120\/120（主名单 64\/64 \+ 同批 56\/56） ｜ 网络 14\/14（6 族）/);
  assert.match(r.stdout, /覆盖矩阵 78\/78 格：● 60\/60、○ 18\/18/);
  assert.match(r.stdout, /欧洲—地中海：15\/120 = 12\.5%/);
  assert.match(r.stdout, /硬结构校验：PASS/);
  assert.match(r.stdout, /W0\/W1 缺口/);
  assert.match(r.stdout, /区域包（W1，packs\/areas/);
  assert.match(r.stdout, /不称 W0 为交付|不证明配额全部达标|不证明配额全部达标/);
});

test('coverage --json：可解析；与 validateCanonical 计数一致；--fixture 计数同样正确且标记夹具', () => {
  const r = run(COVERAGE, ['--json']);
  assert.equal(r.status, 0, r.stderr);
  const rep = JSON.parse(r.stdout);
  assert.equal(rep.hard.ok, true);
  assert.equal(rep.source, 'canonical');
  assert.equal(rep.isFixture, false);
  assert.equal(rep.counts.auditRegions, 9); assert.equal(rep.counts.areas, 13); assert.equal(rep.counts.subregions, 54);
  assert.equal(rep.counts.bands, 6); assert.equal(rep.counts.entryPeriods, 10); assert.equal(rep.counts.seats, 120);
  assert.equal(rep.counts.mainListSeats, 64); assert.equal(rep.counts.sameBatchSeats, 56); assert.equal(rep.counts.networks, 14);
  assert.equal(rep.counts.coverageCells, 78); assert.equal(rep.counts.playableCells, 60); assert.equal(rep.counts.aiCells, 18);
  assert.equal(rep.counts.europeSeats, 15);
  assert.equal(rep.matrix.length, 13);
  assert.ok(rep.quotaChecks.some((q) => q.status === 'gap' || q.status === 'missing_data'));
  const rf = run(COVERAGE, ['--fixture', '--json']);
  assert.equal(rf.status, 0, rf.stderr);
  const repf = JSON.parse(rf.stdout);
  assert.equal(repf.isFixture, true);
  assert.equal(repf.counts.seats, 120);
  assert.equal(repf.counts.playableCells, 60);
  assert.equal(repf.counts.aiCells, 18);
  assert.equal(repf.counts.europeSeats, 15);
  assert.match(rf.stderr, /工程夹具|非终稿/);
});

test('coverage --out：同时写 JSON 文件与 stdout 文本；文件可解析', () => {
  const outFile = path.join(ROOT, 'v8', 'dist', 'w0-coverage-test.json');
  mkdirSync(path.dirname(outFile), { recursive: true });
  const r = run(COVERAGE, ['--out', outFile]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /《执国》v8\.1 W0 覆盖报告/);
  assert.equal(existsSync(outFile), true);
  const rep = JSON.parse(readFileSync(outFile, 'utf8'));
  assert.equal(rep.hard.ok, true);
  assert.equal(rep.counts.seats, 120);
  rmSync(outFile, { force: true });
});

test('参数错误：lint-content 未知参数 exit 2；coverage 指定不存在 canonical exit 2；--help exit 0', () => {
  const r1 = run(LINT, ['--no-such-flag']);
  assert.equal(r1.status, 2);
  const r2 = run(COVERAGE, ['--canonical', path.join(ROOT, 'v8', 'does-not-exist.js'), '--strict-canonical']);
  assert.equal(r2.status, 2);
  const h1 = run(LINT, ['--help']);
  assert.equal(h1.status, 0);
  assert.match(h1.stdout, /用法/);
  const h2 = run(COVERAGE, ['--help']);
  assert.equal(h2.status, 0);
  assert.match(h2.stdout, /用法/);
});
