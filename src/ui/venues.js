// 议所：随国体而变的决策场。场所名只是文字标题，不做火焰、宫殿、庙宇等拟物插画或装饰图形。
// 由当前国体（player.form）决定；内容新增国体而此处无映射时回落到「议堂」。

export const VENUE_FALLBACK = '议堂';

/** form id → 场所名（与 docs/DESIGN_V4.md §2.1 一一对应）。 */
export const VENUE_BY_FORM = Object.freeze({
  tribal: '篝火',
  chiefdom: '酋长厅',
  monarchy: '宫殿',
  elective_monarchy: '选君殿',
  feudal: '封君厅',
  confederation: '盟会',
  republic: '元老院',
  city_republic: '城邦议事厅',
  oligarchy: '议事厅',
  democracy: '公民大会',
  democratic_republic: '国民议会',
  constitutional_monarchy: '议会',
  federation: '联邦院',
  stratocracy: '军府',
  theocracy: '圣所',
  theocratic_empire: '圣殿',
  bureaucracy: '行政署',
  colonial_empire: '殖务厅',
});

/** 页眉随场所而异的短题记（可选、只作排版，不解释玩法）。 */
export const VENUE_NOTE_BY_FORM = Object.freeze({
  tribal: '火边所议',
  chiefdom: '头人列席',
  monarchy: '殿上奏对',
  elective_monarchy: '推举新君',
  feudal: '封君议事',
  confederation: '盟邦会商',
  republic: '元老共议',
  city_republic: '市府会商',
  oligarchy: '元老议事',
  democracy: '众人议事',
  democratic_republic: '代议士议事',
  constitutional_monarchy: '议会咨政',
  federation: '联邦院议',
  stratocracy: '军府议事',
  theocracy: '圣所议事',
  theocratic_empire: '圣殿议事',
  bureaucracy: '案牍公议',
  colonial_empire: '厅中视事',
});

export const VENUE_NOTE_FALLBACK = '案前议事';

/** 全部场所名（供测试/校验用）。 */
export const VENUE_LIST = Object.freeze(Object.values(VENUE_BY_FORM));

export function venueForForm(formId) {
  return (typeof formId === 'string' && VENUE_BY_FORM[formId]) || VENUE_FALLBACK;
}

export function venueNoteForForm(formId) {
  return (typeof formId === 'string' && VENUE_NOTE_BY_FORM[formId]) || VENUE_NOTE_FALLBACK;
}

/** 当前对局的议所场所名与短题记（未知国体回落「议堂」）。 */
export function venueForGame(game) {
  const form = game?.polities?.[game?.playerId]?.form;
  return venueForForm(form);
}

export function venueNoteForGame(game) {
  const form = game?.polities?.[game?.playerId]?.form;
  return venueNoteForForm(form);
}
