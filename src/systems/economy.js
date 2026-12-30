import { clamp, round1 } from '../core/util.js';
import { TERRAINS } from '../content/world.js';
import { computeModifiers, getStandingPolicyCost, getPlayerPolity } from './effects.js';

export const SEASON_FOOD_MULT = [0.55, 0.95, 1.85, 0.55];
export const TAX_MULT = [0.7, 1.0, 1.35];
export const TAX_NAMES = ['轻赋', '常赋', '重敛'];
export const ARMY_UPKEEP_PER_1000 = 2.0;

export function taxMultiplier(player) {
  return TAX_MULT[clamp(player.taxRate ?? 1, 0, 2)];
}

export function armyUpkeep(game) {
  const player = getPlayerPolity(game);
  return (Math.max(0, player.troops) / 1000) * ARMY_UPKEEP_PER_1000;
}

export function activeProjectCosts(game) {
  return game.projects
    .filter((p) => p.status === 'active')
    .reduce((sum, p) => sum + (p.costPerTurn || 0), 0);
}

/**
 * 当前季节结束时可预期的财政与粮秣。执行项目本身另由项目阶段扣费，
 * 但这里把项目成本一并列入，便于玩家在结束本季前看清全貌。
 */
export function computeEconomy(game) {
  const player = getPlayerPolity(game);
  const mods = computeModifiers(game);
  const regions = Object.values(game.regions).filter((r) => r.ownerId === player.id);
  const taxMult = taxMultiplier(player);

  let landTax = 0;
  let trade = 0;
  const regionLines = [];
  for (const region of regions) {
    const pop = Math.max(0.1, region.pop);
    const effective = region.rebellion ? 0.15 : 1;
    const devFactor = 0.55 + region.development / 200;
    const orderFactor = 0.55 + region.order / 220;
    const autonomyShare = 1 - (region.autonomy / 100) * 0.6;
    const terra = TERRAINS[region.terrain] || { food: 1, commerce: 1, defense: 1 };
    const land = pop * 4.0 * devFactor * orderFactor * autonomyShare * effective;
    const commerce = pop * 1.2 * (region.commerce / 100) * (0.6 + region.development / 150)
      * autonomyShare * terra.commerce * effective;
    landTax += land;
    trade += commerce;
    regionLines.push({ regionId: region.id, name: region.name, land, trade: commerce, population: pop });
  }
  landTax = landTax * taxMult * (1 + mods.taxBonus);
  trade = trade * (1 + mods.tradeBonus);
  const techRevenue = mods.techRevenueBase * (1 + mods.diffusionRevenueBonus);
  const incomeTotal = landTax + trade + techRevenue;

  const courtBase = 6 + 0.5 * Math.max(0, regions.length - 1);
  const upkeepDiscount = clamp(mods.upkeepDiscount || 0, 0, 0.6);
  const standingOrgs = getStandingPolicyCost(game) * (1 - upkeepDiscount);
  const projects = activeProjectCosts(game);
  const army = armyUpkeep(game) * (1 - upkeepDiscount);
  const expenseTotal = courtBase + standingOrgs + projects + army;

  const seasonMult = SEASON_FOOD_MULT[game.season];
  let production = 0;
  let consumption = 0;
  for (const region of regions) {
    const pop = Math.max(0.1, region.pop);
    const terra = TERRAINS[region.terrain] || { food: 1, commerce: 1, defense: 1 };
    const devFactor = 0.6 + region.development / 120;
    const orderFactor = 0.6 + region.order / 250;
    const effective = region.rebellion ? 0.5 : 1;
    production += pop * 8.0 * terra.food * devFactor * orderFactor * effective;
    consumption += pop * 5.5;
  }
  production *= seasonMult * (1 + mods.foodBonus);
  consumption += (Math.max(0, player.troops) / 1000) * 1.2;
  const balance = production - consumption;
  const afterGrain = player.grain + balance;
  let shortfall = 0;
  if (afterGrain < 0) shortfall = -afterGrain;
  const relief = Math.min(shortfall, Math.max(0, mods.famineRelief));
  const famine = Math.max(0, shortfall - relief);

  return {
    season: game.season,
    seasonMult,
    income: {
      landTax,
      trade,
      techRevenue,
      total: incomeTotal,
      lines: [
        { key: 'landTax', label: '田赋', value: landTax },
        { key: 'trade', label: '商贸', value: trade },
        { key: 'techRevenue', label: '技术红利', value: techRevenue },
      ],
      regions: regionLines,
    },
    expenses: {
      courtBase,
      standingOrgs,
      projects,
      army,
      total: expenseTotal,
      lines: [
        { key: 'courtBase', label: '朝廷常费', value: courtBase },
        { key: 'standingOrgs', label: '在行官署维护', value: standingOrgs },
        { key: 'projects', label: '在办项目', value: projects },
        { key: 'army', label: '军饷', value: army },
      ],
    },
    net: incomeTotal - expenseTotal,
    grain: {
      production,
      consumption,
      balance,
      stock: player.grain,
      after: afterGrain,
      shortfall,
      relief,
      famine,
      afterClamped: Math.max(0, afterGrain),
    },
    mods,
    taxMult,
    pop: regions.reduce((sum, r) => sum + r.pop, 0),
    regionCount: regions.length,
  };
}
