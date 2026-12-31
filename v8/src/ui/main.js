// v8/src/ui/main.js — 启动、路由分发、顶栏/页脚。纯原生 ESM + DOM；esbuild 打包到 dist/index.html（单文件离线）。

import { h, replace } from './dom.js';
import { model } from './data-adapter.js';
import { engineStatus } from './engine-adapter.js';
import { parseHash } from './router.js';
import { getSessionFor, clearSession } from './session.js';
import { isVariantYear, yearShortLabel } from './variant-store.js';
import { ensureSessionFor } from './enter-game.js';
import { renderEntry, renderIndex, renderLand } from './views/entry.js';
import { renderCard } from './views/situation.js';
import { renderShell } from './views/shell.js';
import { w0Tag, notice, fine, linkBtn } from './components.js';
import { markHowtoSeen } from './howto.js';
import { scanElementText } from './forbidden.js';
import { areaState } from './area-adapter.js';
import { seatPackState } from './seat-adapter.js';
import { ext20State, ext20PresentCount, ext20SeatMeta, isExt20SeatId, EXT20_SHORT } from './ext20-adapter.js';

/** 仅本次页面存活的筛选状态（路由切换时按需重置） */
const ui = {
  entryPeriod: null,
  region: '',
  expandAll: false,
  indexPeriod: '',
  indexRegion: '',
  indexType: '',
  indexQ: '',
  howtoOpen: false,
};

let viewRoot = null;
let topRight = null;
let renderSeq = 0;
let renderedHash = null;

function paintTopbar(route) {
  if (!topRight) return;
  const inShell = route.name === 'shell';
  const items = [];
  if (!inShell) {
    items.push(h('a', { class: 'top-link', href: '#/index' }, model.ok ? `全部 ${model.seats.length} 席 · 索引` : '全部席位 · 索引'));
    items.push(h('a', { class: 'top-link', href: '#/land' }, '沿一块土地'));
  }
  // W7：20c 席在顶栏显示“20 世纪扩展 · EXT20 · 1914–2000”（独立清单；不是 B6/等级）
  if (inShell && isExt20SeatId(route.seatId)) items.push(h('span', { class: 'top-ext20-tag', title: '20 世纪扩展（EXT20 · 1914–2000）：主盘 1900 终年不动；1914/1945 为包内节点；不是 B6 或等级刻度' }, EXT20_SHORT));
  // W10：多年入口变体——入局年为已落盘变体年（canonical 非 base 年）时顶栏显示“多年入口 · 入局年 X”
  if (inShell && !isExt20SeatId(route.seatId)) {
    let vs = null;
    try { vs = getSessionFor(route.seatId); } catch { vs = null; }
    if (vs && vs.entryYear !== undefined && vs.entryYear !== null && isVariantYear(route.seatId, vs.entryYear)) {
      items.push(h('span', { class: 'top-variant-tag', title: '多年入口变体：本席从 canonical 非 base 入局年开局（各自独立处境；不是下一关/不是解锁）' }, `多年入口 · 入局年 ${yearShortLabel(vs.entryYear)}`));
    }
  }
  // W9：「怎么玩（执国）」随时可开/可收（首访提示已读后仍可在此再次打开；不阻断，不改 state）
  items.push(h('button', {
    type: 'button', class: 'btn btn-quiet btn-sm howto-open-btn', 'aria-expanded': ui.howtoOpen ? 'true' : 'false',
    title: '中性说明：选席/局面/政策/事件节点/目标史评/存读档；不设统一胜负或单一评分',
    onClick: () => { ui.howtoOpen = !ui.howtoOpen; if (ui.howtoOpen) markHowtoSeen(); render({ scroll: 'keep' }); },
  }, ui.howtoOpen ? '收起怎么玩' : '怎么玩（执国）'));
  items.push(w0Tag());
  replace(topRight, items);
}

function notFoundView(route) {
  return h('main', { class: 'view', id: 'main' },
    notice('没有这个页面', `未识别的路径：${location.hash || '（空）'}`,
      h('p', null, linkBtn('回到入口', '#/', { variant: 'btn-ghost' })),
    ),
  );
}

function loadingView(text) {
  return h('main', { class: 'view', id: 'main' },
    h('div', { class: 'loading-box' },
      h('span', { class: 'loading-dot', 'aria-hidden': 'true' }),
      h('p', null, text || '正在准备此席…'),
      fine('尝试接入内核 createGame；若内核未就绪，将显示 canonical 的席位信息与 W0 壳。'),
    ),
  );
}

function errorView(err) {
  return h('main', { class: 'view', id: 'main' },
    notice('界面渲染出错', err && err.message ? err.message : String(err),
      h('p', null, linkBtn('回到入口', '#/', { variant: 'btn-ghost' })),
      h('p', { class: 'fine' }, '这是 W0–W6 工程界面；请把此信息反馈给界面工程师。'),
    ),
  );
}

function titleFor(route, seat) {
  if (route.name === 'shell' && seat) return `${seat.name} · ${route.view === 'overview' ? '局面' : route.view === 'archive' ? '资料' : route.view === 'response' ? '回应' : route.view === 'rings' ? '六环全谱' : route.view === 'world' ? '看世界' : route.view === 'goals' ? '执政盟约·议程' : route.view === 'legacy' ? '史评·继任' : route.view === 'aiworld' ? 'AI 世界试运行' : '壳'} — 执国`;
  if (route.name === 'card' && seat) return `${seat.name} · 处境卡 — 执国`;
  if (route.name === 'index') return '全部席位 · 索引 — 执国';
  if (route.name === 'land') return '沿一块土地 — 执国';
  return '执国 · 全景世界史（W0 工程地基）';
}

function mount(el, scroll) {
  replace(viewRoot, el);
  if (scroll) window.scrollTo(0, 0);
}

/**
 * @param {{scroll?: 'top'|'keep'}} [opts]
 */
async function render(opts = {}) {
  const seq = ++renderSeq;
  const route = parseHash();
  const hashChanged = renderedHash !== location.hash;
  renderedHash = location.hash;
  const scroll = opts.scroll ? opts.scroll === 'top' : hashChanged;
  paintTopbar(route);

  try {
    if (route.name === 'shell') {
      let session = model.ok ? getSessionFor(route.seatId) : null;
      // W7：席位查找先 canonical 120，再 20c 扩展（独立清单；非 canonical 席用真实 extension bundle 的 seat/dossier 构造视图用伪 seat）
      const seat = model.ok ? (model.seatById.get(String(route.seatId)) || (isExt20SeatId(route.seatId) ? ext20SeatMeta(route.seatId) : null)) : null;
      if (model.ok && !session) {
        if (seat) {
          mount(loadingView(isExt20SeatId(route.seatId) ? '正在准备 20c 扩展席（createGameAsync · centuryExtension:true）…' : '正在准备此席…'), scroll);
          const res = await ensureSessionFor(seat);
          if (seq !== renderSeq || renderedHash !== location.hash) return; // 已被新导航取代
          session = res.session;
        }
      }
      const el = renderShell({ seatId: route.seatId, view: route.view, sub: route.sub ?? null, session, ui, rerender: () => render({ scroll: 'keep' }) });
      mount(el, scroll);
      document.title = titleFor(route, seat);
    } else if (route.name === 'entry') {
      mount(renderEntry({ periodId: route.periodId, ui, rerender: () => render({ scroll: 'keep' }) }), scroll);
      document.title = titleFor(route);
    } else if (route.name === 'index') {
      mount(renderIndex({ ui }), scroll);
      document.title = titleFor(route);
    } else if (route.name === 'land') {
      mount(renderLand({ regionName: route.regionName }), scroll);
      document.title = titleFor(route);
    } else if (route.name === 'card') {
      const seat = model.ok ? model.seatById.get(String(route.seatId)) : null;
      mount(renderCard({ seatId: route.seatId }), scroll);
      document.title = titleFor(route, seat);
    } else {
      mount(notFoundView(route), scroll);
      document.title = titleFor(route);
    }
  } catch (err) {
    // 不把异常吞掉：渲染兜底页并输出到 console.warn（不标 error，避免掩盖真实 console 状态时误报）
    console.warn('[zhiguo v8 ui] render failed', err);
    mount(errorView(err), true);
  }

  // 开发自查：正文若出现界面禁词，给出提示（不阻断）
  if (window.__ZHIGUO_DEBUG__ === true) {
    const hits = scanElementText(viewRoot);
    if (hits.length) console.warn('[zhiguo v8 ui] 显示文案命中禁词：', hits.join('、'));
  }
}

// 顶栏“退出此席”也出现在 shell 内；这里额外支持点击品牌回到入口时清掉本席会话的明确按钮。
function boot() {
  const app = document.getElementById('app') || document.body.appendChild(h('div', { id: 'app' }));
  app.replaceChildren();
  topRight = h('div', { class: 'topbar-right', id: 'topbar-right' });
  viewRoot = h('div', { id: 'view-root', class: 'view-root' });
  app.append(
    h('header', { class: 'topbar' },
      h('a', { class: 'brand', href: '#/', 'aria-label': '执国 · 回到入口' },
        h('span', { class: 'brand-name' }, '执国'),
        h('span', { class: 'brand-sub' }, '全景世界史 · v8.1'),
      ),
      topRight,
    ),
    viewRoot,
    h('footer', { class: 'appfoot' },
      h('p', null, 'W0–W8 工程批次 · 真实入口、界面壳、canonical 主盘名录（120 席）与 20 世纪扩展（EXT20 · 1914–2000）独立入口、W1 区域包、W2–W8 主盘席位包与规则状态、W3 可议政策采纳闭环、W4 目标解释/偏离/史评/退席/继任、W5 AI 世界试运行/撤销政策/目标改派、W6 事件/节点真实处置与推进/失败崩解条件只读/AI 世界本机存档、W7 20c 种子席真实创建与同壳复用、W8 20c 20/20 席与 10 节点/20c 扩展 AI 席与 20c 继任边；其余席位档案、完整六环内容与玩法操作、安排单、回应、世界志、完整事件系统、完整 AI 世界（非全 120 席/校准）与来源外部核验、多年入口变体待 W9+。这不是完整游戏界面，也不是产品交付。'),
      h('p', { class: 'appfoot-meta' },
        model.ok ? `canonical：${model.seats.length} 席（主盘 120 名录；已纳入主盘席位包 ${seatPackState.ids.length} 席） · ${model.zones.length} 操作区 · ${model.subregions.length} 次区域 · ${model.bands.length} 年代档 · ${model.periods.length} 入局年段 · ${model.networks.length} 网络` : `canonical：${model.reason}`,
        ` ｜ W1 区域包：已落盘 ${areaState.present.length}/${areaState.expected} 区`,
        ` ｜ 主盘席位包（W2–W8 批次）：已纳入 ${seatPackState.ids.length} 席（canonical 120 口径，不含 20c）`,
        ` ｜ 20c 扩展（独立清单）：种子席 ${ext20PresentCount()}/${ext20State.seedExpected}（规划 ${ext20State.planned} 席） · 继任边 ${ext20State.successorEdges.length} 条`,
        ' ｜ 内核：',
        engineStatus().available ? 'createGame 已接入（按席位创局）' : '未就绪',
        ' ｜ ',
        '未落盘/未初始化处均标 W2–W8 缺口或 20c 未落盘事实句，不造假内容。',
      ),
    ),
  );
  window.addEventListener('hashchange', () => { render({ scroll: 'top' }); });
  render({ scroll: 'top' });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
