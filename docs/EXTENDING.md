# 《执国》扩展指南

先看 `docs/ARCHITECTURE.md` 的模块图与扩展点表。下面给出可复制的工作流。

## 1. 只加内容（最常见，零引擎改动）

1. 在 `src/content/packs/` 新建 `<name>.js`，按 `docs/CONTENT_AUTHORING.md` 写节点与分支。
2. 在 `src/content/manifest.js` 里 `import * as name from './packs/<name>.js'`，把 `name` 加进 `PACKS`。
3. 运行：
   ```powershell
   node tools/check-content.mjs
   node --test --test-isolation=none
   ```
   校验会告诉你未注册效果 key、不存在的前置、环、来源缺失、地图错误等。
4. 刷新 `dev.html`（模块开发入口）即可看到新内容；若要更新可直接双击的单文件成品，运行 `npm run build` 重新生成 `index.html`。树、条件清单、档案、组织预演自动出现；无需改 UI。**渐进披露**：新流派默认未闻，玩家会通过“求遗”访得；若某流派希望开局即知，把它加入 `src/systems/discovery.js` 的 `INITIAL_DISCOVERIES`。新节点只要满足 `discovery.js` 的可见规则（首层、已有进度、真实前置已在行/已习等）就会在谱系里出现；未满条件者不会提前露名。

如果内容需要解锁一个新的选拔机制/组织架构，在选项的 `unlock` 字段里写：
```js
unlock: { type: 'tech', id: 'zaozhi', label: '造纸术研习' }
```
当条件在游戏里首次达成时，`syncOptionUnlocks` 会把它永久加入玩家已解锁清单。
也可在方略/文教节点的 `unlocks` 里主动发放。

## 2. 加一种条件

内容需要“控制区域中至少有 N 个靠海”“某派系高于某值且对方国体为……”之类的条件时：

```js
// src/systems/conditions.js 由模块加载时自动注册；在自己的系统模块里调用即可
import { registerCondition } from './conditions.js';

registerCondition('minCoastal', (game, value) => {
  const n = Object.values(game.regions)
    .filter((r) => r.ownerId === game.playerId && r.coastal)
    .length;
  return { label: `沿海区域 ≥ ${value}（当前 ${n}）`, met: n >= value };
});
```

条件 key 随即对 `conditions`、国体 `requirements` 与校验器生效。若需要 UI 特别描述，只需把 label 写清（条件清单通用渲染）。

## 3. 加一个数值效果

若现有 key 不够表达，例如“每季新增可动员兵员”：

```js
// 在 src/systems/effects.js 的既有内置 key 列表之后（或单独模块）
registerNumericEffect('manpowerPerTurn');
```
这会让 `computeModifiers` 自动汇总 `mods.manpowerPerTurn`，内容就能写 `effects: { manpowerPerTurn: 0.5 }`。
**但仅是汇总起来不产生玩法**；还要有系统消费它。例如在 `turn.js` 的 `society` 步骤：
```js
const extra = (ctx.economy.mods.manpowerPerTurn || 0);
player.troops += Math.round(extra * 100) / 100 * 100; // 示例：按你的量纲折算
```
并在奏报中写明。内容校验器会自动接受新 key。

特殊逻辑（不能简单相加的）用：
```js
registerEffect('mySpecial', (mods, value, factor, ctx) => {
  // value 是内容里的原始值，factor 是落实分/等级系数
  mods.myResult = (mods.myResult || 0) + value * factor;
});
```
并同样在消费处使用。

## 4. 加一种项目类型（新玩法的主要入口）

假设要加“修路”：不进入三棵树，而是一个可反复立项的工程，完成后提升全军/商贸。

1. 在 `src/content/organizations.js` 的 `PROJECT_TYPES` 加：
   ```js
   road: { name: '筑路', blurb: '……', weights: { speed: .3, quality: .2, compliance: .2, innovation: .1, cost: .2 } },
   ```
2. 在自己的系统模块里注册处理器：
   ```js
   import { registerProjectKind } from './projects.js';
   registerProjectKind('road', {
      complete(game, project, report) {
        // 修改 game（道路等级、区域发展度、商贸等）
        // 写 report.line('projects', '……', { important: true }) 与 addLog(...)
        // important 仅供“本季要略”选要紧事：只在真正值得玩家停下来看的结果行上标，例行进度不标。
      },
   });
   ```
   可选提供 `abort(game, project)` 做退回/退款；`openEnded: true` 表示不按进度完成（像征伐）。
3. 在 `actions.js` 的 `registerAction('buildRoad', ...)` 中立项：校验、`previewOrg`、创建 project、写 `meta.type/baseCost/duration/difficulty/targetRegionId`，然后 `game.projects.push()`。可参照 `startIntegration`。
4. 把该模块在任何入口（如 `manifest` 之外的新 `src/systems/index` 或 `main.js`/测试 setup）导入一次，确保注册发生。
5. 界面：`执务` 页对所有 `game.projects` 通用渲染，会自动显示与改组/中止；但立项入口与新条件需要按现有 UI 组件加一个按钮/表单。`previewOrg` 直接用你提供的 spec。
6. 加测试（参考 `tests/world.test.mjs` 的拓殖/设治测试）。

引擎的进度推进、容量占用、费用、报告、工程中止/改组是通用的；只要 `meta.type` 与 `PROJECT_TYPES` 键一致。

## 5. 加一个回合阶段

```js
import { registerTurnStep } from './turn.js';

registerTurnStep('courtFactionCouncil', 55, (game, ctx) => {
  // 在 society(50) 之后、AI(60) 之前运行；ctx.economy 可用，ctx.report.line(...) 写奏报
});
```
order 决定位置；同名会覆盖。要移除/停用步骤，可在自己的模块里设计条件，或与主代理约定。回合主流程不需要改。

## 6. 加一个玩家动作

```js
import { registerAction } from './actions.js';

registerAction('grantMarketFair', (game, action) => {
  // 先完成所有校验；失败返回 {ok:false,error}，且不要先改 state
  // 成功可调用 addLog / makeId / 修改 game，再返回 {ok:true,message}
});
```
界面用 `applyAction(game, {type:'grantMarketFair', ...})` 调用。记住界面只会在 `ok` 时替换并保存本地副本。

## 7. 加一个事件

在 `src/content/events.js` 的 `EVENTS` 追加：
```js
{
  id: 'my_event', title: '……', category: '民生', cooldown: 6,
  when(game, ctx) { return true; },      // 可选
  chance(game, ctx) { return 0.1; },     // 函数或数字
  apply(game, ctx) {                     // 只改状态并返回文本；ctx.next() 是种子随机
    return '发生了什么。';
  },
}
```
引擎会自动洗牌事件表、检查冷却、触发至多两件；不需要改事件阶段。需要新的数值运算时直接写在 apply 里，或定义注册效果。

## 8. 世界、邦国、职制、国体

- 新区域：在 `src/content/world.js` 的 `REGIONS` 加条目，邻接关系要双向；可选 `x,y`(0–100) 供地图定位。新邦国：在 `INITIAL_POLITIES` 加一条并指定 `capitalId`。旧存档会自动补入新内容（`save.js`）。
- 新选拔/架构：在 `organizations.js` 加条目；属性 `attrs` 每维 -2..2，写清 `desc`/`prototype`。
- 新国体：在 `polities.js` 加条目并加入 `FORM_ORDER`；`requirements` 用已注册条件，`effects` 用已注册效果；`capacityBonus` 是治理容量加成；`unlocks` 会永久发放选项。
- 游戏不设具体人物/幕僚：调查品级只由制度（`investigationBonus`）决定，出使不看个人；访求按未知流派的既定次序揭示。新增方略/文教/科技时，`tags` 仍写 `content/tags.js` 中的标签（用于档案/界面元数据与校验）。若要改变调查品级或访求顺序，改 `systems/org.js` 的 `investigationGradeFor` 或 `systems/discovery.js` 的 `pickExploreBranch` 并补测试。

## 9. 存档与迁移

只加内容：不用写迁移；`addMissingContent` 会补齐新节点、新区域与选项初始值，旧档可继续。
改变已有字段含义/结构时：
```js
// 将 SAVE_VERSION 从 1 提升到 2（后续版本的迁移同样注册在 save.js）
import { registerSaveMigration } from './systems/save.js';
registerSaveMigration(1, (old) => {
  old.version = 2;
  old.newField = deriveFromOld(old);
  // 删除或重命名旧字段
  return old;
});
```
迁移函数必须是纯数据变换，不依赖 DOM/网络；为它写一个旧版本 JSON 的测试。

## 10. 测试自己的改动

- 引擎/数值改动：加 `tests/*.test.mjs`；至少一条“失败不改状态”和一条“收益/代价方向正确”的断言。
- 新内容：`tools/check-content.mjs` 通过；加一条覆盖该机制的引擎测试（不要只测字段存在）。
- 运行：`node --test --test-isolation=none`。Windows 沙箱内 Node 默认测试子进程会被拒绝，所以用 `--test-isolation=none`；在本机正常终端也可直接 `npm test`。
- 界面改动的验收：实际打开 `npm start` 的页面走通操作并检查控制台；本机浏览器验证优先于仅静态检查。
