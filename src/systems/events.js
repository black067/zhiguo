import { nextRandom } from '../core/rng.js';
import { EVENTS } from '../content/events.js';
import { computeModifiers } from './effects.js';
import { addLog } from './state.js';

/**
 * 事件阶段。事件是内容包里的定义：when / chance / apply。
 * 所有随机都走 game.rngState，因此相同存档与操作序列可复现。
 */
export function runEvents(game, ctx) {
  const report = ctx.report;
  ctx.mods = computeModifiers(game);
  ctx.next = () => nextRandom(game);
  game.flags.eventCooldowns = game.flags.eventCooldowns || {};
  const eligible = [];
  for (const event of EVENTS) {
    const until = game.flags.eventCooldowns[event.id] || 0;
    if (game.turn < until) continue;
    if (event.when && !event.when(game, ctx)) continue;
    eligible.push(event);
  }
  // 洗牌，避免事件表顺序造成固定偏好。
  for (let i = eligible.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRandom(game) * (i + 1));
    [eligible[i], eligible[j]] = [eligible[j], eligible[i]];
  }
  let fired = 0;
  for (const event of eligible) {
    const chance = typeof event.chance === 'function' ? event.chance(game, ctx) : (event.chance ?? 0);
    if (nextRandom(game) >= chance) continue;
    const text = event.apply(game, ctx) || '';
    if (text) {
      game.flags.eventCooldowns[event.id] = game.turn + (event.cooldown || 0);
      addLog(game, event.category || '异动', event.title, text);
      report.line('events', `${event.title}：${text}`, { important: true });
      fired += 1;
    }
    if (fired >= 2) break;
  }
}
