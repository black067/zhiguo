import { clamp, round1 } from '../core/util.js';
import { ALL_IDEAS, IDEA_MAP } from '../content/ideas.js';
import { TECHS } from '../content/techs.js';
import { computeModifiers, getPlayerPolity } from './effects.js';
import { playerCohesion, getPlayerRegionList, getPopWeightedRegionAverages, FACTION_KEYS } from './selectors.js';
import { realmName } from '../core/util.js';

function average(values) {
  if (!values.length) return 0;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

/**
 * 玩家主动宣告“天下混一”时的终局评定。它只读取状态并生成文告，不改写历史。
 */
export function makeUnificationEnding(game) {
  const player = getPlayerPolity(game);
  const regions = getPlayerRegionList(game);
  const avgs = getPopWeightedRegionAverages(game, regions);
  const population = regions.reduce((sum, r) => sum + r.pop, 0) * 1000;
  const livingIdeas = ALL_IDEAS.filter((idea) => game.ideas[idea.id]?.status === 'active');
  const ideaAvg = livingIdeas.length ? average(livingIdeas.map((idea) => game.ideas[idea.id].score)) : 40;
  const diffused = TECHS.filter((t) => game.techs[t.id]?.diffusion.status === 'done');
  const techAvg = diffused.length ? average(diffused.map((t) => game.techs[t.id].diffusion.grade * 100)) : 40;
  // 制度分既看落实质量，也看覆盖广度：几项高分的制度不能代替整个制度体系。
  const qualityPart = livingIdeas.length + diffused.length > 0
    ? 0.6 * ideaAvg + 0.4 * techAvg
    : 35;
  const ideaBreadth = clamp((livingIdeas.length / 8) * 100, 0, 100);
  const techBreadth = clamp((diffused.length / 16) * 100, 0, 100);
  const breadthPart = 0.5 * ideaBreadth + 0.5 * techBreadth;
  const institution = 0.55 * qualityPart + 0.45 * breadthPart;
  const livelihood = clamp(0.55 * avgs.development + 0.45 * avgs.order, 0, 100);
  const legitimacy = clamp(player.legitimacy, 0, 100);
  const cohesion = clamp(playerCohesion(game), 0, 100);
  const belonging = clamp(avgs.belonging, 0, 100);
  const stats = game.stats;
  const casualtiesShare = population > 0 ? (stats.casualties || 0) / population : 0;
  const peace = clamp(
    100
      - (stats.aggressiveWarsWon || 0) * 11
      - (stats.defensiveWarsWon || 0) * 3
      - (stats.famineQuarters || 0) * 2
      - clamp(casualtiesShare * 60, 0, 25),
    0, 100,
  );
  const scores = {
    livelihood: round1(livelihood),
    legitimacy: round1(legitimacy),
    cohesion: round1(cohesion),
    institution: round1(clamp(institution, 0, 100)),
    belonging: round1(belonging),
    peace: round1(peace),
  };
  const overall = round1(clamp(
    0.2 * scores.livelihood
      + 0.18 * scores.legitimacy
      + 0.18 * scores.cohesion
      + 0.18 * scores.institution
      + 0.16 * scores.belonging
      + 0.1 * scores.peace,
    0, 100,
  ));
  let grade;
  let title;
  if (overall >= 85) { grade = '上上'; title = '河清海晏'; }
  else if (overall >= 75) { grade = '上'; title = '长治之世'; }
  else if (overall >= 65) { grade = '中上'; title = '守成之世'; }
  else if (overall >= 55) { grade = '中'; title = '粗安之世'; }
  else if (overall >= 45) { grade = '中下'; title = '脆弱之世'; }
  else { grade = '下'; title = '危亡之世'; }
  if ((stats.aggressiveWarsWon || 0) >= 4 && scores.peace < 55) title = '以力一统';

  const paragraphs = [
    `第 ${game.year} 年，${player.name}执政官宣告天下混一。${regions.length} 区尽入版图，四方无独立之政。纵观全局，评定为“${grade}·${title}”。`,
    `民生 ${scores.livelihood}，合法性 ${scores.legitimacy}，凝聚 ${scores.cohesion}，制度 ${scores.institution}，归附 ${scores.belonging}，和平 ${scores.peace}。`,
  ];
  if (livingIdeas.length) {
    paragraphs.push(`在行方略与文教 ${livingIdeas.length} 项（广度 ${Math.round(ideaBreadth)}/100）；在行诸制平均落实分 ${Math.round(ideaAvg)}。技术推广 ${diffused.length} 项（广度 ${Math.round(techBreadth)}/100），取其中上者：${diffused.slice(0, 5).map((t) => `《${t.name}》`).join('、') || '无'}。`);
  } else {
    paragraphs.push('未立常在之制，一统多赖一时之力，制度根基浅薄。');
  }
  if ((stats.aggressiveWarsWon || 0) > 0) {
    paragraphs.push(`以兵取国 ${stats.aggressiveWarsWon || 0} 次，自卫却敌 ${stats.defensiveWarsWon || 0} 次；阵亡 ${Math.round(stats.casualties || 0)}。武功可称，而战后之治，仍要看田里与人心。`);
  } else {
    paragraphs.push('未有主动并吞之胜，多以和平方式合邦；然仁声不等于善治，仍须看田里、仓廪与百工。');
  }
  const weakestFaction = FACTION_KEYS.map((key) => ({ key, value: player.factions[key] || 0 })).sort((a, b) => a.value - b.value)[0];
  if (weakestFaction) {
    paragraphs.push(`诸派之中，${({ nobles: '贵胄', commoners: '平民', scholars: '士人', military: '军旅' })[weakestFaction.key]}支持最薄（${Math.round(weakestFaction.value)}）；一统之后，最难的不是再打一仗，而是让失意者仍愿守同一套法度。`);
  }
  return {
    kind: 'unification',
    declaredTurn: game.turn,
    declaredYear: game.year,
    scores,
    overall,
    grade,
    title,
    paragraphs,
    snapshot: { stats: { ...stats }, regions: regions.length, livingIdeas: livingIdeas.length, diffused: diffused.length },
  };
}

export function makeDefeatEnding(game, reason) {
  const player = getPlayerPolity(game);
  const lostAll = reason === 'lost_all_regions';
  const title = lostAll ? '失国' : '解体';
  const realm = realmName(game);
  const paragraphs = lostAll
    ? [`第 ${game.year} 年，${realm}的最后一块疆土失守。执政官出奔，部众离散，此局终了。`]
    : [`第 ${game.year} 年，合法性跌至 ${Math.round(player.legitimacy)}，凝聚只剩低谷。号令不行，诸派离心，${realm}政权解体，此局终了。`];
  return {
    kind: 'defeat',
    reason,
    declaredTurn: game.turn,
    declaredYear: game.year,
    scores: null,
    overall: 0,
    grade: '亡',
    title,
    paragraphs,
    snapshot: { stats: { ...game.stats } },
  };
}
