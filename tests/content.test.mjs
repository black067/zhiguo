import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContent } from '../src/systems/validate.js';
import { ALL_IDEAS, IDEA_MAP } from '../src/content/ideas.js';
import { TECHS } from '../src/content/techs.js';
import { SELECTION_METHODS, STRUCTURES, INITIAL_OPTIONS } from '../src/content/organizations.js';
import { POLITY_FORMS, FORM_ORDER } from '../src/content/polities.js';
import { REGIONS, INITIAL_POLITIES } from '../src/content/world.js';
import { KNOWLEDGE_TAGS } from '../src/content/tags.js';
import { EVENTS } from '../src/content/events.js';

test('内容契约全部通过（含来源与注册表引用）', () => {
  const { errors } = validateContent();
  assert.deepEqual(errors, []);
});

test('内容规模与初始解锁满足当前设计基线', () => {
  assert.ok(ALL_IDEAS.length >= 140, '至少 140 条方略/文教');
  assert.ok(ALL_IDEAS.filter((n) => n.tree === 'policy').length >= 90, '至少 90 条方略');
  assert.ok(ALL_IDEAS.filter((n) => n.tree === 'culture').length >= 40, '至少 40 条文教');
  assert.ok(TECHS.length >= 75, '至少 75 条科技');
  assert.ok(Object.keys(SELECTION_METHODS).length >= 18);
  assert.ok(Object.keys(STRUCTURES).length >= 14);
  assert.ok(Object.keys(POLITY_FORMS).length >= 15);
  assert.ok(REGIONS.length >= 24);
  assert.ok(INITIAL_POLITIES.length >= 20);
  assert.equal(INITIAL_POLITIES.filter((p) => p.isPlayer).length, 1);
  const corePolicies = [
    'bianhu', 'changbei', 'changping', 'gongshang', 'junxian', 'kaoke', 'keju', 'shoutian', 'shutongwen', 'tuntian', 'xueguan', 'yubing',
  ];
  for (const id of corePolicies) assert.ok(IDEA_MAP[id], `核心方略 ${id} 必须保留`);
  for (const id of INITIAL_OPTIONS.selections) assert.equal(SELECTION_METHODS[id].initial, true);
  for (const id of INITIAL_OPTIONS.structures) assert.equal(STRUCTURES[id].initial, true);
  for (const id of FORM_ORDER) assert.ok(POLITY_FORMS[id]);
  // v3：不再有幕僚/团队成员；节点 tags 的中文名迁到 content/tags.js。
  for (const tag of ['law', 'learning', 'farming', 'livelihood', 'craft', 'commerce', 'military']) {
    assert.equal(typeof KNOWLEDGE_TAGS[tag], 'string', `标签 ${tag} 应有中文名`);
  }
  assert.ok(EVENTS.length >= 25, '事件库应成规模');
  for (const [kind, defs] of [['选拔', SELECTION_METHODS], ['架构', STRUCTURES]]) {
    for (const [id, def] of Object.entries(defs)) {
      if (!def.initial) assert.ok(def.unlock, `${kind} ${id} 缺少解锁条件`);
    }
  }
});

test('每个制度/科技节点都有档案与来源', () => {
  for (const node of [...ALL_IDEAS, ...TECHS]) {
    assert.ok(node.history, `${node.name} 缺少 history`);
    assert.ok(node.history.cases && node.history.borrow && node.history.limits, `${node.name} 档案不完整`);
    assert.ok(Array.isArray(node.history.sources) && node.history.sources.length > 0, `${node.name} 缺少来源`);
  }
});

test('初始十二项方略均可在无环依赖图中到达', () => {
  const reachable = new Set();
  let changed = true;
  while (changed) {
    changed = false;
    for (const idea of ALL_IDEAS) {
      if (reachable.has(idea.id)) continue;
      const refs = [...(idea.conditions?.policies || []), ...(idea.conditions?.culture || [])];
      if (refs.every((id) => reachable.has(id))) {
        reachable.add(idea.id);
        changed = true;
      }
    }
  }
  // 所有“政策前置”都必须能被自身迭代到；条件里的数值门槛另由玩法满足。
  for (const idea of ALL_IDEAS) {
    const refs = [...(idea.conditions?.policies || []), ...(idea.conditions?.culture || [])];
    for (const ref of refs) assert.ok(IDEA_MAP[ref], `${idea.name} 引用了未知节点 ${ref}`);
  }
  assert.ok(reachable.size >= 12, '方略依赖图应可从无前置节点到达全部初始内容');
});

test('全部科技与方略/文教节点的先决图可到达（忽略数值门槛后无不可达节点）', () => {
  const techReach = new Set();
  let changed = true;
  while (changed) {
    changed = false;
    for (const tech of TECHS) {
      if (techReach.has(tech.id)) continue;
      if ((tech.prereqs || []).every((id) => techReach.has(id))) { techReach.add(tech.id); changed = true; }
    }
  }
  assert.equal(techReach.size, TECHS.length, `存在不可达科技：${TECHS.filter((t) => !techReach.has(t.id)).map((t) => t.name).join('、')}`);
  const ideaReach = new Set();
  changed = true;
  while (changed) {
    changed = false;
    for (const idea of ALL_IDEAS) {
      if (ideaReach.has(idea.id)) continue;
      const cond = idea.conditions || {};
      const policyOk = (cond.policies || []).every((id) => ideaReach.has(id));
      const cultureOk = (cond.culture || []).every((id) => ideaReach.has(id));
      const techOk = (cond.techs || []).every((id) => techReach.has(id));
      if (policyOk && cultureOk && techOk) { ideaReach.add(idea.id); changed = true; }
    }
  }
  assert.equal(ideaReach.size, ALL_IDEAS.length, `存在不可达方略/文教：${ALL_IDEAS.filter((n) => !ideaReach.has(n.id)).map((n) => n.name).join('、')}`);
});
