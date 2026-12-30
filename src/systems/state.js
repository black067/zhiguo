import { seedState } from '../core/rng.js';
import { clamp, deepClone } from '../core/util.js';
import { ALL_IDEAS } from '../content/ideas.js';
import { TECHS } from '../content/techs.js';
import { REGIONS, INITIAL_POLITIES } from '../content/world.js';
import { TEAM_SEED } from '../content/people.js';
import { INITIAL_OPTIONS } from '../content/organizations.js';

export const SAVE_VERSION = 1;
export const SEASONS = ['春', '夏', '秋', '冬'];
export const BASE_PLAYER_ID = 'heqi';

export function createEmptyStats() {
  return {
    casualties: 0,
    warsStarted: 0,
    defensiveWars: 0,
    aggressiveWarsWon: 0,
    defensiveWarsWon: 0,
    regionsGained: 0,
    policiesInEffect: 0,
    policiesAstray: 0,
    ideasInEffect: 0,
    ideasAstray: 0,
    techsConverted: 0,
    techsDiffused: 0,
    reformsCompleted: 0,
    missionsCompleted: 0,
    famineQuarters: 0,
  };
}

export function createIdeaState() {
  return {
    investigated: false,
    investigation: null,
    status: 'locked',
    score: 0,
    quality: 0,
    deviation: 0,
    org: null,
    projectId: null,
    redo: false,
    standingCost: 0,
    completedTurn: null,
    everActive: false,
    firstCompletionDone: false,
    enactedOnce: false,
    suspendedTurn: null,
  };
}

export function createTechState() {
  return {
    investigated: false,
    investigation: null,
    studied: false,
    conversion: { status: 'none', score: 0, grade: 0, projectId: null, completedTurn: null },
    diffusion: { status: 'none', score: 0, grade: 0, projectId: null, completedTurn: null },
  };
}

export function createRegionState(seed) {
  return {
    ...deepClone(seed),
    rebellion: false,
    rebellionTurns: 0,
    integratedTurn: seed.ownerId ? 0 : null,
  };
}

export function createPolityState(seedPolity) {
  const polity = deepClone(seedPolity);
  polity.alive = true;
  if (!polity.factions) polity.factions = { nobles: 50, commoners: 50, scholars: 45, military: 45 };
  return polity;
}

export function seasonName(index) {
  return SEASONS[((index % 4) + 4) % 4];
}

export function dateLabel(game) {
  return `第 ${game.year} 年 · ${seasonName(game.season)}`;
}

export function seasonLabel(turn, season) {
  return `第 ${Math.floor((turn - 1) / 4) + 1} 年 · ${seasonName(season)}`;
}

function initialAiRelations(a, b) {
  const ta = a.traits || {};
  const tb = b.traits || {};
  const trade = ((ta.trade || 0) + (tb.trade || 0)) * 5;
  const aggression = ((ta.aggression || 0) + (tb.aggression || 0)) * 6;
  const stubborn = ((ta.stubborn || 0) + (tb.stubborn || 0)) * 2;
  return clamp(Math.round(trade - aggression - stubborn + 8), -35, 35);
}

export function createInitialState({ seed = 20261230 } = {}) {
  const game = {
    version: SAVE_VERSION,
    seed: String(seed),
    rngState: seedState(seed),
    turn: 1,
    season: 0,
    year: 1,
    phase: 'playing',
    playerId: BASE_PLAYER_ID,
    nextId: 1,
    polities: {},
    regions: {},
    relations: {},
    wars: [],
    projects: [],
    missions: [],
    team: {},
    ideas: {},
    techs: {},
    unlocks: deepClone(INITIAL_OPTIONS),
    flags: { eventCooldowns: {} },
    ending: null,
    chronicle: [],
    lastReport: null,
    stats: createEmptyStats(),
  };

  for (const region of REGIONS) {
    game.regions[region.id] = createRegionState(region);
  }

  for (const seedPolity of INITIAL_POLITIES) {
    game.polities[seedPolity.id] = createPolityState(seedPolity);
  }
  const initialPlayer = game.polities[BASE_PLAYER_ID];
  if (initialPlayer) {
    initialPlayer.threat = 0;
    initialPlayer.collapseTurns = 0;
    initialPlayer.reformCooldownUntil = 0;
  }

  const ids = Object.keys(game.polities);
  for (const a of ids) game.relations[a] = {};
  for (let i = 0; i < ids.length; i += 1) {
    for (let j = i + 1; j < ids.length; j += 1) {
      const a = ids[i];
      const b = ids[j];
      let value = 0;
      const pa = game.polities[a];
      const pb = game.polities[b];
      if (pa.isPlayer) value = pb.openingRelation ?? 0;
      else if (pb.isPlayer) value = pa.openingRelation ?? 0;
      else value = initialAiRelations(pa, pb);
      game.relations[a][b] = value;
      game.relations[b][a] = value;
    }
  }

  for (const policy of ALL_IDEAS) {
    game.ideas[policy.id] = createIdeaState();
  }
  for (const tech of TECHS) {
    game.techs[tech.id] = createTechState();
  }
  for (const member of TEAM_SEED) {
    game.team[member.id] = { id: member.id, busyMissionId: null, missionsDone: 0 };
  }

  game.chronicle.push({
    turn: 1,
    season: 0,
    year: 1,
    category: '朝堂',
    title: '就任河岐',
    text: '你接过河岐部的执政之印。柏丘城外，春水初涨；诸部各守一方，天下未有共主。',
  });
  return game;
}

export function getPlayer(game) {
  return game.polities[game.playerId];
}

export function ownedRegions(game, polityId) {
  return Object.values(game.regions).filter((r) => r.ownerId === polityId);
}

export function playerRegions(game) {
  return ownedRegions(game, game.playerId);
}

export function playerPop(game) {
  return playerRegions(game).reduce((sum, r) => sum + r.pop, 0);
}

export function alivePolities(game) {
  return Object.values(game.polities).filter((p) => p.alive);
}

export function makeId(game, prefix) {
  const id = `${prefix}${game.nextId}`;
  game.nextId += 1;
  return id;
}

export function advanceDate(game) {
  game.turn += 1;
  game.season += 1;
  if (game.season >= 4) {
    game.season = 0;
    game.year += 1;
  }
}

export function addLog(game, category, title, text, extra = {}) {
  const entry = {
    id: `${game.turn}-${game.season}-${game.chronicle.length}`,
    turn: game.turn,
    season: game.season,
    year: game.year,
    category,
    title,
    text,
    ...extra,
  };
  game.chronicle.push(entry);
  if (game.chronicle.length > 600) game.chronicle.splice(0, game.chronicle.length - 600);
  return entry;
}

export function addStat(game, key, amount) {
  game.stats[key] = (game.stats[key] || 0) + amount;
}
