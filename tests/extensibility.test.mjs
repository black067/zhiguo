import test from 'node:test';
import assert from 'node:assert/strict';
import {
  emptyMods, applyEffectObject, registerNumericEffect, registerEffect, isRegisteredEffect, computeModifiers,
} from '../src/systems/effects.js';
import { conditionsChecklist, registerCondition } from '../src/systems/conditions.js';
import { createInitialState } from '../src/systems/state.js';
import { TURN_PIPELINE, registerTurnStep } from '../src/systems/turn.js';
import { deserializeGame, serializeGame, registerSaveMigration, SAVE_VERSION } from '../src/systems/save.js';

test('新增数值效果无需改聚合器', () => {
  registerNumericEffect('__testBonus');
  assert.equal(isRegisteredEffect('__testBonus'), true);
  const mods = emptyMods();
  applyEffectObject(mods, { __testBonus: 3 }, 0.5);
  assert.equal(mods.__testBonus, 1.5);
});

test('新增特殊效果可注册自己的处理器', () => {
  registerEffect('__testHalve', (mods, value, factor) => { mods.__halved = value * factor * 0.5; });
  const mods = emptyMods();
  applyEffectObject(mods, { __testHalve: 8 }, 0.25);
  assert.equal(mods.__halved, 1);
});

test('内容中的效果对象必须全部为已注册 key', () => {
  const game = createInitialState({ seed: 3 });
  assert.doesNotThrow(() => computeModifiers(game));
  assert.throws(() => applyEffectObject(emptyMods(), { __notRegistered: 1 }, 1), /未注册的效果/);
});

test('新增条件可注册自己的校验器并进入清单', () => {
  registerCondition('__testControlAtLeast', (game, value) => {
    const n = Object.values(game.regions).filter((r) => r.ownerId === game.playerId).length;
    return { label: `测试：控制区域 ≥ ${value}`, met: n >= value };
  });
  const game = createInitialState({ seed: 3 });
  const checks = conditionsChecklist(game, { __testControlAtLeast: 2 });
  assert.equal(checks.length, 1);
  assert.equal(checks[0].met, false);
});

test('新增回合步骤按 order 接入，重名覆盖', () => {
  let calls = 0;
  registerTurnStep('__test_step', 35, () => { calls += 1; });
  assert.ok(TURN_PIPELINE.some((s) => s.name === '__test_step' && s.order === 35));
  const before = TURN_PIPELINE.length;
  registerTurnStep('__test_step', 36, () => { calls += 10; });
  assert.equal(TURN_PIPELINE.length, before, '同名步骤应替换而非重复');
  const step = TURN_PIPELINE.find((s) => s.name === '__test_step');
  assert.equal(step.order, 36);
  step.run();
  assert.equal(calls, 10);
});

test('新增存档版本可注册迁移函数', () => {
  registerSaveMigration(0, (data) => ({ ...data, version: 1, migratedFromZero: true }));
  const game = createInitialState({ seed: 5 });
  const legacy = JSON.parse(serializeGame(game));
  legacy.version = 0;
  const loaded = deserializeGame(JSON.stringify(legacy));
  // 0 → 1（本测试注册）之后还要接着走 1 → 2 → 3 的内置迁移，链式迁移必须一路升到当前版本。
  assert.equal(loaded.version, SAVE_VERSION);
  assert.equal(loaded.migratedFromZero, true);
  assert.equal(loaded.turn, 1);
  assert.deepEqual(loaded.discoveries, { policy: ['governance'], culture: ['c_writing'], tech: ['farming'] });
  assert.equal('team' in loaded, false, 'v3 不再有 team');
});
