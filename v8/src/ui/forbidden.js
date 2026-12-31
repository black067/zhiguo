// v8/src/ui/forbidden.js — 界面侧禁词/伪功能自查。
// 数据层正式显示禁词表来自 v8-data-dev 的 v8/src/content/terms/registry.js（只读导入，纯 ESM 常量）；
// 界面在此之上追加自己的兜底词（中性文风/反仪表盘/反推荐腔）。仅查“显示文案”，不查代码标识符。

import { UI_FORBIDDEN_DISPLAY_TERMS } from '../content/terms/registry.js';

/** 界面侧额外兜底（不属于数据层 registry 的显示禁词）。 */
export const UI_EXTRA_FORBIDDEN_TERMS = [
  '文明等级',
  '科技等级',
  '时代进度',
  '文明排名',
  '文明总分',
  '历史总分',
  '国力',
  '民心',
  '成功率',
  '推荐',
  '最优',
  '胜利条件',
  '解放得分',
  '善政分',
  '研发',
  '文明分数',
  '发展度',
];

/** 界面文本中不应出现的词（子串匹配）。数据层 UI_FORBIDDEN_DISPLAY_TERMS ∪ 界面扩展。 */
export const UI_FORBIDDEN_TERMS = Object.freeze([...new Set([...UI_FORBIDDEN_DISPLAY_TERMS, ...UI_EXTRA_FORBIDDEN_TERMS])]);

/** 返回文本中命中的禁词（去重）。 */
export function findForbiddenTerms(s) {
  const src = String(s ?? '');
  const hits = [];
  for (const term of UI_FORBIDDEN_TERMS) {
    if (src.includes(term)) hits.push(term);
  }
  return hits;
}

/**
 * 扫描一个根节点的可见文本（不含 script/style）。开发模式由 main.js 调用，
 * 命中只在 console.warn 提示，绝不阻断界面。
 */
export function scanElementText(root) {
  if (!root) return [];
  const collect = (node) => {
    if (node.nodeType === 3) return node.nodeValue || '';
    if (node.nodeType !== 1) return '';
    const tag = node.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEMPLATE') return '';
    if (node.hidden || node.getAttribute('aria-hidden') === 'true') return '';
    // 内容数据区（如 W1 区域包正文，由数据层 lint 把关）不按界面文案词表扫描
    if (node.getAttribute && node.getAttribute('data-ui-scan') === 'skip') return '';
    let out = '';
    for (const child of node.childNodes) out += collect(child) + '\n';
    return out;
  };
  return [...new Set(findForbiddenTerms(collect(root)))];
}
