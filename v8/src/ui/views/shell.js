// v8/src/ui/views/shell.js — 进入后的壳：局面 / 资料 / 回应 三界 + 六环全谱 + 看世界 + 执政盟约·议程。
// W0 只展示 canonical 真实字段 + 内核 state（若已接入）+ 诚实的“W1+ 填入内容”结构占位；不编造政策、数值、假交互。

import { h } from '../dom.js';
import { model } from '../data-adapter.js';
import { formatYear, itemText, asList, clampText, evidenceLabel } from '../format.js';
import { badge, pendingTag, placeholderBlock, section, kvList, fine, notice, wireRow, factCard, linkBtn } from '../components.js';
import { describeState, engineApi } from '../engine-adapter.js';
import { clearSession } from '../session.js';
import { seatRegionBlock } from '../area-views.js';
import { areaState, areaStatusText } from '../area-adapter.js';
import { renderW1Panel, renderRuleLedger, ruleSnapshot } from '../rule-views.js';
import { renderW2ContentPanel, stateConditionBlock, stateRelationBlock, stateIdeasBlock, stateGoalsBlock, stateArrangementsBlock, stateChronicleBlock, contentLogReason } from '../state-views.js';
import { seatPackState, seatPackStatusText, getSeatPackFor } from '../seat-adapter.js';
import { renderW3PolicyPanel } from '../policy-views.js';
import { listPolicyOptions, revokeApiAvailable } from '../policy-adapter.js';
import { renderW4GoalsPanel } from '../goal-views.js';
import { renderW4LegacyPanel, renderW4LegacyView } from '../legacy-views.js';
import { listGoalActionsSafe, goalActionApiInfo } from '../goal-adapter.js';
import { historySnapshot, listSuccessorsSafe, legacyApiInfo } from '../legacy-adapter.js';
import { renderAiWorldPanel, renderAiWorldView } from '../aiworld-views.js';
import { aiWorldApiInfo, aiSeatCandidates, autoPickAiSeats } from '../aiworld-adapter.js';
import { ext20State, ext20SeatMeta, isExt20Session, ext20PresentCount, getExt20Pack, ext20StatusInfo, EXT20_SHORT, EXT20_BAND_LABEL } from '../ext20-adapter.js';
import { renderHowtoNotice, renderHowtoPanel } from '../howto.js';
import { renderTerminalPanel, renderTerminalLabel } from '../terminal-views.js';
import { entryYearsInfo } from '../entry-years.js';
import { isVariantYear, yearShortLabel } from '../variant-store.js';

const ARCHIVE_VOLS = [
  ['condition', '生产条件'],
  ['relation', '关系账'],
  ['ideas', '论说与思潮'],
  ['goals', '执政目标'],
  ['arrangements', '安排与在办'],
  ['chronicle', '世情与沿革'],
];

function regionOf(seat) {
  return seat.auditRegion && seat.auditRegion !== '未分区' ? seat.auditRegion : (seat.zoneName || '未分区');
}
function bandForYear(year) {
  if (!Number.isFinite(year)) return null;
  return model.bands.find((b) => year >= b.startYear && year < b.endYear) || null;
}
function modeLabel(id) {
  const m = model.worldModes.find((x) => x.id === id);
  return m ? m.label : (id || '未设定');
}
function evidenceBadge(seat) {
  if (seat.evidenceLabel) return badge(seat.evidenceLabel, seat.evidenceLabel.includes('复合') ? 'badge-composite' : 'badge-evidence');
  return h('span', { class: 'tag tag-pending' }, '证据标注待 W1');
}

// ---------------------------------------------------------------------------
// 壳：顶栏 + 三界导航 + 视图分发
// ---------------------------------------------------------------------------

/**
 * @param {{seatId: string, view: string, sub?: string|null, session: any}} args
 */
export function renderShell({ seatId, view, sub, session, ui, rerender }) {
  const wrap = h('main', { class: 'view shell', id: 'main' });
  if (!model.ok) {
    wrap.append(notice('canonical 数据层尚未就绪', model.reason || '未能读取 canonical 导出。', h('p', null, linkBtn('回到入口', '#/', { variant: 'btn-ghost' }))));
    return wrap;
  }
  // W7：席位先查 canonical 120；查不到且为 20c 席 → 用真实 extension bundle 的 seat/dossier 构造视图用伪 seat（不补造字段）
  let seat = model.seatById.get(String(seatId));
  if (!seat) {
    try { seat = ext20SeatMeta(seatId); } catch { seat = null; }
  }
  if (!seat) {
    wrap.append(notice('没有找到这个席位', `canonical 的 SEATS 与 20c 扩展清单中都没有 id 为「${seatId}」的席位。`, h('p', null, linkBtn('回到入口', '#/', { variant: 'btn-ghost' }))));
    return wrap;
  }
  const st = describeState(session?.state);
  const year = st?.year ?? session?.entryYear ?? seat.entryYear ?? null;
  const ext20Mode = isExt20Session(session, seat);
  // W10：多年入口变体（入局年为已落盘的 canonical 非 base 年；tang 618 / rome -27 等）——壳/局面/顶栏显示入局年与变体标识
  const entryYearVal = session?.entryYear ?? session?.state?.entryYear ?? seat.entryYear ?? null;
  const entryShort = entryYearVal !== null && entryYearVal !== undefined && Number.isFinite(Number(entryYearVal)) ? yearShortLabel(entryYearVal) : null;
  const isVariantNow = !ext20Mode && entryShort !== null && isVariantYear(seat.id, entryYearVal);
  const band = ext20Mode ? null : ((st?.bandId ? model.bands.find((b) => b.id === st.bandId) : null) || bandForYear(year) || seat.band || null);
  const mode = st?.worldMode ?? session?.worldMode ?? model.defaultWorldMode ?? null;
  const generation = st?.generation ?? null;
  const beatIdx = st?.bandPeriodIndex ?? null;
  const engineReady = Boolean(session?.state);
  const seatHref = (v) => `#/seat/${encodeURIComponent(seat.id)}/${v}`;

  // ---- 壳头 ----
  const head = h('header', { class: 'shell-head' },
    h('div', { class: 'shell-id' },
      h('p', { class: 'eyebrow' }, `执政席 · ${regionOf(seat)}${seat.zoneName && seat.zoneName !== regionOf(seat) ? ` · ${seat.zoneName}` : ''}${seat.subregionName ? ` · ${seat.subregionName}` : ''}${ext20Mode ? ' · 20 世纪扩展（EXT20 · 1914–2000）' : ''}${!ext20Mode && entryShort ? ` · 入局年 ${entryShort}${isVariantNow ? '（多年入口变体）' : ''}` : ''}`),
      h('h1', { class: 'shell-title' }, seat.name),
      h('div', { class: 'badge-line' },
        evidenceBadge(seat),
        seat.typeText ? badge(seat.typeText, 'badge-plain') : null,
        ext20Mode ? badge(EXT20_SHORT, 'badge-evidence ext20-badge') : (session?.state?.meta?.content ? badge('W2 席位包已载入', 'badge-evidence') : null),
        isVariantNow ? badge(`多年入口变体 · 入局年 ${entryShort}`, 'badge-evidence variant-badge') : null,
        seat.summary ? h('span', { class: 'shell-summary' }, clampText(seat.summary, 90)) : null,
      ),
    ),
    h('dl', { class: 'shell-clock', 'aria-label': '当前时钟与世界状态' },
      h('div', null, h('dt', null, '当前年份'), h('dd', null, year !== null && year !== undefined ? formatYear(year) : '年份待接入')),
      h('div', { class: 'clock-band' }, h('dt', null, ext20Mode ? '年代档（扩展）' : '年代档'), h('dd', null, ext20Mode ? EXT20_BAND_LABEL : (band ? band.label : '年代档待接入'), ext20Mode ? h('span', { class: 'dd-sub' }, ' · 1914–2000（包内节点；主盘终年 1900 不动）') : (band && band.beatYears ? h('span', { class: 'dd-sub' }, ` · 一拍约 ${band.beatYears} 年`) : null))),
      h('div', null, h('dt', null, '世代'), h('dd', null, Number.isFinite(generation) ? `第 ${generation} 代` : '—（内核待接入）')),
      h('div', null, h('dt', null, '世界拍'), h('dd', null, Number.isFinite(beatIdx) ? `本档第 ${beatIdx + 1} 拍` : '—（内核待接入）')),
      h('div', null, h('dt', null, '世界模式'), h('dd', null, modeLabel(mode))),
    ),
  );
  wrap.append(head);
  // W7：20c 壳内显式标注（独立清单；EXT20 是扩展年代档，不是 B6/等级/刻度；主盘 1900 终年不动）
  if (ext20Mode) {
    wrap.append(h('div', { class: 'ext20-banner', role: 'note' },
      h('strong', null, EXT20_SHORT),
      h('span', null, ' · 20 世纪扩展独立清单（不计入主盘席位包与 canonical 100/120 计数）；同一壳、同一规则、同一批真实 API；终年 2000。主盘 1900 终年不动；1914/1945 为包内节点；EXT20 是扩展年代档，不是 B6，也不是等级或刻度。'),
    ));
  }
  // W9：首访提示（localStorage 记已读；可关闭/再次打开；不阻断）与「怎么玩（执国）」面板（ui.howtoOpen 时显示）
  const howtoNoticeShell = renderHowtoNotice({ ui, rerender });
  if (howtoNoticeShell) wrap.append(howtoNoticeShell);
  const howtoPanelShell = renderHowtoPanel({ ui, rerender });
  if (howtoPanelShell) wrap.append(howtoPanelShell);

  if (!engineReady) {
    const err = session?.engineError;
    wrap.append(h('div', { class: 'engine-banner', role: 'status' },
      h('strong', null, ext20Mode ? '内核尚未接入：20c 局未创建成功（不显示假局）' : '内核尚未接入：本页只显示 canonical 的席位信息与 W0 壳'),
      h('span', null, `${err?.code ? `${err.code} · ` : ''}${err?.reason || '未创建内核状态'}`),
      h('span', { class: 'engine-banner-note' }, ext20Mode ? '20c 席需要引擎 createGameAsync(centuryExtension:true) 与真实 extension bundle；未创建不补造数值。' : '六环账目、时钟推进、存读档待内核就绪后接入；W0 不编造任何状态数值。'),
    ));
  }

  // ---- 三界导航 ----
  const mainTabs = [
    ['overview', '局面', seatHref('overview')],
    ['archive', '资料', seatHref('archive/' + (ARCHIVE_VOLS.some(([k]) => k === sub) ? sub : 'condition'))],
    ['response', '回应', seatHref('response')],
  ];
  const subLinks = [
    ['rings', '六环全谱', seatHref('rings')],
    ['world', '看世界', seatHref('world')],
    ['aiworld', 'AI 世界', seatHref('aiworld')],
    ['goals', '执政盟约·议程', seatHref('goals')],
    ['legacy', '史评·继任', seatHref('legacy')],
  ];
  const nav = h('nav', { class: 'shell-nav', 'aria-label': '局面、资料与回应' },
    h('div', { class: 'tabs', role: 'tablist' },
      mainTabs.map(([key, label, href]) => h('a', {
        class: `tab ${view === key ? 'is-active' : ''}`.trim(), href, role: 'tab',
        'aria-selected': view === key ? 'true' : 'false',
      }, label)),
    ),
    h('div', { class: 'subnav', 'aria-label': '六环与专题' },
      subLinks.map(([key, label, href]) => h('a', { class: `subnav-link ${view === key ? 'is-active' : ''}`.trim(), href, 'aria-current': view === key ? 'page' : null }, label)),
      h('button', {
        type: 'button', class: 'btn btn-quiet btn-leave',
        onClick: () => {
          if (typeof window.confirm === 'function' && !window.confirm('退出此席并回到入口？本地的这次 W0 会话会被清除。')) return;
          clearSession();
          window.location.hash = '#/';
        },
      }, '退出此席'),
    ),
  );
  wrap.append(nav);

  // ---- 视图 ----
  let content;
  if (view === 'overview') content = renderOverview(seat, session, st, ui || {}, rerender || (() => {}));
  else if (view === 'archive') content = renderArchive(seat, sub, band ? band.id : seat.bandId, session, ui || {}, rerender || (() => {}));
  else if (view === 'response') content = renderResponse();
  else if (view === 'rings') content = renderRings();
  else if (view === 'world') content = renderWorld(seat, session, ui || {}, rerender || (() => {}));
  else if (view === 'aiworld') content = renderAiWorldView({ seat, session, ui: ui || {}, rerender: rerender || (() => {}) });
  else if (view === 'goals') content = renderGoals(seat, session, ui || {}, rerender || (() => {}));
  else if (view === 'legacy') content = renderW4LegacyView({ seat, session, ui: ui || {}, rerender: rerender || (() => {}) });
  else content = notice('没有这个页面', '可回到「局面 / 资料 / 回应」。', h('p', null, linkBtn('回局面', seatHref('overview'), { variant: 'btn-ghost' })));
  wrap.append(h('div', { class: 'shell-body' }, content));
  return wrap;
}

// ---------------------------------------------------------------------------
// 局面（首屏）
// ---------------------------------------------------------------------------

function renderOverview(seat, session, st, ui, rerender) {
  const card = seat.card || {};
  const root = h('div', { class: 'shell-view overview' });
  // W9：终局流程——到终年（主盘 1900 / 20c·EXT20 2000）时显示「时间轴终点」事实 + evaluateHistory 六维史评（只读；无总分/无排座次/无假按钮）；
  // 未到终年时显示“终年标签”事实行（主盘 1900 与扩展 2000 区分）；20c 非终年 2000 与主盘 1900 明确不同。
  const termPanel = renderTerminalPanel({ seat, state: session?.state || null, ui });
  if (termPanel) root.append(termPanel);
  const termLabel = renderTerminalLabel({ seat, state: session?.state || null });
  if (termLabel) root.append(termLabel);
  // W9：canonical 多年入口事实句（当前可玩入口年 = 席位主入口；其余 canonical 变体 W10 待做；不造假）
  const entryInfoOv = entryYearsInfo(seat);
  if (entryInfoOv.multi) root.append(h('p', { class: 'entry-years-fact entry-years-fact-overview', 'data-seat': seat.id, 'data-primary-year': String(entryInfoOv.primary) }, entryInfoOv.text));

  // W2：若真实席位包已初始化（state.meta.content），用 pack.seat.entry_card 展示“你的执政席”真实字段；
  // 否则退回 W0/W1 的 canonical 字段或诚实占位。
  const loadedPack = session?.state?.meta?.content ? (getSeatPackFor(seat.id, session.state.entryYear ?? seat.entryYear) || getExt20Pack(seat.id)) : null;
  const realCard = loadedPack && loadedPack.seat && loadedPack.seat.entry_card && typeof loadedPack.seat.entry_card === 'object' ? loadedPack.seat.entry_card : null;
  const identityRows = realCard
    ? [
      { k: '谁在台上', v: realCard.who_rules ?? null, pendingText: '席位包未写 who_rules' },
      { k: '盟约', v: realCard.promise ?? null, pendingText: '席位包未写 promise' },
      { k: '等你失败的人', v: realCard.who_waits_for_failure ?? null, pendingText: '席位包未写 who_waits_for_failure' },
      { k: '旧债', v: realCard.debts ?? null, pendingText: '席位包未写 debts' },
      { k: '最紧的生产条件', v: realCard.bottlenecks ?? null, pendingText: '席位包未写 bottlenecks' },
    ]
    : null;

  // 你的执政席
  root.append(section('你的执政席', { level: 3, className: 'identity-panel', aside: h('span', { class: 'panel-aside-note' }, realCard ? 'W2 席位包 · entry_card（真实内容）' : '你继承的椅子') },
    realCard
      ? h('div', { 'data-ui-scan': 'skip' }, kvList(identityRows), h('p', { class: 'fine' }, '以上来自已载入的 W2 试点席位包 seat.entry_card；更完整的 entry_card 字段（场域/暗流/可走的路/诸地）见进入前的处境卡与下方 W2 账目。'))
      : seat.cardHasContent
        ? kvList([
          { k: '谁在台上', v: card.whoRules || null },
          { k: '场域', v: card.arena || null },
          { k: '盟约', v: card.promise || null },
          { k: '等你失败的人', v: card.opponents?.length ? card.opponents : null },
          { k: '旧债', v: card.debts?.length ? card.debts : null },
        ])
        : h('div', { class: 'identity-placeholder' },
          h('p', { class: 'identity-line' }, h('span', { class: 'identity-key' }, '谁在台上 / 场域'), h('span', { class: 'muted-line' }, 'W2 席位包未载入（缺口）；W0/W1 占位')),
          h('p', { class: 'identity-line' }, h('span', { class: 'identity-key' }, '盟约'), h('span', { class: 'muted-line' }, 'W2 席位包未载入（缺口）；你答应过谁什么、期限与判准待后续批次')),
          h('p', { class: 'identity-line' }, h('span', { class: 'identity-key' }, '等你失败的人 / 旧债'), h('span', { class: 'muted-line' }, 'W2 席位包未载入（缺口）')),
          h('p', { class: 'fine' }, '开局不考试：世界已在运行，你继承盟约、债、对手、当下思潮与未完成议程。真实席位内容由 W2 试点席位包提供；未覆盖的席在后续批次补齐。'),
        ),
  ));

  // 本期在动
  root.append(section('本期在动', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '只列有变化的环 · 2–4 句') },
    h('ul', { class: 'wire' },
      wireRow('生产', 'W1+ 填入：一处生产条件的变化——事实、来源、谁在支撑/承受'),
      wireRow('关系', 'W1+ 填入：一处关系账的变化——租、役、债、贡赋、迁徙或排除'),
      wireRow('思潮', 'W1+ 填入：谁在援引什么、谁在说、谁在反对'),
      wireRow('目标', 'W1+ 填入：哪条承诺或议程被检验、谁在等答复'),
    ),
    h('p', { class: 'fine' }, '点变化句可看“谁在动 · 来路 · 何时回账”（W1+ 接入）。变化句与环标签由内容与内核回填；W0 不编造。'),
  ));

  // 暗流
  root.append(section('暗流', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '已经动了多年，不指本期') },
    h('ul', { class: 'wire' },
      wireRow('暗流一', 'W1+ 填入：一条慢变量或结构张力（田制、债、生态、边患、知识载体…）'),
      wireRow('暗流二', 'W1+ 填入：第二条；标出它在挤哪一环'),
    ),
  ));

  // 待定
  root.append(section('待定', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '≤1 行') },
    h('ul', { class: 'wire' },
      wireRow('待定', 'W1+ 填入：到期未决的一件事；到期未决按默认演化，不锁“结束本期”'),
    ),
  ));

  // 可走的路
  root.append(section('可走的路', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '2–3 个入口；点开才进安排单') },
    h('ul', { class: 'wire' },
      wireRow('其一', 'W1+ 填入：有人推、有受理者与场域的一条路（看安排）'),
      wireRow('其二', 'W1+ 填入：第二条（看安排）'),
      wireRow('其三', 'W1+ 填入：第三条（看安排）'),
    ),
    h('p', { class: 'fine' }, '“暂不安排”是正式选项，按兵不动会按默认演化改变条件。W0 不提供安排、强推或落笔操作。'),
  ));

  // 常驻入口
  root.append(h('div', { class: 'quick-links', 'aria-label': '常驻入口' },
    h('a', { class: 'quick-link', href: `#/seat/${encodeURIComponent(seat.id)}/rings` }, h('span', { class: 'quick-link-k' }, '六环全谱'), h('span', { class: 'quick-link-v' }, '含未变之环 · 看 →')),
    h('a', { class: 'quick-link', href: `#/seat/${encodeURIComponent(seat.id)}/archive/relation` }, h('span', { class: 'quick-link-k' }, '关系账'), h('span', { class: 'quick-link-v' }, '资料 · 看 →')),
    h('a', { class: 'quick-link', href: `#/seat/${encodeURIComponent(seat.id)}/goals` }, h('span', { class: 'quick-link-k' }, '执政盟约'), h('span', { class: 'quick-link-v' }, '议程 · 看 →')),
    h('a', { class: 'quick-link', href: `#/seat/${encodeURIComponent(seat.id)}/world` }, h('span', { class: 'quick-link-k' }, '看世界'), h('span', { class: 'quick-link-v' }, '天下镜 · 看 →')),
    h('a', {
      class: 'quick-link', href: `#/seat/${encodeURIComponent(seat.id)}/overview`,
      onClick: (e) => { e.preventDefault(); const el = document.getElementById('w3-policies'); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    }, h('span', { class: 'quick-link-k' }, '可议政策'), h('span', { class: 'quick-link-v' }, 'W3 · 采纳 →')),
    h('a', {
      class: 'quick-link', href: `#/seat/${encodeURIComponent(seat.id)}/overview`,
      onClick: (e) => { e.preventDefault(); const el = document.getElementById('w4-goals'); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    }, h('span', { class: 'quick-link-k' }, '目标动作'), h('span', { class: 'quick-link-v' }, 'W4 · 解释/偏离 →')),
    h('a', { class: 'quick-link', href: `#/seat/${encodeURIComponent(seat.id)}/legacy` }, h('span', { class: 'quick-link-k' }, '史评 · 继任'), h('span', { class: 'quick-link-v' }, 'W4 · 退席/换席 →')),
    h('a', { class: 'quick-link', href: `#/seat/${encodeURIComponent(seat.id)}/aiworld` }, h('span', { class: 'quick-link-k' }, 'AI 世界试运行'), h('span', { class: 'quick-link-v' }, 'W5 · 同规则 AI →')),
  ));

  // W3：真实政策决策（可议政策 → 采纳 → 在行条款 → 推进看执行/后果）；无内容/无可行项 → 事实句，无按钮
  root.append(renderW3PolicyPanel({ seat, session, ui, rerender }));

  // W4：执政目标（解释/偏离真实动作）与 史评·退席·继任（真实接口；无内容 → 缺口占位）
  root.append(renderW4GoalsPanel({ seat, session, ui, rerender }));
  root.append(renderW4LegacyPanel({ seat, session, ui, rerender }));

  // W2：试点席位包载入后的真实内容账目（无内容 → W2 缺口占位）
  root.append(renderW2ContentPanel(seat, session));

  // W1/W2 工程验证：规则状态 / 真实 tickLog / 受控推进（推进一年、推进一拍）
  root.append(renderW1Panel({ seat, session, ui, rerender }));

  // 接入状态（诚实）
  const engineLine = session?.state
    ? `已接入 createGame${st?.engineVersion ? `（engine ${st.engineVersion}）` : ''}；state 字段：年份、年代档、世代、世界拍，并含 W1 规则层字段（若启用）`
    : `未就绪：${session?.engineError?.reason || '未创建内核状态'}`;
  const rs = session?.state ? ruleSnapshot(session.state) : null;
  let policyInfo = null;
  try { policyInfo = session?.state && session.state.meta?.content ? listPolicyOptions(session.state) : null; } catch { policyInfo = null; }
  let goalInfo = null;
  try { goalInfo = session?.state && session.state.meta?.content ? listGoalActionsSafe(session.state) : null; } catch { goalInfo = null; }
  let histInfo = null;
  try { histInfo = session?.state && session.state.meta?.content ? historySnapshot(session.state) : null; } catch { histInfo = null; }
  let succInfo = null;
  try { succInfo = session?.state && session.state.meta?.content ? listSuccessorsSafe(session.state) : null; } catch { succInfo = null; }
  let w4Api = null;
  try { w4Api = legacyApiInfo(); } catch { w4Api = null; }
  let w5Ai = null;
  try { w5Ai = session?.state ? aiWorldApiInfo() : null; } catch { w5Ai = null; }
  let w5AiCands = 0; let w5AiAuto = 0;
  try { if (session?.state) { w5AiCands = aiSeatCandidates(seat.id).length; w5AiAuto = autoPickAiSeats(seat.id, 3).length; } } catch { /* ignore */ }
  let w5Revoke = false; let w5Reassign = false; let w5Events = false;
  try { w5Revoke = revokeApiAvailable(); } catch { w5Revoke = false; }
  try { w5Reassign = goalActionApiInfo().reassign; } catch { w5Reassign = false; }
  try { const eng = engineApi(); w5Events = typeof eng.listEventWindows === 'function' || typeof eng.listNodes === 'function'; } catch { w5Events = false; }
  let w6Api = null;
  try { const e = engineApi(); w6Api = { resolve: typeof e.resolveEventWindow === 'function', node: typeof e.advanceNodeStep === 'function', fail: typeof e.listFailureConditions === 'function', save: typeof e.serializeWorld === 'function' && typeof e.loadWorld === 'function' }; } catch { w6Api = null; }
  let w7Ext = null;
  try { w7Ext = ext20StatusInfo(); } catch { w7Ext = null; }
  const w7State = session?.state || null;
  const isExt20Now = !!(seat && seat.isExt20) || (w7State && (w7State.extension === '20c' || w7State.centuryExtension === true)) || !!(session && session.extension === '20c');
  const rulesLine = !rs ? '无 state（内核未就绪）' : (rs.apiAvailable
    ? `${rs.enabled ? `已启用 · ${rs.version || 'w1'}` : '未启用（W0 行为）'}；tickLog ${rs.tickCount} 条 · 政策条款 ${rs.clauseCount} · 义务 ${rs.obligationCount} · 关系 ${rs.relationCount} · 结果 ${rs.outcomeCount}`
    : 'W1 规则 API 未接（内核未导出 enableRules/advanceYear/advancePeriod）');
  root.append(h('details', { class: 'w0-status' },
    h('summary', null,
      h('span', { class: 'w0-status-title' }, '接入状态 · W0–W7'),
      h('span', { class: 'w0-status-brief' }, `canonical ${model.seats.length} 席（主盘 120 名录；已纳入主盘席位包 ${seatPackState.ids.length} 席，canonical 100 口径）${session?.state ? ' · 内核已接入' : ' · 内核未就绪'} · W1 区域包 ${areaState.present.length}/${areaState.expected} 区 · W3 政策闭环 + W4 目标/史评退席/继任 + W5 AI 世界试运行/撤销/改派 + W6 事件/节点真实处置与推进/AI 本机存档/失败条件只读 + W7 20c 独立入口（种子席 ${ext20PresentCount()}/${ext20State.seedExpected} 已落盘；EXT20 · 1914–2000；主盘终年 1900 不动）· 完整玩法待后续批次`),
    ),
    h('div', { class: 'w0-status-body' },
      h('dl', { class: 'kv compact' },
        h('div', { class: 'kv-row' }, h('dt', null, 'canonical'), h('dd', null, `${model.seats.length} 席 · ${model.zones.length} 操作区 · ${model.auditRegions.length} 大区 · ${model.subregions.length} 次区域 · ${model.bands.length} 年代档 · ${model.periods.length} 入局年段 · ${model.networks.length} 网络`)),
        h('div', { class: 'kv-row' }, h('dt', null, '内核'), h('dd', null, engineLine)),
        h('div', { class: 'kv-row' }, h('dt', null, 'W1 区域包'), h('dd', null, `${areaStatusText()}（入口年代画卷与资料·世情与沿革只读展示；缺包/缺字段标 W1 缺口）`)),
        h('div', { class: 'kv-row' }, h('dt', null, 'W1 规则层'), h('dd', null, rulesLine)),
        h('div', { class: 'kv-row' }, h('dt', null, '席位包（W2 试点 + W3 批次 + W4 批次 + W5 批次 + W6 批次 + W7 批次；主盘 canonical 100 口径）'), h('dd', null, (() => {
          const loaded = Boolean(session?.state?.meta?.content);
          let line = `${seatPackStatusText()}｜本席：${loaded ? '已初始化真实内容（state.meta.content）' : '未载入（W2 缺口）'}`;
          if (!loaded && session?.state) {
            const r = contentLogReason(session.state);
            if (r) line += `；内核 log：${r.kind}${r.reason ? `（${r.reason}）` : ''}`;
          }
          return line;
        })())),
        h('div', { class: 'kv-row' }, h('dt', null, 'W3 政策决策'), h('dd', null, policyInfo
          ? `state.policyTemplates ${policyInfo.total} 个 · 可议（可行）${policyInfo.available.length} 个 · 已在行 ${policyInfo.inForce} 个 · 不可行 ${policyInfo.blocked} 个（评估来源：${policyInfo.source === 'engine-report' ? 'policyFeasibilityReport' : policyInfo.source === 'engine' ? 'listAvailablePolicyProposals' : 'evaluatePolicyFeasibility'}）`
          : '本席无真实内容或未载入席位包：无可议政策（W3 缺口）')),
        h('div', { class: 'kv-row' }, h('dt', null, 'W4 目标动作'), h('dd', null, goalInfo
          ? `内核 listGoalActions：${goalInfo.ok ? (goalInfo.status === 'seat_ended' ? '席位已结束（seat_ended，动作不可用）' : `可用 · ${goalInfo.goals.length} 个目标`) : `不可用（${goalInfo.reason || '未知原因'}）`} · 真实动作：解释 interpretGoalAction / 偏离 deviateGoalAction`
          : '本席无真实内容或未载入席位包：目标动作为空（W4 缺口）')),
        h('div', { class: 'kv-row' }, h('dt', null, 'W4 史评 · 退席 · 继任'), h('dd', null, histInfo
          ? `evaluateHistory ${histInfo.ok ? '六维事实可读' : `不可用（${histInfo.reason || '未知原因'}）`} · retireSeat/declareEnding ${w4Api && w4Api.retireSeat ? '已导出' : '未导出'} · listSuccessorOptions ${succInfo && succInfo.ok ? `${succInfo.options.length} 条候选${succInfo.options.length ? `（可选 ${succInfo.options.filter((o) => o.selectableNow).length}）` : ''}` : `不可用（${(succInfo && succInfo.reason) || (succInfo && succInfo.status) || '未就绪'}）`} · succeedTo/changeSeat ${w4Api && w4Api.succeedTo ? '已导出' : '未导出'}`
          : '本席无真实内容或未载入席位包：史评/退席/继任不可用（W4 缺口）')),
        h('div', { class: 'kv-row' }, h('dt', null, 'W5 AI 世界试运行'), h('dd', null, w5Ai
          ? `内核 initializeWorld ${w5Ai.initializeWorld ? '已导出' : '未导出'} · runAiWorldStep ${w5Ai.runAiWorldStep ? '已导出' : '未导出'} · snapshotWorld ${w5Ai.snapshotWorld ? '已导出' : '未导出'} · 启发式 ${w5Ai.heuristic || '—'}；可作 AI 的已落盘有内容席位包 ${w5AiCands} 席（不含玩家席；自动默认 ${w5AiAuto} 席）· 试运行世界只在页面内存，刷新后需重新初始化（未接持久化）· 仅若干有内容 AI 政体，不是 120 席完整世界`
          : '本席无玩家 state：AI 世界试运行不可用')),
        h('div', { class: 'kv-row' }, h('dt', null, 'W5 撤销 · 改派 · 事件/节点'), h('dd', null, `撤销政策 revokePolicy ${w5Revoke ? '已导出（在行条款可确认撤销）' : '未导出'} · 目标改派 reassignGoal ${w5Reassign ? '已导出（改表述；留 revisions）' : '未导出'} · 事件/节点 listEventWindows/listNodes ${w5Events ? '已导出（只读事实；当前 seat packs 未带 events/nodes → 列表为空，不造假）' : '未导出（只读事实）'}`)),
        h('div', { class: 'kv-row' }, h('dt', null, 'W6 事件/节点 · 失败条件 · AI 存档'), h('dd', null, w6Api
          ? `事件/节点真实交互：resolveEventWindow ${w6Api.resolve ? '已导出（处置/忽略→默认演化）' : '未导出'} · advanceNodeStep ${w6Api.node ? '已导出（节点逐步推进）' : '未导出'} · 失败/崩解条件只读 listFailureConditions ${w6Api.fail ? '已导出（无定义 status=none，不造假）' : '未导出'} · AI 世界本机存档 serializeWorld/loadWorld ${w6Api.save ? '已导出（localStorage 仅本机，非完整世界持久化）' : '未导出'}`
          : '内核接口不可用（无 state/未就绪）')),
        h('div', { class: 'kv-row' }, h('dt', null, 'W7–W8 20 世纪扩展（EXT20 · 1914–2000 · 独立清单）'), h('dd', null, w7Ext
          ? `20c 种子席 ${w7Ext.present}/${w7Ext.seedExpected} 已落盘（规划 ${w7Ext.planned} 席；${w7Ext.present >= w7Ext.seedExpected ? '全部落盘' : `其余 ${Math.max(0, w7Ext.planned - w7Ext.present)} 席待续写`}）；入口节点 ${w7Ext.periods} 个${w7Ext.periods ? `（${w7Ext.periodIds.join('、')}）` : ''}；20c 继任/换席边 ${w7Ext.edges ?? 0} 条（独立于 canonical 480 边）；清单来源：${w7Ext.hasManifest ? 'extension/20c manifest（构建内嵌）' : 'manifest 未落盘（仅已落盘 20c 包按 entry_year 归组；未落盘不列假卡）'}；本席：${isExt20Now ? `20c 局（extension=${w7State?.extension || session?.extension || '20c'} · centuryExtension=${w7State?.centuryExtension === true} · entryPeriod=${w7State?.entryPeriod || '?'} · 终年 ${w7State?.terminalYear ?? w7State?.world?.terminalYear ?? 2000}；主盘 1900 终年不动）` : '主盘席（非 20c 局；主盘终年 1900）'}；W8：20c 可作 AI 席（有内容 bundle；EXT20 · 终年 2000）与 20c 继任边（引擎支持时）`
          : '20c 扩展清单不可用')),
        h('div', { class: 'kv-row' }, h('dt', null, '六环完整内容 / 变化句 / 安排单 / 回应'), h('dd', null, '仍为占位（W0 壳）；W2–W8 接主盘席位包、真实 state 账目/规则 tick、政策采纳与撤销、目标解释/偏离/改派、史评/退席/继任、事件/节点真实处置与推进、AI 世界试运行/本机存档、失败条件只读与 20c 独立入口（EXT20 · 1914–2000；20 席种子、10 节点、20c AI 席与继任边）；完整玩法/来源外部核验/多年入口变体待 W9+')),
        h('div', { class: 'kv-row' }, h('dt', null, 'W0 已实现'), h('dd', null, '真实入口（年段→年代画卷→处境卡→选席）、索引、沿大区、壳（局面/资料/回应/六环全谱/看世界/执政盟约）、内核创局与存读档接入（若内核就绪）')),
        model.issues.length ? h('div', { class: 'kv-row' }, h('dt', null, '适配提示'), h('dd', null, model.issues.join('；'))) : null,
      ),
    ),
  ));

  return root;
}

// ---------------------------------------------------------------------------
// 资料六卷（只读）
// ---------------------------------------------------------------------------

function renderArchive(seat, sub, bandId, session = null, ui = {}, rerender = () => {}) {
  const state = session && session.state ? session.state : null;
  const vol = ARCHIVE_VOLS.some(([k]) => k === sub) ? sub : 'condition';
  const root = h('div', { class: 'shell-view archive' });
  root.append(h('div', { class: 'archive-head' },
    h('p', { class: 'eyebrow' }, '资料 · 六卷（只读）'),
    h('p', { class: 'archive-note' }, '资料只给事实、来源与账目；不设另一套仪表盘。W2 试点席位包已载入时，各卷顶部显示真实 state 对象（事实/关系/传统/思潮/目标/政策/义务/后果/行动者等）；未载入的卷保留 W0/W1 结构占位。'),
  ));
  root.append(h('nav', { class: 'vol-tabs', 'aria-label': '资料六卷' },
    ARCHIVE_VOLS.map(([key, label]) => h('a', {
      class: `vol-tab ${vol === key ? 'is-active' : ''}`.trim(),
      href: `#/seat/${encodeURIComponent(seat.id)}/archive/${key}`,
      'aria-current': vol === key ? 'page' : null,
    }, label)),
  ));

  if (vol === 'condition') root.append(archiveCondition(state));
  else if (vol === 'relation') root.append(archiveRelation(state));
  else if (vol === 'ideas') root.append(archiveIdeas(state));
  else if (vol === 'goals') root.append(archiveGoals(seat, session, ui, rerender));
  else if (vol === 'arrangements') root.append(archiveArrangements(state, seat, session, ui, rerender));
  else root.append(archiveChronicle(seat, bandId, state));
  return root;
}

function archiveCondition(state = null) {
  const six = [
    ['人', '人口、健康、迁移、劳力'],
    ['器', '工具、能源、武器、器物'],
    ['知', '知识、记忆、文字／结绳／口传、传播与失传'],
    ['合', '亲属／村社／市场／信用／组织与合作'],
    ['地', '土地、水、气候、生态、矿、疫病'],
    ['安', '安全、暴力、边患、秩序（不是合法性）'],
  ];
  return h('div', { class: 'vol-body' },
    stateConditionBlock(state),
    section('生产条件 · 六项问法', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '先给事实，不给等级') },
      h('div', { class: 'fact-grid' }, six.map(([t, d]) => factCard(t, d))),
      h('p', { class: 'fine' }, '六项问法只是检索，不是分数、等级或进度。每行写：事实（证据）—瓶颈—谁在支撑／承受—走向（事实判断）。同一时代异质并存，不能把“同一档”当同一种社会。'),
    ),
  );
}

function archiveRelation(state = null) {
  const cols = ['位置／活动', '关系', '谁控制／占有', '谁劳动', '谁拿剩余', '谁被排除／退出', '交换／信用', '义务／权利'];
  return h('div', { class: 'vol-body' },
    stateRelationBlock(state),
    section('关系账', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '多类并存，互养也互蚀') },
      h('p', { class: 'vol-lede' }, '关系账按“位置／活动 × 关系 × 谁控制／占有 × 谁劳动 × 谁拿剩余 × 谁被排除／退出 × 交换／信用 × 义务／权利”列；只列这个席位上实际存在的关系，亲属公社、游牧、小农小商品、依附农、人身占有、贡赋—再分配、雇佣等按历史出现，不固定类目，也不贴阶段标签。'),
      h('div', { class: 'table-scroll' },
        h('table', { class: 'data-table' },
          h('thead', null, h('tr', null, cols.map((c) => h('th', { scope: 'col' }, c)))),
          h('tbody', null, h('tr', { class: 'empty-row' }, cols.map((c) => h('td', null, '—')))),
        ),
      ),
      h('p', { class: 'muted-line' }, 'W1+ 填入：本席实际存在的关系，每行写互养、互蚀、谁被排除／退出，以及“他们在动”（抗租、逃役、迁徙、改宗、请愿、怠工、告状、行会罢市、村社议事）。'),
      h('p', { class: 'fine' }, '人身占有只是其中一类，绝不是轴。没有单一阶段，也没有“关系条”。'),
    ),
    section('改约看最小差异', { level: 3 },
      h('div', { class: 'two-col' },
        h('p', null, '改前／改后列字段：同样叫免役、释奴、定租、废徭役，改的可能是占有、劳动、剩余、退出权或义务中的一两项；地、债、信用、保护、身份资格往往没动。'),
        h('p', null, '释奴、废农奴、废徭役、土改同理：旧关系残留、新关系长出；可回潮、可混合、可改头换面。'),
      ),
      placeholderBlock({ title: '本席关系实例与改约对照', lines: ['W1+ 填入：改前／改后字段对照与旧关系残留。'] }),
    ),
  );
}

function archiveIdeas(state = null) {
  return h('div', { class: 'vol-body' },
    stateIdeasBlock(state),
    section('论说与思潮 · 三层', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '本地命名，按时空与载体') },
      h('div', { class: 'subblock' },
        h('h3', null, '① 思想资源 / 传统'),
        h('p', null, '长期、可多义、可被重解、跨代存续。记：本地名、类别（宗教／礼法／亲属伦理／经典／哲学／法律／习俗／外来接触）、时代—区域出处、文本／仪式／象征、承载者／机构、现存状态（存续／边缘／受压制／流散／复兴）、被援引／重解的证据。'),
        placeholderBlock({ title: '本席此刻的思想资源与传统', tag: 'W1+ 填入' }),
      ),
      h('div', { class: 'subblock' },
        h('h3', null, '② 当下思潮 / 运动'),
        h('p', null, '本地命名，出现时空明确，可有纲领。记：本地称呼；出现时空；发起人／担纲者／组织者；机构／渠道；资助／保护人；纲领／诉求／文本／象征／口号；行动（讲道／请愿／诉讼／办学／传教／罢市／罢工／组会／起义／结盟）；对关系、目标、政策的位置；盟友／反对者／被谁压制／收买；派别／分裂；出现条件与“不可能条件”；史料依据。状态只写事实：有常设书院／有刊刻／地下传抄／仅流动讲道／被禁／多派／流散。'),
        placeholderBlock({ title: '本席此刻有组织的思潮与运动', tag: 'W1+ 填入', note: '若此刻没有成形的运动，这里只写“没有有组织的运动，只有若干传统与零散说法”。' }),
      ),
      h('div', { class: 'subblock' },
        h('h3', null, '③ 纲领（program）'),
        h('p', null, '某思潮／运动下的目标、手段、时间表、支持者、承担者、反对者、本地名。它是纲领／诉求，不是主义标签，不读数值。'),
        placeholderBlock({ title: '与当下思潮相连的纲领', tag: 'W1+ 填入' }),
      ),
      h('div', { class: 'subblock' },
        h('h3', null, '文本与行旅'),
        h('p', null, '原处 → 携带者 → 译词／误读 → 本地载体 → 变体 → 反作用。翻译、误读、本土化与排斥并行，不是单线的“扩散”。'),
        placeholderBlock({ title: '本席相关的文本、器物与行旅', tag: 'W1+ 填入' }),
      ),
      h('p', { class: 'fine' }, '命名用当时本地称呼；必要时加今语注释并标“后人所称”。思潮不以固定家族或单一读数排列；出现条件不具备的概念不在这个时空生成。'),
    ),
  );
}

function archiveGoals(seat, session = null, ui = {}, rerender = () => {}) {
  const card = seat.card || {};
  const state = session && session.state ? session.state : null;
  return h('div', { class: 'vol-body' },
    stateGoalsBlock(state),
    // W4：真实目标解释/偏离动作（与局面、执政盟约页同一组件）
    renderW4GoalsPanel({ seat, session, ui, rerender, compact: true }),
    section('执政盟约与议程（b）', { level: 3, aside: h('a', { class: 'text-link', href: `#/seat/${encodeURIComponent(seat.id)}/goals` }, '打开执政盟约·议程 →') },
      kvList([
        { k: '拥戴你的是', v: card.whoRules || null },
        { k: '你答应', v: card.promise || null },
        { k: '等你失败的人', v: card.opponents?.length ? card.opponents : null },
        { k: '期限·判准', v: null },
        { k: '张力', v: null },
      ]),
      h('p', { class: 'fine' }, '目标簇由当下思潮 × 统治联盟利益与依赖 × 外部压力与世界位置 × 历史承诺与旧约生成；目标不是玩家自定的通关条件。议程每项先显示来源、支持、反对、代价、场域、合法性后果、最近检验、判准／期限、张力。这些内容 W1+ 填入。'),
    ),
  );
}

function archiveArrangements(state = null, seat = null, session = null, ui = {}, rerender = () => {}) {
  const five = [
    ['① 替代', '不做这个，现有生产／制度能不能转？'],
    ['② 执行', '谁去办、文书／通信／钱粮够不够？'],
    ['③ 观念', '有无现成说法／载体承认，还是要造？'],
    ['④ 联盟场域', '谁受理／谁挡／要什么交换？'],
    ['⑤ 配套顺序', '先缺哪一步会卡／反噬？'],
  ];
  const risks = [
    ['成熟仍有代价', '条件较成熟，仍有人承担、有旧关系残留。'],
    ['不成熟强推会乱', '执行链与条件不足时硬推，会走样、反噬。'],
    ['成功制造新强制', '改革成功也可能长出新强制关系。'],
    ['拖延会恶化', '不行动也是选择，条件会按默认演化改变。'],
  ];
  return h('div', { class: 'vol-body' },
    // W2：真实 state 的政策/义务/后果对象（有内容才显示对象；无内容 → W2 缺口占位）
    stateArrangementsBlock(state),
    // W3：可议政策（只列可行项）+ 真实采纳动作 + 结果（与局面同一组件；在办页也能直接采纳）
    seat ? renderW3PolicyPanel({ seat, session, ui, rerender, compact: true }) : null,
    // W1：规则账目（真实 state；无内容时显示 0 与说明，不伪造政策/义务/关系）
    section('W1 规则账目（只读 · 真实 state）', { level: 3, aside: h('span', { class: 'panel-aside-note' }, 'tickLog / 政策 / 义务 / 关系 / 结果') },
      renderRuleLedger(state),
    ),
    section('可走的路与安排单', { level: 3, aside: h('span', { class: 'panel-aside-note' }, 'W1+ 接入操作') },
      h('p', { class: 'vol-lede' }, '可走的路只列 2–3 条：有人推、有受理者／场域路径、无硬阻断、可争联盟或支付。缺条件、无人受理、无场域的路只进“资料·条件与阻力”，不摆成灰按钮。强推只在真有执行链时列为一条“有代价的路”。'),
      placeholderBlock({ title: '可走的路', lines: ['W1+ 填入：此刻真能走的路（谁在推、谁受理、缺什么条件）', '“不安排／暂不安排”是正式选项。'] }),
      h('h3', { class: 'subhead' }, '安排单（点开才进，不占首屏）'),
      h('dl', { class: 'kv compact' },
        ['改什么', '谁提出／谁受理（场域）', '谁执行（到具体机关／人）', '谁得利、谁承担、谁未计入', '钱粮人／役／时滞', '可能走样（执行者／地方／对象怎样变形）', '不做会怎样'].map((k) => h('div', { class: 'kv-row' }, h('dt', null, k), h('dd', null, h('span', { class: 'muted-line' }, 'W1+ 填入')))),
      ),
    ),
    section('条件五问（只写事实，不写分数）', { level: 3 },
      h('div', { class: 'fact-grid five' }, five.map(([t, d]) => h('div', { class: 'fact-card' }, h('h3', { class: 'fact-title' }, t), h('p', { class: 'fact-desc' }, d)))),
    ),
    section('四类文字风险', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '可并存，不是单选') },
      h('div', { class: 'fact-grid four' }, risks.map(([t, d]) => h('div', { class: 'fact-card' }, h('h3', { class: 'fact-title' }, t), h('p', { class: 'fact-desc' }, d)))),
      h('p', { class: 'fine' }, '系统内部可以有严谨判定；界面只给事实、条件与文字风险，不给概率或把握程度。W0 不提供安排、强推、落笔等操作按钮。'),
    ),
  );
}

function archiveChronicle(seat, bandId, state = null) {
  const card = seat.card || {};
  const families = new Map();
  for (const n of model.networks) {
    const fam = n.family || '未分族';
    if (!families.has(fam)) families.set(fam, []);
    families.get(fam).push(n);
  }
  return h('div', { class: 'vol-body' },
    stateChronicleBlock(state),
    section('诸地', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '3–6 处地区／群体') },
      card.regions?.length
        ? h('ul', { class: 'plain spaced' }, card.regions.map((x) => h('li', null, itemText(x))))
        : h('p', { class: 'muted-line' }, 'W1+ 填入：本政体诸地与各地一句现状。'),
    ),
    // W1：本席所在操作区 × 当前（或入局）年代档的区域包（真实写入则显示；缺包标 W1 缺口）
    seatRegionBlock(seat, bandId || seat.bandId),
    section('列国与通道', { level: 3 },
      placeholderBlock({ title: '已接触的政体与通道', lines: ['列国关系：他们要什么／我们要什么／近况／通道／战盟约事实；每条带使节可达｜商旅可达｜仅传闻｜未知。', '通道：哪条海路／陆路／江河／驿道在动，载什么货／人／知识，谁控制，费与险。', '看世界视图（W0 仅结构）见“看世界”页。'], note: '不显示远方的内部账与目标；看世界不能操作远方。' }),
      h('p', null, h('a', { class: 'text-link', href: `#/seat/${encodeURIComponent(seat.id)}/world` }, '打开看世界 →')),
    ),
    section('世界志 · 后世的眼睛', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '只读已发生／公开部分') },
      placeholderBlock({ title: '世界志四层', lines: ['同代的世界：同年代多洲并置的处境、制度、争论，不分高下。', '长时段：年代档与延续／断裂／停滞／倒退的层叠，不画线性刻度。', '物与文：一件器物、一段铭文、一封信、一本账、一段口传：谁做、为何、存于何处、后世怎么读。', '史评·史例：后世多视角争论，标“虚构／复合处境，非真实复原；只作解释”。'], note: '局中打开只读已发生／公开部分，标“后世追述·非本席所知”；W1+ 接入。' }),
    ),
    section(`世界网络名录（canonical：${model.networks.length} 条 · ${families.size} 族）`, { level: 3, aside: h('span', { class: 'panel-aside-note' }, '结构数据，只作背景') },
      model.networks.length
        ? h('div', { class: 'network-families' }, [...families.entries()].map(([fam, list]) => h('div', { class: 'network-family' },
          h('h4', null, fam),
          h('ul', { class: 'plain' }, list.map((n) => h('li', null, n.name, n.summary ? h('span', { class: 'network-summary' }, ` — ${clampText(n.summary, 60)}`) : null))),
        )))
        : h('p', { class: 'muted-line' }, 'W1+ 填入：canonical 的 14 条世界网络（6 族）。'),
      h('p', { class: 'fine' }, '网络不是“扩散加成”或中心—边缘单向；接受、翻译、误读、抵抗与本土化并行。按传播状态与可见性过滤的世界网络内容待 W1+ 填入。'),
    ),
  );
}

// ---------------------------------------------------------------------------
// 回应（反馈栏，不是环）
// ---------------------------------------------------------------------------

function renderResponse() {
  const cols = [
    ['因你', '本期经你手的事，含在办与走样。只有经你手的事才写“因你”。'],
    ['结构在动', '慢变量、默认演化、组织与关系积累、思潮漂移。'],
    ['另有他因', '[外生] 旱疫战事；[默认演化] 旧例照走／到期未决；[他人行动] 他国／他族／大族／行会／教会／商人／逃户；世界体系与 AI 世界传到本席的变化。'],
  ];
  return h('div', { class: 'shell-view response' },
    h('div', { class: 'archive-head' },
      h('p', { class: 'eyebrow' }, '回应 · 回响（反馈栏）'),
      h('p', { class: 'archive-note' }, '回应／回响是反馈栏叙述，不是六环之一；事件／冲击（E）也不是环。每条带“经谁的手 → 谁得利／承担 → 可能推到哪一环”。'),
    ),
    h('div', { class: 'response-cols' }, cols.map(([title, desc]) => h('section', { class: 'panel response-col' },
      h('div', { class: 'panel-head' }, h('h2', { class: 'panel-title' }, title)),
      h('div', { class: 'panel-body' },
        h('p', { class: 'vol-lede' }, desc),
        placeholderBlock({ title: `「${title}」的条目`, tag: 'W1+ 填入', note: 'W1+ 接入：可点“来路／去向”看前史与回账处（时滞、地点、不保证）。' }),
      ),
    ))),
    section('未入账', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '账外的人与事') },
      h('p', { class: 'vol-lede' }, '妇女、儿童、无地者、迁徙者、被征服者、外邦客等未入账的人与事：只写事实与行动，不是关怀模块。'),
      placeholderBlock({ title: '本期的未入账', tag: 'W1+ 填入' }),
    ),
    h('p', { class: 'fine' }, '不写“政策 → 数值 +N”；外生的归外生。回应内容与来路／去向交互 W1+ 接入；W0 不提供假交互。'),
  );
}

// ---------------------------------------------------------------------------
// 六环全谱
// ---------------------------------------------------------------------------

function renderRings() {
  const rings = [
    ['① 生产条件', 'F', '六项问法：人、器、知、合、地、安。先给事实，不给笼统的高下读数。', '每行：事实（证据）—瓶颈—谁在支撑／承受—走向（事实判断）。不显示等级、分数或进度。'],
    ['② 关系账', 'R', '多类关系并存，互养也互蚀；按位置／活动、控制与占有、劳动、剩余、排除／退出、交换／信用、义务／权利列。', '只列本席实际存在的关系；人身占有只是其中一类，不是轴；没有单一阶段。'],
    ['③ 思潮', 'I', '三层：思想资源／传统；当下思潮／运动；纲领（program）。', '命名用当时本地称呼；出现时空明确；无固定家族，也不以单一读数排列。'],
    ['④ 执政目标', 'G', '盟约与议程：来源、支持、反对、代价、场域、合法性后果、最近检验、判准／期限、张力。', '目标是结构生成的，不能自定通关条件；可解释、偏离、公开改弦，都要付代价。'],
    ['⑤ 政策·安排', 'P', '可走的路、安排单、在办与过去。条件事实、五问、四类文字风险。', '只列真可行；强推须有执行链并单列代价；“不安排”是正式选项。'],
    ['⑥ 行动者/回返', 'A', '谁在动、谁支持／反对、谁执行、谁承担／未计入、谁退出／结盟；R→F 的回返事实与暗流。', 'A 是连接者、执行者、见证者；回返到生产条件（F）是因果回路本身——第六项不是第六因。'],
  ];
  return h('div', { class: 'shell-view rings' },
    h('div', { class: 'archive-head' },
      h('p', { class: 'eyebrow' }, '六环全谱'),
      h('p', { class: 'archive-note' }, '因果回路 F→I→G→P→R→F；行动者 A 连接并见证回返。六项是呈现，不是六个并列的原因或步骤。事件／冲击（E）与回应／回响是反馈，不计入六环。'),
    ),
    h('div', { class: 'ring-grid' }, rings.map(([name, code, desc, note]) => h('section', { class: 'ring-card', 'data-ring': code },
      h('div', { class: 'ring-card-head' }, h('span', { class: 'ring-code' }, code), h('h2', { class: 'ring-name' }, name)),
      h('p', { class: 'ring-desc' }, desc),
      h('p', { class: 'ring-note' }, note),
      h('div', { class: 'ring-pending' }, pendingTag('W1+ 填入本席账目'), h('span', { class: 'fine' }, '事实—证据—谁受益／承担／被排除—未入账')),
    ))),
    h('p', { class: 'fine' }, '未变之环不占首屏行，但全谱常驻：含未变之环的“持稳／受制／失传”与瓶颈，W1+ 填入。'),
  );
}

// ---------------------------------------------------------------------------
// 看世界
// ---------------------------------------------------------------------------

function renderWorld(seat, session = null, ui = {}, rerender = () => {}) {
  const card = seat.card || {};
  const tags = ['[外生]', '[传播]', '[远方]', '[战和]', '[迁徙]', '[疫病]'];
  return h('div', { class: 'shell-view world' },
    h('div', { class: 'archive-head' },
      h('p', { class: 'eyebrow' }, '看世界 · 在席上看（天下镜＋世界镜）'),
      h('p', { class: 'archive-note' }, '只在“与我有关、我能知道”的范围内展开；不显示远方的内部账与目标。看世界／世界志可旁观，不能操作远方——影响远方只能经遣使、通商、传教／学术、战争、结盟、移民、收留等，通过六环起作用。'),
    ),
    // W5：AI 世界试运行（真实引擎接口；只看真实决策与推进结果；不是 120 席完整世界）
    renderAiWorldPanel({ seat, session, ui, rerender }),
    section('本政体诸地', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '3–6 处地区或据点，各一句现状') },
      card.regions?.length
        ? h('ul', { class: 'plain spaced' }, card.regions.map((x) => h('li', null, itemText(x))))
        : h('p', { class: 'muted-line' }, 'W1+ 填入：本席直辖／间接控制的地区与据点（粮／渠／税／徭役／神庙田／商路…）。'),
    ),
    section('列国关系', { level: 3, aside: h('span', { class: 'panel-aside-note' }, 'reach：使节可达｜商旅可达｜仅传闻｜未知') },
      placeholderBlock({ title: '已接触的政体', lines: ['他们要什么／我们要什么／近况／通道／战盟约事实。', '每条带 reach 与来源；不显示对方的内部账与目标。'], tag: 'W1+ 填入' }),
    ),
    section('世间在动', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '每条带来源与预计到达') },
      h('div', { class: 'tag-row' }, tags.map((t) => h('span', { class: 'tag tag-outline' }, t))),
      placeholderBlock({ title: '传到本席的变化', lines: ['世界与区域层面传到本席的变化，每条带来源与预计到达。', '可展开通道：哪条海路／陆路／江河／驿道在动，载什么货／人／知识，谁控制，费与险，近况。'], tag: 'W1+ 填入' }),
    ),
    section('未闻 / 不可通', { level: 3 },
      h('p', { class: 'muted-line' }, 'W1+ 填入：未接触的地方只写“未闻／仅传闻／商旅说……”，不摆空位、不标门槛。接触受交通、通信、机构、识字、商路、使节能力限制。'),
    ),
    h('p', { class: 'fine' }, '看世界的可见性规则、AI 世界与网络内容 W1+ 接入；世界网络名录见“资料·世情与沿革”。'),
  );
}

// ---------------------------------------------------------------------------
// 执政盟约·议程
// ---------------------------------------------------------------------------

function renderGoals(seat, session = null, ui = {}, rerender = () => {}) {
  const card = seat.card || {};
  const actions = [
    ['选主线 / 组合', '在结构生成的目标簇中选主线或组合，不是自定通关条件。'],
    ['公开解释', '在场域里说明为什么这样做、范围与期限。'],
    ['偏离', '不公开改口，继续做别的；会被行动者指出，记入检验与史评。'],
    ['公开改弦', '在场域里公开改口、重订盟约；不能偷偷删承诺。'],
  ];
  return h('div', { class: 'shell-view goals' },
    h('div', { class: 'archive-head' },
      h('p', { class: 'eyebrow' }, '执政盟约 · 议程（b）'),
      h('p', { class: 'archive-note' }, '目标是结构生成的目标簇，不是玩家自定的通关条件；无“达成目标即通关”。本页上方为 W4 真实目标动作（解释/偏离，读 state.goalClusters 与内核 listGoalActions）；下方保留盟约结构说明。'),
    ),
    // W4：真实目标（state.goalClusters / claims）+ 解释/偏离真实动作
    renderW4GoalsPanel({ seat, session, ui, rerender }),
    section('盟约', { level: 3 },
      kvList([
        { k: '拥戴你的是', v: card.whoRules || null },
        { k: '你答应', v: card.promise || null },
        { k: '等你失败的人', v: card.opponents?.length ? card.opponents : null },
        { k: '期限·判准', v: null },
        { k: '张力', v: null },
      ]),
    ),
    section('议程', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '常见 2–4 项；数量由内容与系统定') },
      placeholderBlock({
        title: '议程项',
        lines: [
          '来源：当下思潮（本地称呼／主张／载体／机构）× 统治联盟利益与依赖 × 外部压力与世界位置 × 历史承诺与旧约。',
          '每项先显示：来源、支持、反对、代价、场域、合法性后果、最近检验、判准／期限、张力。',
          '“支持／反对”写谁、为什么、能做什么；“合法性后果”写谁承认／撤回、谁等你失败。',
          '目标谱系可显示纲领（program）：某思潮／运动下的目标、手段、时间表、支持者、承担者、反对者、本地名。',
        ],
        tag: 'W1+ 填入',
      }),
    ),
    section('可做的四类动作', { level: 3, aside: h('span', { class: 'panel-aside-note' }, 'W4 已接：公开解释、偏离；公开改弦（改派）与目标重选未接') },
      h('div', { class: 'fact-grid four' }, actions.map(([t, d]) => h('div', { class: 'fact-card' }, h('h3', { class: 'fact-title' }, t), h('p', { class: 'fact-desc' }, d)))),
      h('p', { class: 'fine' }, '改弦须在场域公开改口；偏离／背约记入下一次检验与史评；合法性后果是具体的人与机构，不是分数。当前 W4 面板只开放“解释（reading）”与“偏离（reason）”两个真实动作（调用 interpretGoalAction / deviateGoalAction）；改派 reassignGoal 与目标重选未接（W5+）。'),
    ),
  );
}
