# extension/20c —— 20 世纪扩展（1914–2000）数据目录（W7）

- **契约**：[`v8/docs/W7-20C-CONTRACT.md`](../../../../docs/W7-20C-CONTRACT.md)（字段/band EXT20/X 期/entryYears/effects/H/节点/校验命令/示例骨架）。**先读契约再写席包**。
- 文件：
  - `manifest.js`：纯数据（`EXT20_META`、`EXT20_ENTRY_PERIODS`/`EXT_ENTRY_PERIODS`、`EXT20_SEATS`（含种子 6 + 预留 14 元数据）、`EXT20_SEAT_IDS`（种子 6）、`EXT20_RESERVED_SEAT_IDS`、`EXT20_ALL_SEAT_IDS`、`EXT20_SEAT_PACK_FILES`、`EXT20_NODE_IDS`/`EXT20_NODE_SPECS`、`EXT20_EVENT_IDS`、`EXT20_BANDS`、`EXT20_TERMINAL_YEAR`）。
  - `entries.js`：X 期辅助（`listExt20EntryPeriods`、`ext20PeriodInfo`、`isExt20EntryPeriod`）。
  - `loader.js`：`validateExtensionSeat(pkg)`、`scanExtensionSeats()`、`loadExtensionSeatContent(seatId, entryYear)`、`buildExtensionBundle(pkg)`、`loadExtensionSeatContents(ids)`、`listExtensionSeats()`、`loadExtensionManifest()`、`defaultExtensionContentRuntime`。
  - `seats/`：20c 席包 `seat.20c.<area>.<slug>.js`（`export const EXT20_SEAT = { seat, dossier, objects }`；也接受 `SEAT_PACK`/default）。**W7 种子 6 席**，预留 14 席 W8+（未落盘 = missing，不造假）。
- 独立计数：20c **不写入** `packs/manifest.js` 的 `SEAT_PACK_FILES`/canonical 80/100/120；`lint-content`/`coverage` 有独立 `ext20c`/`extension20c` 段；席数目标 **seed 6/6**。
- 校验：`node v8/tools/lint-content.mjs --json` → `sections.ext20c`；`node -e "import('./v8/src/content/extension/20c/loader.js').then(async m=>console.log(JSON.stringify((await m.scanExtensionSeats()).reports)))"`。
- 20c 席包与主盘同一 `SEAT_PACK` 合同（W5/W6 对象最低要求、入口可提 execution 模板 ≥1/席、0E0W、events/nodes/failureConditions 同 W5/W6 口径、篇幅目标 4–8k 汉字/席）；差别仅在：`seat.extension:'20c'`、`seat.entry_period:'X<year>'`、band 字段用 `EXT20`、`entry_year` ∈ 扩展 manifest entryYears。主盘对象写 EXT20 / 主盘席用 X 期 → 被拒（`E-STRUCT-006` / `E-EXT20-003`）；canonical 冻结数字/B0–B5/E0–E9 不变。
- 20c 终年 2000；主盘席默认终年 1900 不变；`centuryExtension:true` 由 engine 处理（见契约 §4 与 `W7-engine.md`）。
