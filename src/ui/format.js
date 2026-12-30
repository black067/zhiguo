// 数值、日期与标签的格式化工具。所有函数对缺失、空值与非法数字返回占位符，不抛错。

import { formatNumber, signed } from '../core/util.js';
import { KNOWLEDGE_TAGS } from '../content/people.js';
import { POLITY_FORMS } from '../content/polities.js';
import { PROJECT_TYPES } from '../content/organizations.js';
import { FACTION_NAMES, FACTION_KEYS } from '../systems/glossary.js';
import { SEASONS, seasonName } from '../systems/state.js';

export { FACTION_NAMES, FACTION_KEYS };

export const STAT_LABELS = {
  casualties: '阵亡兵员',
  warsStarted: '兴兵次数',
  defensiveWars: '自卫战事',
  aggressiveWarsWon: '主动并吞之胜',
  defensiveWarsWon: '守土却敌之胜',
  regionsGained: '新增疆土',
  policiesInEffect: '在行方略',
  policiesAstray: '走样方略',
  ideasInEffect: '在行方略与文教',
  ideasAstray: '走样方略与文教',
  techsConverted: '技术转化',
  techsDiffused: '技术推广',
  reformsCompleted: '改制告成',
  missionsCompleted: '幕僚任务完成',
  famineQuarters: '饥荒季度',
};

export const TRAIT_LABELS = {
  aggression: '进攻倾向',
  expansion: '扩张倾向',
  trade: '重商倾向',
  stubborn: '固执程度',
};

export const ENDING_SCORE_LABELS = {
  livelihood: '民生',
  legitimacy: '合法性',
  cohesion: '凝聚',
  institution: '制度',
  belonging: '归附',
  peace: '和平',
};

export const TREE_LABELS = { policy: '方略', culture: '文教' };

function toNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

/** 普通数值；非法值返回破折号。 */
export function num(value, digits = 0) {
  const n = toNumber(value);
  if (n === null) return '—';
  return formatNumber(n, digits);
}

/** 带正负号的数值。 */
export function signedNum(value, digits = 0) {
  const n = toNumber(value);
  if (n === null) return '—';
  return signed(n, digits);
}

export function round1(value) {
  const n = toNumber(value);
  return n === null ? null : Math.round(n * 10) / 10;
}

/** 取 0–100 的百分比宽度（用于条形）。 */
export function barWidth(value, max = 100) {
  const v = toNumber(value) ?? 0;
  const m = toNumber(max) ?? 100;
  if (m <= 0) return '0%';
  return `${Math.min(100, Math.max(0, (v / m) * 100))}%`;
}

/** 当前日期文本。 */
export function dateText(game) {
  if (!game) return '—';
  const year = toNumber(game.year);
  const season = seasonName(Number.isInteger(game.season) ? game.season : 0);
  if (year === null) return '—';
  return `第 ${year} 年 · ${season}`;
}

/** 把回合序号换算为“第 x 年 · 季”。 */
export function turnLabel(turnNo) {
  const n = toNumber(turnNo);
  if (n === null || n < 1) return '—';
  const index = Math.floor(n - 1);
  const season = SEASONS[index % 4] || '—';
  return `第 ${Math.floor(index / 4) + 1} 年 · ${season}`;
}

/** 历史原型等可能为字符串或字符串数组。 */
export function textList(value) {
  if (Array.isArray(value)) return value.filter((item) => item !== null && item !== undefined && item !== '').map(String);
  if (value === null || value === undefined || value === '') return [];
  return [String(value)];
}

export function tagText(tags) {
  return (Array.isArray(tags) ? tags : []).map((tag) => KNOWLEDGE_TAGS[tag] || tag).join('、');
}

export function formName(formId) {
  return POLITY_FORMS[formId]?.name || formId || '—';
}

export function kindName(kind) {
  return PROJECT_TYPES[kind]?.name || kind || '—';
}

export function statLabel(key) {
  return STAT_LABELS[key] || String(key);
}

/** 只接受 http(s) 链接，避免把存档里的字符串直接当链接执行。 */
export function safeUrl(raw) {
  if (raw === null || raw === undefined) return null;
  const value = String(raw).trim();
  if (!value) return null;
  try {
    const base = typeof location !== 'undefined' && location?.href ? location.href : 'http://localhost/';
    const url = new URL(value, base);
    if (url.protocol === 'http:' || url.protocol === 'https:') return url.href;
  } catch {
    return null;
  }
  return null;
}

/** 去掉首尾空白并截取显示长度（仅用于展示，不修改存档）。 */
export function clipLabel(value, max = 7) {
  const chars = [...String(value ?? '')];
  if (chars.length <= max) return chars.join('');
  return `${chars.slice(0, max).join('')}…`;
}
