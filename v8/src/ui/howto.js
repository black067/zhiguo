// v8/src/ui/howto.js — W9「怎么玩（执国）」面板 + 首访提示（中性、简短、不阻断、不承诺胜负/分数/线性目标）。
// 首访提示：localStorage 记已读（HOWTO_SEEN_KEY），可“打开怎么玩”或“知道了”关闭；已读后不再提示，但顶栏「怎么玩（执国）」随时可再次打开/收起。
// 面板只作说明与入口索引，不提供任何假动作按钮（政策采纳/推进/继任等均在真实面板中，走真实内核 API）。

import { h } from './dom.js';
import { ext20State, ext20PresentCount } from './ext20-adapter.js';
import { model } from './data-adapter.js';

/** 首访提示已读标记（localStorage；仅本机）。 */
export const HOWTO_SEEN_KEY = 'zhiguo.v8.w9.howto.seen.v1';

export function howtoSeen() {
  try { return localStorage.getItem(HOWTO_SEEN_KEY) === '1'; } catch { return false; }
}
export function markHowtoSeen() {
  try { localStorage.setItem(HOWTO_SEEN_KEY, '1'); } catch { /* 本机存储不可用：不阻断 */ }
  return true;
}
export function resetHowtoSeen() {
  try { localStorage.removeItem(HOWTO_SEEN_KEY); } catch { /* ignore */ }
  return true;
}

/** 首访提示（未读过才显示；不阻断任何操作；进入后也可关闭）。 */
export function renderHowtoNotice({ ui, rerender }) {
  if (howtoSeen()) return null;
  const open = () => { markHowtoSeen(); if (ui) ui.howtoOpen = true; if (typeof rerender === 'function') rerender(); };
  const dismiss = () => { markHowtoSeen(); if (ui) ui.howtoOpen = false; if (typeof rerender === 'function') rerender(); };
  return h('div', { class: 'firstvisit-notice', id: 'firstvisit-notice', role: 'note', 'aria-label': '首访提示' },
    h('p', { class: 'firstvisit-text' }, '第一次来执国？可以先看一份中性的「怎么玩（执国）」说明——不阻断操作，随时可关、可再看；不设统一胜负或单一评分，也不把历史写成一条线性阶梯。'),
    h('div', { class: 'firstvisit-actions' },
      h('button', { type: 'button', class: 'btn btn-primary btn-sm firstvisit-open-btn', onClick: open }, '打开怎么玩（执国）'),
      h('button', { type: 'button', class: 'btn btn-ghost btn-sm firstvisit-dismiss-btn', onClick: dismiss }, '知道了，不再提示'),
    ),
  );
}

const STEPS = [
  ['选席与入局', '主盘先选 10 个入局年段（E0–E9）之一，看那一年各地的椅子，再读处境卡、选一席；120 席都可以直接进入，先后不分，也没有门槛。每席从自己的入局年走到主盘终年 1900。多入局年席（30 席）可在处境卡选择可玩入口年：base 席位包年 + 已落盘变体年（如唐—宋 618/960、罗马 前509/前27、奥斯曼 1299/1453/1789），各年独立开局、各有真实内容；未落盘/未通过校验的变体年不列按钮、只给事实句。20 世纪（1914–2000）在入口页「20 世纪扩展」独立分区进入（EXT20 年代档；主盘 1900 终年不动；不是下一关或等级；不称完整 20 世纪）。'],
  ['看局面', '进入后先看「局面」：你的执政席（谁在台上/盟约/对手/旧债/瓶颈）、领域量与账目（在办、历史账）、当下思潮、目标承诺、可议政策与在行条款；史评六维事实在「史评·继任」面板。开局不考试；未写、未载入或未接的地方只显示缺口与事实句，不编造。'],
  ['政策：可行项 → 采纳 → 推进看后果', '「可议政策」只列当前可行性评估通过的模板：读它的条件、执行者、承担者与执行/代价说明，再决定是否采纳。采纳调用真实内核接口并写入 state；采纳不等于成功——用「推进一年/推进一拍」看执行、走样与后果（真实 tickLog、H 后果、领域量前后变化）。没有标准答案按钮。'],
  ['事件窗口与重要节点', '「史评·继任」面板里的「事件窗口 · 重要节点」：待决事件可“处置此议”（选一个可用选项）或“忽略（默认演化）”；不可忽略、不可选的选项只给引擎原因。重要节点按步推进（第 n 步 / 共 N 步）：有前兆、期限、当前步骤与选项条件/执行者；到期按默认演化。结果、代价与谁承受都来自引擎，写入 state 与会话存档。'],
  ['目标、史评、退席与继任', '目标可“解释”（公开重释）/“偏离”（公开记录破约）/“改派”（公开改表述），都写 state 并进入后续检验与史评。史评读六维事实（production/policies/ideas/goals/consequences/accountability），只列事实、不合成单一评分、不排座次。“退席 / 声明结局”走真实 retireSeat / declareEnding（需确认）；结束后可在继任候选中选可选项真实换席（succeedTo）；20c 另有独立的 20c 继任边（仅 20c→20c、条件性史例、非唯一正史）。'],
  ['存读档与 AI 世界', '当前会话自动存在本机浏览器（localStorage，键 zhiguo.v8.w0.session.v1）：刷新或重开页面后从本机会话恢复；没有云存档。“AI 世界试运行”另存一个只推进 AI 政体的小世界（键 zhiguo.v8.w6.aiworld.v1；默认 3 个有内容 AI 政体，可勾选含 20c 有内容席；可保存/读取/删除；仅本机、不是完整世界持久化），不会改写玩家 state。'],
];

/** 「怎么玩（执国）」面板（ui.howtoOpen 为真时渲染；关闭按钮只收起面板，不写 state）。 */
export function renderHowtoPanel({ ui, rerender }) {
  if (!(ui && ui.howtoOpen)) return null;
  const close = () => { if (ui) ui.howtoOpen = false; if (typeof rerender === 'function') rerender(); };
  const present = ext20PresentCount();
  const expected = ext20State.seedExpected || 20;
  const sec = h('section', { class: 'panel howto-panel', id: 'howto-panel', 'aria-label': '怎么玩（执国）' });
  sec.append(h('div', { class: 'panel-head' },
    h('div', null,
      h('h2', { class: 'panel-title' }, '怎么玩（执国）'),
      h('p', { class: 'panel-sub' }, '一份中性、简短的说明：执国是一把椅子、一段世界时间轴——你在约束里做取舍，看后果怎样回账。这里没有统一胜负、单一评分或线性阶梯式的目标；不教程化说教，也不承诺结局。'),
    ),
    h('div', { class: 'panel-aside' }, h('button', { type: 'button', class: 'btn btn-ghost btn-sm howto-close-btn', onClick: close }, '收起怎么玩')),
  ));
  const body = h('div', { class: 'panel-body' });
  sec.append(body);
  body.append(h('ol', { class: 'howto-steps' }, STEPS.map(([title, text], i) => h('li', { class: 'howto-step', 'data-step': String(i + 1) },
    h('h3', { class: 'howto-step-title' }, `${i + 1}. ${title}`),
    h('p', { class: 'howto-step-text' }, text),
  ))));
  body.append(h('div', { class: 'howto-facts' },
    h('p', { class: 'howto-fact howto-fact-ext20' }, `20 世纪扩展（EXT20 · 1914–2000）：独立清单，主盘 1900 终年不动；20c 终年 2000；EXT20 是扩展年代档，不是 B6、不是等级、不是下一关；仅显示已落盘且通过构建校验、有真实内容的 20c 席（当前 ${present}/${expected} 已落盘并纳入构建；独立计数、不混入主盘 canonical ${model.ok ? model.seats.length : 120} 席）；未落盘不列假卡、不提供假入口；不称完整 20 世纪。`),
    h('p', { class: 'howto-fact howto-fact-multi' }, '多年入口：canonical 30 个多入局年席（36 个变体年）显示“本席可玩入口年”：base 席位包年 + 已落盘且通过校验的变体年；每个可玩年可选（处境卡切换入局年 → 该年真实开局，有各自的席位包内容与处境，进入后壳/顶栏显示入局年与变体标识）。变体为独立清单，不混入 canonical 120 base / 20c 20 席计数；未落盘/未通过校验的变体年不列按钮，只给事实句（不造假内容）。'),
    h('p', { class: 'howto-fact howto-fact-limit' }, '界面不标注“标准答案”或成功把握，不设统一胜负、单一评分或线性现代化目标；史评只列六维事实，不合成结论。所有操作（采纳政策、推进、处置事件/节点、目标动作、退席/声明结局/继任）调用真实内核 API 并写入真实 state；不可用/未就绪处只显示真实原因与事实句，不提供假按钮、不造假内容。'),
    h('p', { class: 'howto-fact howto-fact-scope' }, `这不是完整游戏界面或交付：来源未逐条外部核验、共享库全量、完整玩法/教程关卡、性能与全量 QA 等仍待后续；20 世纪扩展仍按“20 席种子清单”呈现（${present}/${expected}），不称完整 20 世纪；多年入口变体（36 个，30 席）为已落盘变体的真实内容，未落盘/未通过校验的年不列按钮、不造假。`),
  ));
  return sec;
}
