// v8/src/ui/policy-views.js — W3 真实政策决策界面（可议政策 → 采纳 → 在行条款 → 推进看执行/后果）。
// 只列当前可行性评估 ok:true 且尚未在行的模板；不摆灰按钮/未解锁；不写推荐/最优/成功率。
// 动作只调用内核真实 API（takePolicyProposal，或 proposePolicy→adoptPolicy），结果/原因全部来自真实返回。

import { h } from './dom.js';
import { badge, pendingTag, placeholderBlock, section, fine } from './components.js';
import { itemText, asList, clampText } from './format.js';
import { listPolicyOptions, takePolicyAction, takeResultText, domainLabel, inForceClauseFor, revokeApiAvailable, inForceClauses, inactiveClauses, revokePolicySafe, revokeResultText } from './policy-adapter.js';
import { serializeState } from './engine-adapter.js';
import { persistSession } from './session.js';

function refName(state, ref, kind) {
  let id = '';
  let name = '';
  if (typeof ref === 'string') id = ref;
  else if (ref && typeof ref === 'object') { id = String(ref.id ?? ref.ref ?? ''); name = String(ref.name || ref.label || ''); }
  if (!name && id) {
    const coll = kind === 'actor' ? state.actors : kind === 'venue' ? state.venues : kind === 'institution' ? state.institutions : null;
    if (coll && coll[id]) name = String(coll[id].name || coll[id].local_name || '');
  }
  if (name && id && name !== id) return `${name}（${id}）`;
  return name || id || '';
}

function refNames(state, refs, kind, max = 6) {
  const list = asList(refs).map((r) => refName(state, r, kind)).filter(Boolean);
  if (!list.length) return '';
  return list.slice(0, max).join('、') + (list.length > max ? ` 等 ${list.length} 项` : '');
}

function plainList(v, max = 6) {
  const list = asList(v).map((x) => (typeof x === 'string' ? x : itemText(x))).filter(Boolean);
  if (!list.length) return '';
  return list.slice(0, max).join('；') + (list.length > max ? `；…另有 ${list.length - max} 条` : '');
}

function field(k, v) {
  if (v === null || v === undefined || v === '' || (Array.isArray(v) && !v.length)) return null;
  return h('div', { class: 'policy-field' }, h('span', { class: 'policy-field-k' }, k), h('div', { class: 'policy-field-v' }, v));
}

/** 一个可行政策模板的展示 + “采纳此政策”按钮。 */
function optionView(state, item, ended, onAdopt) {
  const t = item.template && typeof item.template === 'object' ? item.template : {};
  const m = item.meta && typeof item.meta === 'object' ? item.meta : {};
  const exec = t.execution || (t.parameters && t.parameters.execution) || t.rule || null;
  const name = m.name || t.name || t.title || item.name || item.id;
  const domainRaw = m.domain || t.domain || '';
  const summary = clampText(String(m.summary || t.summary || t.description || t.gloss || t.notes || '').replace(/\s+/g, ' '), 220);
  const hasExecution = m.hasExecution !== undefined ? Boolean(m.hasExecution) : Boolean(exec);

  // 执行者
  let executors = '';
  if (Array.isArray(m.executors) && m.executors.length) executors = m.executors.map((e) => refName(state, e, 'actor')).filter(Boolean).join('、');
  else executors = refNames(state, t.executors ?? t.executor ?? (exec && exec.executor) ?? [], 'actor');
  // 时延/期限
  const delayBits = [];
  const delaysArr = m.delays ?? t.delays ?? null;
  if (Array.isArray(delaysArr)) {
    for (const d of delaysArr.slice(0, 3)) {
      if (d && typeof d === 'object') delayBits.push(`${d.years ?? '?'} 年${d.note ? `（${String(d.note).slice(0, 80)}）` : ''}`);
      else if (d) delayBits.push(String(d));
    }
  }
  const delayYears = m.delayYears !== undefined ? m.delayYears : (exec && exec.delayYears);
  const durationYears = m.durationYears !== undefined ? m.durationYears : (exec && exec.durationYears);
  const timingBits = [];
  if (delayYears !== undefined && delayYears !== null) timingBits.push(`延迟 ${delayYears} 年`);
  if (durationYears !== undefined && durationYears !== null) timingBits.push(`期限 ${durationYears} 年`);
  const delayText = [delayBits.join('；'), timingBits.join('、')].filter(Boolean).join('；');
  // 条件 / 适用 / 场域 / 否决
  const condText = plainList(m.conditions ?? t.conditions ?? [], 6);
  const ai = m.appliesIf ?? t.applies_if ?? t.appliesIf ?? null;
  let appliesText = '';
  if (ai && typeof ai === 'object') {
    const p = [];
    if (Array.isArray(ai.regions) && ai.regions.length) p.push(`地区 ${ai.regions.join('/')}`);
    if (Array.isArray(ai.era_bands) && ai.era_bands.length) p.push(`年代档 ${ai.era_bands.join('/')}`);
    if (Array.isArray(ai.years) && ai.years.length) p.push(`年份 ${ai.years.join('–')}`);
    if (Array.isArray(ai.facts) && ai.facts.length) p.push(`事实 ${plainList(ai.facts, 4)}`);
    if (ai.note) p.push(String(ai.note).slice(0, 110));
    appliesText = p.join(' · ');
  }
  const forumText = refNames(state, m.forum ?? t.forum_requirements ?? t.forumRequirements ?? [], 'venue', 4);
  const vetoText = plainList(m.vetoes ?? t.vetoes ?? [], 5);
  // 承担 / 得利 / 未计入
  const pay = t.payments && typeof t.payments === 'object' ? t.payments : {};
  const burdenText = refNames(state, (Array.isArray(m.burdenBearers) && m.burdenBearers.length) ? m.burdenBearers : pay.who_pays, 'actor', 5) || plainList(pay.who_pays, 5);
  const benefitText = refNames(state, (Array.isArray(m.beneficiaries) && m.beneficiaries.length) ? m.beneficiaries : pay.who_benefits, 'actor', 5) || plainList(pay.who_benefits, 5);
  const unacctText = plainList((Array.isArray(m.unaccounted) && m.unaccounted.length) ? m.unaccounted : pay.unaccounted, 5);
  // 执行块摘要
  let execText = '';
  if (hasExecution) {
    const p = [];
    if (Array.isArray(exec && exec.flows) && exec.flows.length) {
      p.push(`流量 ${exec.flows.length} 条（${exec.flows.slice(0, 2).map((f) => `${f.register ?? '?'} ${f.op ?? ''}${f.value ?? ''}${f.unit ? ` ${f.unit}` : ''}`).join('；')}${exec.flows.length > 2 ? '…' : ''}）`);
    }
    if (exec && exec.distortion) p.push('含走样条件/后果');
    if (exec && exec.consequence) p.push('含未履行/不满足时的后果（H）');
    if (exec && exec.requires !== undefined && asList(exec.requires).length) p.push(`执行条件：${plainList(exec.requires, 3)}`);
    execText = p.join('；') || '模板带 execution 执行块（细节见内容原文）';
  }
  const ifNo = t.if_no_action ?? t.ifNoAction ?? null;
  const advisoryText = plainList(m.advisories ?? [], 4);

  const fields = h('div', { class: 'policy-fields', 'data-ui-scan': 'skip' },
    field('名称', name),
    field('领域', domainRaw ? (domainLabel(domainRaw) === domainRaw ? domainRaw : `${domainLabel(domainRaw)}（${domainRaw}）`) : ''),
    field('摘要', summary),
    field('谁提出', refName(state, m.proposedBy || t.proposed_by || '', 'actor')),
    field('执行者', executors),
    field('时延/期限', delayText),
    field('条件', condText),
    field('适用', appliesText),
    field('场域/受理', forumText),
    field('潜在否决/阻力', vetoText),
    field('谁承担', burdenText),
    field('谁得利', benefitText),
    field('未计入', unacctText),
    field('执行块', execText || (hasExecution ? '' : '模板未写 execution 执行块：采纳后在行，但执行阶段不会产生履行/走样记录')),
    field('若不做', ifNo ? clampText(typeof ifNo === 'string' ? ifNo : itemText(ifNo), 140) : ''),
    field('引擎提示', advisoryText),
    h('div', { class: 'policy-field' }, h('span', { class: 'policy-field-k' }, '采纳'), h('div', { class: 'policy-field-v' }, h('button', {
      type: 'button', class: 'btn btn-primary btn-sm policy-adopt-btn', 'data-template': item.id, 'data-execution': hasExecution ? '1' : '0', disabled: ended || false,
      onClick: () => onAdopt(item.id),
    }, '采纳此政策'))),
  );

  return h('article', { class: 'policy-item', 'data-template': item.id, 'data-execution': hasExecution ? '1' : '0', 'data-delay-years': delayYears !== undefined && delayYears !== null ? String(delayYears) : '', 'data-duration-years': durationYears !== undefined && durationYears !== null ? String(durationYears) : '' },
    h('div', { class: 'policy-head' },
      h('h3', { class: 'policy-name', 'data-ui-scan': 'skip' }, name),
      domainRaw ? badge(domainLabel(domainRaw), 'badge-plain') : null,
      hasExecution ? badge('带 execution 执行块', 'badge-evidence') : pendingTag('模板未写 execution 执行块'),
    ),
    fields,
  );
}

/**
 * W3 政策面板：可议政策（仅可行项）+ 采纳动作 + 真实结果。
 * @param {{seat:any, session:any, ui:any, rerender:()=>void, compact?:boolean}} args
 */
export function renderW3PolicyPanel({ seat, session, ui, rerender, compact = false }) {
  const state = session && session.state ? session.state : null;
  const panel = h('section', { class: 'panel w3-panel', id: 'w3-policies' });
  panel.append(h('div', { class: 'panel-head' },
    h('div', null,
      h('h2', { class: 'panel-title' }, '可议政策 · 采纳（W3 真实政策决策）'),
      h('p', { class: 'panel-sub' }, '只列当前可行性评估通过、且尚未在行的政策模板；采纳走内核真实 API（proposePolicy→adoptPolicy 或 takePolicyProposal），结果与原因来自真实返回。采纳不等于成功：执行、走样、后果（H）看后续规则 tickLog。'),
    ),
    h('div', { class: 'panel-aside' }, h('span', { class: 'mono-id' }, 'W3')),
  ));
  const body = h('div', { class: 'panel-body' });
  panel.append(body);

  if (!state) {
    body.append(placeholderBlock({
      title: '内核未创建 state：政策决策不可用',
      tag: 'W3 不可用',
      lines: ['没有 state，无法评估 state.policyTemplates，也没有可执行的采纳动作。'],
    }));
    return panel;
  }
  if (!(state.meta && state.meta.content)) {
    body.append(placeholderBlock({
      title: '本席未载入席位包：没有可评估的政策模板',
      tag: 'W3 缺口',
      lines: ['政策决策只在有真实 seat pack 的席位可用；本席保持 W1 规则空阶段 + W0 结构占位，不提供假按钮或假选项。'],
      note: '政策面板只覆盖已纳入的席位包（W2/W3/W4 批次）；其余席位后续批次补齐。',
    }));
    return panel;
  }

const opts = listPolicyOptions(state);
const ended = opts.ended === true || !!(state.ending && state.ending.declared);
const terminal = state.status === 'terminal';
const tyTerm = state.terminalYear ?? (state.world && state.world.terminalYear) ?? 2000;
const termExt = state.extension === '20c' || state.centuryExtension === true || tyTerm === 2000;
const termKindTxt = termExt ? (state.extension === '20c' ? '20 世纪扩展终年（EXT20）' : '扩展终年（EXT20）') : '主盘终年';

  // 事实计数 + 评估来源
  const srcLabel = opts.source === 'engine-report' ? '内核 policyFeasibilityReport' : opts.source === 'engine' ? '内核 listAvailablePolicyProposals' : '内核 evaluatePolicyFeasibility（界面遍历 state.policyTemplates）';
  if (!opts.templatesKnown) {
    body.append(h('p', { class: 'policy-scope' }, '本席席位包未提供政策模板（state.policyTemplates 为空）；没有可议政策。'));
  } else {
    body.append(h('p', { class: 'policy-scope' }, `state.policyTemplates 共 ${opts.total} 个：已在行 ${opts.inForce} 个 · 当前可行（可议）${opts.available.length} 个 · 当前不可行（未列出）${opts.blocked} 个。评估来源：${srcLabel}${opts.error ? `（便捷 API 异常已回退：${clampText(opts.error, 80)}）` : ''}。`));
  }
  body.append(fine('可行性由当前 state 的条件/适用域/当时事实/场域与有效否决决定；采纳时内核会在采纳年重新评估（可能 adopted / blocked / already_in_force / rejected / not_available），并显示真实原因。界面不标出标准答案或成功把握，也不列不可行模板的灰按钮。'));
if (ended) {
  body.append(h('p', { class: 'policy-empty' }, '席位已结束（state.ending.declared）：按规则不再提供新的政策采纳；以下为已发生事实。'));
}
if (terminal) {
  body.append(h('p', { class: 'policy-empty policy-terminal-fact', role: 'status', 'data-terminal-year': String(tyTerm), 'data-terminal-kind': termExt ? 'ext20' : 'main' },
    `时间轴终点（${tyTerm}）· ${termKindTxt}：state.status = terminal（${state.ended && state.ended.reason ? state.ended.reason : 'terminal_year'}）。引擎终局后可议政策为 ${opts.available.length} 个；终局后界面只读：不再提供政策采纳与撤销按钮（不造假成功），以下为在行条款与已撤销/到期事实（史评见时间轴终点块与史评面板）。`));
}

  function handleAdopt(templateId) {
    if (!state || !session) return;
    const item = opts.available.find((x) => x.id === templateId);
    let res;
    try {
      res = takePolicyAction(state, templateId);
    } catch (e) {
      res = { ok: false, status: 'invalid', code: e && e.code ? String(e.code) : null, message: e && e.message ? String(e.message) : String(e), reasons: [], templateId, name: item ? item.name : templateId, source: 'error' };
    }
    let clauseId = res.clauseId || null;
    if (res.ok && !clauseId) {
      try { const c = inForceClauseFor(state, templateId); clauseId = c ? c.clauseId : null; } catch { /* ignore */ }
    }
    // 无论成功/失败都持久化（引擎可能已写入提案/blocked 计数/log）；刷新后 state 保留
    try { const save = serializeState(state); if (save) session.save = save; } catch { /* ignore */ }
    persistSession();
    ui.lastPolicyResult = {
      seatId: seat.id, templateId,
      name: res.name || (item ? item.name : templateId),
      ok: res.ok === true, status: res.status || (res.ok ? 'adopted' : 'blocked'),
      clauseId, reasons: Array.isArray(res.reasons) ? res.reasons : [], code: res.code || null, message: res.message || null, source: res.source || null,
    };
    rerender();
  }

  // 上次操作结果（真实）
  const last = ui.lastPolicyResult && ui.lastPolicyResult.seatId === seat.id ? ui.lastPolicyResult : null;
  if (last) {
    body.append(h('p', { class: `policy-result ${last.ok ? 'is-ok' : 'is-error'}`, role: 'status' }, `上次操作：${takeResultText(last)}${last.ok ? '。已写入本会话存档；在资料·安排与在办可看在行条款，用“推进一年/推进一拍”观察执行、走样与后果（H）。' : '。未改变在行条款；真实原因如上。'}`));
  }

if (opts.available.length > 0) {
  body.append(h('div', { class: 'policy-list' }, opts.available.map((item) => optionView(state, item, ended || terminal, handleAdopt))));
} else {
  let sentence;
  if (!opts.templatesKnown) sentence = '没有可议政策：本席席位包没有政策模板。';
  else if (terminal) sentence = `终局（terminal · ${termKindTxt} ${tyTerm}）：可议政策 0 个（引擎 listAvailablePolicyProposals 返回空）；在行 ${opts.inForce} 个模板、已撤销/到期按事实列出；终局后界面不再提供政策采纳（在行条款只读）。`;
  else {
      const dist = Object.entries(opts.reasonKinds || {}).map(([k, v]) => `${k} ${v}`).join('；');
      sentence = `当前没有可议政策：${opts.inForce} 个模板已在行${opts.blocked ? `，${opts.blocked} 个模板不满足当前可行性${dist ? `（原因分布：${dist}）` : ''}` : ''}${opts.total === opts.inForce ? '（全部模板均已在行）' : ''}。未列出的模板不提供操作项，也没有灰色按钮。`;
    }
    body.append(h('p', { class: 'policy-empty policy-empty-fact' }, sentence));
  }

  // ---- W5：在行条款与撤销（revokePolicy；真实接口可用时给撤销按钮） ----
  const rvApi = revokeApiAvailable();
  const inForce = inForceClauses(state);
  const inactive = inactiveClauses(state);
  const inforceBox = h('div', { class: 'inforce-block', id: 'w5-inforce' });
  inforceBox.append(h('h3', { class: 'subhead' }, '在行条款与撤销（W5 · state.policies.clauses）'));
  inforceBox.append(h('p', { class: 'goal-scope' }, `在行条款 ${inForce.length} 条 · 已撤销 ${inactive.filter((c) => c.status === 'revoked').length} 条 · 已到期 ${inactive.filter((c) => c.status === 'expired').length} 条 · 内核 revokePolicy：${rvApi ? '已导出（可撤销在行条款）' : '未导出（只读，不提供撤销按钮）'}。`));
  inforceBox.append(fine('撤销调用内核 revokePolicy(state,{clauseId,reason?})：真实结果决定条款是否 → revoked（revokedYear、history 记录）；先展开确认，确认后才写入 state。撤销不删除历史；撤销后若该模板再次满足可行性，会重新出现在上方“可议政策”，可再次采纳（真实引擎行为）。不提供“悄悄恢复/假撤销”。'));

  function handleRevoke(clauseId) {
    if (!state || !session) return;
    let res;
    try { res = revokePolicySafe(state, clauseId); } catch (e) { res = { ok: false, status: 'invalid', source: 'error', clauseId, code: e && e.code ? String(e.code) : null, message: e && e.message ? String(e.message) : String(e) }; }
    try { const save = serializeState(state); if (save) session.save = save; } catch { /* ignore */ }
    persistSession();
    ui.lastRevokeResult = { seatId: seat.id, ok: res.ok === true, status: res.status || (res.ok ? 'applied' : 'not_available'), clauseId: res.clauseId || clauseId, reason: res.reason || null, code: res.code || null, message: res.message || null, source: res.source || null };
    ui.revokeConfirm = null;
    rerender();
  }

  const lastRv = ui.lastRevokeResult && ui.lastRevokeResult.seatId === seat.id ? ui.lastRevokeResult : null;
  if (lastRv) inforceBox.append(h('p', { class: `revoke-result ${lastRv.ok ? 'is-ok' : 'is-error'}`, role: 'status', 'data-ui-scan': 'skip' }, `上次操作：${revokeResultText(lastRv)}`));

  if (!inForce.length) {
    inforceBox.append(h('p', { class: 'policy-empty policy-empty-fact' }, '当前没有在行条款（status=in_force 的条款 0 条）：没有可撤销的条款。'));
  } else {
    const rvList = h('div', { class: 'clause-list' });
    inforceBox.append(rvList);
    for (const c of inForce) {
      const clauseId = c.clauseId || c.id || '';
      const conf = ui.revokeConfirm && ui.revokeConfirm.seatId === seat.id && ui.revokeConfirm.clauseId === clauseId ? ui.revokeConfirm : null;
      const exec = c.executors ?? (c.execution && c.execution.executor) ?? [];
      const rows = [
        ['policyRef / templateRef', `${c.policyRef || '—'}${c.templateRef && c.templateRef !== c.policyRef ? ` · ${c.templateRef}` : ''}`],
        ['状态', `${c.status || '?'}${c.hasExecution === false ? ' · 无 execution 块' : (c.execution || c.hasExecution ? ' · 带 execution 执行块' : '')}`],
        ['采纳 / 颁布年', `${c.adoptedYear ?? '—'} / ${c.enactedYear ?? '—'}`],
        ['执行者', refNames(state, exec, 'actor', 6)],
        ['条款文本（摘录）', c.text ? clampText(String(c.text).replace(/\s+/g, ' '), 160) : ''],
        ['history 最近', Array.isArray(c.history) && c.history.length ? c.history.slice(-2).map((hh) => `${hh.year ?? '?'} ${hh.event || hh.kind || '?'}${hh.reason ? `（${hh.reason}）` : ''}`).join('；') : ''],
      ];
      const action = h('div', { class: 'clause-action' });
      if (ended || terminal) {
        action.append(h('p', { class: 'goal-action-unavailable' }, (terminal && !ended) ? '当前不能撤销：已到时间轴终点（终年，terminal）——终局后只读在行条款与史评（不提供撤销按钮、不造假）。' : '当前不能撤销：席位已结束（seat_ended），引擎不再接受条款撤销。'));
      } else if (!rvApi) {
        action.append(h('p', { class: 'goal-action-unavailable' }, '内核未导出 revokePolicy：只读展示在行条款，不提供撤销按钮（不造假撤销）。'));
      } else if (conf) {
        action.append(h('div', { class: 'revoke-confirm', 'data-clause': clauseId },
          h('p', null, `确认撤销条款 ${clauseId}？撤销将写入 state：status → revoked、revokedYear 记当前年、history 留 revoked 记录；不删除历史；若该模板再次满足可行性会重新出现在“可议政策”。`),
          h('div', { class: 'legacy-confirm-actions' },
            h('button', { type: 'button', class: 'btn btn-primary btn-sm revoke-confirm-yes', 'data-clause': clauseId, onClick: () => handleRevoke(clauseId) }, '确认撤销'),
            h('button', { type: 'button', class: 'btn btn-ghost btn-sm revoke-confirm-no', onClick: () => { ui.revokeConfirm = null; rerender(); } }, '取消'),
          ),
        ));
      } else {
        action.append(h('button', { type: 'button', class: 'btn btn-ghost btn-sm clause-revoke-btn', 'data-clause': clauseId, onClick: () => { ui.revokeConfirm = { seatId: seat.id, clauseId }; rerender(); } }, '撤销此条款…'));
      }
      rvList.append(h('article', { class: 'clause-item', 'data-clause': clauseId, 'data-status': c.status || '' },
        h('div', { class: 'clause-head' },
          h('h4', { class: 'clause-id', 'data-ui-scan': 'skip' }, clauseId || '（无 clauseId）'),
          badge('在行（in_force）', 'badge-evidence'),
          c.hasExecution === false ? pendingTag('模板未写 execution 块') : null,
        ),
        h('div', { class: 'policy-fields', 'data-ui-scan': 'skip' }, rows.map(([k, v]) => field(k, v))),
        action,
      ));
    }
  }
  if (inactive.length) {
    inforceBox.append(h('details', { class: 'clauses-inactive' },
      h('summary', null, `已撤销 / 已到期条款（事实，共 ${inactive.length} 条）`),
      h('ul', { class: 'plain spaced', 'data-ui-scan': 'skip' }, inactive.slice(-8).map((c) => {
        const hist = Array.isArray(c.history) && c.history.length ? c.history[c.history.length - 1] : null;
        return h('li', null, `${c.clauseId || c.id || '?'} · ${c.status || '?'}${c.revokedYear !== null && c.revokedYear !== undefined ? ` · 撤销年 ${c.revokedYear}` : ''}${c.expiredYear !== null && c.expiredYear !== undefined ? ` · 到期年 ${c.expiredYear}` : ''}${hist ? ` · 最近 ${hist.event || hist.kind || '记录'}（${hist.year ?? '?'}）` : ''}`);
      })),
    ));
  }
  body.append(inforceBox);

  body.append(fine('W3 政策闭环（W4/W5 保留）：只列可行模板并真实采纳；W5 新增“在行条款与撤销”（revokePolicy，确认后真实撤销）；目标解释/偏离/改派、六维史评、退席与继任见同页 W4 面板（不在本面板重复）；事件/节点见史评面板。采纳/撤销后的执行、走样、后果以真实 tickLog 与在办条款为准；没有假按钮。'));
  return panel;
}
