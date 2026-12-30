// 内容包清单。新增内容包时只需在此 import 一行并加入 PACKS；
// 聚合器（ideas.js / techs.js）会自动合并其中的分支与节点，引擎与界面无需改动。
// 内容包可导出：policyBranches, policies, cultureBranches, culture, techBranches, techs（任意子集）。
import * as policiesCore from './packs/policies-core.js';
import * as techsCore from './packs/techs-core.js';
import * as cultureCore from './packs/culture-core.js';
import * as policiesMilitary from './packs/policies-military.js';
import * as worldEncounters from './packs/world-encounters.js';
import * as policiesEconomy from './packs/policies-economy.js';
import * as cultureA from './packs/culture-a.js';
import * as policiesGovernance from './packs/policies-governance.js';
import * as techA from './packs/tech-a.js';
import * as techB from './packs/tech-b.js';
import * as cultureB from './packs/culture-b.js';

export const PACKS = [
  policiesCore,
  techsCore,
  cultureCore,
  policiesMilitary,
  worldEncounters,
  policiesEconomy,
  cultureA,
  policiesGovernance,
  techA,
  techB,
  cultureB,
];
