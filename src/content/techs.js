import { PACKS } from './manifest.js';

export const TECH_BRANCHES = {};
for (const pack of PACKS) Object.assign(TECH_BRANCHES, pack.techBranches || {});

export const TECHS = PACKS.flatMap((pack) => pack.techs || []);
export const TECH_MAP = Object.fromEntries(TECHS.map((tech) => [tech.id, tech]));
