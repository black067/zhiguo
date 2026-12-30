import { clamp } from '../core/util.js';
import { computeModifiers, getPlayerPolity } from './effects.js';

export function playerBaseQuality(game, { defending = false } = {}) {
  const player = getPlayerPolity(game);
  const mods = computeModifiers(game);
  let q = 1 + mods.armyStrength + (defending ? mods.defenseBonus : 0);
  if (player.factions.military >= 65) q += 0.05;
  else if (player.factions.military <= 35) q -= 0.12;
  if (player.grain < 15) q -= 0.1;
  if (player.form === 'stratocracy') q += 0.06;
  return q;
}

export function campaignModifier(campaign) {
  if (!campaign?.meta?.military) return 0;
  const { quality, deviation } = campaign.meta.military;
  return clamp((quality - 55) / 220, -0.12, 0.18) - deviation / 450;
}

/** 玩家在战场上的有效力量；没有征伐官署时只以守备力量迎战。 */
export function playerFieldStrength(game, { defending = false, campaign = null } = {}) {
  const player = getPlayerPolity(game);
  const q = playerBaseQuality(game, { defending });
  let strength = player.troops * q;
  if (campaign) strength *= 1 + campaignModifier(campaign);
  else strength *= 0.8;
  return Math.max(1, strength);
}

export function playerDiplomaticPower(game) {
  const player = getPlayerPolity(game);
  const q = playerBaseQuality(game, { defending: false });
  return Math.max(1, player.troops * q);
}

export function aiQuality(game, polity, { defending = false } = {}) {
  const traits = polity.traits || {};
  const regions = Object.values(game.regions).filter((r) => r.ownerId === polity.id);
  const avgDev = regions.length ? regions.reduce((sum, r) => sum + r.development, 0) / regions.length : 20;
  let q = 0.9 + (traits.aggression || 0) * 0.14 + (defending ? 0.12 : 0) + avgDev / 500;
  if (polity.form === 'stratocracy') q += 0.14;
  if (polity.form === 'federation' || polity.form === 'republic') q -= 0.03;
  return clamp(q, 0.6, 1.6);
}

export function aiStrength(game, polity, opts = {}) {
  return Math.max(1, (polity.troops || 0) * aiQuality(game, polity, opts));
}
