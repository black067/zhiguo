// v8/src/ui/aiworld-views.js — W5/W6 AI 世界试运行 v1 面板（真实 initializeWorld / runAiWorldStep / snapshotWorld）。
// 只选已纳入构建、有内容的 seat pack 作 AI（玩家席不作 AI）；无内容标 no_content 不造假；
// 试运行世界保存在页面内存（ui.aiWorld），刷新后不保留、可重新初始化；W6 增：serializeWorld/loadWorld 本机
// localStorage 存档（仅本机、非完整世界持久化；读档世界的 world.player 为存档时副本）。玩家 state 不被 AI 步改动。

import { h } from './dom.js';
import { badge, pendingTag, placeholderBlock, fine } from './components.js';
import { clampText, formatYear } from './format.js';
import {
  aiWorldApiInfo, aiSeatCandidates, autoPickAiSeats, normalizePickedAiSeats,
  initAiWorldSafe, runAiStepSafe, snapshotAiWorldSafe,
  readAiWorldSave, saveAiWorldLocal, clearAiWorldSaveLocal, loadAiWorldLocal, AI_WORLD_SAVE_KEY,
  passReasonText, aiDecisionLine, aiComponentsText, aiCountersText, aiRuleCountersText, polityTitle,
  probeExt20AiSupport, ext20AiSeatCandidates,
} from './aiworld-adapter.js';
import { isExt20SeatId } from './ext20-adapter.js';

function short(s, max = 220) {
  return clampText(String(s ?? '').replace(/\s+/g, ' ').trim(), max);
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

function decideLines(ld) {
  // 一条 lastDecision / aiLog 条目的可读摘要（只读 engine 字段）
  if (!ld || typeof ld !== 'object') return [];
  const out = [];
  const from = ld.year !== undefined && ld.year !== null ? formatYear(ld.year) : '年份未写';
  const to = ld.advancedTo !== undefined && ld.advancedTo !== null ? formatYear(ld.advancedTo) : '推进后年份未写';
  if (Array.isArray(ld.decisions) && ld.decisions.length) {
    for (const d of ld.decisions) out.push(aiDecisionLine(d));
  }
  if (ld.passed === true) out.push(`按兵不动（pass）${ld.passReason ? `：${passReasonText(ld.passReason)}` : ''}`);
  if (Array.isArray(ld.responses) && ld.responses.length) out.push(`思潮回应：${ld.responses.map((r) => `${r.currentId || '?'}:${r.status || '?'}${r.actor ? `（${r.actor}）` : ''}`).join('；')}`);
  if (!out.length) out.push(pd('（无决策记录）'));
  return [{ title: `${from} → ${to}`, lines: out }];
}
function pd(s) { return s; }

function decisionDetail(d) {
  // 分数来源/理由（引擎 aiDecide 的可审计字段）
  const bits = [];
  if (d.components && typeof d.components === 'object') bits.push(`分数组成：${aiComponentsText(d.components)}`);
  if (Array.isArray(d.reasons) && d.reasons.length) bits.push(`理由：${d.reasons.join('、')}`);
  return bits.join('；');
}

/**
 * W5 AI 世界试运行面板（subnav AI 世界页 + 看世界页共用）。
 * @param {{seat:any, session:any, ui:any, rerender:()=>void}} args
 */
export function renderAiWorldPanel({ seat, session, ui, rerender }) {
  const state = session && session.state ? session.state : null;
  const panel = h('section', { class: 'panel w5-panel', id: 'w5-aiworld' });
  panel.append(h('div', { class: 'panel-head' },
    h('div', null,
      h('h2', { class: 'panel-title' }, '世界 · AI 试运行（W5 · 同规则、有内容 AI 政体）'),
      h('p', { class: 'panel-sub' }, '用内核 initializeWorld / runAiWorldStep / snapshotWorld，在已纳入构建的 seat 内容上跑一个只推进 AI 政体的小世界。AI 决策来自引擎显式启发式（可审计分数与原因）；玩家 state 不被 AI 步改动。这不是 120 席完整世界，也不是完整 AI 世界。'),
    ),
    h('div', { class: 'panel-aside' }, h('span', { class: 'mono-id' }, 'W5')),
  ));
  const body = h('div', { class: 'panel-body' });
  panel.append(body);

  const api = aiWorldApiInfo();
  if (!state) {
    body.append(placeholderBlock({
      title: '内核未创建 state：AI 世界试运行不可用',
      tag: 'W5 不可用',
      lines: ['没有玩家 state，无法把当前会话作为玩家席并初始化 AI 试运行世界。'],
    }));
    return panel;
  }
  if (!api.initializeWorld || !api.runAiWorldStep || !api.snapshotWorld) {
    body.append(placeholderBlock({
      title: '内核未导出 AI 世界接口：不提供假试运行',
      tag: 'W5 缺口',
      lines: [`接口可用性：initializeWorld ${api.initializeWorld ? '已导出' : '未导出'} · runAiWorldStep ${api.runAiWorldStep ? '已导出' : '未导出'} · snapshotWorld ${api.snapshotWorld ? '已导出' : '未导出'}。`],
      note: 'AI 世界试运行只在真实引擎接口可用时出现；不造假 AI、不造假世界。',
    }));
    return panel;
  }

  const candidates = aiSeatCandidates(seat.id);
  const autoPicked = autoPickAiSeats(seat.id, 3);
  const picked = normalizePickedAiSeats(seat.id, ui.aiPick);
  const playerIs20c = !!(seat && (seat.isExt20 || isExt20SeatId(seat.id)));
  const ext20Ai = probeExt20AiSupport();
  const ext20CandCount = ext20AiSeatCandidates().filter((c) => String(c.seatId) !== String(seat.id)).length;
  const worldInfo = ui.aiWorld && ui.aiWorld.world ? ui.aiWorld : null;
  // alive：直接从当前玩家 state 初始化的世界，或 W6 从本机存档 loadWorld 读回的世界（loadedFromSave；world.player 为存档副本）。
  const alive = !!(worldInfo && worldInfo.seatId === seat.id && (worldInfo.world.player === state || worldInfo.loadedFromSave === true));
  const stale = !!(worldInfo && !alive);
  const saved = readAiWorldSave();
  const savedForSeat = !!(saved && String(saved.seatId) === String(seat.id));
  const loadedNote = alive && worldInfo.loadedFromSave === true;
  const activeCount = alive ? (worldInfo.world.polities || []).filter((p) => p.status === 'active').length : picked.length;

  // 事实行 + 显式范围标注（必须存在）
  body.append(h('p', { class: 'aiworld-scope' }, `内核接口：initializeWorld ${api.initializeWorld ? '已导出' : '未导出'} · runAiWorldStep ${api.runAiWorldStep ? '已导出' : '未导出'} · snapshotWorld ${api.snapshotWorld ? '已导出' : '未导出'} · aiDecide ${api.aiDecide ? '已导出' : '未导出'} · serializeWorld/loadWorld ${api.serializeWorld && api.loadWorld ? '已导出（界面未接持久化）' : '未导出'} · 启发式 ${api.heuristic || '—'}。`));
  body.append(h('p', { class: 'aiworld-scope-note', role: 'note' }, `W5 AI 世界试运行：仅 ${activeCount} 个有内容 AI 政体，不是 120 席完整世界。`));
  body.append(h('p', { class: 'aiworld-player' }, `玩家席：${seat.name}（${seat.id}）· 玩家当前年 ${formatYear(state.currentYear)} · 玩家席不作 AI；AI 步只推进 AI 政体（引擎 playerTouched=false），不改玩家 state、不重写玩家存档。`));
  body.append(h('p', { class: 'aiworld-ext20-scope' }, ext20Ai.ok
    ? `20 世纪扩展 AI 席（W8）：内核支持 20c AI spec（initializeWorld 传 content bundle；EXT20 · 终年 2000）；当前可选 20c 有内容 AI 席 ${ext20CandCount} 席（仅已落盘且有真实内容 bundle 的 20c 席；未落盘/无内容不列；20c 席与主盘席可混编同一小世界${playerIs20c ? '，玩家为 20c 扩展席（同规则参与，玩家 state 不被 AI 步改动）' : ''}）。`
    : `20 世纪扩展 AI 席（W8）：内核尚未就绪（${ext20Ai.reason}${ext20Ai.code ? ` · ${ext20Ai.code}` : ''}）→ 不列 20c AI 候选、不造假；只列主盘有内容 AI 席${playerIs20c ? '；玩家为 20c 扩展席时，AI 只列主盘有内容席（不把 20c 造假成 AI）' : ''}。`));

  if (!candidates.length) {
    body.append(h('p', { class: 'goal-empty goal-empty-fact' }, '除玩家席外，当前构建没有已纳入的席位包可作 AI 政体：不初始化假 AI、不造假世界。其余席位包由后续批次补齐。'));
    return panel;
  }

  // ---- 选择 AI 政体（默认自动 3 席；可勾选更换） ----
  const selected = new Set(picked);
  const countEl = h('span', { class: 'ai-pick-count' }, `已勾选 ${selected.size} 席（以勾选为准；空则回退自动 3 席）`);
  const pickList = h('div', { class: 'ai-pick-list' }, candidates.map((c) => {
    const cb = h('input', {
      type: 'checkbox', class: 'ai-pick-cb', value: c.seatId, 'data-seat': c.seatId,
      checked: selected.has(c.seatId) ? true : null,
      onChange: () => {
        const boxes = Array.from(pickList.querySelectorAll('.ai-pick-cb'));
        const next = boxes.filter((x) => x.checked).map((x) => x.value);
        ui.aiPick = next;
        countEl.textContent = `已勾选 ${next.length} 席（以勾选为准；空则回退自动 3 席）`;
      },
    });
    return h('label', { class: 'ai-pick-item' }, cb, h('span', { 'data-ui-scan': 'skip' }, `${c.name} · ${c.seatId} · 入局年 ${c.entryYear !== null && c.entryYear !== undefined ? formatYear(c.entryYear) : '未写'}${c.extension === '20c' ? ' · 20c 扩展席（EXT20 · 终年 2000）' : ''}`));
  }));
  body.append(h('details', { class: 'aiworld-pick' },
    h('summary', null, `选择 AI 政体（可作 AI 的已落盘有内容席位包 ${candidates.length} 席${ext20CandCount ? `，其中 20c 扩展 ${ext20CandCount} 席` : ''}，不含玩家席；自动默认 ${autoPicked.length} 席）`),
    h('p', { class: 'fine' }, '只列已纳入构建且有真实内容的席位包；无内容席位不在可选列（若引擎遇到无内容会标 no_content 并不运行、不造假）。AI 席只作为同规则政体被引擎推进，不继承玩家席的资源/政策/目标。'),
    pickList,
    countEl,
  ));

  // ---- 操作按钮 ----
  const actions = h('div', { class: 'aiworld-actions' });
  const initBtn = h('button', {
    type: 'button', class: 'btn btn-primary btn-sm aiworld-init-btn',
    onClick: async () => {
      const ids = normalizePickedAiSeats(seat.id, ui.aiPick);
      ui.aiWorldError = null;
      let res;
      try { res = await initAiWorldSafe({ player: state, playerSeatId: seat.id, aiSeatIds: ids, seed: state.seed ?? session.seed, worldMode: state.worldMode ?? session.worldMode }); } catch (e) { res = { ok: false, reason: 'engine_error', message: String(e && e.message ? e.message : e) }; }
      if (res.ok && res.world) { ui.aiWorld = { world: res.world, seatId: seat.id, playerSeatId: seat.id, picked: ids }; ui.aiWorldError = null; ui.aiWorldLast = null; ui.aiPick = ids; }
      else ui.aiWorldError = { ok: false, phase: 'init', reason: res.reason || 'init_failed', code: res.code || null, message: res.message || null };
      rerender();
    },
  }, worldInfo ? '重新初始化 AI 试运行世界' : '初始化 AI 试运行世界');
  actions.append(initBtn);
  if (alive) {
    actions.append(
      h('button', {
        type: 'button', class: 'btn btn-ghost btn-sm aiworld-save-btn',
        onClick: () => {
          const r = saveAiWorldLocal(ui.aiWorld.world, seat.id);
          if (r.ok) ui.aiWorldSaveMsg = { seatId: seat.id, ok: true, text: `已保存 AI 试运行世界到本机存档（localStorage 键 ${AI_WORLD_SAVE_KEY}，序列化 ${Math.round(r.bytes / 1024)} KB；仅本机，不是完整世界持久化/云存档）。` };
          else ui.aiWorldSaveMsg = { seatId: seat.id, ok: false, text: `本机保存未成功：${r.reason || 'save_failed'}${r.message ? `（${r.message}）` : ''}。世界仍在内存中，未丢失。` };
          rerender();
        },
      }, '保存试运行到本机'),
    );
  } else if (savedForSeat) {
    actions.append(h('button', {
      type: 'button', class: 'btn btn-primary btn-sm aiworld-load-btn',
      onClick: async () => {
        let r;
        try { r = await loadAiWorldLocal(); } catch (e) { r = { ok: false, reason: 'engine_error', message: String(e && e.message ? e.message : e) }; }
        if (r.ok && r.world) {
          ui.aiWorld = { world: r.world, seatId: seat.id, playerSeatId: seat.id, picked: [], loadedFromSave: true };
          ui.aiWorldLast = null; ui.aiWorldError = null;
          ui.aiWorldSaveMsg = { seatId: seat.id, ok: true, text: '已读取本机 AI 世界存档（loadWorld；仅本机存档；world.player 为存档时的玩家副本——本局玩家此后推进不会自动同步进读档世界；重新初始化可绑定当前 state）。' };
        } else ui.aiWorldSaveMsg = { seatId: seat.id, ok: false, text: `读取本机 AI 世界存档未成功：${r.reason || 'load_failed'}${r.message ? `（${r.message}）` : ''}。未创建世界。` };
        rerender();
      },
    }, '读取本机存档（AI 世界）'));
  }
  if (saved && (savedForSeat || alive)) {
    actions.append(h('button', {
      type: 'button', class: 'btn btn-quiet btn-sm aiworld-delete-save-btn',
      onClick: () => {
        clearAiWorldSaveLocal();
        ui.aiWorldSaveMsg = { seatId: seat.id, ok: true, text: '已删除本机 AI 世界存档（localStorage；不影响内存中的试运行世界）。' };
        rerender();
      },
    }, '删除本机 AI 世界存档'));
  }
  if (alive) {
    actions.append(
      h('button', {
        type: 'button', class: 'btn btn-ghost btn-sm aiworld-step-btn', 'data-years': '1',
        onClick: () => {
          const res = runAiStepSafe(ui.aiWorld.world, 1);
          if (res.ok && res.step) { ui.aiWorldLast = { ok: true, years: res.years, seatId: seat.id, atYear: res.step.atYear ?? null, processed: res.step.processed || [], skipped: res.step.skipped || [], playerTouched: res.step.playerTouched === false }; ui.aiWorldError = null; }
          else ui.aiWorldError = { ok: false, phase: 'step', reason: res.reason || 'step_failed', code: res.code || null, message: res.message || null, years: res.years };
          rerender();
        },
      }, '推进 AI 1 年'),
      h('button', {
        type: 'button', class: 'btn btn-ghost btn-sm aiworld-step-btn', 'data-years': '3',
        onClick: () => {
          const res = runAiStepSafe(ui.aiWorld.world, 3);
          if (res.ok && res.step) { ui.aiWorldLast = { ok: true, years: res.years, seatId: seat.id, atYear: res.step.atYear ?? null, processed: res.step.processed || [], skipped: res.step.skipped || [], playerTouched: res.step.playerTouched === false }; ui.aiWorldError = null; }
          else ui.aiWorldError = { ok: false, phase: 'step', reason: res.reason || 'step_failed', code: res.code || null, message: res.message || null, years: res.years };
          rerender();
        },
      }, '推进 AI 3 年'),
      h('button', {
        type: 'button', class: 'btn btn-quiet btn-sm aiworld-reset-btn',
        onClick: () => { ui.aiWorld = null; ui.aiWorldLast = null; ui.aiWorldError = null; rerender(); },
      }, '重置试运行（丢弃内存世界）'),
    );
  }
  body.append(actions);

  // ---- W6：本机 AI 世界存档事实 + 上次存读档结果（与推进结果 .aiworld-result 区分） ----
  body.append(h('p', { class: 'aiworld-save-fact' }, saved
    ? `本机 AI 世界存档（localStorage 键 ${AI_WORLD_SAVE_KEY}）：有（seatId=${saved.seatId || '?'}${savedForSeat ? '，属于本席；刷新后可点“读取本机存档（AI 世界）”恢复 AI 世界；仅本机、非完整世界持久化' : '，不属于本席；本席不显示读取该存档的按钮'}）。`
    : `本机 AI 世界存档（localStorage 键 ${AI_WORLD_SAVE_KEY}）：无。刷新后世界不保留、需重新初始化；可先点“保存试运行到本机”，再在刷新后用“读取本机存档（AI 世界）”（仅本机 localStorage，非完整世界持久化/云存档）。`));
  const saveMsg = ui.aiWorldSaveMsg && ui.aiWorldSaveMsg.seatId === seat.id ? ui.aiWorldSaveMsg : null;
  if (saveMsg) body.append(h('p', { class: `aiworld-save-result ${saveMsg.ok ? 'is-ok' : 'is-error'}`, role: 'status' }, `上次存读档操作：${saveMsg.text}`));
  if (loadedNote) body.append(h('p', { class: 'aiworld-loaded-note' }, '当前试运行世界读自本机存档（localStorage；仅本机）。world.player 为存档时的玩家副本：本局玩家 state 的推进不会自动同步进读档世界；点“重新初始化 AI 试运行世界”可绑定当前玩家 state（本局玩家存档不被读档世界改写）。'));

  // ---- 上次操作结果 / 错误（真实） ----
  const err = ui.aiWorldError && ui.aiWorldError.seatId === seat.id ? ui.aiWorldError : (ui.aiWorldError && ui.aiWorldError.seatId === undefined ? ui.aiWorldError : null);
  if (ui.aiWorldError) {
    const e = ui.aiWorldError;
    body.append(h('p', { class: 'aiworld-result is-error', role: 'status', 'data-ui-scan': 'skip' }, `上次操作未成功（${e.phase === 'step' ? '推进 AI' : '初始化'}）：${e.code ? `${e.code} · ` : ''}${e.message || e.reason || '未知原因'}${e.phase === 'step' ? '。试运行世界保持操作前状态（若已初始化）。' : '。未创建试运行世界。'}`));
  }
  const last = ui.aiWorldLast && ui.aiWorldLast.seatId === seat.id ? ui.aiWorldLast : null;
  if (last && last.ok) {
    const parts = [];
    for (const p of last.processed || []) {
      const lead = `${p.seatName || p.seatId} ${formatYear(p.fromYear)} → ${formatYear(p.toYear)}`;
      const decs = Array.isArray(p.decisions) && p.decisions.length ? p.decisions.map(aiDecisionLine).join('；') : '';
      const pass = p.passed === true ? `按兵不动（pass${p.passReason ? `：${passReasonText(p.passReason)}` : ''}）` : '';
      const resp = Array.isArray(p.responses) && p.responses.length ? `；思潮回应 ${p.responses.length} 条` : '';
      const autoEnd = p.autoEnded && p.autoEnding ? `；本步自动结局：${p.autoEnding.failureKind || 'failure'}${p.autoEnding.title ? `「${p.autoEnding.title}」` : ''}${p.autoEnding.triggeredYear !== undefined ? `（触发年 ${p.autoEnding.triggeredYear}）` : ''}${Array.isArray(p.autoEnding.outcomes) && p.autoEnding.outcomes.length ? ` · outcomes ${p.autoEnding.outcomes.join('、')}` : ''}` : '';
      parts.push(`${lead}：${decs || pass || '（无决策）'}${resp}${autoEnd}`);
    }
    if (Array.isArray(last.skipped) && last.skipped.length) parts.push(`跳过 ${last.skipped.length} 个（${last.skipped.map((s) => `${s.seatName || s.seatId}:${s.status}${s.reason ? `(${s.reason})` : ''}`).join('；')}）`);
    body.append(h('p', { class: 'aiworld-result is-ok', role: 'status', 'data-ui-scan': 'skip' }, `上次操作：推进 AI ${last.years} 年 · 处理 ${(last.processed || []).length} 个政体${parts.length ? ` — ${parts.join(' | ')}` : ''}。玩家 state 未被改动（playerTouched=false；玩家存档未重写）。`));
  }
  if (stale) {
    body.append(h('p', { class: 'goal-empty' }, '试运行世界属于先前的玩家 state（本页会话已切换，或玩家 state 已被替换），已过期：不冒充持久世界、不继续用旧世界。请重新初始化 AI 试运行世界。'));
  }

  // ---- 实时世界（快照 + 各 AI 政体 + 最近决策 + 世界日志） ----
  if (alive) {
    const world = worldInfo.world;
    const snapRes = snapshotAiWorldSafe(world);
    if (!snapRes.ok || !snapRes.snapshot) {
      body.append(h('p', { class: 'goal-empty goal-empty-fact' }, `snapshotWorld 不可用：${snapRes.message || snapRes.reason || '未知原因'}。不显示替代的假摘要。`));
    } else {
      const snap = snapRes.snapshot;
      const worldPolities = Array.isArray(world.polities) ? world.polities : [];
      const extPolCount = worldPolities.filter((x) => x && (x.extension === '20c' || /^seat\.20c\./.test(String(x.seatId || '')))).length;
      body.append(h('p', { class: 'aiworld-world-facts' }, `试运行世界：${snap.worldId} · seed ${snap.seed} · worldMode ${snap.worldMode || '—'} · heuristic ${snap.heuristic || '—'} · ${aiCountersText(snap.counters) || '计数器未写'}。玩家席（${seat.name}${playerIs20c ? ' · 20c 扩展席 EXT20' : ''}）与 AI 政体各自独立时钟；AI 步只推进 AI。${extPolCount ? `其中 20c 扩展 AI 政体 ${extPolCount} 个（EXT20 · 终年 2000）。` : ''}`));
      const list = h('div', { class: 'aiworld-polities' });
      body.append(list);
      for (const p of snap.polities || []) {
        const raw = worldPolities.find((x) => x.seatId === p.seatId) || null;
        const pExt = p.extension === '20c' || (p.summary && p.summary.extension === '20c') || /^seat\.20c\./.test(String(p.seatId || '')) || Boolean(raw && raw.extension === '20c');
        const pExtPeriod = p.entryPeriod || (p.summary && p.summary.entryPeriod) || (raw && raw.entryPeriod) || null;
        const pExtTerminal = p.terminalYear ?? (p.summary && p.summary.terminalYear) ?? (raw && raw.terminalYear) ?? null;
        const art = h('article', { class: 'aiworld-polity', 'data-seat': p.seatId || '', 'data-status': p.status || '' });
        art.append(h('div', { class: 'aiworld-polity-head' },
          h('h4', { class: 'aiworld-polity-name', 'data-ui-scan': 'skip' }, polityTitle(p)),
          p.status === 'active' ? badge('AI 运行中（有内容）', 'badge-evidence') : pendingTag(`no_content（${p.reason || '无内容'}）不运行`),
          pExt ? badge('20c 扩展席（EXT20 · 终年 2000）', 'badge-plain') : null,
          h('span', { class: 'mono-id' }, `入局年 ${p.entryYear !== null && p.entryYear !== undefined ? formatYear(p.entryYear) : '未写'}`),
          pExt ? h('span', { class: 'mono-id' }, `${pExtPeriod || 'X…'} · 终年 ${pExtTerminal ?? 2000}`) : null,
        ));
        if (p.status !== 'active' || !p.summary) {
          art.append(h('p', { class: 'goal-empty goal-empty-fact' }, `该 AI 政体无内容（status=${p.status || '?'}${p.reason ? ` · ${p.reason}` : ''}）：引擎不运行、不编造档案/数值（no_content）。`));
          list.append(art);
          continue;
        }
        const s = p.summary;
        const ld = p.lastDecision || null;
        const inForce = Array.isArray(s.clausesInForce) ? s.clausesInForce : [];
        const adopted = Array.isArray(s.adoptedProposals) ? s.adoptedProposals : [];
        const claims = Array.isArray(s.goalClaims) ? s.goalClaims : [];
        const currents = Array.isArray(s.currents) ? s.currents : [];
        const regs = Array.isArray(s.registers) ? s.registers : [];
        const regText = regs.length ? regs.map((r) => `${r.region || '?'}：${Object.entries(r.registers || {}).slice(0, 4).map(([k, v]) => `${k}=${v && typeof v === 'object' ? (v.value ?? '?') : v}${v && v.unit ? ` ${v.unit}` : ''}`).join('；')}`).join(' | ') : '';
        const endingInfo = s.ending && typeof s.ending === 'object' ? s.ending : null;
        const endingText = endingInfo ? `自动判定（auto=${endingInfo.auto === true}）· kind=${endingInfo.kind || '?'}${endingInfo.failureKind ? ` · failureKind=${endingInfo.failureKind}` : ''}${endingInfo.failureConditionId ? ` · ${endingInfo.failureConditionId}` : ''}${endingInfo.title ? `「${endingInfo.title}」` : ''}${endingInfo.year !== undefined && endingInfo.year !== null ? ` · 年 ${endingInfo.year}` : ''}${endingInfo.triggeredYear !== undefined && endingInfo.triggeredYear !== null ? `（触发 ${endingInfo.triggeredYear}）` : ''}${Array.isArray(endingInfo.whoBears) && endingInfo.whoBears.length ? ` · 谁承受：${endingInfo.whoBears.join('、')}` : ''}${Array.isArray(endingInfo.outcomes) && endingInfo.outcomes.length ? ` · outcomes ${endingInfo.outcomes.join('、')}` : ''}${endingInfo.declaredBy ? ` · declaredBy=${endingInfo.declaredBy}` : ''}` : '';
        art.append(fields([
          ['当前年', s.currentYear !== null && s.currentYear !== undefined ? formatYear(s.currentYear) : ''],
          ...(pExt ? [['扩展 / 入局期 / 终年', `20c 扩展席 · extension=${s.extension || '20c'} · centuryExtension=${s.centuryExtension === true} · 入局期 ${s.entryPeriod || pExtPeriod || 'X…'} · terminalYear ${s.terminalYear ?? pExtTerminal ?? 2000}`]] : []),
          ['最近推进到（lastStepYear）', p.lastStepYear !== null && p.lastStepYear !== undefined ? formatYear(p.lastStepYear) : '尚未推进'],
          ['在行条款（clausesInForce）', inForce.length ? inForce.join('、') : '无'],
          ['已采纳提案（adoptedProposals）', adopted.length ? adopted.map((a) => `${a.templateRef || '?'}${a.clauseId ? ` → ${a.clauseId}` : ''}（${a.adoptedYear !== null && a.adoptedYear !== undefined ? a.adoptedYear : '?'}）`).join('；') : '无'],
          ['规则计数（ruleCounters）', aiRuleCountersText(s.ruleCounters)],
          ['目标取向（goalClaims）', claims.length ? claims.slice(0, 4).map((g) => `${g.test_state || '?'} · ${short(g.statement, 96)}`).join('；') : '无'],
          ['当下思潮（currents）', currents.length ? currents.slice(0, 4).map((c) => `${short(c.local_name || c.id || '', 40)}（${c.status || '?'}${c.latent ? ' · latent' : ''}${c.responses ? ` · 回应 ${c.responses}` : ''}）`).join('；') : '无'],
          ['领域量（registers）', regText],
          ['后果计数（outcomesCount）', String(s.outcomesCount ?? 0)],
          ['AI 日志条数（aiLogEntries）', String(p.aiLogEntries ?? 0)],
          ['规则启用', s.rulesEnabled ? '已启用' : '未启用'],
          ['自动判定结局（ending · 引擎 W6 快照；仅结束时出现）', endingText],
        ]));
        // 最近决策
        const decBox = h('div', { class: 'aiworld-decision', 'data-seat': p.seatId || '' });
        if (!ld) {
          decBox.append(h('p', { class: 'aiworld-decision-empty' }, '尚未决策：点“推进 AI 1 年”，引擎会先调 aiDecide（评分后采纳或 pass）再推进该政体一年。'));
        } else {
          const dl = decideLines(ld)[0];
          decBox.append(h('div', { class: 'aiworld-decision-head' }, h('strong', null, '最近决策'), h('span', { class: 'mono-id' }, dl.title)));
          const ul = h('ul', { class: 'plain spaced aiworld-decision-list', 'data-ui-scan': 'skip' });
          for (const line of dl.lines) ul.append(h('li', null, line));
          decBox.append(ul);
          if (Array.isArray(ld.decisions) && ld.decisions.length) {
            const detail = h('ul', { class: 'plain spaced aiworld-decision-detail', 'data-ui-scan': 'skip' });
            for (const d of ld.decisions) { const t = decisionDetail(d); if (t) detail.append(h('li', null, `${d.templateName || d.templateRef || ''}：${t}`)); }
            if (detail.childNodes.length) decBox.append(detail);
          }
          const cands = Array.isArray(ld.candidates) ? ld.candidates : [];
          if (cands.length) decBox.append(h('p', { class: 'fine aiworld-candidates', 'data-ui-scan': 'skip' }, `引擎给 ${cands.length} 个可行模板评分（score 降序，确定性 tie-break）：${cands.slice(0, 4).map((c) => `${c.templateRef || '?'} score ${c.score ?? '?'}［${(c.reasons || []).join(', ')}］`).join('；')}${cands.length > 4 ? ' …' : ''}；最低分阈值 minScore ${ld.minScore !== undefined ? ld.minScore : '—'}。`));
          if (ld.heuristic) decBox.append(h('p', { class: 'fine' }, `启发式版本 ${ld.heuristic}；本步 AI 决策由引擎 aiDecide 产生（界面不替 AI 选）。`));
        }
        art.append(decBox);
        // aiLog 最近记录
        const logs = raw && Array.isArray(raw.aiLog) ? raw.aiLog : [];
        if (logs.length) {
          const tail = logs.slice(-3);
          art.append(h('details', { class: 'aiworld-ailog' },
            h('summary', null, `aiLog 最近 ${tail.length} 条（共 ${logs.length} 条，真实记录）`),
            h('ul', { class: 'plain spaced', 'data-ui-scan': 'skip' }, tail.map((e) => {
              const l = decideLines(e)[0];
              return h('li', null, `${l.title}：${l.lines.join('；')}`);
            })),
          ));
        }
        list.append(art);
      }
      // 最近一步（world.lastStep）与跳过
      if (world.lastStep && typeof world.lastStep === 'object') {
        const st = world.lastStep;
        const sk = Array.isArray(st.skipped) ? st.skipped : [];
        body.append(h('p', { class: 'fine aiworld-laststep' }, `最近一步（world.lastStep）：atYear ${st.atYear !== null && st.atYear !== undefined ? st.atYear : '—'} · processed ${(st.processed || []).length} · skipped ${sk.length} · playerTouched=${String(st.playerTouched)}。`));
      }
      // 世界日志尾
      const wlog = Array.isArray(world.log) ? world.log.slice(-8) : [];
      if (wlog.length) {
        body.append(h('details', { class: 'aiworld-worldlog' },
          h('summary', null, `世界日志（world.log，最近 ${wlog.length} 条 / 共 ${Array.isArray(world.log) ? world.log.length : 0} 条）`),
          h('ul', { class: 'plain spaced', 'data-ui-scan': 'skip' }, wlog.map((l) => {
            const bits = [`#${l.seq ?? '?'} ${l.kind || '?'}`];
            if (l.year !== undefined && l.year !== null) bits.push(`年份 ${l.year}`);
            if (l.seatName) bits.push(l.seatName);
            if (l.advancedFrom !== undefined) bits.push(`${l.advancedFrom} → ${l.advancedTo}`);
            if (l.passed !== undefined) bits.push(l.passed ? `pass${l.passReason ? `(${l.passReason})` : ''}` : `决策 ${Array.isArray(l.decided) ? l.decided.length : 0} 条`);
            if (l.kind === 'ai_auto_ending') bits.push(`自动结局${l.failureKind ? ` failureKind=${l.failureKind}` : ''}${l.failureConditionId ? ` · ${l.failureConditionId}` : ''}${l.title ? `「${l.title}」` : ''}`);
            if (Array.isArray(l.ai)) bits.push(`AI 初始化 ${l.ai.map((a) => `${a.seatId}:${a.status}`).join('、')}`);
            return h('li', null, bits.join(' · '));
          })),
        ));
      }
    }
  } else if (!stale) {
    body.append(h('p', { class: 'goal-empty goal-empty-fact' }, '尚未初始化 AI 试运行世界：点“初始化 AI 试运行世界”，引擎会用 initializeWorld 为勾选的 AI 政体各建一个同规则 state（并保留玩家 state 为 world.player）；不推进、不造假。'));
  }

  body.append(fine('AI 决策来自内核显式启发式（aiDecide：对“当前可行政策”按可审计权重打分，取最高分且不低于 minScore 时 takePolicyProposal，否则 pass 并写原因）；界面只展示引擎返回的决策/分数组成/候选评分/原因与状态，不替 AI 选、不造世界。AI 间外交/战争/网络传播/他席迁移未做。'));
  body.append(fine('试运行世界默认保存在本页面内存（ui.aiWorld）；刷新后不保留、需重新初始化。W6 增“保存试运行到本机 / 读取本机存档”：用 serializeWorld/loadWorld 写/读 localStorage（键 zhiguo.v8.w6.aiworld.v1），仅本机存档、不是完整世界持久化/云存档；读档世界的 world.player 为存档时的玩家副本（本局玩家 state 不被改写，但此后玩家推进不会自动同步进读档世界）。W8 增 20c 扩展 AI 席（仅已落盘且有真实内容 bundle 的 20c 席；EXT20 · 终年 2000；内核未就绪时不列、不造假；与主盘有内容 AI 席可混编）。W5 AI 世界试运行：仅若干有内容 AI 政体（已纳入的 seat pack），不是 120 席完整世界，也不是完整玩法/校准结果。'));
  return panel;
}

/** 独立“世界 · AI 试运行”页（subnav：AI 世界）。 */
export function renderAiWorldView({ seat, session, ui, rerender }) {
  return h('div', { class: 'shell-view aiworld' },
    h('div', { class: 'archive-head' },
      h('p', { class: 'eyebrow' }, '世界 · AI 试运行（W5）'),
      h('p', { class: 'archive-note' }, '用内核真实 AI 世界接口，在已纳入构建的 seat 内容上跑一个小世界：只看真实决策、分数来源、候选评分与推进结果；不造假 AI，不冒充 120 席完整世界。'),
    ),
    renderAiWorldPanel({ seat, session, ui, rerender }),
    fine('W5 只做 AI 世界试运行 v1（已落盘 seat pack 中的若干 AI 政体）；完整 120 席 AI、AI 间外交/战争/网络、事件/节点动作与完整玩法待 W6+。'),
  );
}
