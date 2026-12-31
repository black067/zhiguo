// W8 20c 席：中国 1911（同盟会/党人—武昌起义/各省独立；袁世凯—北洋/清廷；立宪派—士绅—商会；列强—赔款—租界）
// 1911 入局；1912 清帝退位/临时政府/临时约法、五四、1927、1949 为后续。不写“共和必然失败/民众愚昧”。
export const EXT20_SEAT = {
 "seat": {
  "id": "seat.20c.east-asia-core.china-republic-1911",
  "extension": "20c",
  "dossier_ref": "dossier.20c.china-republic-1911",
  "area_era_ref": "OZ-01-EXT20",
  "start_year": 1911,
  "entry_year": 1911,
  "entry_period": "X1911",
  "arena": {
   "forums": [
    "湖北军政府—都督/议会（黎元洪/党人/立宪派）",
    "各省都督府/咨议局/商会—独立/保路/自治",
    "清廷—皇族内阁/资政院/北洋军（袁世凯）",
    "列强—使馆/银行团/海关—赔款/借款/租界"
   ],
   "vetoes": [
    "清廷/北洋：镇压/君主立宪",
    "党人/军政府：共和/独立",
    "士绅/商会：保路/自治/妥协",
    "列强：借款/承认/干预",
    "农民/会党/学生/妇女：负担/权利"
   ]
  },
  "ruling_coalition": [
   "清廷—皇族内阁—北洋军（袁世凯）",
   "同盟会/党人—各省军政府（孙中山/黄兴/黎元洪）",
   "立宪派/士绅/商会—咨议局/保路",
   "列强/银行团—赔款/借款/租界"
  ],
  "initial_goal_cluster_refs": [
   "goal.20c.china1911.republic"
  ],
  "initial_current_refs": [
   "current.20c.china1911.republic",
   "current.20c.china1911.constitutionalism"
  ],
  "in_force_policies": [
   "clause.20c.china1911.qing-framework"
  ],
  "actor_refs": [
   "actor.20c.china1911.revolutionaries",
   "actor.20c.china1911.yuan-beiyang",
   "actor.20c.china1911.qing-court",
   "actor.20c.china1911.gentry-merchants"
  ],
  "entry_card": {
   "who_rules": "1911 清廷（隆裕/载沣/皇族内阁）权威衰落；同盟会/党人—武昌军政府/各省都督；立宪派/士绅/商会—咨议局/保路；袁世凯—北洋军；列强—使馆/银行团/海关。",
   "promise": "以共和/独立/光复—军政府/议会/民权回应排满/保路/财政危机；清廷以君主立宪/皇族内阁/北洋军维持秩序。",
   "who_waits_for_failure": "会党/士兵/农民/商人/学生/妇女（秩序/负担/权利）；党人（共和）；立宪派（议会）；列强（借款/承认）；袁世凯（权力）。",
   "debts": [
    "对党人/各省：共和/独立/财政",
    "对会党/士兵/农民：军饷/秩序/负担",
    "对士绅/商会：保路/自治/议会",
    "对列强：赔款/借款/承认"
   ],
   "bottlenecks": [
    "武昌起义（1911.10.10）—各省独立—南北对峙；多方互动",
    "财政/赔款/借款/军费/裁军；军队/会党/秩序/负担",
    "立宪派/士绅/商会—保路/自治/议会；农民/学生/妇女—权利/负担",
    "1912 清帝退位/临时政府/临时约法为后续；五四/1927/1949 不写入已发生"
   ],
   "undercurrents": [
    "共和/独立—同盟会/党人/军政府/会党/新军；排满/光复/五族共和",
    "立宪/保路/自治—士绅/咨议局/商会；预备立宪/皇族内阁",
    "北洋/袁世凯—军权/议和/共和/帝制；清廷/皇族/旧官僚",
    "列强/银行团/海关/赔款/借款/承认；农民/学生/妇女/会党—负担/权利/抗争"
   ],
   "paths": [
    "武昌起义—各省独立—共和/军政府—南北议和—临时政府/清帝退位",
    "清廷—皇族内阁—袁世凯/北洋—君主立宪/共和/镇压",
    "立宪派/士绅/商会—保路/自治/议会；列强—借款/承认",
    "共和不必然/不单向：失败/复辟/军阀/五四/1927/1949 为后续"
   ],
   "regions": [
    "OZ-01"
   ],
   "world_mode": "historical_mixed"
  },
  "horizon": "1911 起一至数年：武昌起义/各省独立—共和/军政府—南北议和—清帝退位/临时政府。五四/1927/1949 为后续条件。",
  "visibility": "《孙中山全集》/《临时政府公报》/清廷档案/报刊/回忆录与后世研究；会党/士兵/农民/妇女多经他者记录。",
  "composite_note": "主干（武昌起义/各省独立/清廷/北洋/立宪派/列强）据档案/报刊/研究；会党/士兵/农民/妇女/少数民族的经验与比例多为复合/推断。",
  "evidence": [
   {
    "id": "ev.china1911.seat.wuchang",
    "statement": "1911.10.10 武昌起义/湖北军政府；各省独立/都督府；清廷/北洋/立宪派/列强多方。",
    "evidence_status": "attested",
    "source_refs": [
     "孙中山全集",
     "Wright 1968"
    ],
    "date": "1911",
    "place": "武昌/南京/北京"
   },
   {
    "id": "ev.china1911.seat.later",
    "statement": "1912 清帝退位/临时政府/临时约法、五四、1927、1949 为后续，不写入 1911 已发生。",
    "evidence_status": "attested",
    "source_refs": [
     "Wright 1968",
     "Spence 1990"
    ],
    "date": "1912—1949",
    "place": "中国"
   }
  ],
  "disputes": [
   {
    "id": "dispute.china1911.republic",
    "note": "共和/起义成败：党人/立宪派/北洋/列强/农民/妇女角色有争议。"
   },
   {
    "id": "dispute.china1911.yuan",
    "note": "袁世凯/北洋：议和/共和/帝制评价有争议。"
   }
  ],
  "composite_mark": {
   "type": "mixed",
   "reason": "1911 武昌起义/各省独立/清廷/北洋/立宪派/列强据档案/报刊/研究；会党/士兵/农民/妇女经验多为复合/推断。",
   "attested_part": "1911.10.10 武昌起义；各省独立；清廷/皇族内阁/北洋军；立宪派/咨议局/商会；列强/银行团。",
   "composite_part": "会党/士兵/农民/妇女/少数民族的日常、比例、心态多为后世研究重构；不冒充确证。"
  },
  "source_confidence": "medium",
  "sensitivity": "中（排满/民族/战争/财政；暴力默认简略、可切具体，不设“无”）",
  "violence_grade": "简略（可切具体）",
  "sources_note": "来源真实 ≥3：一手（《孙中山全集》。",
  "notes": "W8 20c 席（1911/X1911/OZ-01）。"
 },
 "dossier": {
  "id": "dossier.20c.china-republic-1911",
  "names": {
   "endonym": "大清帝国（清廷，1911）/中华民国（1912 成立—后续）",
   "exonyms": [
    "China",
    "中国",
    "Republic of China",
    "Qing Empire"
   ],
   "period": "1911—（本席入局 1911；1912 清帝退位/临时政府/临时约法、五四、1927、1949 为后续）"
  },
  "composite_mark": {
   "type": "mixed",
   "reason": "1911 武昌起义/各省独立/清廷/北洋/立宪派/列强据档案/报刊/研究；会党/士兵/农民/妇女经验多为复合/推断。",
   "attested_part": "1911.10.10 武昌起义；各省独立；清廷/皇族内阁/北洋军；立宪派/咨议局/商会；列强/银行团。",
   "composite_part": "会党/士兵/农民/妇女/少数民族的日常、比例、心态多为后世研究重构；不冒充确证。"
  },
  "real_name_status": "attested",
  "composite_provenance": "据证：《孙中山全集》、《临时政府公报》、清廷档案/报刊与 Wright 1968、金冲及/胡绳武 1980、Crossley 2010、Spence 1990 等研究；复合：后世研究重构会党/士兵/农民/妇女经验；比例/细节待外部核验。",
  "prototype_refs": [],
  "basis": "earth-historical",
  "fictionalization_note": "不使用虚构人物；不写未核定的个人伤亡细节；集体行动者与位置按史，边缘经验以复合标注；暴力简略可切具体，不设“无”。",
  "region_refs": [
   "OZ-01"
  ],
  "production_facts": [
   "fact.20c.china1911.wuchang",
   "fact.20c.china1911.independence"
  ],
  "relation_instances": [
   "relation.20c.china1911.revolution-qing",
   "relation.20c.china1911.gentry-state"
  ],
  "tradition_refs": [
   "tradition.20c.china1911.republican",
   "tradition.20c.china1911.constitutional"
  ],
  "actor_refs": [
   "actor.20c.china1911.revolutionaries",
   "actor.20c.china1911.yuan-beiyang",
   "actor.20c.china1911.qing-court",
   "actor.20c.china1911.gentry-merchants"
  ],
  "institution_refs": [
   "institution.20c.china1911.military-gov"
  ],
  "internal_differences": [
   "地域：武昌/湖北 vs 江苏/广东/湖南/四川等省；沿江沿海 vs 内陆/北方/边疆；租界/通商口岸 vs 农村。",
   "阶层/身份：清廷/皇族/官僚/北洋军官 vs 党人/新军/会党/士绅/商会/学生/农民/妇女/少数民族；利益与处境差异大。"
  ],
  "conflicts": [
   "清廷/皇族内阁/北洋军 vs 同盟会/党人/军政府/会党/新军：镇压/独立/议和；袁世凯—清廷/党人/列强之间。",
   "立宪派/士绅/商会/咨议局 vs 清廷（保路/自治/议会）；vs 党人/军政府（共和/秩序/财政）；农民/会党/学生/妇女—负担/权利。"
  ],
  "external_links": [
   "列强（英/日/俄/法/德/美）/银行团/海关/赔款/借款/租界/承认；日本/俄国在满洲/蒙古/新疆；华侨/商会/会党。"
  ],
  "succession_graph": [
   {
    "from": "大清帝国（清廷—1911）",
    "to": "seat.20c.east-asia-core.china-republic-1911",
    "type": "起义/独立/议和",
    "year": 1911,
    "note": "1911.10.10 武昌起义—各省独立—清廷/北洋/党人/立宪派。"
   },
   {
    "from": "seat.20c.east-asia-core.china-republic-1911",
    "to": "中华民国临时政府（1912）/清帝退位/临时约法",
    "type": "共和/后续",
    "year": 1912,
    "note": "临时政府/清帝退位/临时约法为后续；不写入 1911 已发生；五四/1927/1949 更后。"
   }
  ],
  "seat_refs": [
   "seat.20c.east-asia-core.china-republic-1911"
  ],
  "currents_by_era": [
   {
    "era": "EXT20",
    "year_start": 1911,
    "year_end": 1930,
    "current_ref": "current.20c.china1911.republic",
    "note": "共和/独立/光复：1911 入场即具；1912 临时政府/五四/1927 为后续。"
   },
   {
    "era": "EXT20",
    "year_start": 1911,
    "year_end": 1930,
    "current_ref": "current.20c.china1911.constitutionalism",
    "note": "立宪/保路/自治：1911 入场即具。"
   }
  ],
  "sources": [
   {
    "label": "《孙中山全集》（北京：中华书局，1981—1986）",
    "short": "孙中山全集",
    "type": "primary",
    "note": "共和/党人/临时政府—文献。"
   },
   {
    "label": "《临时政府公报》（1912，后续文献）",
    "short": "《临时政府公报》",
    "type": "primary",
    "note": "临时政府/共和—文献（1912 后续）。"
   },
   {
    "label": "《宣统政纪》/清廷档案",
    "short": "清廷档案",
    "type": "primary",
    "note": "清廷/立宪/赔款—档案。"
   },
   {
    "label": "《辛丑条约》（1901）",
    "short": "《辛丑条约》",
    "type": "primary",
    "note": "赔款/列强—条约文献。"
   },
   {
    "label": "Mary Clabaugh Wright, ed., China in Revolution: The First Phase, 1900–1913 (New Haven: Yale University Press, 1968)",
    "short": "Wright 1968",
    "type": "secondary",
    "note": "清末民初/同盟会/立宪派/新军；多视角。"
   },
   {
    "label": "金冲及、胡绳武《辛亥革命史稿》1—4卷（上海：上海人民出版社，1980—1991）",
    "short": "金冲及/胡绳武 1980",
    "type": "secondary",
    "note": "武昌起义/各省独立/南北议和；多视角。"
   },
   {
    "label": "Pamela Kyle Crossley, The Wobbling Pivot: China since 1800 (Malden, MA: Wiley-Blackwell, 2010)",
    "short": "Crossley 2010",
    "type": "secondary",
    "note": "晚清/共和/民族/列强；多视角。"
   },
   {
    "label": "Jonathan D. Spence, The Search for Modern China (New York: W. W. Norton, 1990)",
    "short": "Spence 1990",
    "type": "secondary",
    "note": "晚清/共和/民族/立宪；多视角。"
   }
  ],
  "evidence": [
   {
    "id": "ev.china1911.dossier.wuchang",
    "statement": "1911.10.10 武昌起义/湖北军政府；各省独立/都督府；清廷/北洋军/立宪派/列强多方。",
    "evidence_status": "attested",
    "source_refs": [
     "孙中山全集",
     "Wright 1968",
     "金冲及/胡绳武 1980"
    ],
    "date": "1911",
    "place": "武昌/南京/北京"
   },
   {
    "id": "ev.china1911.dossier.later",
    "statement": "1912 清帝退位/临时政府/临时约法、五四、1927、1949 为后续，不写入 1911 已发生。",
    "evidence_status": "attested",
    "source_refs": [
     "Wright 1968",
     "Spence 1990"
    ],
    "date": "1912—1949",
    "place": "中国"
   }
  ],
  "disputes": [
   {
    "id": "dispute.china1911.dossier.republic",
    "note": "共和/起义成败：党人/立宪派/北洋/列强/农民/妇女角色有争议。"
   },
   {
    "id": "dispute.china1911.dossier.foreign",
    "note": "列强/银行团/海关/赔款/借款/承认：干预/中立/利益有争议。"
   }
  ],
  "source_confidence": "medium",
  "recorded_by": [
   {
    "who": "同盟会/党人/军政府/清廷/北洋/报刊",
    "perspective": "党人/清廷/北洋/立宪派/列强视角；对会党/士兵/农民/",
    "note": "政治/军事/财政/外交主干；需注意各"
   },
   {
    "who": "报刊/回忆录/口述/后世研究（Wright、金冲及/胡绳武、Crossley、Spence 等）",
    "perspective": "多视角：政治史/宪政史/地方史/社会史/外交史；对共和/",
    "note": "本席复合/推断与争议并列的依据；不把"
   }
  ],
  "silences": [
   {
    "who": "会党/士兵/农民/城市贫民/妇女/少数民族",
    "what": "军饷/秩序/负担/土地/权利/家庭/迁徙/暴力",
    "why": "党人/清廷/北洋/报刊多以“军民/秩序/募捐/财政”对象记录；自述少；多经后世研",
    "evidence_status": "inferred",
    "recorded_by": [
     "党人/军政府/清廷/北洋/报刊",
     "后世研究/口述/地方志"
    ],
    "perspective": "不把会党/士兵/农民/妇女/少数民族写成“愚昧/被动/暴民/统一”；有动"
   },
   {
    "who": "立宪派/士绅/商会/学生/旧官僚/满人",
    "what": "保路/自治/议会/财政/满汉/秩序/权利",
    "why": "各方档案/报刊以“立宪/自治/保路/财政/秩序”记录；个体自述有限；多经后世研究",
    "evidence_status": "debated",
    "recorded_by": [
     "清廷/咨议局/商会/报刊",
     "回忆录/后世研究"
    ],
    "perspective": "立宪派/士绅/满人/旧官僚并非“单一反动/守旧/愚昧”；有改革/恐慌/妥"
   }
  ],
  "silences_note": "上述“沉默”是记录视角的结构性偏差；本席把会党/士兵/农民/妇女/少数民族/满人经验标为复合/推断，不冒充确证；暴力细节简略可切具体，不设“无”。",
  "counterfactual_marks": [
   "若武昌起义/各省独立/南北议和不同，共和/君主立宪/军阀/列强路径不同。"
  ],
  "must_not_collapse": [
   "不能把 1912 清帝退位/临时政府/临时约法、五四（1919）、1927 南京、1949 写成 1911 已发生；它们是后续条件/模板/候选。",
   "不能把共和/起义写成“必然失败/必然成功/民众愚昧/单一英雄/单一汉人”；党人/立宪派/北洋/清廷/列强/农民/妇女/少数民族多视角。",
   "不能把立宪派/士绅/商会/满人/旧官僚写成“单一反动/守旧/汉奸”；有保路/自治/改革/恐慌/妥协/抵抗。",
   "不能把列强/银行团/海关/赔款/借款/承认写成“西方恩赐/单一善意/唯一决定”；多国/利益/条件性。"
  ],
  "key_debates": [
   "共和/起义成败：党人/立宪派/北洋/列强/农民/妇女。",
   "袁世凯/北洋/清廷/立宪派：议和/共和/君主立宪/帝制/军阀。"
  ],
  "sensitivity_notes": [
   "战争/起义/排满/民族/满汉：暴力与冲突简略、可切具体，不设“无”；不奖惩苦难/不设总分/善良分/统一胜利/排名。",
   "会党/士兵/农民/妇女/少数民族/满人：不写“愚昧/被动/暴民/统一/单一”；保留能动性/分化/抵抗。"
  ],
  "avoid_list": [
   "1912 清帝退位/临时政府/临时约法/五四/1927/1949 写成 1911 已发生",
   "共和必然失败/必然成功/民众愚昧/单一英雄/单一汉人",
   "立宪派/士绅/满人/旧官僚＝单一反动/守旧",
   "列强＝西方恩赐/单一善意/唯一决定"
  ],
  "notes": "W8 20c 席（1911/X1911/OZ-01）；来源真实≥3（一手+二手）。"
 },
 "objects": {
  "conditions": {
   "fact.20c.china1911.wuchang": true,
   "fact.20c.china1911.independence": true,
   "fact.20c.china1911.finance": true,
   "fact.20c.china1911.later.mayfourth-1919": false,
   "fact.20c.china1911.later.nanjing-1927": false,
   "fact.20c.china1911.later.prc-1949": false
  },
  "actors": [
   {
    "id": "actor.20c.china1911.revolutionaries",
    "name": "同盟会/党人—孙中山/黄兴/宋教仁/湖北军政府（黎元洪）",
    "archetype": [
     "ruling_coalition"
    ],
    "position": {
     "region": "OZ-01",
     "relation_instance_refs": [
      "relation.20c.china1911.revolution-qing"
     ],
     "identity": "1911 同盟会/党人—武昌起义/各省独立/共和/光复",
     "org": "同盟会—湖北军政府/各省都督府"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "同盟会—湖北军政府/各省都督府",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "同盟会—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.china1911.wuchang"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "同盟会/党人/军政府—起义/独立/共和。",
    "alliances": [
     "actor.20c.china1911.gentry-merchants"
    ],
    "rivals": [
     "actor.20c.china1911.qing-court",
     "actor.20c.china1911.yuan-beiyang"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.china1911.revolutionaries",
      "statement": "同盟会/党人—孙中山/黄兴/宋教仁/湖北军政府（黎元洪）",
      "evidence_status": "attested",
      "source_refs": [
       "孙中山全集",
       "Wright 1968"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.china1911.yuan-beiyang",
    "name": "袁世凯—北洋军—清廷内阁/总理大臣",
    "archetype": [
     "ruling_coalition"
    ],
    "position": {
     "region": "OZ-01",
     "relation_instance_refs": [
      "relation.20c.china1911.revolution-qing"
     ],
     "identity": "1911 袁世凯—北洋军/清廷内阁—镇压/议和/共和/统一",
     "org": "袁世凯—北洋军—清廷内阁"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "袁世凯—北洋军—清廷内阁",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "袁世凯—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.china1911.wuchang"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "袁世凯/北洋—镇压/议和/共和/统一。",
    "alliances": [
     "actor.20c.china1911.qing-court",
     "actor.20c.china1911.gentry-merchants"
    ],
    "rivals": [
     "actor.20c.china1911.revolutionaries",
     "清廷/皇族/满人",
     "党人/南方"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.china1911.yuan-beiyang",
      "statement": "袁世凯—北洋军—清廷内阁/总理大臣",
      "evidence_status": "attested",
      "source_refs": [
       "Wright 1968",
       "金冲及/胡绳武 1980"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.china1911.qing-court",
    "name": "清廷—隆裕太后/载沣/皇族内阁/资政院",
    "archetype": [
     "ruling_coalition"
    ],
    "position": {
     "region": "OZ-01",
     "relation_instance_refs": [
      "relation.20c.china1911.revolution-qing"
     ],
     "identity": "1911 清廷—隆裕/载沣/皇族内阁/预备立宪—镇压/君主立宪/退位",
     "org": "清廷—皇族内阁—资政院—北洋军"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "清廷—皇族内阁—资政院—北洋军",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "清廷—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.china1911.wuchang"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "清廷—镇压/君主立宪/退位。",
    "alliances": [
     "actor.20c.china1911.yuan-beiyang"
    ],
    "rivals": [
     "actor.20c.china1911.revolutionaries",
     "actor.20c.china1911.gentry-merchants（保路/自治/条件性）",
     "袁世凯/北洋"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.china1911.qing-court",
      "statement": "清廷—隆裕太后/载沣/皇族内阁/资政院",
      "evidence_status": "attested",
      "source_refs": [
       "清廷档案",
       "Wright 1968"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.china1911.gentry-merchants",
    "name": "立宪派/士绅/商会/咨议局—保路/自治/议会",
    "archetype": [
     "intermediary_executor"
    ],
    "position": {
     "region": "OZ-01",
     "relation_instance_refs": [
      "relation.20c.china1911.gentry-state"
     ],
     "identity": "1911 立宪派/士绅/商会/咨议局—保路/自治/议会/财政",
     "org": "立宪派—士绅/商会/咨议局—地方"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "立宪派—士绅/商会/咨议局—地方",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "立宪派—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.china1911.wuchang"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "立宪派/士绅/商会/咨议局—保路/自治/议会/财政。",
    "alliances": [
     "actor.20c.china1911.yuan-beiyang",
     "actor.20c.china1911.revolutionaries"
    ],
    "rivals": [
     "actor.20c.china1911.qing-court（保路/条件性）",
     "党人/会党/动乱",
     "列强/银行团（借款/条件性）"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.china1911.gentry-merchants",
      "statement": "立宪派/士绅/商会/咨议局—保路/自治/议会",
      "evidence_status": "attested",
      "source_refs": [
       "Wright 1968",
       "金冲及/胡绳武 1980"
      ]
     }
    ]
   }
  ],
  "relations": [
   {
    "id": "relation.20c.china1911.revolution-qing",
    "region_id": "OZ-01",
    "sector": "党人/军政府—清廷/北洋—战争/议和/共和/独立",
    "type": "党人/军政府~清廷/北洋军（对抗/议和/条件性）",
    "fields": {
     "possession_control": "清廷/北洋—北方/北京/军权；党人/军政府—南方/各省；列强—租界/海关。",
     "labor_coercion_consent": "新军/会党/民军/士兵/农民—军饷/征兵/负担/秩序；各省都督/军政府—动员。",
     "surplus_extraction": "军费/赔款/借款/关税/捐税/军饷；清廷/北洋/军政府/列强—财政；农民/商人—负担；非固定加成。",
     "exchange_credit_redistribution": "借款/赔款/军饷/财政/商会；银行团/列强/清廷/军政府/商会。",
     "membership_exit": "清/汉/满/党人/立宪派/北洋/会党；身份/阵营/剪辫/易服/独立。",
     "legitimation_opposition": "“共和/光复/独立/排满” vs “清廷/君主立宪/秩序/北洋/统一”；多方对抗/议和/条件性。"
    },
    "terms": [
     "党人/同盟会/军政府/都督府",
     "清廷/皇族内阁/北洋军/袁世凯",
     "共和/独立/光复/立宪/保路",
     "赔款/借款/军饷/列强/银行团"
    ],
    "predominance": {
     "status": "对抗/议和（1911 武昌起义—各省独立—南北对峙）；1912 临时政府为后续",
     "basis": "孙中山全集；Wright 1968；金冲及/胡绳武 1980。"
    },
    "coexistence": {
     "with": "relation.20c.china1911.gentry-state",
     "mode": "并存/交叉"
    },
    "reversal_paths": [
     "南北议和/袁世凯/清帝退位",
     "党人内部分歧/财政/裁军",
     "列强干预/借款/承认"
    ],
    "recent_changes": [
     "1911.10.10 武昌起义/各省独立/都督府；清廷/北洋/党人/立宪派/列强多方。"
    ],
    "settlement": {
     "region": "OZ-01",
     "register": "china1911_army",
     "rates": {
      "extraction": 0.3,
      "incentive": 0.3,
      "coercion": 0.4
     },
     "requires": [
      "fact.20c.china1911.wuchang",
      "fact.20c.china1911.independence"
     ],
     "note": "期结算示意：军费/动员/秩序/财政的提取—激励—强制组合；内部示意，非固定加成。"
    },
    "sources": [
     "孙中山全集",
     "Wright 1968",
     "金冲及/胡绳武 1980"
    ]
   },
   {
    "id": "relation.20c.china1911.gentry-state",
    "region_id": "OZ-01",
    "sector": "士绅/商会/立宪派—清廷/党人/列强—保路/自治/财政/借款",
    "type": "士绅/商会/立宪派~清廷/党人/列强（保路/自治/财政/条件性）",
    "fields": {
     "possession_control": "士绅/商会—路权/矿权/地方事业/财产；清廷/列强—路权/借款/租界；党人/军政府—财政/秩序。",
     "labor_coercion_consent": "商人/市民/农民/工人—保路/捐税/军饷/秩序；士绅/商会—动员/自治。",
     "surplus_extraction": "捐税/军饷/借款/路权/地方财政；士绅/商会/清廷/军政府/列强；商民/农民—负担；非固定加成。",
     "exchange_credit_redistribution": "借款/赔款/路权/商会/财政/信用；列强/银行团/士绅/商会/清廷/军政府。",
     "membership_exit": "士绅/商会/立宪派/咨议局/清廷/党人/列强；身份/阵营/自治/独立。",
     "legitimation_opposition": "“保路/自治/立宪/议会/秩序” vs “铁路国有/借款/皇族内阁/革命/动乱”；多方合作/对抗/条件性。"
    },
    "terms": [
     "士绅/商会/立宪派/咨议局/保路",
     "路权/矿权/借款/赔款/捐税/自治",
     "清廷/皇族内阁/党人/列强/银行团",
     "秩序/财产/议会/宪政"
    ],
    "predominance": {
     "status": "保路/自治/财政（1911 各省/城市）；共和/独立冲击",
     "basis": "Wright 1968；金冲及/胡绳武 1980；Crossley 2010。"
    },
    "coexistence": {
     "with": "relation.20c.china1911.revolution-qing",
     "mode": "并存/交叉"
    },
    "reversal_paths": [
     "保路/自治/议会/立宪",
     "共和/独立/临时政府",
     "列强借款/承认/秩序"
    ],
    "recent_changes": [
     "1911 保路运动/铁路国有/皇族内阁/各省咨议局/商会；共和/独立冲击。"
    ],
    "settlement": {
     "region": "OZ-01",
     "register": "china1911_finance",
     "rates": {
      "extraction": 0.3,
      "incentive": 0.4,
      "coercion": 0.3
     },
     "requires": [
      "fact.20c.china1911.finance"
     ],
     "note": "期结算示意：财政/借款/保路/自治的提取—激励—强制组合；内部示意，非固定加成。"
    },
    "sources": [
     "Wright 1968",
     "金冲及/胡绳武 1980",
     "Crossley 2010"
    ]
   }
  ],
  "institutions": [
   {
    "id": "institution.20c.china1911.military-gov",
    "type": "湖北军政府—各省都督府/咨议局—共和/独立/财政/军务",
    "carrier": "党人/军政府/都督/立宪派/士绅/商会—湖北/各省",
    "rules": [
     "湖北军政府—都督/议会—共和/独立/军务/财政/民政；各省都督府/咨议局/商会—独立/保路/自治。",
     "1912 临时政府/临时参议院/临时约法为后续；党人/立宪派/军政府内部张力。"
    ],
    "resources": [
     "党人/新军/会党/都督/军政府—军政",
     "各省都督府/咨议局/商会—财政/自治",
     "共和/光复/独立—号召"
    ],
    "venue_refs": [
     "venue.20c.china1911.wuchang"
    ],
    "creation_conditions": [
     "fact.20c.china1911.wuchang"
    ],
    "evidence": [
     {
      "id": "ev.inst.20c.china1911.military-gov",
      "statement": "1911 湖北军政府/各省都督府—共和/独立/军务/财政；1912 临时政府为后续。",
      "evidence_status": "attested",
      "source_refs": [
       "孙中山全集",
       "Wright 1968"
      ]
     }
    ],
    "lifecycle": {
     "capture": [
      {
       "trigger": "党人/军政府/都督—共和/独立/军务/财政；立宪派/士绅/商会—参与/妥协",
       "who_benefits": "党人/都督/士绅/商会/列强",
       "who_bears": "会党/士兵/农民/妇女/少数民族—军饷/秩序/负担/暴力",
       "evidence": "Wright 1968；金冲及/胡绳武 1980。",
       "consequence": "共和/独立/军政府；有动员/分歧/妥协/代价。"
      }
     ],
     "co_optation": [],
     "reinterpretation": [],
     "corruption": []
    },
    "notes": "非“已完成/单一/必然成功”；1912 临时政府/临时约法为后续。"
   }
  ],
  "venues": [
   {
    "id": "venue.20c.china1911.wuchang",
    "name": "武昌—湖北军政府/新军/会党/起义（1911.10.10）",
    "who_enters": [
     "新军/会党/党人/士兵/湖北军政府",
     "立宪派/士绅/商会/农民/妇女"
    ],
    "procedure": [
     "武昌起义/军政府/都督/议会/军务/财政（1911.10.10）",
     "各省响应/独立/北伐/议和"
    ],
    "veto_points": [
     "党人/军政府/都督",
     "清廷/北洋军",
     "立宪派/士绅/商会/列强"
    ],
    "scope": "武昌/湖北—起义/军政府/共和/独立；1911",
    "records_leakage": {
     "records": "孙中山全集/军政府/报刊/回忆录/研究",
     "leakage": "会党/士兵/农民/妇女/少数民族多无自述；经后世研究/口述重构"
    },
    "active_when": [
     "1911.10（武昌起义）"
    ],
    "evidence": [
     {
      "id": "ev.venue.20c.china1911.wuchang",
      "statement": "1911.10.10 武昌起义/湖北军政府/新军/会党；各省响应/独立；共和/军政府/议和。",
      "evidence_status": "attested",
      "source_refs": [
       "孙中山全集",
       "Wright 1968"
      ]
     }
    ],
    "notes": "非“单一革命/必然成功/暴民”；多行动者/代价/争议。"
   }
  ],
  "traditions": [
   {
    "id": "tradition.20c.china1911.republican",
    "local_name": "排满—光复—共和—民权（1894—1911）",
    "category": "philosophy",
    "provenance": {
     "period": "1894—1911（兴中会/同盟会—排满/光复/共和；本席入局 1911）",
     "era_band": "EXT20",
     "year_start": 1894,
     "year_end": 1911,
     "region": "OZ-01"
    },
    "texts": {
     "oral": [
      "排满/光复/共和/民权/驱除鞑虏（口传/报刊/会党/条件性）",
      "华侨/新军/会党/学生—共和/光复"
     ],
     "written": [
      "《民报》/《孙中山全集》/同盟会纲领",
      "Wright 1968；金冲及/胡绳武 1980"
     ]
    },
    "symbols": [
     "驱除鞑虏/恢复中华/创立民国/平均地权",
     "共和/民权/光复/独立/五族共和"
    ],
    "concepts": [
     "term.modern.nationalism",
     "term.modern.democracy",
     "term.early.minben",
     "排满/光复/共和/民权"
    ],
    "carriers": [
     "同盟会/党人/新军/会党/华侨/学生/妇女",
     "孙中山/黄兴/宋教仁/黎元洪"
    ],
    "institutions": [
     {
      "name": "同盟会—党人—军政府"
     },
     {
      "name": "会党/新军/华侨/报刊"
     }
    ],
    "status": {
     "state": "1894—1911 排满/光复/共和/民权；1911 武昌起义/各省独立；1912 临时政府/五四/1927。",
     "evidence": "Wright 1968；金冲及/胡绳武 1980；Crossley 2010。"
    },
    "reinterpretation_evidence": [
     "1911 后—共和/临时政府/五族共和等重释。",
     "后世/研究重释共和/起义/排满/孙中山/袁世凯。"
    ],
    "translation_chain": [],
    "sources": [
     "《孙中山全集》/《民报》；Wright 1968；金冲及/胡绳武 1980"
    ],
    "linked_currents": [
     "current.20c.china1911.republic"
    ],
    "misreadings": [
     "把共和/光复读成“必然失败/民众愚昧/单一汉人/单一英雄”",
     "把排满读成“种族仇恨本质/单一民族”"
    ],
    "reachability": {
     "rarity": "common",
     "basis": "1911 年入场即具（共和/光复/同盟会）",
     "path": "seat.20c.east-asia-core.china-republic-1911 1911 初始传统",
     "seat_refs": [
      "seat.20c.east-asia-core.china-republic-1911"
     ],
     "year_window": [
      1911,
      1930
     ]
    }
   },
   {
    "id": "tradition.20c.china1911.constitutional",
    "local_name": "立宪—自治—保路—议会（1905—1911）",
    "category": "law",
    "provenance": {
     "period": "1905—1911（预备立宪/咨议局/保路；本席入局 1911）",
     "era_band": "EXT20",
     "year_start": 1905,
     "year_end": 1911,
     "region": "OZ-01"
    },
    "texts": {
     "oral": [
      "立宪/自治/保路/议会/咨议局/绅商（口传/报刊/条件性）",
      "士绅/商会/咨议局/学生—请愿/保路/自治"
     ],
     "written": [
      "《钦定宪法大纲》（1908）/《咨议局章程》/保路文献/报刊",
      "Wright 1968；Crossley 2010"
     ]
    },
    "symbols": [
     "立宪/议会/咨议局/自治/保路/绅商",
     "预备立宪/皇族内阁/资政院/钦定宪法大纲"
    ],
    "concepts": [
     "term.modern.liberalism",
     "term.early.reform-fa",
     "term.modern.democracy",
     "立宪/自治/议会/保路/咨议局"
    ],
    "carriers": [
     "士绅/商会/立宪派/咨议局/学生/报刊",
     "清廷/皇族内阁/资政院/地方官"
    ],
    "institutions": [
     {
      "name": "咨议局/资政院/商会—立宪/自治/保路"
     },
     {
      "name": "清廷—预备立宪/皇族内阁"
     }
    ],
    "status": {
     "state": "1905—1911 立宪/自治/保路/议会；1911 保路/各省独立；1912 临时约法。",
     "evidence": "Wright 1968；Crossley 2010。"
    },
    "reinterpretation_evidence": [
     "1911 后—立宪/议会/自治/共和等重释。",
     "后世/研究重释立宪派/士绅/保路。"
    ],
    "translation_chain": [],
    "sources": [
     "《钦定宪法大纲》/《咨议局章程》；Wright 1968；Crossley 2010"
    ],
    "linked_currents": [
     "current.20c.china1911.constitutionalism"
    ],
    "misreadings": [
     "把立宪派/士绅读成“单一反动/守旧/工具”",
     "把保路/自治读成“现代民主/地方主义本质”"
    ],
    "reachability": {
     "rarity": "common",
     "basis": "1911 年入场即具（保路/自治/咨议局）",
     "path": "seat.20c.east-asia-core.china-republic-1911 1911 初始传统",
     "seat_refs": [
      "seat.20c.east-asia-core.china-republic-1911"
     ],
     "year_window": [
      1911,
      1930
     ]
    }
   }
  ],
  "currents": [
   {
    "id": "current.20c.china1911.republic",
    "context": {
     "region": "OZ-01",
     "era": "20c",
     "year": 1911,
     "band_id": "EXT20",
     "seat": "seat.20c.east-asia-core.china-republic-1911",
     "society": "1911 中国—同盟会/党人/军政府/会党/新军/华侨/立宪派/清廷",
     "conditions": [
      "fact.20c.china1911.wuchang",
      "fact.20c.china1911.independence"
     ],
     "carriers": [
      "actor.20c.china1911.revolutionaries",
      "actor.20c.china1911.gentry-merchants"
     ]
    },
    "local_name": "共和—独立—光复（1911）",
    "gloss": "共和—独立—光复（1911）；入场即具。",
    "claims": {
     "authority": "权威/主导。",
     "obligation": "义务/抵抗。",
     "wealth_labor": "资源/分配；条件性。",
     "family_gender": "家庭/性别。",
     "sacred_ritual": "礼俗/仪式。",
     "membership": "身份/边界。"
    },
    "derived_from": {
     "tradition_refs": [
      "tradition.20c.china1911.republican"
     ],
     "concept_refs": [
      "term.modern.nationalism",
      "term.modern.democracy"
     ],
     "text_refs": [
      "《民报》/《孙中山全集》",
      "Wright 1968"
     ],
     "formation_schema_ref": "",
     "triggering_facts": [
      "fact.20c.china1911.wuchang"
     ]
    },
    "linked_traditions": [
     "tradition.20c.china1911.republican",
     "tradition.20c.china1911.constitutional"
    ],
    "interface_hooks": [],
    "carriers": [
     "actor.20c.china1911.revolutionaries",
     "actor.20c.china1911.gentry-merchants"
    ],
    "organizations": [
     {
      "name": "同盟会/党人/军政府"
     }
    ],
    "institutions": [
     {
      "name": "湖北军政府/各省都督府"
     }
    ],
    "channels": [
     {
      "name": "同盟会/报刊/会党/新军—共和/光复"
     }
    ],
    "patrons": [
     {
      "name": "孙中山/黄兴/宋教仁/黎元洪"
     }
    ],
    "actions": [
     {
      "name": "武昌起义/各省独立（1911）"
     }
    ],
    "texts_slogans": [
     "驱除鞑虏/恢复中华/创立民国/平均地权"
    ],
    "stance_to": {
     "relation": "党人/军政府—清廷/北洋/立宪派/列强",
     "goal": "支持“共和/独立/光复/民权”",
     "policy": "支持 policy.20c.china1911.republic / negotiation"
    },
    "allies": [
     {
      "name": "actor.20c.china1911.gentry-merchants"
     },
     {
      "name": "actor.20c.china1911.women"
     }
    ],
    "opponents": [
     {
      "name": "actor.20c.china1911.qing-court"
     },
     {
      "name": "actor.20c.china1911.yuan-beiyang"
     }
    ],
    "repression": [
     {
      "note": "动员/强制/代价—民众承担。"
     }
    ],
    "co_optation": [
     {
      "note": "吸纳部分群体；被排除者抵抗。"
     }
    ],
    "factions": [
     {
      "name": "同盟会/党人—孙中山/黄兴"
     }
    ],
    "recent_evidence": [
     "入场即具。"
    ],
    "appears_if": [
     "fact.20c.china1911.wuchang",
     "fact.20c.china1911.independence"
    ],
    "cannot_if": [],
    "status": {
     "state": "在行（1911）；后续为条件。",
     "evidence": "《孙中山全集》；Wright 1968；金冲及/胡绳武 1980"
    },
    "sources": [
     {
      "label": "《孙中山全集》；Wright 1968；金冲及/胡绳武 1980",
      "type": "secondary",
      "note": "多视角。"
     }
    ],
    "reachability": {
     "rarity": "common",
     "basis": "1911 年入场即具条件（wuchang/independence）",
     "path": "seat.20c.east-asia-core.china-republic-1911 1911 初始思潮",
     "seat_refs": [
      "seat.20c.east-asia-core.china-republic-1911"
     ],
     "year_window": [
      1911,
      1930
     ]
    }
   },
   {
    "id": "current.20c.china1911.constitutionalism",
    "context": {
     "region": "OZ-01",
     "era": "20c",
     "year": 1911,
     "band_id": "EXT20",
     "seat": "seat.20c.east-asia-core.china-republic-1911",
     "society": "1911 中国—士绅/商会/立宪派/咨议局/学生/清廷",
     "conditions": [
      "fact.20c.china1911.finance"
     ],
     "carriers": [
      "actor.20c.china1911.gentry-merchants",
      "actor.20c.china1911.qing-court"
     ]
    },
    "local_name": "立宪—自治—保路—议会（1911）",
    "gloss": "立宪—自治—保路—议会（1911）；入场即具。",
    "claims": {
     "authority": "权威/主导。",
     "obligation": "义务/抵抗。",
     "wealth_labor": "资源/分配；条件性。",
     "family_gender": "家庭/性别。",
     "sacred_ritual": "礼俗/仪式。",
     "membership": "身份/边界。"
    },
    "derived_from": {
     "tradition_refs": [
      "tradition.20c.china1911.constitutional"
     ],
     "concept_refs": [
      "term.modern.liberalism",
      "term.early.reform-fa"
     ],
     "text_refs": [
      "《钦定宪法大纲》",
      "Wright 1968"
     ],
     "formation_schema_ref": "",
     "triggering_facts": [
      "fact.20c.china1911.finance"
     ]
    },
    "linked_traditions": [
     "tradition.20c.china1911.constitutional",
     "tradition.20c.china1911.republican"
    ],
    "interface_hooks": [],
    "carriers": [
     "actor.20c.china1911.gentry-merchants",
     "actor.20c.china1911.qing-court"
    ],
    "organizations": [
     {
      "name": "咨议局/资政院/商会/立宪派"
     }
    ],
    "institutions": [
     {
      "name": "咨议局/资政院—立宪/自治"
     }
    ],
    "channels": [
     {
      "name": "咨议局/商会/报刊—保路/自治/请愿"
     }
    ],
    "patrons": [
     {
      "name": "立宪派/士绅/商会/咨议局"
     }
    ],
    "actions": [
     {
      "name": "保路/自治/议会/请愿（1911）"
     }
    ],
    "texts_slogans": [
     "立宪/议会/咨议局/自治/保路"
    ],
    "stance_to": {
     "relation": "士绅/商会/立宪派—清廷/党人/列强—保路/自治/财政",
     "goal": "支持“立宪/自治/议会/保路”",
     "policy": "支持 policy.20c.china1911.negotiation"
    },
    "allies": [
     {
      "name": "actor.20c.china1911.gentry-merchants"
     },
     {
      "name": "actor.20c.china1911.qing-court"
     }
    ],
    "opponents": [
     {
      "name": "清廷/皇族内阁（保路/集权/条件性）"
     },
     {
      "name": "党人/会党/动乱"
     }
    ],
    "repression": [
     {
      "note": "动员/强制/代价—民众承担。"
     }
    ],
    "co_optation": [
     {
      "note": "吸纳部分群体；被排除者抵抗。"
     }
    ],
    "factions": [
     {
      "name": "立宪派/咨议局/士绅"
     }
    ],
    "recent_evidence": [
     "入场即具。"
    ],
    "appears_if": [
     "fact.20c.china1911.finance"
    ],
    "cannot_if": [],
    "status": {
     "state": "在行（1911）；后续为条件。",
     "evidence": "《钦定宪法大纲》；Wright 1968；Crossley 2010"
    },
    "sources": [
     {
      "label": "《钦定宪法大纲》；Wright 1968；Crossley 2010",
      "type": "secondary",
      "note": "多视角。"
     }
    ],
    "reachability": {
     "rarity": "common",
     "basis": "1911 年入场即具条件（finance）",
     "path": "seat.20c.east-asia-core.china-republic-1911 1911 初始思潮",
     "seat_refs": [
      "seat.20c.east-asia-core.china-republic-1911"
     ],
     "year_window": [
      1911,
      1930
     ]
    }
   }
  ],
  "programs": [
   {
    "program_id": "program.20c.china1911.republic",
    "emic_name": "同盟会—共和—光复—各省独立（1911）",
    "gloss": "同盟会—共和—光复—各省独立（1911）；条件性。",
    "source_current_refs": [
     "current.20c.china1911.republic"
    ],
    "tradition_refs": [
     "tradition.20c.china1911.republican"
    ],
    "concept_refs": [
     "term.modern.nationalism",
     "term.modern.democracy"
    ],
    "diagnosis": "同盟会—共和—光复—各省独立（1911）：多行动者/条件性/代价/争议。",
    "claims": [
     "主张/动员"
    ],
    "goals": [
     {
      "claim": "目标",
      "priority": "首要",
      "note": "条件性。"
     }
    ],
    "means": [
     {
      "means": "组织/政策/动员",
      "conditions": [
       "fact.20c.china1911.wuchang"
      ],
      "note": "条件性。"
     }
    ],
    "timetable": {
     "order": [
      "1911 入场"
     ],
     "horizons": [
      {
       "year": 1911,
       "note": "入场"
      }
     ],
     "note": "条件性。"
    },
    "supporters": [
     {
      "name": "actor.20c.china1911.revolutionaries"
     },
     {
      "name": "actor.20c.china1911.gentry-merchants"
     }
    ],
    "bearers": [
     "actor.20c.china1911.revolutionaries",
     "会党/新军/士兵/华侨/学生/妇女"
    ],
    "organizations": [
     {
      "name": "同盟会/党人/军政府"
     }
    ],
    "patrons": [
     {
      "name": "孙中山/黄兴/宋教仁/黎元洪"
     }
    ],
    "beneficiaries": [
     "支持群体"
    ],
    "burden_bearers": [
     "民众/基层"
    ],
    "opponents": [
     {
      "name": "actor.20c.china1911.qing-court"
     },
     {
      "name": "actor.20c.china1911.yuan-beiyang"
     }
    ],
    "rivals": [
     {
      "name": "actor.20c.china1911.yuan-beiyang"
     },
     {
      "name": "立宪派/士绅/旧官僚—分歧"
     }
    ],
    "relations_to_RGP": {
     "R": [
      "relation.20c.china1911.revolution-qing",
      "relation.20c.china1911.gentry-state"
     ],
     "G": [
      "goal.20c.china1911.republic"
     ],
     "P": [
      "policy.20c.china1911.republic",
      "policy.20c.china1911.negotiation"
     ]
    },
    "conditions": {
     "appears_if": [
      "fact.20c.china1911.wuchang"
     ],
     "cannot_if": [],
     "note": "1911 即具；1912/1919/1927/1949 为后续。"
    },
    "evidence_refs": [
     "ev.program.20c.china1911.republic",
     "ev.actor.20c.china1911.revolutionaries"
    ],
    "parent_refs": [],
    "split_refs": [],
    "merge_refs": [],
    "status": "organized",
    "provenance": {
     "period": "1911—（起义/独立/共和；本席入局 1911）",
     "era_band": "EXT20",
     "year_start": 1911,
     "year_end": 1930,
     "region": "OZ-01"
    },
    "interface_hooks": [],
    "notes": "条件性。"
   },
   {
    "program_id": "program.20c.china1911.constitutionalism",
    "emic_name": "立宪派—保路—自治—议会（1911）",
    "gloss": "立宪派—保路—自治—议会（1911）；条件性。",
    "source_current_refs": [
     "current.20c.china1911.constitutionalism"
    ],
    "tradition_refs": [
     "tradition.20c.china1911.constitutional"
    ],
    "concept_refs": [
     "term.modern.liberalism",
     "term.early.reform-fa"
    ],
    "diagnosis": "立宪派—保路—自治—议会（1911）：多行动者/条件性/代价/争议。",
    "claims": [
     "主张/动员"
    ],
    "goals": [
     {
      "claim": "目标",
      "priority": "首要",
      "note": "条件性。"
     }
    ],
    "means": [
     {
      "means": "组织/政策/动员",
      "conditions": [
       "fact.20c.china1911.finance"
      ],
      "note": "条件性。"
     }
    ],
    "timetable": {
     "order": [
      "1911 入场"
     ],
     "horizons": [
      {
       "year": 1911,
       "note": "入场"
      }
     ],
     "note": "条件性。"
    },
    "supporters": [
     {
      "name": "actor.20c.china1911.gentry-merchants"
     },
     {
      "name": "actor.20c.china1911.qing-court"
     }
    ],
    "bearers": [
     "actor.20c.china1911.gentry-merchants",
     "商会/绅商/商民/士绅/学生"
    ],
    "organizations": [
     {
      "name": "咨议局/资政院/商会/立宪派"
     }
    ],
    "patrons": [
     {
      "name": "立宪派/士绅/商会/咨议局"
     }
    ],
    "beneficiaries": [
     "支持群体"
    ],
    "burden_bearers": [
     "民众/基层"
    ],
    "opponents": [
     {
      "name": "清廷/皇族内阁（集权/保路/条件性）"
     },
     {
      "name": "党人/会党/动乱"
     }
    ],
    "rivals": [
     {
      "name": "清廷/皇族内阁"
     },
     {
      "name": "党人/共和"
     }
    ],
    "relations_to_RGP": {
     "R": [
      "relation.20c.china1911.gentry-state"
     ],
     "G": [
      "goal.20c.china1911.republic"
     ],
     "P": [
      "policy.20c.china1911.negotiation"
     ]
    },
    "conditions": {
     "appears_if": [
      "fact.20c.china1911.finance"
     ],
     "cannot_if": [],
     "note": "1911 即具；1912/后续为条件。"
    },
    "evidence_refs": [
     "ev.program.20c.china1911.constitutionalism",
     "ev.actor.20c.china1911.gentry"
    ],
    "parent_refs": [],
    "split_refs": [],
    "merge_refs": [],
    "status": "organized",
    "provenance": {
     "period": "1911—（保路/自治/议会；本席入局 1911）",
     "era_band": "EXT20",
     "year_start": 1911,
     "year_end": 1930,
     "region": "OZ-01"
    },
    "interface_hooks": [],
    "notes": "条件性。"
   }
  ],
  "goalClusters": [
   {
    "id": "goal.20c.china1911.republic",
    "seat_ref": "seat.20c.east-asia-core.china-republic-1911",
    "statement": "1911 年：以同盟会/党人—武昌起义/各省独立—共和/光复/民权/军政府回应排满/保路/财政危机；立宪派/士绅/商会—保路/自治/议会。",
    "genealogy": {
     "program_refs": [
      "program.20c.china1911.republic",
      "program.20c.china1911.constitutionalism"
     ],
     "current_refs": [
      "current.20c.china1911.republic",
      "current.20c.china1911.constitutionalism"
     ],
     "tradition_refs": [
      "tradition.20c.china1911.republican",
      "tradition.20c.china1911.constitutional"
     ],
     "coalition_interests": [
      "党人/同盟会：共和/独立/光复/北伐",
      "立宪派/士绅/商会：保路/自治/议会/秩序",
      "清廷/北洋/袁世凯：镇压/君主立宪/议和/统一",
      "列强：赔款/借款/承认/租界"
     ],
     "dependencies": [
      "同盟会/党人/新军/会党/华侨",
      "各省军政府/都督府/立宪派/商会",
      "清廷/皇族内阁/北洋军/袁世凯",
      "列强/银行团/海关/赔款/借款/承认"
     ],
     "external_pressures": [
      "列强/银行团/赔款/借款/承认/干预",
      "清廷/北洋/皇族/满人—镇压/抵抗",
      "立宪派/士绅/商会—保路/自治/妥协",
      "会党/农民/妇女/少数民族—负担/权利/抵抗"
     ],
     "path_dependencies": [
      "1911.10.10 武昌起义/各省响应",
      "1911.11—12 各省独立/都督府/南北议和",
      "1912 临时政府/清帝退位/临时约法",
      "五四（1919）/1927 南京/1949"
     ],
     "historical_commitments": [
      "共和/光复/民权；立宪/保路/自治；清廷/北洋/列强关系；条件性/争议"
     ]
    },
    "supporters": [
     {
      "name": "actor.20c.china1911.revolutionaries"
     },
     {
      "name": "actor.20c.china1911.gentry-merchants"
     },
     {
      "name": "actor.20c.china1911.women"
     }
    ],
    "payers": [
     {
      "name": "会党/新军/士兵/农民/城市贫民/妇女/少数民族/满人"
     },
     {
      "name": "actor.20c.china1911.gentry-merchants（财政/捐税/条件性）"
     },
     {
      "name": "actor.20c.china1911.qing-court（被冲击/抵抗/条件性）"
     }
    ],
    "opponents": [
     {
      "name": "actor.20c.china1911.qing-court"
     },
     {
      "name": "actor.20c.china1911.yuan-beiyang"
     },
     {
      "name": "列强/旧官僚/保守"
     }
    ],
    "promise": "以共和/独立/光复/民权—军政府/议会回应排满/保路/财政危机。",
    "criteria": [
     {
      "criterion": "武昌起义/各省独立/军政府/共和是否推进",
      "test": [
       "fact.20c.china1911.wuchang",
       "fact.20c.china1911.independence"
      ]
     },
     {
      "criterion": "财政/赔款/借款/军饷/秩序是否缓解",
      "test": [
       "fact.20c.china1911.finance"
      ]
     }
    ],
    "horizon": "1911—（武昌起义/各省独立/共和/军政府）；1912 临时政府/清帝退位/临时约法、五四、1927、1949 为后续/条件性",
    "tensions": [
     "党人/共和 vs 清廷/皇族/北洋/君主立宪",
     "立宪派/士绅/商会—保路/自治/议会 vs 清廷/党人/动乱"
    ],
    "test_state": "untested",
    "reinterpretation_options": [
     "“共和/起义/独立/光复”可被党人/立宪派/清廷/北洋/列强/农民/妇女/后世研究重释（成功/失败/妥协/民众愚昧/单一英雄）；反对“必然失败/民众愚昧/单一英雄”"
    ],
    "deviation_cost": {
     "coalition": "党人/军政府/立宪派/士绅/商会/清廷/北洋/列强之间的支持/合作受损；抵抗/妥协/离心",
     "current": "共和/独立/光复/立宪/保路的正当性/信任受损；条件性",
     "note": "失信/偏离会削弱共和/军政府/立宪/保路；不必为固定惩罚数值。"
    },
    "evidence": [
     {
      "id": "ev.goal.20c.china1911.republic",
      "statement": "1911 年：以同盟会/党人—武昌起义/各省独立—共和/光复/民权/军政府回应排满/保路/财政危机；立宪派/士绅/商会—保路/自治/议会。",
      "evidence_status": "attested",
      "source_refs": [
       "Wright 1968",
       "金冲及/胡绳武 1980",
       "Crossley 2010",
       "Spence 1990"
      ]
     }
    ],
    "notes": "入口目标；后续为条件。"
   }
  ],
  "policyTemplates": [
   {
    "id": "policy.20c.china1911.qing-framework",
    "domain": "membership",
    "name": "清廷—皇族内阁/预备立宪框架（1911 在行）",
    "proposed_by": [
     "actor.20c.china1911.qing-court"
    ],
    "forum_requirements": [
     "venue.20c.china1911.wuchang"
    ],
    "vetoes": [
     "党人/军政府—独立/共和",
     "立宪派/士绅/商会—保路/自治"
    ],
    "executors": [
     "actor.20c.china1911.qing-court",
     "actor.20c.china1911.yuan-beiyang"
    ],
    "clauses": [
     "清廷—皇族内阁/资政院/预备立宪—镇压/君主立宪/秩序；北洋军/袁世凯—依赖。。",
     "承担者：党人/会党/士兵/农民/妇女/满人—镇压/负担/恐慌；清廷/皇族/旧官僚/列强—权力/借款。"
    ],
    "payments": {
     "who_pays": [
      "民众/基层"
     ],
     "who_benefits": [
      "执行者/支持群体"
     ],
     "unaccounted": [
      "被排除者/妇女/儿童"
     ]
    },
    "delays": [
     {
      "years": 0,
      "note": "入场可提。"
     }
    ],
    "distortion_directions": [
     "执行/资源/条件性偏差。"
    ],
    "conditions": [
     "fact.20c.china1911.finance"
    ],
    "if_no_action": "不维持清廷/皇族内阁/预备立宪：权威/秩序崩解。",
    "reversibility": "中等；可调整/后续。",
    "variants": [
     "1911 清廷—皇族内阁/预备立宪（入口）"
    ],
    "cross_context_examples": [
     {
      "context": "清廷—皇族内阁/预备立宪框架（1911 在行）",
      "outcome": "清廷—皇族内阁/资政院/预备立宪—镇压/君主立宪/秩序。",
      "outcome_class": "A（条件具备）",
      "sources": [
       "清廷档案",
       "Wright 1968"
      ]
     }
    ],
    "effect_hooks": [
     {
      "hook": "add_policy_clause",
      "params": {
       "clause_ref": "clause.policy.20c.china1911.qing-framework"
      }
     }
    ],
    "interface_hooks": [],
    "applies_if": {
     "regions": [
      "OZ-01"
     ],
     "era_bands": [
      "EXT20"
     ],
     "years": [
      1911,
      1913
     ],
     "facts": [
      "fact.20c.china1911.finance"
     ],
     "note": "1911—1913 清廷框架；入口 1911 即具。"
    },
    "execution": {
     "executor": "actor.20c.china1911.qing-court",
     "requires": [
      "fact.20c.china1911.finance"
     ],
     "delayYears": 0,
     "durationYears": 3,
     "flows": [
      {
       "region": "OZ-01",
       "register": "china1911_finance",
       "op": "add",
       "value": 100,
       "unit": "万两（财政/借款，示意估算）",
       "note": "清廷/皇族内阁/借款/财政；非固定加成。"
      }
     ]
    },
    "sources": [
     "清廷档案",
     "Wright 1968"
    ],
    "notes": "在行框架模板。"
   },
   {
    "id": "policy.20c.china1911.republic",
    "domain": "membership",
    "name": "共和—各省军政府/临时政府（1911 方向）",
    "proposed_by": [
     "actor.20c.china1911.revolutionaries"
    ],
    "forum_requirements": [
     "venue.20c.china1911.wuchang"
    ],
    "vetoes": [
     "清廷/北洋—镇压/条件性",
     "列强/银行团—不承认/条件性"
    ],
    "executors": [
     "actor.20c.china1911.revolutionaries",
     "actor.20c.china1911.gentry-merchants"
    ],
    "clauses": [
     "以共和/光复/独立/民权/各省军政府/都督府/议会—同盟会/党人/新军/会党/华侨/立宪派；临时政府/北伐。。",
     "承担者：会党/新军/士兵/农民/妇女/少数民族/满人—军饷/秩序/负担/救护/条件性；清廷/北洋/皇族/旧官僚—被冲击/抵抗。"
    ],
    "payments": {
     "who_pays": [
      "民众/基层"
     ],
     "who_benefits": [
      "执行者/支持群体"
     ],
     "unaccounted": [
      "被排除者/妇女/儿童"
     ]
    },
    "delays": [
     {
      "years": 0,
      "note": "入场可提。"
     }
    ],
    "distortion_directions": [
     "执行/资源/条件性偏差。"
    ],
    "conditions": [
     "fact.20c.china1911.wuchang",
     "fact.20c.china1911.independence"
    ],
    "if_no_action": "不推进共和/独立/军政府：清廷/皇族内阁/北洋延续。",
    "reversibility": "中等；可调整/后续。",
    "variants": [
     "1911 共和/各省独立/军政府（入口）"
    ],
    "cross_context_examples": [
     {
      "context": "共和—各省军政府/临时政府（1911 方向）",
      "outcome": "以共和/光复/独立/民权/各省军政府/都督府/议会—同盟会/党人/新军/会党/华侨/立宪派。",
      "outcome_class": "A（条件具备）",
      "sources": [
       "孙中山全集",
       "Wright 1968"
      ]
     }
    ],
    "effect_hooks": [
     {
      "hook": "add_policy_clause",
      "params": {
       "clause_ref": "clause.policy.20c.china1911.republic"
      }
     }
    ],
    "interface_hooks": [],
    "applies_if": {
     "regions": [
      "OZ-01"
     ],
     "era_bands": [
      "EXT20"
     ],
     "years": [
      1911,
      1913
     ],
     "facts": [
      "fact.20c.china1911.wuchang",
      "fact.20c.china1911.independence"
     ],
     "note": "1911—1913 入口可提；条件：武昌起义/各省独立。"
    },
    "execution": {
     "executor": "actor.20c.china1911.revolutionaries",
     "requires": [
      "fact.20c.china1911.wuchang",
      "fact.20c.china1911.independence"
     ],
     "delayYears": 0,
     "durationYears": 3,
     "flows": [
      {
       "region": "OZ-01",
       "register": "china1911_army",
       "op": "add",
       "value": 15,
       "unit": "万（新军/民军，示意估算）",
       "note": "共和/独立/军政府/新军/会党；非固定加成。"
      }
     ]
    },
    "sources": [
     "孙中山全集",
     "Wright 1968",
     "金冲及/胡绳武 1980"
    ],
    "notes": "在行框架模板。"
   },
   {
    "id": "policy.20c.china1911.negotiation",
    "domain": "foreign",
    "name": "南北议和—袁世凯内阁/清帝退位（1911 方向）",
    "proposed_by": [
     "actor.20c.china1911.yuan-beiyang",
     "actor.20c.china1911.gentry-merchants"
    ],
    "forum_requirements": [
     "venue.20c.china1911.wuchang"
    ],
    "vetoes": [
     "党人/军政府—共和/北伐",
     "清廷/皇族—抵抗"
    ],
    "executors": [
     "actor.20c.china1911.yuan-beiyang",
     "actor.20c.china1911.gentry-merchants"
    ],
    "clauses": [
     "以南北议和/袁世凯内阁/清帝退位/共和/统一/优待条件—清廷/北洋/党人/立宪派/列强。。",
     "承担者：党人/会党/士兵/农民/妇女/满人/少数民族—妥协/裁军/秩序/负担；袁世凯/北洋/清廷/列强—权力/借款/承认。。"
    ],
    "payments": {
     "who_pays": [
      "民众/基层"
     ],
     "who_benefits": [
      "执行者/支持群体"
     ],
     "unaccounted": [
      "被排除者/妇女/儿童"
     ]
    },
    "delays": [
     {
      "years": 0,
      "note": "入场可提。"
     }
    ],
    "distortion_directions": [
     "执行/资源/条件性偏差。"
    ],
    "conditions": [
     "fact.20c.china1911.independence",
     "fact.20c.china1911.finance"
    ],
    "if_no_action": "不推进南北议和/袁世凯内阁：南北对峙/战争延续。",
    "reversibility": "中等；可调整/后续。",
    "variants": [
     "1911 南北议和/袁世凯内阁（入口）"
    ],
    "cross_context_examples": [
     {
      "context": "南北议和—袁世凯内阁/清帝退位（1911 方向）",
      "outcome": "以南北议和/袁世凯内阁/清帝退位/共和/统一/优待条件—清廷/北洋/党人/立宪派/列强。。",
      "outcome_class": "A（条件具备）",
      "sources": [
       "Wright 1968",
       "金冲及/胡绳武 1980"
      ]
     }
    ],
    "effect_hooks": [
     {
      "hook": "add_policy_clause",
      "params": {
       "clause_ref": "clause.policy.20c.china1911.negotiation"
      }
     }
    ],
    "interface_hooks": [],
    "applies_if": {
     "regions": [
      "OZ-01"
     ],
     "era_bands": [
      "EXT20"
     ],
     "years": [
      1911,
      1913
     ],
     "facts": [
      "fact.20c.china1911.independence",
      "fact.20c.china1911.finance"
     ],
     "note": "1911—1913 入口可提；条件：各省独立/财政。"
    },
    "execution": {
     "executor": "actor.20c.china1911.yuan-beiyang",
     "requires": [
      "fact.20c.china1911.independence",
      "fact.20c.china1911.finance"
     ],
     "delayYears": 0,
     "durationYears": 3,
     "flows": [
      {
       "region": "OZ-01",
       "register": "china1911_finance",
       "op": "add",
       "value": 80,
       "unit": "万两（财政/借款，示意估算）",
       "note": "南北议和/借款/财政/统一；非固定加成。"
      }
     ]
    },
    "sources": [
     "Wright 1968",
     "金冲及/胡绳武 1980",
     "Crossley 2010"
    ],
    "notes": "在行框架模板。"
   }
  ],
  "policies": [
   {
    "id": "clause.20c.china1911.qing-framework",
    "clauseId": "clause.20c.china1911.qing-framework",
    "policyRef": "policy.20c.china1911.qing-framework",
    "status": "in_force",
    "inForce": true,
    "enactedYear": 1911,
    "proposedBy": "actor.20c.china1911.qing-court",
    "forum": "venue.20c.china1911.wuchang",
    "executors": [
     "actor.20c.china1911.qing-court",
     "actor.20c.china1911.yuan-beiyang"
    ],
    "program_refs": [
     "program.20c.china1911.constitutionalism"
    ],
    "evidence_refs": [
     "ev.clause.20c.china1911.qing-framework"
    ],
    "text": "1911 清廷—皇族内阁/预备立宪在行：镇压/君主立宪/秩序；北洋军/袁世凯—依赖；承担者：党人/会党/士兵/农民/妇女/满人—镇压/负担/恐慌；清廷/皇族/旧官僚/列强—权力/借款。",
    "execution": {
     "executor": "actor.20c.china1911.qing-court",
     "requires": [
      "fact.20c.china1911.finance"
     ],
     "delayYears": 0,
     "durationYears": 3,
     "flows": [
      {
       "region": "OZ-01",
       "register": "china1911_finance",
       "op": "add",
       "value": 100,
       "unit": "万两（财政/借款，示意估算）",
       "note": "清廷/皇族内阁/借款/财政；非固定加成。"
      }
     ]
    },
    "notes": "在行 clause；引用框架模板。"
   }
  ],
  "obligations": [
   {
    "id": "obligation.20c.china1911.finance",
    "instance": "relation.20c.china1911.gentry-state",
    "type": "财政/赔款/借款/军饷—清廷/军政府—商民/农民",
    "terms": "商民/士绅/商会/农民/各省—捐税/军饷/赔款/借款/保路负担；清廷/北洋/军政府/列强—财政/借款/关税。",
    "status": "active",
    "addedYear": 1911,
    "executor": "actor.20c.china1911.qing-court",
    "execution": {
     "executor": "actor.20c.china1911.qing-court",
     "requires": [
      "fact.20c.china1911.finance"
     ],
     "delayYears": 0,
     "durationYears": 3,
     "flows": [
      {
       "region": "OZ-01",
       "register": "china1911_finance",
       "op": "add",
       "value": 50,
       "unit": "万两（财政/借款，示意估算）",
       "note": "捐税/军饷/赔款/借款/财政；非固定加成。"
      }
     ]
    },
    "consequence": {
     "note": "拖欠/逃避→财政/军饷/军心/商民/农民负担；无固定数值。"
    },
    "evidence_refs": [
     "ev.obligation.20c.china1911.finance"
    ],
    "notes": "义务：财政/军饷/赔款；1911 内即具。"
   }
  ],
  "outcomes": [
   {
    "id": "outcome.20c.china1911.republic",
    "who_orders": [
     {
      "name": "同盟会/党人/军政府—武昌起义/各省独立/共和"
     },
     {
      "name": "清廷/皇族内阁/袁世凯/北洋—镇压/君主立宪/议和"
     }
    ],
    "who_executes": [
     {
      "name": "新军/会党/民军/士兵/都督府/立宪派/士绅/商会"
     },
     {
      "name": "清廷/北洋军/地方官/列强"
     }
    ],
    "who_bears": [
     {
      "name": "会党/新军/士兵/农民/城市贫民/妇女/少数民族/满人"
     },
     {
      "name": "商民/士绅/商会/学生/立宪派（捐款/捐税/秩序/条件性）"
     }
    ],
    "harms": [
     "起义/独立/战争/镇压/军饷/秩序/负担/逃亡/失地",
     "财政/赔款/借款/捐税/军费—商民/农民/城市贫民承担",
     "妇女/少数民族/满人/会党—权利/歧视/恐慌/暴力",
     "列强/银行团/借款/承认/租界—利益/条件性",
     "评价争议"
    ],
    "magnitude": {
     "basis": "1911 起义/战争/财政/伤亡/各省独立等无单一确数；统计有争议；本席不写精确数字；以示意/估算标注。",
     "note": "不写具体死亡/伤亡/军额/借款数。"
    },
    "distribution": "党人/军政府/都督/华侨/立宪派/士绅/商会—共和/独立/参与/条件性；会党/士兵/农民/妇女/少数民族/满人/城市贫民—军饷/秩序/负担/代价；清廷/皇族/旧官僚/北洋—被冲击/抵抗/条件性；列强—借款/承认/条件性。",
    "text_concise": "1911 武昌起义/各省独立—共和/光复/立宪/保路；会党/士兵/农民/妇女/少数民族/满人/商民承担；清廷/北洋/列强多方。",
    "text_explicit": "1911.10.10 武昌起义；湖北军政府/各省都督府—独立/共和/光复；同盟会/党人/新军/会党/华侨/学生/妇女—参与/动员；立宪派/士绅/商会/咨议局—保路/自治/议会/财政；清廷/皇族内阁/资政院/北洋军/袁世凯—镇压/君主立宪/议和；列强/银行团/海关/赔款/借款/承认/租界；会党/士兵/农民/城市贫民/妇女/少数民族/满人承受军饷/秩序/负担/暴力/失地；1912 临时政府/清帝退位/临时约法、五四/1927/1949 为后续；不是“共和必然失败/必然成功/民众愚昧/单一英雄/单一汉人/西方恩赐”。",
    "mechanism_effects": [
     "emit_consequence",
     "set_flag",
     "change_register"
    ],
    "sources": [
     "孙中山全集",
     "Wright 1968",
     "金冲及/胡绳武 1980",
     "Crossley 2010",
     "Spence 1990"
    ],
    "contestation": [
     {
      "note": "共和/起义/清廷/袁世凯/立宪派/列强/农民/妇女有争议；不同史料（党人/清廷/北洋/立宪派/列强/后世研究）立场不同；本席不写单一结论/精确数字。"
     }
    ],
    "memory": {
     "note": "《孙中山全集》/《临时政府公报》/清廷档案/报刊/回忆录/后世研究（Wright、金冲及/胡绳武、Crossley、Spence）记 1911 起义/独立/共和/立宪/保路；会党/士兵/农民/妇女/少数民族/满人多经他者记录。"
    },
    "accounting": {
     "counted": [
      "党人/军政府/都督/华侨/立宪派/士绅/商会—共和/独立/参与",
      "清廷/皇族/北洋/旧官僚/列强—镇压/议和/借款/承认"
     ],
     "uncounted": [
      "会党/新军/士兵/农民/城市贫民/妇女/少数民族/满人/商民—军饷/秩序/负担/代价"
     ],
     "note": "上记为内部/对照用；不设总分/善良分/统一胜利/排名。"
    }
   }
  ],
  "facts": [
   {
    "id": "fact.20c.china1911.wuchang",
    "region_id": "OZ-01",
    "domain": "武昌起义—湖北军政府—各省响应（1911.10）",
    "aspect": "合",
    "statement": "1911.10.10 武昌起义/湖北军政府/黎元洪；新军/会党/党人/立宪派；各省响应/独立；共和/光复/立宪/保路。",
    "evidence": "《孙中山全集》；Wright 1968；金冲及/胡绳武 1980。",
    "carrier": [
     "actor.20c.china1911.revolutionaries",
     "actor.20c.china1911.gentry-merchants"
    ],
    "constraint": "1911.10 即具；1912 临时政府/五四/1927/1949 为后续；条件性/争议。",
    "trend": {
     "direction": "improving",
     "evidence": "1911.10.10 武昌起义/各省响应；1912 临时政府。"
    },
    "valid_from": 1911,
    "valid_to": 1930,
    "sources": [
     "孙中山全集",
     "Wright 1968",
     "金冲及/胡绳武 1980"
    ]
   },
   {
    "id": "fact.20c.china1911.independence",
    "region_id": "OZ-01",
    "domain": "各省独立—都督府—南北议和（1911.11—12）",
    "aspect": "合",
    "statement": "1911.11—12 各省独立/都督府/咨议局/商会；党人/立宪派/旧官僚/新军/会党；清廷/北洋/袁世凯—镇压/议和；共和/君主立宪/统一。",
    "evidence": "Wright 1968；金冲及/胡绳武 1980；Spence 1990。",
    "carrier": [
     "actor.20c.china1911.revolutionaries",
     "actor.20c.china1911.yuan-beiyang"
    ],
    "constraint": "1911.11—12 即具；1912 临时政府/清帝退位；条件性/争议。",
    "trend": {
     "direction": "improving",
     "evidence": "1911.11—12 各省独立/都督府/南北议和。"
    },
    "valid_from": 1911,
    "valid_to": 1930,
    "sources": [
     "Wright 1968",
     "金冲及/胡绳武 1980",
     "Spence 1990"
    ]
   }
  ],
  "registers": [
   {
    "id": "register.20c.china1911.army",
    "region": "OZ-01",
    "register": "china1911_army",
    "value": 20,
    "unit": "万（新军/民军，示意估算）",
    "year": 1911,
    "basis": "1911 新军/会党/民军；示意估算",
    "note": "登记量；入口 20；共和/军政府/节点叠加；非精确统计。"
   },
   {
    "id": "register.20c.china1911.finance",
    "region": "OZ-01",
    "register": "china1911_finance",
    "value": 100,
    "unit": "万两（财政/借款，示意估算）",
    "year": 1911,
    "basis": "1911 财政/借款/赔款/保路；示意估算",
    "note": "登记量；入口 100；清廷/议和/节点叠加；非精确统计。"
   }
  ],
  "events": [
   {
    "id": "event.20c.china1911.republic-1911",
    "name": "1911 武昌起义—各省独立—共和/君主立宪选择",
    "summary": "1911.10.10 武昌起义/湖北军政府；各省响应/独立/都督府；共和/光复 vs 清廷/皇族内阁/袁世凯/北洋—镇压/君主立宪/议和；立宪派/士绅/商会/列强多方；会党/士兵/农民/妇女/少数民族/满人承担。",
    "trigger": {
     "appears_if": [
      "fact.20c.china1911.wuchang"
     ],
     "windowYears": 1,
     "once": true,
     "severity": "major",
     "ignorable": true
    },
    "options": [
     {
      "id": "republic",
      "label": "各省独立/共和/军政府—推举都督/议会/北伐（共和/光复方向）",
      "executor": "actor.20c.china1911.revolutionaries",
      "conditions": [
       "fact.20c.china1911.wuchang"
      ],
      "effects": [
       {
        "hook": "change_register",
        "params": {
         "region": "OZ-01",
         "register": "china1911_army",
         "op": "add",
         "value": 15,
         "unit": "万（新军/民军，示意估算）"
        }
       },
       {
        "hook": "set_flag",
        "params": {
         "key": "china1911.event.republic",
         "value": true
        }
       }
      ],
      "H": {
       "who_orders": "同盟会/党人/军政府—共和/独立/光复",
       "who_executes": "新军/会党/民军/都督府/立宪派/士绅/商会",
       "who_bears": [
        "会党/新军/士兵/农民/城市贫民/妇女/少数民族/满人",
        "商民/士绅/商会/学生（捐款/捐税/秩序/条件性）"
       ],
       "harms": [
        "起义/独立/战争/军饷/秩序/负担/逃亡/失地",
        "财政/捐税/借款/军费—商民/农民/城市贫民承担",
        "清廷/皇族/满人/旧官僚—被冲击/恐慌/抵抗"
       ],
       "text_concise": "1911 各省独立/共和/军政府；会党/士兵/农民/妇女/满人/商民承担；清廷/北洋/列强多方。",
       "text_explicit": "1911.10.10 武昌起义后各省独立/都督府/议会/军政府—共和/光复/独立/民权；同盟会/党人/新军/会党/华侨/学生/妇女—参与；清廷/皇族内阁/北洋/袁世凯—镇压/君主立宪/议和；列强—借款/承认/条件性；会党/士兵/农民/城市贫民/妇女/少数民族/满人/商民承受军饷/秩序/负担/暴力/失地；1912 临时政府/清帝退位/五四/1927/1949 为后续；不是“共和必然失败/必然成功/民众愚昧/单一英雄/单一汉人”。",
       "mechanism_effects": [
        "change_register",
        "set_flag"
       ],
       "evidence_refs": [
        "孙中山全集",
        "Wright 1968",
        "金冲及/胡绳武 1980"
       ],
       "accounting": {
        "counted": [
         "党人/军政府/都督/立宪派/士绅/商会—共和/独立/参与"
        ],
        "uncounted": [
         "会党/新军/士兵/农民/城市贫民/妇女/少数民族/满人/商民—军饷/秩序/负担"
        ],
        "note": "不设总分/善良分/统一胜利/排名；不奖惩苦难。"
       }
      }
     },
     {
      "id": "constitutional-monarchy",
      "label": "清廷—皇族内阁/君主立宪/袁世凯内阁—镇压/议和",
      "executor": "actor.20c.china1911.qing-court",
      "conditions": [
       "fact.20c.china1911.finance"
      ],
      "effects": [
       {
        "hook": "set_flag",
        "params": {
         "key": "china1911.event.constitutional-monarchy",
         "value": true
        }
       },
       {
        "hook": "change_register",
        "params": {
         "region": "OZ-01",
         "register": "china1911_finance",
         "op": "add",
         "value": 80,
         "unit": "万两（财政/借款，示意估算）"
        }
       }
      ],
      "H": {
       "who_orders": "清廷/皇族内阁/袁世凯/北洋—君主立宪/镇压/议和",
       "who_executes": "清廷/皇族内阁/北洋军/地方官/立宪派",
       "who_bears": [
        "党人/会党/新军/士兵/农民/妇女/满人/少数民族—镇压/负担/恐慌",
        "商民/士绅/商会/立宪派—捐税/借款/保路/条件性"
       ],
       "harms": [
        "镇压/议和/君主立宪—党人/会党/新军/士兵/农民/妇女/满人承受伤亡/秩序/负担",
        "财政/借款/赔款/捐税—商民/农民/城市贫民承担",
        "共和/独立/临时政府延迟/缩水"
       ],
       "text_concise": "1911 清廷/皇族内阁/袁世凯—镇压/君主立宪/议和；党人/会党/士兵/农民/妇女/满人/商民承担。",
       "text_explicit": "1911 清廷/皇族内阁/资政院/袁世凯/北洋—镇压/君主立宪/议和/统一；党人/会党/新军/士兵/农民/妇女/满人/少数民族承受镇压/伤亡/秩序/负担/恐慌；商民/士绅/商会/立宪派承受捐税/借款/保路压力；列强—借款/承认/条件性；1912 临时政府/清帝退位为后续。",
       "mechanism_effects": [
        "set_flag",
        "change_register"
       ],
       "evidence_refs": [
        "清廷档案",
        "Wright 1968",
        "Crossley 2010"
       ],
       "accounting": {
        "counted": [
         "清廷/皇族内阁/袁世凯/北洋/列强—镇压/议和/借款/承认"
        ],
        "uncounted": [
         "党人/会党/新军/士兵/农民/妇女/满人/少数民族/商民—镇压/负担/代价"
        ],
        "note": "不设总分/善良分/统一胜利/排名；不奖惩苦难。"
       }
      }
     }
    ],
    "defaultOutcome": {
     "effects": [
      {
       "hook": "set_flag",
       "params": {
        "key": "china1911.event.default",
        "value": true
       }
      }
     ],
     "H": {
      "who_orders": "党人/军政府/清廷/北洋/立宪派—起义/独立/议和",
      "who_executes": "新军/会党/民军/都督府/清廷/北洋军",
      "who_bears": [
       "会党/新军/士兵/农民/城市贫民/妇女/少数民族/满人",
       "商民/士绅/商会/立宪派（捐款/捐税/秩序/条件性）"
      ],
      "harms": [
       "起义/独立/战争/镇压/议和未及落实或走样：军饷/秩序/负担/伤亡/失地",
       "财政/借款/捐税/军费—商民/农民/城市贫民承担",
       "共和/独立/临时政府延迟/缩水"
      ],
      "text_concise": "1911 起义/独立/共和/议和未及落实或走样；会党/士兵/农民/妇女/满人/商民承担；清廷/北洋/列强多方。",
      "text_explicit": "1911 武昌起义/各省独立/共和/军政府/清廷/北洋/议和未及落实或走样：军饷/秩序/负担/伤亡/失地/财政/捐税/借款/承认/列强压力；会党/新军/士兵/农民/城市贫民/妇女/少数民族/满人/商民承受代价；清廷/皇族/北洋/立宪派/列强多方；1912 临时政府/清帝退位/五四/1927/1949 为后续。",
      "mechanism_effects": [
       "set_flag"
      ],
      "evidence_refs": [
       "Wright 1968",
       "金冲及/胡绳武 1980"
      ],
      "accounting": {
       "counted": [
        "党人/军政府/清廷/北洋/立宪派—起义/独立/议和"
       ],
       "uncounted": [
        "会党/新军/士兵/农民/城市贫民/妇女/少数民族/满人/商民—代价"
       ],
       "note": "不设总分/善良分/统一胜利/排名；不奖惩苦难。"
      }
     }
    },
    "evidence_refs": [
     "孙中山全集",
     "Wright 1968",
     "金冲及/胡绳武 1980"
    ]
   }
  ]
 }
};
export default EXT20_SEAT;
