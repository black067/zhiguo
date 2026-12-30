// 可复现的种子随机数。核心结算不依赖随机数，只有事件与 AI 平局使用。

export function seedState(seed) {
  let h = 2166136261;
  const text = String(seed ?? 'zhiguo');
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 2246822507);
  h ^= h >>> 13;
  return (h >>> 0) || 0x9e3779b9;
}

export function nextRandom(game) {
  let x = game.rngState | 0;
  if (x === 0) x = 0x9e3779b9;
  x ^= x << 13;
  x ^= x >>> 17;
  x ^= x << 5;
  game.rngState = x >>> 0;
  return (x >>> 0) / 4294967296;
}

export function randomInt(game, min, max) {
  return min + Math.floor(nextRandom(game) * (max - min + 1));
}

export function randomPick(game, list) {
  return list[Math.floor(nextRandom(game) * list.length)];
}
