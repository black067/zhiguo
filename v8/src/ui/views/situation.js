// v8/src/ui/views/situation.js — 处境卡：一页读懂“这是怎样的椅子”。
// 只用 canonical 真实字段（name/summary/entryYear/type/compositeMark/entryOptions…）；
// 正文（who_rules/promise/opponents/debts/bottlenecks/undercurrents/paths/regions）缺失时显示 W1+ 占位，不编造。

import { h } from '../dom.js';
import { model } from '../data-adapter.js';
import { formatYear, itemText, asList, clampText } from '../format.js';
import { pageHead, section, badge, pendingTag, notice, fine, kvList, linkBtn, actionBtn } from '../components.js';
import { getChosenMode, setChosenMode } from '../session.js';
import { enterSeat } from '../enter-game.js';
import { renderSeatPackCard } from '../state-views.js';
import { getSeatPackFor } from '../seat-adapter.js';
import { entryYearsInfo, ENTRY_VARIANT_NOTE } from '../entry-years.js';
import { yearShortLabel } from '../variant-store.js';

function modeById(id) {
  return model.worldModes.find((m) => m.id === id) || null;
}
function modeName(id) {
  const m = modeById(id);
  return m ? m.label : (id || '');
}
function valNode(v, pendingText = 'W1+ 填入内容') {
  const list = asList(v).map((x) => itemText(x)).filter(Boolean);
  if (!list.length) return h('span', { class: 'muted-line' }, pendingText);
  if (list.length === 1) return list[0];
  return h('ul', { class: 'plain' }, list.map((x) => h('li', null, x)));
}
function regionText(seat) {
  return seat.auditRegion && seat.auditRegion !== '未分区' ? seat.auditRegion : (seat.zoneName || '未分区');
}
function evidenceBadge(seat) {
  if (seat.evidenceLabel) {
    return badge(seat.evidenceLabel, seat.evidenceLabel.includes('复合') ? 'badge-composite' : 'badge-evidence');
  }
  return h('span', { class: 'tag tag-pending' }, '证据标注待 W1');
}

/**
 * @param {{seatId: string}} args
 */
export function renderCard({ seatId }) {
  const wrap = h('main', { class: 'view card-view', id: 'main' });
  if (!model.ok) {
    wrap.append(notice('canonical 数据层尚未就绪', model.reason || '未能读取 canonical 导出。', h('p', null, linkBtn('回到入口', '#/', { variant: 'btn-ghost' }))));
    return wrap;
  }
  const seat = model.seatById.get(String(seatId));
  if (!seat) {
    wrap.append(notice('没有找到这个席位', `canonical 的 SEATS 中没有 id 为「${seatId}」的席位。`, h('p', null, linkBtn('回到年代门', '#/', { variant: 'btn-ghost' }))));
    return wrap;
  }

  const card = seat.card || {};
  const backHref = seat.periodId ? `#/e/${encodeURIComponent(seat.periodId)}` : '#/';
  const region = regionText(seat);

  wrap.append(pageHead({
    eyebrow: '入口 · 处境卡',
    title: seat.name,
    lede: seat.summary || null,
    actions: [h('a', { class: 'btn btn-ghost', href: backHref }, '← 回到年代画卷'), linkBtn('全部席位索引', '#/index', { variant: 'btn-ghost' })],
    children: h('div', { class: 'badge-line' },
      evidenceBadge(seat),
      seat.typeText ? badge(seat.typeText, 'badge-plain') : null,
      h('span', { class: 'fine' }, [region, seat.zoneName, seat.subregionName].filter(Boolean).join(' · ')),
      h('span', { class: 'fine' }, seat.entryYearLabel || (Number.isFinite(seat.entryYear) ? formatYear(seat.entryYear, { approx: true }) : '入局年待 W1')),
    ),
  }));

  // ---- 入局选择（本地状态） ----
  const yearOptions = seat.entryOptions?.length
    ? seat.entryOptions
    : (Number.isFinite(seat.entryYear) ? [{ year: seat.entryYear, label: seat.entryYearLabel || formatYear(seat.entryYear, { approx: true }) }] : []);
  const entryInfo = entryYearsInfo(seat);
  // W10：可玩入口年 = base 包年 + 已落盘且校验通过的变体年；未落盘/未通过校验的变体年不列按钮、只给事实句（不造假）。
  const isYearPlayable = (y) => {
    if (entryInfo.multi) return entryInfo.playableYears.includes(Number(y));
    return true;
  };
  const isVariantYearOpt = (y) => {
    const p = (entryInfo.playable || []).find((x) => Number(x.year) === Number(y));
    return p ? p.kind === 'variant' : false;
  };
  const playableOpts = yearOptions.filter((o) => isYearPlayable(o.year));
  const firstPlayableYear = playableOpts.length ? playableOpts[0].year : (Number.isFinite(seat.entryYear) ? seat.entryYear : (yearOptions[0]?.year ?? null));
  // 默认入局年：canonical entryYear 若可玩则用它（W10：tang-song 618 / umayyad 661 / prussia 1713 默认年由变体补齐 → 默认可加载）；否则回退第一个可玩年（不造假）。
  let chosenYear = (Number.isFinite(seat.entryYear) && isYearPlayable(seat.entryYear)) ? seat.entryYear : firstPlayableYear;
  const preferredMode = (card.worldMode && modeById(card.worldMode)) ? card.worldMode
    : (modeById(getChosenMode()) ? getChosenMode() : null)
      ?? (modeById(model.defaultWorldMode) ? model.defaultWorldMode : null)
        ?? (model.worldModes[0]?.id ?? null);
  let chosenMode = preferredMode;

  const sideEl = h('aside', { class: 'card-side' });
  const errorEl = h('div', { class: 'enter-error', hidden: true, role: 'alert' });
  const enterBtn = h('button', { class: 'btn btn-primary btn-enter', type: 'button' }, '进入此席');
  const enterNote = h('p', { class: 'fine' }, '实际起始年＝所选入局年；一局从入局年走到 1900。进入不考试：先看到局面与你的执政席。');

  const yearRowEl = h('div', { class: 'seg-row', role: 'group', 'aria-label': '入局年' });
  function renderYearRow() {
    yearRowEl.replaceChildren();
    if (playableOpts.length <= 1) {
      const one = playableOpts[0] || yearOptions[0] || null;
      yearRowEl.append(h('span', { class: 'static-value' }, (one && one.label) || (Number.isFinite(chosenYear) ? formatYear(chosenYear, { approx: true }) : '入局年待 W1')));
      return;
    }
    for (const opt of playableOpts) {
      const active = opt.year === chosenYear;
      const optLabel = opt.label || formatYear(opt.year, { approx: true });
      const isVariant = isVariantYearOpt(opt.year);
      yearRowEl.append(h('button', {
        type: 'button',
        class: `seg ${active ? 'is-active' : ''}`.trim(),
        'aria-pressed': active ? 'true' : 'false',
        'data-entry-year': String(opt.year),
        'data-variant': isVariant ? '1' : '0',
        'data-playable': '1',
        'data-kind': isVariant ? 'variant' : 'base',
        onClick: () => { chosenYear = opt.year; renderYearRow(); paintPackSlot(); },
      }, isVariant ? `${optLabel} · ${ENTRY_VARIANT_NOTE}` : optLabel));
    }
  }
  renderYearRow();

  // W2：按所选入局年展示试点席位包（真实 seat/dossier/objects 概要）或 W2 缺口占位。
  // 有真实席位包时隐藏下方 W0/W1 的旧占位块（否则会出现“真实内容 + W1+ 填入”并存的自相矛盾）。
  const packSlotEl = h('div', { class: 'pack-slot' });
  const packUi = { legacyEl: null, fineEl: null };
  function paintPackSlot() {
    const pack = getSeatPackFor(seat.id, chosenYear);
    packSlotEl.replaceChildren(renderSeatPackCard(seat, chosenYear));
    if (packUi.legacyEl) packUi.legacyEl.hidden = Boolean(pack);
    if (packUi.fineEl) {
      packUi.fineEl.textContent = pack
        ? (pack.isVariant
          ? `多年入口变体席位包已载入（入局年 ${yearShortLabel(chosenYear)}）：以上真实 seat / dossier / objects 概要来自 W10 变体包（packs/variants；独立清单，不混入 canonical 120 base / 20c 20 席计数）；下方旧 W0 结构占位已隐藏。变体从该入局年独立开局，不是 base 席位的“下一关”。`
          : 'W2 试点席位包已载入：以上真实 seat / dossier / objects 概要来自 packs/seats 试点包（内容层原文）；下方旧 W0 结构占位已隐藏。W2 只覆盖部分试点席位，不是完整游戏。')
        : (isYearPlayable(chosenYear)
          ? 'W0/W1 工程地基：当前席位/入局年没有 W2 席位包；以上为 canonical 已落盘字段与诚实占位（标 W2 缺口），进入后保持真实时钟 + W1 规则空阶段。'
          : '该入局年变体尚未落盘/未通过校验：不提供内容、不造假（不列该年按钮；只给事实句）。请选择上方可玩入口年。');
    }
    if (typeof packUi.evidencePaint === 'function') packUi.evidencePaint();
  }
  paintPackSlot();

  const modeRowEl = h('div', { class: 'mode-list', role: 'radiogroup', 'aria-label': '世界模式' });
  const modeDescEl = h('p', { class: 'mode-desc' });
  function renderModes() {
    modeRowEl.replaceChildren();
    modeDescEl.textContent = '';
    if (!model.worldModes.length) {
      modeRowEl.append(h('span', { class: 'muted-line' }, '世界模式数据待 canonical WORLD_MODES 接入（W1+）'));
      return;
    }
    for (const m of model.worldModes) {
      const active = m.id === chosenMode;
      modeRowEl.append(h('button', {
        type: 'button',
        role: 'radio',
        'aria-checked': active ? 'true' : 'false',
        class: `mode-opt ${active ? 'is-active' : ''}`.trim(),
        onClick: () => { chosenMode = m.id; setChosenMode(chosenMode); renderModes(); },
      },
        h('span', { class: 'mode-opt-label' }, m.label),
        m.isDefault ? h('span', { class: 'tag tag-default' }, '默认') : null,
      ));
    }
    const cur = modeById(chosenMode);
    modeDescEl.textContent = cur?.description || '该模式暂无说明（canonical 未给出 description）。';
  }
  renderModes();

  function showError(title, detail, retry, retryLabel = '改用基准入局年重试') {
    errorEl.hidden = false;
    errorEl.replaceChildren(
      h('strong', null, title),
      detail ? h('p', null, detail) : null,
      retry ? h('button', { type: 'button', class: 'btn btn-ghost', onClick: retry }, retryLabel) : null,
    );
  }
  function hideError() {
    errorEl.hidden = true;
    errorEl.replaceChildren();
  }

  async function handleEnter(overrideYear, opts = {}) {
    if (enterBtn.disabled) return;
    hideError();
    enterBtn.disabled = true;
    enterBtn.textContent = '正在接入内核…';
    const year = Number.isFinite(overrideYear) ? overrideYear : chosenYear;
    let result;
    try {
      result = await enterSeat(seat, { year, mode: chosenMode, noContent: opts.noContent === true });
    } catch (e) {
      result = { ok: false, error: { code: null, reason: e && e.message ? e.message : String(e) }, usedContent: false };
    }
    if (!result.ok && result.error && result.error.code === 'E_ENTRY_YEAR_MISMATCH' && year !== seat.entryYear) {
      enterBtn.disabled = false;
      enterBtn.textContent = '进入此席';
      showError('内核没有接受这个入局年', `${result.error.reason}${result.error.code ? `（${result.error.code}）` : ''}。可以改用该席的第一个可玩入口年重试，或回到年代画卷另选一席。`, () => handleEnter(firstPlayableYear));
      return;
    }
    if (!result.ok && result.usedContent) {
      // 席位包参与时内核创局失败：不假装成功；可显式退回不使用席位包（W1 行为）再进入
      enterBtn.disabled = false;
      enterBtn.textContent = '进入此席';
      showError('内核未能用该 W2 席位包创局', `${result.error?.code ? `${result.error.code} · ` : ''}${result.error?.reason || '未知原因'}。可以“不使用席位包，以 W1 行为进入”，或回到年代画卷另选一席。`, () => handleEnter(year, { noContent: true }), '不使用席位包，以 W1 行为进入');
      return;
    }
    // 进入壳：内核成功→显示真实 state（有席位包时 state.meta.content 存在）；内核失败→壳顶显示未就绪原因（不编造状态）
    window.location.hash = `#/seat/${encodeURIComponent(seat.id)}/overview`;
  }
  enterBtn.addEventListener('click', () => handleEnter());

  sideEl.append(section('进入此席', { level: 3 },
    h('div', { class: 'enter-field' }, h('span', { class: 'enter-label' }, '入局年'), yearRowEl,
      playableOpts.length > 1 ? fine(entryInfo.multi ? '每个可玩入口年各有真实席位包内容（base 席位包年 + 已落盘变体年）；所选年即开局年（各自独立处境，不是先后关卡）；未落盘/未通过校验的变体年不列按钮、只给事实句。' : '同一席位有多个入局年，每个入局年是不同的初始处境。') : null),
    h('div', { class: 'enter-field' }, h('span', { class: 'enter-label' }, '世界模式'), modeRowEl, modeDescEl),
    h('div', { class: 'enter-actions' }, enterBtn),
    errorEl,
    enterNote,
    fine('进入后：局面 / 资料 / 回应。该席/该入局年有 W2 试点席位包时，载入真实 seat/dossier/objects 并显示真实 state 账目与规则 tick；无包时保持 W1 规则空阶段 + W0 结构占位。W2 仍不是完整游戏。'),
  ));
  // W9：canonical 多年入口事实句（只读事实；不提供“多年变体可玩”的假入口/假内容）
  if (entryInfo.multi) sideEl.append(h('p', { class: 'entry-years-fact', 'data-seat': seat.id, 'data-primary-year': String(entryInfo.primary), 'data-playable-years': entryInfo.playableYears.join(',') }, entryInfo.text));

  // ---- 证据与出处（有 W2 席位包时用真实 dossier 字段；否则 canonical + W1/W2 占位；随入局年切换重绘） ----
  const sourcesEl = card.sources?.length ? card.sources : seat.evidenceRefs;
  const disputesEl = card.controversies?.length ? card.controversies : seat.controversies;
  const evidenceSlotEl = h('div', { class: 'evidence-slot' });
  sideEl.append(evidenceSlotEl);
  function paintEvidenceSlot() {
    const pack = getSeatPackFor(seat.id, chosenYear);
    const dossier = pack && pack.dossier && typeof pack.dossier === 'object' ? pack.dossier : null;
    if (dossier) {
      const ev = Array.isArray(dossier.evidence) ? dossier.evidence : [];
      const dis = Array.isArray(dossier.disputes) ? dossier.disputes : [];
      const srcs = Array.isArray(dossier.sources) ? dossier.sources : [];
      const cm = dossier.composite_mark && typeof dossier.composite_mark === 'object' ? dossier.composite_mark : null;
      const markBits = [dossier.real_name_status, cm && (cm.mark || cm.type || cm.kind)].filter(Boolean).join(' · ');
      evidenceSlotEl.replaceChildren(section(pack && pack.isVariant ? '证据与出处（多年入口变体 · dossier）' : '证据与出处（W2 席位包 · dossier）', { level: 3 },
        h('div', { 'data-ui-scan': 'skip' },
          kvList([
            { k: '证据标注', v: markBits || null, pendingText: '档案未写' },
            { k: '复合出处', v: dossier.composite_provenance || (cm && cm.reason) || null, pendingText: '档案未写' },
            { k: '来源', v: srcs.length ? `${srcs.length} 条（下方可展开）` : null, pendingText: '档案未列来源' },
            { k: '争议', v: dis.length ? `${dis.length} 条（下方可展开）` : null, pendingText: '档案未列争议（disputes=[]）' },
            { k: '来源置信', v: dossier.source_confidence || null, pendingText: '档案未写' },
          ]),
          srcs.length ? h('details', { class: 'seat-pack-details' }, h('summary', null, `来源清单（${srcs.length}）`), h('ul', { class: 'plain spaced' }, srcs.slice(0, 8).map((s) => h('li', null, itemText(s))))) : null,
          ev.length ? h('details', { class: 'seat-pack-details' }, h('summary', null, `证据（${ev.length}）`), h('ul', { class: 'plain spaced' }, ev.slice(0, 6).map((e) => h('li', null, itemText(e))))) : null,
          dis.length ? h('details', { class: 'seat-pack-details' }, h('summary', null, `争议（${dis.length}）`), h('ul', { class: 'plain spaced' }, dis.slice(0, 6).map((d) => h('li', null, itemText(d))))) : null,
        ),
        fine(pack && pack.isVariant ? '以上来自该席多年入口变体包（packs/variants）的 dossier 字段（内容层原文；入局年以变体年为起点）；未写字段显示“档案未写”，不编造。' : '以上来自该席 W2 试点席位包的 dossier 字段（内容层原文）；未写字段显示“档案未写”，不编造。'),
      ));
      return;
    }
    evidenceSlotEl.replaceChildren(section('证据与出处', { level: 3 },
      kvList([
        { k: '证据标注', v: seat.evidenceLabel || null, pendingText: 'W2 席位包未载入（缺口）' },
        { k: '复合出处', v: seat.compositeProvenance || null, pendingText: 'W2 席位包未载入（缺口）' },
        { k: '来源与证据', v: sourcesEl?.length ? sourcesEl : null, pendingText: 'W2 席位包未载入（缺口）' },
        { k: '争议', v: disputesEl?.length ? disputesEl : null, pendingText: 'W2 席位包未载入（缺口）' },
        { k: '来源置信', v: seat.sourceConfidence ?? null, pendingText: 'W2 席位包未载入（缺口）' },
      ]),
      fine('真实与复合处境分别标注；凡属复合、推断或写法示意，均应在此明示，不把写法示意伪装成确证史实。'),
    ));
  }
  packUi.evidencePaint = paintEvidenceSlot;
  paintEvidenceSlot();


  // ---- 卡片正文 ----
  const main = h('div', { class: 'card-main' });
  main.append(packSlotEl);

  const legacyEl = h('div', { class: 'card-legacy' });
  main.append(legacyEl);

  legacyEl.append(section('你的位置', { level: 3 },
    kvList([
      { k: '谁在台上', v: card.whoRules || null },
      { k: '场域', v: card.arena || null },
      { k: '盟约', v: card.promise || null },
      { k: '等你失败的人', v: card.opponents?.length ? card.opponents : null },
      { k: '旧债', v: card.debts?.length ? card.debts : null },
      { k: '世界线（world_mode）', v: card.worldMode ? (modeById(card.worldMode)?.label || String(card.worldMode)) : null },
    ]),
  ));

  legacyEl.append(section('最紧的生产条件', { aside: h('span', { class: 'panel-aside-note' }, '2–3 条事实，不是分数'), level: 3 },
    card.bottlenecks?.length
      ? h('ul', { class: 'plain spaced' }, card.bottlenecks.map((x) => h('li', null, itemText(x))))
      : h('p', { class: 'muted-line' }, 'W2/W3 填入：最紧的 2–3 条生产条件事实（事实—证据—谁在支撑/承受）。'),
  ));

  legacyEl.append(section('暗流', { aside: h('span', { class: 'panel-aside-note' }, '已经动了多年，不指本期'), level: 3 },
    card.undercurrents?.length
      ? h('ul', { class: 'plain spaced' }, card.undercurrents.map((x) => h('li', null, itemText(x))))
      : h('p', { class: 'muted-line' }, 'W2/W3 填入：已经动了多年的暗流（慢变量、旧债、结构张力）。'),
  ));

  legacyEl.append(section('可走的路', { aside: h('span', { class: 'panel-aside-note' }, '须有受理者与场域；2–3 条'), level: 3 },
    card.paths?.length
      ? h('ul', { class: 'plain spaced' }, card.paths.map((x) => h('li', null, itemText(x))))
      : h('p', { class: 'muted-line' }, 'W2/W3 填入：此刻真能走的路（谁在推、谁受理、缺什么条件）。不可行的路只进资料，不摆成按钮。'),
  ));

  legacyEl.append(section('诸地', { aside: h('span', { class: 'panel-aside-note' }, '3–6 处地区 / 群体，各一句现状'), level: 3 },
    card.regions?.length
      ? h('ul', { class: 'plain spaced' }, card.regions.map((x) => h('li', null, itemText(x))))
      : h('p', { class: 'muted-line' }, 'W2/W3 填入：本席内部 3–6 个地区 / 群体组合，各一句现状。'),
  ));

  if (card.note && card.note !== seat.compositeMark) {
    legacyEl.append(h('p', { class: 'fine' }, itemText(card.note)));
  }

  wrap.append(h('div', { class: 'card-layout' }, main, sideEl));
  const cardFineEl = h('p', { class: 'fine' });
  wrap.append(cardFineEl);
  packUi.legacyEl = legacyEl;
  packUi.fineEl = cardFineEl;
  paintPackSlot();
  return wrap;
}
