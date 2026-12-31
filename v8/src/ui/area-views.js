// v8/src/ui/area-views.js — W1 区域包（AREA_PACK）的只读视图组件。
// 入口“年代画卷”与壳内“资料·世情与沿革”共用；只展示包里真实写了的字段，缺字段/缺包标 W1 缺口，不写占位内容。
// ○ 格（playable:false）只作为“该档无起始席，以 AI 世界 / 复合内容存在”展示，不冒充可玩，也不写作未解锁。

import { h } from './dom.js';
import { badge, pendingTag, placeholderBlock, fine, section } from './components.js';
import { model } from './data-adapter.js';
import { areaState, getAreaCell, coverageOf, zoneNameOf } from './area-adapter.js';

/** 覆盖矩阵徽标：● 有起始席 / ○ 无起始席（AI·复合内容）。 */
export function coverageBadge(cov) {
  if (!cov) return h('span', { class: 'tag tag-pending' }, '覆盖矩阵缺格');
  const playable = cov.playable === true || cov.status === '●';
  if (playable) return badge('● 本档有起始席', 'badge-evidence');
  return badge('○ 本档无起始席 · AI/复合内容', 'badge-plain');
}

function compositeBadgeOf(cell) {
  const c = cell && cell.composite;
  if (!c || typeof c.is !== 'boolean') return pendingTag('复合标注待补（W1）');
  return c.is ? badge('复合处境', 'badge-composite') : badge('史实骨架', 'badge-evidence');
}

function listOrMissing(items, emptyText, renderItem) {
  const list = Array.isArray(items) ? items : [];
  if (!list.length) return h('p', { class: 'muted-line' }, emptyText);
  return h('ul', { class: 'plain spaced' }, list.map((x) => h('li', null, renderItem ? renderItem(x) : String(x))));
}

/**
 * 单个年代格正文（归一化后的 AREA_PACK cell）。cell 为 null 时显示 W1 缺口占位。
 * @param {any|null} cell
 */
export function areaCellBody(cell) {
  if (!cell) {
    return placeholderBlock({
      title: '该操作区此档的区域包未落盘',
      tag: 'W1 缺口',
      lines: ['W1 区域包（v8/src/content/packs/areas/oz-XX.js）尚未落盘或不可读取；这里不写占位内容，也不把别的区/别的档的内容挪来用。'],
      note: 'canonical 名录与覆盖矩阵仍可用；W1 内容生产进行中，落盘后重新构建自动显示。',
    });
  }
  const composite = cell.composite && typeof cell.composite === 'object' ? cell.composite : null;
  const wrap = h('div', { class: 'area-cell', 'data-ui-scan': 'skip' });

  wrap.append(h('div', { class: 'area-cell-head' },
    h('strong', { class: 'area-cell-title' }, cell.title || '（该格未写标题）'),
    compositeBadgeOf(cell),
    cell.years && (Number.isFinite(cell.years.start) || Number.isFinite(cell.years.end))
      ? h('span', { class: 'area-years' }, `${Number.isFinite(cell.years.start) ? (cell.years.start < 0 ? `前${Math.abs(cell.years.start)}` : String(cell.years.start)) : '?'} – ${Number.isFinite(cell.years.end) ? (cell.years.end < 0 ? `前${Math.abs(cell.years.end)}` : String(cell.years.end)) : '?'}`)
      : null,
  ));

  if (cell.summary) wrap.append(h('p', { class: 'area-cell-summary' }, cell.summary));
  else wrap.append(h('p', { class: 'muted-line' }, '该格摘要未写（W1 作者稿待补）。'));

  if (composite) {
    const bits = [];
    if (composite.note) bits.push(composite.note);
    if (composite.attested) bits.push(`据证部分：${composite.attested}`);
    if (composite.composite_part) bits.push(`复合部分：${composite.composite_part}`);
    if (bits.length) wrap.append(h('p', { class: 'area-composite-note' }, h('span', { class: 'area-note-key' }, composite.is ? '复合标注' : '标注'), bits.join('；')));
  }

  const grid = h('div', { class: 'area-fields' });

  grid.append(h('div', { class: 'area-field' },
    h('h4', null, '当时条件（存在什么、缺什么）'),
    listOrMissing(cell.activeConditions, '该格未写当时条件（W1 作者稿待补）。'),
  ));

  grid.append(h('div', { class: 'area-field' },
    h('h4', null, '当时可出现的观念 / 思潮实例（本地命名）'),
    listOrMissing(cell.positiveExamples, '该格未写正例（W1 作者稿待补）。', (p) => {
      if (!p || typeof p !== 'object') return String(p);
      const carriers = Array.isArray(p.carriers) && p.carriers.length ? h('span', { class: 'area-carriers' }, ` 载体：${p.carriers.join('、')}`) : null;
      return h('span', null, h('strong', null, p.name || '（未命名）'), p.context ? h('span', { class: 'area-example-context' }, ` — ${p.context}`) : null, carriers);
    }),
  ));

  grid.append(h('div', { class: 'area-field' },
    h('h4', null, '此档不生成的概念（反时代错置）'),
    Array.isArray(cell.forbiddenConcepts) && cell.forbiddenConcepts.length
      ? h('div', { class: 'tag-row area-forbidden' }, cell.forbiddenConcepts.map((t) => h('span', { class: 'tag tag-outline' }, String(t))))
      : h('p', { class: 'muted-line' }, '该格未写反时代错置清单（W1 作者稿待补）。'),
  ));

  grid.append(h('div', { class: 'area-field' },
    h('h4', null, '过渡条件（到下一档要满足什么；不是自动升级）'),
    listOrMissing(cell.transitionConditions, '该格未写过渡条件（W1 作者稿待补）。'),
  ));

  grid.append(h('div', { class: 'area-field area-field-wide' },
    h('h4', null, '来源'),
    listOrMissing(cell.sources, '该格未列来源（W1 作者稿待补）。', (s) => {
      if (!s || typeof s !== 'object') return String(s);
      return h('span', null, h('span', { class: 'area-source-title' }, s.title || '（未列题名）'), s.note ? h('span', { class: 'area-source-note' }, ` — ${s.note}`) : null);
    }),
  ));

  wrap.append(grid);
  if (cell.gap) wrap.append(h('p', { class: 'area-gap' }, `已声明的缺口：${cell.gap}`));
  return wrap;
}

/** 年代画卷：可展开的单个操作区年代格。 */
function regionDetail(zone, bandId) {
  const cov = coverageOf(zone.id, bandId);
  const cell = getAreaCell(zone.id, bandId);
  const playable = cov && (cov.playable === true || cov.status === '●');
  return h('details', { class: 'region-detail', 'data-area': zone.id, 'data-band': bandId || '' },
    h('summary', { class: 'region-summary' },
      h('span', { class: 'region-name' }, zone.name),
      h('span', { class: 'region-audit' }, zone.auditRegion && zone.auditRegion !== zone.name ? zone.auditRegion : ''),
      coverageBadge(cov),
      h('span', { class: 'region-cell-title' }, cell ? (cell.title || '（未写标题）') : 'W1 区域包未落盘'),
      cell ? null : h('span', { class: 'tag tag-pending' }, 'W1 缺口'),
    ),
    h('div', { class: 'region-body' },
      cov && !playable && cov.note ? h('p', { class: 'region-cov-note' }, `覆盖矩阵：${cov.note}`) : null,
      areaCellBody(cell),
    ),
  );
}

/**
 * 入口“年代画卷”追加面板：本年段 13 个操作区的区域处境（W1 区域包）。
 * @param {any} period 归一化后的入局年段
 */
export function renderYearRegions(period) {
  const bandId = period.bandId || (period.band ? period.band.id : null);
  const band = period.band || model.bands.find((b) => b.id === bandId) || null;
  const zones = model.zones || [];
  const withCell = zones.filter((z) => getAreaCell(z.id, bandId)).length;
  const presentCells = zones.reduce((n, z) => n + (getAreaCell(z.id, bandId) ? 1 : 0), 0);
  const missingHere = zones.filter((z) => !getAreaCell(z.id, bandId)).map((z) => z.name);

  return h('section', { class: 'panel regions-panel', id: 'region-cells', 'aria-label': '本年段区域处境（W1 区域包）' },
    h('div', { class: 'panel-head' },
      h('div', null,
        h('h2', { class: 'panel-title' }, `${period.displayLabel || period.label} · 区域处境（W1 区域包）`),
        h('p', { class: 'panel-sub' }, `年代档 ${band ? band.label : bandId} · 按 13 个操作区读该档年代表：当时条件、本地命名的观念/思潮实例、此档不生成的概念、复合标注与来源。`),
      ),
      h('div', { class: 'panel-aside' }, h('span', { class: 'mono-id' }, 'W1')),
    ),
    h('div', { class: 'panel-body' },
      h('p', { class: 'scope-line' }, `W1 区域包：已落盘 ${areaState.present.length}/${areaState.expected} 区；本档 ${bandId} 已写 ${presentCells} 区${missingHere.length ? `；本档未落盘：${missingHere.join('、')}` : ''}。`),
      h('p', { class: 'fine' }, '● 本档有可入局席（起始席仍以 canonical 为准）；○ 本档无起始席，以 AI 世界 / 复合内容存在，不是空缺，也不是入口。区域包写的是“当时的处境与条件”，不是可玩的席位，更不是升级阶梯。'),
      h('div', { class: 'region-list' }, zones.map((z) => regionDetail(z, bandId))),
      fine('区域包由 writers 写入 v8/src/content/packs/areas/oz-XX.js；界面只读展示，不改包、不补写内容。未落盘或未写的字段在这里显示为 W1 缺口。'),
    ),
  );
}

/** 壳内“资料·世情与沿革”：本席所在操作区 × 当前年代档的区域包摘要。 */
export function seatRegionBlock(seat, bandId) {
  const zone = (model.zones || []).find((z) => z.id === seat.zoneId) || null;
  const band = model.bands.find((b) => b.id === bandId) || null;
  const cov = coverageOf(seat.zoneId, bandId);
  const cell = getAreaCell(seat.zoneId, bandId);
  const playable = cov && (cov.playable === true || cov.status === '●');
  return section(`区域处境 · ${zone ? zone.name : zoneNameOf(seat.zoneId)} · ${band ? band.label : (bandId || '年代档待接入')}（W1 区域包）`, {
    level: 3,
    className: 'seat-region-panel',
    aside: h('div', { class: 'badge-line seat-region-badges' },
      coverageBadge(cov),
      cell ? null : pendingTag('W1 区域包未落盘'),
      seat.zoneId ? null : pendingTag('席位未归属操作区'),
    ),
  },
    cov && !playable && cov.note ? h('p', { class: 'region-cov-note' }, `覆盖矩阵：${cov.note}`) : null,
    areaCellBody(cell),
  );
}
