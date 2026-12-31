// 弹层：奏报（邸报）、确认框、求遗与通用组织选择器。弹层状态挂在 app.modal 上，随 app.render() 重绘。

import { h } from './dom.js';
import { emptyText, blockersBlock, hint } from './parts.js';
import { num, signedNum } from './format.js';
import {
  DIMENSIONS, PROJECT_TYPES, SELECTION_METHODS, STRUCTURES, describeUnlock,
} from '../content/organizations.js';
import { getCapacityUsed, getMaxCapacity, getPlayerPolity } from '../systems/effects.js';
import { computeEconomy } from '../systems/economy.js';
import { MISSION_DEFS, missionBlockers } from '../systems/diplomacy.js';
import { DISCOVERY_KINDS, getUnknownBranches } from '../systems/discovery.js';
import { clauseList, reportView } from './courtDocs.js';
import { DEFAULT_HUB_PANEL, renderHubBody } from './decisions.js';

const EXPLORE_DOMAINS = ['policy', 'culture', 'tech'];

function dialog(app, { title, kicker, className, children, footer }) {
  return h('div', {
    class: `dialog ${className || ''}`.trim(),
    role: 'dialog',
    'aria-modal': 'true',
    'aria-labelledby': 'dialog-title',
    tabindex: '-1',
    'data-autofocus': '',
    fkey: 'dialog',
  },
  h('header', { class: 'dialog-head' },
    h('div', { class: 'dialog-titles' },
      kicker ? h('p', { class: 'dialog-kicker', text: kicker }) : null,
      h('h2', { class: 'dialog-title', id: 'dialog-title', text: title || '—' })),
    h('button', {
      class: 'btn btn-quiet btn-small', type: 'button', fkey: 'dialog-close',
      on: { click: () => app.closeModal() },
    }, '关闭')),
  h('div', { class: 'dialog-body' }, children),
  footer ? h('footer', { class: 'dialog-foot', role: 'group' }, footer) : null);
}

export function renderOverlay(app) {
  const modal = app.modal;
  if (!modal) return document.createDocumentFragment();
  if (modal.kind === 'report') return renderReportModal(app, modal);
  if (modal.kind === 'confirm') return renderConfirmModal(app, modal);
  if (modal.kind === 'explore') return renderExploreModal(app, modal);
  if (modal.kind === 'hub') return renderHubModal(app, modal);
  if (modal.kind === 'org') return renderOrgModal(app, modal);
  return document.createDocumentFragment();
}

// ---------------------------------------------------------------------------
// 奏报：邸报
// 题头 + headline；先给“本季要略”——只收引擎标记 important 的要事（至多三条），
// 没有要事就写“本季无事。岁计如常。”；其余按节收进 <details>（一律默认收起），全部原文可查。

function renderReportModal(app, modal) {
  const report = app.game?.lastReport || null;
  const label = report?.date?.label || '—';
  const body = [];
  if (!report) {
    body.push(emptyText('暂无奏报。'));
  } else {
    const view = reportView(report, app.game);
    if (view.headline) body.push(h('p', { class: 'report-headline', text: view.headline }));
    if (view.brief.length) {
      body.push(h('section', { class: 'report-brief', 'aria-label': '本季要略' },
        h('h3', { class: 'report-brief-title', text: '本季要略' }),
        h('ul', { class: 'report-brief-list' }, view.brief.map((item) => h('li', { class: 'report-brief-item' },
          h('span', { class: 'report-brief-tag', text: item.title }),
          h('div', { class: 'report-brief-main' },
            h('p', { class: 'report-brief-text', text: item.text }),
            item.echo ? h('p', { class: 'report-echo', text: item.echo }) : null))))));
    } else {
      body.push(h('p', { class: 'report-quiet', text: '本季无事。岁计如常。' }));
    }
    if (view.details.length) {
      body.push(h('div', { class: 'report-details' }, view.details.map((section) => {
        // 财政长句按分号拆成“岁入/岁出/结余/仓廪”几行短句；只断行，不改一字。
        const lines = section.key === 'treasury'
          ? section.lines.flatMap((line) => {
            const clauses = clauseList(line.text);
            return (clauses.length ? clauses : [line.text]).map((text) => ({ text }));
          })
          : section.lines;
        return h('details', { class: 'report-detail' },
          h('summary', { class: 'report-detail-summary' },
            h('span', { class: 'report-detail-title', text: section.title }),
            h('span', { class: 'report-detail-count', text: `${lines.length} 条` })),
          h('ul', { class: 'report-lines' }, lines.map((line) => h('li', { text: line.text }))));
      })));
    } else if (!view.headline) {
      body.push(emptyText('本季奏报没有条目。'));
    }
  }
  return dialog(app, {
    title: `奏报 · ${label}`,
    kicker: '邸报',
    className: 'dialog-report v3-report',
    children: body,
    footer: [
      h('button', {
        class: 'btn', type: 'button', fkey: 'report-history',
        on: {
          click: () => {
            app.modal = null;
            app.returningFocus = null;
            app.go('history');
          },
        },
      }, '细阅国史'),
      h('button', {
        class: 'btn btn-primary', type: 'button', fkey: 'report-close',
        on: { click: () => app.closeModal() },
      }, '阅毕，临朝'),
    ],
  });
}

// ---------------------------------------------------------------------------
// 确认框

function renderConfirmModal(app, modal) {
  const children = [h('p', { class: 'confirm-text', text: modal.body || '' })];
  if (modal.note) children.push(h('p', { class: 'confirm-note', text: modal.note }));
  if (Array.isArray(modal.items) && modal.items.length) {
    children.push(h('ul', { class: 'confirm-list', 'aria-label': '未决文书' },
      modal.items.map((title) => h('li', { text: title }))));
  }
  return dialog(app, {
    title: modal.title || '请确认',
    kicker: modal.kicker || '确认',
    className: 'dialog-confirm',
    children,
    footer: [
      h('button', {
        class: 'btn btn-quiet', type: 'button', fkey: 'confirm-cancel',
        on: {
          click: () => {
            if (typeof app.dismissConfirm === 'function') app.dismissConfirm();
            else app.closeModal();
          },
        },
      }, modal.cancelLabel || '取消'),
      h('button', {
        class: 'btn btn-primary', type: 'button', fkey: 'confirm-ok',
        on: { click: () => app.confirmModal() },
      }, modal.confirmLabel || '确认'),
    ],
  });
}

// ---------------------------------------------------------------------------
// 求遗：不选人。简短确认——遣人负笈求遗（2 季 · 6 金）；在途/无未闻/府库不足如实禁用。

function exploreBlockers(game, domain) {
  const reasons = [];
  let unknown = [];
  try { unknown = getUnknownBranches(game, domain) || []; } catch { unknown = []; }
  if (!unknown.length) reasons.push('此卷已无未闻之流。');
  // 引擎同口径的阻断（府库不足、此卷已有访求在途、已终局等）。
  try {
    const engineReasons = missionBlockers(game, 'explore', { kind: domain });
    if (Array.isArray(engineReasons)) {
      for (const reason of engineReasons) {
        if (reason && !reasons.includes(String(reason))) reasons.push(String(reason));
      }
    }
  } catch {
    // 引擎签名未就绪时退回本地可读的事实。
    const inFlight = (Array.isArray(game?.missions) ? game.missions : [])
      .find((mission) => mission && mission.type === 'explore' && mission.targetType === domain);
    if (inFlight) reasons.push(`此卷求遗在途，余 ${num(inFlight.turnsLeft)} 季；回朝后方可再遣。`);
    const def = MISSION_DEFS.explore || { cost: 6 };
    const player = getPlayerPolity(game) || {};
    if (Number(player.treasury) < Number(def.cost)) reasons.push(`府库不足（需 ${num(def.cost)} 金，现有 ${num(player.treasury, 1)} 金）。`);
    if (game?.phase !== 'playing') reasons.push('本局已经结束。');
  }
  return reasons;
}

function renderExploreModal(app, modal) {
  const game = app.game;
  const domain = EXPLORE_DOMAINS.includes(modal.domain) ? modal.domain : 'policy';
  const def = MISSION_DEFS.explore || { turns: 2, cost: 6 };
  const domainLabel = DISCOVERY_KINDS[domain]?.name || { policy: '方略', culture: '文教', tech: '科技' }[domain];
  const reasons = exploreBlockers(game, domain);
  const body = [
    h('p', { class: 'explore-intro', text: `遣人负笈求遗，历 ${num(def.turns)} 季，费 ${num(def.cost)} 金。` }),
  ];
  if (reasons.length) body.push(blockersBlock(reasons, '此刻不能遣人：'));
  if (modal.error) body.push(h('p', { class: 'modal-error', role: 'alert', text: modal.error }));
  return dialog(app, {
    title: `求遗 · ${domainLabel}`,
    kicker: '访求未闻',
    className: 'dialog-explore v3-explore',
    children: body,
    footer: [
      h('button', {
        class: 'btn btn-quiet', type: 'button', fkey: 'explore-cancel',
        on: { click: () => app.closeModal() },
      }, '关闭'),
      h('button', {
        class: 'btn btn-primary', type: 'button', fkey: 'explore-confirm', disabled: reasons.length > 0,
        on: {
          click: () => {
            if (typeof app.submitExplore === 'function') app.submitExplore();
            else app.perform({ type: 'startExploration', kind: domain });
          },
        },
      }, '遣人求遗'),
    ],
  });
}

// ---------------------------------------------------------------------------
// 尚有他议：四组决策面板。外壳只给 dialog（kicker 议所 / 标题 尚有他议 / 页脚 回议所）；
// 四组导航与当前面板内容全部由 decisions.js 的 renderHubBody 渲染，这里不复制面板数据。

function renderHubModal(app, modal) {
  const panel = typeof modal.panel === 'string' && modal.panel ? modal.panel : DEFAULT_HUB_PANEL;
  let content = null;
  try {
    content = renderHubBody(app, panel);
  } catch (error) {
    content = h('p', { class: 'modal-error', role: 'alert', text: `此议暂无法显示：${error?.message || error}` });
  }
  const children = [content];
  // 面板内动作失败时 decisions.js 会把原因挂在 app.modal.error 上；由外壳统一显示（面板内不再重复渲染）。
  if (modal.error) children.push(h('p', { class: 'modal-error', role: 'alert', text: modal.error }));
  return dialog(app, {
    title: '尚有他议',
    kicker: '议所',
    className: 'dialog-hub',
    children,
    footer: [h('button', {
      class: 'btn btn-quiet', type: 'button', fkey: 'hub-close',
      on: { click: () => app.closeModal() },
    }, '回议所')],
  });
}

// ---------------------------------------------------------------------------
// 组织选择器

function attrLine(attrs) {
  return Object.entries(DIMENSIONS)
    .map(([key, dim]) => `${dim.name} ${signedNum(attrs?.[key] ?? 0, 0)}`)
    .join(' · ');
}

function orgOption(app, { id, def, bucket, radioName, checked }) {
  const game = app.game;
  const unlocked = (game.unlocks?.[bucket] || []).includes(id);
  const inputId = `${radioName}-${id}`;
  const input = h('input', {
    type: 'radio', id: inputId, name: radioName, value: id, checked: Boolean(checked), disabled: !unlocked,
    fkey: inputId,
    on: {
      change: (event) => {
        if (!event.target.checked) return;
        if (bucket === 'selections') app.modal.selection = id;
        else app.modal.structure = id;
        app.modal.error = null;
        app.render();
      },
    },
  });
  let stateText;
  if (!unlocked) stateText = `未解锁：${def.unlock ? describeUnlock(def.unlock) : '条件未满足'}`;
  else stateText = checked ? '已选' : '已解锁';
  return h('label', { class: `org-option ${checked ? 'is-chosen' : ''} ${unlocked ? '' : 'is-locked'}`.trim(), htmlFor: inputId },
    h('span', { class: 'org-option-head' },
      input,
      h('span', { class: 'org-option-name', text: def.name || id }),
      h('span', { class: 'org-option-sub', text: def.subtitle || '' }),
      h('span', { class: `org-option-state ${unlocked ? '' : 'is-locked'}`, text: stateText })),
    def.desc ? h('span', { class: 'org-option-desc', text: def.desc }) : null,
    h('span', { class: 'org-option-attrs', text: attrLine(def.attrs) }),
    def.prototype ? h('span', { class: 'org-option-proto', text: `原型：${def.prototype}` }) : null);
}

function previewRows(game, config, preview, selection, structure) {
  const f = preview.forecast || {};
  const spec = config.spec || {};
  const dl = h('dl', { class: 'facts preview-facts' });
  const row = (label, value, cls) => dl.append(h('div', { class: `fact-row ${cls || ''}`.trim() },
    h('dt', { text: label }), h('dd', null, value instanceof Node ? value : String(value))));
  row('预计季数', `${num(f.turnsEstimate)} 季`);
  // 财政后果与容量：点确认前看得到全部——现有府库 / 现存每季官署费 / 此项每季新增 / 余下容量。
  try {
    const player = getPlayerPolity(game) || {};
    row('现有府库', `${num(player.treasury, 1)} 金`);
  } catch { /* 读不到就省略 */ }
  try {
    const economy = computeEconomy(game);
    const standing = Number(economy?.expenses?.standingOrgs) || 0;
    const projects = Number(economy?.expenses?.projects) || 0;
    row('现存每季官署费（在行官署 + 在办项目）', `${num(standing + projects, 1)} 金`);
  } catch { /* 读不到就省略 */ }
  row('此项每季新增费用', `${num(f.costPerTurn, 1)} 金`);
  try {
    const used = getCapacityUsed(game);
    const max = getMaxCapacity(game);
    const remain = Math.max(0, max - used - (config.requireCapacity ? 1 : 0));
    row('余下治理容量', `${remain} 格`);
  } catch { /* 读不到就省略 */ }
  const costParts = [`每季 ${num(f.costPerTurn)} 金`, `基准 ${num(spec.baseCost)} 金`, `成本系数 ×${num(f.costMult, 2)}`];
  if (Number(f.costReduction) > 0) costParts.push(`成本减免 ${num(Number(f.costReduction) * 100)}%`);
  row('改动后的每季成本', costParts.join(' · '));
  row('每季进度', `${num(f.ratePerTurn, 1)}%`);
  row('质量目标', num(f.qualityTarget, 1));
  row('偏差目标', num(f.deviationTarget, 1));
  row('季末预估质量 / 偏差', `${num(f.qualityFinal, 1)} / ${num(f.deviationFinal, 1)}`);
  row('预估落实分 / 评级', `${num(f.estimate, 1)} / ${f.rating || '—'}`);
  row('判定', f.verdict || '—');
  const reasons = Array.isArray(f.reasons) ? f.reasons : [];
  row('原因列表', reasons.length
    ? h('ul', { class: 'reason-list' }, reasons.map((reason) => h('li', { text: reason })))
    : '无额外修正');
  if (config.requireCapacity) {
    const used = getCapacityUsed(game);
    const max = getMaxCapacity(game);
    row('治理容量', `已用 ${used} / 上限 ${max}（此项需 1 格）`);
  }
  if (typeof config.extraNotes === 'function') {
    let extras = [];
    try { extras = config.extraNotes(f, selection, structure) || []; } catch { extras = []; }
    for (const note of extras) row('补充', note);
  }
  return dl;
}

/** 组织选择器当前状态的纯计算：预演 + 阻断原因。 */
export function orgPickerState(app, modal) {
  const out = { preview: null, reasons: [], error: null };
  const game = app.game;
  const config = modal?.config || {};
  if (!game) return out;
  if (game.phase !== 'playing') out.reasons.push('本局已经结束。');
  const { selection, structure } = modal;
  if (!selection || !structure) {
    out.reasons.push('选拔机制与组织架构必须各选一项。');
    return out;
  }
  if (!SELECTION_METHODS[selection] || !STRUCTURES[structure]) {
    out.reasons.push('未知的选拔机制或组织架构。');
    return out;
  }
  const unlockedSelections = game.unlocks?.selections || [];
  const unlockedStructures = game.unlocks?.structures || [];
  if (!unlockedSelections.includes(selection)) out.reasons.push(`选拔机制“${SELECTION_METHODS[selection].name}”尚未解锁。`);
  if (!unlockedStructures.includes(structure)) out.reasons.push(`组织架构“${STRUCTURES[structure].name}”尚未解锁。`);
  try {
    out.preview = config.preview(selection, structure);
  } catch (error) {
    out.reasons.push(`无法预演：${error?.message || error}`);
    return out;
  }
  const forecast = out.preview?.forecast;
  if (!forecast) {
    out.reasons.push('没有可用的预演结果。');
    return out;
  }
  if (config.requireCapacity) {
    const used = getCapacityUsed(game);
    const max = getMaxCapacity(game);
    if (used + 1 > max) out.reasons.push(`治理容量已满（已用 ${used} / 上限 ${max}）。`);
  }
  if (typeof config.validate === 'function') {
    try {
      const reason = config.validate(selection, structure, forecast);
      if (reason) out.reasons.push(reason);
    } catch (error) {
      out.reasons.push(`校验失败：${error?.message || error}`);
    }
  }
  return out;
}

function renderOrgModal(app, modal) {
  const game = app.game;
  const config = modal.config || {};
  const typeDef = PROJECT_TYPES[config.spec?.type] || null;
  const state = orgPickerState(app, modal);
  const body = [];

  body.push(h('div', { class: 'org-intro' },
    h('p', { class: 'org-type' },
      h('span', { class: 'org-type-label', text: '任务类型：' }),
      h('strong', { text: typeDef?.name || config.spec?.type || '—' })),
    typeDef?.blurb ? h('p', { class: 'org-type-blurb', text: typeDef.blurb }) : null,
    ...(Array.isArray(config.notes) ? config.notes.map((note) => hint(note)) : [])));

  const groups = [
    { bucket: 'selections', key: 'selection', legend: '选拔机制', defs: SELECTION_METHODS },
    { bucket: 'structures', key: 'structure', legend: '组织架构', defs: STRUCTURES },
  ];
  for (const group of groups) {
    const entries = Object.entries(group.defs || {});
    body.push(h('fieldset', { class: 'org-group' },
      h('legend', { text: group.legend }),
      entries.length
        ? h('div', { class: 'org-options' }, entries.map(([id, def]) => orgOption(app, {
          id, def, bucket: group.bucket, radioName: `org-${group.key}`, checked: modal[group.key] === id,
        })))
        : emptyText('没有可选项。')));
  }

  const previewBox = h('section', { class: 'org-preview', 'aria-label': '预演结果', 'aria-live': 'polite' },
    h('h3', { class: 'subhead', text: '预演' }));
  if (state.preview) previewBox.append(previewRows(game, config, state.preview, modal.selection, modal.structure));
  else previewBox.append(emptyText('没有可用的预演结果。'));
  body.push(previewBox);

  const reasonBox = blockersBlock(state.reasons, '暂不能确认：');
  if (reasonBox) body.push(reasonBox);
  if (modal.error) {
    body.push(h('p', { class: 'modal-error', role: 'alert', text: modal.error }));
  }
  const f = state.preview?.forecast;
  const footSummary = f
    ? `${SELECTION_METHODS[modal.selection]?.name || modal.selection} / ${STRUCTURES[modal.structure]?.name || modal.structure} · 预计 ${num(f.turnsEstimate)} 季 · 每季 ${num(f.costPerTurn)} 金 · 预估落实分 ${num(f.estimate, 1)}（${f.rating || '—'}）`
    : (state.reasons[0] || '选择选拔机制与组织架构后预演。');

  return dialog(app, {
    title: config.title || '选择官署组织',
    kicker: '组织选择',
    className: 'dialog-org',
    children: body,
    footer: [
      h('div', { class: 'org-foot-summary', text: footSummary }),
      h('button', {
        class: 'btn btn-quiet', type: 'button', fkey: 'org-cancel',
        on: { click: () => app.closeModal() },
      }, '取消'),
      h('button', {
        class: 'btn btn-primary', type: 'button', fkey: 'org-confirm', disabled: state.reasons.length > 0,
        on: { click: () => app.confirmOrg() },
      }, config.confirmLabel || '确认'),
    ],
  });
}
