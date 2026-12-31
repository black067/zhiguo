// 覆盖矩阵推导：13 操作区 × 6 年代档 = 78 格
// 终稿 §1.3：●＝该区该档有可玩起始席可入局（入局年落在本档，或席位在该档仍在位；按 120 席 canonical 全集计）；
// ○＝该档无起始席，只有完整 AI 世界/世界网络/复合处境内容（不是可玩入口、不是薄档/占位）。
// 由 SEATS.availableBands（entryBands ∪ ongoingBands）推导；跨区席（crossAreaIds）同时计入 primary 与 cross 区
// （仅拉皮塔—新几内亚：primary OZ-12、cross OZ-13，承载终稿矩阵 ⑬ B1●/B2●；区席数仍按 primary 计）。

export const EMPTY_CELL_NOTE = '该档无起始席：仅有完整 AI 世界/世界网络/复合处境内容（不是可玩入口、非薄档/占位）';

/** 推导 78 格覆盖矩阵（纯函数；与数据永远一致） */
export function deriveCoverage(seats, areas, bands) {
  const cells = [];
  for (const area of areas) {
    for (const band of bands) {
      const seatsInArea = seats.filter((s) => s.areaId === area.id || (s.crossAreaIds || []).includes(area.id));
      const available = seatsInArea.filter((s) => (s.availableBands || []).includes(band.id));
      const entryHere = seatsInArea.filter((s) => (s.entryBands || []).includes(band.id));
      const ongoingHere = seatsInArea.filter((s) => !(s.entryBands || []).includes(band.id) && (s.ongoingBands || []).includes(band.id));
      const playable = available.length > 0;
      cells.push({
        // 命名兼容：camelCase + snake_case
        areaId: area.id,
        areaName: area.name,
        op_zone_id: area.id,
        bandId: band.id,
        band_id: band.id,
        playable,
        status: playable ? '●' : '○',
        marker: playable ? '●' : '○',
        seatCount: available.length, // 该档该区可入局席数（含在职/跨区；按 availableBands）
        entrySeatCount: entryHere.length, // 入局年落在本档的席数
        ongoingSeatCount: ongoingHere.length, // 本档无入局年但在位（ongoingBands）的席数
        seatIds: available.map((s) => s.id),
        note: playable
          ? `${available.length} 席可入局（本档入局 ${entryHere.length}＋在职 ${ongoingHere.length}；含跨区挂靠）`
          : EMPTY_CELL_NOTE,
      });
    }
  }
  return cells;
}

/** 汇总：总计、每档●数、每区●数、席数 */
export function coverageSummary(cells, areas, bands) {
  const byBand = {};
  for (const b of bands) {
    const row = cells.filter((c) => c.bandId === b.id);
    byBand[b.id] = { playable: row.filter((c) => c.playable).length, empty: row.filter((c) => !c.playable).length, playableAreaIds: row.filter((c) => c.playable).map((c) => c.areaId) };
  }
  const byArea = {};
  for (const a of areas) {
    const row = cells.filter((c) => c.areaId === a.id);
    byArea[a.id] = { name: a.name, playable: row.filter((c) => c.playable).length, empty: row.filter((c) => !c.playable).length };
  }
  return {
    cells: cells.length,
    playable: cells.filter((c) => c.playable).length,
    empty: cells.filter((c) => !c.playable).length,
    byBand,
    byArea,
    bandPlayableOrder: bands.map((b) => byBand[b.id].playable),
  };
}
