#!/usr/bin/env node
// v8/src/ui/smoke.mjs — 可选浏览器冒烟：用本机 Playwright（全局 @playwright/mcp 的依赖，或 PLAYWRIGHT_PATH）打开 dist/index.html，
// 走真实入口（E0–E9 → 年代画卷 → 处境卡 → 进入此席 → 局面/资料/回应/六环/看世界/执政盟约 → 索引 → 沿土地），
// 记录 console error / pageerror、页面禁词与关键断言，并把截图写到 temp/v8-ui-dev/。
// 用法：node v8/src/ui/smoke.mjs [--out <dir>] [--file <html>]
// 说明：找不到 Playwright 时退出码 0 并打印 SKIP（不阻断）；断言/console error 失败时退出码 1。
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import { findForbiddenTerms } from './forbidden.js';
import { UI_FORBIDDEN_DISPLAY_TERMS } from '../content/terms/registry.js';
import { PACK_FILES } from './area-packs.generated.js';
import { SEAT_PACK_BUNDLES } from './seat-packs.generated.js';
import {
  EXT20_SEAT_IDS as EXT20_GEN_SEED_IDS, EXT20_PACK_FILES_PRESENT as EXT20_GEN_PRESENT,
  EXT20_SEED_EXPECTED as EXT20_GEN_SEED_EXPECTED, EXT20_PLANNED as EXT20_GEN_PLANNED,
  EXT20_ENTRY_PERIODS as EXT20_GEN_PERIODS, EXT20_SEATS as EXT20_GEN_SEATS,
  EXT20_NODE_IDS as EXT20_GEN_NODE_IDS, EXT20_NODE_SPECS as EXT20_GEN_NODE_SPECS, EXT20_EVENT_IDS as EXT20_GEN_EVENT_IDS,
  EXT20_SUCCESSOR_EDGES as EXT20_GEN_EDGES,
} from './ext20-packs.generated.js';
import { W7_SEAT_IDS as W7_MANIFEST_SEAT_IDS, W8_SEAT_IDS as W8_MANIFEST_SEAT_IDS } from '../content/packs/manifest.js';
import { SEATS as CANON_SEATS_W9 } from '../content/canonical/index.js';
import { VARIANT_EXPECTED, VARIANT_PRESENT_COUNT, VARIANT_SKIPPED, VARIANT_YEARS, VARIANT_BY_KEY } from './variants.generated.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const v8Dir = path.resolve(here, '../..');

function arg(name, def = null) {
  const i = process.argv.indexOf(name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : def;
}

function loadPlaywright() {
  const require = createRequire(import.meta.url);
  const ap = process.env.APPDATA || '';
  const candidates = [
    process.env.PLAYWRIGHT_PATH,
    ap && path.join(ap, 'npm/node_modules/@playwright/mcp/node_modules/playwright'),
    ap && path.join(ap, 'npm/node_modules/playwright'),
    'playwright',
  ].filter(Boolean);
  for (const c of candidates) {
    try {
      return require(c);
    } catch { /* try next */ }
  }
  return null;
}

const pw = loadPlaywright();
if (!pw) {
  console.log('[ui-smoke] SKIP：未找到 Playwright（可设 PLAYWRIGHT_PATH 或全局安装）；本脚本为可选冒烟。');
  process.exit(0);
}

const outDir = path.resolve(arg('--out', path.resolve(v8Dir, '../../../../temp/v8-ui-dev')));
const htmlFile = path.resolve(arg('--file', path.join(v8Dir, 'dist/index.html')));
const baseUrl = pathToFileURL(htmlFile).href;
await fs.mkdir(outDir, { recursive: true });

const checks = [];
// W10：年份短标签（负年 → 前N；正年原样）
const w10Short = (y) => { const n = Number(y); return !Number.isFinite(n) ? String(y) : (n < 0 ? `前${-n}` : String(n)); };
function check(name, cond, detail = '') {
  checks.push({ name, ok: Boolean(cond), detail: String(detail).slice(0, 400) });
  if (!cond) console.log(`[ui-smoke] FAIL  ${name}  ${detail}`);
}

async function launch() {
  const tries = [
    () => pw.chromium.launch({ headless: true }),
    () => pw.chromium.launch({ headless: true, executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe' }),
    () => pw.chromium.launch({ headless: true, channel: 'msedge' }),
    () => pw.chromium.launch({ headless: true, executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' }),
  ];
  let lastErr;
  for (const t of tries) {
    try { return await t(); } catch (e) { lastErr = e; }
  }
  throw lastErr;
}

const forbiddenHits = [];
/**
 * 界面文案禁词审计：收集 #app 的可见文本，但跳过 [data-ui-scan="skip"]（W1 区域包正文等数据层内容，
 * 由数据层 lint 按 UI_FORBIDDEN_DISPLAY_TERMS 把关，另行检查）。与 forbidden.js 的 scanElementText 口径一致。
 */
async function auditText(page, where) {
  const txt = await page.evaluate(() => {
    const root = document.getElementById('app') || document.body;
    if (!root) return '';
    const collect = (node) => {
      if (node.nodeType === 3) return (node.nodeValue || '') + '\n';
      if (node.nodeType !== 1) return '';
      const tag = node.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEMPLATE') return '';
      if (node.hidden || node.getAttribute('aria-hidden') === 'true') return '';
      if (node.getAttribute('data-ui-scan') === 'skip') return '';
      let out = '';
      for (const c of node.childNodes) out += collect(c);
      return out;
    };
    return collect(root);
  });
  const hits = findForbiddenTerms(txt);
  if (hits.length) forbiddenHits.push({ where, hits: [...new Set(hits)] });
  return txt;
}

/** W1 区域包正文（数据层内容）：按数据层的显示禁词表检查（不按界面扩展词表，避免误伤史料用语）。 */
async function auditPackContent(page, where) {
  // 注：“此档不生成的概念（反时代错置）”清单本身就是把这些词列为“不生成”，属否定清单（数据层 lint 亦不扫该字段）；
  // 其余区域包正文按数据层显示禁词表检查。
  const txt = await page.evaluate(() => {
    const cells = Array.from(document.querySelectorAll('.area-cell'));
    const parts = [];
    for (const el of cells) {
      const clone = el.cloneNode(true);
      clone.querySelectorAll('.area-forbidden').forEach((n) => n.remove());
      parts.push(clone.textContent || '');
    }
    return parts.join('\n');
  });
  const hits = UI_FORBIDDEN_DISPLAY_TERMS.filter((t) => txt.includes(t));
  if (hits.length) forbiddenHits.push({ where, hits: [...new Set(hits)] });
  return txt;
}

let browser;
const consoleErrors = [];
const consoleWarnings = [];
const pageErrors = [];
const info = {};

try {
  browser = await launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 960 }, locale: 'zh-CN' });
  const page = await context.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
    else if (msg.type() === 'warning') consoleWarnings.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(String(err && err.stack ? err.stack : err)));

  // ---------- 1) 入口 ----------
  await page.goto(baseUrl, { waitUntil: 'load' });
  await page.waitForSelector('.doors .door', { timeout: 15000 });
  const doors = await page.locator('.doors .door').count();
  check('入口：10 扇年代门', doors === 10, `doors=${doors}`);
  const heroTitle = await page.locator('.hero-title').innerText();
  check('入口：标题为“世界不是一条阶梯。”', heroTitle.includes('世界不是一条阶梯'), heroTitle);
  const entryText = await auditText(page, 'entry');
  check('入口：无“主名单/同批”工程字样', !/主名单|同批/.test(entryText));
  await page.screenshot({ path: path.join(outDir, '01-entry.png'), fullPage: true });

  // 年段可入局席数（与 canonical seatsForEntry 对齐：E0=1 / E4=51 / E8=27）
  info.periodScope = {};
  for (const pid of ['E0', 'E1', 'E4', 'E8', 'E9']) {
    await page.locator(`.doors .door[data-period="${pid}"]`).click();
    await page.waitForFunction((id) => {
      const el = document.querySelector('.world-scroll .mono-id');
      return el && el.textContent.trim() === id;
    }, pid);
    const scope = await page.locator('.world-scroll .scope-line').innerText();
    info.periodScope[pid] = scope.replace(/\s+/g, ' ').trim();
  }
  check('E0 年段可入局席数＝1', /共 1 席可入局/.test(info.periodScope.E0 || ''), info.periodScope.E0);
  check('E8 年段可入局席数＝27', /共 27 席可入局/.test(info.periodScope.E8 || ''), info.periodScope.E8);
  // ○ 格说明（canonical COVERAGE）：E0/B0 有 12 个区无入局席，但以 AI 世界/复合内容存在
  await page.locator('.doors .door[data-period="E0"]').click();
  await page.waitForFunction(() => { const el = document.querySelector('.world-scroll .mono-id'); return el && el.textContent.trim() === 'E0'; });
  await page.waitForSelector('.coverage-note');
  const covE0 = (await page.locator('.coverage-note').innerText()).replace(/\s+/g, ' ');
  info.coverageE0 = covE0;
  check('E0：○ 格操作区诚实说明（AI 世界 / 复合内容存在，不是空缺）', /AI 世界 \/ 复合内容存在/.test(covE0) && /此档无入局席的操作区（/.test(covE0), covE0);
  check('E0：○ 格列出 12 个操作区', (covE0.match(/、/g) || []).length >= 11, covE0);
  await auditText(page, 'entry-E0');
  // W1 区域包面板（E0 / B0）：○ 格只作“无起始席 · AI/复合内容”，不写成可玩或解锁
  const e0RegionSummaries = (await page.locator('#region-cells .region-detail .region-summary').allInnerTexts()).map((t) => t.replace(/\s+/g, ' '));
  check('W1 区域包 E0：13 个操作区可展开', e0RegionSummaries.length === 13, `details=${e0RegionSummaries.length}`);
  check('W1 区域包 E0：○ 格明示“本档无起始席 · AI/复合内容”', e0RegionSummaries.filter((t) => t.includes('本档无起始席')).length === 12, `noStart=${e0RegionSummaries.filter((t) => t.includes('本档无起始席')).length}`);
  info.regionE0 = { summaries: e0RegionSummaries.length, noStart: e0RegionSummaries.filter((t) => t.includes('本档无起始席')).length };

  // ---------- 2) 年代画卷（E8）与按大区筛 ----------
  await page.locator('.doors .door[data-period="E8"]').click();
  await page.waitForSelector('.doors .door.is-active[data-period="E8"]');
  await page.waitForSelector('.world-scroll .seat-card');
  const cards6 = await page.locator('.world-scroll .seat-card').count();
  check('年代画卷：首屏 6 张卡（E8 共 27 席）', cards6 === 6, `cards=${cards6}`);
  const scopeE8 = await page.locator('.world-scroll .scope-line').innerText();
  const chips = page.locator('.world-scroll .chip');
  const chipCount = await chips.count();
  check('年代画卷：大区筛选 chips ≥ 2', chipCount >= 2, `chips=${chipCount}`);
  info.e8Regions = await chips.allInnerTexts();
  await page.screenshot({ path: path.join(outDir, '02-world-E8.png'), fullPage: true });
  if (chipCount >= 2) {
    await chips.nth(1).click();
    await page.waitForFunction(() => {
      const el = document.querySelector('.world-scroll .scope-line');
      return el && el.textContent.includes('当前筛');
    });
    info.e8RegionFiltered = (await page.locator('.world-scroll .scope-line').innerText()).replace(/\s+/g, ' ').trim();
    await chips.nth(0).click();
  }
  // 展开全部
  const expandBtn = page.locator('.world-scroll .grid-foot .btn');
  if (await expandBtn.count()) {
    await expandBtn.first().click();
    await page.waitForFunction(() => document.querySelectorAll('.world-scroll .seat-card').length > 6);
    const expanded = await page.locator('.world-scroll .seat-card').count();
    check('年代画卷：展开全部后 27 张卡', expanded === 27, `cards=${expanded}`);
    await page.screenshot({ path: path.join(outDir, '02b-world-E8-expanded.png'), fullPage: true });
  }

  // ---------- 2b) W1 区域包（年代画卷 · E8 / B5） ----------
  check('W1 区域包：年代画卷含“区域处境”面板', (await page.locator('#region-cells').count()) === 1);
  const regionDetails = await page.locator('#region-cells .region-detail').count();
  check('W1 区域包：13 个操作区可展开', regionDetails === 13, `details=${regionDetails}`);
  const packCellsInPanel = await page.locator('#region-cells .region-detail .area-cell').count();
  const regionScope = (await page.locator('#region-cells .scope-line').innerText()).replace(/\s+/g, ' ');
  info.regionE8 = { packsBuilt: PACK_FILES.length, regionCells: packCellsInPanel, scope: regionScope };
  const mScope = regionScope.match(/本档 B5 已写 (\d+) 区/);
  check('W1 区域包：本档已写区数＝实际渲染年代格数', Boolean(mScope) && Number(mScope[1]) === packCellsInPanel, `${regionScope} / rendered=${packCellsInPanel}`);
  check('W1 区域包：已落盘区数＝构建时导入的包文件数', new RegExp(`已落盘 ${PACK_FILES.length}/13 区`).test(regionScope), regionScope);
  if (packCellsInPanel > 0) {
    const withCell = page.locator('#region-cells .region-detail:has(.area-cell)').first();
    await withCell.locator('summary').click();
    await page.waitForSelector('#region-cells .region-detail[open] .area-cell');
    const cellText = (await withCell.locator('.area-cell').innerText()).replace(/\s+/g, ' ');
    check('W1 区域包：格子含当时条件/观念实例/不生成概念/来源', ['当时条件（存在什么、缺什么）', '当时可出现的观念 / 思潮实例（本地命名）', '此档不生成的概念（反时代错置）', '来源'].every((k) => cellText.includes(k)) && cellText.length > 80, cellText.slice(0, 120));
    info.regionSample = cellText.slice(0, 260);
    const detailSummary = (await withCell.locator('summary').innerText()).replace(/\s+/g, ' ');
    check('W1 区域包：显示 ●/○ 覆盖徽标', /本档有起始席|本档无起始席/.test(detailSummary), detailSummary);
    await auditPackContent(page, 'area-pack-E8');
    await auditText(page, 'entry-region-open');
    await page.screenshot({ path: path.join(outDir, '02c-region-cells.png'), fullPage: true });
  }
  const missingHere = await page.locator('#region-cells .region-detail:not(:has(.area-cell))').count();
  check('W1 区域包：缺包/缺格＝13 − 已写区', missingHere === 13 - packCellsInPanel, `missing=${missingHere} cells=${packCellsInPanel}`);
  if (missingHere > 0) {
    const missDetail = page.locator('#region-cells .region-detail:not(:has(.area-cell))').first();
    await missDetail.locator('summary').click();
    const missText = (await missDetail.innerText()).replace(/\s+/g, ' ');
    check('W1 区域包：缺包处标 W1 缺口/未落盘，不造假内容', /W1 区域包未落盘/.test(missText) && /W1 缺口/.test(missText) && /尚未落盘或不可读取/.test(missText), missText.slice(0, 160));
  }

  // ---------- 3) 处境卡 ----------
  await page.locator('.world-scroll .seat-card .card-link').first().click();
  await page.waitForSelector('.card-view .page-title');
  const cardSeat = (await page.locator('.card-view .page-title').innerText()).trim();
  const modeCount = await page.locator('.mode-opt').count();
  check('处境卡：世界模式 3 案', modeCount === 3, `modes=${modeCount}`);
  // W4：席位包卡在 badge-line 下另加 .seat-pack-badges；取首个（canonical 证据/复合标注）
  const compBadge = await page.locator('.card-view .badge-line').first().innerText();
  check('处境卡：显示证据/复合标注', /复合|史实骨架|待 W1/.test(compBadge), compBadge.replace(/\s+/g, ' '));
  const cardText = await auditText(page, 'card');
  check('处境卡：不出现“主名单/同批”', !/主名单|同批/.test(cardText));
  check('处境卡：含“证据与出处”', cardText.includes('证据与出处'));
  await page.screenshot({ path: path.join(outDir, '03-card.png'), fullPage: true });

  // ---------- 4) 进入此席（内核 createGame） ----------
  await page.locator('.btn-enter').click();
  await page.waitForSelector('.shell-head', { timeout: 20000 });
  await page.waitForSelector('.shell-clock', { timeout: 20000 });
  const banner = await page.locator('.engine-banner').count();
  info.engineBanner = banner ? await page.locator('.engine-banner').innerText() : null;
  info.clockCells = await page.locator('.shell-clock > div').allInnerTexts();
  check('壳：显示当前年份/年代档/世代/世界拍/世界模式 5 格', info.clockCells.length === 5, `cells=${info.clockCells.length}`);
  check('壳：内核 createGame 已接入（无未就绪横幅）', banner === 0, info.engineBanner || 'no banner');
  const seatTitle = (await page.locator('.shell-title').innerText()).trim();
  check('壳：席位标题与处境卡一致', seatTitle === cardSeat, `${seatTitle} vs ${cardSeat}`);
  const overviewText = await auditText(page, 'overview');
  check('局面：含“你的执政席/本期在动/暗流/待定/可走的路”', ['你的执政席', '本期在动', '暗流', '待定', '可走的路'].every((k) => overviewText.includes(k)));
  check('局面：含接入状态（W0–W3）', /接入状态 · W0/.test(overviewText), overviewText.match(/接入状态 · [^ ]+/)?.[0] || '');
  check('局面：含 W1 区域包接入状态行', overviewText.includes('W1 区域包') && /已落盘 \d+\/\d+ 区/.test(overviewText));
  await page.screenshot({ path: path.join(outDir, '04-overview.png'), fullPage: true });

  // W2：非试点席（晚清自强，若未纳入席位包）应显示 W2 缺口占位
  if (!SEAT_PACK_BUNDLES['seat.east-asia-core.late-qing']) {
    const w2GapText = (await page.locator('#w2-content').innerText()).replace(/\s+/g, ' ');
    check('W2 缺口：非试点席标“未载入 W2 试点席位包 / W2 缺口”', /W2 缺口/.test(w2GapText) && /未载入 W2 试点席位包/.test(w2GapText), w2GapText.slice(0, 160));
  }

  // ---------- 4b) W1 规则状态 + 受控推进（真实 tick，仅工程验证） ----------
  const w1Panel = page.locator('#w1-rules');
  check('局面：含 W1 工程验证面板', (await w1Panel.count()) === 1);
  const w1TextBefore = (await w1Panel.innerText()).replace(/\s+/g, ' ');
  check('W1 面板：显示规则账目（政策/义务/关系/结果/tickLog）', ['规则层', '规则计数', '政策 / 义务 / 关系 / 结果', 'tickLog'].every((k) => w1TextBefore.includes(k)), w1TextBefore.slice(0, 160));
  check('W1 面板：无 null/undefined 字样', !/null|undefined/.test(w1TextBefore), w1TextBefore.slice(0, 200));
  const yearBeforeAdv = Number((((await page.locator('.shell-clock > div').nth(0).innerText()).match(/(\d+)\s*年/) || [])[1]));
  const tickCountOf = async () => {
    const t = await page.locator('#w1-rules .rule-ledger').innerText();
    const m = t.match(/tickLog\s*\n?\s*(\d+)\s*条/);
    return m ? Number(m[1]) : -1;
  };
  const tickBefore = await tickCountOf();
  if ((await page.locator('.advance-actions .btn').count()) >= 2) {
    await page.locator('.advance-actions .btn', { hasText: '推进一年' }).click();
    await page.waitForSelector('.advance-result:not([hidden])');
    await page.waitForFunction((n) => { const el = document.querySelector('.shell-clock > div'); return el && new RegExp(`${n}\\s*年`).test(el.textContent); }, yearBeforeAdv + 1);
    const yearAfterAdv = Number((((await page.locator('.shell-clock > div').nth(0).innerText()).match(/(\d+)\s*年/) || [])[1]));
    check('W1 推进一年：真实年份 +1', yearAfterAdv === yearBeforeAdv + 1, `${yearBeforeAdv} → ${yearAfterAdv}`);
    const advText = (await page.locator('.advance-result').innerText()).replace(/\s+/g, ' ');
    check('W1 推进一年：显示真实 tickLog 增量', /新增 tickLog [1-9]\d* 条/.test(advText), advText);
    const w1TextAfter = (await w1Panel.innerText()).replace(/\s+/g, ' ');
    check('W1 规则：首次推进后 state.rules 已启用', /已启用 · w\d/.test(w1TextAfter), w1TextAfter.slice(0, 260));
    check('W1 推进后：面板无 null/undefined 字样', !/null|undefined/.test(w1TextAfter));
    const tickAfter1 = await tickCountOf();
    check('W1 规则：tickLog 条数增加', tickAfter1 > tickBefore, `${tickBefore} → ${tickAfter1}`);
    info.w1advanceYear = { before: yearBeforeAdv, after: yearAfterAdv, ticksBefore: tickBefore, ticksAfter: tickAfter1, result: advText.slice(0, 260) };
    // 再推进一拍（世界拍）
    const yearBeforeBeat = yearAfterAdv;
    await page.locator('.advance-actions .btn', { hasText: '推进一拍' }).click();
    await page.waitForFunction((y) => { const r = document.querySelector('.advance-result'); const el = document.querySelector('.shell-clock > div'); return r && r.textContent.includes('推进一拍') && el && !new RegExp(`(^|\\D)${y}\\s*年`).test(el.textContent.replace('公元前', '前')); }, yearBeforeBeat);
    const yearAfterBeat = Number((((await page.locator('.shell-clock > div').nth(0).innerText()).match(/(\d+)\s*年/) || [])[1]));
    const beatText = (await page.locator('.advance-result').innerText()).replace(/\s+/g, ' ');
    check('W1 推进一拍：世界拍推进且年份变化', yearAfterBeat !== yearBeforeBeat && /推进一拍/.test(beatText), `${yearBeforeBeat} → ${yearAfterBeat} · ${beatText.slice(0, 120)}`);
    const tickAfter2 = await tickCountOf();
    check('W1 推进一拍：tickLog 继续增加', tickAfter2 > tickAfter1, `${tickAfter1} → ${tickAfter2}`);
    info.w1advanceBeat = { before: yearBeforeBeat, after: yearAfterBeat, ticksAfter: tickAfter2, result: beatText.slice(0, 260) };
    await auditText(page, 'overview-after-advance');
    await page.screenshot({ path: path.join(outDir, '04b-overview-w1-advance.png'), fullPage: true });
    info.yearAfterW1 = yearAfterBeat;
  } else {
    check('W1 推进按钮存在（内核 enableRules/advance API 可用时）', false, '未找到推进按钮');
  }

  // ---------- 5) 资料六卷 ----------
  await page.locator('.tabs .tab', { hasText: '资料' }).click();
  await page.waitForSelector('.vol-tabs');
  const volTabs = await page.locator('.vol-tabs .vol-tab').count();
  check('资料：六卷', volTabs === 6, `vols=${volTabs}`);
  for (const [key, title] of [['condition', '生产条件'], ['relation', '关系账'], ['ideas', '论说与思潮'], ['goals', '执政目标'], ['arrangements', '安排与在办'], ['chronicle', '世情与沿革']]) {
    await page.locator(`.vol-tabs .vol-tab[href$="/archive/${key}"]`).click();
    await page.waitForSelector(`.vol-tab.is-active[href$="/archive/${key}"]`);
    await page.waitForSelector('.vol-body');
    const t = await page.locator('.vol-body').innerText();
    check(`资料·${title}：已渲染且标 W1+`, t.length > 30 && /W1\+|W0/.test(t), t.slice(0, 40).replace(/\s+/g, ' '));
    await auditText(page, `archive-${key}`);
  }
  const chronText = await page.locator('.vol-body').innerText();
  check('资料·世情与沿革：世界网络名录 14 条 6 族', /世界网络名录（canonical：14 条 · 6 族）/.test(chronText), chronText.slice(0, 120).replace(/\s+/g, ' '));
  // W1：本席所在操作区 × 当前年代档的区域处境（真实包内容或 W1 缺口占位）
  check('资料·世情与沿革：含本席区域处境面板（W1 区域包）', (await page.locator('.seat-region-panel').count()) === 1);
  const srText0 = (await page.locator('.seat-region-panel').innerText()).replace(/\s+/g, ' ');
  check('本席区域处境：标 W1 区域包，且有内容或 W1 缺口占位', /区域处境 ·/.test(srText0) && /W1 区域包/.test(srText0) && (/当时条件/.test(srText0) || /W1 区域包未落盘/.test(srText0)), srText0.slice(0, 140));
  await auditPackContent(page, 'area-pack-seat-region');
  await auditText(page, 'archive-chronicle');
  await page.locator('.vol-tabs .vol-tab[href$="/archive/ideas"]').click();
  await page.waitForSelector('.vol-tab.is-active[href$="/archive/ideas"]');
  await page.waitForSelector('.subblock');
  const ideasText = await page.locator('.vol-body').innerText();
  check('资料·论说与思潮：三层（传统/当下/纲领）', ['思想资源 / 传统', '当下思潮 / 运动', '纲领（program）'].every((k) => ideasText.includes(k)));
  await auditText(page, 'archive-ideas');
  await page.screenshot({ path: path.join(outDir, '05-archive-ideas.png'), fullPage: true });
  await page.locator('.vol-tabs .vol-tab[href$="/archive/arrangements"]').click();
  await page.waitForSelector('.vol-tab.is-active[href$="/archive/arrangements"]');
  await page.waitForSelector('.fact-grid.five');
  await page.screenshot({ path: path.join(outDir, '05b-archive-arrangements.png'), fullPage: true });

  // ---------- 6) 回应 ----------
  await page.locator('.tabs .tab', { hasText: '回应' }).click();
  await page.waitForSelector('.response-cols');
  check('回应：三栏（因你/结构在动/另有他因）', (await page.locator('.response-col').count()) === 3);
  const respText = await auditText(page, 'response');
  check('回应：含“未入账”且注明不是环', respText.includes('未入账') && respText.includes('不是六环之一'));
  await page.screenshot({ path: path.join(outDir, '06-response.png'), fullPage: true });

  // ---------- 7) 六环全谱 / 看世界 / 执政盟约·议程 ----------
  await page.locator('.subnav-link', { hasText: '六环全谱' }).click();
  await page.waitForSelector('.ring-grid .ring-card');
  check('六环全谱：6 项', (await page.locator('.ring-card').count()) === 6);
  const ringsText = await auditText(page, 'rings');
  check('六环全谱：含因果回路与“A 不是第六因”', ringsText.includes('F→I→G→P→R→F') && ringsText.includes('第六项不是第六因'));
  await page.screenshot({ path: path.join(outDir, '07-rings.png'), fullPage: true });
  await page.locator('.subnav-link', { hasText: '看世界' }).click();
  await page.waitForFunction(() => location.hash.endsWith('/world'));
  await page.waitForSelector('.shell-view.world');
  const worldText = await auditText(page, 'world');
  check('看世界：含本政体诸地/列国关系/世间在动/未闻', ['本政体诸地', '列国关系', '世间在动', '未闻 / 不可通'].every((k) => worldText.includes(k)));
  await page.screenshot({ path: path.join(outDir, '07b-world.png'), fullPage: true });
  await page.locator('.subnav-link', { hasText: '执政盟约·议程' }).click();
  await page.waitForSelector('.shell-view.goals');
  const goalsText = await auditText(page, 'goals');
  check('执政盟约·议程：含盟约/议程/四类动作', ['盟约', '议程', '可做的四类动作'].every((k) => goalsText.includes(k)));
  await page.screenshot({ path: path.join(outDir, '07c-goals.png'), fullPage: true });

  // ---------- 8) 刷新后会话恢复 ----------
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('.shell-head', { timeout: 20000 });
  const seatTitleAfter = (await page.locator('.shell-title').innerText()).trim();
  check('刷新：壳会话恢复（同席）', seatTitleAfter === cardSeat, seatTitleAfter);
  const bannerAfter = await page.locator('.engine-banner').count();
  check('刷新：内核状态仍已接入（若首入成功）', banner === 0 ? bannerAfter === 0 : true, `bannerAfter=${bannerAfter}`);
  if (info.yearAfterW1 !== undefined) {
    const yearAfterReload = Number((((await page.locator('.shell-clock > div').nth(0).innerText()).match(/(\d+)\s*年/) || [])[1]));
    check('刷新：W1 推进后的 state 已从本地存档恢复（年份保持）', yearAfterReload === info.yearAfterW1, `reload=${yearAfterReload} expected=${info.yearAfterW1}`);
  }

  // ---------- 9) 全部席位索引 ----------
  await page.goto(baseUrl + '#/index', { waitUntil: 'load' });
  await page.waitForSelector('.index-row');
  const countLine = (await page.locator('.index-view .scope-line').innerText()).trim();
  check('索引：120 席中 120 席', countLine.includes('120 席中 120 席'), countLine);
  const rowsFirst = await page.locator('.index-row').count();
  check('索引：首屏分页 60 行', rowsFirst === 60, `rows=${rowsFirst}`);
  info.indexCount = countLine;
  // “显示其余”直达 120 席（索引是工具，全部可查）
  if (await page.locator('.index-more .btn').count()) {
    await page.locator('.index-more .btn').click();
    await page.waitForFunction(() => document.querySelectorAll('.index-row').length === 120);
    check('索引：显示其余后 120 行全部可达', (await page.locator('.index-row').count()) === 120);
  }
  await auditText(page, 'index');
  await page.screenshot({ path: path.join(outDir, '08-index.png'), fullPage: true });
  // 搜索筛选
  await page.locator('.index-view input[type="search"]').fill('埃及');
  await page.waitForFunction(() => { const el = document.querySelector('.index-view .scope-line'); return el && /席中 \d+ 席/.test(el.textContent) && !el.textContent.includes('120 席中 120 席'); });
  const searchCount = (await page.locator('.index-view .scope-line').innerText()).trim();
  const searchRows = await page.locator('.index-row').count();
  check('索引：搜索“埃及”收窄', searchRows > 0 && searchRows < 60, `${searchCount} / rows=${searchRows}`);
  info.indexSearch = searchCount;
  await page.locator('.index-view input[type="search"]').fill('');
  await page.locator('.index-view select').nth(1).selectOption({ label: '东亚' });
  await page.waitForFunction(() => { const el = document.querySelector('.index-view .scope-line'); return el && el.textContent.includes('· 东亚'); });
  info.indexRegion = (await page.locator('.index-view .scope-line').innerText()).trim();
  check('索引：按大区“东亚”筛选', /席中 \d+ 席/.test(info.indexRegion) && !info.indexRegion.includes('120 席中 120 席'), info.indexRegion);

  // ---------- 10) 沿一块土地 ----------
  await page.goto(baseUrl + '#/land', { waitUntil: 'load' });
  await page.waitForSelector('.land-grid .land-card');
  const landCards = await page.locator('.land-card').count();
  check('沿土地：9 个审核大区', landCards === 9, `land=${landCards}`);
  await auditText(page, 'land');
  await page.screenshot({ path: path.join(outDir, '09-land.png'), fullPage: true });
  await page.locator('.land-card').first().click();
  await page.waitForSelector('.land-row');
  const landRows = await page.locator('.land-row').count();
  check('沿土地：某大区下列出席位', landRows > 0, `rows=${landRows}`);
  await auditText(page, 'land-region');
  await page.screenshot({ path: path.join(outDir, '09b-land-region.png'), fullPage: true });

  // ---------- 11) 从 E0 真实进入一次（内核对不同席位/年份） ----------
  await page.goto(baseUrl + '#/e/E0', { waitUntil: 'load' });
  await page.waitForSelector('.world-scroll .seat-card');
  const e0Name = (await page.locator('.world-scroll .seat-card .seat-card-name').first().innerText()).trim();
  await page.locator('.world-scroll .seat-card .card-link').first().click();
  await page.waitForSelector('.card-view .page-title');
  const e0CardName = (await page.locator('.card-view .page-title').innerText()).trim();
  check('E0：唯一可入局席可打开处境卡', e0Name === e0CardName, `${e0Name} / ${e0CardName}`);
  info.e0Seat = e0CardName;
  await page.locator('.btn-enter').click();
  await page.waitForSelector('.shell-head', { timeout: 20000 });
  const bannerE0 = await page.locator('.engine-banner').count();
  check('E0：进入此席后内核接入（无未就绪横幅）', bannerE0 === 0, await page.locator('.engine-banner').count() ? await page.locator('.engine-banner').innerText() : '');
  info.e0Clock = await page.locator('.shell-clock > div').allInnerTexts();
  await auditText(page, 'overview-E0');
  await page.screenshot({ path: path.join(outDir, '10-overview-E0.png'), fullPage: true });

  // ---------- 12) 多入局年席：选第二个入局年并进入 ----------
  await page.goto(baseUrl + '#/card/seat.east-asia-core.shang-zhou', { waitUntil: 'load' });
  await page.waitForSelector('.card-view .page-title');
  const segCount = await page.locator('.seg-row .seg').count();
  const segTexts = await page.locator('.seg-row .seg').allInnerTexts();
  check('多入局年席：入局年选项 ≥ 2', segCount >= 2, `seg=${segCount} ${segTexts.join(' | ')}`);
  if (segCount >= 2) {
    await page.locator('.seg-row .seg').nth(1).click();
    await page.locator('.btn-enter').click();
    await page.waitForSelector('.shell-head', { timeout: 20000 });
    await page.waitForFunction(() => !document.querySelector('.loading-box'));
    const bannerMulti = await page.locator('.engine-banner').count();
    check('多入局年席：用第二个入局年可入局（无未就绪/拒绝）', bannerMulti === 0, bannerMulti ? await page.locator('.engine-banner').innerText() : '');
    const multiClock = (await page.locator('.shell-clock > div').nth(0).innerText()).replace(/\s+/g, ' ');
    check('多入局年席：当前年份＝所选入局年（前1046）', /前\s*1046/.test(multiClock), `${segTexts.join(' | ')} → ${multiClock}`);
    info.multiEntry = { options: segTexts, clock: multiClock };
    await page.screenshot({ path: path.join(outDir, '11-overview-shang-zhou-1046.png'), fullPage: true });
  }

  // ---------- 13) dev.html 入口（link dist/styles.css + dist/dev.js） ----------
  await page.goto(pathToFileURL(path.join(v8Dir, 'dev.html')).href, { waitUntil: 'load' });
  await page.waitForSelector('.doors .door', { timeout: 15000 });
  check('dev.html：可打开且显示 10 扇年代门', (await page.locator('.doors .door').count()) === 10);

  // ---------- 14) 窄屏（390×844）冒烟：入口与壳不横向溢出 ----------
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(baseUrl, { waitUntil: 'load' });
  await page.waitForSelector('.doors .door');
  const overflowEntry = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check('窄屏 390：入口无横向溢出', overflowEntry <= 1, `overflow=${overflowEntry}px`);
  await page.screenshot({ path: path.join(outDir, '12-mobile-entry.png'), fullPage: true });
  await page.locator('.doors .door[data-period="E8"]').click();
  await page.waitForSelector('.doors .door.is-active[data-period="E8"]');
  await page.waitForSelector('.world-scroll .seat-card');
  // 窄屏：展开一个 W1 区域包年代格，检查不横向溢出（长否定清单标签允许换行）
  const mobileRegion = page.locator('#region-cells .region-detail:has(.area-cell)').first();
  if (await mobileRegion.count()) {
    await mobileRegion.locator('summary').click();
    await page.waitForSelector('#region-cells .region-detail[open] .area-cell');
    const overflowRegion = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check('窄屏 390：展开的区域包年代格无横向溢出', overflowRegion <= 1, `overflow=${overflowRegion}px`);
    await page.screenshot({ path: path.join(outDir, '12-mobile-region-open.png'), fullPage: true });
  }
  await page.locator('.world-scroll .seat-card .card-link').first().click();
  await page.waitForSelector('.card-view .page-title');
  const overflowCard = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check('窄屏 390：处境卡无横向溢出', overflowCard <= 1, `overflow=${overflowCard}px`);
  await page.screenshot({ path: path.join(outDir, '12-mobile-card.png'), fullPage: true });

  // ---------- 15) W2 试点席位包：真实 seat 进入 + 真实内容账目 + 推进（仅当构建纳入了席位包） ----------
  const packSeatIds = Object.keys(SEAT_PACK_BUNDLES || {});
  info.seatPacksPresent = packSeatIds;
  if (packSeatIds.length > 0) {
    await page.setViewportSize({ width: 1440, height: 960 });
    const targetId = packSeatIds.includes('seat.east-asia-core.qin-han') ? 'seat.east-asia-core.qin-han' : packSeatIds[0];
    await page.goto(baseUrl + '#/card/' + encodeURIComponent(targetId), { waitUntil: 'load' });
    await page.waitForSelector('.card-view .page-title');
    // 若该席有多个入局年：逐个点选，直到出现匹配的席位包面板
    if (!(await page.locator('.pack-slot .seat-pack-panel').count())) {
      const segs = page.locator('.seg-row .seg');
      const segN = await segs.count();
      for (let i = 0; i < segN; i += 1) {
        await segs.nth(i).click();
        if (await page.locator('.pack-slot .seat-pack-panel').count()) break;
      }
    }
    const packPanels = await page.locator('.pack-slot .seat-pack-panel').count();
    check('W2 席位包：处境卡显示真实 seat 包面板', packPanels === 1, `target=${targetId} panels=${packPanels}`);
    const packCardText = (await page.locator('.pack-slot').innerText()).replace(/\s+/g, ' ');
    check('W2 席位包：显示入口卡字段与真实对象计数', packCardText.includes('W2 席位包（试点 · 真实内容）') && packCardText.includes('谁在台上') && /席位包对象（真实 objects 计数）：/.test(packCardText), packCardText.slice(0, 200));
    info.w2Card = packCardText.slice(0, 260);
    await page.screenshot({ path: path.join(outDir, '13-w2-card.png'), fullPage: true });

    await page.locator('.btn-enter').click();
    await page.waitForSelector('.shell-head', { timeout: 25000 });
    await page.waitForSelector('#w2-content', { timeout: 25000 });
    const bannerW2 = await page.locator('.engine-banner').count();
    check('W2 席位包：进入后内核无未就绪横幅', bannerW2 === 0, bannerW2 ? await page.locator('.engine-banner').innerText() : '');
    const w2Text = (await page.locator('#w2-content').innerText()).replace(/\s+/g, ' ');
    check('W2 席位包：state.meta.content 已载入（真实内容账目）', /state\.meta\.content 已载入/.test(w2Text) && /对象计数（meta\.content\.counts）/.test(w2Text), w2Text.slice(0, 200));
    check('W2 席位包：壳头显示“W2 席位包已载入”', (await page.locator('.shell-head').innerText()).includes('W2 席位包已载入'));
    check('W2 席位包：规则账目显示真实对象（政策/义务/关系/结果有计数）', /(政策条款|义务|关系|结果) [1-9]\d*/.test((await page.locator('#w1-rules .rule-ledger').innerText()).replace(/\s+/g, ' ')), (await page.locator('#w1-rules .rule-ledger').innerText()).replace(/\s+/g, ' ').slice(0, 200));
    const w2RealLists = await page.locator('#w2-content .state-object-list').count();
    check('W2 席位包：局面列出真实 state 对象（思潮/纲领/目标/后果等）', w2RealLists >= 2, `lists=${w2RealLists}`);
    // 真实内容下推进一年（注意公元前年份：公元前 221 → 公元前 220；用带符号的年份比较）
    const parseClockY = (t) => { const m = String(t).match(/(公元前|公元)\s*(\d+)\s*年/); if (!m) return null; return m[1] === '公元前' ? -Number(m[2]) : Number(m[2]); };
    const yBeforeW2 = parseClockY(await page.locator('.shell-clock > div').nth(0).innerText());
    await page.locator('.advance-actions .btn', { hasText: '推进一年' }).click();
    await page.waitForSelector('.advance-result:not([hidden])');
    await page.waitForFunction((prev) => {
      const el = document.querySelector('.shell-clock > div');
      if (!el) return false;
      const m = el.textContent.match(/(公元前|公元)\s*(\d+)\s*年/);
      if (!m) return false;
      const y = m[1] === '公元前' ? -Number(m[2]) : Number(m[2]);
      return y === prev + 1;
    }, yBeforeW2);
    info.w2Year = { before: yBeforeW2, after: yBeforeW2 + 1 };
    const w2Result = (await page.locator('.advance-result').innerText()).replace(/\s+/g, ' ');
    check('W2 真实内容推进一年：时钟 +1 且新增 tickLog', /新增 tickLog [1-9]\d* 条/.test(w2Result), w2Result.slice(0, 240));
    const tickSummary = page.locator('#w1-rules .ticklog summary');
    if (await tickSummary.count()) {
      await tickSummary.first().click();
      const tickText = (await page.locator('#w1-rules .ticklog-list').first().innerText()).replace(/\s+/g, ' ');
      check('W2 真实推进：tickLog 含真实规则记录（>0 条）', /· [1-9]\d* 条/.test(tickText) || /(年度流量（F）|执行阶段记录|思潮评估（I）|目标检验（G）|关系结算记录)/.test(tickText), tickText.slice(0, 260));
      info.w2Tick = tickText.slice(0, 320);
    }
    const w2After = (await page.locator('#w2-content').innerText()).replace(/\s+/g, ' ');
    info.w2Panel = w2After.slice(0, 420);
    info.w2Advance = w2Result.slice(0, 240);
    await auditText(page, 'overview-w2-pack');
    await page.screenshot({ path: path.join(outDir, '13b-w2-seat-overview.png'), fullPage: true });
    // 资料卷：真实 state 对象（关系/思潮/目标/安排等）
    await page.locator('.tabs .tab', { hasText: '资料' }).click();
    await page.waitForSelector('.vol-tabs');
    await page.locator('.vol-tabs .vol-tab[href$="/archive/relation"]').click();
    await page.waitForSelector('.vol-tab.is-active[href$="/archive/relation"]');
    const relText = (await page.locator('.vol-body').innerText()).replace(/\s+/g, ' ');
    check('资料·关系账：显示 W2 真实 state.relations', relText.includes('W2 真实账目 · 关系实例（state.relations）') && /关系实例（[1-9]\d*）/.test(relText), relText.slice(0, 180));
    await page.locator('.vol-tabs .vol-tab[href$="/archive/ideas"]').click();
    await page.waitForSelector('.vol-tab.is-active[href$="/archive/ideas"]');
    const ideasW2 = (await page.locator('.vol-body').innerText()).replace(/\s+/g, ' ');
    check('资料·论说与思潮：显示 W2 真实 traditions/currents/programs', ideasW2.includes('W2 真实账目 · 思想资源与当下思潮') && /思想资源 \/ 传统（[1-9]\d*）/.test(ideasW2) && /当下思潮 \/ 运动（[1-9]\d*）/.test(ideasW2), ideasW2.slice(0, 200));
    await auditText(page, 'archive-w2-ideas');
    await page.screenshot({ path: path.join(outDir, '13c-w2-archive-ideas.png'), fullPage: true });
    // 刷新：state（含 meta.content）从本地存档恢复
    await page.goto(baseUrl + '#/seat/' + encodeURIComponent(targetId) + '/overview', { waitUntil: 'load' });
    await page.waitForSelector('#w2-content', { timeout: 25000 });
    const w2Reload = (await page.locator('#w2-content').innerText()).replace(/\s+/g, ' ');
    check('W2 席位包：刷新后 state.meta.content 仍恢复（非重载空壳）', /state\.meta\.content 已载入/.test(w2Reload), w2Reload.slice(0, 140));

    // 其余已纳入的试点包：逐个在处境卡确认能按匹配入局年显示真实包面板（不逐个进入，控制测试时长）
    info.otherPacks = [];
    for (const pid of packSeatIds.filter((x) => x !== targetId)) {
      await page.goto(baseUrl + '#/card/' + encodeURIComponent(pid), { waitUntil: 'load' });
      await page.waitForSelector('.card-view .page-title');
      if (!(await page.locator('.pack-slot .seat-pack-panel').count())) {
        const segs = page.locator('.seg-row .seg');
        const sn = await segs.count();
        for (let i = 0; i < sn; i += 1) { await segs.nth(i).click(); if (await page.locator('.pack-slot .seat-pack-panel').count()) break; }
      }
      const ok = (await page.locator('.pack-slot .seat-pack-panel').count()) === 1;
      check(`W2 席位包：${pid} 处境卡可显示真实包面板`, ok, pid);
      if (ok) {
        const t = (await page.locator('.pack-slot .seat-pack-panel').innerText()).replace(/\s+/g, ' ');
        // W10：多入口席的 canonical 默认年可能是变体年（如 tang-song 默认 618 由变体补齐）→ 变体包面板同样要求真实字段
        const isRealBaseOrVariantPanel = t.includes('W2 席位包（试点 · 真实内容）') || /多年入口变体席位包（真实内容 · 入局年 /.test(t);
        check(`W2 席位包：${pid} 面板含真实字段`, isRealBaseOrVariantPanel && /席位包对象（真实 objects 计数）：/.test(t), t.slice(0, 140));
        info.otherPacks.push({ seatId: pid, ok: true });
      }
    }
  } else {
    console.log('[ui-smoke] 提示：当前构建未纳入 W2 试点席位包，跳过 W2 真实 seat 进入/推进断言（W1/W0 断言仍全部执行）。');
  }

  // ---------- 16) W3 真实政策决策：可行项 → 采纳 → 真实在行条款 → 推进 → tickLog/后果 ----------
  info.w3 = { packsTried: [], feasiblePack: null, picked: null, result: null, arrangementsHasClause: null, tickHit: null };
  let w3Found = null;
  let w3Fallback = null;
  let w3NoFeasibleChecked = false;
  const enterPackSeat = async (pid) => {
    await page.goto(baseUrl + '#/card/' + encodeURIComponent(pid), { waitUntil: 'load' });
    await page.waitForSelector('.card-view .page-title');
    if (!(await page.locator('.pack-slot .seat-pack-panel').count())) {
      const segs = page.locator('.seg-row .seg'); const sn = await segs.count();
      for (let i = 0; i < sn; i += 1) { await segs.nth(i).click(); if (await page.locator('.pack-slot .seat-pack-panel').count()) break; }
    }
    if (!(await page.locator('.pack-slot .seat-pack-panel').count())) return false;
    await page.locator('.btn-enter').click();
    await page.waitForSelector('.shell-head', { timeout: 25000 });
    await page.waitForSelector('#w3-policies', { timeout: 25000 });
    return true;
  };
  for (const pid of packSeatIds) {
    if (!(await enterPackSeat(pid))) continue;
    const nOpts = await page.locator('#w3-policies .policy-item').count();
    const nBtns = await page.locator('#w3-policies .policy-adopt-btn').count();
    const nExec = await page.locator('#w3-policies .policy-item[data-execution="1"]').count();
    info.w3.packsTried.push({ pid, options: nOpts, buttons: nBtns, withExecution: nExec });
    if (nOpts > 0) {
      if (nExec > 0) { w3Found = pid; break; }          // 优先选带 execution 的可行项：可验证“采纳→推进→执行记录”
      if (!w3Fallback) w3Fallback = pid;               // 否则记下第一个有可行项的席，继续找带执行块的
      continue;
    }
    if (!w3NoFeasibleChecked) {
      const pText = (await page.locator('#w3-policies').innerText()).replace(/\s+/g, ' ');
      check('W3 政策：无可行项时给事实句、无采纳按钮、无假内容', nBtns === 0 && /没有可议政策/.test(pText), pText.slice(0, 200));
      w3NoFeasibleChecked = true;
    }
  }
  if (!w3Found && w3Fallback) {
    // 本轮构建只有“无 execution 块”的可行项：回到第一个有可行项的席
    if (await enterPackSeat(w3Fallback)) w3Found = w3Fallback;
  }
  if (w3Found) {
    await page.waitForSelector('#w3-policies .policy-item');
    info.w3.feasiblePack = w3Found;
    const tried = info.w3.packsTried.find((x) => x.pid === w3Found);
    await page.waitForSelector('#w3-policies .policy-item');
    const pText = (await page.locator('#w3-policies').innerText()).replace(/\s+/g, ' ');
    check('W3 政策：可议列表非空且每个可行项都有采纳按钮', (await page.locator('#w3-policies .policy-item').count()) > 0 && (await page.locator('#w3-policies .policy-adopt-btn').count()) === (await page.locator('#w3-policies .policy-item').count()), pText.slice(0, 200));
    let w3Pick = page.locator('#w3-policies .policy-item[data-execution="1"]').first();
    if (!(await w3Pick.count())) w3Pick = page.locator('#w3-policies .policy-item').first();
    const w3Tpl = await w3Pick.getAttribute('data-template');
    const w3Name = (await w3Pick.locator('.policy-name').innerText()).trim();
    const w3Exec = (await w3Pick.getAttribute('data-execution')) === '1';
    const w3DelayRaw = await w3Pick.getAttribute('data-delay-years');
    const w3Delay = w3DelayRaw !== null && w3DelayRaw !== '' && Number.isFinite(Number(w3DelayRaw)) ? Number(w3DelayRaw) : 0;
    const w3MaxAdvance = Math.min(15, Math.max(5, w3Delay + 3));
    info.w3.delayYears = w3Delay;
    info.w3.maxAdvance = w3MaxAdvance;
    const w3ItemText = (await w3Pick.innerText()).replace(/\s+/g, ' ');
    check('W3 政策：条目显示真实名称/领域/执行者/条件/承担者等字段', w3ItemText.includes('领域') && w3ItemText.includes('执行者') && w3ItemText.includes('采纳此政策'), w3ItemText.slice(0, 180));
    info.w3.picked = { seatId: w3Found, templateId: w3Tpl, name: w3Name, hasExecution: w3Exec };
    await auditText(page, 'w3-policies-before');
    await page.screenshot({ path: path.join(outDir, '14-w3-policies-before.png'), fullPage: true });

    await w3Pick.locator('.policy-adopt-btn').click();
    await page.waitForSelector('.policy-result');
    const resText = (await page.locator('.policy-result').innerText()).replace(/\s+/g, ' ');
    check('W3 政策：采纳后显示真实结果（已采纳/在行条款）', /已采纳|已经在行/.test(resText), resText.slice(0, 240));
    info.w3.result = resText.slice(0, 280);
    const clauseMatch = resText.match(/clause\.[A-Za-z0-9_.\-]+/);
    const adoptedClauseId = clauseMatch ? clauseMatch[0] : null;
    info.w3.clauseIdFromResult = adoptedClauseId;
    const optsAfter = await page.locator('#w3-policies .policy-item').count();
    check('W3 政策：采纳后该项不再列为可议（在行归入安排/在办）', optsAfter < (tried ? tried.options : 1) || optsAfter === 0, `before=${tried ? tried.options : '?'} after=${optsAfter}`);

    // 资料·安排与在办：出现真实在行条款（含刚采纳的 clauseId）
    await page.locator('.tabs .tab', { hasText: '资料' }).click();
    await page.waitForSelector('.vol-tabs');
    await page.locator('.vol-tabs .vol-tab[href$="/archive/arrangements"]').click();
    await page.waitForSelector('.vol-tab.is-active[href$="/archive/arrangements"]');
    await page.waitForSelector('#w3-policies');
    const arrText = (await page.locator('.vol-body').innerText()).replace(/\s+/g, ' ');
    const clauseOk = adoptedClauseId ? arrText.includes(adoptedClauseId) : /在行政策条款（[1-9]/.test(arrText);
    check('W3 政策：安排与在办显示真实在行条款（含刚采纳的条款）', clauseOk, `clause=${adoptedClauseId} text=${arrText.slice(0, 200)}`);
    info.w3.arrangementsHasClause = clauseOk;
    await auditText(page, 'w3-arrangements');
    await page.screenshot({ path: path.join(outDir, '14b-w3-arrangements.png'), fullPage: true });

    // 回局面推进：看真实 tickLog（execution 记录含新条款）
    await page.locator('.tabs .tab', { hasText: '局面' }).click();
    await page.waitForSelector('#w1-rules .advance-actions .btn');
    let tickHit = false; let lastTickText = '';
    for (let i = 0; i < w3MaxAdvance && !tickHit; i += 1) {
      const advBtn = page.locator('#w1-rules .advance-actions .btn', { hasText: '推进一年' });
      if (!(await advBtn.count())) break;
      await advBtn.click();
      await page.waitForSelector('.advance-result:not([hidden])');
      await page.waitForTimeout(120);
      const det = page.locator('#w1-rules .ticklog').first();
      if (!(await det.count())) break;
      const isOpen = await det.evaluate((el) => el.hasAttribute('open'));
      if (!isOpen) await det.locator('summary').first().click();
      await page.waitForSelector('#w1-rules .ticklog-list');
      lastTickText = (await page.locator('#w1-rules .ticklog-list').first().innerText()).replace(/\s+/g, ' ');
      if (adoptedClauseId && lastTickText.includes(adoptedClauseId)) tickHit = true;
    }
    info.w3.tickHit = tickHit;
    info.w3.tickTail = lastTickText.slice(-320);
    if (w3Exec) {
      check('W3 政策：推进后真实 tickLog 出现新采纳条款的执行记录', tickHit, `clause=${adoptedClauseId} tick=${lastTickText.slice(-260)}`);
    } else {
      check('W3 政策：模板无 execution 时，采纳条款在行但不产生执行记录（界面已诚实标注）', /年度 tick/.test(lastTickText) && !tickHit, `clause=${adoptedClauseId} tick=${lastTickText.slice(-200)}`);
    }
    await auditText(page, 'w3-policies-after-advance');
    await page.screenshot({ path: path.join(outDir, '14c-w3-policies-after-advance.png'), fullPage: true });

    // 刷新：采纳后的在行条款从本地存档恢复（真实持久化）
    await page.reload({ waitUntil: 'load' });
    await page.waitForSelector('#w3-policies', { timeout: 25000 });
    await page.waitForSelector('#w1-rules');
    await page.locator('.tabs .tab', { hasText: '资料' }).click();
    await page.waitForSelector('.vol-tabs');
    await page.locator('.vol-tabs .vol-tab[href$="/archive/arrangements"]').click();
    await page.waitForSelector('.vol-tab.is-active[href$="/archive/arrangements"]');
    await page.waitForSelector('#w3-policies');
    const arrReload = (await page.locator('.vol-body').innerText()).replace(/\s+/g, ' ');
    check('W3 政策：刷新后已采纳在行条款从本地存档恢复', !adoptedClauseId || arrReload.includes(adoptedClauseId), `clause=${adoptedClauseId}`);
    info.w3.persistedAfterReload = !adoptedClauseId || arrReload.includes(adoptedClauseId);
  } else {
    console.log('[ui-smoke] 提示：当前构建（引擎/席位包）没有可行政策项，W3 采纳闭环断言跳过；已断言“无可行项时无按钮/无假内容”。');
    check('W3 政策：当前构建无可行项时面板给事实句且无采纳按钮', w3NoFeasibleChecked || packSeatIds.length === 0, 'no feasible policy in current build');
  }

  // ---------- 17) W4：36 席 · 目标解释/偏离 · 六维史评/退席/声明结局 · 继任候选/真实换席 ----------
  info.w4 = { packsPresent: [], w4Expected: [], w4Present: [], goals: null, interpret: null, deviate: null, history: null, retire: null, successor: {}, switched: null, declare: null, gap: null };
  info.w5 = { w5Expected: [], w5Present: [], packsPresent: 0, reassign: null, revoke: null, events: null, aiworld: null, reinit: null };
  const W4_EXPECTED_SEATS = [
    'seat.east-asia-core.shang-zhou', 'seat.east-asia-core.late-qing', 'seat.northeast-asia.yamato-ritsuryo-heian', 'seat.inner-asia.ganden-phodrang',
    'seat.west-asia-north-africa.ancient-egypt', 'seat.west-asia-north-africa.mesopotamia', 'seat.europe-mediterranean.greek-poleis', 'seat.southeast-asia.malacca',
    'seat.sub-saharan-africa.mali-songhai', 'seat.sub-saharan-africa.zulu', 'seat.north-america.haitian-revolution', 'seat.mesoamerica.maya-classic',
    'seat.europe-mediterranean.england-britain', 'seat.europe-mediterranean.france', 'seat.europe-mediterranean.russia', 'seat.west-asia-north-africa.safavid-qajar',
  ];
  info.w4.w4Expected = W4_EXPECTED_SEATS;
  info.w4.w4Present = W4_EXPECTED_SEATS.filter((id) => packSeatIds.includes(id));
  info.w4.packsPresent = packSeatIds;
  const w4Missing = W4_EXPECTED_SEATS.filter((id) => !packSeatIds.includes(id)).map((x) => x.split('.').pop());
  check('W4 构建：W2–W4 的 36 席均在列（W2 8 + W3 12 + W4 16；W5 追加后不回归）', packSeatIds.length >= 36 && info.w4.w4Present.length === 16, `packs=${packSeatIds.length} w4=${info.w4.w4Present.length}/16 缺=${w4Missing.join(',') || '无'}`);

  // 17a) 目标：真实目标事实 + 解释/偏离动作（joseon 有目标且入口动作可用）
  const w4GoalsSeat = 'seat.northeast-asia.joseon';
  if (packSeatIds.includes(w4GoalsSeat) && (await enterPackSeat(w4GoalsSeat))) {
    await page.waitForSelector('#w4-goals .goal-item', { timeout: 25000 });
    const nGoals = await page.locator('#w4-goals .goal-item').count();
    const nInterp = await page.locator('#w4-goals .goal-interpret-btn').count();
    const nDev = await page.locator('#w4-goals .goal-deviate-btn').count();
    info.w4.goals = { seatId: w4GoalsSeat, goals: nGoals, interpretButtons: nInterp, deviateButtons: nDev };
    const goalText = (await page.locator('#w4-goals').innerText()).replace(/\s+/g, ' ');
    check('W4 目标：显示真实目标（state.goalClusters/claims）', nGoals >= 1, `goals=${nGoals}`);
    check('W4 目标：显示支持者/反对者/判准/最近检验/test_state 等字段', ['支持者', '反对者', '判准', '最近检验', 'test_state'].every((k) => goalText.includes(k)), goalText.slice(0, 220));
    check('W4 目标：listGoalActions 可用时显示真实解释/偏离动作（非假按钮）', nInterp >= 1 && nDev >= 1, `interpret=${nInterp} deviate=${nDev}`);
    await auditText(page, 'w4-goals-before');
    await page.screenshot({ path: path.join(outDir, '15-w4-goals-before.png'), fullPage: true });
    if (nInterp >= 1 && nDev >= 1) {
      const firstGoal = () => page.locator('#w4-goals .goal-item').first();
      const gid = await firstGoal().getAttribute('data-goal');
      const stateBefore = await firstGoal().getAttribute('data-test-state');
      // 空 reading：引擎真实拒绝（invalid E_GOAL_READING）
      await firstGoal().locator('.goal-interpret-btn').click();
      await page.waitForSelector('#w4-goals .goal-result.is-error', { timeout: 10000 });
      const errText = (await page.locator('#w4-goals .goal-result').innerText()).replace(/\s+/g, ' ');
      check('W4 目标：空 reading 被引擎真实拒绝并显示原因', /未成功/.test(errText) && /E_GOAL_READING|需要填写重释内容/.test(errText), errText.slice(0, 220));
      // 真实解释
      const reading = '以乡约与轻徭重释安民之意，限田与大同法并举';
      await firstGoal().locator('.goal-reading-input').fill(reading);
      await firstGoal().locator('.goal-interpret-btn').click();
      await page.waitForSelector('#w4-goals .goal-result.is-ok', { timeout: 10000 });
      const resInterpret = (await page.locator('#w4-goals .goal-result').innerText()).replace(/\s+/g, ' ');
      check('W4 目标解释：真实结果 test_state → 已重释（reinterpreted）', /已公开解释/.test(resInterpret) && /已重释（reinterpreted）/.test(resInterpret), resInterpret.slice(0, 260));
      const afterInterp = await firstGoal().getAttribute('data-test-state');
      const itemAfterInterp = (await firstGoal().innerText()).replace(/\s+/g, ' ');
      check('W4 目标解释：state 真实变化（reinterpreted）且写入重释记录', afterInterp === 'reinterpreted' && itemAfterInterp.includes(reading), `state=${afterInterp}`);
      info.w4.interpret = { goalId: gid, testStateBefore: stateBefore, emptyRejected: true, reading, testStateAfter: afterInterp, result: resInterpret.slice(0, 220) };
      await auditText(page, 'w4-goals-after-interpret');
      await page.screenshot({ path: path.join(outDir, '15b-w4-goals-after-interpret.png'), fullPage: true });
      // 17a-2) W5：公开改派（reassignGoal，改表述）
      const reassignText = '改派后的表述：以乡约、轻徭与大同法安民，先稳田赋与军役（界面冒烟）';
      check('W5 目标改派：engine 已导出 reassignGoal 且面板给出真实改派动作', (await firstGoal().locator('.goal-reassign-btn').count()) === 1);
      await firstGoal().locator('.goal-reassign-input').fill(reassignText);
      await firstGoal().locator('.goal-reassign-btn').click();
      await page.waitForSelector('#w4-goals .goal-result.is-ok', { timeout: 10000 });
      const resReassign = (await page.locator('#w4-goals .goal-result').innerText()).replace(/\s+/g, ' ');
      check('W5 目标改派：reassignGoal 真实结果（reassigned，表述更新并留 revisions）', /已公开改派/.test(resReassign) && /reassigned/.test(resReassign) && /revisions 记录/.test(resReassign), resReassign.slice(0, 280));
      const afterReassign = await firstGoal().getAttribute('data-test-state');
      const itemAfterReassign = (await firstGoal().innerText()).replace(/\s+/g, ' ');
      check('W5 目标改派：state 真实变化（新表述生效 + revisions 记录；test_state 不变）', itemAfterReassign.includes('改派后的表述') && /改派记录/.test(itemAfterReassign) && afterReassign === 'reinterpreted', `state=${afterReassign}`);
      info.w5.reassign = { goalId: gid, statement: reassignText, testStateAfter: afterReassign, result: resReassign.slice(0, 240) };
      await auditText(page, 'w5-goals-after-reassign');
      // 真实偏离
      const devReason = '边患与权臣掣肘，改走务实妥协，先把田赋与军役稳住';
      await firstGoal().locator('.goal-deviate-input').fill(devReason);
      await firstGoal().locator('.goal-deviate-btn').click();
      await page.waitForSelector('#w4-goals .goal-result.is-ok', { timeout: 10000 });
      const resDeviate = (await page.locator('#w4-goals .goal-result').innerText()).replace(/\s+/g, ' ');
      check('W4 目标偏离：真实结果 test_state → 已破约（deviated/broken）', /已标记偏离/.test(resDeviate) && /已破约（broken）/.test(resDeviate), resDeviate.slice(0, 260));
      const afterDev = await firstGoal().getAttribute('data-test-state');
      const itemAfterDev = (await firstGoal().innerText()).replace(/\s+/g, ' ');
      check('W4 目标偏离：state 真实变化（broken）且偏离按钮消失并给出 already_broken 原因', afterDev === 'broken' && itemAfterDev.includes(devReason) && (await firstGoal().locator('.goal-deviate-btn').count()) === 0 && /already_broken/.test(itemAfterDev), `state=${afterDev}`);
      info.w4.deviate = { reason: devReason, testStateAfter: afterDev, result: resDeviate.slice(0, 240), deviateButtonGone: (await firstGoal().locator('.goal-deviate-btn').count()) === 0 };
      await auditText(page, 'w4-goals-after-deviate');
      await page.screenshot({ path: path.join(outDir, '15c-w4-goals-after-deviate.png'), fullPage: true });
      // 刷新：目标状态/记录从本地存档恢复
      await page.reload({ waitUntil: 'load' });
      await page.waitForSelector('#w4-goals .goal-item', { timeout: 25000 });
      const reloadState = await page.locator('#w4-goals .goal-item').first().getAttribute('data-test-state');
      const reloadItem = (await page.locator('#w4-goals .goal-item').first().innerText()).replace(/\s+/g, ' ');
      check('W4/W5 目标：刷新后 test_state/重释/改派/偏离记录从本地存档恢复', reloadState === 'broken' && reloadItem.includes(reading) && reloadItem.includes(devReason) && reloadItem.includes('改派后的表述'), `reload=${reloadState}`);
      // 资料·目标卷
      await page.locator('.tabs .tab', { hasText: '资料' }).click();
      await page.waitForSelector('.vol-tabs');
      await page.locator('.vol-tabs .vol-tab[href$="/archive/goals"]').click();
      await page.waitForSelector('.vol-tab.is-active[href$="/archive/goals"]');
      await page.waitForSelector('#w4-goals .goal-item');
      check('W4 目标：资料·目标卷显示同一真实目标面板', (await page.locator('#w4-goals .goal-item').count()) >= 1 && (await page.locator('#w4-goals .goal-item').first().getAttribute('data-test-state')) === 'broken');
      // 执政盟约·议程页
      await page.goto(baseUrl + '#/seat/' + encodeURIComponent(w4GoalsSeat) + '/goals', { waitUntil: 'load' });
      await page.waitForSelector('#w4-goals .goal-item', { timeout: 25000 });
      check('W4 目标：执政盟约·议程页显示真实目标与动作状态', (await page.locator('#w4-goals .goal-item').count()) >= 1 && /执政盟约/.test((await page.locator('.archive-head').innerText()).replace(/\s+/g, ' ')));
      await auditText(page, 'w4-goals-page');
      await page.screenshot({ path: path.join(outDir, '15d-w4-goals-page.png'), fullPage: true });
    } else {
      check('W4 目标：动作不可用时如实显示原因且无解释/偏离按钮', nInterp === 0 && nDev === 0 && /不可用/.test(goalText), goalText.slice(0, 220));
    }
  } else {
    console.log('[ui-smoke] 提示：当前构建没有 joseon 席位包，跳过 W4 目标真实动作断言。');
  }

  // 17b) 史评六维 + 退席（确认）+ 继任候选 + 真实换席（tokugawa → joseon@1607 边） + 声明结局
  const w4SeqSeat = 'seat.northeast-asia.tokugawa';
  const w4TargetSeat = 'seat.northeast-asia.joseon';
  if (packSeatIds.includes(w4SeqSeat) && packSeatIds.includes(w4TargetSeat) && (await enterPackSeat(w4SeqSeat))) {
    await page.waitForSelector('#w4-legacy');
    // 史评六维
    const dimKeys = await page.locator('#w4-legacy .history-dim').evaluateAll((els) => els.map((e) => e.getAttribute('data-dim')));
    check('W4 史评：evaluateHistory 六维事实全部显示', ['production', 'policies', 'ideas', 'goals', 'consequences', 'accountability'].every((k) => dimKeys.includes(k)) && dimKeys.length === 6, `dims=${dimKeys.join(',')}`);
    const histText = (await page.locator('#w4-legacy .history-dims').innerText()).replace(/\s+/g, ' ');
    const goalsDim = (await page.locator('#w4-legacy .history-dim[data-dim="goals"]').innerText()).replace(/\s+/g, ' ');
    const policiesDim = (await page.locator('#w4-legacy .history-dim[data-dim="policies"]').innerText()).replace(/\s+/g, ' ');
    const acctDim = (await page.locator('#w4-legacy .history-dim[data-dim="accountability"]').innerText()).replace(/\s+/g, ' ');
    check('W4 史评：六维含真实事实（生产/政策/思潮/目标/后果/问责）且无总分式读数', histText.length > 240 && goalsDim.includes('检验状态分布') && policiesDim.includes('执行记录计数') && acctDim.includes('谁承受') && !/总分|排名|得分/.test(histText), histText.slice(0, 200));
    info.w4.history = { dims: dimKeys, textLen: histText.length, goalsDim: goalsDim.slice(0, 160), acctDim: acctDim.slice(0, 160) };
    await auditText(page, 'w4-legacy-before');
    await page.screenshot({ path: path.join(outDir, '15e-w4-legacy-before.png'), fullPage: true });

    // 退席前：继任候选可见、无可点按钮、真实原因
    const succBefore = await page.locator('#w4-legacy .successor-item').count();
    const succBtnsBefore = await page.locator('#w4-legacy .successor-btn').count();
    const succListTextBefore = (await page.locator('#w4-legacy .successor-list').innerText()).replace(/\s+/g, ' ');
    const joseonCand = () => page.locator('#w4-legacy .successor-item[data-to="' + w4TargetSeat + '"]');
    const candTextBefore = (await joseonCand().count()) ? (await joseonCand().innerText()).replace(/\s+/g, ' ') : '';
    check('W4 继任：显示 listSuccessorOptions 真实候选（含年/确定性/证据状态/条件/原因）', succBefore >= 1 && ['确定性', '证据状态', '条件', '时机'].every((k) => succListTextBefore.includes(k)), `candidates=${succBefore}`);
    check('W4 继任：未退席时不可选候选无按钮且给出真实原因（seat_not_ended + 边年未到）', succBtnsBefore === 0 && candTextBefore.includes('本席尚未结束') && candTextBefore.includes('尚未到达'), candTextBefore.slice(0, 260));
    info.w4.successor.before = { candidates: succBefore, buttons: succBtnsBefore, joseon: candTextBefore.slice(0, 220) };

    // 退席：先确认，确认后才写 state.ending
    const interpBeforeRetire = await page.locator('#w4-goals .goal-interpret-btn').count();
    await page.locator('#w4-legacy .legacy-retire-btn').click();
    await page.waitForSelector('#w4-legacy .legacy-confirm[data-kind="retire"]');
    check('W4 退席：点击退席先出现确认块（确认前不结束本席）', (await page.locator('#w4-legacy .legacy-confirm-yes').count()) === 1 && (await page.locator('#w4-legacy .legacy-ended-fact').count()) === 0 && interpBeforeRetire >= 1);
    await page.locator('#w4-legacy .legacy-confirm-yes').click();
    await page.waitForSelector('#w4-legacy .legacy-result-ending', { timeout: 10000 });
    const retText = (await page.locator('#w4-legacy .legacy-result-ending').innerText()).replace(/\s+/g, ' ');
    check('W4 退席：retireSeat 真实结果（retired，state.ending kind=retire）', /已主动退席/.test(retText) && /kind=retire/.test(retText) && /active_retirement|主动退席/.test(retText), retText.slice(0, 280));
    check('W4 退席：结束后显示已结束说明且不再有退席/声明按钮', (await page.locator('#w4-legacy .legacy-ended-fact').count()) === 1 && (await page.locator('#w4-legacy .legacy-retire-btn').count()) === 0 && (await page.locator('#w4-legacy .legacy-declare-toggle').count()) === 0);
    const goalAfterRetire = (await page.locator('#w4-goals').innerText()).replace(/\s+/g, ' ');
    const interpAfterRetire = await page.locator('#w4-goals .goal-interpret-btn').count();
    const devAfterRetire = await page.locator('#w4-goals .goal-deviate-btn').count();
    check('W4 退席：结束后目标动作不可用并显示真实原因（seat_ended）', interpAfterRetire === 0 && devAfterRetire === 0 && /seat_ended/.test(goalAfterRetire), `buttons=${interpAfterRetire}/${devAfterRetire}`);
    const policyEnabledAfterRetire = await page.locator('#w3-policies .policy-adopt-btn:not([disabled])').count();
    const policyTextAfterRetire = (await page.locator('#w3-policies').innerText()).replace(/\s+/g, ' ');
    check('W4 退席：结束后政策采纳不再可用（已结束说明/无可用按钮）', policyEnabledAfterRetire === 0 && (/席位已结束/.test(policyTextAfterRetire) || /没有可议政策/.test(policyTextAfterRetire)), `enabled=${policyEnabledAfterRetire}`);
    info.w4.retire = { result: retText.slice(0, 240), goalButtonsAfter: interpAfterRetire, devButtonsAfter: devAfterRetire, policyEnabledAfter: policyEnabledAfterRetire };
    await auditText(page, 'w4-legacy-after-retire');
    await page.screenshot({ path: path.join(outDir, '15f-w4-legacy-after-retire.png'), fullPage: true });

    // 退席后：边年 1607 尚未到达 → 仍不可选；推进至 1607 → 目标内容已纳入 → “继任到此席”按钮出现
    await page.locator('.tabs .tab', { hasText: '局面' }).click();
    await page.waitForSelector('#w1-rules .advance-actions .btn');
    let curY = (await page.locator('.shell-clock > div').nth(0).innerText()).replace(/\s+/g, ' ');
    let guard = 0;
    while (!/1607/.test(curY) && guard < 8) {
      await page.locator('#w1-rules .advance-actions .btn', { hasText: '推进一年' }).click();
      await page.waitForSelector('.advance-result:not([hidden])');
      await page.waitForTimeout(130);
      curY = (await page.locator('.shell-clock > div').nth(0).innerText()).replace(/\s+/g, ' ');
      guard += 1;
    }
    info.w4.successor.afterAdvance = { year: curY, advances: guard };
    await page.waitForSelector('#w4-legacy .successor-list');
    const candTextAfter = (await joseonCand().innerText()).replace(/\s+/g, ' ');
    const succBtnsAfter = await page.locator('#w4-legacy .successor-btn').count();
    check('W4 继任：推进至边年后，目标内容已纳入的候选出现“继任到此席”按钮（selectableNow）', /1607/.test(curY) && (await joseonCand().getAttribute('data-selectable')) === '1' && (await joseonCand().locator('.successor-btn').count()) === 1, `year=${curY} btns=${succBtnsAfter} text=${candTextAfter.slice(0, 240)}`);
    const aiCand = page.locator('#w4-legacy .successor-item[data-to-type="ai"]').first();
    if (await aiCand.count()) {
      const aiText = (await aiCand.innerText()).replace(/\s+/g, ' ');
      check('W4 继任：AI/世界体系候选只列事实与原因、无继任按钮', (await aiCand.locator('.successor-btn').count()) === 0 && /target_ai_entity_not_playable_w3|AI \/ 世界体系实体/.test(aiText), aiText.slice(0, 200));
    }
    await auditText(page, 'w4-legacy-selectable');
    await page.screenshot({ path: path.join(outDir, '15g-w4-legacy-selectable.png'), fullPage: true });
    info.w4.successor.after = { candidates: await page.locator('#w4-legacy .successor-item').count(), buttons: succBtnsAfter, joseon: candTextAfter.slice(0, 260) };

    // 真实继任：tokugawa → joseon（succeedTo），新席从入局年 1392 以自身内容开新局
    const contentEntryYear = await joseonCand().locator('.successor-btn').getAttribute('data-entry-year');
    await joseonCand().locator('.successor-btn').click();
    await page.waitForFunction(() => location.hash.includes('/seat/seat.northeast-asia.joseon/'), { timeout: 25000 });
    await page.waitForSelector('#w4-legacy .legacy-result-succession', { timeout: 25000 });
    const swText = (await page.locator('#w4-legacy .legacy-result-succession').innerText()).replace(/\s+/g, ' ');
    const swTitle = (await page.locator('.shell-title').innerText()).trim();
    check('W4 继任：succeedTo 真实成功并切到新席（joseon），显示已继任结果', /已继任/.test(swText) && /joseon/.test(swText) && /1392/.test(swText), `title=${swTitle} result=${swText.slice(0, 260)}`);
    const newClock = (await page.locator('.shell-clock > div').nth(0).innerText()).replace(/\s+/g, ' ');
    const newHead = (await page.locator('.shell-head').innerText()).replace(/\s+/g, ' ');
    const newHistGoals = (await page.locator('#w4-legacy .history-dim[data-dim="goals"]').innerText()).replace(/\s+/g, ' ');
    check('W4 继任：新席用目标席内容从其入局年开新局（钟表 1392 · 席位包已载入 · 史评含 joseon 目标）', /1392/.test(newClock) && /W2 席位包已载入/.test(newHead) && /goal\.joseon\.order/.test(newHistGoals), `clock=${newClock} head=${newHead.slice(0, 100)} goalsDim=${newHistGoals.slice(0, 140)}`);
    const newDims = await page.locator('#w4-legacy .history-dim[data-dim]').count();
    const newMingCandidate = await page.locator('#w4-legacy .successor-item[data-to="seat.east-asia-core.ming-qing"]').count();
    const newSelfCandidate = await page.locator('#w4-legacy .successor-item[data-to="' + w4TargetSeat + '"]').count();
    check('W4 继任：新席的史评/继任候选来自新 state（六维 + joseon 自身候选，不再含 joseon 自称候选）', newDims === 6 && newMingCandidate >= 1 && newSelfCandidate === 0, `dims=${newDims} ming=${newMingCandidate} self=${newSelfCandidate}`);
    const stored = await page.evaluate(() => {
      const key = 'zhiguo.v8.w0.session.v1';
      try {
        const o = JSON.parse(localStorage.getItem(key) || 'null');
        if (!o) return null;
        let cont = null;
        try { const s = JSON.parse(o.save); const st = s && s.state ? s.state : s; cont = st && st.meta ? st.meta.continuation || null : null; } catch { /* ignore */ }
        return { seatId: o.seatId, entryYear: o.entryYear, contentMode: o.contentMode, hasSave: !!o.save, continuation: cont };
      } catch { return null; }
    });
    info.w4.switched = { targetSeat: w4TargetSeat, contentEntryYear, title: swTitle, stored };
    check('W4 继任：新会话已持久化（seatId=joseon + 存档）', Boolean(stored && stored.seatId === w4TargetSeat && stored.hasSave), JSON.stringify(stored).slice(0, 220));
    check('W4 继任：新 state.meta.continuation 记录 from=tokugawa / to=joseon / inheritsResources=false / worldContinues=true', Boolean(stored && stored.continuation && stored.continuation.fromSeatId === w4SeqSeat && stored.continuation.toSeatId === w4TargetSeat && stored.continuation.inheritsResources === false && stored.continuation.worldContinues === true), JSON.stringify(stored && stored.continuation).slice(0, 260));
    await auditText(page, 'w4-after-succession');
    await page.screenshot({ path: path.join(outDir, '15h-w4-after-succession.png'), fullPage: true });

    // 声明其他结局：空理由 → 引擎真实拒绝；填理由 → 真实 declared（kind=other）
    await page.locator('#w4-legacy .legacy-declare-toggle').click();
    await page.waitForSelector('#w4-legacy .legacy-confirm[data-kind="declare"]');
    await page.locator('#w4-legacy .legacy-kind-select').selectOption('other');
    await page.locator('#w4-legacy .legacy-confirm-yes').click();
    await page.waitForSelector('#w4-legacy .legacy-result-ending.is-error', { timeout: 10000 });
    const declErr = (await page.locator('#w4-legacy .legacy-result-ending').innerText()).replace(/\s+/g, ' ');
    check('W4 声明结局：非 retire 空理由被引擎真实拒绝（E_ENDING_REASON）', /未成功/.test(declErr) && /E_ENDING_REASON|必须填写理由/.test(declErr), declErr.slice(0, 220));
    await page.locator('#w4-legacy .legacy-declare-toggle').click();
    await page.waitForSelector('#w4-legacy .legacy-confirm[data-kind="declare"]');
    await page.locator('#w4-legacy .legacy-kind-select').selectOption('other');
    await page.locator('#w4-legacy .legacy-reason-input').fill('按已有事实显式声明：本轮界面冒烟在此声明结束（declareEnding 真实调用）');
    await page.locator('#w4-legacy .legacy-confirm-yes').click();
    await page.waitForSelector('#w4-legacy .legacy-result-ending.is-ok', { timeout: 10000 });
    const declOk = (await page.locator('#w4-legacy .legacy-result-ending').innerText()).replace(/\s+/g, ' ');
    check('W4 声明结局：declareEnding 真实结果（kind=other，state.ending 已写入）', /已声明结局/.test(declOk) && /kind=other/.test(declOk) && (await page.locator('#w4-legacy .legacy-ended-fact').count()) === 1, declOk.slice(0, 260));
    check('W4 声明结局：结束后目标动作不可用（无按钮）', (await page.locator('#w4-goals .goal-interpret-btn').count()) === 0 && (await page.locator('#w4-goals .goal-deviate-btn').count()) === 0);
    info.w4.declare = { errorRejected: /未成功/.test(declErr), ok: /已声明结局/.test(declOk), result: declOk.slice(0, 220) };
    await auditText(page, 'w4-after-declare');
    await page.screenshot({ path: path.join(outDir, '15i-w4-declare-ending.png'), fullPage: true });
  } else {
    console.log('[ui-smoke] 提示：当前构建缺 tokugawa/joseon 席位包，跳过 W4 史评/退席/继任真实动作断言。');
  }

  // 17c) 无席位包席位：W4 面板给诚实缺口占位、无假按钮
  const gapSeat = 'seat.europe-mediterranean.venice';
  if (!packSeatIds.includes(gapSeat)) {
    await page.goto(baseUrl + '#/seat/' + encodeURIComponent(gapSeat) + '/overview', { waitUntil: 'load' });
    await page.waitForSelector('.shell-head', { timeout: 25000 });
    await page.waitForSelector('#w4-goals');
    await page.waitForSelector('#w4-legacy');
    const gapGoalText = (await page.locator('#w4-goals').innerText()).replace(/\s+/g, ' ');
    const gapLegacyText = (await page.locator('#w4-legacy').innerText()).replace(/\s+/g, ' ');
    const gapButtons = await page.locator('#w4-goals button, #w4-legacy button').count();
    check('W4 缺口：无席位包席位给 W4 缺口占位、无假按钮', /W4 缺口/.test(gapGoalText) && /W4 缺口/.test(gapLegacyText) && gapButtons === 0, `buttons=${gapButtons} ${gapGoalText.slice(0, 120)}`);
    info.w4.gap = { seatId: gapSeat, goalText: gapGoalText.slice(0, 140), legacyText: gapLegacyText.slice(0, 140), buttons: gapButtons };
    await auditText(page, 'w4-gap-seat');
    await page.screenshot({ path: path.join(outDir, '15j-w4-gap-seat.png'), fullPage: true });
  }

  // ---------- 18) W5：56 席 · 撤销政策（revokePolicy）· 事件/节点只读 · AI 世界试运行（真实 initializeWorld/runAiWorldStep/snapshotWorld） ----------
  const W5_EXPECTED_SEATS = [
    'seat.east-asia-core.liangzhu-longshan', 'seat.inner-asia.xiongnu-turks', 'seat.inner-asia.northern-wei', 'seat.inner-asia.tibet', 'seat.east-asia-core.yuan',
    'seat.south-asia.harappa', 'seat.south-asia.vedic-states-maurya', 'seat.south-asia.chola', 'seat.south-asia.british-india', 'seat.southeast-asia.angkor',
    'seat.sub-saharan-africa.kush-aksum', 'seat.sub-saharan-africa.ethiopia', 'seat.sub-saharan-africa.great-zimbabwe', 'seat.sub-saharan-africa.cape-colony', 'seat.polynesia-micronesia.hawaii',
    'seat.west-asia-north-africa.iranian-empire', 'seat.west-asia-north-africa.mamluk', 'seat.europe-mediterranean.iberia', 'seat.southeast-asia.maritime-srivijaya-majapahit', 'seat.southeast-asia.dutch-east-indies',
  ];
  info.w5.w5Expected = W5_EXPECTED_SEATS;
  info.w5.w5Present = W5_EXPECTED_SEATS.filter((id) => packSeatIds.includes(id));
  info.w5.packsPresent = packSeatIds.length;
  const w5Missing = W5_EXPECTED_SEATS.filter((id) => !packSeatIds.includes(id)).map((x) => x.split('.').pop());
  check('W5 构建：W2–W5 的 56 席均在列（W2 8 + W3 12 + W4 16 + W5 20；W6 追加不回归）', packSeatIds.length >= 56 && info.w5.w5Present.length === 20, `packs=${packSeatIds.length} w5=${info.w5.w5Present.length}/20 缺=${w5Missing.join(',') || '无'}`);

  const w5Seat = 'seat.east-asia-core.late-qing';
  if (packSeatIds.includes(w5Seat) && (await enterPackSeat(w5Seat))) {
    await page.waitForSelector('#w5-inforce', { timeout: 25000 });

    // 18a) 撤销政策：在行条款 → 确认 → revokePolicy → 真实结果 → 条款离开在行/进入已撤销 → 刷新恢复 → 模板重新可议
    const inforceBefore = await page.locator('#w5-inforce .clause-item[data-status="in_force"]').count();
    const rvBtns = await page.locator('#w5-inforce .clause-revoke-btn').count();
    check('W5 撤销：在行条款列出真实条款且每条都有“撤销此条款…”按钮（revokePolicy 已导出）', inforceBefore >= 1 && rvBtns === inforceBefore, `inForce=${inforceBefore} buttons=${rvBtns}`);
    let adoptedTpl = null;
    const w5ExecItem = page.locator('#w3-policies .policy-item[data-execution="1"]').first();
    if (await w5ExecItem.count()) {
      adoptedTpl = await w5ExecItem.getAttribute('data-template');
      await w5ExecItem.locator('.policy-adopt-btn').click();
      await page.waitForSelector('#w3-policies .policy-result.is-ok', { timeout: 10000 });
      const afterAdoptInforce = await page.locator('#w5-inforce .clause-item[data-status="in_force"]').count();
      check('W5 撤销：先采纳一项带 execution 的可议模板 → 新增在行条款', afterAdoptInforce === inforceBefore + 1, `inForce ${inforceBefore} -> ${afterAdoptInforce}`);
    }
    const preferClause = adoptedTpl ? `clause.${adoptedTpl}` : null;
    let clauseSel = preferClause && (await page.locator(`#w5-inforce .clause-item[data-clause="${preferClause}"]`).count()) ? preferClause : await page.locator('#w5-inforce .clause-item').first().getAttribute('data-clause');
    const clauseItem = page.locator(`#w5-inforce .clause-item[data-clause="${clauseSel}"]`);
    await clauseItem.locator('.clause-revoke-btn').click();
    await page.waitForSelector(`#w5-inforce .revoke-confirm[data-clause="${clauseSel}"]`);
    check('W5 撤销：点击后先出现确认块（确认前不改 state、不出现撤销结果）', (await page.locator('#w5-inforce .clause-item[data-clause="' + clauseSel + '"]').count()) === 1 && (await page.locator('#w5-inforce .revoke-result').count()) === 0);
    await page.locator(`#w5-inforce .revoke-confirm[data-clause="${clauseSel}"] .revoke-confirm-yes`).click();
    await page.waitForSelector('#w5-inforce .revoke-result.is-ok', { timeout: 10000 });
    const rvText = (await page.locator('#w5-inforce .revoke-result').innerText()).replace(/\s+/g, ' ');
    check('W5 撤销：revokePolicy 真实结果（applied → revoked，写 revokedYear/history）', /已撤销条款/.test(rvText) && /applied/.test(rvText) && /revoked/.test(rvText) && rvText.includes(clauseSel), rvText.slice(0, 280));
    const clauseGone = await page.locator(`#w5-inforce .clause-item[data-clause="${clauseSel}"]`).count();
    const inactiveText = await page.locator('#w5-inforce .clauses-inactive').evaluate((el) => (el.textContent || '').replace(/\s+/g, ' '));
    check('W5 撤销：条款从在行列表消失并进入已撤销事实列表（revoked + 撤销年）', clauseGone === 0 && inactiveText.includes(clauseSel) && /revoked/.test(inactiveText) && /撤销年/.test(inactiveText), `gone=${clauseGone} inactive=${inactiveText.slice(0, 200)}`);
    let reAvailable = null;
    if (adoptedTpl) {
      reAvailable = (await page.locator(`#w3-policies .policy-item[data-template="${adoptedTpl}"]`).count()) === 1;
      check('W5 撤销后：被撤销模板重新出现在“可议政策”（真实引擎行为：撤销后可再采纳）', reAvailable, `tpl=${adoptedTpl}`);
    }
    info.w5.revoke = { clauseId: clauseSel, adoptedTpl, inforceBefore, result: rvText.slice(0, 260), gone: clauseGone === 0, reAvailable };
    await auditText(page, 'w5-after-revoke');
    await page.screenshot({ path: path.join(outDir, '16-w5-revoke-policy.png'), fullPage: true });
    // 刷新：revoked 状态从本地存档恢复
    await page.reload({ waitUntil: 'load' });
    await page.waitForSelector('#w5-inforce', { timeout: 25000 });
    await page.waitForSelector('#w1-rules');
    const inforceReload = await page.locator('#w5-inforce .clause-item[data-status="in_force"]').count();
    const inactiveReload = await page.locator('#w5-inforce .clauses-inactive').count() ? await page.locator('#w5-inforce .clauses-inactive').evaluate((el) => (el.textContent || '').replace(/\s+/g, ' ')) : '';
    check('W5 撤销：刷新后 revoked 状态从本地存档恢复（不在在行列表、仍在已撤销事实列表）', (await page.locator(`#w5-inforce .clause-item[data-clause="${clauseSel}"]`).count()) === 0 && inactiveReload.includes(clauseSel) && /revoked/.test(inactiveReload) && inforceReload >= 0, `inForce=${inforceReload}`);
    info.w5.revoke.persistedAfterReload = inactiveReload.includes(clauseSel);

    // 18b) 事件 / 节点：只读事实块（当前无真实内容 → 事实句，不放假事件/假按钮）
    await page.waitForSelector('#w5-events', { timeout: 15000 });
    const evText = (await page.locator('#w5-events').innerText()).replace(/\s+/g, ' ');
    const evItems = await page.locator('#w5-events .event-item').count();
    const evButtons = await page.locator('#w5-events button, #w5-events a').count();
    const evNodeItems = await page.locator('#w5-events .node-item').count();
    const evApiPending = /尚未导出 listEventWindows|事件\/节点 v1 接口未就绪/.test(evText);
    check('W5 事件/节点：只读事实块存在（有真实内容则列出；无内容/接口未就绪给事实句；无假事件/假按钮）', /事件窗口/.test(evText) && (/暂无事件窗口/.test(evText) || evApiPending || evItems > 0) && (/暂无重要节点/.test(evText) || evApiPending || evNodeItems > 0) && evButtons === 0, evText.slice(0, 220));
    info.w5.events = { text: evText.slice(0, 240), items: evItems, buttons: evButtons };
    await auditText(page, 'w5-events');
    await page.screenshot({ path: path.join(outDir, '16b-w5-events.png'), fullPage: true });

    // 18c) AI 世界试运行：面板可达（quick-link / subnav / 看世界页） → 初始化 3 个有内容 AI → 推进 1 年 → 推进 3 年 → 玩家 state 不变 → 刷新后不保留可重新初始化
    const qlAi = await page.locator('.quick-links a.quick-link[href$="/aiworld"]').count();
    const snAi = await page.locator('.subnav a.subnav-link[href$="/aiworld"]').count();
    check('W5 AI 世界：入口可达（局面 quick-link + subnav “AI 世界”）', qlAi === 1 && snAi === 1, `quick=${qlAi} subnav=${snAi}`);
    await page.goto(baseUrl + '#/seat/' + encodeURIComponent(w5Seat) + '/aiworld', { waitUntil: 'load' });
    await page.waitForSelector('#w5-aiworld .aiworld-init-btn', { timeout: 25000 });
    const aiText0 = (await page.locator('#w5-aiworld').innerText()).replace(/\s+/g, ' ');
    const scopeOk = /W5 AI 世界试运行：仅 3 个有内容 AI 政体，不是 120 席完整世界。/.test(aiText0);
    check('W5 AI 世界：显式标注“仅 N 个有内容 AI 政体，不是 120 席完整世界”', scopeOk, (aiText0.match(/W5 AI 世界试运行[^。]*。/) || [''])[0]);
    const cbs = page.locator('#w5-aiworld .ai-pick-cb');
    const nCbs = await cbs.count();
    const playerInList = await page.locator(`#w5-aiworld .ai-pick-cb[data-seat="${w5Seat}"]`).count();
    check('W5 AI 世界：可选 AI 仅已落盘有内容 pack 且排除玩家席（玩家席不作 AI）', nCbs === packSeatIds.length - 1 && playerInList === 0 && /玩家席不作 AI/.test(aiText0), `cbs=${nCbs} packs-1=${packSeatIds.length - 1} playerInList=${playerInList}`);
    // 玩家侧证据：存档串 + 玩家年（AI 步前后必须一致）
    const readPlayer = async () => ({
      save: await page.evaluate(() => { try { return JSON.parse(localStorage.getItem('zhiguo.v8.w0.session.v1') || 'null')?.save || null; } catch { return null; } }),
      clock: (await page.locator('.shell-clock > div').nth(0).innerText()).replace(/\s+/g, ' '),
    });
    const playerBefore = await readPlayer();
    await page.locator('#w5-aiworld .aiworld-init-btn').click();
    await page.waitForSelector('#w5-aiworld .aiworld-polity', { timeout: 30000 });
    const initText = (await page.locator('#w5-aiworld').innerText()).replace(/\s+/g, ' ');
    const polities = await page.locator('#w5-aiworld .aiworld-polity').count();
    const activePol = await page.locator('#w5-aiworld .aiworld-polity[data-status="active"]').count();
    const seats = await page.locator('#w5-aiworld .aiworld-polity').evaluateAll((els) => els.map((e) => e.getAttribute('data-seat')));
    check('W5 AI 世界：initializeWorld 真实生成 3 个有内容 AI 政体（active）且不含玩家席', polities === 3 && activePol === 3 && !seats.includes(w5Seat), `polities=${polities} active=${activePol} seats=${seats.map((x) => String(x).split('.').pop()).join(',')}`);
    check('W5 AI 世界：初始化后显示每个 AI 的席位/年/朝向（目标取向·当下思潮·领域量）/规则计数（初始 0）/尚未决策', ['目标取向（goalClaims）', '当下思潮（currents）', '领域量（registers）', '规则计数（ruleCounters）', '全部为 0（尚未推进）'].every((k) => initText.includes(k)) && (await page.locator('#w5-aiworld .aiworld-decision-empty').count()) === 3 && /AI 步 0/.test(initText), initText.slice(0, 200));
    const worldLogInit = await page.locator('#w5-aiworld .aiworld-worldlog').count() ? await page.locator('#w5-aiworld .aiworld-worldlog').evaluate((el) => (el.textContent || '').replace(/\s+/g, ' ')) : '';
    check('W5 AI 世界：世界日志含 world_initialized（真实 world.log）', /world_initialized/.test(worldLogInit), worldLogInit.slice(0, 160));
    await auditText(page, 'w5-aiworld-initialized');
    await page.screenshot({ path: path.join(outDir, '16c-w5-aiworld-initialized.png'), fullPage: true });

    // 推进 AI 1 年：真实 runAiWorldStep（adopt_policy）+ aiDecide 分数来源/理由 + 状态变化
    await page.locator('#w5-aiworld .aiworld-step-btn[data-years="1"]').click();
    await page.waitForSelector('#w5-aiworld .aiworld-result.is-ok', { timeout: 15000 });
    const step1 = (await page.locator('#w5-aiworld .aiworld-result').innerText()).replace(/\s+/g, ' ');
    const step1Text = (await page.locator('#w5-aiworld').innerText()).replace(/\s+/g, ' ');
    const decLines = await page.locator('#w5-aiworld .aiworld-decision-list li').count();
    check('W5 AI 世界：runAiWorldStep 真实推进 1 年（processed 3 个政体，真实决策/结果）', /上次操作：推进 AI 1 年/.test(step1) && /处理 3 个政体/.test(step1) && /采纳政策/.test(step1) && /adopted/.test(step1), step1.slice(0, 300));
    check('W5 AI 世界：推进后每个 AI 出现“最近决策”（采纳政策 + 分数组成/理由/候选评分）', decLines >= 3 && /最近决策/.test(step1Text) && /分数组成/.test(step1Text) && /理由：/.test(step1Text) && /score/.test(step1Text), `decisionLines=${decLines}`);
    check('W5 AI 世界：推进后 AI 状态真实变化（年份前移、采纳政策进在行、规则计数非零、领域量有值）', /公元前 1249 年/.test(step1Text) && /公元 1067 年/.test(step1Text) && /公元 331 年/.test(step1Text) && step1Text.includes('clause.policy.shangzhou.rites') && step1Text.includes('clause.policy.england.domesday') && /执行目标|流量应用|思潮评估/.test(step1Text) && !/规则计数（ruleCounters）\s*全部为 0/.test(step1Text), step1Text.slice(0, 240));
    const regVals = await page.locator('#w5-aiworld .aiworld-polity .w4-field').evaluateAll((els) => els.filter((e) => (e.querySelector('dt')?.textContent || '').includes('领域量（registers）')).map((e) => (e.querySelector('dd')?.textContent || '').trim()));
    check('W5 AI 世界：每个 AI 显示真实领域量数值（带单位）', regVals.length === 3 && regVals.every((t) => t && t !== '无' && /=/.test(t)), regVals.map((t) => t.slice(0, 40)).join(' | ').slice(0, 200));
    const worldLogAfter = await page.locator('#w5-aiworld .aiworld-worldlog').count() ? await page.locator('#w5-aiworld .aiworld-worldlog').evaluate((el) => (el.textContent || '').replace(/\s+/g, ' ')) : '';
    check('W5 AI 世界：世界日志出现 ai_step 真实记录（含年份前移/决策）', /ai_step/.test(worldLogAfter) && /pass|决策 1 条/.test(worldLogAfter), worldLogAfter.slice(-200));
    const playerAfter1 = await readPlayer();
    check('W5 AI 世界：推进 AI 1 年后玩家 state 未被改动（玩家时钟与本地存档串一致；引擎 playerTouched=false）', playerAfter1.clock === playerBefore.clock && playerAfter1.save === playerBefore.save && /playerTouched=false/.test(step1), `clock ${playerBefore.clock} → ${playerAfter1.clock}; saveSame=${playerAfter1.save === playerBefore.save}`);
    info.w5.aiworld = { playerSeat: w5Seat, candidates: nCbs, polities, activePol, seats, scopeOk, step1: step1.slice(0, 280), decisions: decLines, playerUnchanged1: playerAfter1.save === playerBefore.save };
    await auditText(page, 'w5-aiworld-after-step1');
    await page.screenshot({ path: path.join(outDir, '16d-w5-aiworld-after-step1.png'), fullPage: true });

    // 推进 AI 3 年：真实 pass（无可用政策 → 按兵不动 + passReason）与计数器/年份变化
    await page.locator('#w5-aiworld .aiworld-step-btn[data-years="3"]').click();
    await page.waitForFunction(() => { const el = document.querySelector('#w5-aiworld .aiworld-result'); return el && /推进 AI 3 年/.test(el.textContent || ''); }, null, { timeout: 15000 });
    const step2 = (await page.locator('#w5-aiworld .aiworld-result').innerText()).replace(/\s+/g, ' ');
    const step2Text = (await page.locator('#w5-aiworld').innerText()).replace(/\s+/g, ' ');
    check('W5 AI 世界：推进 AI 3 年真实结果（按兵不动 + passReason no_available_policy）', /上次操作：推进 AI 3 年/.test(step2) && /按兵不动/.test(step2) && /no_available_policy/.test(step2), step2.slice(0, 300));
    check('W5 AI 世界：推进后年份再前移（-1246 / 1070 / 334）且世界计数更新（AI 步 6 · 按兵不动 3）', /公元前 1246 年/.test(step2Text) && /公元 1070 年/.test(step2Text) && /公元 334 年/.test(step2Text) && /AI 步 6/.test(step2Text) && /按兵不动 3/.test(step2Text), step2Text.slice(0, 200));
    const playerAfter2 = await readPlayer();
    check('W5 AI 世界：推进 AI 3 年后玩家 state 仍未被改动', playerAfter2.clock === playerBefore.clock && playerAfter2.save === playerBefore.save, `clock=${playerAfter2.clock} saveSame=${playerAfter2.save === playerBefore.save}`);
    await auditText(page, 'w5-aiworld-after-step2');
    await page.screenshot({ path: path.join(outDir, '16e-w5-aiworld-after-step2.png'), fullPage: true });
    info.w5.aiworld.step2 = step2.slice(0, 280);

    // 刷新：试运行世界不保留（内存）→ 事实句 + 可重新初始化（不冒充持久世界）
    await page.reload({ waitUntil: 'load' });
    await page.waitForSelector('#w5-aiworld .aiworld-init-btn', { timeout: 25000 });
    const reloadText = (await page.locator('#w5-aiworld').innerText()).replace(/\s+/g, ' ');
    check('W5 AI 世界：刷新后试运行世界不保留（未接持久化）→ 给“尚未初始化”事实句（不冒充持久世界）', /尚未初始化 AI 试运行世界/.test(reloadText) && /刷新后不保留/.test(reloadText) && (await page.locator('#w5-aiworld .aiworld-polity').count()) === 0, reloadText.slice(0, 200));
    await page.locator('#w5-aiworld .aiworld-init-btn').click();
    await page.waitForSelector('#w5-aiworld .aiworld-polity', { timeout: 30000 });
    const rePolities = await page.locator('#w5-aiworld .aiworld-polity[data-status="active"]').count();
    const reText = (await page.locator('#w5-aiworld').innerText()).replace(/\s+/g, ' ');
    check('W5 AI 世界：刷新后可重新初始化（重建给出 3 个有内容 AI 政体，确定性同 seed）', rePolities === 3 && /W5 AI 世界试运行：仅 3 个有内容 AI 政体，不是 120 席完整世界。/.test(reText) && /尚未初始化|初始化后/.test(reText) === false, `rePolities=${rePolities}`);
    const playerAfterReload = await readPlayer();
    check('W5 AI 世界：刷新并重新初始化后玩家存档仍一致（AI 世界不写玩家存档）', playerAfterReload.save === playerBefore.save && playerAfterReload.clock === playerBefore.clock, `saveSame=${playerAfterReload.save === playerBefore.save}`);
    info.w5.reinit = { rePolities, text: reText.slice(0, 160) };
    await auditText(page, 'w5-aiworld-after-reload');
    await page.screenshot({ path: path.join(outDir, '16f-w5-aiworld-reinit.png'), fullPage: true });

    // 看世界页也带同一 AI 世界面板（入口可达）
    await page.goto(baseUrl + '#/seat/' + encodeURIComponent(w5Seat) + '/world', { waitUntil: 'load' });
    await page.waitForSelector('.shell-view.world #w5-aiworld .aiworld-init-btn', { timeout: 25000 });
    check('W5 AI 世界：看世界页也显示同一 AI 试运行面板（入口可达）', (await page.locator('.shell-view.world #w5-aiworld').count()) === 1 && (await page.locator('.shell-view.world #w5-aiworld .aiworld-scope-note').innerText()).includes('不是 120 席完整世界'));
    await auditText(page, 'w5-aiworld-world-page');

    // 18d) 真实事件只读：angkor / yuan 带 events → 入口 0 窗口（事实句），推进一年后 tick 触发 pending 窗口并只读显示（不造假、无 resolve 按钮）
    const w5EventSeat = 'seat.southeast-asia.angkor';
    if (packSeatIds.includes(w5EventSeat) && (await enterPackSeat(w5EventSeat))) {
      await page.waitForSelector('#w5-events', { timeout: 20000 });
      const evAtEntry = (await page.locator('#w5-events').innerText()).replace(/\s+/g, ' ');
      const evItemsAtEntry = await page.locator('#w5-events .event-item').count();
      check('W5 事件（真实内容席 angkor）：入口无已触发窗口 → 事实句（引擎不预触发/不造假）', /暂无事件窗口/.test(evAtEntry) && evItemsAtEntry === 0 && (await page.locator('#w5-events button, #w5-events a').count()) === 0, evAtEntry.slice(0, 200));
      await page.locator('#w1-rules .advance-actions .btn', { hasText: '推进一年' }).click();
      await page.waitForSelector('#w1-rules .advance-result:not([hidden])', { timeout: 15000 });
      await page.waitForSelector('#w5-events .event-item', { timeout: 15000 });
      const evRealText = (await page.locator('#w5-events').innerText()).replace(/\s+/g, ' ');
      const evRealItems = await page.locator('#w5-events .event-item[data-status="pending"]').count();
      const evRealBtns = await page.locator('#w5-events button, #w5-events a').count();
      const evResolveBtns = await page.locator('#w5-events .event-item[data-status="pending"] .event-resolve-btn').count();
      const evIgnoreBtns = await page.locator('#w5-events .event-item[data-status="pending"] .event-ignore-btn').count();
      check('W5/W6 事件（angkor）：推进 1 年后触发真实 pending 窗口并显示真实处置/忽略按钮（W6 起可交互，取代 W5 只读断言；无按钮/不可忽略均按引擎）', evRealItems >= 1 && /devarāja|祭仪与水利劳役征调/.test(evRealText) && /待决（pending）/.test(evRealText) && /触发年 \/ 到期年/.test(evRealText) && /默认演化摘要/.test(evRealText) && /稻谷与劳役|村社自筹/.test(evRealText) && evResolveBtns >= 2 && evIgnoreBtns === 1, `items=${evRealItems} resolveBtns=${evResolveBtns} ignoreBtns=${evIgnoreBtns} btns=${evRealBtns} ${evRealText.slice(0, 260)}`);
      info.w5.eventsReal = { seatId: w5EventSeat, atEntryItems: evItemsAtEntry, itemsAfterAdvance: evRealItems, buttons: evRealBtns, resolveBtns: evResolveBtns, ignoreBtns: evIgnoreBtns, text: evRealText.slice(0, 320) };
      await auditText(page, 'w5-events-real');
      await page.screenshot({ path: path.join(outDir, '16g-w5-events-real-angkor.png'), fullPage: true });
    }
  } else {
    console.log('[ui-smoke] 提示：当前构建缺 late-qing 席位包，跳过 W5 撤销 / AI 世界试运行真实动作断言。');
  }

  // ---------- 19) W6：80 席 · 事件真实交互（angkor 处置 / yuan 忽略）· 真实节点逐步推进（若有真实 nodes） ----------
  info.w6 = { w6Expected: [], w6Present: [], packsPresent: 0, eventResolved: null, eventIgnored: null, failures: null, nodePacks: [], nodesReal: null, aiSave: null };
  const W6_EXPECTED_SEATS = [
    'seat.east-asia-core.taiping', 'seat.northeast-asia.goryeo', 'seat.northeast-asia.kamakura-muromachi', 'seat.inner-asia.liao-jin', 'seat.inner-asia.timurid', 'seat.inner-asia.uyghur',
    'seat.southeast-asia.dai-viet', 'seat.southeast-asia.ayutthaya', 'seat.south-asia.delhi-sultanate', 'seat.west-asia-north-africa.seljuk', 'seat.west-asia-north-africa.morocco', 'seat.west-asia-north-africa.hittite',
    'seat.sub-saharan-africa.swahili-city-states', 'seat.andes-south-america.caral', 'seat.polynesia-micronesia.maori', 'seat.north-america.british-north-america-usa', 'seat.sub-saharan-africa.kongo', 'seat.north-america.cahokia',
    'seat.mesoamerica.new-spain', 'seat.mesoamerica.mexico-republic', 'seat.andes-south-america.spanish-peru', 'seat.andes-south-america.brazil', 'seat.europe-mediterranean.frankish-carolingian', 'seat.europe-mediterranean.venice',
  ];
  info.w6.w6Expected = W6_EXPECTED_SEATS;
  info.w6.w6Present = W6_EXPECTED_SEATS.filter((id) => packSeatIds.includes(id));
  info.w6.packsPresent = packSeatIds.length;
  const w6Missing = W6_EXPECTED_SEATS.filter((id) => !packSeatIds.includes(id)).map((x) => x.split('.').pop());
  check('W6 构建：W2–W6 的 80 席均在列（W2 8 + W3 12 + W4 16 + W5 20 + W6 24；W7 追加不回归）', packSeatIds.length >= 80 && info.w6.w6Present.length === 24, `packs=${packSeatIds.length} w6=${info.w6.w6Present.length}/24 缺=${w6Missing.join(',') || '无'}`);

  // 19a) 真实事件处置：angkor 推进一年触发 pending 窗口 → 处置此议 → resolved + H/领域量变化/tickLog → 持久化
  const w6EventSeat = 'seat.southeast-asia.angkor';
  if (packSeatIds.includes(w6EventSeat) && (await enterPackSeat(w6EventSeat))) {
    await page.waitForSelector('#w5-events', { timeout: 20000 });
    const evAtEntry = (await page.locator('#w5-events').innerText()).replace(/\s+/g, ' ');
    check('W6 事件：入口无待决窗口 → 事实句、无假按钮（angkor）', /暂无事件窗口/.test(evAtEntry) && (await page.locator('#w5-events .event-item, #w5-events button').count()) === 0, evAtEntry.slice(0, 180));
    await page.locator('#w1-rules .advance-actions .btn', { hasText: '推进一年' }).click();
    await page.waitForSelector('#w1-rules .advance-result:not([hidden])', { timeout: 15000 });
    await page.waitForSelector('#w5-events .event-item[data-status="pending"]', { timeout: 15000 });
    const winText = (await page.locator('#w5-events .event-item[data-status="pending"]').first().innerText()).replace(/\s+/g, ' ');
    const nResolve = await page.locator('#w5-events .event-item[data-status="pending"] .event-resolve-btn').count();
    const nIgnore = await page.locator('#w5-events .event-item[data-status="pending"] .event-ignore-btn').count();
    check('W6 事件：pending 窗口显示名称/待决/触发-到期年+剩余年/严重度/可忽略/默认演化摘要/选项（含执行者）/可用选项数', /devarāja 祭仪与水利劳役征调/.test(winText) && /待决（pending）/.test(winText) && /触发年 \/ 到期年 \/ 剩余年/.test(winText) && /余 1 年/.test(winText) && /可忽略（默认演化）/.test(winText) && /默认演化摘要（defaultOutcome）/.test(winText) && /王廷为 devarāja|村社按旧例自筹/.test(winText) && /执行者：actor\.angkor\.devaraja_king/.test(winText) && /可用选项数/.test(winText) && /2 \/ 2/.test(winText), winText.slice(0, 480));
    check('W6 事件：每个可用选项有“处置此议”按钮 + 一个“忽略（默认演化）”按钮（不可选项无按钮）', nResolve === 2 && nIgnore === 1 && (await page.locator('#w5-events .event-item[data-status="pending"] .event-option[data-available="1"]').count()) === 2, `resolve=${nResolve} ignore=${nIgnore}`);
    await auditText(page, 'w6-event-pending');
    await page.screenshot({ path: path.join(outDir, '17-w6-event-pending-angkor.png'), fullPage: true });
    // 点第一个可用选项“处置此议”
    const firstOptId = await page.locator('#w5-events .event-item[data-status="pending"] .event-option[data-available="1"]').first().getAttribute('data-option');
    const firstOptLabel = (await page.locator('#w5-events .event-item[data-status="pending"] .event-option[data-available="1"] .event-option-label').first().innerText()).trim();
    await page.locator('#w5-events .event-item[data-status="pending"] .event-resolve-btn').first().click();
    await page.waitForSelector('#w5-events .events-result.is-ok', { timeout: 10000 });
    const resTxt = (await page.locator('#w5-events .events-result').innerText()).replace(/\s+/g, ' ');
    check('W6 事件处置：resolveEventWindow 真实结果（resolved + 选项 + resolvedYear + H 后果文本 + effects + 领域量前后变化 + tickLog 新增）', /已处置事件/.test(resTxt) && /status=resolved/.test(resTxt) && resTxt.includes(firstOptId) && resTxt.includes(firstOptLabel) && /resolvedYear 803/.test(resTxt) && /H 后果：h\.\d+/.test(resTxt) && /祭仪与水利|村社农户|负担/.test(resTxt) && /effects：change_register OZ-05:rice_tons/.test(resTxt) && /领域量变化：OZ-05:rice_tons [0-9.]+ → [0-9.]+/.test(resTxt) && /tickLog 新增：event_resolved/.test(resTxt), resTxt.slice(0, 460));
    const pendAfterRes = await page.locator('#w5-events .event-item[data-status="pending"]').count();
    const noPendText = (await page.locator('#w5-events').innerText()).replace(/\s+/g, ' ');
    const doneTxt = (await page.locator('#w5-events .events-done').count()) ? await page.locator('#w5-events .events-done').evaluate((el) => (el.textContent || '').replace(/\s+/g, ' ')) : '';
    check('W6 事件处置后：待决列表清零，窗口进入已处置事实（resolved / 选项 / resolvedYear / outcomes）', pendAfterRes === 0 && /当前没有待决事件窗口/.test(noPendText) && doneTxt.includes('win.event.angkor.devaraja_levy_802.1') && /status=resolved/.test(doneTxt) && doneTxt.includes('选项 ' + firstOptId) && /resolvedYear 803/.test(doneTxt) && /outcomes h\.\d+/.test(doneTxt), `pending=${pendAfterRes} done=${doneTxt.slice(0, 260)}`);
    // tickLog 面板出现真实 event_resolved 记录
    const detEv = page.locator('#w1-rules .ticklog').first();
    let tlEv = '';
    if (await detEv.count()) {
      const isOpen = await detEv.evaluate((el) => el.hasAttribute('open'));
      if (!isOpen) await detEv.locator('summary').first().click();
      await page.waitForSelector('#w1-rules .ticklog-list', { timeout: 10000 });
      tlEv = (await page.locator('#w1-rules .ticklog-list').first().innerText()).replace(/\s+/g, ' ');
      check('W6 事件处置：tickLog 面板出现真实 event_resolved 记录（事件处置 / 窗口 / 选项 / 后果）', /事件处置/.test(tlEv) && tlEv.includes('win.event.angkor.devaraja_levy_802.1') && tlEv.includes(firstOptId) && /后果 h\.\d+/.test(tlEv), tlEv.slice(-320));
    }
    info.w6.eventResolved = { seatId: w6EventSeat, optionId: firstOptId, optionLabel: firstOptLabel, result: resTxt.slice(0, 360), done: doneTxt.slice(0, 220), tickTail: tlEv.slice(-200) };
    await auditText(page, 'w6-event-resolved');
    await page.screenshot({ path: path.join(outDir, '17b-w6-event-resolved.png'), fullPage: true });
    // 刷新：resolved 状态 + tickLog 从本地存档恢复
    await page.reload({ waitUntil: 'load' });
    await page.waitForSelector('#w5-events', { timeout: 20000 });
    await page.waitForSelector('#w1-rules');
    const pendReload = await page.locator('#w5-events .event-item[data-status="pending"]').count();
    const doneReload = (await page.locator('#w5-events .events-done').count()) ? await page.locator('#w5-events .events-done').evaluate((el) => (el.textContent || '').replace(/\s+/g, ' ')) : '';
    let tlReload = '';
    const detReload = page.locator('#w1-rules .ticklog').first();
    if (await detReload.count()) {
      const isOpen2 = await detReload.evaluate((el) => el.hasAttribute('open'));
      if (!isOpen2) await detReload.locator('summary').first().click();
      await page.waitForSelector('#w1-rules .ticklog-list', { timeout: 10000 });
      tlReload = (await page.locator('#w1-rules .ticklog-list').first().innerText()).replace(/\s+/g, ' ');
    }
    check('W6 事件处置：刷新后 resolved 状态与 tickLog 从本地存档恢复（待决 0、已处置事实仍在、tickLog 仍含事件处置）', pendReload === 0 && doneReload.includes('win.event.angkor.devaraja_levy_802.1') && /status=resolved/.test(doneReload) && /resolvedYear 803/.test(doneReload) && /事件处置/.test(tlReload) && tlReload.includes(firstOptId), `pending=${pendReload} done=${doneReload.slice(0, 160)} tick=${tlReload.slice(-160)}`);
    info.w6.eventResolved.persistedAfterReload = pendReload === 0 && doneReload.includes('win.event.angkor.devaraja_levy_802.1');
  } else {
    console.log('[ui-smoke] 提示：当前构建缺 angkor 席位包，跳过 W6 真实事件处置断言。');
  }

  // 19b) 真实事件忽略（默认演化）：yuan 推进一年触发 pending 窗口 → 忽略 → ignored + H/effects/tickLog
  const w6IgnoreSeat = 'seat.east-asia-core.yuan';
  if (packSeatIds.includes(w6IgnoreSeat) && (await enterPackSeat(w6IgnoreSeat))) {
    await page.waitForSelector('#w5-events', { timeout: 20000 });
    await page.locator('#w1-rules .advance-actions .btn', { hasText: '推进一年' }).click();
    await page.waitForSelector('#w1-rules .advance-result:not([hidden])', { timeout: 15000 });
    await page.waitForSelector('#w5-events .event-item[data-status="pending"]', { timeout: 15000 });
    const yWin = (await page.locator('#w5-events .event-item[data-status="pending"]').first().innerText()).replace(/\s+/g, ' ');
    check('W6 事件（yuan）：推进 1 年触发真实 pending 窗口（襄樊军需与至元八年税粮/科差征调）', /襄樊军需|至元八年/.test(yWin) && /待决（pending）/.test(yWin) && (await page.locator('#w5-events .event-item[data-status="pending"] .event-ignore-btn').count()) === 1, yWin.slice(0, 220));
    await page.locator('#w5-events .event-item[data-status="pending"] .event-ignore-btn').first().click();
    await page.waitForSelector('#w5-events .events-result.is-ok', { timeout: 10000 });
    const ignTxt = (await page.locator('#w5-events .events-result').innerText()).replace(/\s+/g, ' ');
    check('W6 事件忽略：resolveEventWindow(ignore:true) 真实结果（ignored/默认演化 + ignored=true + H 后果 + effects + tickLog 新增）', /已忽略（默认演化）事件/.test(ignTxt) && /status=ignored/.test(ignTxt) && /ignored=true/.test(ignTxt) && /resolvedYear 1272/.test(ignTxt) && /H 后果：h\.\d+/.test(ignTxt) && /effects：set_flag yuan\.event\.xiangfan-grain-ignored/.test(ignTxt) && /tickLog 新增：event_resolved/.test(ignTxt), ignTxt.slice(0, 440));
    const pendY = await page.locator('#w5-events .event-item[data-status="pending"]').count();
    const doneY = (await page.locator('#w5-events .events-done').count()) ? await page.locator('#w5-events .events-done').evaluate((el) => (el.textContent || '').replace(/\s+/g, ' ')) : '';
    check('W6 事件忽略后：窗口进入已忽略事实（ignored=true / ignored 状态），待决清零', pendY === 0 && /status=ignored/.test(doneY) && /ignored=true/.test(doneY) && /resolvedYear 1272/.test(doneY), `pending=${pendY} done=${doneY.slice(0, 240)}`);
    info.w6.eventIgnored = { seatId: w6IgnoreSeat, result: ignTxt.slice(0, 320), done: doneY.slice(0, 200) };
    await auditText(page, 'w6-event-ignored');
    await page.screenshot({ path: path.join(outDir, '17c-w6-event-ignored-yuan.png'), fullPage: true });
  } else {
    console.log('[ui-smoke] 提示：当前构建缺 yuan 席位包，跳过 W6 真实事件忽略断言。');
  }

  // 19b-2) W6 失败/崩解条件（内容驱动 · 只读；无定义 → status=none 事实句、无按钮、不造假）
  if (packSeatIds.includes(w6IgnoreSeat)) {
    await page.waitForSelector('#w6-failures', { timeout: 15000 });
    const ftText = (await page.locator('#w6-failures').innerText()).replace(/\s+/g, ' ');
    const ftItems = await page.locator('#w6-failures .failure-item').count();
    check('W6 失败/崩解条件：只读块存在；无 failureConditions 定义的席给 status=none 事实句、无按钮、不造假', /失败 \/ 崩解条件（内容驱动 · 只读）/.test(ftText) && (/没有 failureConditions 定义/.test(ftText) || ftItems > 0) && (await page.locator('#w6-failures button, #w6-failures a').count()) === 0, `items=${ftItems} ${ftText.slice(0, 220)}`);
    info.w6.failures = { items: ftItems, text: ftText.slice(0, 240) };
    await auditText(page, 'w6-failures');
  }

  // 19c) 真实节点逐步推进（仅当构建内有带真实 nodes 的席位包；无则如实记录、不造假）
  const nodePacks = Object.entries(SEAT_PACK_BUNDLES || {}).filter(([, b]) => b && ((Array.isArray(b.nodes) && b.nodes.length > 0) || (Array.isArray(b.nodeDefs) && b.nodeDefs.length > 0))).map(([id]) => id);
  info.w6.nodePacks = nodePacks;
  if (nodePacks.length) {
    let nodeSeat = null;
    for (const np of nodePacks) { if (await enterPackSeat(np)) { nodeSeat = np; break; } }
    if (nodeSeat) {
      await page.waitForSelector('#w5-events', { timeout: 20000 });
      let nodeOpened = false; let advUsed = 0;
      for (; advUsed < 12; advUsed += 1) {
        if ((await page.locator('#w5-events .node-item[data-status="pending"], #w5-events .node-item[data-status="active"]').count()) > 0) { nodeOpened = true; break; }
        const advBtn = page.locator('#w1-rules .advance-actions .btn', { hasText: '推进一年' });
        if (!(await advBtn.count())) break;
        await advBtn.click();
        await page.waitForSelector('#w1-rules .advance-result:not([hidden])', { timeout: 15000 });
        await page.waitForTimeout(120);
      }
      if (nodeOpened) {
        const openNode = page.locator('#w5-events .node-item[data-status="pending"], #w5-events .node-item[data-status="active"]').first();
        const nodeText0 = (await openNode.innerText()).replace(/\s+/g, ' ');
        const nodeIdShown = await openNode.getAttribute('data-node');
        const nStepBtns0 = await page.locator('#w5-events .node-item[data-status="pending"], #w5-events .node-item[data-status="active"]').first().locator('.node-step-btn').count();
        check('W6 节点：真实 node 触发后显示名称/状态/期限/步骤进度（已走 x / 共 N 步）/当前步骤提示/可用选项（含执行者则显示）', /重要节点/.test((await page.locator('#w5-events').innerText()).replace(/\s+/g, ' ')) && /步骤进度/.test(nodeText0) && /已走 \d+ 步 \/ 共 \d+ 步/.test(nodeText0) && /触发年 \/ 到期年 \/ 剩余年/.test(nodeText0) && /当前步骤提示（prompt）/.test(nodeText0) && /可用选项数/.test(nodeText0) && nStepBtns0 >= 1, `node=${nodeIdShown} ${nodeText0.slice(0, 360)}`);
        await auditText(page, 'w6-node-pending');
        await page.screenshot({ path: path.join(outDir, '17d-w6-node-active.png'), fullPage: true });
        const stepResults = [];
        let stepsClicked = 0; let firstStepChecked = false;
        for (let i = 0; i < 10; i += 1) {
          const open = page.locator('#w5-events .node-item[data-status="pending"], #w5-events .node-item[data-status="active"]').first();
          if (!(await open.count())) break;
          const btn = open.locator('.node-step-btn').first();
          if (!(await btn.count())) break;
          const optId = await btn.getAttribute('data-option');
          await btn.click();
          await page.waitForSelector('#w5-events .events-result.is-ok', { timeout: 10000 });
          await page.waitForTimeout(80);
          const rt = (await page.locator('#w5-events .events-result').innerText()).replace(/\s+/g, ' ');
          stepResults.push(rt.slice(0, 260));
          stepsClicked += 1;
          if (!firstStepChecked) {
            firstStepChecked = true;
            check('W6 节点步进：advanceNodeStep 真实结果（推进节点 / 步数 / 选项 / H 后果或 effects / tickLog 新增 node_step）', /推进节点|节点.*已走完|按默认演化结束/.test(rt) && /共 \d+ 步|第 \d+ 步/.test(rt) && /tickLog 新增：node_step/.test(rt) && /H 后果：|effects：|aftermath/.test(rt) && !!optId, rt.slice(0, 400));
          }
        }
        const doneOpen = await page.locator('#w5-events .node-item[data-status="pending"], #w5-events .node-item[data-status="active"]').count();
        const nodesDone = (await page.locator('#w5-events .nodes-done').count()) ? await page.locator('#w5-events .nodes-done').evaluate((el) => (el.textContent || '').replace(/\s+/g, ' ')) : '';
        check('W6 节点：真实逐步推进直到 resolved/expired（结果写入 state），已结束节点进入事实列表（状态/步数/年）', stepsClicked >= 1 && doneOpen === 0 && /status=(resolved|expired)/.test(nodesDone) && /已走 \d+ \/ 共 \d+ 步/.test(nodesDone), `steps=${stepsClicked} open=${doneOpen} done=${nodesDone.slice(0, 240)}`);
        const nodeDetail = (await page.locator('.shell-head').innerText()).replace(/\s+/g, ' ');
        const evCounters = (await page.locator('#w5-events').innerText()).replace(/\s+/g, ' ');
        check('W6 节点：事件/节点计数与 tickLog 反映真实步进（nodesResolved 或 nodesExpired > 0）', /节点步 \d+/.test(evCounters) && /(节点完成 [1-9]\d*|节点过期 [1-9]\d*)/.test(evCounters), evCounters.slice(0, 200));
        info.w6.nodesReal = { found: true, seatId: nodeSeat, advances: advUsed, steps: stepsClicked, results: stepResults, done: nodesDone.slice(0, 240) };
        await auditText(page, 'w6-node-done');
        await page.screenshot({ path: path.join(outDir, '17e-w6-node-done.png'), fullPage: true });
        // 刷新：节点状态持久化
        await page.reload({ waitUntil: 'load' });
        await page.waitForSelector('#w5-events', { timeout: 20000 });
        const openReload = await page.locator('#w5-events .node-item[data-status="pending"], #w5-events .node-item[data-status="active"]').count();
        const doneReload = (await page.locator('#w5-events .nodes-done').count()) ? await page.locator('#w5-events .nodes-done').evaluate((el) => (el.textContent || '').replace(/\s+/g, ' ')) : '';
        let tlReload = '';
        const detN = page.locator('#w1-rules .ticklog').first();
        if (await detN.count()) {
          const isOpenN = await detN.evaluate((el) => el.hasAttribute('open'));
          if (!isOpenN) await detN.locator('summary').first().click();
          await page.waitForSelector('#w1-rules .ticklog-list', { timeout: 10000 });
          tlReload = (await page.locator('#w1-rules .ticklog-list').first().innerText()).replace(/\s+/g, ' ');
        }
        check('W6 节点：刷新后节点状态与 tickLog 从本地存档恢复（无进行中节点、已结束事实仍在、tickLog 含节点步进）', openReload === 0 && /status=(resolved|expired)/.test(doneReload) && /节点步进/.test(tlReload), `open=${openReload} done=${doneReload.slice(0, 200)} tick=${tlReload.slice(-200)}`);
        info.w6.nodesReal.persistedAfterReload = openReload === 0 && /status=(resolved|expired)/.test(doneReload);
      } else {
        info.w6.nodesReal = { found: false, seatId: nodeSeat, reason: 'node_not_triggered_in_12_years' };
        console.log(`[ui-smoke] 提示：带 nodes 的席位包存在（${nodePacks.join(',')}），但进入 ${nodeSeat} 推进 12 年未触发节点；W6 节点交互不做假断言。`);
        check('W6 节点：带 nodes 的席存在但未在 12 年内触发（事实）；无节点卡时无步进按钮/不造假', (await page.locator('#w5-events .node-step-btn').count()) === 0, nodePacks.join(','));
      }
    }
  } else {
    info.w6.nodesReal = { found: false, reason: 'no_node_packs_in_build' };
    console.log('[ui-smoke] 提示：当前构建无带真实 nodes 的席位包（nodePacks=0）；W6 节点交互代码已就绪，但本轮只做真实事件断言并注明（不造假节点）。');
    await page.waitForSelector('#w5-events', { timeout: 15000 });
    const evNoNode = (await page.locator('#w5-events').innerText()).replace(/\s+/g, ' ');
    check('W6 真实节点：当前构建无带 nodes 的席（事实）→ 事件/节点面板给“暂无重要节点”事实句、无步进按钮/不造假', /暂无重要节点/.test(evNoNode) && (await page.locator('#w5-events .node-item, #w5-events .node-step-btn').count()) === 0, evNoNode.slice(0, 200));
    await auditText(page, 'w6-no-real-nodes');
  }

  // 19d) W6 AI 世界本机存档：serializeWorld → localStorage → 刷新 → loadWorld 读取 → 继续真实推进 → 玩家存档不变 → 删除存档
  if (packSeatIds.includes('seat.east-asia-core.late-qing') && (await enterPackSeat('seat.east-asia-core.late-qing'))) {
    const aiSeat = 'seat.east-asia-core.late-qing';
    await page.goto(baseUrl + '#/seat/' + encodeURIComponent(aiSeat) + '/aiworld', { waitUntil: 'load' });
    await page.waitForSelector('#w5-aiworld .aiworld-init-btn', { timeout: 25000 });
    await page.evaluate(() => { try { localStorage.removeItem('zhiguo.v8.w6.aiworld.v1'); } catch { /* ignore */ } });
    await page.reload({ waitUntil: 'load' });
    await page.waitForSelector('#w5-aiworld .aiworld-init-btn', { timeout: 25000 });
    const aiTextStart = (await page.locator('#w5-aiworld').innerText()).replace(/\s+/g, ' ');
    check('W6 AI 世界：无本机存档时显示事实句（无）且不显示读取按钮', /本机 AI 世界存档（localStorage 键 zhiguo\.v8\.w6\.aiworld\.v1）：无/.test(aiTextStart) && (await page.locator('#w5-aiworld .aiworld-load-btn').count()) === 0, aiTextStart.slice(0, 180));
    await page.locator('#w5-aiworld .aiworld-init-btn').click();
    await page.waitForSelector('#w5-aiworld .aiworld-polity[data-status="active"]', { timeout: 30000 });
    await page.locator('#w5-aiworld .aiworld-step-btn[data-years="1"]').click();
    await page.waitForSelector('#w5-aiworld .aiworld-result.is-ok', { timeout: 15000 });
    const playerBeforeSave = await page.evaluate(() => { try { return JSON.parse(localStorage.getItem('zhiguo.v8.w0.session.v1') || 'null')?.save || null; } catch { return null; } });
    await page.locator('#w5-aiworld .aiworld-save-btn').click();
    await page.waitForFunction(() => { const el = document.querySelector('#w5-aiworld .aiworld-save-result'); return el && /已保存 AI 试运行世界到本机存档/.test(el.textContent || ''); }, null, { timeout: 15000 });
    const saveMsg = (await page.locator('#w5-aiworld .aiworld-save-result').innerText()).replace(/\s+/g, ' ');
    const stored = await page.evaluate(() => { try { const raw = localStorage.getItem('zhiguo.v8.w6.aiworld.v1'); if (!raw) return null; const o = JSON.parse(raw); return { len: raw.length, seatId: o.seatId, hasSave: typeof o.save === 'string' && o.save.length > 100, saveHead: String(o.save).slice(0, 40) }; } catch { return null; } });
    check('W6 AI 世界存档：serializeWorld 真实写入 localStorage（仅本机；含 seatId + 世界存档串）', /已保存 AI 试运行世界到本机存档/.test(saveMsg) && /仅本机/.test(saveMsg) && Boolean(stored && stored.seatId === aiSeat && stored.hasSave && stored.len > 1000), `${saveMsg.slice(0, 150)} | stored=${JSON.stringify(stored).slice(0, 160)}`);
    // 刷新：内存世界丢失但有本机存档 → 提示可读取
    await page.reload({ waitUntil: 'load' });
    await page.waitForSelector('#w5-aiworld .aiworld-init-btn', { timeout: 25000 });
    const reloadText2 = (await page.locator('#w5-aiworld').innerText()).replace(/\s+/g, ' ');
    check('W6 AI 世界存档：刷新后内存世界不保留（尚未初始化）但提示本机有存档并可读取', /尚未初始化 AI 试运行世界/.test(reloadText2) && /本机 AI 世界存档（localStorage 键 zhiguo\.v8\.w6\.aiworld\.v1）：有/.test(reloadText2) && (await page.locator('#w5-aiworld .aiworld-polity').count()) === 0 && (await page.locator('#w5-aiworld .aiworld-load-btn').count()) === 1, reloadText2.slice(0, 240));
    await page.locator('#w5-aiworld .aiworld-load-btn').click();
    await page.waitForSelector('#w5-aiworld .aiworld-polity[data-status="active"]', { timeout: 30000 });
    const loadedText = (await page.locator('#w5-aiworld').innerText()).replace(/\s+/g, ' ');
    const loadedSeats = await page.locator('#w5-aiworld .aiworld-polity').evaluateAll((els) => els.map((e) => e.getAttribute('data-seat')));
    check('W6 AI 世界存档：loadWorld 读取成功（3 个 active AI 政体 + 读档说明“仅本机 / world.player 为副本”）', (await page.locator('#w5-aiworld .aiworld-polity[data-status="active"]').count()) === 3 && loadedSeats.length === 3 && /读自本机存档（localStorage；仅本机）/.test(loadedText) && /world\.player 为存档时的玩家副本/.test(loadedText), `seats=${loadedSeats.map((x) => String(x).split('.').pop()).join(',')} ${loadedText.slice(0, 180)}`);
    // 读档后继续真实推进（AI 已采纳 → 下一步 pass；年份前移）
    await page.locator('#w5-aiworld .aiworld-step-btn[data-years="1"]').click();
    await page.waitForSelector('#w5-aiworld .aiworld-result.is-ok', { timeout: 15000 });
    const stepLoaded = (await page.locator('#w5-aiworld .aiworld-result').innerText()).replace(/\s+/g, ' ');
    check('W6 AI 世界存档：读档世界可继续真实推进（推进 AI 1 年 + 按兵不动；AI 年份前移 1249→1248 等）', /上次操作：推进 AI 1 年/.test(stepLoaded) && /按兵不动/.test(stepLoaded) && /公元前 1248 年/.test(stepLoaded) && /公元 1068 年/.test(stepLoaded) && /公元 332 年/.test(stepLoaded), stepLoaded.slice(0, 300));
    const playerAfterLoad = await page.evaluate(() => { try { return JSON.parse(localStorage.getItem('zhiguo.v8.w0.session.v1') || 'null')?.save || null; } catch { return null; } });
    check('W6 AI 世界存档：保存/读取/继续推进均不改写玩家存档（session.save 一致）', playerAfterLoad === playerBeforeSave, `same=${playerAfterLoad === playerBeforeSave}`);
    await auditText(page, 'w6-aiworld-loaded');
    await page.screenshot({ path: path.join(outDir, '17f-w6-aiworld-loaded-save.png'), fullPage: true });
    // 删除存档
    await page.locator('#w5-aiworld .aiworld-delete-save-btn').click();
    await page.waitForFunction(() => { const el = document.querySelector('#w5-aiworld .aiworld-save-result'); return el && /已删除本机 AI 世界存档/.test(el.textContent || ''); }, null, { timeout: 15000 });
    const delMsg = (await page.locator('#w5-aiworld .aiworld-save-result').innerText()).replace(/\s+/g, ' ');
    const goneSave = await page.evaluate(() => { try { return localStorage.getItem('zhiguo.v8.w6.aiworld.v1') === null; } catch { return false; } });
    check('W6 AI 世界存档：删除本机存档后 localStorage 键清除（不影响内存世界）', /已删除本机 AI 世界存档/.test(delMsg) && goneSave && (await page.locator('#w5-aiworld .aiworld-polity').count()) === 3, `gone=${goneSave} msg=${delMsg.slice(0, 100)}`);
    info.w6.aiSave = { saveMsg: saveMsg.slice(0, 180), stored, loadedSeats, stepLoaded: stepLoaded.slice(0, 220), playerUnchanged: playerAfterLoad === playerBeforeSave, deleted: goneSave };
  }

  // ---------- 20) W7：canonical 100 席（W2–W7 主盘）+ 20 世纪扩展（EXT20 · 1914–2000）独立入口/真实创建/同壳复用 ----------
  // 说明：20c 是独立清单（不计入 canonical 100/120）；未落盘/未通过构建校验的 20c 种子席只给事实句、不列假卡、不造假；
  // 只有真实已落盘 bundle 才出现“进入此席（20 世纪扩展）”按钮，点击真实调用 createGameAsync({seatId, entryYear, centuryExtension:true, content}）。
  info.w7 = {
    w7Expected: [], w7Present: [], packsPresent: 0,
    ext20: { seedExpected: 0, planned: 0, buildPresent: [], filesPresent: [], seedIds: [], reserved: [], nodeIds: [], nodeSpecs: [], eventIds: [], entryPeriods: [], skipped: [], entered: [], gap: null },
    entry: null, main1900: null,
  };
  const W7_EXPECTED_SEATS = [
    'seat.northeast-asia.three-kingdoms-silla', 'seat.northeast-asia.ryukyu', 'seat.inner-asia.dzungar-kazakh', 'seat.inner-asia.silk-road-oasis',
    'seat.south-asia.gupta', 'seat.south-asia.vijayanagara', 'seat.south-asia.maratha', 'seat.south-asia.mysore',
    'seat.southeast-asia.champa', 'seat.southeast-asia.spanish-philippines', 'seat.sub-saharan-africa.benin', 'seat.sub-saharan-africa.kanem-bornu',
    'seat.mesoamerica.olmec', 'seat.mesoamerica.teotihuacan', 'seat.andes-south-america.mapuche', 'seat.europe-mediterranean.poland-lithuania',
    'seat.europe-mediterranean.habsburg-austria', 'seat.europe-mediterranean.minoan-mycenaean', 'seat.europe-mediterranean.carthage', 'seat.north-america.british-canada',
  ];
  info.w7.w7Expected = W7_EXPECTED_SEATS;
  info.w7.w7Present = W7_EXPECTED_SEATS.filter((id) => packSeatIds.includes(id));
  info.w7.packsPresent = packSeatIds.length;
  const w7Missing = W7_EXPECTED_SEATS.filter((id) => !packSeatIds.includes(id)).map((x) => x.split('.').pop());
  check('W7 构建：W2–W7 的 100 席均在列（W2 8 + W3 12 + W4 16 + W5 20 + W6 24 + W7 20；W8 追加不回归）', packSeatIds.length >= 100 && info.w7.w7Present.length === 20 && !packSeatIds.some((id) => String(id).startsWith('seat.20c.')), `packs=${packSeatIds.length} w7=${info.w7.w7Present.length}/20 缺=${w7Missing.join(',') || '无'}`);

  // 20c 独立清单：build-info.ext20（构建日志/产物）与构建生成的 ext20-packs.generated.js（打进 dist 的那份）双读比对
  let ext20Bi = null;
  try { ext20Bi = JSON.parse(await fs.readFile(path.join(v8Dir, 'dist/build-info.json'), 'utf8')).ext20 || null; } catch { ext20Bi = null; }
  const ext20BuildPresent = ext20Bi && Array.isArray(ext20Bi.present) ? ext20Bi.present.map((p) => String(p && (p.seatId || p))).filter((x) => x && x !== 'undefined') : [];
  const ext20SeedExpected = (ext20Bi && Number(ext20Bi.seedExpected)) || Number(EXT20_GEN_SEED_EXPECTED) || 6;
  const ext20Planned = (ext20Bi && Number(ext20Bi.planned)) || Number(EXT20_GEN_PLANNED) || 20;
  const ext20Periods = (ext20Bi && Array.isArray(ext20Bi.entryPeriods) && ext20Bi.entryPeriods.length) ? ext20Bi.entryPeriods : (Array.isArray(EXT20_GEN_PERIODS) ? EXT20_GEN_PERIODS : []);
  const ext20GenPresent = Array.isArray(EXT20_GEN_PRESENT) ? EXT20_GEN_PRESENT.map(String) : [];
  const ext20SeedIds = Array.isArray(EXT20_GEN_SEED_IDS) ? EXT20_GEN_SEED_IDS.map(String) : [];
  const ext20NodeIds = Array.isArray(EXT20_GEN_NODE_IDS) ? EXT20_GEN_NODE_IDS.map(String) : [];
  const ext20NodeSpecs = Array.isArray(EXT20_GEN_NODE_SPECS) ? EXT20_GEN_NODE_SPECS.filter((s) => s && s.id) : [];
  const ext20EventIds = Array.isArray(EXT20_GEN_EVENT_IDS) ? EXT20_GEN_EVENT_IDS.map(String) : [];
  const ext20SeatsMeta = Array.isArray(EXT20_GEN_SEATS) ? EXT20_GEN_SEATS.filter((s) => s && s.id) : [];
  const ext20ReservedIds = ext20SeatsMeta.filter((s) => String(s.status || '') !== 'seed').map((s) => String(s.id));
  const ext20MetaOf = (sid) => ext20SeatsMeta.find((s) => String(s.id) === String(sid)) || null;
  const ext20SlugOf = (sid) => String(sid).split('.').pop();
  info.w7.ext20.seedExpected = ext20SeedExpected;
  info.w7.ext20.planned = ext20Planned;
  info.w7.ext20.buildPresent = ext20BuildPresent;
  info.w7.ext20.filesPresent = ext20GenPresent;
  info.w7.ext20.seedIds = ext20SeedIds;
  info.w7.ext20.reserved = ext20ReservedIds;
  info.w7.ext20.nodeIds = ext20NodeIds;
  info.w7.ext20.nodeSpecs = ext20NodeSpecs;
  info.w7.ext20.eventIds = ext20EventIds;
  info.w7.ext20.entryPeriods = ext20Periods.map((p) => String((p && (p.id ?? p.periodId ?? p.entryPeriod)) ?? ''));
  info.w7.ext20.skipped = ext20Bi && Array.isArray(ext20Bi.skipped) ? ext20Bi.skipped.map((x) => ({ file: x && x.file, seatId: x && x.seatId, reason: String((x && x.reason) || '').slice(0, 160) })) : [];
  check('W7 构建：20c 独立清单（EXT20）present 与生成模块一致、种子预期 ≥6（W7 6；W8 起 20）/ 规划 20、不混入主盘 100/120',
    Boolean(ext20Bi) && ext20SeedExpected >= 6 && ext20Planned === 20 && ext20BuildPresent.length === ext20GenPresent.length
    && ext20GenPresent.every((id) => id.startsWith('seat.20c.') && ext20SeedIds.includes(id)) && ext20BuildPresent.every((id) => ext20GenPresent.includes(id))
    && !packSeatIds.some((id) => String(id).startsWith('seat.20c.')),
    `buildPresent=${ext20BuildPresent.length}/${ext20SeedExpected} genPresent=${ext20GenPresent.length} planned=${ext20Planned} skipped=${info.w7.ext20.skipped.length} 20cInMain=${packSeatIds.filter((id) => String(id).startsWith('seat.20c.')).length}`);

  // 20a) 入口：20 世纪扩展独立分区（EXT20 · 1914–2000；主盘 1900 终年不动；1914/1945 为包内节点）
  await page.goto(baseUrl, { waitUntil: 'load' });
  await page.waitForSelector('#ext20-section', { timeout: 25000 });
  const extSecTextOf = async () => page.locator('#ext20-section').evaluate((el) => (el.textContent || '').replace(/\s+/g, ' '));
  const extSecText = await extSecTextOf();
  const extEntryInfo = { title: false, fact: false, periodsListed: 0, cards: 0, buttons: 0, empty: 0, others: 0, activePeriods: [], mainDoors: 0, top120: false };
  info.w7.entry = extEntryInfo;
  info.w7.entry.title = /20 世纪（1914–2000）· 完整设计扩展包/.test(extSecText) && extSecText.includes('主盘 1900 终年不动') && extSecText.includes('1914/1945 为包内节点');
  check('W7 入口：20 世纪扩展独立分区（标题“20 世纪（1914–2000）· 完整设计扩展包”；标签含主盘 1900 终年不动、1914/1945 为包内节点；声明 EXT20 是扩展年代档、不是 B0–B5 之后的等级或“下一关”）',
    info.w7.entry.title && extSecText.includes('EXT20 是扩展年代档（1914–2000），不是 B0–B5 之后的等级或“下一关”') && extSecText.includes('独立清单'),
    extSecText.slice(0, 300));
  check(`W7 入口：20c 种子席事实句（已落盘并纳入构建 ${ext20BuildPresent.length}/${ext20SeedExpected}；规划 ${ext20Planned} 席；未写不列假卡；W8 起文案动态）`,
    extSecText.includes(`20c 种子席：已落盘并纳入构建 ${ext20BuildPresent.length}/${ext20SeedExpected}`) && extSecText.includes(`规划 ${ext20Planned} 席`) && extSecText.includes('未写的不列假卡、不提供假入口')
    && extSecText.includes(ext20BuildPresent.length >= ext20SeedExpected ? '种子席全部落盘' : `其余 ${ext20Planned - ext20BuildPresent.length} 席待续写`) && extSecText.includes('不称 20 世纪/20c 完整'),
    extSecText.slice(0, 260));
  info.w7.entry.fact = true;
  const periodIdsInDom = ext20Periods.map((p) => String(p && p.id)).filter((id) => id && extSecText.includes(id));
  const seedPeriodIds = ['X1914', 'X1933', 'X1957', 'X1945', 'X1949', 'X1947'];
  info.w7.entry.periodsListed = periodIdsInDom.length;
  check(`W7 入口：EXT20_ENTRY_PERIODS ${ext20Periods.length} 个入口节点全部列出（含 6 个种子周期 X1914/X1933/X1957/X1945/X1949/X1947；其余折叠为 W8 预留、不列可玩卡）`,
    ext20Periods.length === 19 && periodIdsInDom.length === ext20Periods.length && seedPeriodIds.every((id) => ext20Periods.some((p) => String(p && p.id) === id))
    && ext20Periods.every((p) => p && String(p.label || '').length > 0 && extSecText.includes(String(p.id)) && extSecText.includes(String(p.label))),
    `periods=${ext20Periods.length} inDom=${periodIdsInDom.length} seedPeriods=${seedPeriodIds.filter((id) => ext20Periods.some((p) => String(p && p.id) === id)).join(',')}`);
  const extCardIds = await page.locator('.ext20-seat-card[data-seat]').evaluateAll((els) => els.map((e) => e.getAttribute('data-seat')));
  const extEnterIds = await page.locator('.ext20-enter-btn[data-seat]').evaluateAll((els) => els.map((e) => e.getAttribute('data-seat')));
  const extEmptyCount = await page.locator('#ext20-section .ext20-empty').count();
  const extOtherCount = await page.locator('#ext20-section .ext20-other-list li').count();
  const extActivePeriods = await page.locator('#ext20-section .ext20-period[data-period]').evaluateAll((els) => els.map((e) => e.getAttribute('data-period')));
  info.w7.entry.cards = extCardIds.length; info.w7.entry.buttons = extEnterIds.length; info.w7.entry.empty = extEmptyCount; info.w7.entry.others = extOtherCount; info.w7.entry.activePeriods = extActivePeriods;
  info.w7.entry.mainDoors = await page.locator('.doors .door[data-period^="E"]').count();
  info.w7.entry.top120 = /全部 120 席/.test((await page.locator('.top-link').allInnerTexts()).join(' | '));
  check('W7 入口：20c 种子席卡只来自真实已落盘 extension bundle（卡数/进入按钮数 === 已落盘数；不列预留 14 席假卡）',
    extCardIds.length === ext20BuildPresent.length && extEnterIds.length === ext20BuildPresent.length && ext20BuildPresent.every((id) => extCardIds.includes(id) && extEnterIds.includes(id))
    && extCardIds.every((id) => ext20SeedIds.includes(id) && ext20BuildPresent.includes(id) && id.startsWith('seat.20c.'))
    && extEnterIds.every((id) => extCardIds.includes(id)) && ext20ReservedIds.every((id) => !extCardIds.includes(id) && !extEnterIds.includes(id)),
    `cards=${extCardIds.length} btns=${extEnterIds.length} present=${ext20BuildPresent.length} reserved=${ext20ReservedIds.length}`);
  const extCardTexts = await page.locator('.ext20-seat-card[data-seat]').evaluateAll((els) => els.map((e) => ({ seat: e.getAttribute('data-seat'), text: (e.textContent || '').replace(/\s+/g, ' ') })));
  const extMetaNameMiss = ext20BuildPresent.filter((id) => { const m = ext20MetaOf(id); const c = extCardTexts.find((x) => x.seat === id); return m && m.name && (!c || !c.text.includes(String(m.name))); });
  check('W7 入口：20c 种子席卡显示 manifest 真实名称/入局年/EXT20 标记/地区与真实对象计数（只用 bundle，不造对象数）',
    extMetaNameMiss.length === 0 && extCardTexts.every((c) => /EXT20/.test(c.text) && /真实对象计数（extension bundle）|入局年待内容/.test(c.text) || extCardTexts.length === 0) && ext20BuildPresent.every((id) => { const m = ext20MetaOf(id); return !m || m.entryYear === null || extCardTexts.find((x) => x.seat === id).text.includes(String(m.entryYear)); }),
    `nameMiss=${extMetaNameMiss.join(',') || '无'} cards=${extCardTexts.length}`);
  if (ext20BuildPresent.length === 0) {
    // 20c 种子尚未落盘（或未通过构建校验）：只给事实句；无卡/无按钮/无假对象
    const emptyTexts = await page.locator('#ext20-section .ext20-empty').allInnerTexts();
    const emptyTxt = (emptyTexts.join(' ')).replace(/\s+/g, ' ');
    info.w7.ext20.gap = { emptyBlocks: extEmptyCount, emptyText: emptyTxt.slice(0, 220), reserved: ext20ReservedIds.length };
    check(`W7 入口（20c 种子 ${ext20BuildPresent.length}/${ext20SeedExpected} 未落盘/未通过校验）：只给事实句、不列假卡、无“进入”按钮、无假对象计数；预留 14 席不列可玩卡`,
      extEmptyCount >= 1 && /尚未落盘/.test(emptyTxt) && /未通过构建校验/.test(emptyTxt) && extCardIds.length === 0 && extEnterIds.length === 0
      && (await page.locator('#ext20-section button').count()) === 0 && ext20ReservedIds.every((id) => !extSecText.includes(id)),
      `empty=${extEmptyCount} cards=${extCardIds.length} btns=${extEnterIds.length} ${emptyTxt.slice(0, 140)}`);
    if (ext20BuildPresent.length === 0) console.log(`[ui-smoke] 提示：20c 种子席 0/${ext20SeedExpected} 尚未落盘（writers 第二波）或未通过构建校验；入口只给事实句、不列假卡；真实 createGameAsync 入口在落盘并重建后自动出现。`);
  }
  // 20c 分区在主盘年段页同样可见（不是第 11 扇年代门；主盘 10 门与 120 名录不回归）
  await page.goto(baseUrl + '#/e/E8', { waitUntil: 'load' });
  await page.waitForSelector('#ext20-section', { timeout: 25000 });
  const extSecOnE8 = await extSecTextOf();
  const eDoors = await page.locator('.doors .door[data-period^="E"]').count();
  const xDoors = await page.locator('.doors .door[data-period^="X"]').count();
  const topOnE8 = (await page.locator('.top-link').allInnerTexts()).join(' | ');
  check('W7 入口：主盘 10 扇年代门（E0–E9）与“全部 120 席”不回归；20c 独立分区在主盘年段页仍可见（不是第 11 扇年代门/不占 X 门）',
    eDoors === 10 && xDoors === 0 && /全部 120 席/.test(topOnE8) && extSecOnE8.includes('20 世纪（1914–2000）· 完整设计扩展包') && extSecOnE8.includes(`已落盘并纳入构建 ${ext20BuildPresent.length}/${ext20SeedExpected}`) && extSecOnE8.includes('主盘 1900 终年不动'),
    `Edoors=${eDoors} Xdoors=${xDoors} top120=${/全部 120 席/.test(topOnE8)}`);
  info.w7.entry.sectionOnPeriodPage = true;
  await page.goto(baseUrl, { waitUntil: 'load' });
  await page.waitForSelector('#ext20-section', { timeout: 25000 });
  await auditText(page, 'entry-w7-ext20');
  await page.screenshot({ path: path.join(outDir, '18-w7-entry-ext20.png'), fullPage: true });

  // 20b) 20c 种子席真实创建/进入（仅已落盘 bundle）
  const readExt20Session = async () => page.evaluate(() => {
    try {
      const o = JSON.parse(localStorage.getItem('zhiguo.v8.w0.session.v1') || 'null');
      if (!o || !o.save) return { ok: false };
      let parsed = null;
      try { parsed = JSON.parse(o.save); } catch { parsed = null; }
      const st = parsed && parsed.state ? parsed.state : parsed;
      if (!st || typeof st !== 'object') return { ok: false };
      const time = st.time && typeof st.time === 'object' ? st.time : {};
      return {
        ok: true, sessionSeatId: o.seatId ?? null, sessionExtension: o.extension ?? null, contentMode: o.contentMode ?? null, saveLen: String(o.save).length,
        year: st.currentYear ?? time.year ?? null, bandId: time.bandId ?? null,
        entryYear: st.entryYear ?? null,
        variantYear: st.meta && st.meta.content && st.meta.content.variantYear !== undefined ? st.meta.content.variantYear : null,
        variantFlag: !!(st.meta && st.meta.content && st.meta.content.variant === true),
        contentEntryYear: st.meta && st.meta.content && st.meta.content.entryYear !== undefined ? st.meta.content.entryYear : null,
        extension: st.extension ?? null, centuryExtension: st.centuryExtension ?? null, entryPeriod: st.entryPeriod ?? null,
        terminalYear: st.terminalYear ?? null, worldTerminalYear: st.world && st.world.terminalYear !== undefined ? st.world.terminalYear : null,
        seatId: st.seat && st.seat.id !== undefined ? String(st.seat.id) : (st.seatId ?? null), seatName: st.seat && st.seat.name ? String(st.seat.name) : null,
        hasContent: Boolean(st.meta && st.meta.content), contentCounts: st.meta && st.meta.content && st.meta.content.counts ? st.meta.content.counts : null,
        tickLogLen: Array.isArray(st.tickLog) ? st.tickLog.length : -1, rulesEnabled: st.rules ? st.rules.enabled === true : null,
        status: st.status ?? null, endedReason: st.ended && st.ended.reason ? String(st.ended.reason) : null,
        endingDeclared: !!(st.ending && st.ending.declared === true), endingKind: st.ending && st.ending.kind ? String(st.ending.kind) : null,
        endingAuto: st.ending ? st.ending.auto === true : null, endingYear: st.ending && st.ending.year !== undefined ? st.ending.year : null,
        endingReason: st.ending && st.ending.reason ? String(st.ending.reason) : null, failureKind: st.ending && st.ending.failureKind ? String(st.ending.failureKind) : null,
        failureConditionId: st.ending && st.ending.failureConditionId ? String(st.ending.failureConditionId) : null, endingTitle: st.ending && st.ending.title ? String(st.ending.title) : null,
      };
    } catch (e) { return { ok: false, error: String(e && e.message ? e.message : e) }; }
  });
  const extEntered = info.w7.ext20.entered;
  // W7 块只逐席走查 W7 的 6 席种子（W8 起 20c 共 20 席；W8 块逐席走查全部 20 席，W7 断言仍只覆盖 W7 6 席以保持口径稳定）
  const W7_EXT20_SEED_IDS = ['seat.20c.europe-mediterranean.german-empire-1914', 'seat.20c.north-america.usa-1933', 'seat.20c.sub-saharan-africa.ghana-1957', 'seat.20c.east-asia-core.japan-1945', 'seat.20c.east-asia-core.prc-1949', 'seat.20c.south-asia.india-1947'];
  const w7Ext20Loop = ext20BuildPresent.filter((id) => W7_EXT20_SEED_IDS.includes(id));
  for (const seatId of w7Ext20Loop) {
    const slug = ext20SlugOf(seatId);
    const meta = ext20MetaOf(seatId) || {};
    const spec = (ext20Bi && Array.isArray(ext20Bi.present) ? ext20Bi.present : []).find((p) => String(p && (p.seatId || p)) === seatId) || {};
    const expYear = Number(spec.entryYear ?? meta.entryYear);
    const expPeriod = String(spec.entryPeriod || meta.entryPeriod || ('X' + (Number.isFinite(expYear) ? expYear : '')));
    const seatNodeSpecs = ext20NodeSpecs.filter((s) => String(s.seatId || '') === seatId);
    const rec = { seatId, slug, entryYear: expYear, entryPeriod: expPeriod, advCount: 0, policy: null, events: 'none', nodes: 'none', steps: 0, nodeIds: seatNodeSpecs.map((s) => s.id), stepsText: [] };
    extEntered.push(rec);
    await page.goto(baseUrl, { waitUntil: 'load' });
    await page.waitForSelector('#ext20-section', { timeout: 25000 });
    const btn = page.locator(`.ext20-enter-btn[data-seat="${seatId}"]`);
    const btnN = await btn.count();
    check(`W7 20c（${slug}）：入口卡有真实“进入此席（20 世纪扩展）”按钮（真实 bundle 已落盘）`, btnN === 1 && /进入此席/.test(await btn.first().innerText()), `count=${btnN}`);
    if (btnN !== 1) continue;
    await btn.first().click();
    await page.waitForSelector('.shell-head', { timeout: 30000 });
    await page.waitForSelector('#w3-policies', { timeout: 25000 });
    await page.waitForSelector('#w4-legacy', { timeout: 20000 });
    const s0 = await readExt20Session();
    const hashNow = await page.evaluate(() => location.hash);
    const topTxt = (await page.locator('.top-ext20-tag').count()) ? (await page.locator('.top-ext20-tag').first().innerText()).replace(/\s+/g, ' ') : '';
    const headTxt = (await page.locator('.shell-head').innerText()).replace(/\s+/g, ' ');
    const bannerTxt = (await page.locator('.ext20-banner').count()) ? (await page.locator('.ext20-banner').first().innerText()).replace(/\s+/g, ' ') : '';
    const clock0 = (await page.locator('.shell-clock').innerText()).replace(/\s+/g, ' ');
    const engineBanners = await page.locator('.engine-banner').count();
    const engineErrTxt = engineBanners ? (await page.locator('.engine-banner').first().innerText()).replace(/\s+/g, ' ').slice(0, 200) : '';
    rec.engineBanner = engineErrTxt;
    check(`W7 20c（${slug}）：点入口真实创建并进入同一壳（createGameAsync · centuryExtension:true；hash 为该 20c 席 overview；无“内核未接入”横幅）`,
      hashNow === '#/seat/' + seatId + '/overview' && engineBanners === 0 && headTxt.includes('20 世纪扩展') && headTxt.includes('EXT20') && (await page.locator('.shell-title').innerText()).trim().length > 0,
      `hash=${hashNow} engineBanner=${engineBanners} ${engineErrTxt} title=${(await page.locator('.shell-title').innerText()).trim().slice(0, 24)}`);
    check(`W7 20c（${slug}）：顶栏/壳头/徽标显示“20 世纪扩展 · EXT20 · 1914–2000”；壳内横幅声明独立清单/终年 2000/主盘 1900 不动/不是 B6 或等级或刻度`,
      topTxt === '20 世纪扩展 · EXT20 · 1914–2000' && headTxt.includes('20 世纪扩展 · EXT20 · 1914–2000') && (await page.locator('.shell-head .ext20-badge').count()) === 1
      && bannerTxt.includes('20 世纪扩展 · EXT20 · 1914–2000') && bannerTxt.includes('终年 2000') && bannerTxt.includes('主盘 1900 终年不动') && bannerTxt.includes('不是 B6') && bannerTxt.includes('不是等级或刻度'),
      `top=${topTxt} banner=${bannerTxt.slice(0, 130)}`);
    check(`W7 20c（${slug}）：壳时钟为 EXT20 扩展年代档（“EXT20 · 20 世纪（完整设计扩展包）”；1914–2000 包内节点/主盘 1900 不动；公元纪年）`,
      clock0.includes('EXT20 · 20 世纪（完整设计扩展包）') && clock0.includes('年代档（扩展）') && clock0.includes('1914–2000（包内节点；主盘终年 1900 不动）')
      && clock0.includes('公元') && s0.ok && s0.year !== null && clock0.includes(String(s0.year)) && !/年代档待接入/.test(clock0),
      clock0.slice(0, 240));
    check(`W7 20c（${slug}）：state 真实为 20c 局（extension=20c · centuryExtension=true · entryPeriod=${expPeriod} · bandId=EXT20 · terminalYear=2000 · 真实内容 state.meta.content；会话持久化 extension=20c）`,
      s0.ok === true && s0.extension === '20c' && s0.centuryExtension === true && s0.entryPeriod === expPeriod && s0.bandId === 'EXT20' && s0.terminalYear === 2000 && s0.worldTerminalYear === 2000
      && s0.hasContent === true && s0.seatId === seatId && s0.sessionExtension === '20c' && s0.contentMode === 'ext20-pack' && String(s0.saveLen) !== '0',
      JSON.stringify({ ok: s0.ok, extension: s0.extension, centuryExtension: s0.centuryExtension, entryPeriod: s0.entryPeriod, bandId: s0.bandId, terminalYear: s0.terminalYear, worldTerminalYear: s0.worldTerminalYear, hasContent: s0.hasContent, seatId: s0.seatId, sessionExtension: s0.sessionExtension, contentMode: s0.contentMode }).slice(0, 320));
    rec.state0 = { year: s0.year, bandId: s0.bandId, extension: s0.extension, centuryExtension: s0.centuryExtension, entryPeriod: s0.entryPeriod, terminalYear: s0.terminalYear, worldTerminalYear: s0.worldTerminalYear, hasContent: s0.hasContent, contentCounts: s0.contentCounts, tickLogLen: s0.tickLogLen, saveLen: s0.saveLen };
    rec.labels = { top: topTxt, banner: bannerTxt.slice(0, 160), clock: clock0.slice(0, 200) };
    // 复用 W3/W4/W5/W6 既有真实面板
    await page.waitForSelector('#w5-events', { timeout: 15000 });
    await page.waitForSelector('#w6-failures', { timeout: 15000 });
    const dimN = await page.locator('#w4-legacy .history-dim').count();
    const goalN = await page.locator('#w4-goals .goal-item').count();
    const failTxt = (await page.locator('#w6-failures').innerText()).replace(/\s+/g, ' ');
    const evTxt0 = (await page.locator('#w5-events').innerText()).replace(/\s+/g, ' ');
    check(`W7 20c（${slug}）：复用现有真实面板（W3 政策 / W4 目标与六维史评 / W5 在行条款 / W6 事件节点与失败条件只读）`,
      dimN === 6 && goalN >= 1 && (await page.locator('#w5-inforce').count()) === 1 && /事件窗口/.test(evTxt0) && /重要节点/.test(evTxt0)
      && /失败 \/ 崩解条件（内容驱动 · 只读）/.test(failTxt) && (/没有 failureConditions 定义/.test(failTxt) || (await page.locator('#w6-failures .failure-item').count()) > 0) && (await page.locator('#w6-failures button, #w6-failures a').count()) === 0,
      `historyDims=${dimN} goals=${goalN} inforce=${await page.locator('#w5-inforce').count()} fail=${failTxt.slice(0, 70)} ${evTxt0.slice(0, 120)}`);
    rec.panels = { historyDims: dimN, goals: goalN, failuresItems: await page.locator('#w6-failures .failure-item').count() };
    await auditText(page, `w7-ext20-${slug}-entered`);
    await page.screenshot({ path: path.join(outDir, `18b-w7-ext20-${slug}-overview.png`), fullPage: true });

    // W3 政策：真实采纳（可行项 → 采纳 → 结果显示“已采纳…在行条款 clause.…”→ W5 在行列表出现）
    const polN = await page.locator('#w3-policies .policy-item').count();
    const polBtnN = await page.locator('#w3-policies .policy-adopt-btn').count();
    rec.policy = { options: polN, buttons: polBtnN, picked: null, result: '', inforceAfter: 0 };
    if (polN > 0 && polBtnN > 0) {
      const execPick = page.locator('#w3-policies .policy-item[data-execution="1"]').first();
      const pickEl = (await execPick.count()) ? execPick : page.locator('#w3-policies .policy-item').first();
      rec.policy.picked = await pickEl.getAttribute('data-template');
      await pickEl.locator('.policy-adopt-btn').first().click();
      await page.waitForSelector('#w3-policies .policy-result.is-ok', { timeout: 12000 });
      rec.policy.result = (await page.locator('#w3-policies .policy-result').first().innerText()).replace(/\s+/g, ' ').slice(0, 240);
      rec.policy.inforceAfter = await page.locator('#w5-inforce .clause-item[data-status="in_force"]').count();
      check(`W7 20c（${slug}）：政策面板真实采纳（W3 takePolicyProposal → 结果“已采纳…在行条款 clause.…”；在行条款进入 W5 列表）`,
        /已采纳|已经在行/.test(rec.policy.result) && /clause\./.test(rec.policy.result) && rec.policy.inforceAfter >= 1,
        `tpl=${rec.policy.picked} inforce=${rec.policy.inforceAfter} ${rec.policy.result.slice(0, 180)}`);
    } else {
      const polTxt = (await page.locator('#w3-policies').innerText()).replace(/\s+/g, ' ');
      check(`W7 20c（${slug}）：政策面板无可行项 → 事实句、无采纳按钮、不造假`, polBtnN === 0 && /没有可议政策|暂无可议/.test(polTxt), polTxt.slice(0, 180));
    }

    // 真实推进一年（advanceYear）：时钟前移 + tickLog 新增 + 壳时钟同步
    const y0 = s0.year; const tick0 = s0.tickLogLen;
    await page.locator('#w1-rules .advance-actions .btn', { hasText: '推进一年' }).first().click();
    await page.waitForSelector('#w1-rules .advance-result:not([hidden])', { timeout: 15000 });
    await page.waitForTimeout(180);
    const advTxt1 = (await page.locator('#w1-rules .advance-result').first().innerText()).replace(/\s+/g, ' ');
    const s1 = await readExt20Session();
    const clock1 = (await page.locator('.shell-clock').innerText()).replace(/\s+/g, ' ');
    rec.advCount = 1;
    check(`W7 20c（${slug}）：真实推进一年（advanceYear：时钟 ${y0}→${s1.year}；tickLog 新增；壳时钟同步；仍为 EXT20 局）`,
      s1.ok && Number(s1.year) === Number(y0) + 1 && Number(s1.tickLogLen) > Number(tick0) && /推进一年/.test(advTxt1) && /新增 tickLog [1-9]\d* 条/.test(advTxt1)
      && clock1.includes(String(s1.year)) && s1.extension === '20c' && s1.bandId === 'EXT20',
      `year ${y0}→${s1.year} tickLog ${tick0}→${s1.tickLogLen} adv=${advTxt1.slice(0, 130)}`);
    rec.advanceResult = advTxt1.slice(0, 160);
    const advOnce = async () => {
      await page.locator('#w1-rules .advance-actions .btn', { hasText: '推进一年' }).first().click();
      await page.waitForSelector('#w1-rules .advance-result:not([hidden])', { timeout: 15000 });
      await page.waitForTimeout(160);
      rec.advCount += 1;
    };
    const hasOpenWin = async () => (await page.locator('#w5-events .event-item[data-status="pending"]:not(.node-item)').count()) > 0;
    const hasOpenNode = async () => (await page.locator('#w5-events .node-item[data-status="pending"], #w5-events .node-item[data-status="active"]').count()) > 0;
    const maxAdv = seatNodeSpecs.length ? 6 : 3;
    while (rec.advCount < maxAdv && !(await hasOpenWin()) && !(await hasOpenNode())) await advOnce();

    // 事件窗口：若有待决 → 真实处置；否则事实句、无假按钮
    if (await hasOpenWin()) {
      const winEl = page.locator('#w5-events .event-item[data-status="pending"]:not(.node-item)').first();
      const winId = await winEl.getAttribute('data-window');
      const optId = await winEl.locator('.event-resolve-btn').first().getAttribute('data-option');
      await winEl.locator('.event-resolve-btn').first().click();
      await page.waitForSelector('#w5-events .events-result.is-ok', { timeout: 12000 });
      const r = (await page.locator('#w5-events .events-result').first().innerText()).replace(/\s+/g, ' ');
      rec.events = 'resolved';
      check(`W7 20c（${slug}）：真实事件窗口处置（resolveEventWindow → resolved + 选项 + H 后果/effects + tickLog event_resolved）`,
        /已处置事件/.test(r) && /status=resolved/.test(r) && (!optId || r.includes(optId)) && /H 后果：h\.\d+/.test(r) && /tickLog 新增：event_resolved/.test(r),
        `win=${winId} opt=${optId} ${r.slice(0, 300)}`);
      rec.eventsText = r.slice(0, 240);
    } else {
      const evTxt = (await page.locator('#w5-events').innerText()).replace(/\s+/g, ' ');
      check(`W7 20c（${slug}）：无待决事件窗口（推进 ${rec.advCount} 年：本席未触发或未达触发条件；真实事件来自 bundle 的 eventDefs）→ 事实句、无假处置/忽略按钮`,
        /暂无事件窗口|当前没有待决事件窗口/.test(evTxt) && (await page.locator('#w5-events .event-resolve-btn, #w5-events .event-ignore-btn').count()) === 0,
        evTxt.slice(0, 220));
      rec.events = 'none';
    }

    // 重要节点：若触发 → 逐步推进（advanceNodeStep）到 resolved/expired；否则事实句、无假步进按钮
    while (rec.advCount < maxAdv && !(await hasOpenNode())) await advOnce();
    if (await hasOpenNode()) {
      const nodeEl0 = page.locator('#w5-events .node-item[data-status="pending"], #w5-events .node-item[data-status="active"]').first();
      const nodeId0 = await nodeEl0.getAttribute('data-node');
      rec.triggeredNode = nodeId0;
      let firstResultOk = false; let firstResultTxt = '';
      for (let i = 0; i < 10; i += 1) {
        const open = page.locator('#w5-events .node-item[data-status="pending"], #w5-events .node-item[data-status="active"]').first();
        if (!(await open.count())) break;
        const nb = open.locator('.node-step-btn').first();
        if (!(await nb.count())) break;
        const oid = await nb.getAttribute('data-option');
        await nb.click();
        await page.waitForSelector('#w5-events .events-result.is-ok', { timeout: 12000 });
        await page.waitForTimeout(100);
        const rt = (await page.locator('#w5-events .events-result').first().innerText()).replace(/\s+/g, ' ');
        if (!firstResultOk) {
          firstResultTxt = rt.slice(0, 300);
          firstResultOk = /节点/.test(rt) && (rec.advCount >= 1) && !!oid && /第 \d+ 步|共 \d+ 步/.test(rt) && /tickLog 新增：node_step/.test(rt) && /H 后果：|effects：|aftermath/.test(rt);
          rec.stepsText.push(firstResultTxt);
        }
        rec.steps += 1;
      }
      const doneOpen = await page.locator('#w5-events .node-item[data-status="pending"], #w5-events .node-item[data-status="active"]').count();
      const nodesDoneTxt = (await page.locator('#w5-events .nodes-done').count()) ? await page.locator('#w5-events .nodes-done').evaluate((el) => (el.textContent || '').replace(/\s+/g, ' ')) : '';
      rec.nodes = 'stepped';
      rec.nodesDone = nodesDoneTxt.slice(0, 220);
      check(`W7 20c（${slug}）：真实重要节点逐步推进（advanceNodeStep；${nodeId0}）：第 n 步/选项/tickLog node_step；走完进入已结束事实（status=resolved 或 expired）`,
        rec.steps >= 1 && firstResultOk && doneOpen === 0 && /status=(resolved|expired)/.test(nodesDoneTxt) && /已走 \d+ \/ 共 \d+ 步/.test(nodesDoneTxt),
        `steps=${rec.steps} firstOk=${firstResultOk} open=${doneOpen} ${firstResultTxt.slice(0, 200)} done=${nodesDoneTxt.slice(0, 180)}`);
    } else {
      const evTxtN = (await page.locator('#w5-events').innerText()).replace(/\s+/g, ' ');
      rec.nodes = 'none';
      check(`W7 20c（${slug}）：无待触发/进行中重要节点（本席 manifest 节点 ${seatNodeSpecs.length} 个；推进 ${rec.advCount} 年未触发）→ 事实句、无假步进按钮`,
        /暂无重要节点|当前没有待触发/.test(evTxtN) && (await page.locator('#w5-events .node-step-btn').count()) === 0,
        `adv=${rec.advCount} nodes=${seatNodeSpecs.length} ${evTxtN.slice(0, 200)}`);
    }

    // 首个 20c 席：刷新后从本机会话恢复（extension/centuryExtension/EXT20/终年 2000/年份/tickLog 一致）
    if (seatId === w7Ext20Loop[0]) {
      const sBeforeReload = await readExt20Session();
      await page.reload({ waitUntil: 'load' });
      await page.waitForSelector('#w3-policies', { timeout: 25000 });
      await page.waitForSelector('.shell-head', { timeout: 15000 });
      const sAfterReload = await readExt20Session();
      const topAfter = (await page.locator('.top-ext20-tag').count()) === 1;
      const clockAfter = (await page.locator('.shell-clock').innerText()).replace(/\s+/g, ' ');
      rec.persistedAfterReload = topAfter && sAfterReload.ok && sAfterReload.extension === '20c' && sAfterReload.centuryExtension === true && sAfterReload.entryPeriod === expPeriod
        && sAfterReload.year === sBeforeReload.year && sAfterReload.tickLogLen === sBeforeReload.tickLogLen && sAfterReload.bandId === 'EXT20' && clockAfter.includes(String(sAfterReload.year));
      check(`W7 20c（${slug}）：刷新后 20c 局从本机会话恢复（extension=20c / centuryExtension=true / EXT20 / entryPeriod=${expPeriod} / 年份与 tickLog 一致，仍在同壳）`,
        rec.persistedAfterReload === true, `year=${sAfterReload.year} tick=${sAfterReload.tickLogLen} ${sAfterReload.extension}/${sAfterReload.centuryExtension}/${sAfterReload.bandId}`);
    }
    await auditText(page, `w7-ext20-${slug}-after`);
    await page.screenshot({ path: path.join(outDir, `18c-w7-ext20-${slug}-after.png`), fullPage: true });
  }

  // 20c) 主盘 1900 不回归：late-qing 主盘席仍走原路径（无 EXT20 标签/横幅/分区；终年 1900、非 centuryExtension、E 期）
  if (packSeatIds.includes('seat.east-asia-core.late-qing') && (await enterPackSeat('seat.east-asia-core.late-qing'))) {
    await page.waitForSelector('#w1-rules', { timeout: 20000 });
    await page.waitForSelector('#w4-legacy', { timeout: 15000 });
    const m0 = await readExt20Session();
    const clockM = (await page.locator('.shell-clock').innerText()).replace(/\s+/g, ' ');
    const tagM = await page.locator('.top-ext20-tag').count();
    const bannerM = await page.locator('.ext20-banner').count();
    const secM = await page.locator('#ext20-section').count();
    const badgeM = await page.locator('.shell-head .ext20-badge').count();
    const mainPolN = await page.locator('#w3-policies .policy-item').count();
    info.w7.main1900 = {
      seatId: 'seat.east-asia-core.late-qing', tag: tagM, banner: bannerM, section: secM, badge: badgeM, clock: clockM.slice(0, 180), policyOptions: mainPolN,
      state: { extension: m0.extension, centuryExtension: m0.centuryExtension, entryPeriod: m0.entryPeriod, terminalYear: m0.terminalYear, worldTerminalYear: m0.worldTerminalYear, bandId: m0.bandId, year: m0.year, hasContent: m0.hasContent },
    };
    check('W7 主盘不回归（壳/顶栏）：late-qing 主盘席无 EXT20 顶栏标签/徽标/壳内横幅/20c 入口分区；主盘年代档不是扩展档',
      tagM === 0 && bannerM === 0 && secM === 0 && badgeM === 0 && !/EXT20/.test(clockM) && !/年代档（扩展）/.test(clockM) && /年代档/.test(clockM),
      `tag=${tagM} banner=${bannerM} section=${secM} badge=${badgeM} clock=${clockM.slice(0, 130)}`);
    check('W7 主盘不回归（时钟/状态）：主盘席仍非 20c 局（extension 非 20c、centuryExtension 不为 true、E 期），终年仍为 1900（世界终年 1900）',
      m0.ok === true && m0.extension !== '20c' && m0.centuryExtension !== true && /^E\d+$/.test(String(m0.entryPeriod || '')) && m0.worldTerminalYear === 1900 && m0.terminalYear === 1900 && m0.bandId !== 'EXT20' && m0.hasContent === true,
      JSON.stringify(info.w7.main1900.state));
    check('W7 主盘不回归（W2–W6 原数据/原面板）：late-qing 的 state.meta.content 与可议政策仍在（20c 接入不覆盖主盘内容/路径）',
      m0.hasContent === true && mainPolN >= 1 && (await page.locator('#w4-legacy .history-dim').count()) === 6,
      `hasContent=${m0.hasContent} policyOptions=${mainPolN} historyDims=${await page.locator('#w4-legacy .history-dim').count()}`);
    await auditText(page, 'w7-main-1900');
  } else {
    check('W7 主盘不回归：构建缺 late-qing 主盘席包，无法验证主盘 1900 路径（如实记录）', false, 'missing seat.east-asia-core.late-qing');
  }

  // ---------- 21) W8：canonical 120/120 + 20c 20/20（独立清单）· 20 席逐席走查 · 10 节点 · 20c 继任边 · 20c AI 世界 ----------
  // 说明：20c 为独立清单（不混入 canonical 120）；20c 真实内容 = 20 席（W7 6 + W8 14）+ 10 节点 + 真实事件若干；W8 增 20c 扩展 AI 席与 20c 继任/换席边 v1（引擎/data 就绪时真实走；未就绪只给事实句、不造假）。
  info.w8 = {
    w8Expected: [], w8Present: [], packsPresent: 0,
    ext20: { seedExpected: 0, planned: 0, present: [], seedIds: [], nodeIds: [], nodeSpecs: [], edges: [], reserved: [], skipped: [], entry: null, entered: [], nodesTriggered: [], nodesResolved: [], eventsResolved: [], ai: null, succ: null },
  };
  const W8_EXPECTED_SEATS = Array.isArray(W8_MANIFEST_SEAT_IDS) ? W8_MANIFEST_SEAT_IDS.map(String) : [];
  info.w8.w8Expected = W8_EXPECTED_SEATS;
  info.w8.w8Present = W8_EXPECTED_SEATS.filter((id) => packSeatIds.includes(id));
  info.w8.packsPresent = packSeatIds.length;
  const w8Missing = W8_EXPECTED_SEATS.filter((id) => !packSeatIds.includes(id)).map((x) => x.split('.').pop());
  check('W8 构建：canonical 120/120 纳入（W2–W8 主盘：W2 8 + W3 12 + W4 16 + W5 20 + W6 24 + W7 20 + W8 20；不含 20c）',
    packSeatIds.length === 120 && info.w8.w8Present.length === 20 && W8_EXPECTED_SEATS.length === 20 && !packSeatIds.some((id) => String(id).startsWith('seat.20c.')),
    `packs=${packSeatIds.length} w8=${info.w8.w8Present.length}/20 缺=${w8Missing.join(',') || '无'}`);
  const ext20EdgesW8 = Array.isArray(EXT20_GEN_EDGES) ? EXT20_GEN_EDGES.filter((e) => e && e.fromSeatId && e.toSeatId) : [];
  info.w8.ext20.seedExpected = ext20SeedExpected; info.w8.ext20.planned = ext20Planned;
  info.w8.ext20.present = ext20BuildPresent.slice(); info.w8.ext20.seedIds = ext20SeedIds.slice();
  info.w8.ext20.nodeIds = ext20NodeIds.slice(); info.w8.ext20.nodeSpecs = ext20NodeSpecs.map((s) => ({ id: s.id, year: s.year, seatId: s.seatId, title: s.title || null }));
  info.w8.ext20.edges = ext20EdgesW8.map((e) => ({ edgeId: e.edgeId || e.id, fromSeatId: e.fromSeatId, toSeatId: e.toSeatId, year: e.year }));
  info.w8.ext20.reserved = ext20ReservedIds.slice(); info.w8.ext20.skipped = info.w7.ext20.skipped;
  check('W8 构建：20c 独立清单 20/20 种子（EXT20，不混入主盘 120）、19 个 X 入口节点、10 个真实节点（nodeSpecs 10）、5 条 20c 继任边、0 预留、skipped=0',
    Boolean(ext20Bi) && ext20BuildPresent.length === 20 && ext20GenPresent.length === 20 && ext20SeedExpected === 20 && ext20Planned === 20
    && ext20BuildPresent.every((id) => ext20GenPresent.includes(id) && ext20SeedIds.includes(id) && id.startsWith('seat.20c.')) && ext20SeedIds.length === 20 && ext20ReservedIds.length === 0
    && ext20Periods.length === 19 && ext20NodeIds.length === 10 && ext20NodeSpecs.length === 10 && ext20NodeSpecs.every((s) => s.seatId && ext20BuildPresent.includes(String(s.seatId)))
    && ext20EdgesW8.length === 5 && ext20EdgesW8.every((e) => ext20SeedIds.includes(String(e.fromSeatId)) && ext20SeedIds.includes(String(e.toSeatId)))
    && info.w7.ext20.skipped.length === 0,
    `present=${ext20BuildPresent.length}/20 seedIds=${ext20SeedIds.length} periods=${ext20Periods.length} nodes=${ext20NodeIds.length}/${ext20NodeSpecs.length} edges=${ext20EdgesW8.length} reserved=${ext20ReservedIds.length} skipped=${info.w7.ext20.skipped.length}`);

  // 21a) 入口：20c 分区列出全部 20 席（19 个 X 期节点全部展开、无 empty、无折叠预留）
  await page.goto(baseUrl, { waitUntil: 'load' });
  await page.waitForSelector('#ext20-section', { timeout: 25000 });
  const w8SecText = await page.locator('#ext20-section').evaluate((el) => (el.textContent || '').replace(/\s+/g, ' '));
  const w8Cards = await page.locator('.ext20-seat-card[data-seat]').evaluateAll((els) => els.map((e) => e.getAttribute('data-seat')));
  const w8CardTexts = await page.locator('.ext20-seat-card[data-seat]').evaluateAll((els) => els.map((e) => ({ seat: e.getAttribute('data-seat'), text: (e.textContent || '').replace(/\s+/g, ' ') })));
  const w8Btns = await page.locator('.ext20-enter-btn[data-seat]').count();
  const w8Empty = await page.locator('#ext20-section .ext20-empty').count();
  const w8Other = await page.locator('#ext20-section .ext20-other-list li').count();
  const w8ActivePeriods = await page.locator('#ext20-section .ext20-period[data-period]').evaluateAll((els) => els.map((e) => e.getAttribute('data-period')));
  const w8NameMiss = ext20BuildPresent.filter((id) => { const m = ext20MetaOf(id); const c = w8CardTexts.find((x) => x.seat === id); return m && m.name && (!c || !c.text.includes(String(m.name))); });
  const w8PeriodMiss = ext20Periods.map((p) => String(p.id)).filter((id) => !w8SecText.includes(id) || !w8ActivePeriods.includes(id));
  const w8TextMiss = ext20BuildPresent.filter((id) => { const c = w8CardTexts.find((x) => x.seat === id); const m = ext20MetaOf(id) || {}; return !c || !/EXT20/.test(c.text) || (m.entryYear !== null && m.entryYear !== undefined && !c.text.includes(String(m.entryYear))) || !/真实对象计数（extension bundle）/.test(c.text); });
  info.w8.ext20.entry = { cards: w8Cards.length, buttons: w8Btns, empty: w8Empty, others: w8Other, activePeriods: w8ActivePeriods, nameMiss: w8NameMiss, periodMiss: w8PeriodMiss, textMiss: w8TextMiss, scope: w8SecText.slice(0, 260) };
  check('W8 入口：20c 独立分区列出全部 20 席（20 张真实席卡 + 20 个“进入此席”按钮；事实句“已落盘并纳入构建 20/20”“规划 20 席”“种子席全部落盘”；19 个 X 期节点全部展开且每期有卡；无 empty/无折叠预留/无“尚未落盘”假卡）',
    w8Cards.length === 20 && w8Btns === 20 && w8Empty === 0 && w8Other === 0 && w8ActivePeriods.length === 19 && w8PeriodMiss.length === 0
    && ext20BuildPresent.every((id) => w8Cards.includes(id)) && w8Cards.every((id) => ext20SeedIds.includes(id) && ext20BuildPresent.includes(id)) && w8NameMiss.length === 0 && w8TextMiss.length === 0
    && w8SecText.includes('已落盘并纳入构建 20/20') && w8SecText.includes('规划 20 席') && w8SecText.includes('种子席全部落盘') && !w8SecText.includes('尚未落盘') && !w8SecText.includes('其余 14 席') && !w8SecText.includes('W8 续写'),
    `cards=${w8Cards.length} btns=${w8Btns} empty=${w8Empty} otherLi=${w8Other} activePeriods=${w8ActivePeriods.length} nameMiss=${w8NameMiss.length} textMiss=${w8TextMiss.slice(0, 2).join(',')} periodMiss=${w8PeriodMiss.slice(0, 3).join(',')}`);
  check('W8 入口：分区显示 20c 继任/换席边 5 条（独立于 canonical 480 边；条件性史例）与“不称 20 世纪/20c 完整”事实；主盘顶栏仍“全部 120 席 · 索引”',
    w8SecText.includes('20c 继任/换席边（EXT20_SUCCESSOR_EDGES）：5 条') && w8SecText.includes('独立于 canonical 480 边') && w8SecText.includes('不称 20 世纪/20c 完整')
    && w8SecText.includes('20c 真实节点 10 个（W7 3 + W8 7）') && /全部 120 席/.test((await page.locator('.top-link').allInnerTexts()).join(' | ')),
    w8SecText.slice(-240));
  await auditText(page, 'entry-w8-ext20-20');
  await page.screenshot({ path: path.join(outDir, '19-w8-entry-ext20-20.png'), fullPage: true });

  // 21b) 20c 全 20 席逐席走查：进入 → 标签/时钟/state → 面板 → 政策采纳 → 推进一年 → 事件（若有）→ 节点（按节点年推进到触发；若有）→ 刷新恢复（首席）
  const w8Loop = ext20BuildPresent.slice();
  const w8Entered = info.w8.ext20.entered;
  for (const seatId of w8Loop) {
    const slug = ext20SlugOf(seatId);
    const meta = ext20MetaOf(seatId) || {};
    const spec = (ext20Bi && Array.isArray(ext20Bi.present) ? ext20Bi.present : []).find((p) => String(p && (p.seatId || p)) === seatId) || {};
    const expYear = Number(spec.entryYear ?? meta.entryYear);
    const expPeriod = String(spec.entryPeriod || meta.entryPeriod || ('X' + (Number.isFinite(expYear) ? expYear : '')));
    const seatNodeSpecs = ext20NodeSpecs.filter((s) => String(s.seatId || '') === seatId);
    const nodeYear = seatNodeSpecs.length ? Math.max(...seatNodeSpecs.map((s) => Number(s.year)).filter((n) => Number.isFinite(n))) : null;
    const rec = { seatId, slug, entryYear: expYear, entryPeriod: expPeriod, advCount: 0, maxAdv: 0, nodeYear: null, policy: null, events: 'none', nodes: 'none', steps: 0, nodeSpecs: seatNodeSpecs.map((s) => ({ id: s.id, year: s.year })), triggeredNode: null, nodeDefId: null, stepsText: [], state0: null, panels: null };
    w8Entered.push(rec);
    await page.goto(baseUrl, { waitUntil: 'load' });
    await page.waitForSelector('#ext20-section', { timeout: 25000 });
    const btn = page.locator(`.ext20-enter-btn[data-seat="${seatId}"]`);
    const btnN = await btn.count();
    check(`W8 20c（${slug}）：入口有真实“进入此席（20 世纪扩展）”按钮且可用`, btnN === 1 && (await btn.first().isEnabled()), `count=${btnN}`);
    if (btnN !== 1) continue;
    await btn.first().click();
    await page.waitForSelector('.shell-head', { timeout: 30000 });
    await page.waitForSelector('#w3-policies', { timeout: 25000 });
    await page.waitForSelector('#w4-legacy', { timeout: 25000 });
    const s0 = await readExt20Session();
    const hashNow = await page.evaluate(() => location.hash);
    const topTxt = (await page.locator('.top-ext20-tag').count()) ? (await page.locator('.top-ext20-tag').first().innerText()).replace(/\s+/g, ' ') : '';
    const headTxt = (await page.locator('.shell-head').innerText()).replace(/\s+/g, ' ');
    const bannerTxt = (await page.locator('.ext20-banner').count()) ? (await page.locator('.ext20-banner').first().innerText()).replace(/\s+/g, ' ') : '';
    const clock0 = (await page.locator('.shell-clock').innerText()).replace(/\s+/g, ' ');
    const engineBanners = await page.locator('.engine-banner').count();
    check(`W8 20c（${slug}）：点入口真实创建并进入同一壳（createGameAsync · centuryExtension:true；hash 为该 20c 席 overview；无“内核未接入”横幅）`,
      hashNow === '#/seat/' + seatId + '/overview' && engineBanners === 0 && headTxt.includes('20 世纪扩展') && (await page.locator('.shell-title').innerText()).trim().length > 0,
      `hash=${hashNow} engineBanner=${engineBanners}`);
    check(`W8 20c（${slug}）：顶栏/壳头/徽标/壳横幅显示“20 世纪扩展 · EXT20 · 1914–2000”（独立清单/终年 2000/主盘 1900 终年不动/不是 B6 或等级或刻度）`,
      topTxt === '20 世纪扩展 · EXT20 · 1914–2000' && headTxt.includes('20 世纪扩展 · EXT20 · 1914–2000') && (await page.locator('.shell-head .ext20-badge').count()) === 1
      && bannerTxt.includes('20 世纪扩展 · EXT20 · 1914–2000') && bannerTxt.includes('终年 2000') && bannerTxt.includes('主盘 1900 终年不动') && bannerTxt.includes('不是 B6') && bannerTxt.includes('不是等级或刻度'),
      `top=${topTxt} banner=${bannerTxt.slice(0, 90)}`);
    check(`W8 20c（${slug}）：壳时钟为 EXT20 扩展年代档（“EXT20 · 20 世纪（完整设计扩展包）”；1914–2000 包内节点/主盘 1900 不动；公元纪年与 state 年份一致）`,
      clock0.includes('EXT20 · 20 世纪（完整设计扩展包）') && clock0.includes('年代档（扩展）') && clock0.includes('1914–2000（包内节点；主盘终年 1900 不动）')
      && clock0.includes('公元') && s0.ok && s0.year !== null && clock0.includes(String(s0.year)), `year=${s0.year} clock=${clock0.slice(0, 140)}`);
    check(`W8 20c（${slug}）：state 真实为 20c 局（extension=20c · centuryExtension=true · entryPeriod=${expPeriod} · bandId=EXT20 · terminalYear=2000 · meta.content 真实载入；会话持久化 extension=20c）`,
      s0.ok === true && s0.extension === '20c' && s0.centuryExtension === true && s0.entryPeriod === expPeriod && s0.bandId === 'EXT20' && s0.terminalYear === 2000 && s0.worldTerminalYear === 2000
      && s0.hasContent === true && s0.seatId === seatId && s0.sessionExtension === '20c' && s0.contentMode === 'ext20-pack',
      JSON.stringify({ extension: s0.extension, centuryExtension: s0.centuryExtension, entryPeriod: s0.entryPeriod, bandId: s0.bandId, terminalYear: s0.terminalYear, worldTerminalYear: s0.worldTerminalYear, hasContent: s0.hasContent, sessionExtension: s0.sessionExtension }).slice(0, 300));
    rec.state0 = { year: s0.year, bandId: s0.bandId, extension: s0.extension, centuryExtension: s0.centuryExtension, entryPeriod: s0.entryPeriod, terminalYear: s0.terminalYear, hasContent: s0.hasContent, contentCounts: s0.contentCounts, tickLogLen: s0.tickLogLen, saveLen: s0.saveLen };
    await page.waitForSelector('#w5-events', { timeout: 15000 });
    await page.waitForSelector('#w6-failures', { timeout: 15000 });
    const dimN = await page.locator('#w4-legacy .history-dim').count();
    const goalN = await page.locator('#w4-goals .goal-item').count();
    const failTxt = (await page.locator('#w6-failures').innerText()).replace(/\s+/g, ' ');
    const failItems = await page.locator('#w6-failures .failure-item').count();
    const evTxt0 = (await page.locator('#w5-events').innerText()).replace(/\s+/g, ' ');
    rec.panels = { historyDims: dimN, goals: goalN, failuresItems: failItems, failuresText: failTxt.slice(0, 100) };
    check(`W8 20c（${slug}）：复用 W3–W6 真实面板（政策 / 目标与六维史评 / 在行条款 / 事件节点 / 失败条件只读且无假按钮）`,
      dimN === 6 && goalN >= 1 && (await page.locator('#w5-inforce').count()) === 1 && /事件窗口/.test(evTxt0) && /重要节点/.test(evTxt0)
      && /失败 \/ 崩解条件（内容驱动 · 只读）/.test(failTxt) && (/没有 failureConditions 定义/.test(failTxt) || failItems > 0) && (await page.locator('#w6-failures button, #w6-failures a').count()) === 0,
      `historyDims=${dimN} goals=${goalN} failItems=${failItems} ${failTxt.slice(0, 60)}`);
    await auditText(page, `w8-ext20-${slug}-entered`);
    if (seatId === w8Loop[0]) await page.screenshot({ path: path.join(outDir, `19b-w8-20c-${slug}-entered.png`), fullPage: true });

    const polN = await page.locator('#w3-policies .policy-item').count();
    const polBtnN = await page.locator('#w3-policies .policy-adopt-btn').count();
    rec.policy = { options: polN, buttons: polBtnN, picked: null, result: '', inforceAfter: 0 };
    if (polN > 0 && polBtnN > 0) {
      const execPick = page.locator('#w3-policies .policy-item[data-execution="1"]').first();
      const pickEl = (await execPick.count()) ? execPick : page.locator('#w3-policies .policy-item').first();
      rec.policy.picked = await pickEl.getAttribute('data-template');
      await pickEl.locator('.policy-adopt-btn').first().click();
      await page.waitForSelector('#w3-policies .policy-result.is-ok', { timeout: 12000 });
      rec.policy.result = (await page.locator('#w3-policies .policy-result').first().innerText()).replace(/\s+/g, ' ').slice(0, 240);
      rec.policy.inforceAfter = await page.locator('#w5-inforce .clause-item[data-status="in_force"]').count();
      check(`W8 20c（${slug}）：政策真实采纳（W3 takePolicyProposal → “已采纳…在行条款 clause.…”；在行条款进入 W5 列表）`,
        /已采纳|已经在行/.test(rec.policy.result) && /clause\./.test(rec.policy.result) && rec.policy.inforceAfter >= 1,
        `tpl=${rec.policy.picked} inforce=${rec.policy.inforceAfter} ${rec.policy.result.slice(0, 130)}`);
    } else {
      const polTxt = (await page.locator('#w3-policies').innerText()).replace(/\s+/g, ' ');
      check(`W8 20c（${slug}）：政策面板无可行项 → 事实句、无采纳按钮、不造假`, polBtnN === 0 && /没有可议政策|暂无可议/.test(polTxt), polTxt.slice(0, 150));
    }

    const y0 = s0.year; const tick0 = s0.tickLogLen;
    await page.locator('#w1-rules .advance-actions .btn', { hasText: '推进一年' }).first().click();
    await page.waitForSelector('#w1-rules .advance-result:not([hidden])', { timeout: 15000 });
    await page.waitForTimeout(140);
    const advTxt1 = (await page.locator('#w1-rules .advance-result').first().innerText()).replace(/\s+/g, ' ');
    const s1 = await readExt20Session();
    const clock1 = (await page.locator('.shell-clock').innerText()).replace(/\s+/g, ' ');
    rec.advCount = 1; rec.advanceResult = advTxt1.slice(0, 160);
    check(`W8 20c（${slug}）：真实推进一年（advanceYear：时钟 ${y0}→${s1.year}；tickLog 新增；壳时钟同步；仍为 EXT20 局）`,
      s1.ok && Number(s1.year) === Number(y0) + 1 && Number(s1.tickLogLen) > Number(tick0) && /推进一年/.test(advTxt1) && /新增 tickLog [1-9]\d* 条/.test(advTxt1)
      && clock1.includes(String(s1.year)) && s1.extension === '20c' && s1.bandId === 'EXT20',
      `year ${y0}→${s1.year} tickLog ${tick0}→${s1.tickLogLen} ${advTxt1.slice(0, 100)}`);
    const advOnce = async () => {
      await page.locator('#w1-rules .advance-actions .btn', { hasText: '推进一年' }).first().click();
      await page.waitForSelector('#w1-rules .advance-result:not([hidden])', { timeout: 15000 });
      await page.waitForTimeout(110);
      rec.advCount += 1;
    };
    const hasOpenWin = async () => (await page.locator('#w5-events .event-item[data-status="pending"]:not(.node-item)').count()) > 0;
    const hasOpenNode = async () => (await page.locator('#w5-events .node-item[data-status="pending"], #w5-events .node-item[data-status="active"]').count()) > 0;
    const maxAdv = seatNodeSpecs.length && Number.isFinite(nodeYear) ? Math.min(42, Math.max(4, (nodeYear - expYear) + 4)) : 3;
    rec.maxAdv = maxAdv; rec.nodeYear = nodeYear;
    while (rec.advCount < maxAdv && !(await hasOpenWin()) && !(await hasOpenNode())) await advOnce();

    if (await hasOpenWin()) {
      const winEl = page.locator('#w5-events .event-item[data-status="pending"]:not(.node-item)').first();
      const winId = await winEl.getAttribute('data-window');
      const optId = await winEl.locator('.event-resolve-btn').first().getAttribute('data-option');
      await winEl.locator('.event-resolve-btn').first().click();
      await page.waitForSelector('#w5-events .events-result.is-ok', { timeout: 12000 });
      const r = (await page.locator('#w5-events .events-result').first().innerText()).replace(/\s+/g, ' ');
      rec.events = 'resolved'; rec.eventsText = r.slice(0, 240); rec.eventWindowId = winId;
      info.w8.ext20.eventsResolved.push({ slug, windowId: winId, optionId: optId });
      check(`W8 20c（${slug}）：真实事件窗口处置（resolveEventWindow → resolved + 选项 + H 后果/effects + tickLog event_resolved）`,
        /已处置事件/.test(r) && /status=resolved/.test(r) && (!optId || r.includes(optId)) && /H 后果：h\.\d+/.test(r) && /tickLog 新增：event_resolved/.test(r),
        `win=${winId} opt=${optId} ${r.slice(0, 200)}`);
    } else {
      const evTxt = (await page.locator('#w5-events').innerText()).replace(/\s+/g, ' ');
      check(`W8 20c（${slug}）：推进 ${rec.advCount} 年无待决事件窗口（本席未触发或未达触发条件）→ 事实句、无假处置/忽略按钮`,
        /暂无事件窗口|当前没有待决事件窗口/.test(evTxt) && (await page.locator('#w5-events .event-resolve-btn, #w5-events .event-ignore-btn').count()) === 0, evTxt.slice(0, 160));
    }

    while (rec.advCount < maxAdv && !(await hasOpenNode())) await advOnce();
    if (await hasOpenNode()) {
      const nodeEl0 = page.locator('#w5-events .node-item[data-status="pending"], #w5-events .node-item[data-status="active"]').first();
      const nodeId0 = await nodeEl0.getAttribute('data-node');
      rec.triggeredNode = nodeId0;
      rec.nodeDefId = String(nodeId0 || '').replace(/^node\.node\./, 'node.').replace(/\.\d+$/, '');
      let firstResultOk = false; let firstResultTxt = '';
      for (let i = 0; i < 10; i += 1) {
        const open = page.locator('#w5-events .node-item[data-status="pending"], #w5-events .node-item[data-status="active"]').first();
        if (!(await open.count())) break;
        const nb = open.locator('.node-step-btn').first();
        if (!(await nb.count())) break;
        const oid = await nb.getAttribute('data-option');
        await nb.click();
        await page.waitForSelector('#w5-events .events-result.is-ok', { timeout: 12000 });
        await page.waitForTimeout(90);
        const rt = (await page.locator('#w5-events .events-result').first().innerText()).replace(/\s+/g, ' ');
        if (!firstResultOk) {
          firstResultTxt = rt.slice(0, 280);
          firstResultOk = /节点/.test(rt) && !!oid && /第 \d+ 步|共 \d+ 步/.test(rt) && /tickLog 新增：node_step/.test(rt) && /H 后果：|effects：|aftermath/.test(rt);
          rec.stepsText.push(firstResultTxt);
        }
        rec.steps += 1;
      }
      const doneOpen = await page.locator('#w5-events .node-item[data-status="pending"], #w5-events .node-item[data-status="active"]').count();
      const nodesDoneTxt = (await page.locator('#w5-events .nodes-done').count()) ? await page.locator('#w5-events .nodes-done').evaluate((el) => (el.textContent || '').replace(/\s+/g, ' ')) : '';
      rec.nodes = 'stepped'; rec.nodesDone = nodesDoneTxt.slice(0, 220);
      if (/status=(resolved|expired)/.test(nodesDoneTxt)) { info.w8.ext20.nodesTriggered.push(rec.nodeDefId); info.w8.ext20.nodesResolved.push(rec.nodeDefId); }
      check(`W8 20c（${slug}）：真实重要节点逐步推进（advanceNodeStep；${rec.nodeDefId}）：第 n 步/选项/tickLog node_step → 走完 status=resolved 或 expired + 步数（推进 ${rec.advCount} 年；节点年 ${nodeYear}）`,
        rec.steps >= 1 && firstResultOk && doneOpen === 0 && /status=(resolved|expired)/.test(nodesDoneTxt) && /已走 \d+ \/ 共 \d+ 步/.test(nodesDoneTxt),
        `adv=${rec.advCount}/${maxAdv} steps=${rec.steps} open=${doneOpen} ${nodesDoneTxt.slice(0, 150)}`);
    } else {
      const evTxtN = (await page.locator('#w5-events').innerText()).replace(/\s+/g, ' ');
      check(`W8 20c（${slug}）：本席无节点配置/节点未触发（manifest 节点 ${seatNodeSpecs.length} 个；推进 ${rec.advCount} 年）→ 事实句、无假步进按钮`,
        /暂无重要节点|当前没有待触发/.test(evTxtN) && (await page.locator('#w5-events .node-step-btn').count()) === 0,
        `adv=${rec.advCount} nodes=${seatNodeSpecs.length} ${evTxtN.slice(0, 140)}`);
    }
    if (seatId === w8Loop[0]) {
      const sBeforeReload = await readExt20Session();
      await page.reload({ waitUntil: 'load' });
      await page.waitForSelector('#w3-policies', { timeout: 25000 });
      await page.waitForSelector('.shell-head', { timeout: 15000 });
      const sAfterReload = await readExt20Session();
      rec.persistedAfterReload = (await page.locator('.top-ext20-tag').count()) === 1 && sAfterReload.ok && sAfterReload.extension === '20c' && sAfterReload.centuryExtension === true && sAfterReload.entryPeriod === expPeriod
        && sAfterReload.year === sBeforeReload.year && sAfterReload.tickLogLen === sBeforeReload.tickLogLen && sAfterReload.bandId === 'EXT20';
      check(`W8 20c（${slug}）：刷新后 20c 局从本机会话恢复（extension=20c / centuryExtension=true / EXT20 / entryPeriod=${expPeriod} / 年份与 tickLog 一致）`,
        rec.persistedAfterReload === true, `year=${sAfterReload.year} tick=${sAfterReload.tickLogLen}`);
    }
    await auditText(page, `w8-ext20-${slug}-after`);
    await page.screenshot({ path: path.join(outDir, `19c-w8-20c-${slug}-after.png`), fullPage: true });
  }

  // 21c) 10 节点汇总 + 真实事件汇总
  const w8NodeTriggered = [...new Set(info.w8.ext20.nodesTriggered)];
  const w8NodeResolved = [...new Set(info.w8.ext20.nodesResolved)];
  const w8NodeMissing = ext20NodeIds.filter((id) => !w8NodeTriggered.includes(id));
  info.w8.ext20.nodesTriggered = w8NodeTriggered; info.w8.ext20.nodesResolved = w8NodeResolved;
  check('W8 20c 节点汇总：manifest 10 个真实节点全部由对应席触发 → advanceNodeStep 走完（resolved/expired，写入 state 与已结束事实）',
    w8NodeTriggered.length === 10 && w8NodeMissing.length === 0 && w8NodeResolved.length === 10 && ext20NodeIds.length === 10,
    `triggered=${w8NodeTriggered.length}/10 resolved=${w8NodeResolved.length}/10 missing=${w8NodeMissing.join(',') || '无'}`);
  const w8EvSeats = [...new Set(info.w8.ext20.eventsResolved.map((e) => e.slug))];
  check('W8 20c 事件汇总：真实事件窗口经 resolveEventWindow 处置并写入 state（W7 4 席 japan/prc/usa/ghana + W8 席；无假事件）',
    info.w8.ext20.eventsResolved.length >= 4 && w8EvSeats.length >= 4, `eventsResolved=${info.w8.ext20.eventsResolved.length} seats=${w8EvSeats.join(',')}`);

  // 21d) 20c 继任/换席边 v1：german-empire-1914 → weimar-1919（EXT-SUC-01 / 1919）
  const w8SuccFrom = 'seat.20c.europe-mediterranean.german-empire-1914';
  const w8SuccTo = 'seat.20c.europe-mediterranean.weimar-1919';
  if (ext20BuildPresent.includes(w8SuccFrom) && ext20BuildPresent.includes(w8SuccTo)) {
    const succInfo = { from: w8SuccFrom, to: w8SuccTo, edgeId: 'EXT-SUC-01', beforeEnd: null, afterEnd: null, succeeded: null, reload: null };
    info.w8.ext20.succ = succInfo;
    await page.goto(baseUrl, { waitUntil: 'load' });
    await page.waitForSelector('#ext20-section', { timeout: 25000 });
    await page.locator(`.ext20-enter-btn[data-seat="${w8SuccFrom}"]`).click();
    await page.waitForSelector('.shell-head', { timeout: 30000 });
    await page.waitForSelector('#w4-legacy', { timeout: 25000 });
    await page.waitForSelector('#w4-legacy .successor-list', { timeout: 15000 });
    const succBeforeTxt = (await page.locator('#w4-legacy').innerText()).replace(/\s+/g, ' ');
    const itemBefore = page.locator(`#w4-legacy .successor-item[data-to="${w8SuccTo}"]`);
    succInfo.beforeEnd = { itemCount: await itemBefore.count(), selectable: (await itemBefore.count()) ? await itemBefore.first().getAttribute('data-selectable') : null, btns: await page.locator('#w4-legacy .successor-btn').count(), text: (await itemBefore.count()) ? (await itemBefore.first().innerText()).replace(/\s+/g, ' ').slice(0, 240) : '' };
    check('W8 20c 继任（german-1914→weimar-1919）：20c 席史评/继任面板列出 20c 扩展边 EXT-SUC-01、来源清单/条件/证据状态；未结束 + 边年在未来时只列事实与原因、无“继任到此席”按钮（不造假）',
      (await itemBefore.count()) === 1 && (await itemBefore.first().getAttribute('data-selectable')) === '0' && (await page.locator('#w4-legacy .successor-btn').count()) === 0
      && /EXT-SUC-01/.test(succBeforeTxt) && /20c 扩展边/.test(succBeforeTxt) && /20c 扩展继任边/.test(succBeforeTxt) && /seat_not_ended|尚未结束/.test(succBeforeTxt) && /edge_year_in_future|晚于当前年/.test(succBeforeTxt),
      `item=${await itemBefore.count()} sel=${succInfo.beforeEnd.selectable} btns=${succInfo.beforeEnd.btns} ${succInfo.beforeEnd.text.slice(0, 120)}`);
    // 推进到边年 1919（1914 → 1919；节点 july-crisis 1915 会触发，留在 pending 不阻塞时间）
    for (let i = 0; i < 5; i += 1) {
      await page.locator('#w1-rules .advance-actions .btn', { hasText: '推进一年' }).first().click();
      await page.waitForSelector('#w1-rules .advance-result:not([hidden])', { timeout: 15000 });
      await page.waitForTimeout(110);
    }
    const sAt1919 = await readExt20Session();
    await page.locator('#w4-legacy .legacy-retire-btn').click();
    await page.waitForSelector('#w4-legacy .legacy-confirm[data-kind="retire"]', { timeout: 10000 });
    await page.locator('#w4-legacy .legacy-confirm-yes').click();
    await page.waitForSelector('#w4-legacy .legacy-ended-fact', { timeout: 10000 });
    await page.waitForSelector(`#w4-legacy .successor-btn[data-to="${w8SuccTo}"]`, { timeout: 10000 });
    const succBtn = page.locator(`#w4-legacy .successor-btn[data-to="${w8SuccTo}"]`);
    const itemAfter = page.locator(`#w4-legacy .successor-item[data-to="${w8SuccTo}"]`);
    const succAfterTxt = (await itemAfter.innerText()).replace(/\s+/g, ' ');
    succInfo.afterEnd = { year: sAt1919.year, ended: true, selectable: await itemAfter.getAttribute('data-selectable'), button: await succBtn.count(), text: succAfterTxt.slice(0, 260) };
    check('W8 20c 继任：推进到边年 1919 并真实退席（retireSeat）后，20c 扩展边 EXT-SUC-01 变为可选 → 出现“继任到此席”按钮（目标 20c bundle 已纳入；显示匹配入局年 1919）',
      String(sAt1919.year) === '1919' && (await itemAfter.getAttribute('data-selectable')) === '1' && (await succBtn.count()) === 1 && (await succBtn.innerText()).includes('继任到此席') && /EXT-SUC-01/.test(succAfterTxt) && /已纳入（匹配入局年 1919）/.test(succAfterTxt),
      `year=${succInfo.afterEnd.year} sel=${succInfo.afterEnd.selectable} ${succAfterTxt.slice(0, 160)}`);
    await auditText(page, 'w8-succ-before');
    await page.screenshot({ path: path.join(outDir, '19d-w8-succ-ext20-before.png'), fullPage: true });
    await succBtn.click();
    await page.waitForSelector('#w4-legacy .legacy-result-succession.is-ok', { timeout: 20000 });
    await page.waitForSelector('.shell-head', { timeout: 15000 });
    const succSess = await readExt20Session();
    const succHash = await page.evaluate(() => location.hash);
    const succResultTxt = (await page.locator('#w4-legacy .legacy-result-succession').first().innerText()).replace(/\s+/g, ' ');
    const succHeadTxt = (await page.locator('.shell-head').innerText()).replace(/\s+/g, ' ');
    const succClock = (await page.locator('.shell-clock').innerText()).replace(/\s+/g, ' ');
    const succRaw = await page.evaluate(() => { try { const o = JSON.parse(localStorage.getItem('zhiguo.v8.w0.session.v1') || 'null'); if (!o || !o.save) return null; const s = JSON.parse(o.save); const st = s && s.state ? s.state : s; return { seatId: o.seatId, extension: o.extension ?? null, contentMode: o.contentMode ?? null, entryYear: o.entryYear, stExtension: st.extension ?? null, centuryExtension: st.centuryExtension ?? null, entryPeriod: st.entryPeriod ?? null, terminalYear: st.terminalYear ?? st.world?.terminalYear ?? null, year: st.currentYear ?? st.time?.year ?? null, continuation: st.meta?.continuation || null, hasContent: Boolean(st.meta?.content), rulesEnabled: st.rules?.enabled === true }; } catch { return null; } });
    succInfo.succeeded = { hash: succHash, sess: succSess, raw: succRaw, resultTxt: succResultTxt.slice(0, 240), head: succHeadTxt.slice(0, 120), clock: succClock.slice(0, 140) };
    check('W8 20c 继任：点击“继任到此席”真实 succeedTo（20c→20c，传目标 weimar-1919 bundle）→ 新会话为新 20c 席（hash/seatId=weimar-1919；extension=20c · centuryExtension=true · entryPeriod=X1919 · terminalYear=2000 · 真实内容 · 规则启用 · 年份 1919）',
      succHash === '#/seat/' + w8SuccTo + '/legacy' && succSess.ok && succSess.seatId === w8SuccTo && succSess.extension === '20c' && succSess.centuryExtension === true && succSess.entryPeriod === 'X1919' && succSess.terminalYear === 2000 && succSess.worldTerminalYear === 2000 && succSess.hasContent === true && String(succSess.year) === '1919',
      JSON.stringify({ hash: succHash, seatId: succSess.seatId, ext: succSess.extension, cext: succSess.centuryExtension, ep: succSess.entryPeriod, term: succSess.terminalYear, year: succSess.year }).slice(0, 280));
    check('W8 20c 继任：state.meta.continuation 记录 fromSeatId=旧席 / toSeatId=weimar-1919 / fromExtension=20c / extension=20c / worldContinues=true / inheritsResources=false（旧资源不继承、seed/worldMode 延续）；结果条/壳头/时钟显示 20c 扩展席 EXT20 · 终年 2000',
      Boolean(succRaw && succRaw.continuation && succRaw.continuation.fromSeatId === w8SuccFrom && succRaw.continuation.toSeatId === w8SuccTo && succRaw.continuation.fromExtension === '20c' && succRaw.continuation.extension === '20c' && succRaw.continuation.worldContinues === true && succRaw.continuation.inheritsResources === false && succRaw.continuation.edgeId === 'EXT-SUC-01')
      && /已继任/.test(succResultTxt) && /20c 扩展席/.test(succResultTxt) && /EXT20/.test(succResultTxt) && /终年 2000/.test(succResultTxt) && /20 世纪扩展 · EXT20 · 1914–2000/.test(succHeadTxt) && succClock.includes('EXT20') && (await page.locator('.top-ext20-tag').count()) === 1,
      `continuation=${JSON.stringify(succRaw && succRaw.continuation).slice(0, 260)} result=${succResultTxt.slice(0, 120)}`);
    await auditText(page, 'w8-succ-after');
    await page.screenshot({ path: path.join(outDir, '19d-w8-succ-ext20-after.png'), fullPage: true });
    await page.reload({ waitUntil: 'load' });
    await page.waitForSelector('#w4-legacy', { timeout: 25000 });
    await page.waitForSelector('.shell-head', { timeout: 15000 });
    const succReload = await readExt20Session();
    succInfo.reload = { ok: succReload.ok, seatId: succReload.seatId, extension: succReload.extension, entryPeriod: succReload.entryPeriod, terminalYear: succReload.terminalYear, year: succReload.year };
    check('W8 20c 继任：刷新后新席（weimar-1919）从本机会话恢复（seatId/extension=20c/centuryExtension=true/X1919/终年 2000/EXT20 顶栏；旧席存档不被回滚）',
      succReload.ok && succReload.seatId === w8SuccTo && succReload.extension === '20c' && succReload.centuryExtension === true && succReload.entryPeriod === 'X1919' && succReload.terminalYear === 2000 && succReload.bandId === 'EXT20' && (await page.locator('.top-ext20-tag').count()) === 1,
      JSON.stringify(succInfo.reload));
  } else {
    check('W8 20c 继任：构建缺 german-1914 或 weimar-1919，无法验证 20c 继任边（如实记录）', false, 'missing ext20 seats');
  }

  // 21e) 20c AI 世界（W8）：玩家为 20c 席（german-1914），AI = 2 个 20c 席（japan-1945, usa-1933）+ 1 个主盘席（late-qing）
  const w8Ai = { supported: null, player20c: null, mainPlayer: null };
  info.w8.ext20.ai = w8Ai;
  const w8AiSeats20 = ext20BuildPresent.filter((id) => id !== w8SuccFrom && (id === 'seat.20c.east-asia-core.japan-1945' || id === 'seat.20c.north-america.usa-1933'));
  if (ext20BuildPresent.includes(w8SuccFrom) && w8AiSeats20.length === 2 && packSeatIds.includes('seat.east-asia-core.late-qing')) {
    await page.goto(baseUrl + '#/seat/' + encodeURIComponent(w8SuccFrom) + '/aiworld', { waitUntil: 'load' });
    await page.waitForSelector('#w5-aiworld .aiworld-init-btn', { timeout: 30000 });
    await page.waitForSelector('#w5-aiworld .aiworld-ext20-scope', { timeout: 15000 });
    const aiScope = (await page.locator('#w5-aiworld .aiworld-ext20-scope').first().innerText()).replace(/\s+/g, ' ');
    const aiScopeNote = (await page.locator('#w5-aiworld .aiworld-scope-note').first().innerText()).replace(/\s+/g, ' ');
    const extCbFor20cPlayer = await page.locator('#w5-aiworld .ai-pick-cb[data-seat^="seat.20c."]').count();
    const mainCbFor20cPlayer = await page.locator('#w5-aiworld .ai-pick-cb[data-seat]:not([data-seat^="seat.20c."])').count();
    check('W8 20c AI：20c 席（german-1914）可打开 AI 世界面板；面板事实句声明内核支持 20c AI spec、可选 20c 有内容 AI 席 19 席（20 已落盘 − 玩家自己）；候选含 20c 与主盘有内容席（仅真实 bundle）',
      /内核支持 20c AI spec/.test(aiScope) && aiScope.includes(`当前可选 20c 有内容 AI 席 ${ext20BuildPresent.length - 1} 席`) && /EXT20 · 终年 2000/.test(aiScope)
      && extCbFor20cPlayer === ext20BuildPresent.length - 1 && mainCbFor20cPlayer >= 120 && /W5 AI 世界试运行/.test(aiScopeNote),
      `scope=${aiScope.slice(0, 120)} cb20c=${extCbFor20cPlayer} cbMain=${mainCbFor20cPlayer}`);
    await page.locator('#w5-aiworld .aiworld-pick summary').first().click();
    // 选：late-qing（保留默认）+ japan-1945 + usa-1933（20c）；取消其它默认主盘席
    await page.locator('#w5-aiworld .ai-pick-cb[data-seat="seat.east-asia-core.late-qing"]').check();
    await page.locator('#w5-aiworld .ai-pick-cb[data-seat="seat.east-asia-core.shang-zhou"]').uncheck();
    await page.locator('#w5-aiworld .ai-pick-cb[data-seat="seat.europe-mediterranean.england-britain"]').uncheck();
    await page.locator('#w5-aiworld .ai-pick-cb[data-seat="seat.20c.east-asia-core.japan-1945"]').check();
    await page.locator('#w5-aiworld .ai-pick-cb[data-seat="seat.20c.north-america.usa-1933"]').check();
    const sBeforeAi = await readExt20Session();
    await page.locator('#w5-aiworld .aiworld-init-btn').click();
    await page.waitForSelector('#w5-aiworld .aiworld-polity[data-status="active"]', { timeout: 30000 });
    await page.waitForTimeout(150);
    const polActive = await page.locator('#w5-aiworld .aiworld-polity[data-status="active"]').count();
    const pol20cActive = await page.locator('#w5-aiworld .aiworld-polity[data-status="active"][data-seat^="seat.20c."]').count();
    const polMainActive = await page.locator('#w5-aiworld .aiworld-polity[data-status="active"][data-seat="seat.east-asia-core.late-qing"]').count();
    const aiText0 = (await page.locator('#w5-aiworld').innerText()).replace(/\s+/g, ' ');
    check('W8 20c AI：真实 initializeWorld（20c 玩家 + 2 个 20c AI 席 + 1 个主盘 AI 席 → 3 个 active 政体，无 no_content）；面板显示 20c 扩展席 EXT20 · 终年 2000（extension=20c / centuryExtension=true / 入局期 X1945 / terminalYear 2000）与主盘 AI 混编',
      polActive === 3 && pol20cActive === 2 && polMainActive === 1 && /其中 20c 扩展 AI 政体 2 个（EXT20 · 终年 2000）/.test(aiText0) && /20c 扩展席（EXT20 · 终年 2000）/.test(aiText0)
      && /extension=20c · centuryExtension=true · 入局期 X1945/.test(aiText0) && /terminalYear 2000/.test(aiText0) && /玩家席：德意志帝国 1914（seat\.20c\.europe-mediterranean\.german-empire-1914）/.test(aiText0) && /W5 AI 世界试运行：仅 3 个有内容 AI 政体，不是 120 席完整世界。/.test(aiText0),
      `active=${polActive} 20c=${pol20cActive} main=${polMainActive}`);
    await page.locator('#w5-aiworld .aiworld-step-btn[data-years="1"]').click();
    await page.waitForSelector('#w5-aiworld .aiworld-result.is-ok', { timeout: 20000 });
    const aiStepTxt = (await page.locator('#w5-aiworld .aiworld-result.is-ok').first().innerText()).replace(/\s+/g, ' ');
    const aiAfterText = (await page.locator('#w5-aiworld').innerText()).replace(/\s+/g, ' ');
    const sAfterAi = await readExt20Session();
    const japanCardTxt = (await page.locator('#w5-aiworld .aiworld-polity[data-seat="seat.20c.east-asia-core.japan-1945"]').innerText()).replace(/\s+/g, ' ');
    w8Ai.player20c = { active: polActive, active20c: pol20cActive, step: aiStepTxt.slice(0, 300), japan: japanCardTxt.slice(0, 200), playerYear: sAfterAi.year };
    check('W8 20c AI：runAiWorldStep 真实推进 1 年（处理 3 个政体：20c 席 japan-1945/usa-1933 与主盘 late-qing；结果含年份前移与决策/按兵不动）；玩家（20c）state 未被 AI 步改动',
      /推进 AI 1 年/.test(aiStepTxt) && /处理 3 个政体/.test(aiStepTxt) && /playerTouched=false/.test(aiStepTxt) && /日本 1945/.test(aiStepTxt) && /美国 1933/.test(aiStepTxt) && /公元 1945 年 → 公元 1946 年/.test(aiStepTxt)
      && sAfterAi.saveLen === sBeforeAi.saveLen && String(sAfterAi.year) === String(sBeforeAi.year) && sAfterAi.extension === '20c' && /公元 1946 年/.test(aiAfterText) && /当前年 公元 1946 年/.test(japanCardTxt),
      `step=${aiStepTxt.slice(0, 160)} playerYear=${sAfterAi.year} saveLen=${sBeforeAi.saveLen}→${sAfterAi.saveLen}`);
    await auditText(page, 'w8-aiworld-20c-player');
    await page.screenshot({ path: path.join(outDir, '19e-w8-aiworld-20c-player.png'), fullPage: true });

    // 主盘玩家（late-qing）+ 2 个 20c AI 席（japan-1945, india-1947）
    if (await enterPackSeat('seat.east-asia-core.late-qing')) {
      await page.goto(baseUrl + '#/seat/' + encodeURIComponent('seat.east-asia-core.late-qing') + '/aiworld', { waitUntil: 'load' });
      await page.waitForSelector('#w5-aiworld .aiworld-init-btn', { timeout: 25000 });
      const aiScope2 = (await page.locator('#w5-aiworld .aiworld-ext20-scope').first().innerText()).replace(/\s+/g, ' ');
      const extCbMainPlayer = await page.locator('#w5-aiworld .ai-pick-cb[data-seat^="seat.20c."]').count();
      check('W8 20c AI：主盘玩家（late-qing）的 AI 面板同样可勾选 20c 有内容 AI 席（20 个 20c 候选，仅已落盘 bundle）；事实句给出 20c 可选数',
        /内核支持 20c AI spec/.test(aiScope2) && aiScope2.includes(`当前可选 20c 有内容 AI 席 ${ext20BuildPresent.length} 席`) && extCbMainPlayer === ext20BuildPresent.length,
        `cb20c=${extCbMainPlayer} scope=${aiScope2.slice(0, 100)}`);
      await page.locator('#w5-aiworld .aiworld-pick summary').first().click();
      // 取消当前所有已勾选（含上一轮 ui.aiPick 留下的 20c/主盘席）；只勾选 japan-1945、india-1947 两个 20c 席 → 仅 20c AI 的小世界（2 政体）
      while ((await page.locator('#w5-aiworld .ai-pick-cb:checked').count()) > 0) await page.locator('#w5-aiworld .ai-pick-cb:checked').first().uncheck();
      await page.locator('#w5-aiworld .ai-pick-cb[data-seat="seat.20c.east-asia-core.japan-1945"]').check();
      await page.locator('#w5-aiworld .ai-pick-cb[data-seat="seat.20c.south-asia.india-1947"]').check();
      const sMainBefore = await readExt20Session();
      await page.locator('#w5-aiworld .aiworld-init-btn').click();
      await page.waitForSelector('#w5-aiworld .aiworld-polity[data-status="active"]', { timeout: 30000 });
      await page.waitForTimeout(150);
      const pol2 = await page.locator('#w5-aiworld .aiworld-polity[data-status="active"]').count();
      const pol2c = await page.locator('#w5-aiworld .aiworld-polity[data-status="active"][data-seat^="seat.20c."]').count();
      const ai2Text = (await page.locator('#w5-aiworld').innerText()).replace(/\s+/g, ' ');
      await page.locator('#w5-aiworld .aiworld-step-btn[data-years="1"]').click();
      await page.waitForSelector('#w5-aiworld .aiworld-result.is-ok', { timeout: 20000 });
      const ai2Step = (await page.locator('#w5-aiworld .aiworld-result.is-ok').first().innerText()).replace(/\s+/g, ' ');
      const sMainAfter = await readExt20Session();
      w8Ai.mainPlayer = { active: pol2, active20c: pol2c, scope: aiScope2.slice(0, 140), step: ai2Step.slice(0, 260), playerSeat: sMainAfter.seatId, playerYear: sMainAfter.year };
      check('W8 20c AI：主盘玩家（late-qing）真实 initializeWorld 一个只含 2 个 20c AI 席的小世界（japan-1945、india-1947 均 active；显示 20c 扩展席 EXT20 · 终年 2000 与入局期）；推进 1 年后 2 个 20c AI 年份前移（1945→1946 / 1947→1948），主盘玩家 state 未被改动',
        pol2 === 2 && pol2c === 2 && ai2Text.includes('其中 20c 扩展 AI 政体 2 个（EXT20 · 终年 2000）') && /入局期 X1947/.test(ai2Text) && /玩家席：.*（seat\.east-asia-core\.late-qing）/.test(ai2Text)
        && /推进 AI 1 年/.test(ai2Step) && /处理 2 个政体/.test(ai2Step) && /公元 1945 年 → 公元 1946 年/.test(ai2Step) && /公元 1947 年 → 公元 1948 年/.test(ai2Step) && /playerTouched=false/.test(ai2Step)
        && sMainAfter.saveLen === sMainBefore.saveLen && sMainAfter.seatId === 'seat.east-asia-core.late-qing' && String(sMainAfter.year) === String(sMainBefore.year) && sMainAfter.extension !== '20c',
        `pol=${pol2} 20c=${pol2c} step=${ai2Step.slice(0, 130)} player=${sMainAfter.seatId}/${sMainAfter.year}`);
      await auditText(page, 'w8-aiworld-main-player');
      await page.screenshot({ path: path.join(outDir, '19f-w8-aiworld-main-player-20c-ai.png'), fullPage: true });
    }
  } else {
    w8Ai.supported = false;
    check('W8 20c AI：构建缺 20c 席或主盘 late-qing，无法验证 20c AI 世界（如实记录，不造假）', false, 'missing seats for AI check');
  }

  // ---------- 22) W9：「怎么玩（执国）」+ 首访提示 + 终局流程（20c→2000 / 主盘 1900）+ 多年入口事实句 ----------
  info.w9 = { howto: { key: null, steps: 0, textLen: 0 }, terminal: { southAfrica: null, german: null, main1900: null }, multiEntry: { expected: [], issues: [], overview: [] } };
  const W9_HOWTO_KEY = 'zhiguo.v8.w9.howto.seen.v1';
  info.w9.howto.key = W9_HOWTO_KEY;
  const w9Seen = () => page.evaluate((k) => { try { return { value: localStorage.getItem(k), has: localStorage.getItem(k) !== null }; } catch { return { value: null, has: false }; } }, W9_HOWTO_KEY);
  const w9PanelText = async () => ((await page.locator('#howto-panel').count()) ? (await page.locator('#howto-panel').evaluate((el) => (el.textContent || '').replace(/\s+/g, ' '))) : '');
  const w9NoticeText = async () => ((await page.locator('#firstvisit-notice').count()) ? (await page.locator('#firstvisit-notice').evaluate((el) => (el.textContent || '').replace(/\s+/g, ' '))) : '');

  // 22a) 首访提示：首次访问 → 打开怎么玩 → 关闭/刷新持久 → 已读后再次打开/收起 → dismiss 路径持久
  await page.goto(baseUrl, { waitUntil: 'load' });
  await page.waitForSelector('.doors .door', { timeout: 25000 });
  await page.evaluate((k) => { try { localStorage.removeItem(k); } catch { /* ignore */ } }, W9_HOWTO_KEY);
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('.doors .door', { timeout: 25000 });
  await page.waitForSelector('#firstvisit-notice', { timeout: 15000 });
  const w9Notice0 = await w9NoticeText();
  const w9Seen0 = await w9Seen();
  const w9DoorN = await page.locator('.doors .door').count();
  check('W9 首访提示：首次访问（localStorage 无已读标记）在入口显示非阻断提示（含“第一次来执国”“怎么玩（执国）”“不阻断操作”“不设统一胜负或单一评分”）；无遮罩/模态（.howto-backdrop=0）、主盘 10 扇年代门仍在',
    /第一次来执国/.test(w9Notice0) && /怎么玩（执国）/.test(w9Notice0) && /不阻断操作/.test(w9Notice0) && /不设统一胜负或单一评分/.test(w9Notice0)
    && w9DoorN === 10 && (await page.locator('.howto-backdrop, dialog[open], [role="dialog"]').count()) === 0,
    `doors=${w9DoorN} notice=${w9Notice0.slice(0, 120)}`);
  check('W9 首访提示：两个真实按钮（打开怎么玩 / 知道了，不再提示）；提示未写已读标记（打开前 localStorage 键为空）；顶栏「怎么玩（执国）」按钮存在且面板初始收起',
    (await page.locator('#firstvisit-notice .firstvisit-open-btn').count()) === 1 && (await page.locator('#firstvisit-notice .firstvisit-dismiss-btn').count()) === 1
    && w9Seen0.has === false && (await page.locator('.topbar .howto-open-btn, .topbar-right .howto-open-btn').count()) === 1 && (await page.locator('#howto-panel').count()) === 0,
    `open=${await page.locator('#firstvisit-notice .firstvisit-open-btn').count()} dismiss=${await page.locator('#firstvisit-notice .firstvisit-dismiss-btn').count()} seen=${JSON.stringify(w9Seen0)}`);
  await page.locator('#firstvisit-notice .firstvisit-open-btn').click();
  await page.waitForSelector('#howto-panel', { timeout: 15000 });
  const w9Panel0 = await w9PanelText();
  const w9Seen1 = await w9Seen();
  info.w9.howto.textLen = w9Panel0.length;
  check('W9 怎么玩：点「打开怎么玩（执国）」后面板出现（notice 消失、localStorage 标记写入 \'1\'、顶栏按钮变「收起怎么玩」）',
    (await page.locator('#howto-panel').count()) === 1 && (await page.locator('#firstvisit-notice').count()) === 0 && w9Seen1.value === '1' && /收起怎么玩/.test(await page.locator('.howto-open-btn').first().innerText()),
    `seen=${w9Seen1.value} panel=${(await page.locator('#howto-panel').count())}`);
  const w9Steps = await page.locator('#howto-panel .howto-step').count();
  const w9StepTitles = await page.locator('#howto-panel .howto-step-title').allInnerTexts();
  info.w9.howto.steps = w9Steps;
  check('W9 怎么玩（结构）：面板为 #howto-panel「怎么玩（执国）」；六个步骤全部有标题（选席与入局 / 看局面 / 政策 / 事件窗口与重要节点 / 目标、史评、退席与继任 / 存读档与 AI 世界）',
    w9Steps === 6 && w9StepTitles.length === 6 && /选席与入局/.test(w9StepTitles[0]) && /看局面/.test(w9StepTitles[1]) && /政策/.test(w9StepTitles[2]) && /事件窗口与重要节点/.test(w9StepTitles[3]) && /目标/.test(w9StepTitles[4]) && /存读档/.test(w9StepTitles[5]) && /怎么玩（执国）/.test(w9Panel0),
    `steps=${w9Steps} titles=${w9StepTitles.map((x) => x.slice(0, 10)).join('|')}`);
  check('W9 怎么玩（文本·范围）：含 主盘 10 个入局年段（E0–E9）/120 席/20 世纪（1914–2000）/EXT20 年代档/主盘 1900 终年不动/不是下一关或等级/仅显示已落盘且通过构建校验、有真实内容的 20c 席/20/20/不称完整 20 世纪',
    w9Panel0.includes('10 个入局年段（E0–E9）') && w9Panel0.includes('120 席都可以直接进入') && w9Panel0.includes('20 世纪（1914–2000）') && w9Panel0.includes('EXT20 年代档') && w9Panel0.includes('主盘 1900 终年不动')
    && w9Panel0.includes('不是下一关或等级') && w9Panel0.includes('仅显示已落盘且通过构建校验、有真实内容的 20c 席') && w9Panel0.includes('20/20 已落盘并纳入构建') && w9Panel0.includes('不称完整 20 世纪'),
    w9Panel0.slice(0, 220));
  check('W9 怎么玩（文本·步骤）：含 政策可行项 → 采纳 → 推进一年/推进一拍看执行/走样/后果（tickLog、H 后果、领域量前后）；事件窗口“处置此议/忽略（默认演化）”；重要节点“第 n 步 / 共 N 步”；目标解释/偏离/改派；史评六维；退席/声明结局/继任；20c 继任仅 20c→20c、条件性史例',
    w9Panel0.includes('采纳不等于成功') && w9Panel0.includes('推进一年/推进一拍') && w9Panel0.includes('tickLog') && w9Panel0.includes('H 后果') && w9Panel0.includes('领域量前后变化') && w9Panel0.includes('处置此议') && w9Panel0.includes('忽略（默认演化）')
    && w9Panel0.includes('第 n 步 / 共 N 步') && w9Panel0.includes('解释') && w9Panel0.includes('偏离') && w9Panel0.includes('改派') && w9Panel0.includes('史评读六维事实') && w9Panel0.includes('retireSeat / declareEnding') && w9Panel0.includes('succeedTo') && w9Panel0.includes('仅 20c→20c、条件性史例、非唯一正史'),
    w9Panel0.slice(300, 520));
  check('W9 怎么玩（文本·存读档与 AI）：含 本机会话 localStorage 键 zhiguo.v8.w0.session.v1（刷新恢复/没有云存档）；AI 世界试运行另存 zhiguo.v8.w6.aiworld.v1、默认 3 个有内容 AI 政体、可含 20c 有内容席、可保存/读取/删除、仅本机非完整世界持久化、不改写玩家 state',
    w9Panel0.includes('zhiguo.v8.w0.session.v1') && w9Panel0.includes('刷新或重开页面后从本机会话恢复') && w9Panel0.includes('没有云存档') && w9Panel0.includes('zhiguo.v8.w6.aiworld.v1') && w9Panel0.includes('默认 3 个有内容 AI 政体')
    && w9Panel0.includes('含 20c 有内容席') && w9Panel0.includes('保存/读取/删除') && w9Panel0.includes('不是完整世界持久化') && w9Panel0.includes('不会改写玩家 state'),
    w9Panel0.slice(520, 760));
  check('W9/W10 怎么玩（文本·边界）：含 不设统一胜负、单一评分或线性现代化目标；不标注“标准答案”或成功把握；史评不合成结论；多年入口事实（30 个多入局年席/36 个变体年：本席可玩入口年＝base 年＋已落盘且通过校验的变体年；未落盘/未通过校验的年不列按钮、只给事实句、不造假内容）；不提供假按钮、不造假内容',
    w9Panel0.includes('不设统一胜负、单一评分或线性现代化目标') && w9Panel0.includes('不标注“标准答案”或成功把握') && w9Panel0.includes('不合成结论') && w9Panel0.includes('多年入口：canonical 30 个多入局年席（36 个变体年）显示“本席可玩入口年”：base 席位包年 + 已落盘且通过校验的变体年') && w9Panel0.includes('未落盘/未通过校验的变体年不列按钮，只给事实句（不造假内容）')
    && w9Panel0.includes('不提供假按钮、不造假内容') && !w9Panel0.includes('W10 待做'),
    w9Panel0.slice(-260));
  const w9FakeBtns = await page.locator('#howto-panel .policy-adopt-btn, #howto-panel .advance-actions, #howto-panel .btn-enter, #howto-panel .successor-btn, #howto-panel .legacy-retire-btn, #howto-panel .goal-interpret-btn, #howto-panel .event-resolve-btn, #howto-panel [data-seat]').count();
  const w9PanelBtns = await page.locator('#howto-panel button').count();
  check('W9 怎么玩：面板内无假动作按钮（政策采纳/推进/进入/继任/退席/目标/事件/席卡均 0）；只有 1 个“收起怎么玩”按钮（说明面板只读）；DOM 无终年块/无假终局',
    w9FakeBtns === 0 && w9PanelBtns === 1 && (await page.locator('#howto-panel .howto-close-btn').count()) === 1 && /收起怎么玩/.test(await page.locator('#howto-panel .howto-close-btn').innerText()) && (await page.locator('#terminal-panel').count()) === 0,
    `fake=${w9FakeBtns} btns=${w9PanelBtns}`);
  await auditText(page, 'w9-howto-open');
  await page.screenshot({ path: path.join(outDir, '20-w9-howto-panel.png'), fullPage: true });
  await page.locator('#howto-panel .howto-close-btn').click();
  await page.waitForFunction(() => !document.querySelector('#howto-panel'));
  check('W9 怎么玩：点「收起怎么玩」后面板收起（#howto-panel=0；notice 仍不出现；已读标记仍 \'1\'；不改 state/不阻断入口）',
    (await page.locator('#howto-panel').count()) === 0 && (await page.locator('#firstvisit-notice').count()) === 0 && (await w9Seen()).value === '1' && (await page.locator('.doors .door').count()) === 10,
    `panel=${await page.locator('#howto-panel').count()}`);
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('.doors .door', { timeout: 25000 });
  check('W9 首访提示：读过之后刷新不再提示（notice=0、面板收起、localStorage 标记仍 \'1\'）；顶栏「怎么玩（执国）」仍可再次打开',
    (await page.locator('#firstvisit-notice').count()) === 0 && (await page.locator('#howto-panel').count()) === 0 && (await w9Seen()).value === '1' && (await page.locator('.howto-open-btn').count()) === 1 && /怎么玩（执国）/.test(await page.locator('.howto-open-btn').first().innerText()),
    `seen=${(await w9Seen()).value}`);
  await page.locator('.howto-open-btn').first().click();
  await page.waitForSelector('#howto-panel', { timeout: 15000 });
  const w9Panel1 = await w9PanelText();
  check('W9/W10 怎么玩：已读后仍可从顶栏再次打开（面板出现，文本仍含 不称完整 20 世纪 / 多年入口变体（36 个，30 席）/ 不设统一胜负、单一评分；顶栏按钮变「收起怎么玩」）',
    (await page.locator('#howto-panel').count()) === 1 && w9Panel1.includes('不称完整 20 世纪') && w9Panel1.includes('多年入口变体（36 个，30 席）') && w9Panel1.includes('不设统一胜负、单一评分或线性现代化目标') && /收起怎么玩/.test(await page.locator('.howto-open-btn').first().innerText()),
    w9Panel1.slice(0, 100));
  await page.locator('.howto-open-btn').first().click();
  await page.waitForFunction(() => !document.querySelector('#howto-panel'));
  check('W9 怎么玩：再点顶栏「收起怎么玩」收起面板（toggle；不弹假窗、不阻断；标记仍 \'1\'）',
    (await page.locator('#howto-panel').count()) === 0 && (await w9Seen()).value === '1' && (await page.locator('.doors .door').count()) === 10,
    `panel=${await page.locator('#howto-panel').count()}`);
  // dismiss 路径
  await page.evaluate((k) => { try { localStorage.removeItem(k); } catch { /* ignore */ } }, W9_HOWTO_KEY);
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#firstvisit-notice', { timeout: 15000 });
  const w9NoticeAgain = await w9NoticeText();
  await page.locator('#firstvisit-notice .firstvisit-dismiss-btn').click();
  await page.waitForFunction(() => !document.querySelector('#firstvisit-notice'));
  const w9Seen2 = await w9Seen();
  check('W9 首访提示：「知道了，不再提示」关闭后持久（notice 消失、标记 \'1\'、不打开面板）；清除标记刷新后提示会再次出现（可关闭/可重开，不强制）',
    /第一次来执国/.test(w9NoticeAgain) && (await page.locator('#firstvisit-notice').count()) === 0 && (await page.locator('#howto-panel').count()) === 0 && w9Seen2.value === '1' && (await page.locator('.howto-open-btn').count()) === 1,
    `seen=${w9Seen2.value} noticeAgain=${w9NoticeAgain.slice(0, 40)}`);
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('.doors .door', { timeout: 25000 });
  check('W9 首访提示：dismiss 后刷新不再提示（notice=0、panel=0、标记仍 \'1\'）；顶栏按钮仍在（可再次打开）',
    (await page.locator('#firstvisit-notice').count()) === 0 && (await page.locator('#howto-panel').count()) === 0 && (await w9Seen()).value === '1' && (await page.locator('.howto-open-btn').count()) === 1,
    `seen=${(await w9Seen()).value}`);

  // 22b) 多年入口：W10——30 个多入口席卡面显示“本席可玩入口年”（base + 已落盘变体年）；未落盘年不列按钮、只给事实句
  const w9Multi = (Array.isArray(CANON_SEATS_W9) ? CANON_SEATS_W9 : []).filter((s) => s && Array.isArray(s.entryOptions) && s.entryOptions.length > 1);
  info.w9.multiEntry.expected = w9Multi.map((s) => ({ id: s.id, primary: s.entryYear, variants: (s.entryOptions || []).map((o) => Number(o.year)).filter((y) => y !== Number(s.entryYear)) }));
  const w9MultiBad = [];
  for (const s of w9Multi) {
    const slug = s.id.split('.').pop();
    const primaryLabel = ((s.entryOptions || []).find((o) => Number(o.year) === Number(s.entryYear)) || {}).label || String(s.entryYear);
    const yrs = (VARIANT_YEARS && VARIANT_YEARS[s.id]) ? VARIANT_YEARS[s.id] : [];
    const expectPlayable = yrs.filter((x) => x.playable);
    const expectVariant = expectPlayable.filter((x) => x.kind === 'variant');
    const expectPending = yrs.filter((x) => x.kind === 'variant' && !x.playable);
    const expectVarLabels = expectVariant.map((x) => x.label || w10Short(x.year));
    const expectPendLabels = expectPending.map((x) => x.label || w10Short(x.year));
    await page.goto(baseUrl + '#/card/' + encodeURIComponent(s.id), { waitUntil: 'load' });
    await page.waitForSelector('.card-view .page-title', { timeout: 20000 });
    const factEl = page.locator('.card-view .entry-years-fact');
    const factTxt = (await factEl.count()) ? (await factEl.first().innerText()).replace(/\s+/g, ' ') : '';
    const segs = await page.locator('.card-view .seg-row .seg').evaluateAll((els) => els.map((e) => ({ year: e.getAttribute('data-entry-year'), variant: e.getAttribute('data-variant'), playable: e.getAttribute('data-playable'), text: (e.textContent || '').replace(/\s+/g, ' ').trim() })));
    const playSegs = segs.filter((x) => x.variant === '1');
    const btnEnter = await page.locator('.card-view .btn-enter').count();
    const fakeBtns = await page.locator('.card-view .entry-years-fact button, .card-view .variant-enter-btn, .card-view .btn-enter-variant, .card-view [data-variant-enter]').count();
    const okFact = (await factEl.count()) === 1 && factTxt.includes('本席可玩入口年：') && factTxt.includes(String(primaryLabel)) && factTxt.includes('base 席位包年')
      && factTxt.includes('独立清单') && factTxt.includes('不造假内容')
      && (expectPending.length
        ? (factTxt.includes('尚未落盘/未通过校验') && expectPendLabels.every((l) => factTxt.includes(l)))
        : (factTxt.includes('均可玩') && !factTxt.includes('尚未落盘/未通过校验') && !factTxt.includes('未实现年')));
    const okVariant = playSegs.length === expectVariant.length && playSegs.every((x) => expectVariant.some((e) => String(e.year) === x.year) && /多年入口变体/.test(x.text))
      && expectVariant.every((e) => playSegs.some((x) => x.year === String(e.year)))
      && segs.length === expectPlayable.length
      && segs.some((x) => x.variant === '0' && x.year === String(s.entryYear))
      && expectPending.every((p) => !segs.some((x) => x.year === String(p.year)))
      && btnEnter === 1 && fakeBtns === 0;
    if (!okFact || !okVariant) w9MultiBad.push({ id: s.id, okFact, okVariant, fact: factTxt.slice(0, 120) });
    check(`W10 多年入口（${slug}）：卡面事实句＝本席可玩入口年：…（base 席位包年 ${primaryLabel} + 已落盘变体年${expectVarLabels.length ? ` ${expectVarLabels.join('、')}` : ''}${expectPending.length ? `；未实现年 ${expectPendLabels.join('、')} 尚未落盘/未通过校验` : '；canonical 全部可玩'}；独立清单、不造假内容）`, okFact, factTxt.slice(0, 200));
    check(`W10 多年入口（${slug}）：可玩入口年按钮＝base 1 + 已落盘变体 ${expectVariant.length}（每个 data-playable="1" 标“多年入口变体”）；未落盘变体年不列按钮（${expectPending.length} 个）；入席按钮 1 个、事实句内无假按钮`, okVariant, `playable=${expectPlayable.length} variantSegs=${playSegs.map((x) => `${x.year}:${x.playable}`).join(',')} pending=${expectPending.map((p) => p.year).join(',') || '无'} enter=${btnEnter} fake=${fakeBtns}`);
  }
  info.w9.multiEntry.issues = w9MultiBad.slice(0, 8).map((b) => b.id);
  check('W9/W10 多年入口汇总：canonical 多 entryOptions 席（30 席）卡面全部显示“本席可玩入口年：…”事实句（base 年 + 已落盘变体年；未落盘年只给事实句、不列按钮、不造假内容）；30 席事实句全部通过',
    w9Multi.length === 30 && w9MultiBad.length === 0, `multi=${w9Multi.length} bad=${w9MultiBad.slice(0, 3).map((b) => b.id).join(',') || '无'}`);
  // 卡面切换入局年：base 年与已落盘变体年各显示各自真实席位包（以 usa 为例；未落盘变体年不列按钮）
  {
    const usaId = 'seat.north-america.british-north-america-usa';
    if (w9Multi.some((s) => s.id === usaId)) {
      await page.goto(baseUrl + '#/card/' + encodeURIComponent(usaId), { waitUntil: 'load' });
      await page.waitForSelector('.card-view .page-title', { timeout: 20000 });
      const primaryPanel = await page.locator('.pack-slot .seat-pack-panel').count();
      const primaryTxt = primaryPanel ? (await page.locator('.pack-slot .seat-pack-panel').first().innerText()).replace(/\s+/g, ' ') : '';
      const usaYrs = (VARIANT_YEARS && VARIANT_YEARS[usaId]) ? VARIANT_YEARS[usaId] : [];
      const usaVar = usaYrs.filter((x) => x.kind === 'variant' && x.playable);
      const usaPend = usaYrs.filter((x) => x.kind === 'variant' && !x.playable);
      let variantPanel = 0; let variantSlotTxt = ''; let variantFactTxt = ''; let backPanel = 0; let backTxt = '';
      if (usaVar.length) {
        const v0 = usaVar[0];
        await page.locator(`.card-view .seg[data-entry-year="${v0.year}"][data-variant="1"]`).first().click();
        await page.waitForTimeout(150);
        variantPanel = await page.locator('.pack-slot .seat-pack-panel').count();
        variantSlotTxt = (await page.locator('.pack-slot').innerText()).replace(/\s+/g, ' ');
        variantFactTxt = (await page.locator('.card-view .entry-years-fact').first().innerText()).replace(/\s+/g, ' ');
        await page.locator('.card-view .seg[data-entry-year="1607"]').first().click();
        await page.waitForTimeout(150);
        backPanel = await page.locator('.pack-slot .seat-pack-panel').count();
        backTxt = backPanel ? (await page.locator('.pack-slot .seat-pack-panel').first().innerText()).replace(/\s+/g, ' ') : '';
      }
      const usaSegs = await page.locator('.card-view .seg-row .seg').evaluateAll((els) => els.map((e) => ({ year: e.getAttribute('data-entry-year'), text: (e.textContent || '').replace(/\s+/g, ' ').trim() })));
      const pendOk = usaPend.every((p) => !usaSegs.some((x) => x.year === String(p.year)));
      const factOkNow = variantFactTxt.includes('本席可玩入口年：') && (usaPend.length ? variantFactTxt.includes('尚未落盘/未通过校验') : true);
      const okUsa = primaryPanel === 1 && primaryTxt.includes('W2 席位包（试点 · 真实内容）') && usaVar.length >= 1
        && variantPanel === 1 && variantSlotTxt.includes('多年入口变体席位包') && variantSlotTxt.includes(`入局年 ${w10Short(usaVar[0].year)}`) && factOkNow
        && backPanel === 1 && backTxt.includes('W2 席位包（试点 · 真实内容）') && pendOk;
      check(`W10 多年入口（美国卡切换）：默认 1607 显示 base 席位包（W2 席位包（试点 · 真实内容））；点已落盘变体年 ${usaVar.map((v) => w10Short(v.year)).join('、') || '（无）'} → 显示“多年入口变体席位包（真实内容 · 入局年 ${usaVar.length ? w10Short(usaVar[0].year) : '—'}）”，事实句仍为本席可玩入口年；切回 1607 恢复 base 席位包；未落盘变体年不列按钮`,
        okUsa, `primary=${primaryPanel} variant=${variantPanel} back=${backPanel} pend=${usaPend.map((p) => p.year).join(',') || '无'} slot=${variantSlotTxt.slice(0, 80)}`);
    }
  }
  // 局面页：多入口席仍从 canonical 默认年进入（这 3 席默认=base 年）；局面显示同一事实句
  for (const sid of ['seat.north-america.british-north-america-usa', 'seat.inner-asia.liao-jin', 'seat.andes-south-america.brazil']) {
    const s = w9Multi.find((x) => x.id === sid);
    if (!s) continue;
    const slug = sid.split('.').pop();
    const primLabel = ((s.entryOptions || []).find((o) => Number(o.year) === Number(s.entryYear)) || {}).label || String(s.entryYear);
    const ovYrs = (VARIANT_YEARS && VARIANT_YEARS[sid]) ? VARIANT_YEARS[sid] : [];
    const ovPend = ovYrs.filter((x) => x.kind === 'variant' && !x.playable);
    await page.goto(baseUrl + '#/seat/' + encodeURIComponent(sid) + '/overview', { waitUntil: 'load' });
    await page.waitForSelector('.shell-head', { timeout: 25000 });
    await page.waitForSelector('#w3-policies', { timeout: 25000 });
    const ovFact = page.locator('.shell-view.overview .entry-years-fact-overview');
    const ovTxt = (await ovFact.count()) ? (await ovFact.first().innerText()).replace(/\s+/g, ' ') : '';
    const ovState = await readExt20Session();
    check(`W9/W10 多年入口·局面（${slug}）：局面页显示同一事实句（本席可玩入口年：${primLabel}…base 席位包年 + 已落盘变体年${ovPend.length ? '；未实现年 … 尚未落盘/未通过校验' : '；canonical 全部可玩'}）；无“变体可玩”按钮/假入口`,
      (await ovFact.count()) === 1 && ovTxt.includes('本席可玩入口年：') && ovTxt.includes(String(primLabel)) && ovTxt.includes('base 席位包年') && ovTxt.includes('已落盘变体')
      && (ovPend.length ? ovTxt.includes('尚未落盘/未通过校验') : (ovTxt.includes('均可玩') && !ovTxt.includes('未实现年')))
      && (await page.locator('.shell-view.overview [data-variant-enter], .shell-view.overview .variant-enter-btn').count()) === 0,
      ovTxt.slice(0, 150));
    check(`W9/W10 多年入口·局面（${slug}）：从 canonical 默认年入局（state.currentYear=${s.entryYear}、entryYear=${s.entryYear}、terminalYear=1900、seatId 匹配；非变体年，无变体标识）；终年标签为主盘 1900（data-terminal-year=1900 / kind=main），终年块未出现`,
      ovState.ok === true && Number(ovState.year) === Number(s.entryYear) && Number(ovState.entryYear) === Number(s.entryYear) && ovState.terminalYear === 1900 && ovState.seatId === sid && ovState.variantYear === null && (await page.locator('.top-variant-tag').count()) === 0 && (await page.locator('.shell-view.overview .terminal-label-fact').first().getAttribute('data-terminal-year')) === '1900'
      && (await page.locator('.shell-view.overview .terminal-label-fact').first().getAttribute('data-terminal-kind')) === 'main' && (await page.locator('#terminal-panel').count()) === 0,
      `year=${ovState.year} entryYear=${ovState.entryYear} terminal=${ovState.terminalYear} kind=${await page.locator('.shell-view.overview .terminal-label-fact').first().getAttribute('data-terminal-kind')}`);
    info.w9.multiEntry.overview.push({ id: sid, year: ovState.year, terminalYear: ovState.terminalYear });
  }

  // 22c) 终局流程（20c 短程席 south-africa-1994 → 2000，真实按钮“推进一年”约 6 年）
  const w9SaId = 'seat.20c.sub-saharan-africa.south-africa-1994';
  info.w9.terminal.southAfrica = { seatId: w9SaId, advances: 0 };
  await page.goto(baseUrl, { waitUntil: 'load' });
  await page.waitForSelector('#ext20-section', { timeout: 25000 });
  await page.locator(`.ext20-enter-btn[data-seat="${w9SaId}"]`).click();
  await page.waitForSelector('.shell-head', { timeout: 30000 });
  await page.waitForSelector('#w3-policies', { timeout: 25000 });
  await page.waitForSelector('#w4-legacy', { timeout: 25000 });
  const sa0 = await readExt20Session();
  const saLabel = page.locator('.shell-view.overview .terminal-label-fact');
  const saLabelTxt = (await saLabel.count()) ? (await saLabel.first().innerText()).replace(/\s+/g, ' ') : '';
  check('W9 终局（20c·入局未到终年）：1994 入局时局面不显示终年块（#terminal-panel=0）；显示终年标签“20 世纪扩展终年 2000（EXT20；20c 独立清单；主盘 1900 终年不动）· 当前年 公元 1994 年 / 终年 2000（未到终年）”',
    sa0.ok && String(sa0.year) === '1994' && sa0.terminalYear === 2000 && sa0.status === 'active' && (await page.locator('#terminal-panel').count()) === 0 && (await saLabel.count()) === 1
    && saLabelTxt.includes('20 世纪扩展终年 2000') && saLabelTxt.includes('20c 独立清单') && saLabelTxt.includes('主盘 1900 终年不动') && saLabelTxt.includes('未到终年') && (await saLabel.first().getAttribute('data-terminal-year')) === '2000' && (await saLabel.first().getAttribute('data-terminal-kind')) === 'ext20',
    `year=${sa0.year} label=${saLabelTxt.slice(0, 140)}`);
  let w9SaAdv = 0; const w9SaTrace = [];
  for (let i = 0; i < 8; i += 1) {
    const cur = await readExt20Session();
    if (!cur.ok || cur.status === 'terminal' || Number(cur.year) >= 2000) break;
    const advBtn = page.locator('#w1-rules .advance-actions .btn', { hasText: '推进一年' });
    if (!(await advBtn.count()) || await advBtn.first().isDisabled()) break;
    await advBtn.first().click();
    await page.waitForSelector('#w1-rules .advance-result:not([hidden])', { timeout: 15000 });
    await page.waitForTimeout(140);
    w9SaAdv += 1;
    const sNow = await readExt20Session();
    w9SaTrace.push({ n: w9SaAdv, year: sNow.year, status: sNow.status, ended: sNow.endedReason, ending: sNow.endingDeclared ? `${sNow.endingKind}${sNow.endingAuto ? '/auto' : ''}${sNow.failureConditionId ? `/${sNow.failureConditionId}` : ''}@${sNow.endingYear}` : null });
  }
  const sa1 = await readExt20Session();
  info.w9.terminal.southAfrica.advances = w9SaAdv;
  info.w9.terminal.southAfrica.trace = w9SaTrace;
  info.w9.terminal.southAfrica.state = { year: sa1.year, status: sa1.status, endedReason: sa1.endedReason, terminalYear: sa1.terminalYear, extension: sa1.extension, endingDeclared: sa1.endingDeclared, endingKind: sa1.endingKind, endingAuto: sa1.endingAuto, failureKind: sa1.failureKind, failureConditionId: sa1.failureConditionId, endingYear: sa1.endingYear };
  check(`W9 终局（20c·2000）：真实点“推进一年”${w9SaAdv} 次走到终年（year=2000 · status=terminal · ended.reason=terminal_year · terminalYear=2000 · extension=20c；期间真实引擎自动失败结局若发生则如实保留，不隐藏）`,
    sa1.ok === true && String(sa1.year) === '2000' && sa1.status === 'terminal' && sa1.endedReason === 'terminal_year' && sa1.terminalYear === 2000 && sa1.extension === '20c' && w9SaAdv >= 6 && w9SaAdv <= 8,
    `adv=${w9SaAdv} year=${sa1.year} status=${sa1.status} ended=${sa1.endedReason} ending=${sa1.endingDeclared ? `${sa1.endingKind}${sa1.endingAuto ? '/auto' : ''}/${sa1.failureConditionId}@${sa1.endingYear}` : '未声明'}`);
  const saClock = (await page.locator('.shell-clock').innerText()).replace(/\s+/g, ' ');
  check('W9 终局（20c·壳）：壳时钟显示公元 2000 年 + EXT20 扩展年代档（1914–2000；主盘 1900 终年不动）；顶栏 20 世纪扩展 · EXT20 · 1914–2000 标签在',
    saClock.includes('公元 2000 年') && saClock.includes('EXT20 · 20 世纪（完整设计扩展包）') && saClock.includes('1914–2000（包内节点；主盘终年 1900 不动）') && (await page.locator('.top-ext20-tag').count()) === 1,
    saClock.slice(0, 180));
  const saPanel = page.locator('#terminal-panel');
  const saPanelTxt = (await saPanel.count()) ? (await saPanel.first().innerText()).replace(/\s+/g, ' ') : '';
  check('W9 终局（20c·时间轴终点事实）：局面出现 #terminal-panel（data-terminal-year=2000 / data-terminal-kind=ext20）；标题“时间轴终点（2000）· 20 世纪扩展终年（EXT20）”；含“主盘 1900 终年不动”“不再前进”“state.status=terminal”“ended.reason=terminal_year”“推进一年 / 推进一拍按钮禁用”；不含“时间轴终点（1900）”',
    (await saPanel.count()) === 1 && (await saPanel.first().getAttribute('data-terminal-year')) === '2000' && (await saPanel.first().getAttribute('data-terminal-kind')) === 'ext20'
    && saPanelTxt.includes('时间轴终点（2000）') && saPanelTxt.includes('20 世纪扩展终年（EXT20）') && saPanelTxt.includes('主盘 1900 终年不动') && saPanelTxt.includes('不再前进')
    && saPanelTxt.includes('state.status=terminal') && saPanelTxt.includes('ended.reason=terminal_year') && saPanelTxt.includes('推进一年 / 推进一拍”按钮禁用') && !saPanelTxt.includes('时间轴终点（1900）'),
    saPanelTxt.slice(0, 260));
  const saDims = await page.locator('#terminal-panel .terminal-dim').evaluateAll((els) => els.map((e) => ({ dim: e.getAttribute('data-dim'), title: (e.querySelector('.terminal-dim-title') || {}).textContent || '', text: (e.querySelector('.terminal-dim-text') || {}).textContent || '' })));
  const saDimNames = saDims.map((d) => d.dim);
  check('W9 终局（20c·六维史评）：#terminal-panel 内 evaluateHistory 六维事实全部呈现（production/policies/ideas/goals/consequences/accountability 各 1 个 .terminal-dim；title 含六维标签；text 非空且为真实字段摘要）',
    saDims.length === 6 && ['production', 'policies', 'ideas', 'goals', 'consequences', 'accountability'].every((k) => saDimNames.includes(k)) && saDims.every((d) => d.title.trim().length >= 4 && d.text.trim().length >= 20)
    && /production/.test(saDims[0].title) && /policies/.test(saDims[1].title) && /ideas/.test(saDims[2].title) && /goals/.test(saDims[3].title) && /consequences/.test(saDims[4].title) && /accountability/.test(saDims[5].title),
    saDims.map((d) => `${d.dim}:${d.text.trim().length}`).join(' '));
  const saScope = (await page.locator('#terminal-panel .terminal-history-scope').count()) ? (await page.locator('#terminal-panel .terminal-history-scope').first().innerText()).replace(/\s+/g, ' ') : '';
  check('W9 终局（20c·史评事实行）：显示 evaluateHistory 真实返回概要（席名/当前年 公元 2000 年/入局年 公元 1994 年/已历 6 年/entryPeriod X1994/status terminal/ending 声明状态）；不含评分/总分/排座次元素（无 .terminal-total/.score/[data-score]）',
    /evaluateHistory：/.test(saScope) && /南非 1994/.test(saScope) && /当前年 公元 2000 年/.test(saScope) && /入局年 公元 1994 年/.test(saScope) && /已历 6 年/.test(saScope) && /entryPeriod X1994/.test(saScope) && /status terminal/.test(saScope)
    && (await page.locator('#terminal-panel .terminal-total, #terminal-panel .score, #terminal-panel [data-score]').count()) === 0 && /六维事实/.test(saPanelTxt) && /不合成单一评分/.test(saPanelTxt),
    saScope.slice(0, 220));
  // 推进受限 / 政策与目标只读 / 结局一致性（按真实 state.ending 分支）
  const saAdvBtns = page.locator('#w1-rules .advance-actions .btn');
  const saAdvCount = await saAdvBtns.count();
  const saAdvEnabled = await page.locator('#w1-rules .advance-actions .btn:not([disabled])').count();
  const saAdvFact = (await page.locator('#w1-rules .terminal-advance-fact').count()) ? (await page.locator('#w1-rules .terminal-advance-fact').first().innerText()).replace(/\s+/g, ' ') : '';
  check('W9 终局（20c·推进受限）：#w1-rules 的“推进一年/推进一拍”两个按钮均禁用（可点按钮 0 个、不提供假推进）；显示 .terminal-advance-fact“时间轴终点（2000）· 20 世纪扩展终年（EXT20）…state.status = terminal…不再推进…按钮禁用”',
    saAdvCount === 2 && saAdvEnabled === 0 && saAdvFact.includes('时间轴终点（2000）') && saAdvFact.includes('20 世纪扩展终年（EXT20）') && saAdvFact.includes('state.status = terminal') && saAdvFact.includes('不再推进') && saAdvFact.includes('按钮禁用') && /data-terminal-year="2000"/.test(await page.locator('#w1-rules .terminal-advance-fact').first().evaluate((el) => el.outerHTML).catch(() => '')),
    `btns=${saAdvCount} enabled=${saAdvEnabled} fact=${saAdvFact.slice(0, 140)}`);
  const saPolAdopt = await page.locator('#w3-policies .policy-adopt-btn, #w3-policies .policy-revoke-btn').count();
  const saPolNotice = (await page.locator('#w3-policies .policy-terminal-fact').count()) ? (await page.locator('#w3-policies .policy-terminal-fact').first().innerText()).replace(/\s+/g, ' ') : '';
  check('W9 终局（20c·政策只读）：无政策采纳按钮/无撤销按钮（0 个；引擎终局后可议为 0、界面不再提供采纳）；#w3-policies 显示终局事实（时间轴终点（2000）· 20 世纪扩展终年（EXT20）…state.status = terminal…可议政策为 0 个…不再提供政策采纳与撤销按钮）；在行条款/已撤销事实折叠仍在',
    saPolAdopt === 0 && saPolNotice.includes('时间轴终点（2000）') && saPolNotice.includes('20 世纪扩展终年（EXT20）') && saPolNotice.includes('state.status = terminal') && saPolNotice.includes('可议政策为 0 个') && saPolNotice.includes('不再提供政策采纳与撤销按钮') && (await page.locator('#w5-inforce').count()) === 1,
    `adopt=${saPolAdopt} notice=${saPolNotice.slice(0, 150)}`);
  const saGoalBtns = await page.locator('#w4-goals .goal-interpret-btn, #w4-goals .goal-deviate-btn, #w4-goals .goal-reassign-btn, #w4-goals .goal-input').count();
  const saGoalFact = (await page.locator('#w4-goals .goal-terminal-fact').count()) ? (await page.locator('#w4-goals .goal-terminal-fact').first().innerText()).replace(/\s+/g, ' ') : '';
  check('W9 终局（20c·目标只读）：无目标动作按钮/输入（解释/偏离/改派均 0 个）；#w4-goals 显示终局事实（时间轴终点（2000）· 20 世纪扩展终年（EXT20）…state.status = terminal…不提供目标解释/偏离/改派按钮）；目标事实仍可读（.goal-item ≥1）',
    saGoalBtns === 0 && saGoalFact.includes('时间轴终点（2000）') && saGoalFact.includes('state.status = terminal') && saGoalFact.includes('不提供目标解释/偏离/改派按钮') && (await page.locator('#w4-goals .goal-item').count()) >= 1,
    `goalBtns=${saGoalBtns} fact=${saGoalFact.slice(0, 120)}`);
  if (sa1.endingDeclared) {
    const saEndTxt = (await page.locator('#terminal-panel .terminal-ending').count()) ? (await page.locator('#terminal-panel .terminal-ending').first().innerText()).replace(/\s+/g, ' ') : '';
    const saLegacyTxt = (await page.locator('#w4-legacy').innerText()).replace(/\s+/g, ' ');
    check(`W9 终局（20c·结局/退席一致性，真实分支：ending 已声明 ${sa1.endingKind}${sa1.endingAuto ? '/auto' : ''}@${sa1.endingYear}）：终局块显示“引擎结局事实…已声明结束（kind=…）…${sa1.endingAuto ? '自动判定（auto=true' : ''}”；已结束 → 不提供退席/声明结局按钮（.legacy-retire-btn=0 / .legacy-declare-toggle=0），legacy 显示 ended 事实且时钟说明为“不再推进”；本席无 outgoing 20c 边 → “当前没有从本席出发的继任候选”事实、无继任按钮`,
      saEndTxt.includes('引擎结局事实') && saEndTxt.includes('已声明结束') && saEndTxt.includes(`kind=${sa1.endingKind}`) && (!sa1.endingAuto || saEndTxt.includes('自动判定（auto=true'))
      && saEndTxt.includes('本席已结束') && (await page.locator('#w4-legacy .legacy-retire-btn').count()) === 0 && (await page.locator('#w4-legacy .legacy-declare-toggle').count()) === 0
      && (await page.locator('#w4-legacy .legacy-ended-fact').count()) === 1 && /已到时间轴终点（terminal），时钟不再推进/.test(saLegacyTxt)
      && (await page.locator('#w4-legacy .successor-btn').count()) === 0 && /当前没有从本席出发的继任候选/.test(saLegacyTxt),
      `ending=${sa1.endingKind}/${sa1.endingAuto}/${sa1.endingYear} end=${saEndTxt.slice(0, 120)}`);
  } else {
    const saEndTxt = (await page.locator('#terminal-panel .terminal-ending').count()) ? (await page.locator('#terminal-panel .terminal-ending').first().innerText()).replace(/\s+/g, ' ') : '';
    check('W9 终局（20c·结局/退席一致性，真实分支：ending 未声明）：终局块显示“state.ending 尚未声明…仍可在史评·继任面板退席或声明结局…继任需先结束本席”；legacy 仍提供退席/声明结局按钮（真实内核 API 可用，需确认）；无继任按钮（未结束/无出边事实）',
      saEndTxt.includes('state.ending 尚未声明') && saEndTxt.includes('仍可在「史评·继任」面板主动退席或按已有事实声明结局') && saEndTxt.includes('继任需先结束本席')
      && (await page.locator('#w4-legacy .legacy-retire-btn').count()) === 1 && (await page.locator('#w4-legacy .legacy-declare-toggle').count()) === 1 && (await page.locator('#w4-legacy .successor-btn').count()) === 0,
      saEndTxt.slice(0, 140));
  }
  await auditText(page, 'w9-terminal-sa-2000');
  await page.screenshot({ path: path.join(outDir, '20-w9-terminal-south-africa-2000.png'), fullPage: true });
  // howto 在壳内（局面）同样可打开/收起
  await page.locator('.howto-open-btn').first().click();
  await page.waitForSelector('#howto-panel', { timeout: 15000 });
  const w9ShellHowtoTxt = await w9PanelText();
  check('W9/W10 怎么玩（局面/壳内）：顶栏「怎么玩（执国）」在壳内（20c 终局局面）同样可打开 → #howto-panel 出现在壳内（文本含 不称完整 20 世纪 / 多年入口变体（36 个，30 席）/ 不设统一胜负）；不阻断终局块/面板；再点「收起怎么玩」收起',
    (await page.locator('#howto-panel').count()) === 1 && w9ShellHowtoTxt.includes('不称完整 20 世纪') && w9ShellHowtoTxt.includes('多年入口变体（36 个，30 席）') && w9ShellHowtoTxt.includes('不设统一胜负、单一评分或线性现代化目标') && (await page.locator('#terminal-panel').count()) === 1 && /收起怎么玩/.test(await page.locator('.howto-open-btn').first().innerText()),
    w9ShellHowtoTxt.slice(0, 100));
  await page.locator('#howto-panel .howto-close-btn').click();
  await page.waitForFunction(() => !document.querySelector('#howto-panel'));

  // 22d) 终局流程（20c german-1914 → 2000 via 推进一拍；终局无 ending → 退席/声明结局可用 → 声明 kind=terminal → 继任 EXT-SUC-01 可选 → 真实 succeedTo）
  const w9GerId = w8SuccFrom; // seat.20c.europe-mediterranean.german-empire-1914
  const w9WeiId = w8SuccTo;   // seat.20c.europe-mediterranean.weimar-1919
  info.w9.terminal.german = { seatId: w9GerId, to: w9WeiId, periods: 0 };
  await page.goto(baseUrl, { waitUntil: 'load' });
  await page.waitForSelector('#ext20-section', { timeout: 25000 });
  await page.locator(`.ext20-enter-btn[data-seat="${w9GerId}"]`).click();
  await page.waitForSelector('.shell-head', { timeout: 30000 });
  await page.waitForSelector('#w3-policies', { timeout: 25000 });
  await page.waitForSelector('#w4-legacy', { timeout: 25000 });
  const g0 = await readExt20Session();
  check('W9 终局（20c·german-1914 入局）：1914 入局 year=1914/status=active/terminalYear=2000；无终年块；终年标签 2000/ext20（未到终年）',
    g0.ok && String(g0.year) === '1914' && g0.status === 'active' && g0.terminalYear === 2000 && (await page.locator('#terminal-panel').count()) === 0
    && (await page.locator('.shell-view.overview .terminal-label-fact').first().getAttribute('data-terminal-year')) === '2000' && (await page.locator('.shell-view.overview .terminal-label-fact').first().getAttribute('data-terminal-kind')) === 'ext20',
    `year=${g0.year} status=${g0.status}`);
  let w9GerBeat = 0;
  for (let i = 0; i < 26; i += 1) {
    const cur = await readExt20Session();
    if (!cur.ok || cur.status === 'terminal' || Number(cur.year) >= 2000) break;
    const beatBtn = page.locator('#w1-rules .advance-actions .btn', { hasText: '推进一拍' });
    if (!(await beatBtn.count()) || await beatBtn.first().isDisabled()) break;
    await beatBtn.first().click();
    await page.waitForSelector('#w1-rules .advance-result:not([hidden])', { timeout: 15000 });
    await page.waitForTimeout(120);
    w9GerBeat += 1;
  }
  const g1 = await readExt20Session();
  info.w9.terminal.german.periods = w9GerBeat;
  info.w9.terminal.german.state = { year: g1.year, status: g1.status, endedReason: g1.endedReason, terminalYear: g1.terminalYear, endingDeclared: g1.endingDeclared, endingKind: g1.endingKind };
  check(`W9 终局（20c·german-1914→2000，推进一拍 ${w9GerBeat} 次）：真实到终年（year=2000 · status=terminal · ended.reason=terminal_year · terminalYear=2000 · extension=20c）；state.ending 尚未声明（本席无自动失败触发；终局不自动写 ending）`,
    g1.ok === true && String(g1.year) === '2000' && g1.status === 'terminal' && g1.endedReason === 'terminal_year' && g1.terminalYear === 2000 && g1.extension === '20c' && g1.endingDeclared === false && w9GerBeat >= 10,
    `beats=${w9GerBeat} year=${g1.year} status=${g1.status} ended=${g1.endedReason} endingDeclared=${g1.endingDeclared}`);
  const gPanelTxt = (await page.locator('#terminal-panel').count()) ? (await page.locator('#terminal-panel').first().innerText()).replace(/\s+/g, ' ') : '';
  check('W9 终局（20c·german-2000 终局块）：#terminal-panel（2000/ext20）显示“时间轴终点（2000）· 20 世纪扩展终年（EXT20）…主盘 1900 终年不动…state.status=terminal…ended.reason=terminal_year…不再前进”；ending 未声明白话“state.ending 尚未声明…仍可在史评·继任面板退席或按已有事实声明结局…继任需先结束本席”',
    (await page.locator('#terminal-panel').count()) === 1 && gPanelTxt.includes('时间轴终点（2000）') && gPanelTxt.includes('20 世纪扩展终年（EXT20）') && gPanelTxt.includes('主盘 1900 终年不动') && gPanelTxt.includes('ended.reason=terminal_year') && gPanelTxt.includes('不再前进')
    && gPanelTxt.includes('state.ending 尚未声明') && gPanelTxt.includes('仍可在「史评·继任」面板主动退席或按已有事实声明结局') && gPanelTxt.includes('继任需先结束本席'),
    gPanelTxt.slice(0, 240));
  const gDims = await page.locator('#terminal-panel .terminal-dim').count();
  const gDimTexts = await page.locator('#terminal-panel .terminal-dim-text').evaluateAll((els) => els.map((e) => (e.textContent || '').trim().length));
  const gScope = (await page.locator('#terminal-panel .terminal-history-scope').count()) ? (await page.locator('#terminal-panel .terminal-history-scope').first().innerText()).replace(/\s+/g, ' ') : '';
  check('W9 终局（20c·german-2000 六维史评）：.terminal-dim=6 且文本均非空；evaluateHistory 概要含 当前年 公元 2000 年/入局年 公元 1914 年/已历 86 年/status terminal/ending 未声明；无评分/总分/排座次元素',
    gDims === 6 && gDimTexts.length === 6 && gDimTexts.every((n) => n >= 20) && /evaluateHistory：/.test(gScope) && /当前年 公元 2000 年/.test(gScope) && /入局年 公元 1914 年/.test(gScope) && /已历 86 年/.test(gScope) && /status terminal/.test(gScope) && /ending 未声明/.test(gScope) && (await page.locator('#terminal-panel .terminal-total, #terminal-panel .score, #terminal-panel [data-score]').count()) === 0,
    `dims=${gDims} scope=${gScope.slice(0, 180)}`);
  check('W9 终局（20c·german-2000 只读）：推进按钮全部禁用（#w1-rules .advance-actions .btn:not([disabled])=0）、.terminal-advance-fact 在；政策采纳/撤销 0 个 + .policy-terminal-fact 在；目标动作按钮/输入 0 个 + .goal-terminal-fact 在（终局只读；不造假动作）',
    (await page.locator('#w1-rules .advance-actions .btn').count()) === 2 && (await page.locator('#w1-rules .advance-actions .btn:not([disabled])').count()) === 0 && (await page.locator('#w1-rules .terminal-advance-fact').count()) === 1
    && (await page.locator('#w3-policies .policy-adopt-btn, #w3-policies .policy-revoke-btn').count()) === 0 && (await page.locator('#w3-policies .policy-terminal-fact').count()) === 1
    && (await page.locator('#w4-goals .goal-interpret-btn, #w4-goals .goal-deviate-btn, #w4-goals .goal-reassign-btn, #w4-goals .goal-input').count()) === 0 && (await page.locator('#w4-goals .goal-terminal-fact').count()) === 1,
    `advEnabled=${await page.locator('#w1-rules .advance-actions .btn:not([disabled])').count()}`);
  const gLegacyTxt = (await page.locator('#w4-legacy').innerText()).replace(/\s+/g, ' ');
  const gSuccItem = page.locator(`#w4-legacy .successor-item[data-to="${w9WeiId}"]`);
  check('W9 终局（20c·german-2000 退席/声明结局可用）：.legacy-retire-btn=1 与 .legacy-declare-toggle=1（未结束 → 真实 API 可退席/声明结局，需确认）；legacy 显示 .terminal-fact-line（时间轴终点（2000）· 20 世纪扩展终年（EXT20））且说明“已到时间轴终点（terminal）后时钟不再推进”',
    (await page.locator('#w4-legacy .legacy-retire-btn').count()) === 1 && (await page.locator('#w4-legacy .legacy-declare-toggle').count()) === 1 && (await page.locator('#w4-legacy .terminal-fact-line').count()) === 1
    && (await page.locator('#w4-legacy .terminal-fact-line').first().getAttribute('data-terminal-year')) === '2000' && gLegacyTxt.includes('时间轴终点（2000）') && gLegacyTxt.includes('20 世纪扩展终年（EXT20）') && gLegacyTxt.includes('已到时间轴终点（terminal）后时钟不再推进'),
    `retire=${await page.locator('#w4-legacy .legacy-retire-btn').count()} declare=${await page.locator('#w4-legacy .legacy-declare-toggle').count()}`);
  const gSuccTxt0 = (await gSuccItem.count()) ? (await gSuccItem.first().innerText()).replace(/\s+/g, ' ') : '';
  check('W9 终局（20c·german-2000 继任候选只列事实）：EXT-SUC-01（魏玛德国 1919）候选在、data-selectable="0"（未结束 → seat_not_ended）、无“继任到此席”按钮（.successor-btn=0）；文本含 20c 扩展边/EXT-SUC-01/本席尚未结束（不造假可选）',
    (await gSuccItem.count()) === 1 && (await gSuccItem.first().getAttribute('data-selectable')) === '0' && (await page.locator('#w4-legacy .successor-btn').count()) === 0
    && /EXT-SUC-01/.test(gSuccTxt0) && /20c 扩展边/.test(gSuccTxt0) && /seat_not_ended|本席尚未结束/.test(gSuccTxt0),
    gSuccTxt0.slice(0, 200));
  // 声明结局 kind=terminal（真实 declareEnding，需确认 + 非 retire 需理由）
  await page.locator('#w4-legacy .legacy-declare-toggle').click();
  await page.waitForSelector('#w4-legacy .legacy-confirm[data-kind="declare"]', { timeout: 10000 });
  const kindOpts = await page.locator('#w4-legacy .legacy-kind-select option').evaluateAll((els) => els.map((e) => e.value));
  await page.locator('#w4-legacy .legacy-kind-select').selectOption('terminal');
  await page.locator('#w4-legacy .legacy-reason-input').fill('时间轴终点 2000：按终年事实声明结局（W9 smoke）');
  await page.locator('#w4-legacy .legacy-confirm-yes').click();
  await page.waitForSelector('#w4-legacy .legacy-result-ending.is-ok', { timeout: 15000 });
  await page.waitForTimeout(150);
  const g2 = await readExt20Session();
  const g2Result = (await page.locator('#w4-legacy .legacy-result-ending.is-ok').first().innerText()).replace(/\s+/g, ' ');
  info.w9.terminal.german.declared = { kind: g2.endingKind, status: g2.status, year: g2.year, result: g2Result.slice(0, 200) };
  check('W9 终局（20c·german-2000 声明结局 kind=terminal）：退席/声明确认块下拉含 retire/failure/collapse/conquest/terminal/other；真实 declareEnding({kind:\'terminal\', reason}) → .legacy-result-ending.is-ok（已声明结局…kind=terminal…）；state.ending.declared=true · kind=terminal · year=2000；仍 status=terminal',
    kindOpts.includes('terminal') && kindOpts.includes('retire') && ['retire', 'failure', 'collapse', 'conquest', 'terminal', 'other'].every((k) => kindOpts.includes(k))
    && /已声明结局/.test(g2Result) && /terminal/.test(g2Result) && /时间轴终点 2000/.test(g2Result)
    && g2.endingDeclared === true && g2.endingKind === 'terminal' && g2.status === 'terminal' && String(g2.year) === '2000' && String(g2.endingYear) === '2000',
    `kind=${g2.endingKind} declared=${g2.endingDeclared} result=${g2Result.slice(0, 140)}`);
  const gAfterTxt = (await page.locator('#terminal-panel .terminal-ending').count()) ? (await page.locator('#terminal-panel .terminal-ending').first().innerText()).replace(/\s+/g, ' ') : '';
  const gSuccItem2 = page.locator(`#w4-legacy .successor-item[data-to="${w9WeiId}"]`);
  const gSuccBtn = page.locator(`#w4-legacy .successor-btn[data-to="${w9WeiId}"]`);
  check('W9 终局（20c·声明终年后）：终局块 .terminal-ending 变为“引擎结局事实…已声明结束（kind=terminal…）…本席已结束…不再提供退席/声明结局按钮”；legacy 退席/声明按钮消失（0/0）＋ ended 事实（时钟不再推进）；EXT-SUC-01 候选变为 data-selectable="1" 并出现 1 个“继任到此席”按钮（目标 weimar-1919 匹配入局年 1919；终年 2000 ≥ 边年 1919）',
    gAfterTxt.includes('引擎结局事实') && gAfterTxt.includes('已声明结束') && gAfterTxt.includes('kind=terminal') && gAfterTxt.includes('本席已结束')
    && (await page.locator('#w4-legacy .legacy-retire-btn').count()) === 0 && (await page.locator('#w4-legacy .legacy-declare-toggle').count()) === 0 && (await page.locator('#w4-legacy .legacy-ended-fact').count()) === 1
    && (await gSuccItem2.count()) === 1 && (await gSuccItem2.first().getAttribute('data-selectable')) === '1' && (await gSuccBtn.count()) === 1 && /继任到此席/.test(await gSuccBtn.first().innerText()),
    `end=${gAfterTxt.slice(0, 110)} sel=${await gSuccItem2.first().getAttribute('data-selectable')} btn=${await gSuccBtn.count()}`);
  await auditText(page, 'w9-terminal-german-2000');
  await page.screenshot({ path: path.join(outDir, '20b-w9-terminal-german-2000.png'), fullPage: true });
  // 终局 → 继任（真实 succeedTo 20c→20c；新席从 1919 以其内容开新局，不继承旧席资源）
  await gSuccBtn.first().click();
  await page.waitForSelector('#w4-legacy .legacy-result-succession.is-ok', { timeout: 20000 });
  await page.waitForSelector('.shell-head', { timeout: 15000 });
  await page.waitForTimeout(150);
  const g3 = await readExt20Session();
  const g3Hash = await page.evaluate(() => location.hash);
  const g3Result = (await page.locator('#w4-legacy .legacy-result-succession.is-ok').first().innerText()).replace(/\s+/g, ' ');
  const g3Cont = await page.evaluate(() => { try { const o = JSON.parse(localStorage.getItem('zhiguo.v8.w0.session.v1') || 'null'); if (!o || !o.save) return null; const s = JSON.parse(o.save); const st = s && s.state ? s.state : s; return { continuation: st.meta && st.meta.continuation ? st.meta.continuation : null, seatId: st.seat && st.seat.id, year: st.currentYear, status: st.status, endingDeclared: !!(st.ending && st.ending.declared === true) }; } catch { return null; } });
  info.w9.terminal.german.afterSuccession = { seatId: g3.seatId, year: g3.year, status: g3.status, extension: g3.extension, entryPeriod: g3.entryPeriod, terminalYear: g3.terminalYear, hash: g3Hash, continuation: g3Cont && g3Cont.continuation };
  check('W9 终局→继任：终局声明后点“继任到此席”真实 succeedTo（german-2000 → weimar-1919）→ 新会话 seatId=weimar-1919（hash …/weimar-1919/legacy）· extension=20c · centuryExtension=true · entryPeriod=X1919 · terminalYear=2000 · currentYear=1919（active 新局）· endingDeclared=false（旧席 ending 不带到新席）；结果条“已继任…20c 扩展席…EXT20…终年 2000”',
    g3.ok === true && g3Hash === '#/seat/' + w9WeiId + '/legacy' && g3.seatId === w9WeiId && g3.extension === '20c' && g3.centuryExtension === true && g3.entryPeriod === 'X1919' && g3.terminalYear === 2000 && String(g3.year) === '1919' && String(g3.status) === 'active'
    && g3.endingDeclared === false && g3Cont && g3Cont.status === 'active' && g3Cont.endingDeclared === false && /已继任/.test(g3Result) && /20c 扩展席/.test(g3Result) && /EXT20/.test(g3Result) && /终年 2000/.test(g3Result),
    `seat=${g3.seatId} year=${g3.year} status=${g3.status} ep=${g3.entryPeriod} endingDeclared=${g3.endingDeclared}`);
  check('W9 终局→继任：新 state.meta.continuation 记录 fromSeatId=german-1914 · fromYear=2000 · fromEnding.kind=terminal · edgeId=EXT-SUC-01 · toSeatId=weimar-1919 · extension=20c · worldContinues=true · inheritsResources=false（旧席资源不继承；新席从入局年 1919 开新局）',
    Boolean(g3Cont && g3Cont.continuation && g3Cont.continuation.fromSeatId === w9GerId && g3Cont.continuation.toSeatId === w9WeiId && String(g3Cont.continuation.fromYear) === '2000' && g3Cont.continuation.fromEnding && g3Cont.continuation.fromEnding.kind === 'terminal' && g3Cont.continuation.edgeId === 'EXT-SUC-01' && g3Cont.continuation.extension === '20c' && g3Cont.continuation.worldContinues === true && g3Cont.continuation.inheritsResources === false),
    JSON.stringify(g3Cont && g3Cont.continuation && { from: g3Cont.continuation.fromSeatId, fromYear: g3Cont.continuation.fromYear, fromEnding: g3Cont.continuation.fromEnding && g3Cont.continuation.fromEnding.kind, edge: g3Cont.continuation.edgeId, wc: g3Cont.continuation.worldContinues, inh: g3Cont.continuation.inheritsResources }).slice(0, 240));
  await auditText(page, 'w9-succ-after-terminal');
  await page.screenshot({ path: path.join(outDir, '20c-w9-succ-after-terminal.png'), fullPage: true });
  await page.goto(baseUrl + '#/seat/' + encodeURIComponent(w9WeiId) + '/overview', { waitUntil: 'load' });
  await page.waitForSelector('#w3-policies', { timeout: 25000 });
  await page.waitForSelector('.shell-head', { timeout: 15000 });
  const g4 = await readExt20Session();
  const g4Label = page.locator('.shell-view.overview .terminal-label-fact');
  check('W9 终局→继任（新席局面）：weimar-1919 从本机会话恢复（year=1919/status=active/terminalYear=2000/20c）；局面 #terminal-panel=0（未到终年）且终年标签为 2000/ext20（未到终年）——新席不被旧席终年状态污染',
    g4.ok && g4.seatId === w9WeiId && String(g4.year) === '1919' && String(g4.status) === 'active' && g4.terminalYear === 2000 && g4.extension === '20c' && (await page.locator('#terminal-panel').count()) === 0
    && (await g4Label.count()) === 1 && (await g4Label.first().getAttribute('data-terminal-year')) === '2000' && (await g4Label.first().getAttribute('data-terminal-kind')) === 'ext20' && /未到终年/.test((await g4Label.first().innerText()).replace(/\s+/g, ' ')),
    `seat=${g4.seatId} year=${g4.year} status=${g4.status}`);

  // 22e) 主盘 1900 终年标签（不走到终年；late-qing 1861 → 终年 1900）
  if (packSeatIds.includes('seat.east-asia-core.late-qing') && (await enterPackSeat('seat.east-asia-core.late-qing'))) {
    await page.waitForSelector('#w1-rules', { timeout: 20000 });
    const m0 = await readExt20Session();
    const mLabel = page.locator('.shell-view.overview .terminal-label-fact');
    const mLabelTxt = (await mLabel.count()) ? (await mLabel.first().innerText()).replace(/\s+/g, ' ') : '';
    info.w9.terminal.main1900 = { seatId: 'seat.east-asia-core.late-qing', state: { year: m0.year, status: m0.status, terminalYear: m0.terminalYear, bandId: m0.bandId, extension: m0.extension }, label: mLabelTxt.slice(0, 200) };
    check('W9 主盘 1900 终年标签：晚清 1861 局（未到终年）显示 .terminal-label-fact（data-terminal-year=1900 / data-terminal-kind=main）：“终年标签：主盘终年 1900（工业—帝国门槛；20 世纪扩展终年 2000 为独立清单）· 当前年 公元 1861 年 / 终年 1900（未到终年；到终年时显示时间轴终点事实与六维史评）”；无终年块（#terminal-panel=0）',
      m0.ok && String(m0.year) === '1861' && String(m0.status) === 'active' && m0.terminalYear === 1900 && m0.extension !== '20c' && (await mLabel.count()) === 1 && (await mLabel.first().getAttribute('data-terminal-year')) === '1900' && (await mLabel.first().getAttribute('data-terminal-kind')) === 'main'
      && mLabelTxt.includes('终年标签：主盘终年 1900') && mLabelTxt.includes('20 世纪扩展终年 2000 为独立清单') && mLabelTxt.includes('当前年 公元 1861 年') && mLabelTxt.includes('/ 终年 1900') && mLabelTxt.includes('未到终年') && (await page.locator('#terminal-panel').count()) === 0,
      mLabelTxt.slice(0, 200));
    check('W9 主盘 1900 不回归：晚清仍是主盘局（terminalYear=1900 · bandId=B5 · extension 非 20c）；#w1-rules 无 .terminal-advance-fact（未到终年）；推进按钮仍可用（.advance-actions .btn:not([disabled])=2，W1 路径不回归）',
      m0.terminalYear === 1900 && m0.bandId === 'B5' && m0.extension !== '20c' && (await page.locator('#w1-rules .terminal-advance-fact').count()) === 0 && (await page.locator('#w1-rules .advance-actions .btn:not([disabled])').count()) === 2,
      `terminal=${m0.terminalYear} band=${m0.bandId} advEnabled=${await page.locator('#w1-rules .advance-actions .btn:not([disabled])').count()}`);
    check('W9 终年标签区分：主盘席（1900 / main）与 20c 席（2000 / ext20）标签不同且各自正确；主盘 1900 终年不动（20c 2000 为独立清单）',
      (await mLabel.first().getAttribute('data-terminal-year')) === '1900' && (await mLabel.first().getAttribute('data-terminal-kind')) === 'main' && info.w9.terminal.southAfrica.state && info.w9.terminal.southAfrica.state.terminalYear === 2000 && info.w9.terminal.southAfrica.state.extension === '20c' && mLabelTxt.includes('主盘 1900 终年不动') === false && mLabelTxt.includes('主盘终年 1900'),
      `main=${await mLabel.first().getAttribute('data-terminal-year')}/${await mLabel.first().getAttribute('data-terminal-kind')} ext20=2000/ext20`);
    await auditText(page, 'w9-main-1900-label');
    await page.screenshot({ path: path.join(outDir, '20d-w9-main-1900-label.png'), fullPage: true });
  }

  // ---------- 23) W10：多年入口变体（入口/卡面可玩入口年 · 36 变体逐个进入+政策+推进+刷新 · 3 席默认年 · 未落盘缺口 · base/20c 不回归） ----------
  info.w10 = {
    build: { expected: VARIANT_EXPECTED, present: VARIANT_PRESENT_COUNT, skipped: VARIANT_SKIPPED.length, byKey: Object.keys(VARIANT_BY_KEY || {}).length, yearsSeats: Object.keys(VARIANT_YEARS || {}).length, canonicalBasePacks: packSeatIds.length, ext20Present: ext20BuildPresent.length, skippedFiles: (VARIANT_SKIPPED || []).map((s) => ({ file: s && s.file, reason: String((s && s.reason) || '').slice(0, 120) })) },
    lists: { period: 'E8', cards: 0, playableLineCards: 0, sample: [] },
    variantsRun: [], variantBad: [],
    defaults: {}, gap: { pending: 0, sample: [] }, base: {},
  };
  const w10VarKeys = Object.keys(VARIANT_BY_KEY || {}).sort();
  const w10AllYears = Object.values(VARIANT_YEARS || {}).flat();
  const w10Pending = [];
  for (const [sid, list] of Object.entries(VARIANT_YEARS || {})) for (const y of (list || [])) if (y && (y.pending || !y.playable)) w10Pending.push({ seatId: sid, year: y.year });
  info.w10.gap.pending = w10Pending.length; info.w10.gap.sample = w10Pending.slice(0, 8);
  check(`W10 构建：变体独立清单 expected=${VARIANT_EXPECTED}（30 个多入口 canonical 席 × 36 个额外入局年）；present=${VARIANT_PRESENT_COUNT}、VARIANT_BY_KEY=${w10VarKeys.length}、VARIANT_YEARS 覆盖 ${Object.keys(VARIANT_YEARS || {}).length} 席 × 各自 canonical 入局年（base 年 ${w10AllYears.filter((x) => x.kind === 'base').length} 个）`,
    VARIANT_EXPECTED === 36 && Object.keys(VARIANT_YEARS || {}).length === 30 && Object.keys(VARIANT_BY_KEY || {}).length === VARIANT_PRESENT_COUNT && VARIANT_PRESENT_COUNT <= 36 && w10AllYears.filter((x) => x.kind === 'base').length === 30,
    `expected=${VARIANT_EXPECTED} present=${VARIANT_PRESENT_COUNT} keys=${w10VarKeys.length} seats=${Object.keys(VARIANT_YEARS || {}).length} base=${w10AllYears.filter((x) => x.kind === 'base').length}`);
  check(`W10 构建：36 个多年入口变体全部落盘且通过校验（variants ${VARIANT_PRESENT_COUNT}/36；skipped=${VARIANT_SKIPPED.length}；pending=${w10Pending.length}）`,
    VARIANT_EXPECTED === 36 && VARIANT_PRESENT_COUNT === 36 && w10VarKeys.length === 36 && VARIANT_SKIPPED.length === 0 && w10Pending.length === 0,
    `present=${VARIANT_PRESENT_COUNT}/36 skipped=${(VARIANT_SKIPPED || []).map((s) => s && s.file).join(',') || '无'} pending=${w10Pending.map((p) => `${p.seatId}@${p.year}`).join(',') || '无'}`);
  check(`W10 构建计数独立：canonical base 席位包 ${packSeatIds.length}/120、20c ${ext20BuildPresent.length}/20 不回归；变体键不含 seat.20c.*，36 个变体全挂 30 个 canonical 多入口席（不混入 120 / 20c 20 计数）`,
    packSeatIds.length === 120 && ext20BuildPresent.length === 20 && !w10VarKeys.some((k) => k.startsWith('seat.20c.')) && w10VarKeys.every((k) => VARIANT_BY_KEY[k] && VARIANT_YEARS[VARIANT_BY_KEY[k].seatId]),
    `packs=${packSeatIds.length} ext20=${ext20BuildPresent.length} variants=${w10VarKeys.length}`);

  // 23a) 入口年代画卷（E8）：席位卡显示“可玩入口年：…”（多入口席；base 年 + 已落盘变体年；未落盘年只标事实）
  await page.goto(baseUrl, { waitUntil: 'load' });
  await page.waitForSelector('.doors .door', { timeout: 25000 });
  await page.locator('.doors .door[data-period="E8"]').click();
  await page.waitForSelector('.world-scroll .seat-card', { timeout: 20000 });
  const w10Expand = page.locator('.world-scroll .grid-foot .btn');
  if (await w10Expand.count()) { await w10Expand.first().click(); await page.waitForFunction(() => document.querySelectorAll('.world-scroll .seat-card').length > 6, { timeout: 10000 }); }
  const w10Cards = await page.locator('.world-scroll .seat-card').count();
  const w10PyEls = await page.locator('.world-scroll .seat-card .seat-playable-years').evaluateAll((els) => els.map((e) => ({ seat: e.getAttribute('data-seat'), text: (e.textContent || '').replace(/\s+/g, ' ').trim(), hasCard: !!e.closest('.seat-card') })));
  const w10PyOk = w10PyEls.length >= 1 && w10PyEls.every((x) => x.hasCard && /^可玩入口年：/.test(x.text) && /\d/.test(x.text));
  const w10PyAllHaveYears = w10PyEls.every((x) => { const ys = ((VARIANT_YEARS || {})[x.seat] || []).filter((y) => y.playable).map((y) => w10Short(y.year)); return ys.length > 0 && ys.every((y) => x.text.includes(y)); });
  info.w10.lists.cards = w10Cards; info.w10.lists.playableLineCards = w10PyEls.length; info.w10.lists.sample = w10PyEls.slice(0, 5).map((x) => ({ seat: x.seat, text: x.text.slice(0, 110) }));
  check(`W10 入口·年代画卷（E8，${w10Cards} 张卡）：多入口席卡显示“可玩入口年：…”（${w10PyEls.length} 张；列出该席全部可玩年的 short 年；未落盘年标“未实现：…尚未落盘/未通过校验”）；单入口席不显示该行；不造假入口`,
    w10Cards >= 6 && w10PyOk && w10PyAllHaveYears,
    `cards=${w10Cards} lines=${w10PyEls.length} sample=${w10PyEls[0] ? w10PyEls[0].text.slice(0, 100) : '—'}`);
  {
    const usaLine = w10PyEls.find((x) => x.seat === 'seat.north-america.british-north-america-usa');
    const usaPlayable = ((VARIANT_YEARS || {})['seat.north-america.british-north-america-usa'] || []).filter((y) => y.playable).map((y) => w10Short(y.year));
    if (usaLine) {
      check(`W10 入口·年代画卷：美国卡“可玩入口年：”列出 ${usaPlayable.join('、')}（base 1607 + 已落盘变体年 1776/1789…）；未落盘年不出现在可玩列表`,
        usaPlayable.includes('1607') && usaPlayable.every((y) => usaLine.text.includes(y)) && usaLine.text.includes('可玩入口年：'), usaLine.text.slice(0, 130));
    }
    await auditText(page, 'w10-entry-e8');
    await page.screenshot({ path: path.join(outDir, '21-w10-entry-playable-years.png'), fullPage: true });
  }

  // 23b) 36 个变体逐个：卡面选入局年 → 变体包面板 → 真实进入 → state/标识 → 政策采纳（可行即采纳；否则事实句）→ 推进一年 → tickLog/年份
  const W10_RELOAD_KEYS_ALL = ['seat.east-asia-core.tang-song@618', 'seat.west-asia-north-africa.umayyad-abbasid@661', 'seat.europe-mediterranean.prussia-germany@1713', 'seat.europe-mediterranean.rome@-27', 'seat.west-asia-north-africa.ottoman@1789', 'seat.north-america.british-north-america-usa@1789'];
  const W10_RELOAD_KEYS = W10_RELOAD_KEYS_ALL.filter((k) => w10VarKeys.includes(k));
  for (const key of w10VarKeys) {
    const spec = VARIANT_BY_KEY[key];
    const seatId = spec.seatId; const ey = Number(spec.entryYear); const short = w10Short(ey);
    const slug = seatId.split('.').pop();
    const run = { key, seatId, year: ey, short, label: spec.label || '', entryPeriod: spec.entryPeriod || null, ok: false, policy: null, advancedTo: null };
    try {
      await page.goto(baseUrl + '#/card/' + encodeURIComponent(seatId), { waitUntil: 'load' });
      await page.waitForSelector('.card-view .page-title', { timeout: 20000 });
      const seg = page.locator(`.card-view .seg[data-entry-year="${ey}"][data-variant="1"]`).first();
      const segCount = await seg.count();
      const segTxt = segCount ? (await seg.innerText()).replace(/\s+/g, ' ') : '';
      const segOk = segCount === 1 && segTxt.includes('多年入口变体') && (await seg.getAttribute('data-playable')) === '1';
      if (segOk) { await seg.click(); await page.waitForSelector('.pack-slot .seat-pack-panel', { timeout: 15000 }); }
      const panelTxt = (await page.locator('.pack-slot .seat-pack-panel').count()) ? (await page.locator('.pack-slot .seat-pack-panel').first().innerText()).replace(/\s+/g, ' ') : '';
      const panelOk = panelTxt.includes('多年入口变体席位包') && panelTxt.includes(`入局年 ${short}`);
      const factOk = ((await page.locator('.card-view .entry-years-fact').first().innerText()).replace(/\s+/g, ' ')).includes('本席可玩入口年：');
      check(`W10 变体卡面（${slug}@${ey}）：选入局年 ${short}（data-variant="1" data-playable="1"，标“多年入口变体”）→ 显示“多年入口变体席位包（真实内容 · 入局年 ${short}）”；事实句仍为本席可玩入口年`,
        segOk && panelOk && factOk, `seg=${segOk ? segTxt.slice(-24) : '缺失'} panel=${panelOk} fact=${factOk}`);
      run.card = segOk && panelOk && factOk;
      if (key === 'seat.north-america.british-north-america-usa@1776') await page.screenshot({ path: path.join(outDir, '21g-w10-card-usa-1776.png'), fullPage: true });
      await page.locator('.card-view .btn-enter').click();
      await page.waitForSelector('.shell-head', { timeout: 30000 });
      await page.waitForSelector('#w3-policies', { timeout: 25000 });
      await page.waitForSelector('#w4-legacy', { timeout: 25000 });
      const s0 = await readExt20Session();
      const tagTxt = (await page.locator('.top-variant-tag').count()) ? (await page.locator('.top-variant-tag').first().innerText()).replace(/\s+/g, ' ') : '';
      const badgeTxt = (await page.locator('.shell-head .variant-badge').count()) ? (await page.locator('.shell-head .variant-badge').first().innerText()).replace(/\s+/g, ' ') : '';
      const eyebrowTxt = (await page.locator('.shell-head .eyebrow').count()) ? (await page.locator('.shell-head .eyebrow').first().innerText()).replace(/\s+/g, ' ') : '';
      const clockTxt = (await page.locator('.shell-clock').count()) ? (await page.locator('.shell-clock').first().innerText()).replace(/\s+/g, ' ') : '';
      const clockRe = ey < 0 ? new RegExp(`公元前\\s*${-ey}\\s*年`) : new RegExp(`公元\\s*${ey}\\s*年`);
      const stateOk = s0.ok === true && Number(s0.entryYear) === ey && Number(s0.year) === ey && s0.seatId === seatId && s0.rulesEnabled === true && s0.hasContent === true && s0.variantYear === ey && s0.variantFlag === true && s0.extension !== '20c' && s0.centuryExtension !== true && s0.sessionExtension !== '20c';
      const periodOk = !spec.entryPeriod || s0.entryPeriod === spec.entryPeriod;
      const tagOk = tagTxt.includes(`多年入口 · 入局年 ${short}`) && badgeTxt.includes(`多年入口变体 · 入局年 ${short}`) && eyebrowTxt.includes(`入局年 ${short}`) && clockRe.test(clockTxt);
      check(`W10 变体进入（${slug}@${ey}）：真实 createGame（entryYear=${ey}）→ state.entryYear=${ey}/currentYear=${ey}/entryPeriod=${spec.entryPeriod || '—'}/variantYear=${ey}/meta.content.variant=true/rules.enabled=true/hasContent=true/非 20c；顶栏“多年入口 · 入局年 ${short}”、壳徽标“多年入口变体 · 入局年 ${short}”、eyebrow 含“入局年 ${short}”、时钟含年份`,
        stateOk && periodOk && tagOk, `st=${JSON.stringify({ entryYear: s0.entryYear, year: s0.year, entryPeriod: s0.entryPeriod, variantYear: s0.variantYear, flag: s0.variantFlag, rules: s0.rulesEnabled, content: s0.hasContent, ext: s0.extension })} tag=${tagTxt} badge=${badgeTxt} eyebrow=${eyebrowTxt.slice(-30)} clock=${clockTxt.slice(0, 40)}`);
      run.enter = stateOk && periodOk && tagOk;
      if (key === 'seat.europe-mediterranean.rome@-27') await page.screenshot({ path: path.join(outDir, '21f-w10-shell-rome-m27.png'), fullPage: true });
      // 政策：可行项（优先有 execution 块）→ 真实采纳 → 结果/在行条款；无可行项时只给事实句（不造假）
      const nOpts = await page.locator('#w3-policies .policy-item').count();
      const nBtns = await page.locator('#w3-policies .policy-adopt-btn').count();
      if (nBtns > 0) {
        let pick = page.locator('#w3-policies .policy-item[data-execution="1"]').first();
        if (!(await pick.count())) pick = page.locator('#w3-policies .policy-item').first();
        const pName = (await pick.locator('.policy-name').count()) ? (await pick.locator('.policy-name').first().innerText()).trim() : '';
        await pick.locator('.policy-adopt-btn').click();
        await page.waitForSelector('.policy-result', { timeout: 15000 });
        const pRes = (await page.locator('.policy-result').innerText()).replace(/\s+/g, ' ');
        const inForce = await page.locator('#w5-inforce .clause-item[data-status="in_force"]').count();
        const pOk = /已采纳|已经在行/.test(pRes) && /clause\./.test(pRes) && inForce >= 1;
        run.policy = { ok: pOk, name: pName, result: pRes.slice(0, 90), inForce };
        check(`W10 变体政策（${slug}@${ey}）：可行项（${nOpts} 项）真实采纳「${pName.slice(0, 24)}」→ 结果显示已采纳/在行 + clause.id；#w5-inforce 在行条款 ≥1（${inForce} 条）`,
          pOk, pRes.slice(0, 140));
      } else {
        const pTxt = (await page.locator('#w3-policies').innerText()).replace(/\s+/g, ' ');
        const pOk = nOpts === 0 && /没有可议政策/.test(pTxt);
        run.policy = { ok: pOk, none: true };
        check(`W10 变体政策（${slug}@${ey}）：无可行项时给事实句“没有可议政策”、无采纳按钮（不造假）`, pOk, pTxt.slice(0, 140));
      }
      // 推进一年：真实点击 → 时钟/年份 +1、tickLog 增加、status 仍 active
      const advBtn = page.locator('#w1-rules .advance-actions .btn', { hasText: '推进一年' });
      const advCount = await advBtn.count();
      if (advCount > 0 && !(await advBtn.first().isDisabled())) {
        await advBtn.first().click();
        await page.waitForSelector('#w1-rules .advance-result:not([hidden])', { timeout: 15000 });
        await page.waitForTimeout(150);
        const s1 = await readExt20Session();
        const advOk = s1.ok === true && Number(s1.year) === ey + 1 && Number(s1.entryYear) === ey && s1.seatId === seatId && s1.status === 'active' && s1.extension !== '20c' && s1.variantYear === ey && s1.tickLogLen > s0.tickLogLen;
        run.advancedTo = s1.year; run.tickLog = { before: s0.tickLogLen, after: s1.tickLogLen };
        check(`W10 变体推进（${slug}@${ey}）：点“推进一年”→ currentYear=${ey + 1}（入局年仍 ${ey}）、status=active、tickLog ${s0.tickLogLen}→${s1.tickLogLen} 条、extension 非 20c`,
          advOk, `year=${s1.year} entryYear=${s1.entryYear} status=${s1.status} tick=${s0.tickLogLen}→${s1.tickLogLen} ext=${s1.extension}`);
        run.advance = advOk;
      } else {
        check(`W10 变体推进（${slug}@${ey}）：找到可用“推进一年”按钮`, false, `advCount=${advCount}`);
        run.advance = false;
      }
      await auditText(page, `w10-variant-${slug}@${ey}`);
      // 样本刷新恢复（3 席默认年 + rome@-27、ottoman@1789、usa@1789 已落盘者）：reload 后等壳/面板 → state 恢复（entryYear、year=advanced、variant 标识、顶栏标签）
      if (W10_RELOAD_KEYS.includes(key)) {
        await page.reload({ waitUntil: 'load' });
        await page.waitForSelector('.shell-head', { timeout: 30000 });
        await page.waitForSelector('#w3-policies', { timeout: 25000 });
        const s2 = await readExt20Session();
        const tag2 = (await page.locator('.top-variant-tag').count()) ? (await page.locator('.top-variant-tag').first().innerText()).replace(/\s+/g, ' ') : '';
        const badge2 = (await page.locator('.shell-head .variant-badge').count()) ? (await page.locator('.shell-head .variant-badge').first().innerText()).replace(/\s+/g, ' ') : '';
        const reloadOk = s2.ok === true && Number(s2.entryYear) === ey && Number(s2.year) === ey + 1 && s2.seatId === seatId && s2.variantYear === ey && s2.variantFlag === true && s2.status === 'active' && tag2.includes(`多年入口 · 入局年 ${short}`) && badge2.includes(`多年入口变体 · 入局年 ${short}`);
        run.reloadOk = reloadOk;
        check(`W10 变体刷新恢复（${slug}@${ey}）：reload 后 state 从本机会话恢复（entryYear=${ey}、currentYear=${ey + 1}、variantYear=${ey}、variant=true、status=active）；顶栏“多年入口 · 入局年 ${short}”、壳徽标仍在`,
          reloadOk, `entryYear=${s2.entryYear} year=${s2.year} variantYear=${s2.variantYear} status=${s2.status} tag=${tag2}`);
      }
      run.ok = Boolean(run.card && run.enter && run.policy && run.policy.ok && run.advance);
      info.w10.variantsRun.push(run);
      if (!run.ok) info.w10.variantBad.push(key);
    } catch (e) {
      run.error = String(e && e.message ? e.message : e).split('\n')[0].slice(0, 160);
      info.w10.variantsRun.push(run);
      info.w10.variantBad.push(key);
      check(`W10 变体流程（${slug}@${ey}）：进入/政策/推进/刷新全流程无异常`, false, run.error);
    }
  }
  check(`W10 变体逐个进入/政策/推进：${info.w10.variantsRun.filter((r) => r.ok).length}/${w10VarKeys.length} 个已落盘变体全部通过（卡面选择→变体包面板→真实进入→state/标识→政策→推进一年；失败=${info.w10.variantBad.join(',') || '无'}）`,
    w10VarKeys.length > 0 && info.w10.variantBad.length === 0 && info.w10.variantsRun.length === w10VarKeys.length && info.w10.variantsRun.every((r) => r.ok), `run=${info.w10.variantsRun.filter((r) => r.ok).length}/${w10VarKeys.length} keys=${w10VarKeys.length}`);
  const w10Reloads = info.w10.variantsRun.filter((r) => r.reloadOk === true).length;
  check(`W10 变体样本刷新恢复：已落盘样本（3 席默认年 + rome@-27、ottoman@1789、usa@1789）${w10Reloads}/${W10_RELOAD_KEYS.length} 刷新后 state 恢复且顶栏变体标识仍在`,
    w10Reloads === W10_RELOAD_KEYS.length && w10Reloads >= 3, `reloads=${w10Reloads}/${W10_RELOAD_KEYS.length} keys=${W10_RELOAD_KEYS.join(',')}`);

  // 23c) 3 席默认年（canonical 默认年 ≠ base pack 年）：tang-song@618、umayyad-abbasid@661、prussia-germany@1713
  const w10Defaults = [
    { seatId: 'seat.east-asia-core.tang-song', year: 618, shot: '21b-w10-card-tang-618.png', shellShot: '21e-w10-shell-tang-618.png' },
    { seatId: 'seat.west-asia-north-africa.umayyad-abbasid', year: 661, shot: '21c-w10-card-umayyad-661.png' },
    { seatId: 'seat.europe-mediterranean.prussia-germany', year: 1713, shot: '21d-w10-card-prussia-1713.png' },
  ];
  for (const d of w10Defaults) {
    const key = `${d.seatId}@${d.year}`;
    const spec = VARIANT_BY_KEY[key] || null;
    const short = w10Short(d.year);
    const slug = d.seatId.split('.').pop();
    await page.goto(baseUrl + '#/card/' + encodeURIComponent(d.seatId), { waitUntil: 'load' });
    await page.waitForSelector('.card-view .page-title', { timeout: 20000 });
    const activeSeg = page.locator('.card-view .seg.is-active');
    const activeCount = await activeSeg.count();
    const activeTxt = activeCount ? (await activeSeg.first().innerText()).replace(/\s+/g, ' ') : '';
    const activeYear = activeCount ? await activeSeg.first().getAttribute('data-entry-year') : null;
    const activeVariant = activeCount ? await activeSeg.first().getAttribute('data-variant') : null;
    const panelCount = await page.locator('.pack-slot .seat-pack-panel').count();
    const panelTxt = panelCount ? (await page.locator('.pack-slot .seat-pack-panel').first().innerText()).replace(/\s+/g, ' ') : '';
    const slotTxt = (await page.locator('.pack-slot').innerText()).replace(/\s+/g, ' ');
    const errBanner = await page.locator('.card-view .engine-banner').count();
    const defCardOk = Boolean(spec) && activeYear === String(d.year) && activeVariant === '1' && activeTxt.includes('多年入口变体') && panelCount === 1 && panelTxt.includes('多年入口变体席位包') && panelTxt.includes(`入局年 ${short}`) && errBanner === 0 && (await page.locator('.card-view .btn-enter').count()) === 1;
    info.w10.defaults[slug] = { year: d.year, activeYear, activeVariant, panel: panelCount, defCardOk };
    check(`W10 三席默认年（${slug}）：打开处境卡默认选中 canonical 默认年 ${short}（.seg.is-active[data-entry-year="${d.year}"][data-variant="1"]，标“多年入口变体”）→ 直接显示变体包面板（入局年 ${short}）；无错误横幅/缺口占位；入席按钮 1 个`,
      defCardOk, `active=${activeYear}/${activeVariant} panel=${panelCount} slot=${slotTxt.slice(0, 90)}`);
    await auditText(page, `w10-default-card-${slug}`);
    await page.screenshot({ path: path.join(outDir, d.shot), fullPage: true });
    // 真实进入默认年：不点任何 seg，直接 .btn-enter
    await page.locator('.card-view .btn-enter').click();
    await page.waitForSelector('.shell-head', { timeout: 30000 });
    await page.waitForSelector('#w3-policies', { timeout: 25000 });
    await page.waitForSelector('#w4-legacy', { timeout: 25000 });
    const ds0 = await readExt20Session();
    const dTag = (await page.locator('.top-variant-tag').count()) ? (await page.locator('.top-variant-tag').first().innerText()).replace(/\s+/g, ' ') : '';
    const dEyebrow = (await page.locator('.shell-head .eyebrow').count()) ? (await page.locator('.shell-head .eyebrow').first().innerText()).replace(/\s+/g, ' ') : '';
    const dBadge = (await page.locator('.shell-head .variant-badge').count()) ? (await page.locator('.shell-head .variant-badge').first().innerText()).replace(/\s+/g, ' ') : '';
    const dEnterOk = ds0.ok === true && Number(ds0.entryYear) === d.year && Number(ds0.year) === d.year && ds0.seatId === d.seatId && ds0.rulesEnabled === true && ds0.hasContent === true && ds0.variantYear === d.year && ds0.variantFlag === true && (!spec || !spec.entryPeriod || ds0.entryPeriod === spec.entryPeriod) && dTag.includes(`多年入口 · 入局年 ${short}`) && dEyebrow.includes(`入局年 ${short}`) && dBadge.includes(`多年入口变体 · 入局年 ${short}`);
    check(`W10 三席默认年（${slug}）：按默认年 ${short} 真实进入（不点 seg）→ state.entryYear=${d.year}·currentYear=${d.year}·entryPeriod=${spec ? spec.entryPeriod : '—'}·variantYear=${d.year}·rules.enabled·hasContent·非 20c；顶栏/壳徽标/eyebrow 显示“入局年 ${short}”变体标识`,
      dEnterOk, `state=${JSON.stringify({ entryYear: ds0.entryYear, year: ds0.year, entryPeriod: ds0.entryPeriod, variantYear: ds0.variantYear, flag: ds0.variantFlag, rules: ds0.rulesEnabled, content: ds0.hasContent })} tag=${dTag}`);
    // 默认年上也做一次真实推进（政策已在 23b 覆盖，这里验证默认年“推进一年”）
    const dAdv = page.locator('#w1-rules .advance-actions .btn', { hasText: '推进一年' });
    let dAdvOk = false; let dAfter = null;
    if (await dAdv.count() && !(await dAdv.first().isDisabled())) {
      await dAdv.first().click();
      await page.waitForSelector('#w1-rules .advance-result:not([hidden])', { timeout: 15000 });
      await page.waitForTimeout(150);
      dAfter = await readExt20Session();
      dAdvOk = dAfter.ok === true && Number(dAfter.year) === d.year + 1 && Number(dAfter.entryYear) === d.year && dAfter.variantYear === d.year && dAfter.status === 'active';
    }
    check(`W10 三席默认年（${slug}）：默认年按“推进一年”真实推进 → currentYear=${d.year + 1}、入局年仍 ${d.year}、status=active`,
      dAdvOk, dAfter ? `year=${dAfter.year} entryYear=${dAfter.entryYear} status=${dAfter.status}` : 'no advance');
    // 刷新恢复
    await page.reload({ waitUntil: 'load' });
    await page.waitForSelector('.shell-head', { timeout: 30000 });
    await page.waitForSelector('#w3-policies', { timeout: 25000 });
    const ds2 = await readExt20Session();
    const dTag2 = (await page.locator('.top-variant-tag').count()) ? (await page.locator('.top-variant-tag').first().innerText()).replace(/\s+/g, ' ') : '';
    const dReloadOk = ds2.ok === true && Number(ds2.entryYear) === d.year && Number(ds2.year) === d.year + 1 && ds2.seatId === d.seatId && ds2.variantYear === d.year && dTag2.includes(`多年入口 · 入局年 ${short}`);
    check(`W10 三席默认年（${slug}）：刷新恢复 → state 从本机会话恢复（entryYear=${d.year}、currentYear=${d.year + 1}、variantYear=${d.year}）；顶栏“多年入口 · 入局年 ${short}”仍在`,
      dReloadOk, `entryYear=${ds2.entryYear} year=${ds2.year} variantYear=${ds2.variantYear} tag=${dTag2}`);
    info.w10.defaults[slug] = Object.assign(info.w10.defaults[slug] || {}, { enter: dEnterOk, advance: dAdvOk, reload: dReloadOk });
    if (d.shellShot) { await auditText(page, `w10-default-shell-${slug}`); await page.screenshot({ path: path.join(outDir, d.shellShot), fullPage: true }); }
  }

  // 23d) base 年不回归（tang-song：960 为 base 席位包；默认 618 为变体）
  {
    const baseSeat = 'seat.east-asia-core.tang-song';
    await page.goto(baseUrl + '#/card/' + encodeURIComponent(baseSeat), { waitUntil: 'load' });
    await page.waitForSelector('.card-view .page-title', { timeout: 20000 });
    const bSeg = page.locator('.card-view .seg[data-entry-year="960"]').first();
    const bSegCount = await bSeg.count();
    const bSegTxt = bSegCount ? (await bSeg.innerText()).replace(/\s+/g, ' ') : '';
    const bVar = bSegCount ? await bSeg.getAttribute('data-variant') : null;
    if (bSegCount) await bSeg.click();
    await page.waitForTimeout(150);
    const bPanel = (await page.locator('.pack-slot .seat-pack-panel').count()) ? (await page.locator('.pack-slot .seat-pack-panel').first().innerText()).replace(/\s+/g, ' ') : '';
    const bCardOk = bSegCount === 1 && bVar === '0' && bSegTxt.includes('960') && !bSegTxt.includes('多年入口变体') && bPanel.includes('W2 席位包（试点 · 真实内容）') && !bPanel.includes('多年入口变体席位包');
    check('W10 base 年不回归（tang-song）：卡面 960（宋）为 base 年按钮（data-variant="0"，不带“多年入口变体”标注）→ 点选后显示 base 席位包面板“W2 席位包（试点 · 真实内容）”；618 变体不覆盖 base 年',
      bCardOk, `seg=${bSegCount ? `${bVar}:${bSegTxt.slice(0, 20)}` : '缺失'} panel=${bPanel.slice(0, 50)}`);
    await page.locator('.card-view .btn-enter').click();
    await page.waitForSelector('.shell-head', { timeout: 30000 });
    await page.waitForSelector('#w3-policies', { timeout: 25000 });
    const b0 = await readExt20Session();
    const bTag = await page.locator('.top-variant-tag').count();
    const bBadge = await page.locator('.shell-head .variant-badge').count();
    const bEyebrow = (await page.locator('.shell-head .eyebrow').count()) ? (await page.locator('.shell-head .eyebrow').first().innerText()).replace(/\s+/g, ' ') : '';
    const bEnterOk = b0.ok === true && Number(b0.entryYear) === 960 && Number(b0.year) === 960 && b0.seatId === baseSeat && b0.variantYear === null && b0.variantFlag === false && b0.rulesEnabled === true && b0.hasContent === true && bTag === 0 && bBadge === 0 && !bEyebrow.includes('多年入口变体') && bEyebrow.includes('入局年 960');
    check('W10 base 年进入不回归（tang-song@960）：真实进入 base 年 → state.entryYear=960·currentYear=960·variantYear=null·meta.content.variant=false·rules.enabled·hasContent；顶栏无 .top-variant-tag、壳无 .variant-badge（变体标识不污染 base 年）；eyebrow 仅显示“入局年 960”',
      bEnterOk, `st=${JSON.stringify({ entryYear: b0.entryYear, year: b0.year, variantYear: b0.variantYear, flag: b0.variantFlag, rules: b0.rulesEnabled, content: b0.hasContent })} tag=${bTag} badge=${bBadge} eyebrow=${bEyebrow.slice(-30)}`);
    info.w10.base = { card: bCardOk, enter: bEnterOk };
    await auditText(page, 'w10-base-tang-960');
  }

  // 23e) 未落盘/未通过校验变体年：不列按钮、只给事实句（动态：VARIANT_YEARS 的 pending 年）
  if (w10Pending.length) {
    const bySeatP = {};
    for (const p of w10Pending) { (bySeatP[p.seatId] = bySeatP[p.seatId] || []).push(p.year); }
    let gapBad = 0;
    for (const [sid, years] of Object.entries(bySeatP).slice(0, 4)) {
      await page.goto(baseUrl + '#/card/' + encodeURIComponent(sid), { waitUntil: 'load' });
      await page.waitForSelector('.card-view .page-title', { timeout: 20000 });
      const gs = await page.locator('.card-view .seg-row .seg').evaluateAll((els) => els.map((e) => e.getAttribute('data-entry-year')));
      const gf = (await page.locator('.card-view .entry-years-fact').first().innerText()).replace(/\s+/g, ' ');
      const okG = gf.includes('尚未落盘/未通过校验') && gf.includes('未实现年') && years.every((y) => !gs.includes(String(y)));
      if (!okG) gapBad += 1;
      check(`W10 未落盘缺口（${sid.split('.').pop()}）：未落盘/未通过校验变体年 ${years.map(w10Short).join('、')} 不列按钮（.seg[data-entry-year] 中无这些年）→ 卡面事实句含“未实现年…尚未落盘/未通过校验（不列按钮、不造假内容）”；可玩年照常列出`,
        okG, `years=${years.join(',')} segs=${gs.join(',')} fact=${gf.slice(0, 110)}`);
    }
    check('W10 未落盘缺口：全部 pending 变体年不列按钮、只在事实句如实说明（不造假内容）', gapBad === 0, `pending=${w10Pending.length}`);
  } else {
    let gapBad = 0;
    for (const [sid, list] of Object.entries(VARIANT_YEARS || {})) {
      const vlist = (list || []).filter((x) => x.kind === 'variant');
      const canonSeat = (Array.isArray(CANON_SEATS_W9) ? CANON_SEATS_W9 : []).find((s) => s && s.id === sid);
      const canonYears = canonSeat && Array.isArray(canonSeat.entryOptions) ? canonSeat.entryOptions.map((o) => Number(o.year)) : [];
      const playableYears = (list || []).filter((x) => x.playable).map((x) => Number(x.year));
      if (vlist.some((x) => !x.playable) || !canonYears.every((y) => playableYears.includes(y))) gapBad += 1;
    }
    check('W10 未落盘缺口：无——30 个多入口 canonical 席的 canonical 全部入局年（base + 36 变体）均 playable；VARIANT_PRESENT_COUNT=36、pending=0（卡面无“尚未落盘/未通过校验”缺口）',
      gapBad === 0 && VARIANT_PRESENT_COUNT === 36, `gapBad=${gapBad} pending=${w10Pending.length}`);
  }

  await context.close();
} catch (err) {
  pageErrors.push(`SMOKE-EXCEPTION: ${err && err.stack ? err.stack : err}`);
} finally {
  if (browser) await browser.close().catch(() => {});
}

const failed = checks.filter((c) => !c.ok);
const result = {
  url: baseUrl,
  outDir,
  checks: { total: checks.length, passed: checks.length - failed.length, failed: failed.length, failures: failed },
  consoleErrors,
  consoleWarningsCount: consoleWarnings.length,
  pageErrors,
  forbiddenHits,
  info,
};
await fs.writeFile(path.join(outDir, 'smoke-result.json'), JSON.stringify(result, null, 2) + '\n', 'utf8');
console.log(`[ui-smoke] checks ${result.checks.passed}/${result.checks.total}；console errors=${consoleErrors.length}；page errors=${pageErrors.length}；禁词命中=${forbiddenHits.length}`);
if (consoleErrors.length) console.log('[ui-smoke] console errors:', consoleErrors.slice(0, 10));
if (pageErrors.length) console.log('[ui-smoke] page errors:', pageErrors.slice(0, 5));
if (forbiddenHits.length) console.log('[ui-smoke] forbidden hits:', JSON.stringify(forbiddenHits));
console.log(`[ui-smoke] 结果与截图：${outDir}`);
if (failed.length || consoleErrors.length || pageErrors.length || forbiddenHits.length) process.exitCode = 1;
