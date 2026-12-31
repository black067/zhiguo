// v8/src/ui/router.js — hash 路由（file:// 离线可用）。不依赖 history API 的 pushState。

export function parseHash(hash = window.location.hash) {
  const raw = String(hash || '').replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean).map((p) => {
    try { return decodeURIComponent(p); } catch { return p; }
  });
  if (!parts.length) return { name: 'entry', parts: [] };
  if (parts[0] === 'e') return { name: 'entry', periodId: parts[1] ?? null, parts };
  if (parts[0] === 'index') return { name: 'index', parts };
  if (parts[0] === 'land') return { name: 'land', regionName: parts[1] ?? null, parts };
  if (parts[0] === 'card') return { name: 'card', seatId: parts[1] ?? null, parts };
  if (parts[0] === 'seat') return { name: 'shell', seatId: parts[1] ?? null, view: parts[2] ?? 'overview', sub: parts[3] ?? null, parts };
  return { name: 'notfound', parts };
}

/** 生成 hash（对单段做 encodeURIComponent）。 */
export function hashFor(...segments) {
  return '#/' + segments.filter((s) => s !== null && s !== undefined && s !== '').map((s) => encodeURIComponent(String(s))).join('/');
}

export function navigate(...segments) {
  const target = hashFor(...segments);
  if (window.location.hash === target) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = target;
  }
}

export function goEntry(periodId = null) {
  if (periodId) navigate('e', periodId); else navigate();
}
export function goIndex() { navigate('index'); }
export function goLand(regionName = null) { if (regionName) navigate('land', regionName); else navigate('land'); }
export function goCard(seatId) { navigate('card', seatId); }
export function goSeat(seatId, view = 'overview') { navigate('seat', seatId, view); }
