export const FACTION_NAMES = {
  nobles: '贵胄',
  commoners: '平民',
  scholars: '士人',
  military: '军旅',
};

export const FACTION_KEYS = ['nobles', 'commoners', 'scholars', 'military'];

export function factionName(key) {
  return FACTION_NAMES[key] || key;
}
