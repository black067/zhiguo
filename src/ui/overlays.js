// 弹层：奏报、确认框、通用组织选择器。弹层状态挂在 app.modal 上，随 app.render() 重绘。

import { h } from './dom.js';
import { emptyText, blockersBlock, hint } from './parts.js';
import { num, signedNum } from './format.js';
import {
  DIMENSIONS, PROJECT_TYPES, SELECTION_METHODS, STRUCTURES, describeUnlock,
} from '../content/organizations.js';
import { getCapacityUsed, getMaxCapacity } from '../systems/effects.js';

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
  if (modal.kind === 'org') return renderOrgModal(app, modal);
  return document.createDocumentFragment();
}

// ---------------------------------------------------------------------------
// 奏报

function lineList(lines) {
  const list = (Array.isArray(lines) ? lines : []).filter(Boolean);
  return h('ul', { class: 'report-lines' }, list.map((line) => h('li', { text: line.text ?? '' })));
}

function renderReportModal(app) {
  const report = app.game?.lastReport || null;
  const body = [];
  if (!report) {
    body.push(emptyText('暂无奏报。'));
  } else {
    if (report.headline) body.push(h('p', { class: 'report-headline', text: String(report.headline) }));
    const sections = Array.isArray(report.sections) ? report.sections : [];
    let count = 0;
    for (const section of sections) {
      const lines = Array.isArray(section?.lines) ? section.lines : [];
      if (!lines.length) continue;
      count += lines.length;
      body.push(h('section', { class: 'report-section' },
        h('h3', { class: 'report-section-title', text: section.title || section.key || '—' }),
        lineList(lines)));
    }
    if (count === 0) body.push(emptyText('本季奏报没有条目。'));
  }
  const label = report?.date?.label || '—';
  return dialog(app, {
    title: `奏报 · ${label}`,
    kicker: '最近一次奏报',
    className: 'dialog-report',
    children: body,
    footer: [h('button', {
      class: 'btn', type: 'button', fkey: 'report-close',
      on: { click: () => app.closeModal() },
    }, '关闭')],
  });
}

// ---------------------------------------------------------------------------
// 确认框

function renderConfirmModal(app, modal) {
  return dialog(app, {
    title: modal.title || '请确认',
    kicker: modal.kicker || '确认',
    className: 'dialog-confirm',
    children: [h('p', { class: 'confirm-text', text: modal.body || '' })],
    footer: [
      h('button', {
        class: 'btn btn-quiet', type: 'button', fkey: 'confirm-cancel',
        on: { click: () => app.closeModal() },
      }, modal.cancelLabel || '取消'),
      h('button', {
        class: 'btn btn-primary', type: 'button', fkey: 'confirm-ok',
        on: { click: () => app.confirmModal() },
      }, modal.confirmLabel || '确认'),
    ],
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
    if (used + 1 > max) out.reasons.push(`治理容量已满（已用 ${used} / 上限 ${max}）。先完成、撤并或暂撤一项官署。`);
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
