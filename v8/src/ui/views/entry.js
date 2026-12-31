// v8/src/ui/views/entry.js — 入口：十扇年代门 → 大区/年代画卷 → 处境卡；全部 120 席·索引；沿一块土地。
// 只读 canonical 真实数据；缺失时诚实说明，不写死/编造任何席位。

import { h } from '../dom.js';
import { model } from '../data-adapter.js';
import { formatYear, shortYear, clampText, itemText, asList, text } from '../format.js';
import { pageHead, section, badge, pendingTag, notice, fine, linkBtn } from '../components.js';
import { renderYearRegions } from '../area-views.js';
import {
  ext20State, ext20EntryPeriods, ext20PresentCount, ext20ObjectCounts, getExt20Pack,
  enterExt20Seat, EXT20_LABEL, EXT20_SHORT,
} from '../ext20-adapter.js';
import { renderHowtoNotice, renderHowtoPanel } from '../howto.js';
import { playableYearsLine } from '../entry-years.js';

function regionOf(seat) {
  return seat.auditRegion && seat.auditRegion !== '未分区' ? seat.auditRegion : (seat.zoneName || '未分区');
}

function evidenceBadge(seat, extraClass = '') {
  if (seat.evidenceLabel) {
    const composite = seat.evidenceLabel.includes('复合') ? 'badge-composite' : 'badge-evidence';
    return badge(seat.evidenceLabel, `${composite} ${extraClass}`.trim());
  }
  return h('span', { class: `tag tag-pending ${extraClass}`.trim(), title: '证据状态：W1+ 填入' }, '证据状态待 W1');
}

/** 年代门 */
function doorButton(period, active) {
  const band = period.band;
  const yearHint = period.year !== null && period.year !== undefined ? formatYear(period.year, { approx: true }) : '';
  const sub = [yearHint, band ? band.label : ''].filter(Boolean).join(' · ');
  const doorLabel = (period.displayLabel || period.label || yearHint || period.id).replace(/（[^）]*）\s*$/, '').trim() || period.id;
  return h('a', {
    class: `door ${active ? 'is-active' : ''}`.trim(),
    href: `#/e/${encodeURIComponent(period.id)}`,
    'aria-current': active ? 'true' : null,
    'data-period': period.id,
    title: `入局年段 ${period.id}：${period.displayLabel || period.label}`,
  },
    h('span', { class: 'door-id' }, period.id),
    h('span', { class: 'door-label' }, doorLabel),
    h('span', { class: 'door-sub' }, sub || '入局年段'),
  );
}

/** 从各分组轮流取 n 个，让第一屏跨大区 */
function balancedPick(list, n) {
  const groups = new Map();
  for (const s of list) {
    const k = regionOf(s);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(s);
  }
  const buckets = [...groups.values()];
  const out = [];
  let guard = 0;
  while (out.length < n && buckets.some((b) => b.length) && guard < 1000) {
    for (const b of buckets) {
      if (b.length && out.length < n) out.push(b.shift());
    }
    guard++;
  }
  return out;
}

function seatYearLabel(seat) {
  if (seat.entryYearLabel) return seat.entryYearLabel;
  if (seat.entryYear !== null && seat.entryYear !== undefined) return formatYear(seat.entryYear, { approx: true });
  return '入局年待 W1';
}

/** 席位卡（年代画卷里的一张。只用真实字段；正文缺失时明说） */
export function seatCard(seat) {
  const card = seat.card || {};
  const hasCard = seat.cardHasContent;
  const rows = [];
  const add = (k, v, max = 72) => {
    const list = asList(v).map((x) => itemText(x)).filter(Boolean);
    if (list.length) rows.push([k, clampText(list.join('；'), max)]);
  };
  add('谁在台上', card.whoRules);
  add('盟约', card.promise);
    add('最紧的生产条件', card.bottlenecks);
    add('暗流', card.undercurrents);
    const pyLine = playableYearsLine(seat);
    return h('article', { class: 'seat-card', 'data-seat': seat.id },
    h('div', { class: 'seat-card-top' },
      h('a', { class: 'seat-card-name', href: `#/card/${encodeURIComponent(seat.id)}` }, seat.name),
      h('span', { class: 'year-chip', title: '该席位的入局年（实际起始年）' }, seatYearLabel(seat)),
    ),
      h('p', { class: 'seat-card-meta' }, [regionOf(seat), seat.subregionName, seat.typeText].filter(Boolean).join(' · ')),
      pyLine ? h('p', { class: 'seat-playable-years', 'data-seat': seat.id }, pyLine) : null,
      seat.summary ? h('p', { class: 'seat-card-summary' }, clampText(seat.summary, 96)) : null,
    hasCard && rows.length
      ? h('dl', { class: 'seat-card-fields' }, rows.map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, v))))
      : h('p', { class: 'seat-card-pending' }, '处境卡正文（谁在台上、盟约、旧债、瓶颈、暗流、可走的路）待 W1+ 填入。'),
    h('div', { class: 'seat-card-foot' },
      evidenceBadge(seat),
      h('a', { class: 'card-link', href: `#/card/${encodeURIComponent(seat.id)}` }, '看处境卡 →'),
    ),
  );
}

/** 可入局席的空状态（○ 格/无席年段）：说明 AI 世界与复合内容，不写成空缺 */
function noSeatsNotice(period) {
  return notice(`${period.displayLabel || period.label} · 此年段暂无入局席`,
    '该年段在这份 canonical 名单里没有可入局的起始席；按世界稿，它仍以 AI 世界、世界网络与复合处境内容存在。这不是空白，也不是待开放的门。',
    h('p', null, linkBtn('看全部席位索引', '#/index', { variant: 'btn-ghost' })),
  );
}

/**
 * W7：20 世纪扩展独立入口分区（EXT20 · 1914–2000）。
 * 列出 EXT20_ENTRY_PERIODS 与已落盘 20c 种子席（真实 extension bundle；未写的 14 席不列假卡、不写“20c 完整”）。
 * 只有真实 bundle 才给“进入此席”按钮（createGameAsync({seatId, entryYear, centuryExtension:true, content:bundle})）。
 */
function renderExt20Section({ ui, rerender }) {
  const present = ext20PresentCount();
  const seedExpected = ext20State.seedExpected || 6;
  const planned = ext20State.planned || 20;
  const periods = ext20EntryPeriods();
  const sec = h('section', { class: 'panel ext20-section', id: 'ext20-section', 'aria-label': '20 世纪扩展' });
  sec.append(h('div', { class: 'panel-head' },
    h('div', null,
      h('h2', { class: 'panel-title' }, '20 世纪（1914–2000）· 完整设计扩展包'),
      h('p', { class: 'panel-sub' }, `${EXT20_LABEL}。EXT20 是扩展年代档（1914–2000），不是 B0–B5 之后的等级或“下一关”；20c 席与主盘同一壳、同一规则、同一批真实 API（政策/目标/史评/事件节点/退席/继任）。`),
    ),
    h('div', { class: 'panel-aside' }, h('span', { class: 'mono-id' }, 'EXT20')),
  ));
  const body = h('div', { class: 'panel-body' });
  sec.append(body);

  const periodTxt = periods.length ? periods.map((p) => `${p.label}（${p.id}）`).join(' · ') : '（入口节点清单 EXT20_ENTRY_PERIODS 尚未落盘）';
  const ext20Remaining = Math.max(0, planned - present);
  const ext20EdgeCount = ext20State.successorEdges.length;
  body.append(h('p', { class: 'ext20-scope' }, `20c 种子席：已落盘并纳入构建 ${present}/${seedExpected}（规划 ${planned} 席；${ext20Remaining > 0 ? `其余 ${ext20Remaining} 席待续写` : '种子席全部落盘'}——未写的不列假卡、不提供假入口）。入口节点（EXT20_ENTRY_PERIODS）：${periods.length} 个${periods.length ? `：${periodTxt}` : ''}。20c 继任/换席边（EXT20_SUCCESSOR_EDGES）：${ext20EdgeCount} 条（独立于 canonical 480 边；条件性史例，非唯一正史）。`));
  body.append(h('p', { class: 'ext20-where' }, h('span', { class: 'tag tag-outline' }, EXT20_SHORT), ` 这一分区是独立清单（不计入主盘席位包与 canonical ${model.seats.length} 席计数）；进入后仍是同一局面/资料/政策/目标/史评/事件节点界面。`));

  const err = ui && ui.ext20Error ? ui.ext20Error : null;
  if (err) {
    body.append(h('p', { class: 'ext20-enter-error', role: 'status' }, `进入未成功：${err.seatName || err.seatId ? `「${err.seatName || err.seatId}」` : ''}${err.code ? `${err.code} · ` : ''}${err.reason || '未知原因'}。未创建假局、未进入假席；可稍后重试或查看内核/引擎是否就绪。`));
  }

  function seatCard(st) {
    const pack = getExt20Pack(st.id);
    const counts = pack ? ext20ObjectCounts(pack.bundle) : null;
    const busy = ui && ui.ext20Busy === st.id;
    const btn = h('button', {
      type: 'button', class: 'btn btn-primary btn-sm ext20-enter-btn', 'data-seat': st.id, disabled: busy ? true : null,
      onClick: async () => {
        if (ui.ext20Busy) return;
        ui.ext20Busy = st.id; ui.ext20Error = null;
        let res;
        try { res = await enterExt20Seat(st.id, {}); } catch (e) { res = { ok: false, code: 'E_EXT20_CREATE', reason: String(e && e.message ? e.message : e) }; }
        ui.ext20Busy = null;
        if (res && res.ok) { window.location.hash = `#/seat/${encodeURIComponent(st.id)}/overview`; return; }
        const e = (res && res.error) || {};
        ui.ext20Error = { seatId: st.id, seatName: st.name, code: (res && res.code) || e.code || null, reason: (res && res.reason) || e.reason || '创建 20c 局失败' };
        rerender();
      },
    }, busy ? '正在创建 20c 局…' : '进入此席（20 世纪扩展）');
    return h('article', { class: 'ext20-seat-card', 'data-seat': st.id },
      h('div', { class: 'ext20-seat-top' },
        h('h4', { class: 'ext20-seat-name', 'data-ui-scan': 'skip' }, st.name),
        h('span', { class: 'year-chip', title: '20c 席入局年（entry_year）' }, st.entryYear !== null && st.entryYear !== undefined ? `${st.entryYear}` : '入局年待内容'),
        badge('EXT20', 'badge-evidence'),
      ),
      h('p', { class: 'ext20-seat-meta' }, h('span', { 'data-ui-scan': 'skip' }, `${st.region} · ${st.id}`)),
      st.summary ? h('p', { class: 'ext20-seat-summary', 'data-ui-scan': 'skip' }, clampText(st.summary, 140)) : null,
      counts ? h('p', { class: 'ext20-seat-counts fine', 'data-ui-scan': 'skip' }, `真实对象计数（extension bundle）：actors ${counts.actors} · relations ${counts.relations} · institutions ${counts.institutions} · venues ${counts.venues} · traditions ${counts.traditions} · currents ${counts.currents} · programs ${counts.programs} · goalClusters ${counts.goalClusters} · policyTemplates ${counts.policyTemplates} · policies ${counts.policies} · obligations ${counts.obligations} · outcomes ${counts.outcomes} · events ${counts.events} · nodes ${counts.nodes} · failureConditions ${counts.failureConditions}`) : null,
      h('div', { class: 'ext20-seat-foot' },
        h('span', { class: 'tag tag-outline' }, '1914–2000 · 同壳同规则'),
        btn,
      ),
    );
  }

  if (!periods.length && present === 0) {
    body.append(h('p', { class: 'ext20-empty' }, `20c 种子席与入口节点清单尚未落盘（0/${seedExpected}）：不列假卡、不提供假入口；extension/20c 的 manifest 与种子席落盘并重建后，此分区会自动列出真实席卡（进入时调 createGameAsync + centuryExtension:true）。`));
  } else {
    // 种子/已落盘节点 → 展开；其余入口节点（W8 预留/规划）→ 折叠列出（列出 EXT20_ENTRY_PERIODS 全部节点，但不列可玩假卡）
    const isActivePeriod = (p) => p.seats.length > 0 || (Array.isArray(p.seedIds) && p.seedIds.length > 0);
    const active = periods.filter(isActivePeriod);
    const rest = periods.filter((p) => !isActivePeriod(p));
    const periodsBox = h('div', { class: 'ext20-periods' });
    for (const p of active) {
      const pEl = h('div', { class: 'ext20-period', 'data-period': p.id });
      pEl.append(h('div', { class: 'ext20-period-head' },
        h('h3', { class: 'ext20-period-title' }, p.label),
        h('span', { class: 'mono-id' }, p.id),
        p.note ? h('span', { class: 'fine', 'data-ui-scan': 'skip' }, p.note) : null,
      ));
      if (!p.seats.length) {
        pEl.append(h('p', { class: 'ext20-empty' }, `此入口节点的 20c 种子席尚未落盘（种子 ${(p.seedIds || []).length} 席待写/未通过构建校验）：不列假卡、不提供假入口；落盘后重建自动出现。`));
      } else {
        pEl.append(h('div', { class: 'ext20-seat-grid' }, p.seats.map(seatCard)));
      }
      periodsBox.append(pEl);
    }
    body.append(periodsBox);
    if (rest.length) {
      body.append(h('details', { class: 'ext20-other-periods' },
        h('summary', null, `其余 20c 入口节点（EXT20_ENTRY_PERIODS，共 ${rest.length} 个；暂无种子席/待续写，不列可玩卡）`),
        h('ul', { class: 'plain ext20-other-list', 'data-ui-scan': 'skip' }, rest.map((p) => h('li', null, `${p.label}（${p.id}）${p.plannedCount ? ` · 规划预留 ${p.plannedCount} 席` : ''}`))),
      ));
    }
  }

  body.append(fine(`20 世纪扩展是完整设计扩展包（EXT20 · 1914–2000）：W7–W8 接入 20c 种子席（已落盘并纳入构建 ${present}/${seedExpected}；${ext20Remaining > 0 ? `其余 ${ext20Remaining} 席待续写` : '种子席全部落盘'}）、20c 真实节点 10 个（W7 3 + W8 7）、20c 扩展 AI 席与 20c 继任/换席边（W8；引擎与内容就绪时可选，独立清单）；不称 20 世纪/20c 完整（来源外部核验/多年入口变体/校准待 W9+）。进入 20c 席调用内核 createGameAsync({seatId, entryYear, centuryExtension:true, content: extension bundle})（真实引擎 20c 支持；失败显示真实错误，不创建假局）。主盘入口/W1–W7 路径、主盘终年 1900 与 120 名录不回归；20c 独立清单不混入主盘 100/120。`));
  return sec;
}

/** 入口主视图 */
export function renderEntry({ periodId, ui, rerender }) {
  const wrap = h('main', { class: 'view entry', id: 'main' });
  const activePeriod = model.ok && periodId ? model.periods.find((p) => p.id === periodId) : null;

  // W9：首访提示（localStorage 记已读；可关闭/再次打开；不阻断）+「怎么玩（执国）」面板（ui.howtoOpen 时显示）
  const howtoNotice = renderHowtoNotice({ ui, rerender });
  if (howtoNotice) wrap.append(howtoNotice);
  const howtoPanel = renderHowtoPanel({ ui, rerender });
  if (howtoPanel) wrap.append(howtoPanel);

  if (activePeriod) {
    // 已选年段：收起大标题，让“这一年的世界”尽快进入视野
    wrap.append(h('section', { class: 'hero hero-compact' },
      h('p', { class: 'eyebrow' }, '入口 · 世界画卷'),
      h('p', { class: 'hero-mini' }, '世界不是一条阶梯。选一扇年代门，看那一年各地的椅子；十扇门都可直接进入，先后不分，也没有门槛。'),
    ));
  } else {
    wrap.append(h('section', { class: 'hero' },
      h('p', { class: 'eyebrow' }, '入口 · 世界画卷'),
      h('h1', { class: 'hero-title' }, '世界不是一条阶梯。'),
      h('p', { class: 'lede' }, '选一扇年代门，看那一年各地的椅子。十扇门都可直接进入，先后不分，也没有门槛。每把椅子同规格，共处同一条世界时间轴：从各自的入局年走到 1900。'),
      h('p', { class: 'hero-note' }, '主盘终点 1900（工业—帝国门槛）。20 世纪（1914–2000）是完整设计扩展包：在下方「20 世纪扩展」独立分区进入（EXT20 年代档，同一壳同一规则；主盘 1900 终年不动，1914/1945 为包内节点；不是 B0–B5 之后的等级或“下一关”）。'),
    ));
  }

  if (!model.ok) {
    wrap.append(notice('canonical 数据层尚未就绪',
      model.reason || '未能读取 canonical 导出。',
      'W0 界面壳不会用假席位填空。待 v8-world-architect 的数据落盘后，这一页会显示 10 个入局年段、120 席与真实处境卡。',
    ));
    return wrap;
  }

  // 年代门
  const doors = h('section', { class: 'doors-section', 'aria-label': '入局年段' },
    h('div', { class: 'section-head' },
      h('h2', { class: 'section-title' }, '入局年段'),
      h('span', { class: 'section-hint' }, `${model.periods.length} 段 · 阅读切片，不是硬阶梯；实际起始年＝席位的入局年`),
    ),
    h('div', { class: 'doors' }, model.periods.map((p) => doorButton(p, periodId === p.id))),
  );
  wrap.append(doors);

  const period = periodId ? model.periods.find((p) => p.id === periodId) : null;
  if (periodId && !period) {
    wrap.append(notice('没有这个入局年段', `未在 canonical 的 ENTRY_PERIODS 中找到「${periodId}」。`, h('p', null, linkBtn('回到入口', '#/', { variant: 'btn-ghost' }))));
  } else if (!period) {
    wrap.append(h('section', { class: 'prompt-panel' },
      h('p', null, '从上面选一段，展开那一年各地的执政席。也可以先看：'),
      h('div', { class: 'inline-links' },
        linkBtn(`全部 ${model.seats.length} 席 · 索引`, '#/index', { variant: 'btn-ghost' }),
        linkBtn('沿一块土地 / 文明', '#/land', { variant: 'btn-ghost' }),
        h('span', { class: 'disabled-link', title: 'W1+ 接入：需要“难处—席位”的内容映射' }, '从一道难处（W1+ 接入）'),
      ),
    ));
  } else {
    // 年段切换时重置局部筛选
    if (ui.entryPeriod !== period.id) {
      ui.entryPeriod = period.id;
      ui.region = '';
      ui.expandAll = false;
    }
    let seats = [];
    try { seats = model.seatsForPeriod(period.id) || []; } catch { seats = []; }
    const regions = [...new Set(seats.map((s) => regionOf(s)))];
    if (ui.region && !regions.includes(ui.region)) ui.region = '';
    const filtered = ui.region ? seats.filter((s) => regionOf(s) === ui.region) : seats;
    const showAll = Boolean(ui.region) || ui.expandAll || filtered.length <= 6;
    const shown = showAll ? filtered : balancedPick(filtered.slice(), 6);
    const band = period.band;
    const beatHint = band && band.beatYears ? `此档一拍约 ${band.beatYears} 年（各席时钟不同）` : '各席时钟不同';
    const scopeLine = `此年段共 ${seats.length} 席可入局，跨 ${regions.length} 个大区${ui.region ? `；当前筛「${ui.region}」` : ''}。`;
    // ○ 格（该档无入局席、但有完整 AI/世界/复合内容）：用 canonical COVERAGE 诚实说明，不冒充可玩、不写成空缺
    const bandIdForCoverage = period.bandId || (band ? band.id : null);
    const emptyCells = (model.coverageCells || []).filter((c) => c && c.bandId === bandIdForCoverage && (c.playable === false || c.status === '○'));
    const emptyAreaNames = emptyCells.map((c) => {
      const z = model.zones.find((zz) => zz.id === c.areaId);
      return z ? z.name : String(c.areaId ?? '');
    }).filter(Boolean);
    const coverageNote = emptyAreaNames.length
      ? h('p', { class: 'coverage-note' }, `此档无入局席的操作区（${emptyAreaNames.join('、')}）：该档无起始席，以 AI 世界 / 复合内容存在，不是空缺。`)
      : null;

    const scroll = h('section', { class: 'panel world-scroll', id: 'world-scroll' },
      h('div', { class: 'panel-head' },
        h('div', null,
          h('h2', { class: 'panel-title' }, `${period.displayLabel || period.label} 的世界`),
          h('p', { class: 'panel-sub' }, [band ? `年代档：${band.label}` : null, beatHint].filter(Boolean).join(' · ')),
        ),
        h('div', { class: 'panel-aside' },
          h('span', { class: 'mono-id' }, period.id),
        ),
      ),
      h('div', { class: 'panel-body' },
        h('p', { class: 'scope-line' }, `${scopeLine}${!showAll ? '先列各洲 6 席。' : ''}`),
        regions.length > 1 || ui.region ? h('div', { class: 'chip-row', role: 'group', 'aria-label': '按大区筛选' },
          h('button', { type: 'button', class: `chip ${ui.region ? '' : 'is-active'}`.trim(), onClick: () => { ui.region = ''; rerender(); } }, `全部大区（${seats.length}）`),
          regions.map((r) => h('button', {
            type: 'button',
            class: `chip ${ui.region === r ? 'is-active' : ''}`.trim(),
            onClick: () => { ui.region = ui.region === r ? '' : r; rerender(); },
          }, `${r}（${seats.filter((s) => regionOf(s) === r).length}）`)),
        ) : null,
        coverageNote,
        seats.length === 0
          ? noSeatsNotice(period)
          : h('div', { class: 'seat-grid' }, shown.map((s) => seatCard(s))),
        seats.length > 6 && !ui.region
          ? h('div', { class: 'grid-foot' },
            h('button', { type: 'button', class: 'btn btn-ghost', onClick: () => { ui.expandAll = !ui.expandAll; rerender(); } }, ui.expandAll ? '收起，只看 6 席' : `展开全部 ${seats.length} 席`),
            h('span', { class: 'fine' }, '索引是工具；入口仍从这里进。'),
          )
          : null,
        h('p', { class: 'region-jump' },
          h('button', {
            type: 'button', class: 'btn btn-quiet',
            onClick: () => { const el = document.getElementById('region-cells'); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
          }, '看本年段的区域处境（W1 区域包）↓'),
        ),
        fine('不是每区每档都有可入局席；有的年段某大区只有 AI 世界与复合内容（以世界稿覆盖矩阵为准）。所有在列席位同规格、同一时间轴。'),
      ),
    );
    wrap.append(scroll);
    // W1：13 个操作区 × 当前年代档的区域包（只读；缺包/缺字段标 W1 缺口）
    wrap.append(renderYearRegions(period));

    wrap.append(h('section', { class: 'alt-doors' },
      h('h2', { class: 'section-title small' }, '其他入口'),
      h('div', { class: 'alt-door-grid' },
        h('a', { class: 'alt-door', href: '#/land' },
          h('strong', null, '沿一块土地 / 文明'),
          h('span', null, '看同一大区跨年代的几把椅子，按大区展开，不做阶段树。'),
        ),
        h('a', { class: 'alt-door', href: '#/index' },
          h('strong', null, `全部 ${model.seats.length} 席 · 索引`),
          h('span', null, '按入局年段、大区、类型与关键词查，是工具不是入口。'),
        ),
        h('div', { class: 'alt-door is-disabled', 'aria-disabled': 'true' },
          h('strong', null, '从一道难处', pendingTag('W1+ 接入')),
          h('span', null, '水与粮、债与役、瘟疫与神、商路与城……需要“难处—席位”的内容映射，W0 不编造。'),
        ),
        h('div', { class: 'alt-door is-disabled', 'aria-disabled': 'true' },
          h('strong', null, '世界长卷', pendingTag('W1+ 接入')),
          h('span', null, '从最早入口起的同一局、长时段压缩；W0 只保留多完整起始的入口结构。'),
        ),
      ),
    ));
  }

  // W7：20 世纪扩展（EXT20 · 1914–2000）独立入口分区——总在入口页可见（周期间/选中主盘年段时均可到达）；
  // 未落盘/未通过校验只给事实句、不列假卡；只有真实 extension bundle 才给“进入此席”按钮。
  wrap.append(renderExt20Section({ ui, rerender }));

  return wrap;
}

const INDEX_PAGE = 60;

/** 全部席位 · 索引（工具）：筛选后列出，不排名、不设先后 */
export function renderIndex({ ui }) {
  const wrap = h('main', { class: 'view index-view', id: 'main' });
  wrap.append(pageHead({
    eyebrow: '工具 · 索引',
    title: `全部 ${model.seats.length} 席 · 索引`,
    lede: '索引只用于查，不是入口，也不分高下。可按入局年段、大区、类型与关键词收窄；点任一席看处境卡。所有席位同规格、同批，无先后。',
    actions: [linkBtn('← 回到年代门', '#/', { variant: 'btn-ghost' })],
  }));
  if (!model.ok) {
    wrap.append(notice('canonical 数据层尚未就绪', model.reason || '未能读取 canonical 导出。'));
    return wrap;
  }

  const state = {
    period: ui.indexPeriod ?? '',
    region: ui.indexRegion ?? '',
    type: ui.indexType ?? '',
    q: ui.indexQ ?? '',
  };
  let shownLimit = INDEX_PAGE; // “显示其余”每次追加一页，直到 120 席全部可达
  const types = [...new Set(model.seats.map((s) => s.typeText).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'zh'));
  const regionNames = [...new Set(model.seats.map((s) => regionOf(s)))];
  // 按 canonical 审核大区顺序排列
  const orderedRegions = [...model.auditRegions.map((r) => r.name).filter((n) => regionNames.includes(n)), ...regionNames.filter((n) => !model.auditRegions.some((r) => r.name === n))];

  const countEl = h('p', { class: 'scope-line', 'aria-live': 'polite' });
  const listEl = h('div', { class: 'index-list' });

  function filtered() {
    const q = state.q.trim().toLowerCase();
    return model.seats.filter((s) => {
      if (state.period && !s.entryPeriodIds.includes(state.period)) return false;
      if (state.region && regionOf(s) !== state.region) return false;
      if (state.type && s.typeText !== state.type) return false;
      if (q) {
        const hay = [s.name, s.summary, s.zoneName, s.subregionName, s.typeText, s.id].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function rowOf(seat) {
    return h('a', { class: 'index-row', href: `#/card/${encodeURIComponent(seat.id)}`, 'data-seat': seat.id },
      h('span', { class: 'index-main' },
        h('span', { class: 'index-name' }, seat.name),
        seat.summary ? h('span', { class: 'index-summary' }, clampText(seat.summary, 86)) : null,
      ),
      h('span', { class: 'index-loc' }, [regionOf(seat), seat.zoneName && seat.zoneName !== regionOf(seat) ? seat.zoneName : null, seat.subregionName].filter(Boolean).join(' · ')),
      h('span', { class: 'index-year' }, seat.entryYearLabel || (Number.isFinite(seat.entryYear) ? formatYear(seat.entryYear) : '年待 W1')),
      h('span', { class: 'index-type' }, seat.typeText || '类型待 W1'),
      h('span', { class: 'index-ev' }, evidenceBadge(seat)),
    );
  }

  function renderList() {
    const rows = filtered();
    countEl.textContent = `${model.seats.length} 席中 ${rows.length} 席${state.period ? ` · 入局年段 ${state.period}` : ''}${state.region ? ` · ${state.region}` : ''}${state.type ? ` · ${state.type}` : ''}`;
    listEl.replaceChildren();
    if (!rows.length) {
      listEl.append(h('p', { class: 'empty-line' }, '没有符合条件的席位。把筛选放宽，或回到年代门。'));
      return;
    }
    const shown = rows.slice(0, shownLimit);
    listEl.append(h('div', { class: 'index-head-row', 'aria-hidden': 'true' },
      h('span', null, '席位 / 一句话定位'), h('span', null, '大区 · 操作区 · 次区域'), h('span', null, '入局年'), h('span', null, '类型'), h('span', null, '证据状态'),
    ));
    for (const s of shown) listEl.append(rowOf(s));
    if (rows.length > shown.length) {
      listEl.append(h('div', { class: 'index-more' },
        h('button', { type: 'button', class: 'btn btn-ghost', onClick: () => { shownLimit += INDEX_PAGE; renderList(); } }, `显示其余 ${rows.length - shown.length} 席`),
        h('span', { class: 'fine' }, `已列 ${shown.length} / ${rows.length} 席；收窄筛选更快，也可以继续展开。`),
      ));
    } else if (rows.length > INDEX_PAGE) {
      listEl.append(h('div', { class: 'index-more' }, h('span', { class: 'fine' }, `已列全部 ${rows.length} 席。`)));
    }
  }

  const select = (label, value, options, onChange) => {
    const el = h('select', { class: 'control', 'aria-label': label, onChange: () => onChange(el.value) },
      options.map(([v, lab]) => h('option', { value: v, selected: v === value ? true : null }, lab)),
    );
    el.value = value;
    return h('label', { class: 'control-wrap' }, h('span', { class: 'control-label' }, label), el);
  };

  const search = h('input', {
    class: 'control', type: 'search', placeholder: '搜席位名、定位、区域、类型…', 'aria-label': '关键词',
    onInput: () => { state.q = search.value; ui.indexQ = state.q; renderList(); },
  });
  search.value = state.q;

  const controls = h('div', { class: 'controls' },
    select('入局年段', state.period, [['', '全部年段'], ...model.periods.map((p) => [p.id, `${p.id} · ${p.displayLabel || p.label}`])], (v) => { state.period = v; ui.indexPeriod = v; renderList(); }),
    select('大区', state.region, [['', '全部大区'], ...orderedRegions.map((r) => [r, r])], (v) => { state.region = v; ui.indexRegion = v; renderList(); }),
    select('类型', state.type, [['', '全部类型'], ...types.map((t) => [t, t])], (v) => { state.type = v; ui.indexType = v; renderList(); }),
    h('label', { class: 'control-wrap control-grow' }, h('span', { class: 'control-label' }, '关键词'), search),
  );

  wrap.append(h('section', { class: 'panel index-panel' },
    h('div', { class: 'panel-body' }, controls, countEl, listEl),
  ));
  renderList();
  return wrap;
}

/** 沿一块土地 / 文明：按大区看跨年代席位 */
export function renderLand({ regionName }) {
  const wrap = h('main', { class: 'view land-view', id: 'main' });
  wrap.append(pageHead({
    eyebrow: '辅助入口 · 沿一块土地 / 文明',
    title: regionName ? regionName : '沿一块土地 / 文明',
    lede: '同一块土地在不同年代、不同政体下可能有多把椅子。这里按大区把它们排开——不是阶段树，也不表示谁更先进。',
    actions: [linkBtn('← 回到年代门', '#/', { variant: 'btn-ghost' }), regionName ? linkBtn('全部大区', '#/land', { variant: 'btn-ghost' }) : null].filter(Boolean),
  }));
  if (!model.ok) {
    wrap.append(notice('canonical 数据层尚未就绪', model.reason || '未能读取 canonical 导出。'));
    return wrap;
  }

  if (!regionName) {
    const groups = new Map();
    for (const s of model.seats) {
      const k = regionOf(s);
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(s);
    }
    const names = [...model.auditRegions.map((r) => r.name).filter((n) => groups.has(n)), ...[...groups.keys()].filter((n) => !model.auditRegions.some((r) => r.name === n))];
    wrap.append(h('div', { class: 'land-grid' }, names.map((name) => {
      const list = groups.get(name);
      const zones = [...new Set(list.map((s) => s.zoneName).filter(Boolean))];
      return h('a', { class: 'land-card', href: `#/land/${encodeURIComponent(name)}` },
        h('span', { class: 'land-count' }, `${list.length} 席`),
        h('strong', { class: 'land-name' }, name),
        h('span', { class: 'land-zones' }, zones.join(' · ')),
        h('span', { class: 'land-years' }, [...new Set(list.map((s) => s.entryYear).filter((y) => Number.isFinite(y)))].sort((a, b) => a - b).map((y) => shortYear(y)).join(' / ')),
      );
    })));
    return wrap;
  }

  const seats = model.seats.filter((s) => regionOf(s) === regionName);
  if (!seats.length) {
    wrap.append(notice('这个筛选下没有席位', '可能是大区名称与 canonical 的审核大区不一致。', h('p', null, linkBtn('看全部大区', '#/land', { variant: 'btn-ghost' }))));
    return wrap;
  }
  const byBand = new Map();
  for (const s of seats) {
    const key = s.bandId || 'unknown';
    if (!byBand.has(key)) byBand.set(key, []);
    byBand.get(key).push(s);
  }
  const bandOrder = [...model.bands.map((b) => b.id).filter((id) => byBand.has(id)), ...[...byBand.keys()].filter((k) => !model.bands.some((b) => b.id === k))];
  for (const bandId of bandOrder) {
    const band = model.bands.find((b) => b.id === bandId);
    const list = byBand.get(bandId).slice().sort((a, b) => (a.entryYear ?? 0) - (b.entryYear ?? 0));
    const bandPanel = section(band ? band.label : '年代档待接入', { aside: band && band.beatYears ? `一拍约 ${band.beatYears} 年` : null, className: 'land-band' },
      h('div', { class: 'land-list' }, list.map((s) => h('a', { class: 'land-row', href: `#/card/${encodeURIComponent(s.id)}` },
        h('span', { class: 'land-row-year' }, s.entryYearLabel || (Number.isFinite(s.entryYear) ? formatYear(s.entryYear) : '年待 W1')),
        h('span', { class: 'land-row-main' },
          h('strong', null, s.name),
          h('span', { class: 'land-row-meta' }, [s.zoneName, s.subregionName, s.typeText].filter(Boolean).join(' · ')),
          s.summary ? h('span', { class: 'land-row-summary' }, clampText(s.summary, 90)) : null,
        ),
        h('span', { class: 'land-row-ev' }, evidenceBadge(s)),
      ))),
    );
    wrap.append(bandPanel);
  }
  wrap.append(fine('同一大区内的席位按年代档与入局年排列，只表示时间先后，不表示阶段高低。'));
  return wrap;
}
