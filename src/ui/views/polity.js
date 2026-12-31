// 国体：首屏只摆当前国体（含改名）与已具政策条件的可议之制；
// 税率、征募、财政预估、派系与治下区域等政务收进默认收起的折叠区，功能与 fkey 全部保留。
// 改制之议只在议所；本页只述承制、条件与“条件已备 / 可议”的状态，不设改制按钮或组织选择器。

import { h } from '../dom.js';
import {
  blockersBlock, capacityFullReason, checklist, emptyText, facts, hint, meter, panel, phaseReasons, viewHead,
} from '../parts.js';
import {
  FACTION_KEYS, FACTION_NAMES, formName, num, signedNum, textList, turnLabel,
} from '../format.js';
import { POLITY_FORMS, FORM_ORDER } from '../../content/polities.js';
import { IDEA_MAP } from '../../content/ideas.js';
import { TAX_MULT, TAX_NAMES, computeEconomy } from '../../systems/economy.js';
import { getPlayerPolity } from '../../systems/effects.js';
import { formChecklist } from '../../systems/selectors.js';
import { getVisiblePolityForms } from '../../systems/discovery.js';
import { RECRUIT_RULES } from '../../systems/specs.js';
import { fold, lexiconUi } from './lexicon-blocks.js';

function landTaxAt(game, rate) {
  try {
    const draft = structuredClone(game);
    draft.polities[draft.playerId].taxRate = rate;
    return computeEconomy(draft).income.landTax;
  } catch {
    return null;
  }
}

/** 可议之制：只取 discovery 的可见集，排除当前制本身；按 FORM_ORDER 排成可读顺序。 */
function candidateForms(game, player) {
  const raw = getVisiblePolityForms(game);
  const visible = Array.isArray(raw) ? raw : [];
  const seen = new Set();
  const list = [];
  for (const entry of visible) {
    const form = typeof entry === 'string' ? POLITY_FORMS[entry] : entry;
    if (!form || !form.id || form.id === player.form || seen.has(form.id)) continue;
    seen.add(form.id);
    list.push(form);
  }
  const rank = (id) => {
    const index = FORM_ORDER.indexOf(id);
    return index === -1 ? Number.MAX_SAFE_INTEGER : index;
  };
  list.sort((a, b) => rank(a.id) - rank(b.id));
  return list;
}

function currentFormPanel(app, player) {
  const form = POLITY_FORMS[player.form] || {};
  const section = h('section', { class: 'lexicon-current', 'aria-label': '当前国体' });
  section.append(h('p', { class: 'lexicon-kicker', text: '当前国体' }));
  section.append(h('div', { class: 'lexicon-current-head' },
    h('h2', { class: 'lexicon-current-name', text: form.name || formName(player.form) }),
    form.subtitle ? h('p', { class: 'lexicon-current-subtitle', text: form.subtitle }) : null));
  const activeReform = (app.game.projects || []).find((project) => project.status === 'active' && project.kind === 'reform');
  if (activeReform) {
    const rate = Math.max(0.1, Number(activeReform.ratePerTurn) || 0);
    const remaining = Math.max(1, Math.ceil((100 - Number(activeReform.progress || 0)) / rate));
    section.append(h('p', { class: 'lexicon-reform-transit', text: `改制在办：${activeReform.name || '新制'}，进度 ${num(activeReform.progress, 1)}%，约余 ${remaining} 季。` }));
  }
  if (form.desc) section.append(h('p', { class: 'lexicon-current-desc', text: form.desc }));
  section.append(facts([
    ['国名', player.name || '—'],
    ['治理容量加成', `+${num(form.capacityBonus ?? 0)}`],
    ['特殊', form.special || null],
    ['历史原型', textList(form.history).join('；') || null],
  ]));
  section.append(h('p', { class: 'lexicon-quiet lexicon-rename-note', text: '改名在议所办理。' }));
  return section;
}

/** 真正点开一项新制才记已阅（顶栏“议”字据此消退）；误入国体页不算。 */
function markPolitySeen(app, formId) {
  if (!formId) return;
  if (typeof app.markPolitySeen === 'function') {
    app.markPolitySeen(formId);
    return;
  }
  let seen = null;
  if (typeof app.uiGet === 'function') seen = app.uiGet('politySeen', () => []);
  else {
    if (!app.ui) app.ui = {};
    if (!Array.isArray(app.ui.politySeen)) app.ui.politySeen = [];
    seen = app.ui.politySeen;
  }
  if (Array.isArray(seen) && !seen.includes(formId)) seen.push(formId);
}

function toggleForm(app, formId) {
  const ui = lexiconUi(app, 'policy');
  const willOpen = ui.polityOpen !== formId;
  ui.polityOpen = willOpen ? formId : null;
  if (willOpen) markPolitySeen(app, formId);
  app.render();
}

/** 真实政策前置：requirements.policies 的名字，写成“承 编户齐民制”。 */
function formLineage(form) {
  const ids = Array.isArray(form.requirements?.policies) ? form.requirements.policies : [];
  if (!ids.length) return '';
  return `承 ${ids.map((id) => IDEA_MAP[id]?.name || id).join('、')}制`;
}

function formsSection(app, player, forms) {
  const game = app.game;
  const ui = lexiconUi(app, 'policy');
  const phase = phaseReasons(game);
  const cooldown = Number(player.reformCooldownUntil) || 0;
  const activeReform = (game.projects || []).find((project) => project.status === 'active' && project.kind === 'reform');
  const globalReasons = [...phase];
  if (game.turn < cooldown) globalReasons.push(`改制冷却中：至 ${turnLabel(cooldown)} 前不得再议（当前 ${turnLabel(game.turn)}）。`);
  if (activeReform) globalReasons.push(`已有改制在办：${activeReform.name}（进度 ${num(activeReform.progress, 1)}%）。`);
  const cap = capacityFullReason(game, 1);
  if (cap) globalReasons.push(cap);

  const section = h('section', { class: 'lexicon-forms', 'aria-labelledby': 'lexicon-forms-title' });
  section.append(h('h2', { class: 'lexicon-section-title', id: 'lexicon-forms-title', text: '可议之制' }));
  section.append(h('div', { class: 'lexicon-form-list' }, forms.map((form) => {
    const checks = formChecklist(game, form.id);
    const allMet = checks.every((check) => check.met);
    const open = ui.polityOpen === form.id;
    const lineage = formLineage(form);
    const bodyId = `polity-form-desc-${form.id}`;
    const card = h('article', {
      class: `lexicon-form-card ${open ? 'is-open' : ''}`.trim(),
      'aria-label': form.name || form.id,
    });
    // 点标题展开其制（第一次点开即记已阅）；条件清单不藏着，紧随名称。
    card.append(h('button', {
      class: 'lexicon-form-toggle',
      type: 'button',
      fkey: `polity-form-${form.id}`,
      'aria-expanded': open ? 'true' : 'false',
      'aria-controls': bodyId,
      on: { click: () => toggleForm(app, form.id) },
    },
    lineage ? h('span', { class: 'lexicon-form-lineage', text: lineage }) : null,
    h('span', { class: 'lexicon-form-head' },
      h('span', { class: 'lexicon-form-name', text: form.name || '—' }),
      form.subtitle ? h('span', { class: 'lexicon-form-subtitle', text: form.subtitle }) : null,
      // 可议之制内部再分清：条件全备是「条件已备」，否则只称「可议」。
      h('span', { class: `lexicon-form-state ${allMet ? 'is-ready' : ''}`.trim(), text: allMet ? '条件已备' : '可议' }))));
    if (form.desc) {
      card.append(h('div', { class: 'lexicon-form-body', id: bodyId, hidden: open ? null : true },
        h('p', { class: 'lexicon-form-desc', text: form.desc })));
    }
    card.append(h('h4', { class: 'lexicon-form-label', text: '条件清单' }));
    card.append(checklist(checks, '无附加条件。'));
    // 条件全备：只述明改制之议会在议所自呈案上、并列出眼下的受限事实；这里没有改制按钮。
    if (allMet) {
      card.append(h('div', { class: 'lexicon-form-note' },
        h('p', { class: 'lexicon-quiet', text: '改制之议：条件已备，容量有余时自呈议所案上。' }),
        blockersBlock(globalReasons, '暂不能改制：')));
    }
    return card;
  })));
  return section;
}

function taxPanel(app, player) {
  const game = app.game;
  const current = [0, 1, 2].includes(Number(player.taxRate)) ? Number(player.taxRate) : 1;
  const box = panel('税率');
  box.append(h('p', { class: 'entry-meta', text: `当前税率：${TAX_NAMES[current]}。下表为按当前国情、仅改变税率时的田赋预估（其余条件不变）。` }));
  const list = h('ul', { class: 'lexicon-tax-list', 'aria-label': '田赋预估' });
  for (let rate = 0; rate < 3; rate += 1) {
    const selected = rate === current;
    const tax = landTaxAt(game, rate);
    list.append(h('li', { class: `lexicon-tax-row ${selected ? 'is-current' : ''}`.trim() },
      h('span', { class: 'lexicon-tax-name', text: TAX_NAMES[rate] }),
      h('span', { class: 'lexicon-tax-facts', text: `田赋倍率 ×${num(TAX_MULT[rate], 2)} · 田赋预估 ${tax === null ? '—' : `${num(tax, 1)} 金/季`}${selected ? ' · 当前' : ''}` })));
  }
  box.append(list);
  box.append(hint('税率影响田赋收入、地方秩序与平民支持：轻赋减轻民力而田赋减少，重敛增加田赋而伤民力。'));
  box.append(h('p', { class: 'lexicon-quiet', text: '税率在议所另议。' }));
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
  const box = panel('征募与遣散');
  const troops = Number(player.troops) || 0;
  box.append(facts([
    ['现有兵员', `${num(troops)} 人（${num(troops / 1000, 1)} 千）`],
    ['征募', `每千兵：费 ${RECRUIT_RULES.costPerThousand} 金，抽丁 ${RECRUIT_RULES.popPerThousand} 万口；每次 ${RECRUIT_RULES.minUnits}–${RECRUIT_RULES.maxUnits} 千`],
    ['遣散', `每千兵：丁壮归里 ${RECRUIT_RULES.popPerThousand} 万口，不返金；每次 ${RECRUIT_RULES.minUnits}–${RECRUIT_RULES.maxUnits} 千`],
  ]));
  box.append(h('p', { class: 'lexicon-quiet', text: '征募与遣散在议所办理。' }));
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

function affairsSection(app, player) {
  const wrap = h('section', { class: 'lexicon-affairs', 'aria-labelledby': 'lexicon-affairs-title' });
  wrap.append(h('h2', { class: 'lexicon-section-title', id: 'lexicon-affairs-title', text: '政务' }));
  wrap.append(fold(app, 'polity-affairs-logistics', '赋役与兵员',
    taxPanel(app, player), armyPanel(app, player), economyPanel(app, player)));
  wrap.append(fold(app, 'polity-affairs-factions', '派系与地方',
    factionPanel(app, player), regionPanel(app)));
  return wrap;
}

export function renderPolityView(app) {
  const game = app.game;
  const player = getPlayerPolity(game);
  const root = h('div', { class: 'view view-polity lexicon-view lexicon-polity' });
  root.append(viewHead('国体'));
  if (!player) {
    root.append(panel('国体', null, emptyText('没有可显示的执政邦国数据。')));
    return root;
  }
  root.append(currentFormPanel(app, player));

  const forms = candidateForms(game, player);
  if (forms.length) {
    root.append(formsSection(app, player, forms));
  } else {
    root.append(h('p', { class: 'lexicon-quiet lexicon-noforms', text: '眼下尚无可议之制。' }));
  }
  root.append(affairsSection(app, player));
  return root;
}
