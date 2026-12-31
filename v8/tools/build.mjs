#!/usr/bin/env node
// v8/tools/build.mjs — 用 esbuild 打包 v8 界面。
// 产物：
//   dist/index.html   单文件离线可打开（内联 JS + CSS；双击 file:// 即可）
//   dist/dev.js       未压缩 bundle（v8/dev.html 用；链接 dist/styles.css）
//   dist/styles.css   样式副本（dev.html 用）
//   dist/build-info.json  构建信息（源是否就绪、大小、canonical 计数）
// canonical / core 尚未落盘时也能构建：自动注入“未就绪”桩，界面显示诚实占位；落盘后重新运行即接入。
import { build } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';

const here = path.dirname(fileURLToPath(import.meta.url));
const v8Dir = path.resolve(here, '..');
const uiDir = path.join(v8Dir, 'src/ui');
const distDir = path.join(v8Dir, 'dist');
const entryFile = path.join(uiDir, 'main.js');
const stylesFile = path.join(uiDir, 'styles.css');
const canonicalIndex = path.join(v8Dir, 'src/content/canonical/index.js');
const coreIndex = path.join(v8Dir, 'src/core/index.js');
const packsAreasDir = path.join(v8Dir, 'src/content/packs/areas');
const packsSeatsDir = path.join(v8Dir, 'src/content/packs/seats');
const manifestFile = path.join(v8Dir, 'src/content/packs/manifest.js');
const generatedPacksFile = path.join(uiDir, 'area-packs.generated.js');
const generatedSeatPacksFile = path.join(uiDir, 'seat-packs.generated.js');
const ext20Root = path.join(v8Dir, 'src/content/extension/20c');
const generatedExt20File = path.join(uiDir, 'ext20-packs.generated.js');
const exists = (p) => fsSync.existsSync(p);

/**
 * W2：生成 `src/ui/seat-packs.generated.js`：只静态导入 `packs/seats/*.js` 中“存在、能 import、能识别为 SEAT_PACK、
 * seat+dossier 通过 validateSeatPackage、可判类型的 objects 通过 validateContent”的试点席位包。
 * 不合格的包跳过并在 build-info 记录（界面显示 W2 缺口），不让坏包拖垮构建。
 */
async function generateSeatPacksModule() {
  let files = [];
  try {
    files = (await fs.readdir(packsSeatsDir)).filter((f) => f.endsWith('.js') && f !== 'index.js').sort();
  } catch { files = []; }
  let validateSeatPackageFn = null;
  let validateSeatPackFn = null;
  let buildSeatBundleFn = null;
  let pickFn = null;
  try {
    const m = await import(`${pathToFileURL(path.join(packsSeatsDir, 'index.js')).href}?build=${Date.now()}`);
    validateSeatPackageFn = typeof m.validateSeatPackage === 'function' ? m.validateSeatPackage : null;
    pickFn = typeof m.pickSeatPackageFromModule === 'function' ? m.pickSeatPackageFromModule : null;
  } catch (err) {
    console.log(`[v8:build] 注意：席位包校验器（packs/seats）暂不可用：${String(err && err.message ? err.message : err).split('\n')[0].slice(0, 120)}`);
  }
  try {
    const sp = await import(`${pathToFileURL(path.join(v8Dir, 'src/content/packs/seat-pack.js')).href}?build=${Date.now()}`);
    validateSeatPackFn = typeof sp.validateSeatPack === 'function' ? sp.validateSeatPack : null;
    buildSeatBundleFn = typeof sp.buildSeatBundle === 'function' ? sp.buildSeatBundle : null;
  } catch (err) {
    console.log(`[v8:build] 注意：W2 seat-pack 校验/bundle 构造器暂不可用（退回 W1 校验口径）：${String(err && err.message ? err.message : err).split('\n')[0].slice(0, 120)}`);
  }
  // W2 共享库（lib/traditions + lib/formation）：传给 validateSeatPack/buildSeatBundle 解析共享库引用（被引用的 lib traditions 会被并入 bundle）。
  let libTraditions = {};
  let libFormation = {};
  try {
    const reg = await import(`${pathToFileURL(path.join(v8Dir, 'src/content/lib/registry.js')).href}?build=${Date.now()}`);
    let traditions = [];
    let formation = [];
    try {
      const t = await import(`${pathToFileURL(path.join(v8Dir, 'src/content/lib/traditions/index.js')).href}?build=${Date.now()}`);
      traditions = Array.isArray(t.TRADITIONS) ? t.TRADITIONS : (Array.isArray(t.default) ? t.default : []);
    } catch { /* 共享库 traditions 未落盘 → 空 */ }
    try {
      const f = await import(`${pathToFileURL(path.join(v8Dir, 'src/content/lib/formation/index.js')).href}?build=${Date.now()}`);
      formation = Array.isArray(f.FORMATION_SCHEMAS) ? f.FORMATION_SCHEMAS : (Array.isArray(f.default) ? f.default : []);
    } catch { /* 共享库 formation 未落盘 → 空 */ }
    if (typeof reg.createLibRegistry === 'function') {
      const lr = reg.createLibRegistry({ traditions, formation });
      libTraditions = lr && lr.traditionsById ? lr.traditionsById : {};
      libFormation = lr && lr.formationById ? lr.formationById : {};
    }
  } catch (err) {
    console.log(`[v8:build] 注意：W2 共享库 registry 暂不可用（席位包校验/构造按无共享库处理）：${String(err && err.message ? err.message : err).split('\n')[0].slice(0, 120)}`);
  }

  const present = [];
  const skipped = [];
  for (const file of files) {
    try {
      const mod = await import(`${pathToFileURL(path.join(packsSeatsDir, file)).href}?build=${Date.now()}`);
      const pkg = (pickFn && pickFn(mod)) || mod.SEAT_PACK || mod.seatPackage || (mod.default && mod.default.seat ? mod.default : null);
      if (!pkg || typeof pkg !== 'object' || !pkg.seat || typeof pkg.seat !== 'object') {
        skipped.push({ file, reason: '未导出可识别的席位包（SEAT_PACK: {seat, dossier, objects}）' }); continue;
      }
      const seatId = String(pkg.seat.id ?? '');
      if (!seatId) { skipped.push({ file, reason: 'seat.id 缺失' }); continue; }

      // 准入：优先用 data-dev 的 validateSeatPack（seat+dossier+每个 object+引用闭合，与 data runtime 同一口径）；
      // 不可用时退回 validateSeatPackage（只查 seat+dossier）。
      if (typeof validateSeatPackFn === 'function') {
        const rep = validateSeatPackFn(pkg, { seatId, libTraditions, libFormation });
        if (!rep || rep.ok !== true) {
          const first = rep && Array.isArray(rep.errors) && rep.errors[0] ? rep.errors[0] : null;
          skipped.push({ file, seatId, reason: `validateSeatPack 未通过（${first ? `${first.rule_id || first.rule || 'E-PACK'}: ${String(first.message || '').replace(/\s+/g, ' ').slice(0, 130)}` : 'unknown'}；共 ${(rep && rep.errors && rep.errors.length) || 0} 条）` });
          continue;
        }
      } else if (typeof validateSeatPackageFn === 'function') {
        const rep = validateSeatPackageFn(pkg.seat, pkg.dossier ?? null, {});
        if (!rep || rep.ok !== true) {
          const first = rep && Array.isArray(rep.errors) && rep.errors[0] ? rep.errors[0] : null;
          skipped.push({ file, seatId, reason: `席位/档案校验未通过（${first ? `${first.rule_id || first.rule || 'E-PACK'}: ${String(first.message || '').replace(/\s+/g, ' ').slice(0, 120)}` : 'unknown'}）` });
          continue;
        }
      }

      // 在构建期用 data-dev 的 buildSeatBundle 生成与 data runtime 同形状的纯数据 bundle，以 JSON 内嵌进生成模块。
      // 这样浏览器只需读现成 bundle，不必把 node-only loader / import.meta 带进 iife bundle。
      let bundle = null;
      if (typeof buildSeatBundleFn === 'function') {
        const built = buildSeatBundleFn(pkg, { libTraditions, libFormation });
        if (!built || built.ok !== true || !built.bundle) { skipped.push({ file, seatId, reason: 'buildSeatBundle 失败' }); continue; }
        bundle = built.bundle;
      } else {
        const objects = pkg.objects && typeof pkg.objects === 'object' && !Array.isArray(pkg.objects) ? pkg.objects : {};
        bundle = { seat: pkg.seat, dossier: pkg.dossier ?? null, ...objects };
      }
      let json;
      try { json = JSON.stringify(bundle); } catch (err) { skipped.push({ file, seatId, reason: `bundle 不可 JSON 序列化：${String(err && err.message ? err.message : err).slice(0, 100)}` }); continue; }
      if (json === undefined || json.length < 10) { skipped.push({ file, seatId, reason: 'bundle 为空' }); continue; }
      present.push({ file, seatId, bundleJson: json });
    } catch (err) {
      skipped.push({ file, reason: String(err && err.message ? err.message : err).split('\n')[0].slice(0, 150) });
    }
  }
  for (const u of skipped) console.log(`[v8:build] 注意：席位包 ${u.file} 未纳入 bundle（界面显示 W2–W7 缺口；待修复后重新构建）：${u.reason}`);
  const lines = [];
  lines.push('// AUTO-GENERATED by v8/tools/build.mjs — 不要手改（每次构建按 v8/src/content/packs/seats/ 已落盘文件重写）。');
  lines.push('// 仅纳入当前存在且通过 data-dev validateSeatPack 的 W2 试点席位包；这里内嵌的是 buildSeatBundle 产出的纯数据 bundle（与 data runtime 同形状）。');
  lines.push('// 缺失/无效的席位在界面显示“W2 席位包未落盘”缺口，不造假内容。');
  if (present.length === 0) lines.push('// 当前 0 个席位包落盘（W2 试点生产进行中）。');
  lines.push(`export const SEAT_PACK_FILES_PRESENT = ${JSON.stringify(present.map((p) => p.file))};`);
  lines.push('export const SEAT_PACK_BUNDLES = {');
  for (const p of present) lines.push(`  ${JSON.stringify(p.seatId)}: ${p.bundleJson},`);
  lines.push('};');
  lines.push('');
  await fs.writeFile(generatedSeatPacksFile, lines.join('\n'), 'utf8');
  return { present: present.map((p) => ({ file: p.file, seatId: p.seatId })), skipped };
}

/**
 * W7：20 世纪扩展（独立清单，不混入主盘 canonical 100/120 计数）。
 * 来源：src/content/extension/20c/manifest.js（EXT20_META/EXT20_ENTRY_PERIODS/EXT20_SEAT_IDS/EXT20_NODE_IDS）
 *       + src/content/extension/20c/seats/*.js（SEAT_PACK 合同）。
 * 校验/构包：优先 data 的 validateExtensionSeat/buildExtensionBundle；缺省回退 packs/seat-pack.js 的 validateSeatPack/buildSeatBundle。
 * 生成 src/ui/ext20-packs.generated.js；未落盘/未通过者跳过并记录（入口只显示事实句、不列假卡）。
 */
async function generateExt20Module() {
  const out = { meta: null, entryPeriods: [], seatIds: [], nodeIds: [], nodeSpecs: [], eventIds: [], seatsMeta: [], present: [], skipped: [], seedExpected: 6, planned: 20 };
  // 1) manifest（尚未落盘时 file=[] → 空清单，入口显示缺口事实句）
  let manifestMod = null;
  for (const cand of [path.join(ext20Root, 'manifest.js'), path.join(ext20Root, 'index.js'), path.join(v8Dir, 'src/content/extension/manifest.js')]) {
    if (!exists(cand)) continue;
    try { manifestMod = await import(`${pathToFileURL(cand).href}?build=${Date.now()}`); break; } catch (err) { out.skipped.push({ file: path.relative(v8Dir, cand), reason: `20c manifest 导入失败：${String(err && err.message ? err.message : err).split('\n')[0].slice(0, 130)}` }); }
  }
  if (manifestMod) {
    const meta = manifestMod.EXT20_META || manifestMod.meta || null;
    const periods = manifestMod.EXT20_ENTRY_PERIODS || manifestMod.EXT_ENTRY_PERIODS || (meta && (meta.entryPeriods || meta.entry_periods || meta.periods)) || [];
    const seatIds = manifestMod.EXT20_SEAT_IDS || manifestMod.EXT_SEAT_IDS || manifestMod.SEAT_IDS || (meta && (meta.seatIds || meta.seat_ids)) || [];
    const nodeIds = manifestMod.EXT20_NODE_IDS || manifestMod.EXT_NODE_IDS || (meta && (meta.nodeIds || meta.node_ids)) || [];
    out.meta = meta && typeof meta === 'object' ? meta : null;
    out.entryPeriods = Array.isArray(periods) ? periods : [];
    out.seatIds = Array.isArray(seatIds) ? seatIds.map(String) : [];
    out.nodeIds = Array.isArray(nodeIds) ? nodeIds.map(String) : [];
    // 20c 真实节点/事件的 manifest 清单（仅声明；是否真在 bundle 里以 loader 结果为准；入口/壳不造假节点）
    const nodeSpecsRaw = manifestMod.EXT20_NODE_SPECS || [];
    out.nodeSpecs = Array.isArray(nodeSpecsRaw) ? nodeSpecsRaw.map((s) => {
      if (!s || typeof s !== 'object' || !s.id) return null;
      return { id: String(s.id), year: s.year ?? s.entryYear ?? s.entry_year ?? null, title: s.title ?? s.name ?? null, seatId: s.seatId ?? s.seat_id ?? null };
    }).filter(Boolean) : [];
    const eventIdsRaw = manifestMod.EXT20_EVENT_IDS || [];
    out.eventIds = Array.isArray(eventIdsRaw) ? eventIdsRaw.map(String) : [];
    const se = manifestMod.EXT20_SEED_EXPECTED ?? manifestMod.EXT20_SEED_COUNT ?? (meta && (meta.seedExpected ?? meta.seedCount));
    const pl = manifestMod.EXT20_PLANNED ?? manifestMod.EXT20_PLANNED_COUNT ?? (meta && (meta.planned ?? meta.plannedCount));
    if (Number.isFinite(Number(se))) out.seedExpected = Number(se);
    if (Number.isFinite(Number(pl))) out.planned = Number(pl);
    // EXT20_SEATS 元数据（种子 6 + 预留 14；含 name/entryYear/entryPeriod/status/listGroup；只嵌数据、不写假卡）
    const seatsMetaRaw = manifestMod.EXT20_SEATS || (meta && (meta.seats || meta.seatList)) || [];
    out.seatsMeta = Array.isArray(seatsMetaRaw) ? seatsMetaRaw.map((s) => {
      if (!s || typeof s !== 'object' || !s.id) return null;
      const ey = Number(s.entryYear ?? s.entry_year);
      return { id: String(s.id), name: s.name ?? s.local_name ?? null, entryYear: Number.isFinite(ey) ? ey : null, entryPeriod: s.entryPeriod ?? s.entry_period ?? null, status: s.status ?? null, listGroup: s.listGroup ?? s.list_group ?? null, region: s.region ?? null, areaId: s.areaId ?? s.area_id ?? null, summary: s.summary ?? null };
    }).filter(Boolean) : [];
  }
  // 2) 20c 席位文件（仅 extension/20c/seats/*.js；主盘 packs/seats 不参与 20c 计数）
  const seatsDir = path.join(ext20Root, 'seats');
  let files = [];
  try { files = (await fs.readdir(seatsDir)).filter((f) => f.endsWith('.js') && f !== 'index.js').sort(); } catch { files = []; }
  // 3) 校验/构包函数（extension 专用优先；回退主盘 seat-pack，口径仍按 data 校验器）
  let validateExtFn = null; let buildExtFn = null; let pickFn = null;
  for (const cand of [path.join(ext20Root, 'index.js'), path.join(ext20Root, 'seat-pack.js'), path.join(ext20Root, 'runtime.js'), path.join(v8Dir, 'src/content/extension/index.js')]) {
    if (!exists(cand)) continue;
    try {
      const m = await import(`${pathToFileURL(cand).href}?build=${Date.now()}`);
      if (typeof m.validateExtensionSeat === 'function' && !validateExtFn) validateExtFn = m.validateExtensionSeat;
      if (typeof m.buildExtensionBundle === 'function' && !buildExtFn) buildExtFn = m.buildExtensionBundle;
      if (typeof m.pickExtensionSeatFromModule === 'function' && !pickFn) pickFn = m.pickExtensionSeatFromModule;
      if (m.default && typeof m.default === 'object') {
        if (typeof m.default.validateExtensionSeat === 'function' && !validateExtFn) validateExtFn = m.default.validateExtensionSeat;
        if (typeof m.default.buildExtensionBundle === 'function' && !buildExtFn) buildExtFn = m.default.buildExtensionBundle;
      }
    } catch { /* try next */ }
  }
  let validateMainFn = null; let buildMainFn = null;
  try {
    const sp = await import(`${pathToFileURL(path.join(v8Dir, 'src/content/packs/seat-pack.js')).href}?build=${Date.now()}`);
    validateMainFn = typeof sp.validateSeatPack === 'function' ? sp.validateSeatPack : null;
    buildMainFn = typeof sp.buildSeatBundle === 'function' ? sp.buildSeatBundle : null;
  } catch { /* ignore */ }
  // data 的 20c loader（优先）：loadExtensionSeatContent(seatId, entryYear) → {ok,bundle,...}（补 name/areaId/extensionMeta 等）
  let loaderMod = null;
  for (const cand of [path.join(ext20Root, 'loader.js'), path.join(ext20Root, 'index.js')]) {
    if (!exists(cand)) continue;
    try {
      const m = await import(`${pathToFileURL(cand).href}?build=${Date.now()}`);
      if (typeof m.loadExtensionSeatContent === 'function') { loaderMod = m; break; }
    } catch { /* try next */ }
  }
  // 共享库
  let libTraditions = {}; let libFormation = {};
  try {
    const reg = await import(`${pathToFileURL(path.join(v8Dir, 'src/content/lib/registry.js')).href}?build=${Date.now()}`);
    let traditions = []; let formation = [];
    try { const t = await import(`${pathToFileURL(path.join(v8Dir, 'src/content/lib/traditions/index.js')).href}?build=${Date.now()}`); traditions = Array.isArray(t.TRADITIONS) ? t.TRADITIONS : []; } catch { /* ignore */ }
    try { const f = await import(`${pathToFileURL(path.join(v8Dir, 'src/content/lib/formation/index.js')).href}?build=${Date.now()}`); formation = Array.isArray(f.FORMATION_SCHEMAS) ? f.FORMATION_SCHEMAS : []; } catch { /* ignore */ }
    if (typeof reg.createLibRegistry === 'function') { const lr = reg.createLibRegistry({ traditions, formation }); libTraditions = lr && lr.traditionsById ? lr.traditionsById : {}; libFormation = lr && lr.formationById ? lr.formationById : {}; }
  } catch { /* ignore */ }
  const present = [];
  for (const file of files) {
    try {
      const mod = await import(`${pathToFileURL(path.join(seatsDir, file)).href}?build=${Date.now()}`);
      const pkg = (pickFn && pickFn(mod)) || mod.EXT20_SEAT || mod.SEAT_PACK || mod.seatPackage || (mod.default && mod.default.seat ? mod.default : null);
      if (!pkg || typeof pkg !== 'object' || !pkg.seat || typeof pkg.seat !== 'object') { out.skipped.push({ file, reason: '未导出可识别的 20c 席位包（EXT20_SEAT/SEAT_PACK: {seat, dossier, objects}）' }); continue; }
      const seatId = String(pkg.seat.id ?? '');
      if (!seatId) { out.skipped.push({ file, reason: 'seat.id 缺失' }); continue; }
      if (!seatId.startsWith('seat.20c.')) { out.skipped.push({ file, seatId, reason: '20c 席 seat.id 应以 seat.20c. 开头（独立清单，不混入主盘 100/120）' }); continue; }
      // 优先走 data 的 20c loader（补 name/areaId/extensionMeta；权威校验口径）；loader 不可用再回退校验+构包
      if (loaderMod && typeof loaderMod.loadExtensionSeatContent === 'function') {
        try {
          const spec = out.seatsMeta.find((s) => s.id === seatId) || null;
          const eyRaw = Number(pkg.seat.entry_year ?? pkg.seat.entryYear ?? (spec && spec.entryYear));
          const r = await loaderMod.loadExtensionSeatContent(seatId, Number.isFinite(eyRaw) ? eyRaw : undefined);
          if (r && r.ok === true && r.bundle && typeof r.bundle === 'object') {
            let bundle = { ...r.bundle };
            if (bundle.extension === undefined) bundle.extension = '20c';
            let json;
            try { json = JSON.stringify(bundle); } catch (err) { out.skipped.push({ file, seatId, reason: 'bundle 不可 JSON 序列化' }); continue; }
            if (!json || json.length < 10) { out.skipped.push({ file, seatId, reason: 'bundle 为空' }); continue; }
            present.push({ file, seatId, bundleJson: json, bundle });
            continue;
          }
          const errs = r && Array.isArray(r.errors) ? r.errors : [];
          const first = errs[0] || null;
          out.skipped.push({ file, seatId, reason: `loadExtensionSeatContent 未通过（${r && r.status ? r.status : 'unknown'}${first ? `；${first.rule_id || first.rule || ''}: ${String(first.message || '').replace(/\s+/g, ' ').slice(0, 120)}` : ''}；共 ${errs.length} 条）` });
          continue;
        } catch (err) {
          out.skipped.push({ file, seatId, reason: `20c loader 异常：${String(err && err.message ? err.message : err).split('\n')[0].slice(0, 120)}` });
          continue;
        }
      }
      let ok = true; let reason = '';
      if (typeof validateExtFn === 'function') {
        const rep = validateExtFn(pkg, { seatId, libTraditions, libFormation });
        if (!rep || rep.ok !== true) { ok = false; const first = rep && Array.isArray(rep.errors) && rep.errors[0] ? rep.errors[0] : null; reason = `validateExtensionSeat 未通过（${first ? `${first.rule_id || first.rule || 'E-PACK'}: ${String(first.message || '').replace(/\s+/g, ' ').slice(0, 130)}` : 'unknown'}）`; }
      } else if (typeof validateMainFn === 'function') {
        const rep = validateMainFn(pkg, { seatId, libTraditions, libFormation });
        if (!rep || rep.ok !== true) { ok = false; const first = rep && Array.isArray(rep.errors) && rep.errors[0] ? rep.errors[0] : null; reason = `validateSeatPack 未通过（回退主盘口径；${first ? `${first.rule_id || first.rule || 'E-PACK'}: ${String(first.message || '').replace(/\s+/g, ' ').slice(0, 130)}` : 'unknown'}）`; }
      } else if (!pkg.objects || typeof pkg.objects !== 'object') { ok = false; reason = '无校验器且 pack 缺 objects'; }
      if (!ok) { out.skipped.push({ file, seatId, reason }); continue; }
      let bundle = null;
      if (typeof buildExtFn === 'function') { const built = buildExtFn(pkg, { libTraditions, libFormation }); if (!built || built.ok !== true || !built.bundle) { out.skipped.push({ file, seatId, reason: 'buildExtensionBundle 失败' }); continue; } bundle = built.bundle; }
      else if (typeof buildMainFn === 'function') { const built = buildMainFn(pkg, { libTraditions, libFormation }); if (!built || built.ok !== true || !built.bundle) { out.skipped.push({ file, seatId, reason: 'buildSeatBundle 失败（回退主盘口径）' }); continue; } bundle = built.bundle; }
      else { const objects = pkg.objects && typeof pkg.objects === 'object' && !Array.isArray(pkg.objects) ? pkg.objects : {}; bundle = { seat: pkg.seat, dossier: pkg.dossier ?? null, ...objects }; }
      if (!bundle || typeof bundle !== 'object') { out.skipped.push({ file, seatId, reason: 'bundle 为空' }); continue; }
      if (bundle.extension === undefined) bundle = { ...bundle, extension: '20c' };
      let json;
      try { json = JSON.stringify(bundle); } catch (err) { out.skipped.push({ file, seatId, reason: 'bundle 不可 JSON 序列化' }); continue; }
      if (!json || json.length < 10) { out.skipped.push({ file, seatId, reason: 'bundle 为空' }); continue; }
      present.push({ file, seatId, bundleJson: json, bundle });
    } catch (err) {
      out.skipped.push({ file, reason: String(err && err.message ? err.message : err).split('\n')[0].slice(0, 150) });
    }
  }
  for (const u of out.skipped) console.log(`[v8:build] 注意：20c 席位包 ${u.file} 未纳入（入口显示“未落盘/未通过”事实句；待修复后重建）：${u.reason}`);
  const allSeatIds = [...new Set([...(out.seatIds || []), ...present.map((p) => p.seatId)])];
  const lines = [];
  lines.push('// AUTO-GENERATED by v8/tools/build.mjs — 不要手改（W7 20 世纪扩展：独立清单，不混入主盘 canonical 100/120 计数）。');
  lines.push('// 来源：src/content/extension/20c/manifest.js + extension/20c/seats/*.js（经 data 的 20c 校验/构包；未落盘/未通过者不纳入）。');
  lines.push('// 缺失的 20c 种子席在入口显示“未落盘”事实句，不列假卡、不造假内容。');
  lines.push(`export const EXT20_META = ${JSON.stringify(out.meta)};`);
  lines.push(`export const EXT20_ENTRY_PERIODS = ${JSON.stringify(out.entryPeriods)};`);
  lines.push(`export const EXT20_SEAT_IDS = ${JSON.stringify(allSeatIds)};`);
  lines.push(`export const EXT20_SEATS = ${JSON.stringify(out.seatsMeta || [])};`);
  lines.push(`export const EXT20_NODE_IDS = ${JSON.stringify(out.nodeIds)};`);
  lines.push(`export const EXT20_NODE_SPECS = ${JSON.stringify(out.nodeSpecs || [])};`);
  lines.push(`export const EXT20_EVENT_IDS = ${JSON.stringify(out.eventIds || [])};`);
  lines.push(`export const EXT20_SEED_EXPECTED = ${JSON.stringify(out.seedExpected)};`);
  lines.push(`export const EXT20_PLANNED = ${JSON.stringify(out.planned)};`);
  lines.push(`export const EXT20_PACK_FILES_PRESENT = ${JSON.stringify(present.map((p) => p.seatId))};`);
  lines.push(`export const EXT20_PACK_FILES = ${JSON.stringify(present.map((p) => p.file))};`);
  lines.push('export const EXT20_PACK_BUNDLES = {');
  for (const p of present) lines.push(`  ${JSON.stringify(p.seatId)}: ${p.bundleJson},`);
  lines.push('};');
  lines.push('');
  await fs.writeFile(generatedExt20File, lines.join('\n'), 'utf8');
  out.present = present.map((p) => ({ file: p.file, seatId: p.seatId, seatName: (p.bundle && p.bundle.seat && (p.bundle.seat.name || p.bundle.seat.local_name)) || null, entryYear: (p.bundle && p.bundle.seat && (p.bundle.seat.entry_year ?? p.bundle.seat.entryYear)) ?? null, entryPeriod: (p.bundle && p.bundle.seat && (p.bundle.seat.entry_period ?? p.bundle.seat.entryPeriod)) ?? null }));
  return out;
}

/**
 * 生成 `src/ui/area-packs.generated.js`：只静态导入当前已落盘的 writer 区域包（packs/areas/oz-XX.js）。
 * 缺失的区不写进导入表；界面据此显示“W1 区域包未落盘”缺口，不造假内容。每次构建重写。
 */
async function generateAreaPacksModule() {
  let expected = Array.from({ length: 13 }, (_, i) => `OZ-${String(i + 1).padStart(2, '0')}`);
  try {
    const m = await import(`${pathToFileURL(manifestFile).href}?build=${Date.now()}`);
    if (Array.isArray(m.AREA_IDS) && m.AREA_IDS.length) expected = [...m.AREA_IDS];
  } catch { /* manifest 未落盘时用 OZ-01..13 */ }
  const present = [];
  const skipped = [];
  // 用 data-dev 的 validateAreaPack 做准入（与 registry 的“有效包”口径一致）：校验不通过的包不纳入 bundle，
  // 界面显示 W1 缺口占位（不让含禁用显示词/结构错误的包漏进界面，也不拖垮整套构建）。
  let validateFn = null;
  try {
    const ap = await import(`${pathToFileURL(path.join(v8Dir, 'src/content/packs/area-pack.js')).href}?build=${Date.now()}`);
    if (typeof ap.validateAreaPack === 'function') validateFn = ap.validateAreaPack;
  } catch (err) {
    console.log(`[v8:build] 注意：区域包校验器暂不可用，本次仅做可导入性检查：${String(err && err.message ? err.message : err).split('\n')[0].slice(0, 120)}`);
  }
  for (const areaId of expected) {
    const slug = areaId.replace(/^OZ-/, '');
    const file = `oz-${slug}.js`;
    if (!exists(path.join(packsAreasDir, file))) continue;
    try {
      const mod = await import(`${pathToFileURL(path.join(packsAreasDir, file)).href}?build=${Date.now()}`);
      const pack = mod.AREA_PACK || mod.areaPack || mod.pack || (mod.default && (mod.default.AREA_PACK || (Array.isArray(mod.default.cells) ? mod.default : null)));
      if (!pack || !Array.isArray(pack.cells)) { skipped.push({ areaId, file, reason: '未导出可识别的区域包（AREA_PACK / default.cells）' }); continue; }
      if (validateFn) {
        let rep = null;
        try {
          rep = validateFn(pack, { areaId, expectedAreaId: areaId });
        } catch (err) {
          skipped.push({ areaId, file, reason: `校验器异常：${String(err && err.message ? err.message : err).split('\n')[0].slice(0, 120)}` });
          continue;
        }
        if (!rep || rep.ok !== true) {
          const first = rep && Array.isArray(rep.errors) && rep.errors[0] ? rep.errors[0] : null;
          const msg = first ? `${first.rule_id || first.rule || 'E-PACK'}: ${String(first.message || '').replace(/\s+/g, ' ').slice(0, 110)}` : 'unknown';
          skipped.push({ areaId, file, reason: `data-dev 校验未通过（${msg}）` });
          continue;
        }
      }
      present.push({ areaId, file });
    } catch (err) {
      skipped.push({ areaId, file, reason: String(err && err.message ? err.message : err).split('\n')[0].slice(0, 160) });
    }
  }
  for (const u of skipped) console.log(`[v8:build] 注意：区域包 ${u.file} 未纳入 bundle（界面显示 W1 缺口；待修复后重新构建）：${u.reason}`);
  const lines = [];
  lines.push('// AUTO-GENERATED by v8/tools/build.mjs — 不要手改（每次构建按 v8/src/content/packs/areas/ 已落盘文件重写）。');
  lines.push('// 仅静态导入当前存在的 writer 区域包；缺失的区不出现在此，界面据此显示“W1 区域包未落盘”缺口，不造假内容。');
  if (present.length === 0) lines.push('// 当前 0 个区域包落盘（W1 生产进行中）。');
  present.forEach(({ file }, i) => lines.push(`import * as __pack${i} from '../content/packs/areas/${file}';`));
  lines.push(`export const PACK_AREA_IDS = ${JSON.stringify(expected)};`);
  lines.push(`export const PACK_FILES = ${JSON.stringify(present.map((p) => p.file))};`);
  lines.push('export const RAW_PACKS = {');
  present.forEach(({ areaId }, i) => lines.push(`  ${JSON.stringify(areaId)}: __pack${i},`));
  lines.push('};');
  lines.push('');
  await fs.writeFile(generatedPacksFile, lines.join('\n'), 'utf8');
  return {
    expected,
    present: present.map((p) => p.areaId),
    missing: expected.filter((id) => !present.some((p) => p.areaId === id)),
    skipped,
  };
}

const canonicalReady = exists(canonicalIndex);
const coreReady = exists(coreIndex);
const stamp = new Date().toISOString();

/** 可选数据源：存在→真实文件；缺失→带 __missing 标记的桩（界面据此显示“未就绪”，不写死假数据）。 */
const optionalSourcesPlugin = {
  name: 'zhiguo-optional-sources',
  setup(b) {
    // v8/src/content/canonical/index.js（data-adapter 的静态 import + 内核 ensureCanonical 的动态 import）
    b.onResolve({ filter: /(^|[\\/])content[\\/]canonical[\\/]index\.js$/ }, () => {
      if (canonicalReady) return { path: canonicalIndex };
      return { path: 'canonical-missing', namespace: 'zhiguo-shim' };
    });
    // v8/src/core/index.js（engine-adapter 的静态 import）
    b.onResolve({ filter: /(^|[\\/])core[\\/]index\.js$/ }, (args) => {
      const abs = path.resolve(args.resolveDir || uiDir, args.path);
      if (path.normalize(abs) !== path.normalize(coreIndex)) return undefined;
      if (coreReady) return { path: coreIndex };
      return { path: 'core-missing', namespace: 'zhiguo-shim' };
    });
    b.onLoad({ filter: /.*/, namespace: 'zhiguo-shim' }, (args) => {
      if (args.path === 'canonical-missing') {
        return {
          contents: "export const __missing = true; export const __reason = 'canonical 数据层尚未落盘（v8/src/content/canonical/index.js 不存在）';",
          loader: 'js',
        };
      }
      return {
        contents: "export const __missing = true; export const __reason = '内核尚未落盘（v8/src/core/index.js 不存在）';",
        loader: 'js',
      };
    });
  },
};

const common = {
  entryPoints: [entryFile],
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['es2020'],
  charset: 'utf8',
  legalComments: 'none',
  logLevel: 'warning',
  plugins: [optionalSourcesPlugin],
};

function kb(n) { return `${(n / 1024).toFixed(1)} KB`; }

function toInlineHtml(js, css) {
  // 内联脚本里不能出现 </script 与 <!--；在 JS 字符串/正则中 <\/script、<\!-- 与原文等价
  const safeJs = js.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="description" content="《执国》v8.1 全景世界史 · W0 工程地基界面壳（非完整界面、非产品交付）">
<title>执国 · 全景世界史（W0 工程地基）</title>
<style>
${css}
</style>
</head>
<body>
<div id="app"></div>
<noscript><p style="max-width:40em;margin:2em auto;font-family:sans-serif">此界面需要启用 JavaScript；它是《执国》v8.1 的 W0 工程地基界面壳。</p></noscript>
<script>
${safeJs}
</script>
</body>
</html>
`;
}

async function readCanonicalCounts() {
  if (!canonicalReady) return null;
  try {
    const mod = await import(`${pathToFileURL(canonicalIndex).href}?build=${Date.now()}`);
    return {
      seats: mod.SEATS?.length ?? null,
      areas: mod.AREAS?.length ?? null,
      auditRegions: mod.AUDIT_REGIONS?.length ?? null,
      subregions: mod.SUBREGIONS?.length ?? null,
      bands: mod.ERA_BANDS?.length ?? null,
      entryPeriods: mod.ENTRY_PERIODS?.length ?? null,
      networks: mod.NETWORKS?.length ?? null,
      worldModes: mod.WORLD_MODES?.length ?? null,
      coverage: mod.COVERAGE?.length ?? null,
    };
  } catch (err) {
    console.log(`[v8:build] 注意：canonical 已存在但构建期读取失败（不影响打包，界面内会显示适配失败）：${err?.message ?? err}`);
    return null;
  }
}

async function main() {
  await fs.mkdir(distDir, { recursive: true });
  const css = await fs.readFile(stylesFile, 'utf8');

  // 0) 区域包静态导入表（W1）：按当前已落盘的 packs/areas/oz-XX.js 生成
  const packsInfo = await generateAreaPacksModule();
  // 0b) 主盘席位包静态导入表（W2–W7）：按当前已落盘的 packs/seats/*.js 生成（校验不通过/不可读的跳过）
  const seatPacksInfo = await generateSeatPacksModule();
  // 0c) W7 20 世纪扩展（独立清单，不混入主盘 canonical 100/120 计数）：extension/20c/manifest.js + extension/20c/seats/*.js
  const ext20Info = await generateExt20Module();

  // 1) 单文件 index.html（压缩）
  const single = await build({ ...common, write: false, minify: true, outdir: distDir, entryNames: 'bundle' });
  const jsOut = single.outputFiles.find((f) => f.path.endsWith('.js'));
  if (!jsOut) throw new Error('esbuild 未产出 JS bundle');
  const inlineHtml = toInlineHtml(jsOut.text, css);
  await fs.writeFile(path.join(distDir, 'index.html'), inlineHtml, 'utf8');

  // 2) 开发 bundle（不压缩）+ 样式副本，供 v8/dev.html 使用
  await build({ ...common, write: true, minify: false, outfile: path.join(distDir, 'dev.js') });
  await fs.writeFile(path.join(distDir, 'styles.css'), css, 'utf8');

  // 3) 构建信息
  const counts = await readCanonicalCounts();
  const info = {
    builtAt: stamp,
    tool: 'esbuild',
    outputs: {
      'dist/index.html': { bytes: Buffer.byteLength(inlineHtml, 'utf8'), singleFile: true, note: '内联 JS+CSS，可离线用浏览器打开' },
      'dist/dev.js': { bytes: (await fs.stat(path.join(distDir, 'dev.js'))).size, note: 'v8/dev.html 使用；配 dist/styles.css' },
      'dist/styles.css': { bytes: Buffer.byteLength(css, 'utf8') },
    },
    sources: {
      canonical: canonicalReady ? 'present' : 'missing (shimmed)',
      core: coreReady ? 'present' : 'missing (shimmed)',
    },
    areaPacks: {
      expected: packsInfo.expected.length,
      present: packsInfo.present,
      missing: packsInfo.missing,
      skipped: packsInfo.skipped,
      generatedModule: 'src/ui/area-packs.generated.js',
    },
    seatPacks: {
      batches: 'W2 试点 + W3 批次 + W4 批次 + W5 批次 + W6 批次 + W7 批次（主盘 canonical 100/120 口径；不含 20c 扩展）',
      w2: 'pilot + W3 + W4 + W5 + W6 + W7 seat packs present in this build (main canonical 100/120; 20c extension counted separately in ext20)',
      w4: 'seat packs present in this build (W2 pilot + W3–W6 batches + W7 batch; writers land packs asynchronously → always check present/skipped)',
      w5: 'W5: W5_REQUIRED 55 + optional asante = 56 seat packs expected at batch close; check present/skipped/len',
      w6: 'W6: W6_REQUIRED 79 + optional asante = 80 seat packs expected at batch close; check present/skipped/len',
      w7: 'W7: W7_REQUIRED 99 + optional asante = 100 main seat packs expected at batch close; 20c extension is NOT counted here (see ext20)',
      present: seatPacksInfo.present,
      skipped: seatPacksInfo.skipped,
      generatedModule: 'src/ui/seat-packs.generated.js',
    },
    ext20: {
      independent: true,
      note: '20 世纪扩展（EXT20 · 1914–2000）独立清单：不混入主盘 canonical 100/120 计数；W7 种子席 / 规划 20 席；未落盘/未通过者不列假卡',
      seedExpected: ext20Info.seedExpected,
      planned: ext20Info.planned,
      present: ext20Info.present,
      skipped: ext20Info.skipped,
      entryPeriods: ext20Info.entryPeriods,
      seatIds: ext20Info.seatIds,
      nodeIds: ext20Info.nodeIds,
      nodeSpecs: ext20Info.nodeSpecs,
      eventIds: ext20Info.eventIds,
      generatedModule: 'src/ui/ext20-packs.generated.js',
    },
    canonicalCounts: counts,
    w0: '界面壳（入口/索引/沿大区/局面/资料/回应/六环全谱/看世界/执政盟约）；六环内容与规则、安排单、回应、世界志待 W1+。',
  };
  await fs.writeFile(path.join(distDir, 'build-info.json'), JSON.stringify(info, null, 2) + '\n', 'utf8');

  // 4) 输出摘要
  console.log(`[v8:build] canonical：${canonicalReady ? '已落盘，已接入 bundle' : '未落盘（已注入未就绪桩；界面显示占位）'}`);
  if (counts) {
    console.log(`[v8:build] canonical 计数：${counts.seats} 席 / ${counts.areas} 操作区 / ${counts.auditRegions} 审核大区 / ${counts.subregions} 次区域 / ${counts.bands} 年代档 / ${counts.entryPeriods} 入局年段 / ${counts.networks} 网络 / ${counts.worldModes} 世界模式 / ${counts.coverage} 覆盖格`);
    if (counts.seats !== 120) console.log(`[v8:build] 注意：SEATS=${counts.seats}（W0 口径应为 120）`);
  }
  console.log(`[v8:build] 区域包（W1）：已落盘 ${packsInfo.present.length}/${packsInfo.expected.length} 区${packsInfo.present.length ? `（${packsInfo.present.join('、')}）` : ''}；缺失：${packsInfo.missing.length ? packsInfo.missing.join('、') : '无'}（界面缺失处显示 W1 缺口占位）`);
  console.log(`[v8:build] 席位包（W2–W7 主盘，canonical 100 口径 / SEATS 120）：已纳入 ${seatPacksInfo.present.length} 席（含已落盘 W7 批次）${seatPacksInfo.present.length ? `：${seatPacksInfo.present.map((p) => p.seatId).join('、')}` : ''}；未纳入 ${seatPacksInfo.skipped.length} 个文件（界面未纳入处显示 W2–W7 缺口；不含 20c 扩展）`);
  console.log(`[v8:build] 20c 扩展（独立清单，不混入主盘 100/120）：种子席 ${ext20Info.present.length}/${ext20Info.seedExpected} 已纳入（规划 ${ext20Info.planned} 席）；entry periods：${ext20Info.entryPeriods.length ? ext20Info.entryPeriods.map((p) => (p && (p.id || p.periodId || p.entryPeriod)) || '?').join('、') : '（无 manifest / 未落盘）'}；未纳入 ${ext20Info.skipped.length} 个文件（入口显示“未落盘/未通过”事实句，不列假卡）`);
  console.log(`[v8:build] 内核：${coreReady ? '已落盘，已接入 bundle（createGame/createGameAsync）' : '未落盘（已注入未就绪桩；W0 行为）'}`);
  console.log(`[v8:build] 写出 dist/index.html  ${kb(Buffer.byteLength(inlineHtml, 'utf8'))}（单文件离线）`);
  console.log(`[v8:build] 写出 dist/dev.js      ${kb((await fs.stat(path.join(distDir, 'dev.js'))).size)} + dist/styles.css  ${kb(Buffer.byteLength(css, 'utf8'))}`);
  console.log('[v8:build] 打开方式：直接双击 dist/index.html（file://），或 v8/dev.html；无需本地服务。');
}

main().catch((err) => {
  console.error('[v8:build] 构建失败：', err);
  process.exitCode = 1;
});
