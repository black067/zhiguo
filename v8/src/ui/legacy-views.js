// v8/src/ui/legacy-views.js — W4 史评（evaluateHistory 六维事实）· 退席/声明结局（retireSeat / declareEnding）· 继任/换席（listSuccessorOptions / succeedTo）。
// 只呈现真实 state 与内核返回；不设总分/排名/单一评价，不自动判定失败或统一胜利，不造假候选或假按钮。

import { h } from './dom.js';
import { badge, pendingTag, placeholderBlock, fine } from './components.js';
import { clampText, formatYear } from './format.js';
import {
  historySnapshot, retireSeatSafe, declareEndingSafe, listSuccessorsSafe,
  targetContentFor, succeedToSafe, endingFacts, endingKindLabel, endingKindOptions,
  endingReasonText, endingResultText, successorReasonText, successionResultText,
  certaintyLabel, evidenceStatusLabel, timingLabel, legacyApiInfo,
} from './legacy-adapter.js';
import { serializeState, engineApi } from './engine-adapter.js';
import { setSession, persistSession } from './session.js';
import { renderEventsPanel } from './events-views.js';
import { terminalInfo } from './terminal-views.js';

function short(s, max = 220) {
  return clampText(String(s ?? '').replace(/\s+/g, ' ').trim(), max);
}

function yesNo(v) {
  return v ? '已导出' : '未导出';
}

function fields(rows) {
  const dl = h('dl', { class: 'w4-fields' });
  for (const [k, v] of rows) {
    if (v === null || v === undefined || v === '' || (Array.isArray(v) && !v.length)) continue;
    dl.append(h('div', { class: 'w4-field' },
      h('dt', { class: 'w4-field-k' }, k),
      h('dd', { class: 'w4-field-v', 'data-ui-scan': 'skip' }, v),
    ));
  }
  return dl;
}

/** refs（字符串 / {name} / 嵌套数组）→ 名称数组；保留原始名字，不翻译。 */
function flatNames(input, max = 10) {
  const out = [];
  const walk = (v) => {
    if (v === null || v === undefined) return;
    if (Array.isArray(v)) { for (const x of v) walk(x); return; }
    if (typeof v === 'object') {
      const n = v.name ?? v.label ?? v.local_name ?? null;
      if (n !== null && n !== undefined && String(n).trim()) { out.push(String(n).trim()); return; }
      for (const x of Object.values(v)) walk(x);
      return;
    }
    if (typeof v === 'string' && v.trim()) out.push(v.trim());
  };
  walk(input);
  const uniq = [...new Set(out)];
  if (uniq.length <= max) return uniq;
  return [...uniq.slice(0, max), `…另有 ${uniq.length - max} 项`];
}

function flatText(input, max = 10) {
  return flatNames(input, max).join('、');
}

/** accountability.whoBears 在 state 里是 “键 → 次数” 映射；键可能是 JSON 化的 {name}，只做显示格式化。 */
function bearerList(whoBears, max = 12) {
  if (!whoBears || typeof whoBears !== 'object') return [];
  const out = [];
  for (const [k, v] of Object.entries(whoBears)) {
    let name = k;
    if (k.trim().startsWith('{')) {
      try { const o = JSON.parse(k); if (o && o.name) name = String(o.name); } catch { /* 保留原键 */ }
    }
    out.push(typeof v === 'number' && v > 1 ? `${name}（${v} 处）` : name);
  }
  return out.slice(0, max);
}

function dimBlock(key, title, rows) {
  return h('section', { class: 'history-dim', 'data-dim': key },
    h('h4', { class: 'history-dim-title' }, title),
    fields(rows),
  );
}

function renderHistoryDim(dims, key, title) {
  const d = dims && typeof dims === 'object' && dims[key] && typeof dims[key] === 'object' ? dims[key] : {};
  const unknown = Array.isArray(d.unknown) ? d.unknown : [];
  const avail = d.available === undefined ? '未标' : (d.available ? 'available=true' : 'available=false（缺数据，不补造）');
  const rows = [];
  if (key === 'production') {
    const regs = Array.isArray(d.registers) ? d.registers : [];
    rows.push(['领域量记录（registers）', regs.length ? `${regs.length} 条；${regs.slice(0, 4).map((r) => `${r.region ?? r.regionId ?? '?'} · ${r.register ?? r.name ?? '?'}：${r.value ?? '?'} ${r.unit ?? ''}（${r.year ?? '?'}）`).join('；')}` : '0 条']);
    const facts = Array.isArray(d.productionFacts) ? d.productionFacts : [];
    rows.push(['生产事实（productionFacts）', facts.length ? `${facts.length} 条；${facts.slice(0, 3).map((f) => short(f.statement || f.fact_key || '', 120)).join('；')}` : '0 条']);
    const rels = Array.isArray(d.relations) ? d.relations : [];
    rows.push(['关系（relations）', rels.length ? `${rels.length} 条；${rels.slice(0, 3).map((r) => short(r.type || r.id || '', 80)).join('；')}` : '0 条']);
  } else if (key === 'policies') {
    const adopted = Array.isArray(d.adopted) ? d.adopted : [];
    const inForce = Array.isArray(d.inForce) ? d.inForce : [];
    const expired = Array.isArray(d.expired) ? d.expired : [];
    const revoked = Array.isArray(d.revoked) ? d.revoked : [];
    const proposals = Array.isArray(d.proposals) ? d.proposals : [];
    rows.push(['政策计数', `已采纳提案 ${adopted.length} · 在行条款 ${inForce.length} · 已到期 ${expired.length} · 已撤销 ${revoked.length} · 提案记录 ${proposals.length}`]);
    rows.push(['在行条款', inForce.length ? inForce.slice(0, 4).map((c) => `${c.clauseId || c.id || '?'}${c.status ? `（${c.status}）` : ''}${c.hasExecution ? '' : ' · 无 execution 块'}`).join('；') : '0 条']);
    const c = d.execution && typeof d.execution === 'object' ? (d.execution.counters && typeof d.execution.counters === 'object' ? d.execution.counters : d.execution) : {};
    rows.push(['执行记录计数', `目标 ${c.targets ?? 0} · 已履行 ${c.fulfilled ?? 0} · 未履行 ${c.unfulfilled ?? 0} · 走样 ${c.distorted ?? 0} · 延迟 ${c.delayed ?? 0} · 到期 ${c.expired ?? 0} · 拖欠 ${c.delinquent ?? 0} · 违约 ${c.defaulted ?? 0} · 后果 ${c.outcomes ?? 0}`]);
    rows.push(['谁得利（whoBenefits）', flatText(d.whoBenefits, 10)]);
    rows.push(['谁承担（whoPays）', flatText(d.whoPays, 10)]);
    rows.push(['未入账（unaccounted）', flatText(d.unaccounted, 10)]);
  } else if (key === 'ideas') {
    const tr = Array.isArray(d.traditions) ? d.traditions : [];
    const cu = Array.isArray(d.currents) ? d.currents : [];
    const rs = Array.isArray(d.responses) ? d.responses : [];
    rows.push(['思想资源 / 传统', tr.length ? `${tr.length} 条；${tr.slice(0, 4).map((t) => `${short(t.local_name || t.id || '', 50)}${t.status ? `（${short(t.status, 40)}）` : ''}`).join('；')}` : '0 条']);
    rows.push(['当下思潮 / 运动', cu.length ? `${cu.length} 条；${cu.slice(0, 4).map((t) => `${short(t.local_name || t.id || '', 50)}${t.status ? `（${short(t.status, 40)}）` : ''}`).join('；')}` : '0 条']);
    rows.push(['回应 / 回响记录', rs.length ? `${rs.length} 条` : '0 条']);
  } else if (key === 'goals') {
    const claims = Array.isArray(d.claims) ? d.claims : [];
    rows.push(['承诺（claims）', claims.length ? `${claims.length} 条；${claims.slice(0, 6).map((c) => `${c.goalId || '?'}：${c.test_state || '?'}`).join('；')}` : '0 条']);
    rows.push(['检验状态分布', `已兑现 ${(d.fulfilled || []).length} · 部分兑现 ${(d.partiallyFulfilled || []).length} · 已破约 ${(d.broken || []).length} · 未检验 ${(d.untested || []).length} · 已重释 ${(d.reinterpreted || []).length} · 被收编 ${(d.captured || []).length}`]);
    rows.push(['失信承诺（promisesBroken）', Array.isArray(d.promisesBroken) && d.promisesBroken.length ? d.promisesBroken.slice(0, 4).map((x) => short(typeof x === 'string' ? x : (x.promise || x.statement || x.goalId || JSON.stringify(x)), 100)).join('；') : '']);
    rows.push(['未解析判准（unresolvedCriteria）', Array.isArray(d.unresolvedCriteria) && d.unresolvedCriteria.length ? `${d.unresolvedCriteria.length} 条；${d.unresolvedCriteria.slice(0, 3).map((x) => short(typeof x === 'string' ? x : JSON.stringify(x), 90)).join('；')}` : '']);
  } else if (key === 'consequences') {
    const items = Array.isArray(d.items) ? d.items : [];
    rows.push(['后果记录', `${d.count ?? items.length ?? 0} 条`]);
    rows.push(['最近后果文本（text_concise）', items.length ? items.slice(0, 3).map((o) => short(o.text_concise || o.text_explicit || o.id || '', 130)).join('；') : '尚无 H 后果记录']);
  } else if (key === 'accountability') {
    rows.push(['谁承受（whoBears）', bearerList(d.whoBears).join('；')]);
    rows.push(['谁下令（whoOrders）', flatText(d.whoOrders, 8)]);
    rows.push(['谁执行（whoExecutes）', flatText(d.whoExecutes, 8)]);
    rows.push(['谁得利（whoBenefits）', flatText(d.whoBenefits, 8)]);
    rows.push(['谁承担（whoPays）', flatText(d.whoPays, 8)]);
    rows.push(['未入账（unaccounted）', flatText(d.unaccounted, 8)]);
    rows.push(['沉默与被记录者（silences）', d.silences === 'unknown' ? 'unknown（state 不含 dossier 的 silences / recorded_by，不补造）' : (d.silences || '')]);
  }
  rows.push(['数据可用 / 缺失（unknown）', `${avail}${unknown.length ? `；缺失项：${unknown.join('、')}` : ''}`]);
  return dimBlock(key, title, rows);
}

/**
 * W4 史评 · 退席 · 继任面板（局面页、史评页共用）。
 * @param {{seat:any, session:any, ui:any, rerender:()=>void}} args
 */
export function renderW4LegacyPanel({ seat, session, ui, rerender }) {
  const state = session && session.state ? session.state : null;
  const panel = h('section', { class: 'panel w4-panel', id: 'w4-legacy' });
  panel.append(h('div', { class: 'panel-head' },
    h('div', null,
      h('h2', { class: 'panel-title' }, '史评 · 退席 · 继任（W4 真实接口）'),
      h('p', { class: 'panel-sub' }, '史评读 evaluateHistory 的六维事实（只列事实，不合成单一评分、不排座次、不设单一结论）；退席/声明结局走 retireSeat / declareEnding；继任候选与换席走 listSuccessorOptions / succeedTo。全部事实与原因来自内核返回。'),
    ),
    h('div', { class: 'panel-aside' }, h('span', { class: 'mono-id' }, 'W4')),
  ));
  const body = h('div', { class: 'panel-body' });
  panel.append(body);

  if (!state) {
    body.append(placeholderBlock({
      title: '内核未创建 state：史评 / 退席 / 继任不可用',
      tag: 'W4 不可用',
      lines: ['没有 state，读不到六维事实，也没有可执行的退席或继任动作。'],
    }));
    return panel;
  }
  if (!(state.meta && state.meta.content)) {
    body.append(placeholderBlock({
      title: '本席未载入席位包：史评 / 退席 / 继任面板不可用（W4 缺口）',
      tag: 'W4 缺口',
      lines: ['本面板只在已纳入 seat pack 的席位提供；没有真实内容时不显示候选、不摆按钮，也不补造史评事实。'],
      note: '其余席位由后续批次补齐。',
    }));
    return panel;
  }

  const ended = !!(state.ending && state.ending.declared === true);
  const api = legacyApiInfo();
  const hist = historySnapshot(state);
  const succ = listSuccessorsSafe(state);
  const ti = terminalInfo(state);
  const terminal = ti.isTerminal;

  // ---- 事实行 ----
  body.append(h('p', { class: 'legacy-scope', 'data-ui-scan': 'skip' }, `席位状态：${ended ? '已结束（state.ending.declared=true）' : '在席（state.ending 未声明）'} · ${endingFacts(state.ending)}`));
  body.append(h('p', { class: 'goal-scope' }, `内核接口：evaluateHistory ${yesNo(api.evaluateHistory)} · retireSeat ${yesNo(api.retireSeat)} · declareEnding ${yesNo(api.declareEnding)} · listSuccessorOptions ${yesNo(api.listSuccessorOptions)} · succeedTo/changeSeat ${yesNo(api.succeedTo)}。`));
  body.append(fine(`退席/声明结局须经确认；结束后目标动作与政策采纳不再可用（引擎返回 seat_ended），${terminal ? '已到时间轴终点（terminal）后时钟不再推进' : '世界时钟仍可推进'}。内核 W3/W4 不自动判定失败/崩解/被征服；任何结局都由调用方按证据显式声明，界面不提供统一胜负判定。`));
  if (terminal) {
    body.append(h('p', { class: 'terminal-fact-line', role: 'note', 'data-terminal-year': String(ti.terminalYear ?? ''), 'data-terminal-kind': ti.kind },
      `时间轴终点（${ti.terminalYear}）· ${ti.isExt ? (ti.is20c ? '20 世纪扩展终年（EXT20）' : '扩展终年（EXT20）') : '主盘终年 1900'}：state.status=terminal（${ti.ended && ti.ended.reason ? ti.ended.reason : 'terminal_year'}）；推进不再前进。以下为史评六维事实、退席/声明结局与继任候选（均走真实内核；不可用处只列事实与原因；终年事实与六维史评亦见「局面」页时间轴终点块）。`));
  }

  // ---- 上次操作结果（真实） ----
  const lastEnd = ui.lastEndingResult && ui.lastEndingResult.seatId === seat.id ? ui.lastEndingResult : null;
  if (lastEnd) {
    body.append(h('p', { class: `legacy-result legacy-result-ending ${lastEnd.ok ? 'is-ok' : 'is-error'}`, role: 'status', 'data-ui-scan': 'skip' }, `上次操作：${endingResultText(lastEnd)}`));
  }
  const lastSucc = ui.lastSuccessionResult && (ui.lastSuccessionResult.fromSeatId === seat.id || ui.lastSuccessionResult.toSeatId === seat.id) ? ui.lastSuccessionResult : null;
  if (lastSucc) {
    body.append(h('p', { class: `legacy-result legacy-result-succession ${lastSucc.ok ? 'is-ok' : 'is-error'}`, role: 'status', 'data-ui-scan': 'skip' }, `上次操作：${successionResultText(lastSucc)}`));
  }

  function persist() {
    try { const save = serializeState(state); if (save) session.save = save; } catch { /* ignore */ }
    persistSession();
  }

  function runRetire() {
    let res;
    try { res = retireSeatSafe(state, {}); } catch (e) { res = { ok: false, status: 'error', reason: 'engine_error', message: String(e && e.message ? e.message : e) }; }
    persist();
    ui.lastEndingResult = { seatId: seat.id, action: 'retire', ok: res.ok === true, status: res.status || (res.ok ? 'retired' : 'not_available'), ending: res.ending || null, reason: res.reason || null, code: res.code || null, message: res.message || null };
    ui.legacyConfirm = null;
    rerender();
  }

  function runDeclare(kindSelectEl, reasonEl) {
    const kind = kindSelectEl && kindSelectEl.value ? String(kindSelectEl.value) : 'other';
    const reason = reasonEl && typeof reasonEl.value === 'string' ? reasonEl.value : '';
    let res;
    try { res = declareEndingSafe(state, { kind, reason }); } catch (e) { res = { ok: false, status: 'error', reason: 'engine_error', message: String(e && e.message ? e.message : e) }; }
    persist();
    ui.lastEndingResult = { seatId: seat.id, action: 'declareEnding', ok: res.ok === true, status: res.status || (res.ok ? 'declared' : 'not_available'), kind, ending: res.ending || null, reason: res.reason || null, code: res.code || null, message: res.message || null };
    ui.legacyConfirm = null;
    rerender();
  }

  // ---- 退席 / 声明结局（需确认） ----
  const confirm = ui.legacyConfirm && ui.legacyConfirm.seatId === seat.id ? ui.legacyConfirm : null;
  if (!ended) {
    const box = h('div', { class: 'legacy-ending' });
    if (!confirm) {
      box.append(h('div', { class: 'legacy-actions' },
        h('button', { type: 'button', class: 'btn btn-ghost legacy-retire-btn', onClick: () => { ui.legacyConfirm = { seatId: seat.id, kind: 'retire' }; rerender(); } }, '主动退席…'),
        h('button', { type: 'button', class: 'btn btn-ghost legacy-declare-toggle', onClick: () => { ui.legacyConfirm = { seatId: seat.id, kind: 'declare' }; rerender(); } }, '按已有事实声明其他结局…'),
      ));
      box.append(fine('“主动退席”调用 retireSeat（kind=retire）；“声明其他结局”调用 declareEnding（需填理由，内核不自动判定）。两者都先展开确认块，确认后才写入 state.ending。'));
    } else if (confirm.kind === 'retire') {
      box.append(h('div', { class: 'legacy-confirm', 'data-kind': 'retire' },
        h('p', null, `确认主动退席？将写入 state.ending（kind=retire：主动退席，非系统判定）。此后目标动作与政策采纳不再可用（seat_ended），${terminal ? '已到时间轴终点（terminal）后时钟不再推进' : '世界时钟仍可推进'}；退席后可查看并选择继任。`),
        h('div', { class: 'legacy-confirm-actions' },
          h('button', { type: 'button', class: 'btn btn-primary legacy-confirm-yes', 'data-kind': 'retire', onClick: () => runRetire() }, '确认退席（结束本席）'),
          h('button', { type: 'button', class: 'btn btn-ghost legacy-confirm-no', onClick: () => { ui.legacyConfirm = null; rerender(); } }, '取消'),
        ),
      ));
    } else {
      const sel = h('select', { class: 'legacy-kind-select', 'aria-label': '结局种类' }, endingKindOptions().map((o) => h('option', { value: o.value }, o.label)));
      const reasonInput = h('input', { type: 'text', class: 'legacy-reason-input', placeholder: '按已有事实写清理由（非 retire 必填）', 'aria-label': '声明结局的理由' });
      box.append(h('div', { class: 'legacy-confirm', 'data-kind': 'declare' },
        h('p', null, '按已有事实显式声明结局（declareEnding）。内核不会自动判定；所选种类只作你此刻的事实声明，不是系统结论，也不代表任何统一胜负。'),
        h('div', { class: 'legacy-confirm-row' }, h('span', { class: 'goal-action-label' }, '结局种类'), sel),
        h('div', { class: 'legacy-confirm-row' }, h('span', { class: 'goal-action-label' }, '理由'), reasonInput),
        h('div', { class: 'legacy-confirm-actions' },
          h('button', { type: 'button', class: 'btn btn-primary legacy-confirm-yes', 'data-kind': 'declare', onClick: () => runDeclare(sel, reasonInput) }, '确认声明结局'),
          h('button', { type: 'button', class: 'btn btn-ghost legacy-confirm-no', onClick: () => { ui.legacyConfirm = null; rerender(); } }, '取消'),
        ),
      ));
    }
    body.append(box);
  } else {
    body.append(h('p', { class: 'legacy-ended-fact goal-empty', role: 'status' }, `本席已结束：${endingFacts(state.ending)} 不再提供退席/声明结局按钮；目标动作与政策采纳对已结束席位不可用（引擎返回 seat_ended）；${terminal ? '已到时间轴终点（terminal），时钟不再推进（ended.reason=terminal_year）。' : '世界时钟仍可推进。'}`));
  }

  // ---- 继任 / 换席候选 ----
  body.append(h('h3', { class: 'subhead' }, '继任 / 换席候选'));
  body.append(h('p', { class: 'goal-scope' }, `内核 listSuccessorOptions：${succ.ok
    ? `可用 · 返回 ${succ.options.length} 条候选${succ.options.length ? `（可选 ${succ.options.filter((o) => o.selectableNow).length} 条）` : ''}`
    : `不可用（${successorReasonText(succ.reason) || succ.reason || '未知原因'}）`}。`));
  const succHasExt20 = succ.options.some((o) => o && (o.extension === '20c' || /^seat\.20c\./.test(String(o.toSeatId || ''))));
  body.append(fine(succHasExt20
    ? '候选来自 20c 扩展继任/换席边（EXT20_SUCCESSOR_EDGES，W8 v1：独立于 canonical 480 边，条件性史例，不是唯一正史/强制剧本；确定性/条件/证据为内容声明）。只有“席位已结束 + 目标为 20c 席 + 边年不晚于当前年 + 目标 20c bundle 已纳入本构建”时才出现“继任到此席”按钮；不可用候选只列事实与原因，不摆灰按钮。'
    : '候选来自 canonical SUCCESSOR_EDGES（W1 工作图谱 480 条、每席若干条、status w1_working；证据/确定性/条件仍待核，不是唯一正史，也不把图谱写成必然）。只有“席位已结束 + 目标为席位 + 边年不晚于当前年 + 目标席内容包已纳入本构建”时才出现“继任到此席”按钮；不可用候选只列事实与原因，不摆灰按钮。'));

  if (!succ.ok) {
    body.append(h('p', { class: 'goal-empty goal-empty-fact' }, `继任候选不可用：${successorReasonText(succ.reason) || succ.reason || '未知原因'}${succ.error ? `（${short(succ.error, 90)}）` : ''}。`));
  } else if (!succ.options.length) {
    body.append(h('p', { class: 'goal-empty goal-empty-fact' }, '当前没有从本席出发的继任候选（引擎返回 count=0，事实）。'));
  } else {
    const list = h('div', { class: 'successor-list' });
    body.append(list);

    function handleSucceed(opt) {
      const tgt = targetContentFor(opt.toSeatId, opt);
      if (!tgt.hasContent) {
        ui.lastSuccessionResult = { fromSeatId: seat.id, fromName: seat.name, toSeatId: opt.toSeatId || null, toName: opt.toName || null, ok: false, status: 'not_available', reason: tgt.reason || 'target_content_missing', edgeId: opt.edgeId || null };
        rerender();
        return;
      }
      let res;
      try { res = succeedToSafe(state, { toId: opt.toSeatId, edgeId: opt.edgeId, entryYear: tgt.entryYear, content: tgt.content }); } catch (e) { res = { ok: false, status: 'error', reason: 'engine_error', message: String(e && e.message ? e.message : e) }; }
      if (res.ok && res.state) {
        const next = res.state;
        const toId = String(opt.toSeatId);
        const nextSession = {
          seatId: toId,
          entryYear: res.to && Number.isFinite(res.to.entryYear) ? res.to.entryYear : tgt.entryYear,
          worldMode: next.worldMode ?? session.worldMode ?? null,
          seed: next.seed ?? session.seed,
          state: next,
          engineError: null,
          contentMode: next.extension === '20c' ? 'ext20-pack' : 'seat-pack',
          extension: next.extension === '20c' ? '20c' : null,
          save: null,
        };
        try { nextSession.save = serializeState(next); } catch { /* ignore */ }
        setSession(nextSession);
        persistSession();
        ui.lastSuccessionResult = {
          fromSeatId: seat.id, fromName: seat.name,
          toSeatId: toId, toName: (res.to && res.to.seatName) || opt.toName || toId,
          entryYear: nextSession.entryYear, edgeId: opt.edgeId || null, edgeLabel: opt.label || opt.yearLabel || null,
          fromYear: res.from ? res.from.year ?? null : null, toYear: next.currentYear ?? null,
          extension: next.extension === '20c' ? '20c' : null, entryPeriod: next.entryPeriod ?? null,
          terminalYear: next.terminalYear ?? (next.world && next.world.terminalYear) ?? null,
          hasContent: Boolean(next.meta && next.meta.content), rulesEnabled: next.rules ? next.rules.enabled === true : null,
          ok: true, status: res.status || 'succeeded', note: res.note || null,
        };
        ui.legacyConfirm = null;
        const targetHash = `#/seat/${encodeURIComponent(toId)}/legacy`;
        if (window.location.hash === targetHash) rerender(); else window.location.hash = targetHash;
        return;
      }
      ui.lastSuccessionResult = {
        fromSeatId: seat.id, fromName: seat.name, toSeatId: opt.toSeatId || null, toName: opt.toName || null,
        ok: false, status: res.status || 'not_available', reason: res.reason || null, code: res.code || null, message: res.message || null, edgeId: opt.edgeId || null,
      };
      rerender();
    }

    for (const opt of succ.options) {
      const reasons = Array.isArray(opt.reasons) ? opt.reasons.slice() : [];
      const isSeat = opt.toType === 'seat';
      const tgt = isSeat ? targetContentFor(opt.toSeatId, opt) : { hasContent: false, entryYear: null, reason: 'target_ai_entity_not_playable_w3' };
      const canClick = opt.selectableNow === true && tgt.hasContent;
      if (opt.selectableNow === true && !tgt.hasContent) reasons.push(tgt.reason || 'target_content_missing');
      const rows = [
        ['目标', `${opt.toName || '（未写名）'}${opt.toId ? ` · ${opt.toId}` : ''}`],
        ['目标类型', isSeat ? `席位（seat）${opt.toSeatId ? ` · ${opt.toSeatId}` : ''}` : (opt.toType === 'ai' ? `AI / 世界体系实体（ai）${opt.toAiId ? ` · ${opt.toAiId}` : ''}` : String(opt.toType || '未写'))],
        ['继任边', `${opt.edgeId || '（无 id）'}${opt.label ? ` · ${opt.label}` : ''}${opt.edgeKind ? ` · ${opt.edgeKind}` : ''}`],
        ['边年 / 标签', `${opt.year !== null && opt.year !== undefined ? formatYear(opt.year) : '未写'}${opt.yearLabel ? `（标签 ${opt.yearLabel}）` : ''}`],
        ['时机', timingLabel(opt.timing, opt.year, state.currentYear)],
        ['确定性', certaintyLabel(opt.certainty)],
        ['证据状态', evidenceStatusLabel(opt.evidenceStatus)],
        ['边状态', opt.status || ''],
        ['条件', flatText(opt.conditions, 6)],
        ['证据', flatText(opt.evidence, 5)],
        ['争议', flatText(opt.disputes, 5)],
        ['权重', opt.weight !== null && opt.weight !== undefined ? String(opt.weight) : ''],
        ['说明', opt.note ? short(opt.note, 180) : ''],
      ];
      if (opt.requiresContent) rows.push(['需目标内容', tgt.hasContent ? `已纳入（匹配入局年 ${tgt.entryYear}）` : '未纳入当前构建（requiresContent=true）']);
      if (opt.extension === '20c') rows.push(['来源清单', '20c 扩展继任边（独立于 canonical 480 边；条件性史例，非唯一正史）']);

      let action;
      if (canClick) {
        action = h('div', { class: 'successor-action' },
          h('button', { type: 'button', class: 'btn btn-primary btn-sm successor-btn', 'data-to': opt.toSeatId, 'data-edge': opt.edgeId || '', 'data-entry-year': tgt.entryYear, onClick: () => handleSucceed(opt) }, '继任到此席'),
          h('span', { class: 'fine' }, `以其入局年 ${tgt.entryYear} 开新局；同 seed/worldMode（世界参数不重置）；不继承旧席资源、不读档回溯；世界级 AI/他席/网络状态本批未迁移。`),
        );
      } else {
        const rs = reasons.map(successorReasonText).filter(Boolean);
        action = h('p', { class: 'successor-unavailable' }, `当前不可选：${rs.length ? rs.join('；') : '引擎未给出可选原因'}。${opt.selectableNow === true && !tgt.hasContent ? '目标内容包未纳入当前构建 → 不提供按钮（无内容不建席）。' : ''}`);
      }

      list.append(h('article', { class: 'successor-item', 'data-to': opt.toSeatId || opt.toId || '', 'data-selectable': canClick ? '1' : '0', 'data-to-type': opt.toType || '' },
        h('div', { class: 'successor-head' },
          h('h4', { class: 'successor-name', 'data-ui-scan': 'skip' }, `${opt.toName || '（未写名）'} · ${opt.toId || ''}`),
          badge(isSeat ? '目标为席位' : 'AI / 世界体系实体', 'badge-plain'),
          opt.extension === '20c' ? badge('20c 扩展边', 'badge-plain') : null,
          opt.selectableNow ? badge('引擎判定可选（selectableNow）', 'badge-evidence') : pendingTag('当前不可选（事实与原因见下）'),
        ),
        fields(rows),
        action,
      ));
    }
  }
  if (succ.note) body.append(h('p', { class: 'fine', 'data-ui-scan': 'skip' }, `引擎说明：${succ.note}`));

  // ---- 史评 · 六维事实 ----
  body.append(h('h3', { class: 'subhead' }, '史评 · 六维事实（evaluateHistory）'));
  if (!hist.ok) {
    const why = hist.reason === 'history_api_unavailable' ? '内核未导出 evaluateHistory'
      : hist.reason === 'no_state' ? '没有 state'
        : hist.reason === 'engine_error' ? `内核调用异常（${short(hist.error, 90)}）`
          : `内核返回 ok:false（${hist.reason || '未知原因'}）`;
    body.append(h('p', { class: 'goal-empty goal-empty-fact' }, `史评不可用：${why}。不显示替代的评分或结论。`));
  } else {
    const H = hist.history || {};
    const dims = H.dimensions && typeof H.dimensions === 'object' ? H.dimensions : {};
    body.append(h('p', { class: 'goal-scope' }, `evaluateHistory：${H.seatName || H.seatId || seat.name} · ${H.year !== undefined ? formatYear(H.year) : '年份未写'} · 入局 ${H.entryYear !== undefined ? formatYear(H.entryYear) : '未写'} · 已历 ${H.yearsSinceEntry ?? '?'} 年 · 世界模式 ${H.worldMode || '未写'} · status ${H.status || '未写'}。`));
    body.append(h('div', { class: 'history-dims' },
      renderHistoryDim(dims, 'production', '① 生产（production）'),
      renderHistoryDim(dims, 'policies', '② 政策（policies）'),
      renderHistoryDim(dims, 'ideas', '③ 思潮（ideas）'),
      renderHistoryDim(dims, 'goals', '④ 目标（goals）'),
      renderHistoryDim(dims, 'consequences', '⑤ 后果（consequences）'),
      renderHistoryDim(dims, 'accountability', '⑥ 问责（accountability）'),
    ));
    const unknown = Array.isArray(H.unknown) ? H.unknown : [];
    if (unknown.length) body.append(h('p', { class: 'fine' }, `整份史评的缺失项（unknown）：${unknown.join('、')}（缺失即标 unknown，不补造）。`));
    const notes = Array.isArray(H.notes) ? H.notes : [];
    if (notes.length) body.append(h('p', { class: 'fine', 'data-ui-scan': 'skip' }, `内核说明：${notes.slice(0, 4).join('；')}`));
    const ft = H.failureTriggers;
    if (ft && typeof ft === 'object') body.append(h('p', { class: 'fine', 'data-ui-scan': 'skip' }, `失败/崩解自动判定：${ft.available ? '可用' : '不可用（本批没有自动判定）'}${ft.note ? ` — ${ft.note}` : ''}。`));
    body.append(fine('史评只列生产、政策、思潮、目标、后果、问责六维事实与缺失项（unknown）；不合成单一评分或单一结论，也不把某一结局写成必然。'));
  }

  // ---- W5/W6：事件窗口 / 重要节点（W6 起真实交互：处置/忽略/推进节点步；无内容只给事实句，不放假事件） ----
  body.append(renderEventsPanel(state, { seat, session, ui, rerender }));

  // ---- W6：失败/崩解条件（内容驱动 · 只读；无定义则事实句，不显示按钮） ----
  try {
    const eng = engineApi();
    if (typeof eng.listFailureConditions === 'function') {
      const fr = eng.listFailureConditions(state);
      const fBox = h('div', { class: 'failure-block', id: 'w6-failures' });
      fBox.append(h('h3', { class: 'subhead' }, '失败 / 崩解条件（内容驱动 · 只读）'));
      const conds = fr && Array.isArray(fr.conditions) ? fr.conditions : [];
      if (!fr || fr.ok !== true) {
        fBox.append(h('p', { class: 'goal-empty goal-empty-fact' }, `listFailureConditions 不可用${fr && fr.reason ? `（${fr.reason}）` : ''}：不显示条件、不造假。`));
      } else if (!conds.length) {
        fBox.append(h('p', { class: 'goal-empty goal-empty-fact' }, `本席没有 failureConditions 定义（status=${fr.status || 'none'}，0 条）：不显示失败/崩解条件与按钮；引擎不会自动判定本席失败或崩解（不造假）。${fr.alreadyEnded ? '（本席已结束，见上）' : ''}`));
      } else {
        fBox.append(h('p', { class: 'goal-scope' }, `内核 listFailureConditions：${conds.length} 个失败/崩解条件（status=${fr.status}；只读评估，不写 ending；自动结局由引擎 tick 的 ending 阶段或显式 checkFailureConditions 触发并写入 state.ending，界面不提供假“触发失败”按钮）。`));
        const flist = h('div', { class: 'event-list failure-list' });
        for (const c of conds) {
          flist.append(h('article', { class: 'event-item failure-item', 'data-failure': c.id || '' },
            h('div', { class: 'event-head' },
              h('h4', { class: 'event-name', 'data-ui-scan': 'skip' }, `${c.name || c.id || '失败条件'}`),
              badge(String(c.kind || 'kind 未写'), 'badge-plain'),
              c.met ? badge('已满足（met）', 'badge-evidence') : pendingTag('未满足（met=false）'),
            ),
            fields([
              ['说明', c.description ? short(c.description, 200) : ''],
              ['持续年（已持续 / 需要）', `${c.consecutiveYears ?? '?'} / ${c.requiredYears ?? '?'} 年${c.sinceYear !== null && c.sinceYear !== undefined ? `（自 ${c.sinceYear} 年起）` : ''}`],
              ['将触发（wouldTrigger）', c.wouldTrigger === undefined || c.wouldTrigger === null ? '' : (c.wouldTrigger ? 'true（已满足触发条件；tick ending 阶段/显式评估将写入自动结局）' : 'false（尚未满足；不写 ending）')],
              ['缺失项（missing）', Array.isArray(c.missing) && c.missing.length ? c.missing.join('、') : ''],
              ['阈值细节（thresholds）', (() => { const arr = Array.isArray(c.thresholds) ? c.thresholds : (Array.isArray(c.thresholdDetails) ? c.thresholdDetails : []); return arr.length ? arr.map((t) => `${t.region || '?'}:${t.register || '?'} ${t.current ?? '?'}${t.unit ? ` ${t.unit}` : ''} ${t.op || ''} ${t.value ?? '?'}（持续 ${t.sustainedYears ?? 0}/${t.requiredYears ?? '?'} 年${(t.resolved ?? t.met) ? '，已达' : '，未达'}${t.sinceYear !== null && t.sinceYear !== undefined ? `，自 ${t.sinceYear}` : ''}）`).join('；') : ''; })()],
              ['内容所指承受者（whoBears）', Array.isArray(c.whoBears) && c.whoBears.length ? c.whoBears.join('、') : ''],
              ['证据（evidence_refs）', Array.isArray(c.evidence_refs) && c.evidence_refs.length ? c.evidence_refs.slice(0, 4).map((x) => short(typeof x === 'string' ? x : JSON.stringify(x), 90)).join('；') : ''],
            ]),
          ));
        }
        fBox.append(flist);
      }
      if (fr && fr.alreadyEnded && fr.ending) fBox.append(h('p', { class: 'fine', 'data-ui-scan': 'skip' }, `本席已结束（ending）：${endingFacts(fr.ending)}`));
      fBox.append(fine('失败/崩解条件为内容驱动（state.failureConditions）；无定义时 status=none、不显示按钮/不造假；自动结局由引擎写入 state.ending（auto=true）并在史评/退席面板如实显示，界面只读展示、不提供假“触发失败”按钮。'));
      body.append(fBox);
    }
  } catch { /* ignore */ }

  body.append(fine('W4–W6 已接“史评 / 退席 / 继任”真实接口与“事件窗口 / 重要节点”真实交互（resolveEventWindow / advanceNodeStep；结果持久化在 state）；无 events/nodes 的席只给事实句，不造假事件/节点。失败崩解自动判定 UI、继任后的世界级网络与他席迁移未做（W7+）；没有假按钮或假候选。'));
  return panel;
}

/** 独立“史评 · 继任”页（subnav：史评·继任）。 */
export function renderW4LegacyView({ seat, session, ui, rerender }) {
  return h('div', { class: 'shell-view legacy' },
    h('div', { class: 'archive-head' },
      h('p', { class: 'eyebrow' }, '史评 · 退席 · 继任（W4 真实接口）'),
      h('p', { class: 'archive-note' }, '这一页只呈现内核真实 state 与 canonical 继任工作图谱：六维史评、退席/声明结局、继任候选与真实换席。不合成单一评分或单一结论，不自动判定失败或统一成败。'),
    ),
    renderW4LegacyPanel({ seat, session, ui, rerender }),
    fine('W4 是工程批次，不是完整游戏：AI 世界 UI、事件/节点、完整玩法与继任后的世界级迁移待 W5+。'),
  );
}
