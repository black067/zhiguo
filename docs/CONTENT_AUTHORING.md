# 《执国》内容编写手册

本作是**数据驱动**的：新增方略、文教、科技，原则上只写内容包，不改引擎与界面。
本手册是内容包作者的契约。新增系统（而非内容）请读 `docs/EXTENDING.md`。

## 1. 内容包放在哪里

- 目录：`src/content/packs/`。
- 一个内容包是一个 ES Module，可导出以下任意子集：
  - `policyBranches`（对象）、`policies`（数组）
  - `cultureBranches`（对象）、`culture`（数组）
  - `techBranches`（对象）、`techs`（数组）
- **不要改 `src/content/manifest.js`、引擎、界面、测试或其他人的包**。主代理负责把包登记进 `manifest.js` 并统一校验。
- 可重复使用核心已有分支；新分支必须在你自己的包中定义并导出，分支 key 全库唯一。

现有核心分支（可直接用，不要重复定义）：

| 树 | key | 名称 |
| --- | --- | --- |
| 方略 | `governance` | 治道 |
| 方略 | `livelihood` | 生计 |
| 方略 | `military` | 军旅 |
| 方略 | `culture` | 文教（政策分支） |
| 科技 | `farming` | 农桑 |
| 科技 | `learning` | 文教（科技分支） |
| 科技 | `livelihood` | 民生 |
| 科技 | `commerce` | 商旅 |
| 科技 | `crafts` | 工兵 |

## 2. 树与分支规则

- 方略树与文教树共享“观念/制度”实现管线（调查 → 立项 → 官署执行 → 在行/走样），区别只在 `tree` 与分支体系。
- 科技树使用“原理 → 技术 → 推广”管线。
- 每个节点都要有**历史原型**（`prototype`）和**调查档案**（`history`），内容要能经得起“它究竟怎么运作、在哪里失败”的追问。
- 历史借鉴不是给现实文明排名。写清强制、排他、掠夺、腐败与失败；避免“某文明天生先进”的叙述。

## 3. 方略/文教节点字段

```js
{
  id: 'gov_exam_avoidance',        // 全局唯一；建议前缀 gov_ / econ_ / mil_ / culta_ / cultb_ / world_
  name: '任官回避',
  branch: 'governance',            // 必须存在于 policyBranches 或 cultureBranches
  tier: 3,                          // 正整数，用于树状布局
  order: 1,
  tags: ['law'],                    // 调查专长：law, learning, farming, livelihood, craft, commerce, military
  prototype: '东汉“三互法”、明清本籍回避；罗马行省总督任期与调任',
  summary: '一句话说清这条制度做什么（30–60 字）。',
  history: {
    cases: '时代、地区、实际运作机制（要有具体制度细节）。',
    borrow: '它对治理的真实贡献是什么、前提是什么。',
    limits: '代价、排他、走样、失败案例与史学争议。',
    sources: [{ label: 'Britannica：...', url: 'https://...' }],
  },
  conditions: {
    // 条件 key 只能使用已注册项（见下）。先决制度必须能达到，且不能成环。
  },
  project: { duration: 4, cost: 12, difficulty: 2 },   // 基准季数 3–6；每季成本 8–20；难度 1–5
  effects: { /* 只能用已注册效果 key，见下 */ },
  unlocks: [],                     // 可选：{type:'selection'|'structure'|'tech'|'policy'|'culture', id}
  faction: { scholars: 2, nobles: -1 },               // 在行时的一次性派系变化（-4..4）
  distortion: {
    extraCost: 2,                  // 走样时额外每季维护费（0–4）
    faction: { scholars: -1 },     // 高偏差时的额外派系代价
    text: '走样时具体变成什么样。',
  },
  effectsText: ['……', '……'],       // 界面展示用，必须与 effects/faction/unlocks 一致
  distortionText: '走样之弊的一句话。',
  // 可选 onComplete: { legitimacy: 2 } —— 完成时一次性合法性变化
}
```

`tags`、`conditions`、`effects`、`faction`、`distortion` 都不能为空壳；至少给一个有机制意义的效果。
需要叙述性收束时，`effectsText` 可写 2–4 条。

### 方略/文教可用条件（`conditions`）

| key | 值 | 含义 |
| --- | --- | --- |
| `policies` | `['bianhu']` | 这些方略在行 |
| `culture` | `['culta_...']` | 这些文教在行 |
| `techs` | `['fuzhi']` | 这些科技已研习（仅原理） |
| `minLegitimacy` | 50 | 合法性下限 |
| `minTreasury` | 160 | 府库下限 |
| `minGrain` | 120 | 粮秣下限 |
| `minControl` | 3 | 控制区域数下限 |
| `minFaction` | `{ scholars: 45 }` | 派系支持下限（nobles/commoners/scholars/military） |
| `excludeForms` | `['tribal']` | 国体不得在这些之中 |
| `allowedForms` | `['monarchy','bureaucracy']` | 国体须在其中之一 |

只能引用已存在的节点 id：核心 12 个政策 + 核心 12 个科技 + 你自己包内定义的节点。
若条件引用了别的包尚未登记的 id，统一校验会报错——不要跨包引用新内容，除非你确认它已存在。

## 4. 科技节点字段

```js
{
  id: 'techa_three_field',      // 建议前缀 techa_ / techb_
  name: '三圃轮作',
  branch: 'farming',
  tier: 1,
  order: 1,
  tags: ['farming'],
  prototype: '中世纪欧洲三圃制……',
  summary: '……',
  history: { cases, borrow, limits, sources: [{label,url}] },
  prereqs: [],                  // 只能引用核心 12 科技或自己包内科技；不得成环
  studyCost: 6,                 // 学识，5–24
  convertProject: { duration: 3, cost: 9, difficulty: 1 },   // 3–6 季，8–24 金，难度 1–5
  diffuseProject: { duration: 4, cost: 10, difficulty: 2 },
  effects: {
    convert: { foodBonus: 0.04 },                              // 转化后的能力/部分效果
    diffuse: { foodBonus: 0.08, growthBonus: 0.1, revenueFlat: 4 }, // 推广后的完整效果与持续收益
  },
  convertText: ['转化为技术后：……'],
  diffuseText: ['推广后：……，技术红利 +4 金/季'],
}
```

**关键机制**：`studied`（研习原理）不给任何加成，只解锁后续；`convert` 效果按转化等级生效，`diffuse` 效果按推广等级生效。因此：

- 属于“技术能力”的收益（新航路、军备、医术能力）主要写进 `convert`；
- 属于“广泛采用后的规模收益/财政收益”的写进 `diffuse`；
- 经济与财政类科技应在 `diffuse` 里给 `revenueFlat`（持续技术红利），体现“把科技转化为盈利”；公共卫生等公共品可用 `growthBonus`/`taxBonus` 回收，但也要有可解释的收益。

### 已注册效果 key（全库通用；未注册 key 直接校验失败）

| key | 类型 | 含义与典型量级 |
| --- | --- | --- |
| `taxBonus` | 数值 | 田赋征收效率乘数，+0.03–0.15 |
| `tradeBonus` | 数值 | 商贸收益乘数，+0.03–0.20 |
| `foodBonus` | 数值 | 粮食产出乘数，+0.03–0.14 |
| `growthBonus` | 数值 | 人口增长乘数，+0.05–0.25 |
| `knowledgeFlat` | 数值 | 每季学识，+0.4–2.5 |
| `armyStrength` | 数值 | 军力乘数，+0.03–0.18 |
| `defenseBonus` | 数值 | 防御时军力乘数，+0.04–0.15 |
| `colonyCostReduction` | 数值 | 拓殖成本降低，0.05–0.30 |
| `colonySpeedBonus` | 数值 | 拓殖提速，0.05–0.12 |
| `integrateBonus` | 数值 | 设治质量，0.05–0.15 |
| `investigationBonus` | 数值 | 调查质量，0.05–0.25 |
| `diffusionRevenueBonus` | 数值 | 技术红利乘数，+0.05–0.25 |
| `projectSpeedBonus` | 数值 | 全项目提速，+0.02–0.10 |
| `complianceBonus` | 数值 | 合规减偏差（政策/设治/推广/改制），+2–6 |
| `famineRelief` | 数值 | 饥荒救济石数，15–45 |
| `healthBonus` | 数值 | 疫病损失减免，0.05–0.3 |
| `legitimacyPerTurn` | 数值 | 每季合法性变化，±0.1–0.5 |
| `orderBonus` | 数值 | 各地秩序目标，±1–4 |
| `belongingBonus` | 数值 | 各地归附趋势，±1–4 |
| `cohesionPerTurn` | 数值 | 凝聚力，±1–3 |
| `accessionBonus` | 数值 | 内附接受度，+0.05–0.15（×100 计入） |
| `unionBonus` | 数值 | 议盟接受度，+0.05–0.15 |
| `warExhaustionReduction` | 数值 | 战事疲惫减免，0.05–0.25 |
| `upkeepDiscount` | 数值 | 官署与军饷维护折扣，0.05–0.15 |
| `projectCostDiscount` | 数值 | 项目成本折扣，0.05–0.15 |
| `capacity` | 数值 | **只用于方略/文教**；在行时治理容量 +1 或 +2（不按落实分缩放） |
| `revenueFlat` | 数值 | **只用于科技 `diffuse`**；技术红利，金/季，2–15 |
| `grants` | 数组 | **只用于科技 `convert`**；能力标记，如 `['seaColony']` |

`grants` 目前只识别 `seaColony`（允许跨海拓殖东汐）；不要自创无消费方的 grant。
不要捏造新效果 key；若确有无法映射的新机制，在最终回复中说明，由主代理决定是否加注册效果。

## 5. 解锁

- 方略/文教节点可用 `unlocks: [{ type: 'selection'|'structure'|'tech'|'policy'|'culture', id }]`，在该节点首次进入“在行”时生效。
- 只有 `selection`/`structure` 类型会写入玩家已解锁选项清单；`id` 必须是 `src/content/organizations.js` 中现有的 id（核心五个选拔、四个架构，或 `content-org` 作者新增并已登记的 id）。若不确认新选项 id，优先不解锁。
- 科技节点没有 `unlocks` 字段（科技自身通过 `prereqs` 解锁后续）。

## 6. 数值与平衡

- 新节点的效果应与核心节点同量级，避免一条政策直接 +50% 税收或 +50% 粮产。
- 高收益必须搭配明确代价：每季维护费、派系反弹、走样风险或前置条件；例如高征收 +0.15 往往会伤害平民支持或秩序。
- 方略/文教的 `project.cost` 是施行期每季成本，同时也是在行后常设官署的每季成本；走样时还额外产生 `distortion.extraCost × 偏离度`。
- `history.sources` 至少 1 条可访问链接；优先研究档案中已有的来源，不要编造 URL。来源较弱时在 `limits` 或 `cases` 中直说“此说来源较弱/有争议”。
- 每项条目 130–220 汉字（不含标签与链接）即可，重在机制清楚，不追求长篇。

## 7. 提交前自检

1. 文件只写在自己的包路径；没有改 `manifest.js`、引擎、测试、其他包。
2. `node --check <你的包.js>` 通过（ES Module 语法）。
3. 节点 id 唯一、分支 key 唯一；新分支已写入你的 `policyBranches`/`cultureBranches`/`techBranches` 导出。
4. 所有效果 key 在上表内；条件 key 在上表内；科技前置无环；方略/文教前置不出环、不引用不存在 id。
5. 每个节点都有 `history.sources`。
6. 最终回复：包文件路径、新增节点数、新分支、代表性条目、未能解决/需要主代理注册的冲突（不超过 12 行）。

## 8. 示例（最小节点）

```js
export const policyBranches = {
  law: { id: 'law', name: '法度', order: 5, blurb: '审判、刑罚与申诉。' },
};
export const policies = [
  {
    id: 'gov_jury', name: '乡里陪审', branch: 'law', tier: 1, order: 1,
    tags: ['law'], prototype: '雅典陪审法庭（dikasteria）……',
    summary: '从公民中抽选陪审员，以多数票裁断案件，减少单一长官的专断。',
    history: { cases: '……', borrow: '……', limits: '……', sources: [{ label: '…', url: 'https://…' }] },
    conditions: { minLegitimacy: 45 },
    project: { duration: 4, cost: 11, difficulty: 2 },
    effects: { complianceBonus: 3, legitimacyPerTurn: 0.2 },
    unlocks: [],
    faction: { commoners: 2, nobles: -1 },
    distortion: { extraCost: 1, faction: { commoners: -1 }, text: '陪审成了有声者的游戏，无钱无闲者不得入庭。' },
    effectsText: ['政策与设治的偏差 −3', '每季合法性 +0.2', '平民支持上升'],
    distortionText: '陪审成了有声者的游戏，无钱无闲者不得入庭。',
  },
];
```
