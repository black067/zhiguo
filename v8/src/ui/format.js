// v8/src/ui/format.js — 文案格式化（纪年、数值、证据标注）。中性报告体，不用古风官场腔。

/** 数值或年份：无法识别时返回 null，不编造。 */
export function toNumber(v) {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v === 'string') {
    const s = v.trim();
    if (!s) return null;
    if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  }
  return null;
}

/** 解析年份（数字、'-10000'、'前10000'、'公元前10000'）。失败返回 null。 */
export function parseYear(v) {
  const n = toNumber(v);
  if (n !== null) return n;
  if (typeof v !== 'string') return null;
  const s = v.trim();
  let m = s.match(/^前\s*(\d+)/);
  if (m) return -Number(m[1]);
  m = s.match(/^公元前\s*(\d+)/);
  if (m) return -Number(m[1]);
  m = s.match(/^(\d+)\s*年?$/);
  if (m) return Number(m[1]);
  return null;
}

/**
 * 纪年显示：负数为公元前。approx=true 时加“约”（用于年段/档位标签）。
 * @param {number|null|undefined} year
 * @param {{approx?: boolean}} [opts]
 */
export function formatYear(year, opts = {}) {
  if (year === null || year === undefined || !Number.isFinite(Number(year))) return '年份待接入';
  const y = Math.round(Number(year));
  const prefix = opts.approx ? '约' : '';
  if (y < 0) return `${prefix}公元前 ${Math.abs(y)} 年`;
  return `${prefix}公元 ${y} 年`;
}

/** 简短年份（用于标签/芯片） */
export function shortYear(year) {
  if (year === null || year === undefined || !Number.isFinite(Number(year))) return '年份待接入';
  const y = Math.round(Number(year));
  return y < 0 ? `前${Math.abs(y)}` : `${y}`;
}

/** 文本安全取值 */
export function text(v, fallback = '') {
  if (v === null || v === undefined) return fallback;
  if (typeof v === 'string') return v.trim() || fallback;
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  return fallback;
}

/** 把任意内容项转成一行可读文本（不编造，只取它自身的字段）。 */
export function itemText(v) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') return String(v);
  if (Array.isArray(v)) return v.map(itemText).filter(Boolean).join('；');
  if (typeof v === 'object') {
    for (const key of ['text', 'label', 'name', 'title', 'summary', 'claim', 'statement', 'note', 'description', 'content', 'value']) {
      if (typeof v[key] === 'string' && v[key].trim()) return v[key].trim();
    }
    const parts = [];
    for (const [k, val] of Object.entries(v)) {
      if (val === null || val === undefined || val === '') continue;
      if (typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean') parts.push(`${k}：${val}`);
      else if (Array.isArray(val) && val.every((x) => ['string', 'number'].includes(typeof x))) parts.push(`${k}：${val.join('、')}`);
    }
    return parts.join(' · ');
  }
  return '';
}

/** 成列表：数组原样；对象/单值包成数组；为空返回 [] */
export function asList(v) {
  if (v === null || v === undefined || v === '') return [];
  if (Array.isArray(v)) return v.filter((x) => x !== null && x !== undefined && x !== '');
  return [v];
}

/** 证据状态标注的中文显示；识别不了返回 null（显示 W1+ 占位）。 */
export function evidenceLabel(v) {
  const s = String(v ?? '').toLowerCase();
  if (!s) return null;
  if (s.includes('counterfact') || s.includes('反事实')) return '反事实分叉';
  if (s.includes('composite') || s.includes('复合')) return '复合处境';
  if (s.includes('real') || s.includes('hist') || s.includes('史实') || s.includes('skeleton')) return '史实骨架';
  if (s.includes('infer') || s.includes('推断')) return '推断';
  return String(v);
}

/** 截断长文本（仅用于卡片摘要，保留完整内容在详情页） */
export function clampText(s, max = 120) {
  const t = String(s ?? '').trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max)}…`;
}
