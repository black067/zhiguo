import { dateLabel } from './state.js';

export const REPORT_SECTIONS = [
  { key: 'treasury', title: '财政与粮秣' },
  { key: 'projects', title: '官署进展' },
  { key: 'world', title: '邦交与战事' },
  { key: 'society', title: '人心与地方' },
  { key: 'events', title: '异动' },
];

/**
 * 一季的奏报。line() 只用于引擎生成当季报告；存档后只剩数据。
 * 第三参 flags.important 为 true 时，该行是“本季要略”的要事；不传则保持 { text } 原样。
 */
export function createReport(game) {
  const sections = REPORT_SECTIONS.map((s) => ({ ...s, lines: [] }));
  const byKey = Object.fromEntries(sections.map((s) => [s.key, s]));
  return {
    date: { turn: game.turn, season: game.season, year: game.year, label: dateLabel(game) },
    sections,
    headline: '',
    line(sectionKey, text, flags = {}) {
      if (!byKey[sectionKey]) throw new Error(`未知奏报分节：${sectionKey}`);
      const entry = { text: String(text) };
      if (flags && flags.important) entry.important = true;
      byKey[sectionKey].lines.push(entry);
    },
    addHeadline(text) {
      this.headline = text;
    },
  };
}
