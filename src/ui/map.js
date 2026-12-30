// 天下图的确定性线框布局：区域数据带 x、y（0–100）时直接采用；否则用确定性的力导向布局。
// 不依赖随机数，同一份区域数据每次得到同一张图；节点数量增加时自动缩小圆点与标签。

import { s } from './dom.js';
import { clipLabel } from './format.js';

const VIEW_W = 100;
const VIEW_H = 68;
const PAD_X = 7;
const PAD_TOP = 7;
const PLOT_W = 86;
const PLOT_H = 50;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function toView(x, y) {
  return {
    x: PAD_X + (clamp(x, 0, 100) / 100) * PLOT_W,
    y: PAD_TOP + (clamp(y, 0, 100) / 100) * PLOT_H,
  };
}

/**
 * 返回 { positions: { [regionId]: {x, y} }, mode: 'data' | 'auto' }，坐标已是 viewBox 坐标。
 * 全部区域带合法 x、y（0–100）时直接用数据坐标；否则先做确定性自动布局，
 * 再把带 x、y 的区域放回其数据坐标（因此 x、y 可以只给一部分区域）。
 */
export function computeRegionPositions(regions) {
  const list = Object.values(regions || {});
  const positions = {};
  if (!list.length) return { positions, mode: 'auto' };

  const allHaveXY = list.every((region) => Number.isFinite(region.x) && Number.isFinite(region.y));
  if (allHaveXY) {
    for (const region of list) positions[region.id] = toView(region.x, region.y);
    return { positions, mode: 'data' };
  }

  const n = list.length;
  const indexOf = new Map(list.map((region, index) => [region.id, index]));
  const pts = list.map((region, index) => {
    const angle = (index / n) * Math.PI * 2;
    const radius = 26 + ((index * 7) % 13);
    return { id: region.id, x: 50 + Math.cos(angle) * radius, y: 50 + Math.sin(angle) * radius };
  });
  const edges = [];
  list.forEach((region) => {
    for (const neighborId of region.neighbors || []) {
      const a = indexOf.get(region.id);
      const b = indexOf.get(neighborId);
      if (a === undefined || b === undefined || a === b) continue;
      const key = a < b ? `${a}|${b}` : `${b}|${a}`;
      if (!edges.some((edge) => edge.key === key)) edges.push({ key, a, b });
    }
  });

  const k = Math.sqrt((90 * 90) / Math.max(1, n));
  let temperature = 14;
  for (let step = 0; step < 260; step += 1) {
    const disp = pts.map(() => ({ x: 0, y: 0 }));
    for (let i = 0; i < n; i += 1) {
      for (let j = i + 1; j < n; j += 1) {
        let dx = pts[i].x - pts[j].x;
        let dy = pts[i].y - pts[j].y;
        let dist = Math.hypot(dx, dy);
        if (dist < 0.01) {
          dx = 0.13 * ((i % 5) + 1);
          dy = 0.17 * ((j % 5) + 1);
          dist = Math.hypot(dx, dy) || 0.01;
        }
        const force = (k * k) / dist;
        disp[i].x += (dx / dist) * force;
        disp[i].y += (dy / dist) * force;
        disp[j].x -= (dx / dist) * force;
        disp[j].y -= (dy / dist) * force;
      }
    }
    for (const edge of edges) {
      const a = pts[edge.a];
      const b = pts[edge.b];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const dist = Math.hypot(dx, dy) || 0.01;
      const force = (dist * dist) / k;
      const ux = (dx / dist) * force;
      const uy = (dy / dist) * force;
      disp[edge.a].x -= ux;
      disp[edge.a].y -= uy;
      disp[edge.b].x += ux;
      disp[edge.b].y += uy;
    }
    for (let i = 0; i < n; i += 1) {
      disp[i].x += (50 - pts[i].x) * 0.03;
      disp[i].y += (50 - pts[i].y) * 0.03;
      const len = Math.hypot(disp[i].x, disp[i].y) || 1;
      const limited = Math.min(len, temperature);
      pts[i].x = clamp(pts[i].x + (disp[i].x / len) * limited, 3, 97);
      pts[i].y = clamp(pts[i].y + (disp[i].y / len) * limited, 3, 97);
    }
    temperature *= 0.985;
  }

  const xs = pts.map((point) => point.x);
  const ys = pts.map((point) => point.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  for (const point of pts) {
    const nx = maxX - minX < 0.001 ? 50 : ((point.x - minX) / (maxX - minX)) * 100;
    const ny = maxY - minY < 0.001 ? 50 : ((point.y - minY) / (maxY - minY)) * 100;
    positions[point.id] = toView(nx, ny);
  }
  for (const region of list) {
    if (Number.isFinite(region.x) && Number.isFinite(region.y)) positions[region.id] = toView(region.x, region.y);
  }
  return { positions, mode: 'auto' };
}

function diamondPoints(cx, cy, radius) {
  return [
    `${cx.toFixed(2)},${(cy - radius).toFixed(2)}`,
    `${(cx + radius).toFixed(2)},${cy.toFixed(2)}`,
    `${cx.toFixed(2)},${(cy + radius).toFixed(2)}`,
    `${(cx - radius).toFixed(2)},${cy.toFixed(2)}`,
  ].join(' ');
}

/** 绘制 SVG 线框示意图。onSelect(regionId) 在点击节点或键盘 Enter/Space 时调用。 */
export function renderMap(game, selectedRegionId, onSelect) {
  const regions = Object.values(game.regions || {});
  const { positions } = computeRegionPositions(regions);
  const svg = s('svg', {
    viewBox: `0 0 ${VIEW_W} ${VIEW_H}`,
    class: 'map-svg',
    role: 'group',
    'aria-label': '天下区域线框示意图',
    preserveAspectRatio: 'xMidYMid meet',
  });

  const seen = new Set();
  for (const region of regions) {
    for (const neighborId of region.neighbors || []) {
      if (!game.regions?.[neighborId]) continue;
      const key = region.id < neighborId ? `${region.id}|${neighborId}` : `${neighborId}|${region.id}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const a = positions[region.id];
      const b = positions[neighborId];
      if (!a || !b) continue;
      svg.append(s('line', {
        x1: a.x.toFixed(2), y1: a.y.toFixed(2), x2: b.x.toFixed(2), y2: b.y.toFixed(2),
        class: 'map-edge',
      }));
    }
  }

  const count = regions.length;
  const radius = count > 28 ? 1.0 : count > 18 ? 1.25 : count > 12 ? 1.45 : 1.7;
  const fontSize = count > 28 ? 0.95 : count > 18 ? 1.1 : count > 12 ? 1.35 : 1.6;
  const maxLabel = count > 28 ? 4 : count > 18 ? 5 : 7;

  for (const region of regions) {
    const point = positions[region.id];
    if (!point) continue;
    const owner = region.ownerId ? game.polities?.[region.ownerId] : null;
    const kind = region.ownerId === game.playerId ? 'own' : region.ownerId ? 'foreign' : (region.frontier ? 'frontier' : 'neutral');
    const statusText = kind === 'own'
      ? '我方治下'
      : owner ? `${owner.name || owner.id}治下` : (region.frontier ? '边地，尚未归属' : '无主之地');
    const selected = region.id === selectedRegionId;
    const cx = point.x.toFixed(2);
    const cy = point.y.toFixed(2);

    let shape;
    if (kind === 'own') {
      shape = s('circle', { cx, cy, r: radius.toFixed(2), class: 'map-node-shape' });
    } else if (kind === 'foreign') {
      const x = (point.x - radius).toFixed(2);
      const y = (point.y - radius).toFixed(2);
      shape = s('rect', { x, y, width: (radius * 2).toFixed(2), height: (radius * 2).toFixed(2), class: 'map-node-shape' });
    } else {
      shape = s('polygon', { points: diamondPoints(point.x, point.y, radius * 1.2), class: 'map-node-shape' });
    }

    const node = s('g', {
      class: `map-node kind-${kind} ${selected ? 'is-selected' : ''}`.trim(),
      tabindex: '0',
      role: 'button',
      'aria-pressed': selected ? 'true' : 'false',
      'aria-label': `${region.name || region.id}，${statusText}${selected ? '，已选中' : ''}`,
      'data-fkey': `map-region-${region.id}`,
      on: {
        click: () => onSelect(region.id),
        keydown: (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onSelect(region.id);
          }
        },
      },
    },
    shape,
    s('text', {
      x: cx,
      y: (point.y + radius + fontSize * 1.05).toFixed(2),
      'text-anchor': 'middle',
      class: 'map-node-label',
      'font-size': fontSize.toFixed(2),
    }, clipLabel(region.name || region.id, maxLabel)));
    svg.append(node);
  }
  return svg;
}

export { VIEW_W, VIEW_H };
