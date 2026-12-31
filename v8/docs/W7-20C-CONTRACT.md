# W7 20 世纪扩展（20c）数据契约 —— 给 20c writers / content-architect / engine / ui

> W7 的 20c 是**种子**：6 席 + 3 节点（规划 20 席；余 14 席 W8+ 预留）。**不改 canonical 冻结数字**（120 席 / B0–B5 / E0–E9 / 13 区 / 78 格 / 共享库 60/27 全部不动）；20c 独立计数（`canonical 100/120` 与 `20c seed n/6` 分开打印，20c 不混入 80/100/120）。20c 不是第 121 席、不是 E10、不是 B6。
> 代码位置：`v8/src/content/extension/20c/`（`manifest.js`、`entries.js`、`loader.js`、`seats/`）。校验复用 `v8/src/content/packs/seat-pack.js`（`validateSeatPack(..., {extension:'20c'})`），构包复用 `buildSeatBundle`。本文是权威契约；有疑问先问 data-dev。

## 1. 文件与命名（20c 席包 = 同一 `SEAT_PACK` 合同）

- 文件：`v8/src/content/extension/20c/seats/<seatId>.js`（如 `v8/src/content/extension/20c/seats/seat.20c.europe-mediterranean.german-empire-1914.js`）。
- 导出：`export const EXT20_SEAT = { seat, dossier, objects }`（也接受 `SEAT_PACK` 或 `default`；也可 `export const SEAT_PACK`）。落盘即被 `scanExtensionSeats`/`loadExtensionSeatContent` 自动发现。
- ID 命名空间：席 `seat.20c.<area-short>.<slug>`；节点 `node.20c.<slug>`；事件 `event.20c.<slug>`；tradition/current `tradition.20c.*` / `current.20c.*`（或 pack 前缀）；**不得与 canonical 120 席 ID、共享库 60/27 ID 冲突**。`areaId` 仍用现有 `OZ-01..OZ-13`（见 §2 表）。
- 不得修改 canonical、core、ui、旧 v5、根 package.json、共享库；不得改别的 writer 的文件。

## 2. W7 种子 6 席（manifest 已登记；未落盘 = missing，不造假）

| 席 id | 名称 | entryYear | entryPeriod | areaId |
| --- | --- | --- | --- | --- |
| `seat.20c.europe-mediterranean.german-empire-1914` | 德意志帝国 1914 | 1914 | `X1914` | OZ-07 |
| `seat.20c.north-america.usa-1933` | 美国 1933 | 1933 | `X1933` | OZ-09 |
| `seat.20c.sub-saharan-africa.ghana-1957` | 加纳 1957 | 1957 | `X1957` | OZ-08 |
| `seat.20c.east-asia-core.japan-1945` | 日本 1945 | 1945 | `X1945` | OZ-02 |
| `seat.20c.east-asia-core.prc-1949` | 中国 1949 | 1949 | `X1949` | OZ-01 |
| `seat.20c.south-asia.india-1947` | 印度/分治 1947 | 1947 | `X1947` | OZ-04 |

- 每席只取 canonical 扩展 manifest 的 `entryYear`（单年）；`seat.entry_year` 须整数且 = 上表；`seat.entry_period` **必须精确为** `X<entry_year>`（上表）；否则 `E-EXT20-002/003`。`seat.id` 不在 manifest → `E-EXT20-001`；`seat.extension` 必须 `'20c'`（否则 `E-EXT20-004`）。
- 预留 14 席（`status:'planned'`，W8+）：`seat.20c.europe-mediterranean.russian-revolution-1917`、`...weimar-1919`、`...italy-1922`、`...soviet-1985`、`seat.20c.mesoamerica.cuba-1959`、`seat.20c.andes-south-america.brazil-1964`、`seat.20c.east-asia-core.china-republic-1911`、`...china-reform-1978`、`seat.20c.south-asia.india-colonial-1919`、`seat.20c.southeast-asia.drv-1954`、`seat.20c.west-asia-north-africa.egypt-1952`、`...iran-1979`、`seat.20c.sub-saharan-africa.nigeria-1960`、`...south-africa-1994` —— W7 不写；未落盘 → missing，不列假卡。
- 3 个真实节点（W7 必需；放在对应席的 `objects.nodes`，engine 自动发现）：`node.20c.july-crisis-1914`（德国 1914 席）、`node.20c.ww2-end-1945`（日本 1945 席）、`node.20c.partition-1947`（印度 1947 席）。节点 2–3 步、每步选项 ≥1、默认演化/余波、H（承担者/未入账）、暴力细节简略可切具体；按年份/条件触发（1914/1945/1947 入局年触发可接受；入口 1–2 年不误触发——按年份与条件触发即可）。`objects.events` 可选（目标 ≥2 个 20c 真实事件：如 1933 银行危机/新政就职、1957 独立/1958 全非人民大会、1949 建国/1950 土改等；`event.20c.*`）。
- 扩展期允许：`X1911,X1914,X1917,X1919,X1922,X1933,X1945,X1947,X1949,X1952,X1954,X1957,X1959,X1960,X1964,X1978,X1979,X1985,X1994`（`EXT20_ENTRY_PERIODS`；`entries.js` 有工具）。

## 3. 对象 schema 口径（20c 叠加，主盘不变）

- **seat**（与主盘同 schema + 扩展可选字段）：必填主要字段 `id, dossier_ref, area_era_ref, start_year, entry_year, arena:{forums[≥1],vetoes[]}, ruling_coalition, initial_goal_cluster_refs, initial_current_refs, in_force_policies, actor_refs, entry_card, horizon, visibility, composite_note, evidence[≥1], disputes[], composite_mark, source_confidence`；**必填 `extension:'20c'`**；扩展可选 `sensitivity`（如 `'高'`/`'敏感—暴力默认简略可切具体'`）、`violence_grade`、`sources_note`、`contested`。`entry_period` 用 X 期（§2）。`area_era_ref` 建议 `'OZ-xx-EXT20'`（不是 canonical 78 格；不查 canonical 格）。
- **dossier**：同主盘（`id` 须 = `seat.dossier_ref`；`seat_refs` 含本席 id；`evidence[]`/`recorded_by[]` 非空；`silences`/`disputes`/`composite_mark` 等）。`dossier.id` 建议 `dossier.20c.<slug>`。
- **objects**：同主盘对象类型（actors/relations/institutions/venues/channels/traditions/currents/programs/goalClusters/policyTemplates/policies/obligations/outcomes/facts/registers/events/nodes/failureConditions/flows/currentCandidates/conditions/ruleConfig/…）。**band 字段写 `EXT20`**（不要写 B0–B5；主盘对象写 EXT20 会被拒 `E-STRUCT-006`）：`current.context.band_id:'EXT20'`（`year` 1914–2000）、`policy.applies_if.era_bands:['EXT20']`、`era_context.band_ref:'EXT20'`、`era_band.id:'EXT20'`、`formation_schema.scope.allowed_era_bands/test_samples.era_band:['EXT20']`、`area_era.band:'EXT20'`。
- **最低对象要求（同 W5/W6）**：actors≥3 / relations≥2 / institutions≥1 / venues≥1 / traditions≥2 / currents≥2 / programs≥2 / goalClusters≥1（`program_refs` 非空）/ policies|templates≥2（≥1 条 in_force 结构化 clause 带 execution；**≥1 个入口可提且带 execution 的 policyTemplate**，不与在行 clause 同一 `policyRef`）/ obligations≥1 / outcomes≥1 / facts≥2 / registers≥1 / `dossier.sources` ≥3（≥1 一手/档案/文献 + ≥1 二手）；尽量 flows/currentCandidates/结构化 criteria/relation.settlement；入口 `currents` active（appears_if 用已注册 fact/conditions 或留空）。
- **入口可提 execution 模板（20c 强制同 W4–W7，目标 6/6 每席 ≥1 严格 eligible）**：模板自己的 `execution` 有 executor（∈pack actors）、`flows` ≥1 每条带 `unit`；`conditions`/`applies_if.facts` 的键须在 `objects.conditions` 登记为 true（省略=无条件；未登记不算 eligible；false 阻断）；`applies_if.years` 若写须**含入口年**（如 1914）；不要被在行 clause 的 `policyRef/templateRef` 指向。满足 → `loadExtensionSeatContent(...).entryPolicy.eligible` 含之；否则 warning `E-PACK-W46`（不阻断 ok，但 20c 目标每席 ≥1 eligible）。
- **clause 结构化 execution**：在行 clause 自己的 `execution`（executor∈actors、requires 非空、`delayYears`|`durationYears` 数字、flows 带 unit 且与 registers 同名同单位）。
- **events/nodes/failureConditions**：同 W5/W6（`objects.events`/`objects.nodes` 宽松：id 唯一字符串 + 禁键深扫；`effects` 放行 `[{hook, params}]`（31 个 HOOK_IDS 白名单）/单对象/白名单字符串；嵌套 params 仍禁固定加成键；`failureConditions` 可选同 W6 形状，入口不得触发）。
- **effects/H 形状（同 W6）**：
  - `effects: [{ hook:'change_register', params:{ region:'OZ-07', register:'<与 objects.registers 同名>', op:'add'|'sub'|'set', value:N, unit:'<同单位>' } }]`
  - `{ hook:'set_flag', params:{ key:'x', value:true } }`、`{ hook:'add_fact', params:{ fact_key:'fact.x', statement:'…' } }`、`{ hook:'add_obligation', params:{…} }`、`{ hook:'emit_consequence', params:H }`
  - `H = { who_orders?[], who_executes?[], who_bears:[…](必填), harms:[…](必填), text_concise:'…'(必填), text_explicit:'…'(必填), mechanism_effects?, evidence_refs? }`
  - event：`{id, name, summary, trigger:{appears_if:[…], conditions?, thresholds?, once?, cooldownYears?, windowYears?, precursor?, severity?, ignorable?}, options:[{id,label,effects?,conditions?/requires?,executor?,H?}], defaultOutcome:{effects?,H?}, evidence_refs?}`（入口 trigger 要能为真）。
  - node：`{id, name, summary, trigger:{appears_if:[…], deadlineYears?, precursorYears?, windowYears?}, steps:[{id?,prompt,options:[{id,label,effects?,conditions?/requires?,executor?,effects?,H?}],default?:optionId}], defaultOutcome?, aftermath?}`；**2–3 步**、每步 options≥1、executor∈pack actors、H 必填。
- **反错置/敏感度**：主盘同一 `E-ANACHRON` 门控照常适用（A 类词在叙述字段报 010；C 类 warning；B 类 emic 名/标语/叙述不得早于术语首见年——**20c 内也不把 1945 后词写到 1914/1933 席**；1914/1919 席的叙述/emic/标语避免“法西斯主义/纳粹/冷战”等作为当时自称；今语注 `gloss` 不做术语门控；claims 在 packProfile 下只查预告）。暴力/迫害默认简略、可切具体、不设“无”；不奖惩苦难/不设总分/善良分/统一胜利；不写“必然失败/必然成功/唯一罪责/文化本质”；多行动者/多视角/争议并写；来源真实≥3。
- **篇幅**：目标 4–8k 汉字/席、硬上限约 12k（`hanCount` 是 CJK 计数含全部字符串字段；报告项不阻断；`W7-data.md`/lint 20c 段如实列出）。

## 4. 校验 / 加载 / 入口（API + 命令）

```js
import { validateExtensionSeat, loadExtensionSeatContent, scanExtensionSeats, buildExtensionBundle } from './src/content/extension/20c/loader.js';
// 1) 单包校验（0E0W 目标；20c 的 errors/warnings/entryPolicy 与主盘同口径）
const vr = validateExtensionSeat({ seat, dossier, objects });            // 或 validateExtensionSeat(EXT20_SEAT, {seatId})
// vr.ok / vr.errors / vr.warnings / vr.entryPolicy.eligible / vr.counts / vr.hanCount / vr.extension === '20c'
// 2) 全量扫描（独立于 canonical scanSeatPackages；不混入 100/120）
const s = await scanExtensionSeats();  // {ok, expected, present, valid, invalid, missing, required:6, requiredPresent, requiredMissing, nodeIds, missingNodeIds, eventIds, failureConditionIds, reports:{seatId:{...}}}
// s.reports[seatId].errors / warnings / entryPolicy / hanCount
// 3) 单席加载 + bundle（bundle.extension === '20c'；含 events/nodes/failureConditions 透传）
const r = await loadExtensionSeatContent('seat.20c.europe-mediterranean.german-empire-1914', 1914);
// {ok,status:'ok'|'missing'|'invalid',seatId,entryYear,entryPeriod:'X1914',bandId:'EXT20',extension:'20c',centuryExtension:true,bundle,seat,dossier,errors,warnings,counts,hanCount,entryPolicy,validation}
// 错误码：未知 20c 席 → E-EXT20-001（invalid）；非法 entryYear → E-EXT20-002（invalid）；entry_period 不匹配 → E-EXT20-003；seat.extension≠'20c' → E-EXT20-004；未落盘种子 → E-PACK-031（status 'missing'）；其余同主盘 E-PACK-*/E-STRUCT-*/E-ANACHRON-*/E-QUANT-*。
```

- CLI（独立 20c 段，**不计入** canonical 80/100/120）：`node v8/tools/lint-content.mjs --json` → `sections.ext20c`（`reports[id]` 有 ok/status/errors/warnings/entryPolicy/hanCount/nodeIds/eventIds/failureConditionIds；文本 `20c 独立计数… seed n/6`）；`node v8/tools/coverage.mjs --json` → `extension20c`（同字段；`--strict-seats` 要求 6/6）。
- 正例：`r.ok === true`、`vr.errors.length === 0`、`r.warnings.length === 0`、`r.entryPolicy.eligible.length >= 1`。负例：主盘包写 `band_id:'EXT20'`/`entry_period:'X1914'` 被拒（`E-STRUCT-006`，主盘 B0–B5/E0–E9 冻结）；20c 包写 `entry_period:'E7'` 被拒（`E-EXT20-003`）；未知 entryYear 被拒（`E-EXT20-002`）；未知席被拒（`E-EXT20-001`）。
- **engine**：`createGameAsync({ seatId:'seat.20c…', entryYear:1914, centuryExtension:true, content: r.bundle | 'auto' | 'ext20c' | loader })` → `state.extension:'20c'`、`centuryExtension:true`、`entryPeriod:'X1914'`、bands 含 `EXT20`、终年 2000；`advanceYear`/`advancePeriod` 到 2000；入口政策闭环 `listAvailablePolicyProposals(hasExecution=true) → takePolicyProposal({templateRef}) → advanceYear → tickLog execution targetId=clauseId`；节点：advanceYear→`listNodes`→`advanceNodeStep({nodeId,optionId})`→resolved/默认演化→存读档；显式 `centuryExtension:false` 选 20c 席 → `E_CENTURY_EXTENSION_REQUIRED`（engine 抛，可读）。主盘 100 席默认终年 1900 不变。
- **manifest 导出（engine/UI 用）**：`EXT20_META`（id/extension/startYear/endYear/terminalYear/bandId/seedCount/plannedCount/status…）、`EXT20_SEATS`（元数据数组，含 id/name/entryYear/entryYears/entryPeriod/entryPeriods/bandId/areaId/summary/status/listGroup）、`EXT20_SEATS_BY_ID`、`getExtensionSeat(id)`、`EXT20_SEAT_IDS`（种子 6）、`EXT20_RESERVED_SEAT_IDS`（预留 14）、`EXT20_ALL_SEAT_IDS`（20）、`EXT20_ENTRY_PERIODS`/`EXT_ENTRY_PERIODS`（`[{id:'X1914',year:1914,label}]`）、`EXT20_ENTRY_YEARS`、`EXT20_NODE_IDS`/`EXT20_NODE_SPECS`、`EXT20_EVENT_IDS`（自动发现，可为空）、`EXT20_BANDS`、`EXT20_TERMINAL_YEAR=2000`；loader 别名 `loadExtensionSeatContent`/`loadExtensionContent`/`defaultExtensionContentRuntime`/`listExtensionSeats`/`loadExtensionManifest`。

## 5. 最小骨架（结构示例；内容由 writers 写真史实）

```js
// v8/src/content/extension/20c/seats/seat.20c.europe-mediterranean.german-empire-1914.js
export const EXT20_SEAT = {
  seat: {
    id: 'seat.20c.europe-mediterranean.german-empire-1914', extension: '20c',
    dossier_ref: 'dossier.20c.german-empire-1914', area_era_ref: 'OZ-07-EXT20',
    start_year: 1914, entry_year: 1914, entry_period: 'X1914',
    arena: { forums: ['venue.20c.reichstag'], vetoes: ['容克/军方否决…'] },
    ruling_coalition: ['威廉二世—帝国议会—联邦参议院'],
    initial_goal_cluster_refs: ['goal.20c.german.1'], initial_current_refs: ['current.20c.german.naval-race', 'current.20c.german.socialdemocracy'],
    in_force_policies: ['clause.20c.german.framework'], actor_refs: ['actor.20c.german.kaiser'],
    entry_card: { /* ENTRY_CARD 必填字段同主盘 */ }, horizon: {}, visibility: {},
    composite_note: '复合标注…', evidence: [{ /* EVIDENCE_ITEM */ }], disputes: [], composite_mark: { /* COMPOSITE_MARK */ },
    source_confidence: '中', sensitivity: '高（战争责任/暴力默认简略可切具体）', violence_grade: '简略（可切具体）', notes: '…',
  },
  dossier: { /* 同主盘 dossier schema；id='dossier.20c.german-empire-1914'，seat_refs 含本席，sources ≥3，recorded_by 非空 */ },
  objects: {
    actors: [/* ≥3 */], relations: [/* ≥2 */], institutions: [/* ≥1 */], venues: [/* ≥1 */],
    traditions: [/* ≥2；id 用 tradition.20c.* 或 pack 前缀，避免撞共享库 60 个 id */],
    currents: [/* ≥2；context:{region:'OZ-07', era:'20c', year:1914, band_id:'EXT20', seat:'seat.20c.…'} */],
    programs: [/* ≥2 */], goalClusters: [/* ≥1；claims[].genealogy.program_refs 非空 */],
    policyTemplates: [/* ≥2；其中 ≥1 个入口可提 execution 模板（execution:{executor,requires,delayYears,durationYears,flows:[{register,op,value,unit}],consequence}），applies_if:{era_bands:['EXT20'], years:[1914]} */],
    policies: [/* ≥1 在行 clause；structured execution；policyRef 指向另一框架模板（勿指向入口模板） */],
    obligations: [/* ≥1 */], outcomes: [/* ≥1 */], facts: [/* ≥2 */], registers: [/* ≥1 */],
    flows: [/* 可选 */], currentCandidates: [/* 可选 */], conditions: { /* 条件键 true/false */ },
    nodes: [/* 真实节点：如 node.20c.july-crisis-1914（2–3 步） */], events: [/* 可选 event.20c.* */],
  },
};
export default EXT20_SEAT;
```

（`entry_card` / `evidence` / `composite_mark` / `dossier` 的具体必填字段请直接参考已落盘 W6 席包如 `packs/seats/seat.east-asia-core.taiping.js` 或 `packs/seats/seat.europe-mediterranean.france.js` 的同名结构；校验器会逐字段报错并给出路径。）
