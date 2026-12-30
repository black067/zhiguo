// 国体：国名、税率、国体现状与改制、派系支持、治下区域、征募/遣散、财政与粮秣预估。

import { h } from '../dom.js';
import {
  badge, blockersBlock, checklist, emptyText, facts, hint, meter, panel, phaseReasons, viewHead,
} from '../parts.js';
import { openReformPicker } from '../pickers.js';
import {
  FACTION_KEYS, FACTION_NAMES, formName, num, signedNum, textList, turnLabel,
} from '../format.js';
import { POLITY_FORMS, FORM_ORDER } from '../../content/polities.js';
import { TAX_MULT, TAX_NAMES, computeEconomy } from '../../systems/economy.js';
import { getPlayerPolity } from '../../systems/effects.js';
import { formBlockers, formChecklist } from '../../systems/selectors.js';
import { RECRUIT_RULES } from '../../systems/specs.js';

function orderedForms() {
  const ids = [];
  for (const id of FORM_ORDER || []) if (POLITY_FORMS[id] && !ids.includes(id)) ids.push(id);
  for (const id of Object.keys(POLITY_FORMS || {})) if (!ids.includes(id)) ids.push(id);
  return ids.map((id) => POLITY_FORMS[id]);
}

function landTaxAt(game, rate) {
  try {
    const draft = structuredClone(game);
    draft.polities[draft.playerId].taxRate = rate;
    return computeEconomy(draft).income.landTax;
  } catch {
    return null;
  }
}

function namePanel(app, player) {
  const game = app.game;
  const form = POLITY_FORMS[player.form] || {};
  const box = panel('国体与国名');
  box.append(facts([
    ['国名', player.name || '—'],
    ['国体', `${form.name || formName(player.form)}${form.subtitle ? `（${form.subtitle}）` : ''}`],
    ['治理容量加成', `+${num(form.capacityBonus ?? 0)}`],
    ['特殊', form.special || null],
    ['历史原型', textList(form.history).join('；') || null],
  ]));
  if (form.desc) box.append(h('p', { class: 'detail-summary', text: form.desc }));

  const inputId = 'polity-name-input';
  const input = h('input', {
    type: 'text', id: inputId, value: player.name || '', maxlength: '16', autocomplete: 'off',
    fkey: 'polity-name-input', 'aria-label': '国名新名',
  });
  box.append(h('form', {
    class: 'form-row rename-form',
    on: {
      submit: (event) => {
        event.preventDefault();
        app.perform({ type: 'renamePolity', name: input.value });
      },
    },
  },
  h('label', { class: 'field-label', htmlFor: inputId, text: '改名（不超过 16 字）' }),
  input,
  h('button', { class: 'btn btn-small', type: 'submit', fkey: 'polity-rename' }, '确认改名')));
  return box;
}

function taxPanel(app, player) {
  const game = app.game;
  const phase = phaseReasons(game);
  const current = [0, 1, 2].includes(Number(player.taxRate)) ? Number(player.taxRate) : 1;
  const box = panel('税率');
  box.append(h('p', { class: 'entry-meta', text: `当前税率：${TAX_NAMES[current]}。下表为按当前国情、仅改变税率时的田赋预估（其余条件不变）。` }));
  const list = h('div', { class: 'tax-options' });
  for (let rate = 0; rate < 3; rate += 1) {
    const inputId = `tax-rate-${rate}`;
    const checked = rate === current;
    const tax = landTaxAt(game, rate);
    list.append(h('label', { class: `tax-option ${checked ? 'is-chosen' : ''}`.trim(), htmlFor: inputId },
      h('input', {
        type: 'radio', id: inputId, name: 'tax-rate', value: String(rate), checked, disabled: phase.length > 0,
        fkey: `tax-rate-${rate}`,
        on: {
          change: (event) => {
            if (!event.target.checked) return;
            app.perform({ type: 'setTaxRate', rate }, `税率改为${TAX_NAMES[rate]}。`);
          },
        },
      }),
      h('span', { class: 'tax-name', text: TAX_NAMES[rate] }),
      h('span', { class: 'tax-facts', text: `田赋倍率 ×${num(TAX_MULT[rate], 2)} · 田赋预估 ${tax === null ? '—' : `${num(tax, 1)} 金/季`}${checked ? ' · 当前' : ''}` })));
  }
  box.append(list);
  box.append(hint('税率影响田赋收入、地方秩序与平民支持：轻赋减轻民力而田赋减少，重敛增加田赋而伤民力。'));
  box.append(blockersBlock(phase, '本局已结束，不能改税：'));
  return box;
}

function reformPanel(app, player) {
  const game = app.game;
  const phase = phaseReasons(game);
  const cooldown = Number(player.reformCooldownUntil) || 0;
  const activeReform = (game.projects || []).find((project) => project.status === 'active' && project.kind === 'reform');
  const globalReasons = [...phase];
  if (game.turn < cooldown) globalReasons.push(`改制冷却中：至 ${turnLabel(cooldown)} 前不得再议（当前 ${turnLabel(game.turn)}）。`);
  if (activeReform) globalReasons.push(`已有改制在办：${activeReform.name}（进度 ${num(activeReform.progress, 1)}%）。`);

  const box = panel('国体现状与改制', {
    extra: h('span', { class: 'panel-note', text: `当前：${formName(player.form)}` }),
  });
  box.append(h('p', { class: 'entry-meta', text: `改制冷却：${game.turn < cooldown ? `至 ${turnLabel(cooldown)}` : '无'}　在办改制：${activeReform ? activeReform.name : '无'}` }));
  if (globalReasons.length) box.append(blockersBlock(globalReasons, '当前改制受限：'));

  const forms = orderedForms();
  const grid = h('div', { class: 'card-list card-list-2' });
  for (const form of forms) {
    const isCurrent = player.form === form.id;
    const reasons = [...globalReasons];
    if (!isCurrent) reasons.push(...formBlockers(game, form.id));
    let statusBadge;
    if (isCurrent) statusBadge = badge('当前国体', 'ink');
    else if (reasons.length) statusBadge = badge(`条件未备（${reasons.length} 项）`, 'quiet');
    else statusBadge = badge('条件已备', 'ink');

    const card = h('article', { class: `card form-card ${isCurrent ? 'is-current' : ''}`.trim(), 'aria-label': form.name });
    card.append(h('div', { class: 'entry-head' }, h('h3', { class: 'card-title', text: form.name || '—' }), statusBadge));
    if (form.subtitle) card.append(h('p', { class: 'form-subtitle', text: form.subtitle }));
    if (form.desc) card.append(h('p', { class: 'detail-summary', text: form.desc }));
    card.append(facts([
      ['治理容量加成', `+${num(form.capacityBonus ?? 0)}`],
      ['特殊', form.special || '—'],
      ['历史原型', textList(form.history).join('；') || '—'],
    ]));
    if (!isCurrent) {
      card.append(h('h4', { class: 'stage-title', text: '条件清单' }));
      card.append(checklist(formChecklist(game, form.id), '无附加条件。'));
      card.append(h('div', { class: 'form-row' },
        h('button', {
          class: 'btn btn-primary btn-small', type: 'button', disabled: reasons.length > 0, fkey: `reform-${form.id}`,
          on: { click: () => openReformPicker(app, form) },
        }, '改制…')));
      card.append(blockersBlock(reasons, '暂不能改制：'));
    }
    grid.append(card);
  }
  box.append(grid);
  return box;
}

function factionPanel(app, player) {
  const box = panel('派系支持');
  const factions = player.factions || {};
  const list = h('div', { class: 'faction-list' });
  for (const key of FACTION_KEYS) {
    const value = Number(factions[key]) || 0;
    list.append(h('div', { class: 'faction-row' },
      h('span', { class: 'faction-name', text: FACTION_NAMES[key] || key }),
      meter(value, 100, `${FACTION_NAMES[key] || key}支持 ${num(value, 1)} / 100`),
      h('span', { class: 'faction-value', text: num(value, 1) })));
  }
  box.append(list);
  return box;
}

function regionPanel(app) {
  const game = app.game;
  const regions = Object.values(game.regions || {}).filter((region) => region.ownerId === game.playerId);
  const box = panel('治下区域', { extra: h('span', { class: 'panel-note', text: `共 ${regions.length} 处` }) });
  if (!regions.length) {
    box.append(emptyText('暂无治下区域。'));
    return box;
  }
  const rows = regions.map((region) => {
    const stateText = region.rebellion
      ? '民变中'
      : (region.integratedTurn === null || region.integratedTurn === undefined ? '待设治' : '在治');
    return h('tr', null,
      h('td', { text: region.name || region.id }),
      h('td', { class: 'num', text: num(region.pop, 2) }),
      h('td', { class: 'num', text: num(region.development, 1) }),
      h('td', { class: 'num', text: num(region.order, 1) }),
      h('td', { class: 'num', text: num(region.belonging, 1) }),
      h('td', { class: 'num', text: num(region.autonomy, 1) }),
      h('td', { class: 'num', text: num(region.commerce, 1) }),
      h('td', { text: stateText }));
  });
  box.append(h('div', { class: 'table-wrap' },
    h('table', { class: 'table' },
      h('thead', null, h('tr', null,
        h('th', { text: '区域' }), h('th', { text: '人口（万）' }), h('th', { text: '发展' }), h('th', { text: '秩序' }),
        h('th', { text: '归附' }), h('th', { text: '自治' }), h('th', { text: '商贸' }), h('th', { text: '状态' }))),
      h('tbody', null, rows))));
  return box;
}

function armyPanel(app, player) {
  const game = app.game;
  const phase = phaseReasons(game);
  const box = panel('征募与遣散');
  const troops = Number(player.troops) || 0;
  box.append(facts([
    ['现有兵员', `${num(troops)} 人（${num(troops / 1000, 1)} 千）`],
    ['征募', `每千兵：费 ${RECRUIT_RULES.costPerThousand} 金，抽丁 ${RECRUIT_RULES.popPerThousand} 万口；每次 ${RECRUIT_RULES.minUnits}–${RECRUIT_RULES.maxUnits} 千`],
    ['遣散', `每千兵：丁壮归里 ${RECRUIT_RULES.popPerThousand} 万口，不返金；每次 ${RECRUIT_RULES.minUnits}–${RECRUIT_RULES.maxUnits} 千`],
  ]));
  const unitsSelect = h('select', {
    fkey: 'army-units', 'aria-label': '每次千人数',
  }, [1, 2, 3, 4, 5].map((n) => h('option', { value: String(n), selected: n === 1 }, `${n} 千`)));
  const readUnits = () => {
    const n = Number(unitsSelect.value);
    return Number.isInteger(n) && n >= 1 && n <= 5 ? n : 1;
  };
  box.append(h('div', { class: 'form-row' },
    h('label', { class: 'field-label', text: '每次' }), unitsSelect,
    h('button', {
      class: 'btn', type: 'button', disabled: phase.length > 0, fkey: 'army-recruit',
      on: { click: () => app.perform({ type: 'recruitTroops', units: readUnits() }) },
    }, '征募'),
    h('button', {
      class: 'btn', type: 'button', disabled: phase.length > 0, fkey: 'army-disband',
      on: { click: () => app.perform({ type: 'disbandTroops', units: readUnits() }) },
    }, '遣散')));
  box.append(blockersBlock(phase, '本局已结束，不能征募或遣散：'));
  return box;
}

function economyPanel(app, player) {
  const game = app.game;
  const box = panel('财政与粮秣预估');
  let economy;
  try {
    economy = computeEconomy(game);
  } catch (error) {
    box.append(emptyText(`无法计算预估：${error?.message || error}`));
    return box;
  }
  const income = economy.income || {};
  const expenses = economy.expenses || {};
  const grain = economy.grain || {};
  const taxRate = [0, 1, 2].includes(Number(player.taxRate)) ? Number(player.taxRate) : 1;

  box.append(h('h3', { class: 'subhead', text: '财政（本季）' }));
  box.append(facts([
    ['税率', `${TAX_NAMES[taxRate]}（田赋倍率 ×${num(economy.taxMult, 2)}）`],
    ...(income.lines || []).map((line) => [`岁入 · ${line.label}`, `${num(line.value, 1)} 金`]),
    ['岁入合计', `${num(income.total, 1)} 金`],
    ...(expenses.lines || []).map((line) => [`岁出 · ${line.label}`, `${num(line.value, 1)} 金`]),
    ['岁出合计', `${num(expenses.total, 1)} 金`],
    ['净额', `${signedNum(economy.net, 1)} 金`],
    ['府库现额', `${num(player.treasury, 1)} 金`],
  ]));

  box.append(h('h3', { class: 'subhead', text: '粮秣（本季）' }));
  box.append(facts([
    ['季节倍率', `×${num(economy.seasonMult, 2)}`],
    ['粮产', `${num(grain.production, 1)} 石`],
    ['口粮与军粮', `${num(grain.consumption, 1)} 石`],
    ['仓廪（季初）', `${num(grain.stock, 1)} 石`],
    ['余缺', `${signedNum(grain.balance, 1)} 石`],
    ['季末预估仓廪', `${num(grain.afterClamped, 1)} 石${Number(grain.after) < 0 ? '（缺粮已计入下项）' : ''}`],
    ['缺粮', Number(grain.shortfall) > 0 ? `${num(grain.shortfall, 1)} 石` : '无'],
    ['常平救补', Number(grain.relief) > 0 ? `${num(grain.relief, 1)} 石` : '无'],
    ['饥荒缺口', Number(grain.famine) > 0 ? `${num(grain.famine, 1)} 石` : '无'],
  ]));
  box.append(hint('预估按当前国情、税率、在办项目与在行制度计算；季末结算时若府库为负，将触发亏空后果。'));
  return box;
}

export function renderPolityView(app) {
  const game = app.game;
  const player = getPlayerPolity(game);
  const root = h('div', { class: 'view view-polity' });
  root.append(viewHead('国体', '国名、税率、改制、派系、治下区域、兵员与财政粮秣。'));
  if (!player) {
    root.append(panel('国体', null, emptyText('没有可显示的执政邦国数据。')));
    return root;
  }
  root.append(namePanel(app, player));
  root.append(h('div', { class: 'grid-2' }, taxPanel(app, player), factionPanel(app, player), armyPanel(app, player), economyPanel(app, player)));
  root.append(reformPanel(app, player));
  root.append(regionPanel(app));
  return root;
}
