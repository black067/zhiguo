export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function round1(value) {
  return Math.round(value * 10) / 10;
}

export function round2(value) {
  return Math.round(value * 100) / 100;
}

export function deepClone(value) {
  return structuredClone(value);
}

export function formatNumber(value, digits = 0) {
  if (!Number.isFinite(value)) return '—';
  return Number(value).toLocaleString('zh-CN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function signed(value, digits = 0) {
  if (!Number.isFinite(value)) return '—';
  const n = Number(value);
  return `${n > 0 ? '+' : n < 0 ? '−' : ''}${formatNumber(Math.abs(n), digits)}`;
}

export function sanitizeName(raw, maxLength = 16) {
  if (typeof raw !== 'string') return null;
  const name = raw.replace(/\s+/g, ' ').trim();
  if (!name) return null;
  if ([...name].length > maxLength) return null;
  return name;
}

export function pct(value, digits = 0) {
  return `${formatNumber(value * 100, digits)}%`;
}

export function sortByOrder(list) {
  return [...list].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function realmName(game) {
  return game.polities?.[game.playerId]?.name || '本国';
}
