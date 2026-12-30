import { PACKS } from './manifest.js';

function mergeBranches(key) {
  const out = {};
  for (const pack of PACKS) Object.assign(out, pack[key] || {});
  return out;
}

function collectNodes(key, tree) {
  return PACKS.flatMap((pack) => pack[key] || []).map((node) => ({ ...node, tree }));
}

export const POLICY_BRANCHES = mergeBranches('policyBranches');
export const CULTURE_BRANCHES = mergeBranches('cultureBranches');

export const POLICIES = collectNodes('policies', 'policy');
export const CULTURE = collectNodes('culture', 'culture');
export const POLICY_MAP = Object.fromEntries(POLICIES.map((idea) => [idea.id, idea]));
export const CULTURE_MAP = Object.fromEntries(CULTURE.map((idea) => [idea.id, idea]));

export const ALL_IDEAS = [...POLICIES, ...CULTURE];
export const IDEA_MAP = Object.fromEntries(ALL_IDEAS.map((idea) => [idea.id, idea]));
export const IDEA_BRANCHES = { ...POLICY_BRANCHES, ...CULTURE_BRANCHES };

export function getIdea(id) {
  return IDEA_MAP[id];
}

export function ideasOfTree(tree) {
  return ALL_IDEAS.filter((idea) => idea.tree === tree);
}
