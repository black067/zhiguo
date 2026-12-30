// 事件包：when(game, ctx) 判断是否可能发生，chance(game, ctx) 给出触发概率，
// apply(game, ctx) 只修改状态并返回一句可读的结果。新增事件只需在此追加，
// 或在独立内容包中导出并注册。引擎的随机数状态随存档保存，可复现。

function playerRegions(game) {
  return Object.values(game.regions).filter((r) => r.ownerId === game.playerId);
}

// 扩充事件共用的本地辅助：只读写已确知的字段，所有数值经 clamp 与取整，避免 NaN/越界。
function round1(value) {
  return Math.round(value * 10) / 10;
}

function round2(value) {
  return Math.round(value * 100) / 100;
}

function clampNumber(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function finiteOr(value, fallback) {
  return Number.isFinite(value) ? value : fallback;
}

function playerOf(game) {
  return game.polities[game.playerId];
}

function modsOf(ctx) {
  return ctx?.mods || {};
}

function regionOrder(region, delta) {
  region.order = clampNumber(round1(finiteOr(region.order, 50) + delta), 0, 100);
}

function regionBelonging(region, delta) {
  region.belonging = clampNumber(round1(finiteOr(region.belonging, 50) + delta), 0, 100);
}

function regionPop(region, delta) {
  region.pop = Math.max(0.3, round2(finiteOr(region.pop, 0.3) + delta));
}

function shiftFactionSupport(game, key, delta) {
  const player = playerOf(game);
  if (!player || !player.factions || !(key in player.factions)) return 0;
  const before = finiteOr(player.factions[key], 50);
  player.factions[key] = clampNumber(before + delta, 0, 100);
  return player.factions[key] - before;
}

function shiftLegitimacy(game, delta) {
  const player = playerOf(game);
  if (!player) return 0;
  const before = finiteOr(player.legitimacy, 50);
  player.legitimacy = clampNumber(before + delta, 0, 100);
  return player.legitimacy - before;
}

function shiftTreasury(game, delta) {
  const player = playerOf(game);
  if (!player) return 0;
  const before = finiteOr(player.treasury, 0);
  player.treasury = Math.max(0, round1(before + delta));
  return player.treasury - before;
}

function shiftGrain(game, delta) {
  const player = playerOf(game);
  if (!player) return 0;
  const before = finiteOr(player.grain, 0);
  player.grain = Math.max(0, round1(before + delta));
  return player.grain - before;
}

function adjustRelation(game, otherId, delta) {
  const mine = game.relations?.[game.playerId];
  if (!mine || !otherId) return;
  const value = clampNumber(round1(finiteOr(mine[otherId], 0) + delta), -100, 100);
  mine[otherId] = value;
  if (game.relations[otherId]) game.relations[otherId][game.playerId] = value;
}

function relationWith(game, polityId) {
  return finiteOr(game.relations?.[game.playerId]?.[polityId], 0);
}

function friendlyRivals(game, minRelation) {
  return Object.values(game.polities || {})
    .filter((p) => p.alive && p.id !== game.playerId && relationWith(game, p.id) >= minRelation)
    .sort((a, b) => relationWith(game, b.id) - relationWith(game, a.id));
}

function coastalRegions(game) {
  return playerRegions(game).filter((r) => r.terrain === 'coast' || r.terrain === 'island' || r.sea);
}

function borderRegions(game) {
  return playerRegions(game).filter((r) => (r.neighbors || []).some((id) => {
    const neighbor = game.regions[id];
    return neighbor && neighbor.ownerId !== game.playerId;
  }));
}

function ideaInEffect(game, id) {
  return game.ideas?.[id]?.status === 'active';
}

function usesTaxFarm(game) {
  if (playerOf(game).taxRate === 2) return true;
  return Object.values(game.ideas || {}).some((state) => state
    && (state.status === 'active' || state.status === 'astray')
    && state.org?.structure === 'franchise');
}

function hasCraftTech(game) {
  return ['zhongli', 'shuilun', 'zaozhi', 'huozi', 'jiaotan'].some(
    (id) => game.techs?.[id]?.conversion?.status === 'done',
  );
}

function examInUse(game) {
  return ideaInEffect(game, 'keju') || ideaInEffect(game, 'kaoke')
    || (game.unlocks?.selections || []).includes('exam');
}

export const EVENTS = [
  {
    id: 'harvest_fortune',
    title: '年成',
    category: '民生',
    cooldown: 4,
    when(game) {
      return game.season === 2 && playerRegions(game).length > 0;
    },
    chance() { return 0.42; },
    apply(game, ctx) {
      const sign = ctx.next() < 0.58 ? 1 : -1;
      const basis = Math.max(8, (ctx.economy?.grain?.production || 40) * 0.1);
      const delta = Math.round(basis * sign);
      const player = game.polities[game.playerId];
      player.grain = Math.max(0, Math.round((player.grain + delta) * 10) / 10);
      return sign > 0
        ? `秋成丰稔，场圃多收，仓廪增粮约 ${delta} 石。`
        : `秋雨失时，收成减损，仓廪少粮约 ${Math.abs(delta)} 石。`;
    },
  },
  {
    id: 'plague',
    title: '疫病',
    category: '民生',
    cooldown: 12,
    when(game) {
      return game.turn > 4 && playerRegions(game).length > 0;
    },
    chance(game, ctx) {
      return Math.max(0.006, 0.035 - (ctx.mods.healthBonus || 0) * 0.035);
    },
    apply(game, ctx) {
      const regions = playerRegions(game).sort((a, b) => b.pop - a.pop);
      const pick = regions.slice(0, Math.min(regions.length, 1 + Math.floor(ctx.next() * 2)));
      const rate = Math.max(0.004, 0.022 - (ctx.mods.healthBonus || 0) * 0.018);
      let lost = 0;
      for (const region of pick) {
        const before = region.pop;
        region.pop = Math.max(0.3, Math.round(region.pop * (1 - rate) * 100) / 100);
        region.order = Math.max(0, Math.round((region.order - 3) * 10) / 10);
        lost += before - region.pop;
      }
      return `时疫流行于${pick.map((r) => r.name).join('、')}，折损人口约 ${lost.toFixed(2)} 万，地方秩序受损。`;
    },
  },
  {
    id: 'border_unrest',
    title: '边地不靖',
    category: '地方',
    cooldown: 5,
    when(game) {
      return playerRegions(game).some((r) => r.belonging < 38 || r.order < 50);
    },
    chance() { return 0.22; },
    apply(game, ctx) {
      const list = playerRegions(game).sort((a, b) => (a.belonging - a.order) - (b.belonging - b.order));
      const region = list[0];
      region.order = Math.max(5, Math.round((region.order - 3.5) * 10) / 10);
      const player = game.polities[game.playerId];
      player.legitimacy = Math.max(0, Math.round((player.legitimacy - 1) * 10) / 10);
      return `${region.name}有新附之民抗纳赋役、聚众抗官；地方秩序再降，朝廷体面受损。`;
    },
  },
  {
    id: 'caravan_gift',
    title: '商旅献礼',
    category: '邦交',
    cooldown: 6,
    when(game) {
      return game.turn > 3 && playerRegions(game).length > 0;
    },
    chance(game, ctx) {
      return Math.min(0.16, 0.05 + (ctx.mods.tradeBonus || 0) * 0.2);
    },
    apply(game) {
      const player = game.polities[game.playerId];
      const regions = playerRegions(game);
      const gain = 8 + regions.length * 3;
      player.treasury = Math.round((player.treasury + gain) * 10) / 10;
      return `行商慕河岐市易之利，献珍货与关市之资折金 ${gain}，府库稍丰。`;
    },
  },
  {
    id: 'refugee_influx',
    title: '流民来归',
    category: '地方',
    cooldown: 6,
    when(game, ctx) {
      const regions = playerRegions(game);
      return regions.length > 0
        && regions.every((r) => r.order >= 58)
        && game.polities[game.playerId].grain > 160;
    },
    chance() { return 0.13; },
    apply(game, ctx) {
      const regions = playerRegions(game);
      const incoming = 0.3 + Math.round(ctx.next() * 3) / 10;
      const total = regions.reduce((sum, r) => sum + r.pop, 0);
      for (const region of regions) {
        region.pop = Math.round((region.pop + (region.pop / total) * incoming) * 100) / 100;
      }
      return `邻邦不安，流民 ${incoming.toFixed(1)} 万口来归，散入田里。`;
    },
  },

  // ===== 扩充事件（36 条）：主题取自 docs/research 七份档案，按“真实历史经验—在地化叙事”改编 =====

  {
    id: 'summer_drought',
    title: '旱魃为虐',
    category: '民生',
    cooldown: 8,
    when(game) {
      return game.season === 1 && game.turn >= 3 && playerRegions(game).length > 0
        && finiteOr(playerOf(game).grain, 0) > 160;
    },
    chance() { return 0.12; },
    apply(game, ctx) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const dry = regions.filter((r) => ['plains', 'steppe', 'hills'].includes(r.terrain));
      const region = (dry.length ? dry : regions).sort((a, b) => b.pop - a.pop)[0];
      const relief = clampNumber((modsOf(ctx).famineRelief || 0) / 40, 0, 0.5);
      const loss = Math.max(8, Math.round((18 + Math.min(4, regions.length) * 2) * (1 - relief)));
      shiftGrain(game, -loss);
      regionOrder(region, -2);
      regionBelonging(region, -1);
      shiftFactionSupport(game, 'commoners', -1);
      return relief > 0.05
        ? `入夏不雨，${region.name}田土龟裂，禾苗半槁，仓廪减粮约 ${loss} 石；常平仓开仓出粜，灾民赖以稍安，未至流散。`
        : `入夏不雨，${region.name}田土龟裂，禾苗半槁，仓廪减粮约 ${loss} 石；井泉多竭，乡民争水，禾稼失时，民力为之大耗。`;
    },
    basis: '据研究档案 02 第14条「常平仓与义仓」、档案 04「都江堰」岁修失时致灾改编',
  },

  {
    id: 'autumn_flood',
    title: '河决堤坏',
    category: '民生',
    cooldown: 10,
    when(game) {
      return game.season === 2 && game.turn >= 3
        && finiteOr(playerOf(game).grain, 0) > 160
        && playerRegions(game).some((r) => ['plains', 'lake', 'wetland', 'coast'].includes(r.terrain));
    },
    chance() { return 0.1; },
    apply(game, ctx) {
      const wet = playerRegions(game).filter((r) => ['plains', 'lake', 'wetland', 'coast'].includes(r.terrain));
      if (!wet.length) return '';
      const region = wet.sort((a, b) => b.pop - a.pop)[0];
      const relief = clampNumber((modsOf(ctx).famineRelief || 0) / 40, 0, 0.5);
      const loss = Math.max(10, Math.round((21 + Math.min(4, playerRegions(game).length) * 1.5) * (1 - relief)));
      shiftGrain(game, -loss);
      regionOrder(region, -2);
      regionBelonging(region, -1);
      shiftFactionSupport(game, 'commoners', -1);
      return relief > 0.05
        ? `秋汛暴涨，${region.name}堤堰溃决，淹毁禾稼庐舍，仓廪减粮约 ${loss} 石；官府开仓赈给，设粥厂以食饥民，流民稍得糊口。`
        : `秋汛暴涨，${region.name}堤堰溃决，淹毁禾稼庐舍，仓廪减粮约 ${loss} 石；官府征夫堵口，饥民扶老携幼，流散于道，鬻子求生。`;
    },
    basis: '据研究档案 04「都江堰」岁修与「吴哥水利城市」淤塞失修、档案 02 第51条苏伊士徭役改编',
  },

  {
    id: 'locust_swarm',
    title: '蝗蝻蔽野',
    category: '民生',
    cooldown: 10,
    when(game) {
      return game.season === 2 && game.turn >= 3
        && finiteOr(playerOf(game).grain, 0) > 140
        && playerRegions(game).some((r) => ['plains', 'steppe', 'hills', 'oasis'].includes(r.terrain));
    },
    chance() { return 0.08; },
    apply(game, ctx) {
      const fields = playerRegions(game).filter((r) => ['plains', 'steppe', 'hills', 'oasis'].includes(r.terrain));
      if (!fields.length) return '';
      const region = fields.sort((a, b) => b.pop - a.pop)[0];
      const loss = 10 + Math.min(4, Math.round(ctx.next() * 3)) + (region.terrain === 'plains' ? 4 : 0);
      shiftGrain(game, -loss);
      regionOrder(region, -1);
      shiftFactionSupport(game, 'commoners', -1);
      return `蝗蝻自${region.name}东来，蔽日如云，所过禾黍啮尽，仓廪减粮约 ${loss} 石；乡民鸣锣驱蝗，掘沟焚卵，犹不能止。`;
    },
    basis: '据研究档案 02 第14条常平备荒、第47条谷物法所载粮价冲击与档案 04 农桑诸条改编',
  },

  {
    id: 'grain_price',
    title: '粮价腾贵',
    category: '民生',
    cooldown: 8,
    when(game) {
      return game.turn >= 3 && playerRegions(game).length > 0
        && (game.season === 0 || game.season === 3)
        && finiteOr(playerOf(game).grain, 0) < 90;
    },
    chance() { return 0.14; },
    apply(game, ctx) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const region = regions.sort((a, b) => b.pop - a.pop)[0];
      const relief = (modsOf(ctx).famineRelief || 0) > 0 || ideaInEffect(game, 'changping');
      const cost = relief ? 5 : 10;
      shiftTreasury(game, -cost);
      shiftFactionSupport(game, 'commoners', relief ? -1 : -2);
      regionOrder(region, -1);
      return relief
        ? `青黄不接，粮商囤粟闭粜，米价日腾；常平仓开仓平粜以抑市价，费金 ${cost}，市价稍平，闾里怨声渐息。`
        : `青黄不接，粮商囤粟闭粜，米价日腾；官府括金 ${cost} 平粜赈急，然仓储已薄，小民艰食，闾里犹有怨声。`;
    },
    basis: '据研究档案 02 第48条「奥斯曼市场监察与限价」、第14条常平仓与第47条《谷物法》改编',
  },

  {
    id: 'coin_disorder',
    title: '钱法败坏',
    category: '异动',
    cooldown: 12,
    when(game) {
      return game.turn >= 6 && playerRegions(game).length > 0 && finiteOr(playerOf(game).treasury, 0) < 60;
    },
    chance() { return 0.1; },
    apply(game, ctx) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const region = regions.sort((a, b) => b.commerce - a.commerce)[0];
      const gain = 8 + Math.min(4, Math.round(ctx.next() * 4));
      shiftTreasury(game, gain);
      regionOrder(region, -1);
      shiftFactionSupport(game, 'commoners', -2);
      shiftFactionSupport(game, 'nobles', -1);
      shiftLegitimacy(game, -1);
      return `府库告竭，铸局减铜增铅以充用，得铸息 ${gain} 金；恶钱充斥${region.name}市肆，物价腾踊，商民拒用，钱法大坏。`;
    },
    basis: '据研究档案 02 第29条「罗马货币贬值」、第27条元明纸币与第26条交子改编',
  },

  {
    id: 'quarantine_success',
    title: '防疫得法',
    category: '民生',
    cooldown: 10,
    when(game, ctx) {
      return game.turn >= 5 && playerRegions(game).length > 0 && (modsOf(ctx).healthBonus || 0) > 0.02;
    },
    chance() { return 0.1; },
    apply(game, ctx) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const region = regions.sort((a, b) => b.pop - a.pop)[0];
      const cost = 6;
      shiftTreasury(game, -cost);
      regionOrder(region, 1);
      shiftFactionSupport(game, 'commoners', 1);
      shiftLegitimacy(game, 1);
      return `春疫初起，${region.name}医官分设病坊，检验舟车、隔离患者，未致流播；费金 ${cost}，民用稍安，邻邑亦无传染。`;
    },
    basis: '据研究档案 04「检疫」〔E04〕「公共卫生与城市排水」〔E06〕与「医院」〔E05〕改编',
  },

  {
    id: 'famine_riot',
    title: '饥民抢米',
    category: '地方',
    cooldown: 6,
    when(game) {
      return game.turn >= 3 && finiteOr(playerOf(game).grain, 0) < 55
        && playerRegions(game).some((r) => finiteOr(r.order, 50) < 66);
    },
    chance() { return 0.16; },
    apply(game) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const region = regions.sort((a, b) => a.order - b.order)[0];
      const loss = 10;
      shiftGrain(game, -loss);
      regionOrder(region, -3);
      regionBelonging(region, -1);
      shiftFactionSupport(game, 'commoners', -1);
      shiftLegitimacy(game, -1);
      return `仓廪维艰，${region.name}饥民数百啸聚，抢米焚仓，减粮约 ${loss} 石；官府遣役弹压，锁拿首恶，闾巷怨声载道。`;
    },
    basis: '据研究档案 02 第20条英国1381年人头税起义、第49条济贫法与档案 01 粮政诸条改编',
  },

  {
    id: 'guild_petition',
    title: '行会罢市',
    category: '地方',
    cooldown: 10,
    when(game) {
      return game.turn >= 5
        && playerRegions(game).some((r) => finiteOr(r.commerce, 0) >= 24 && finiteOr(r.development, 0) >= 32);
    },
    chance() { return 0.09; },
    apply(game) {
      const busy = playerRegions(game).filter((r) => finiteOr(r.commerce, 0) >= 24 && finiteOr(r.development, 0) >= 32);
      if (!busy.length) return '';
      const region = busy.sort((a, b) => b.commerce - a.commerce)[0];
      const cost = 6;
      shiftTreasury(game, -cost);
      regionOrder(region, -2);
      shiftFactionSupport(game, 'commoners', 1);
      shiftFactionSupport(game, 'nobles', -1);
      return `${region.name}行会以加派扰市、课税不均，闭肆罢市，要求减征；官府允减课金 ${cost}，市面方复，工匠犹怀怨望。`;
    },
    basis: '据研究档案 02 第39条「欧洲手工业行会」、第40条会馆公所与档案 06 A11 行会学徒改编',
  },

  {
    id: 'colony_unrest',
    title: '新附之变',
    category: '地方',
    cooldown: 10,
    when(game) {
      return game.turn >= 6
        && playerRegions(game).some((r) => finiteOr(r.autonomy, 0) >= 20 && finiteOr(r.belonging, 50) < 68);
    },
    chance() { return 0.11; },
    apply(game) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const hot = regions.filter((r) => finiteOr(r.autonomy, 0) >= 20)
        .sort((a, b) => finiteOr(a.belonging, 50) - finiteOr(b.belonging, 50));
      const region = hot[0] || regions.slice().sort((a, b) => b.pop - a.pop)[0];
      const cost = 6;
      shiftTreasury(game, -cost);
      regionOrder(region, -3);
      regionBelonging(region, -2);
      shiftLegitimacy(game, -1);
      return `新附之民不服编户，${region.name}豪酋聚众抗赋，焚官廨、拒粮差；官府发兵讨捕，费金 ${cost}，地方为之震荡。`;
    },
    basis: '据研究档案 03 第13条印度1857年起义、第27条间接统治与档案 07 第9条马吉马吉起义、第40条改编',
  },

  {
    id: 'city_fire',
    title: '坊市火灾',
    category: '异动',
    cooldown: 12,
    when(game) {
      return game.turn >= 4
        && playerRegions(game).some((r) => finiteOr(r.pop, 0) >= 8 && finiteOr(r.development, 0) >= 28);
    },
    chance() { return 0.07; },
    apply(game) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const region = regions.filter((r) => finiteOr(r.pop, 0) >= 8).sort((a, b) => b.pop - a.pop)[0] || regions[0];
      const dead = Math.min(0.3, round2(finiteOr(region.pop, 1) * 0.012));
      const cost = 8;
      regionPop(region, -dead);
      shiftTreasury(game, -cost);
      regionOrder(region, -2);
      shiftFactionSupport(game, 'commoners', -1);
      return `${region.name}坊市夜火，延烧数百家，仓廪庐舍俱烬，折损人口约 ${dead.toFixed(2)} 万；官府发金 ${cost} 赈恤，灾民露宿街头，待哺者众。`;
    },
    basis: '据研究档案 01 第41条「罗马营造官、粮政与夜警」与档案 04 公共消防诸条改编',
  },

  {
    id: 'land_survey',
    title: '清丈田亩',
    category: '地方',
    cooldown: 10,
    when(game) {
      return game.turn >= 6 && playerRegions(game).length > 0
        && (playerRegions(game).some((r) => finiteOr(r.autonomy, 0) >= 10)
          || ideaInEffect(game, 'shoutian') || ideaInEffect(game, 'bianhu'));
    },
    chance() { return 0.09; },
    apply(game, ctx) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const surveyed = regions.filter((r) => finiteOr(r.autonomy, 0) >= 10)
        .sort((a, b) => finiteOr(b.autonomy, 0) - finiteOr(a.autonomy, 0));
      const region = surveyed[0] || regions.slice().sort((a, b) => b.pop - a.pop)[0];
      const gain = 8 + Math.min(4, Math.round(ctx.next() * 4));
      shiftTreasury(game, gain);
      regionOrder(region, -2);
      shiftFactionSupport(game, 'nobles', -2);
      shiftLegitimacy(game, 1);
      return `朝廷遣使清丈${region.name}田亩，括出隐田，追补赋金 ${gain}；豪右鼓噪抗官，聚众焚册，乡里由是不宁，清丈几于中辍。`;
    },
    basis: '据研究档案 01 第21条莫卧儿扎布特土地清丈、第25条黄册鱼鳞图册与档案 02 第3条一条鞭法改编',
  },

  {
    id: 'water_fight',
    title: '争水械斗',
    category: '地方',
    cooldown: 10,
    when(game) {
      return game.turn >= 5 && finiteOr(playerOf(game).grain, 0) > 130
        && playerRegions(game).some((r) => ['plains', 'lake', 'wetland', 'hills'].includes(r.terrain));
    },
    chance() { return 0.07; },
    apply(game) {
      const wet = playerRegions(game).filter((r) => ['plains', 'lake', 'wetland', 'hills'].includes(r.terrain));
      if (!wet.length) return '';
      const region = wet.sort((a, b) => b.pop - a.pop)[0];
      const loss = 10;
      shiftGrain(game, -loss);
      regionOrder(region, -2);
      shiftFactionSupport(game, 'commoners', -1);
      return `天旱争水，${region.name}上下游两村为渠堰械斗，伤十余人，禾稼践毁，减粮约 ${loss} 石；官府立约分水，讼端未已。`;
    },
    basis: '据研究档案 04「都江堰」「坎儿井」水权与岁修、档案 07 第33条吴哥水利城市改编',
  },

  {
    id: 'autumn_festival',
    title: '秋社报赛',
    category: '地方',
    cooldown: 8,
    when(game) {
      const regions = playerRegions(game);
      return game.season === 2 && game.turn >= 5 && regions.length > 0
        && regions.every((r) => finiteOr(r.order, 0) >= 55);
    },
    chance() { return 0.14; },
    apply(game) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const region = regions.sort((a, b) => b.pop - a.pop)[0];
      const cost = 5;
      shiftTreasury(game, -cost);
      regionOrder(region, 2);
      regionBelonging(region, 1);
      shiftFactionSupport(game, 'commoners', 1);
      shiftLegitimacy(game, 1);
      return `秋社报赛，${region.name}乡饮酒礼，老幼聚于社坛，弦歌竞日；官府助祭金 ${cost}，尊老劝农，人情为之归厚，闾里雍睦。`;
    },
    basis: '据研究档案 05 第49条法国大革命节庆与公民宗教、第39条乡约宣讲改编',
  },

  {
    id: 'shipwreck_loss',
    title: '商船失事',
    category: '异动',
    cooldown: 10,
    when(game) {
      return game.turn >= 5 && coastalRegions(game).length > 0;
    },
    chance() { return 0.08; },
    apply(game, ctx) {
      const ports = coastalRegions(game);
      if (!ports.length) return '';
      const region = ports.sort((a, b) => b.commerce - a.commerce)[0];
      const loss = 8 + Math.min(4, Math.round(ctx.next() * 4));
      shiftTreasury(game, -loss);
      regionOrder(region, -1);
      shiftFactionSupport(game, 'nobles', -1);
      shiftFactionSupport(game, 'commoners', -1);
      return `商船自${region.name}出洋，遇飓风沉没，货值金 ${loss} 尽失，船主破产，债家牵连；市舶为之萧然，海贾裹足。`;
    },
    basis: '据研究档案 02 第34条「海上保险」、第43条马尼拉大帆船与档案 07 第59条季风贸易改编',
  },

  {
    id: 'workshop_disaster',
    title: '工坊失火',
    category: '异动',
    cooldown: 12,
    when(game) {
      return game.turn >= 5 && playerRegions(game).some((r) => finiteOr(r.development, 0) >= 32);
    },
    chance() { return 0.07; },
    apply(game) {
      const active = playerRegions(game).filter((r) => finiteOr(r.development, 0) >= 32);
      if (!active.length) return '';
      const region = active.sort((a, b) => b.development - a.development)[0];
      const cost = 10;
      shiftTreasury(game, -cost);
      regionOrder(region, -1);
      shiftFactionSupport(game, 'commoners', -1);
      shiftFactionSupport(game, 'nobles', -1);
      return `官营工坊夜火，图籍器械尽焚，老匠数人殉身，绝艺由此失传；${region.name}官府修复，费金 ${cost}，匠户星散。`;
    },
    basis: '据研究档案 04「水运仪象台」图说失传与档案 05 第48条贝宁宫廷工匠行会、档案 02 第39条行会改编',
  },

  {
    id: 'bonded_revolt',
    title: '部曲逃奴',
    category: '异动',
    cooldown: 12,
    when(game) {
      return game.turn >= 9 && playerRegions(game).length > 0
        && finiteOr(playerOf(game).factions?.nobles, 50) >= 50;
    },
    chance() { return 0.07; },
    apply(game) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const region = regions.sort((a, b) => b.pop - a.pop)[0];
      const cost = 6;
      shiftTreasury(game, -cost);
      regionOrder(region, -2);
      shiftFactionSupport(game, 'nobles', -2);
      shiftFactionSupport(game, 'commoners', 1);
      return `${region.name}豪家部曲不堪驱役，逃入山林聚众据险；朝中释奴之议复起，勋贵怏怏，官府费金 ${cost} 缉抚。`;
    },
    basis: '据研究档案 02 第57条英国1833年废奴赔偿、档案 07 第20条逃奴堡与第58条契约劳工改编',
  },

  {
    id: 'epidemic_rumor',
    title: '疫鬼讹言',
    category: '异动',
    cooldown: 10,
    when(game, ctx) {
      return game.turn >= 6 && playerRegions(game).length > 0 && (modsOf(ctx).healthBonus || 0) < 0.02;
    },
    chance() { return 0.07; },
    apply(game) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const region = regions.sort((a, b) => b.pop - a.pop)[0];
      regionOrder(region, -2);
      shiftFactionSupport(game, 'commoners', -1);
      shiftLegitimacy(game, -1);
      return `历官失闰，讹言晦日疫鬼降于${region.name}，士女争逃，市井一空；巫觋乘机敛财，官府虽禁而不能止。`;
    },
    basis: '据研究档案 05 第57条格里高利历改革与正朔、档案 04「检疫」与档案 02 第48条市场监察改编',
  },

  {
    id: 'granary_embezzle',
    title: '义仓亏空',
    category: '朝堂',
    cooldown: 10,
    when(game) {
      const cp = game.ideas?.changping;
      return game.turn >= 4 && playerRegions(game).length > 0 && finiteOr(playerOf(game).grain, 0) > 130
        && ((cp && (cp.status === 'active' || cp.status === 'astray')) || game.turn >= 8);
    },
    chance() { return 0.07; },
    apply(game, ctx) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const region = regions.sort((a, b) => b.pop - a.pop)[0];
      const loss = 12 + Math.min(4, Math.round(ctx.next() * 4));
      shiftGrain(game, -loss);
      regionOrder(region, -1);
      shiftFactionSupport(game, 'commoners', -1);
      shiftLegitimacy(game, -1);
      return `${region.name}义仓账实不符，仓吏以陈腐之粟充数，私粜官粮；核账亏空约 ${loss} 石，里巷愤怨，仓政为之坏。`;
    },
    basis: '据研究档案 02 第14条「常平仓与义仓」之霉变、侵盗与挪用流弊改编',
  },

  {
    id: 'taxfarmer_excess',
    title: '包税横征',
    category: '朝堂',
    cooldown: 8,
    when(game) {
      return game.turn >= 5 && playerRegions(game).length > 0 && usesTaxFarm(game);
    },
    chance() { return 0.12; },
    apply(game, ctx) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const region = regions.sort((a, b) => a.order - b.order)[0];
      const gain = 6 + Math.min(4, Math.round(ctx.next() * 4));
      shiftTreasury(game, gain);
      regionOrder(region, -2);
      shiftFactionSupport(game, 'commoners', -2);
      shiftLegitimacy(game, -1);
      return `包税之吏横征${region.name}，浮收勒索、折粮为钱，追得金 ${gain} 入官；小民鬻田卖子，怨声载道，逃亡者众，田亩多荒。`;
    },
    basis: '据研究档案 02 第17条罗马包税人、第18条法国总包税所、第19条伊尔蒂扎姆与第24条三饷加派改编',
  },

  {
    id: 'debt_moratorium',
    title: '债负展限',
    category: '朝堂',
    cooldown: 12,
    when(game) {
      return game.turn >= 8 && playerRegions(game).length > 0 && finiteOr(playerOf(game).treasury, 0) < 22;
    },
    chance() { return 0.2; },
    apply(game) {
      if (playerRegions(game).length === 0) return '';
      const gain = 20;
      shiftTreasury(game, gain);
      shiftLegitimacy(game, -2);
      shiftFactionSupport(game, 'nobles', -2);
      shiftFactionSupport(game, 'commoners', -1);
      return `府库如洗，朝廷与债主约期展限、减息缓偿，暂得周转金 ${gain}；债家怨望，朝廷信义大损，民间惶惑。`;
    },
    basis: '据研究档案 02 第22条西班牙帝国财政破产、第23条英国国债与第36条梭伦解负令改编',
  },

  {
    id: 'patent_dispute',
    title: '专营之争',
    category: '朝堂',
    cooldown: 12,
    when(game) {
      return game.turn >= 8 && playerRegions(game).length > 0 && hasCraftTech(game);
    },
    chance() { return 0.07; },
    apply(game) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const region = regions.sort((a, b) => b.development - a.development)[0];
      const cost = 6;
      shiftTreasury(game, -cost);
      shiftFactionSupport(game, 'nobles', -1);
      shiftFactionSupport(game, 'commoners', 1);
      shiftLegitimacy(game, -1);
      return `${region.name}特许之家据水力机磨之利，禁小匠仿造，讼于官；官为断还，偿金 ${cost}，然专利之议自此纷然。`;
    },
    basis: '据研究档案 02 第52条「专利制度：威尼斯1474与英国1624」与第39条行会垄断改编',
  },

  {
    id: 'court_extravagance',
    title: '宫室奢费',
    category: '朝堂',
    cooldown: 8,
    when(game) {
      return game.turn >= 5 && playerRegions(game).length > 0 && finiteOr(playerOf(game).treasury, 0) >= 80;
    },
    chance() { return 0.09; },
    apply(game, ctx) {
      if (playerRegions(game).length === 0) return '';
      const cost = 12 + Math.min(8, Math.round(ctx.next() * 9));
      shiftTreasury(game, -cost);
      shiftFactionSupport(game, 'nobles', 1);
      shiftFactionSupport(game, 'commoners', -1);
      shiftLegitimacy(game, -1);
      return `宫中广修苑囿、采办珍玩，又增内廷乐府，糜费金 ${cost}；赋外加派，闾阎愁叹，言官交章谏阻，中外侧目。`;
    },
    basis: '据研究档案 05 第58条服饰等级法与禁奢令、第49条节庆靡费及档案 02 第24条加派改编',
  },

  {
    id: 'canal_completed',
    title: '新渠告成',
    category: '朝堂',
    cooldown: 12,
    when(game) {
      return game.turn >= 8 && finiteOr(playerOf(game).treasury, 0) >= 25
        && playerRegions(game).some((r) => finiteOr(r.development, 0) >= 38);
    },
    chance() { return 0.08; },
    apply(game) {
      const active = playerRegions(game).filter((r) => finiteOr(r.development, 0) >= 38);
      if (!active.length) return '';
      const region = active.sort((a, b) => b.pop - a.pop)[0];
      const cost = 6;
      shiftTreasury(game, -cost);
      regionOrder(region, 2);
      regionBelonging(region, 1);
      shiftFactionSupport(game, 'commoners', 1);
      shiftLegitimacy(game, 1);
      return `${region.name}新渠告成，舟楫直达，溉田千顷，商旅称便；官府会办酒犒工，费金 ${cost}，父老颂声载道，行旅为之辐辏。`;
    },
    basis: '据研究档案 02 第50条伊利运河、第51条苏伊士运河、档案 04 第B03条罗马引水渠与第H03条大运河改编',
  },

  {
    id: 'army_arrears',
    title: '欠饷哗变',
    category: '军事',
    cooldown: 8,
    when(game) {
      return game.turn >= 4 && playerRegions(game).length > 0
        && finiteOr(playerOf(game).treasury, 0) < 28 && finiteOr(playerOf(game).troops, 0) >= 1500;
    },
    chance() { return 0.13; },
    apply(game) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const region = regions.sort((a, b) => b.pop - a.pop)[0];
      const cost = 6;
      shiftTreasury(game, -cost);
      regionOrder(region, -1);
      shiftFactionSupport(game, 'military', -2);
      shiftLegitimacy(game, -2);
      return `营兵数月不得饷，鼓噪于${region.name}营门，殴伤粮吏；官府括金 ${cost} 补发，军心稍定而怨望未消，他将闻之亦怀异志。`;
    },
    basis: '据研究档案 02 第22条西班牙财政破产致军队欠饷、档案 03 第3条募兵与藩镇、第13条印度土兵起义改编',
  },

  {
    id: 'border_supply',
    title: '边军请粮',
    category: '军事',
    cooldown: 8,
    when(game) {
      return game.turn >= 4 && finiteOr(playerOf(game).grain, 0) >= 50 && borderRegions(game).length > 0;
    },
    chance() { return 0.1; },
    apply(game) {
      const border = borderRegions(game);
      if (!border.length) return '';
      const region = border.sort((a, b) => a.order - b.order)[0];
      const grain = 16;
      shiftGrain(game, -grain);
      regionOrder(region, 1);
      shiftFactionSupport(game, 'military', 2);
      return `${region.name}边将遣使告急，请益刍粮；朝廷拨粟 ${grain} 石、遣使犒军，戍卒欢呼，边备为之稍固，商旅亦得安行。`;
    },
    basis: '据研究档案 03 第5条漕运与边军粮道、第6条九边屯堡与第35条站赤驿传改编',
  },

  {
    id: 'pirate_raid',
    title: '海寇劫掠',
    category: '军事',
    cooldown: 8,
    when(game) {
      return game.turn >= 5 && coastalRegions(game).length > 0;
    },
    chance() { return 0.13; },
    apply(game) {
      const ports = coastalRegions(game);
      if (!ports.length) return '';
      const region = ports.sort((a, b) => b.commerce - a.commerce)[0];
      const guarded = game.techs?.yuanhang?.diffusion?.status === 'done';
      const loss = guarded ? 6 : 12;
      shiftTreasury(game, -loss);
      regionOrder(region, guarded ? -1 : -2);
      shiftFactionSupport(game, 'commoners', -1);
      return guarded
        ? `海寇乘潮掠${region.name}沿海，焚劫商船，货值金 ${loss} 遭夺；舟师闻警邀击，寇船遁去，海道复通，商贾稍安。`
        : `海寇乘潮掠${region.name}沿海，焚劫商船，货值金 ${loss} 遭夺；巡检不能禁，商船裹足，市舶萧条，闾里惊扰。`;
    },
    basis: '据研究档案 03 第43条私掠许可证与加勒比海盗、第37条雅典海军与档案 07 第59条季风贸易改编',
  },

  {
    id: 'trade_route_cut',
    title: '关津梗阻',
    category: '邦交',
    cooldown: 8,
    when(game) {
      return game.turn >= 5 && playerRegions(game).some((r) => finiteOr(r.commerce, 0) >= 24);
    },
    chance() { return 0.09; },
    apply(game, ctx) {
      const busy = playerRegions(game).filter((r) => finiteOr(r.commerce, 0) >= 24);
      if (!busy.length) return '';
      const region = busy.sort((a, b) => b.commerce - a.commerce)[0];
      const trade = modsOf(ctx).tradeBonus || 0;
      const loss = Math.max(6, 14 - Math.round(trade * 20));
      shiftTreasury(game, -loss);
      regionOrder(region, -1);
      shiftFactionSupport(game, 'nobles', -1);
      return `邻邦边吏藉口关税，加征关津，${region.name}商队被扣于隘口，货值金 ${loss} 久滞；市易不通，商贾嗟怨，关市税额亦为之大减。`;
    },
    basis: '据研究档案 02 第45条卡塔兹通行证、第46条航海条例、第48条限价与档案 07 第36条马六甲港务改编',
  },

  {
    id: 'foreign_embassy',
    title: '使团来聘',
    category: '邦交',
    cooldown: 8,
    when(game) {
      return game.turn >= 5 && playerRegions(game).length > 0 && friendlyRivals(game, 15).length > 0;
    },
    chance() { return 0.1; },
    apply(game) {
      const friends = friendlyRivals(game, 15);
      if (!friends.length) return '';
      const other = friends[0];
      const gift = 8;
      shiftTreasury(game, gift);
      adjustRelation(game, other.id, 3);
      shiftLegitimacy(game, 1);
      shiftFactionSupport(game, 'nobles', 1);
      return `${other.name}遣使来聘，献方物折金 ${gift}，请遣使报礼、开通商旅；朝廷厚遇其使，邦交益亲，国人称荣。`;
    },
    basis: '据研究档案 03 第44条意大利常驻大使起源与第11条朝贡体系、档案 02 第42条勘合贸易改编',
  },

  {
    id: 'tribute_mission',
    title: '贡使朝市',
    category: '邦交',
    cooldown: 10,
    when(game) {
      return game.turn >= 8 && playerRegions(game).length > 0 && finiteOr(playerOf(game).legitimacy, 0) >= 50
        && friendlyRivals(game, 20).length > 0;
    },
    chance() { return 0.07; },
    apply(game) {
      const partners = friendlyRivals(game, 20);
      const regions = playerRegions(game);
      if (!partners.length || !regions.length) return '';
      const other = partners[0];
      const region = regions.sort((a, b) => b.commerce - a.commerce)[0];
      const cost = 6;
      shiftTreasury(game, -cost);
      adjustRelation(game, other.id, 4);
      regionOrder(region, 1);
      shiftFactionSupport(game, 'commoners', 1);
      shiftLegitimacy(game, 1);
      return `${other.name}奉表朝贡，贡使请开互市；朝廷厚其回赐，费金 ${cost}，${region.name}关市商旅辐辏，贡舶骈集，关税日增。`;
    },
    basis: '据研究档案 02 第42条「明朝朝贡贸易与勘合」、档案 03 第11条郑和下西洋与第21条奥斯曼朝贡国改编',
  },

  {
    id: 'succession_recognition',
    title: '册命邻嗣',
    category: '邦交',
    cooldown: 12,
    when(game) {
      return game.turn >= 10 && playerRegions(game).length > 0 && friendlyRivals(game, 10).length > 0;
    },
    chance() { return 0.06; },
    apply(game) {
      const neighbors = friendlyRivals(game, 10);
      if (!neighbors.length) return '';
      const other = neighbors[0];
      const cost = 6;
      shiftTreasury(game, -cost);
      adjustRelation(game, other.id, 4);
      shiftLegitimacy(game, 1);
      return `${other.name}老王薨，诸子争立，国内兵争；其一遣使请命，朝廷赐册印以定其位，费金 ${cost}，两国由是益亲。`;
    },
    basis: '据研究档案 03 第10条和亲质子、第21条附庸朝贡、档案 07 第34条满者伯夷继承战争与档案 06 C16 选举君主制改编',
  },

  {
    id: 'sectarian_clash',
    title: '教派争讼',
    category: '文教',
    cooldown: 10,
    when(game) {
      return game.turn >= 6 && playerRegions(game).some((r) => finiteOr(r.belonging, 50) < 76);
    },
    chance() { return 0.07; },
    apply(game) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const region = regions.sort((a, b) => finiteOr(a.belonging, 50) - finiteOr(b.belonging, 50))[0];
      regionOrder(region, -2);
      regionBelonging(region, -2);
      shiftFactionSupport(game, 'commoners', -1);
      shiftLegitimacy(game, -1);
      return `${region.name}两教信众争庙产、争施主，互斥为异端，聚众斗殴，焚屋数楹；官府调停未定，人情汹汹，事久不决。`;
    },
    basis: '据研究档案 05 第29条圣像破坏、第31条宗教改革、第32条萨法维国教化与档案 07 第38条改编',
  },

  {
    id: 'toleration_edict',
    title: '宽容之令',
    category: '文教',
    cooldown: 12,
    when(game) {
      return game.turn >= 8 && playerRegions(game).length > 0 && finiteOr(playerOf(game).legitimacy, 0) >= 45;
    },
    chance() { return 0.08; },
    apply(game) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const region = regions.sort((a, b) => finiteOr(a.belonging, 50) - finiteOr(b.belonging, 50))[0];
      const cost = 5;
      shiftTreasury(game, -cost);
      regionBelonging(region, 2);
      regionOrder(region, 1);
      shiftFactionSupport(game, 'scholars', 1);
      shiftLegitimacy(game, 1);
      return `朝廷下宽大之令，敕各教各守其业、勿相侵暴，又拨金 ${cost} 修葺旧庙；${region.name}信众相安，士林称颂，远近闻风。`;
    },
    basis: '据研究档案 05 第26条阿育王法敕、第35条阿克巴“绝对和平”与档案 01 第22条奥斯曼米勒特制改编',
  },

  {
    id: 'scholars_remonstrance',
    title: '士林清议',
    category: '文教',
    cooldown: 8,
    when(game) {
      return game.turn >= 5 && playerRegions(game).length > 0
        && (finiteOr(playerOf(game).factions?.scholars, 50) < 52 || finiteOr(playerOf(game).legitimacy, 50) < 55);
    },
    chance() { return 0.1; },
    apply(game, ctx) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const region = regions.sort((a, b) => b.development - a.development)[0];
      if (ctx.next() < 0.5) {
        regionOrder(region, 1);
        shiftFactionSupport(game, 'scholars', 2);
        shiftFactionSupport(game, 'nobles', -1);
        shiftLegitimacy(game, 1);
        return `${region.name}学宫诸生伏阙上书，条陈吏弊；朝廷下诏求言，罢黜贪吏二人，士林称颂，清议渐平，庙堂为之一肃。`;
      }
      regionOrder(region, -1);
      shiftFactionSupport(game, 'scholars', -2);
      shiftLegitimacy(game, -1);
      return `${region.name}诸生聚众讲学，讥切时政，市井传抄；官府以浮言惑众禁之，锁院拘讯，士林愤郁，清议转向朝堂。`;
    },
    basis: '据研究档案 01 第53条东林党争与清议、第27条科举防弊与档案 05 第14条书院、第27条太学生议政改编',
  },

  {
    id: 'exam_scandal',
    title: '科场舞弊',
    category: '文教',
    cooldown: 10,
    when(game) {
      return game.turn >= 5 && playerRegions(game).length > 0 && examInUse(game);
    },
    chance() { return 0.1; },
    apply(game) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const region = regions.sort((a, b) => b.pop - a.pop)[0];
      const cost = 6;
      shiftTreasury(game, -cost);
      shiftFactionSupport(game, 'scholars', -2);
      shiftFactionSupport(game, 'nobles', -1);
      shiftLegitimacy(game, -1);
      return `贡院榜发，落第举子揭主考受赇、鬻题于市，士论哗然；朝廷覆试黜落数人，费金 ${cost}，公道稍伸，科场犹疑。`;
    },
    basis: '据研究档案 01 第27条「宋代科举防弊：糊名、誊录、锁院」与档案 05 第13条科举改编',
  },

  {
    id: 'banned_books',
    title: '禁书之议',
    category: '文教',
    cooldown: 12,
    when(game) {
      return game.turn >= 7 && playerRegions(game).length > 0
        && (ideaInEffect(game, 'shutongwen') || ideaInEffect(game, 'xueguan') || finiteOr(playerOf(game).knowledge, 0) >= 20);
    },
    chance() { return 0.07; },
    apply(game) {
      const regions = playerRegions(game);
      if (!regions.length) return '';
      const region = regions.sort((a, b) => b.development - a.development)[0];
      regionOrder(region, -1);
      shiftFactionSupport(game, 'scholars', -2);
      shiftLegitimacy(game, -1);
      return `有司奏请查禁异说之书，毁版数千，藏书之家互相告讦；${region.name}士子噤口，私藏者转相传抄，学风日敝。`;
    },
    basis: '据研究档案 05 第30条禁书目录、第38条焚书与第52条四库全书及文字狱改编',
  },

  {
    id: 'immigrant_merchants',
    title: '商贾侨居',
    category: '地方',
    cooldown: 8,
    when(game) {
      return game.turn >= 5 && playerRegions(game).some((r) => finiteOr(r.commerce, 0) >= 24);
    },
    chance() { return 0.1; },
    apply(game, ctx) {
      const busy = playerRegions(game).filter((r) => finiteOr(r.commerce, 0) >= 24);
      if (!busy.length) return '';
      const region = busy.sort((a, b) => b.commerce - a.commerce)[0];
      const incoming = 0.2 + Math.round(ctx.next() * 1) / 10;
      const gain = 6;
      regionPop(region, incoming);
      shiftTreasury(game, gain);
      regionOrder(region, 1);
      shiftFactionSupport(game, 'commoners', 1);
      return `远方商贾携家来居${region.name}，列肆开坊，户口增 ${incoming.toFixed(1)} 万；关市日盛，岁入增金 ${gain}，民庶相安，市井益繁，风俗渐华。`;
    },
    basis: '据研究档案 02 第40条会馆公所、第44条跨撒哈拉贸易与档案 07 第49条丝绸之路粟特商人改编',
  },
];
