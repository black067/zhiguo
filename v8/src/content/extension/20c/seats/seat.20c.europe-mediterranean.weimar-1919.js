// W8/W9 20c 席（精简版）：seat.20c.europe-mediterranean.weimar-1919
export const EXT20_SEAT = {
 "seat": {
  "id": "seat.20c.europe-mediterranean.weimar-1919",
  "extension": "20c",
  "dossier_ref": "dossier.20c.weimar-1919",
  "area_era_ref": "OZ-07-EXT20",
  "start_year": 1919,
  "entry_year": 1919,
  "entry_period": "X1919",
  "arena": {
   "forums": [
    "国民议会（魏玛，1919.1 选举）/总统（艾伯特）/总理/内阁—魏玛宪法（1919.8）",
    "社民党/中央党/民主党—共和国联盟；",
    "国防军/自由军团/军官团；工会/工人/妇女/犹太裔/少数派；"
   ],
   "vetoes": [
    "总统/国防军/自由军团/右翼准军事",
    "协约/赔款/国际联盟；工商业/地主",
    "巴伐利亚/莱茵兰等邦与天主教/中央党；共产党/左翼罢工",
    "反犹右翼暴力/暗杀；妇女/犹太裔/少数派被攻击"
   ]
  },
  "ruling_coalition": [
   "社民党（SPD）—中央党—民主党（DDP）共和国联盟",
   "艾伯特（总统）/国民议会/总理/内阁/工会官僚",
   "国防军/军官团；工商业/市民"
  ],
  "initial_goal_cluster_refs": [
   "goal.20c.weimar.republic"
  ],
  "initial_current_refs": [
   "current.20c.weimar.republic-order",
   "current.20c.weimar.versailles-resentment"
  ],
  "in_force_policies": [
   "clause.20c.weimar.versailles-1919"
  ],
  "actor_refs": [
   "actor.20c.weimar.republic-coalition",
   "actor.20c.weimar.right-forces",
   "actor.20c.weimar.workers-left"
  ],
  "entry_card": {
   "who_rules": "艾伯特（总统）/总理/国民议会（1919.1 选举，社民党/中央党/民主党多数）/内阁；",
   "promise": "共和联盟以议会/宪法/基本权利/社会改革/赔款谈判维系共和国；",
   "who_waits_for_failure": "工人/工会/社民党基层（工资/工时/失业/革命）；",
   "debts": [
    "对工人/工会：工资/8小时/工会承认/失业保险/社会改革",
    "对战争寡妇/伤残者/妇女：抚恤/福利/照护/就业",
    "对中央党/天主教徒：联邦制/教会学校/地方自主",
    "对右翼/国防军/工商业：秩序/反共/保护财产/修正凡尔赛",
    "对协约：赔款/领土/裁军/战争罪责条款"
   ],
   "bottlenecks": [
    "战争失败/革命/复员/缺粮/通胀阴影；",
    "政治暴力/准军事/暗杀/罢工/左翼起义/右翼政变风险简略）",
    "议会碎片化/比例代表制/总统紧急权/邦权",
    "1919 无可靠统计；",
    "1923 通胀/1929 大萧条/1933 纳粹为后续，不写入已发生"
   ],
   "undercurrents": [
    "共和—议会—宪法—法治—福利（社民党/中央党/民主党/工会/共和派",
    "“背后一刀”/凡尔赛修正/反犹/民族—秩序（右翼/国防军/自由军团/DNVP/工商业",
    "工人/左翼/苏维埃/社会变革（社民党基层/KPD/失业者",
    "妇女/战争寡妇/犹太裔/少数派在共和中的位置与被攻击"
   ],
   "paths": [
    "共和联盟/议会/宪法/赔款谈判/社会改革（入口框架）",
    "内迁/土地改革/农业安置（入口模板 land-settlement）",
    "社会救济/失业保险/8小时/福利（入口模板 social-welfare）",
    "凡尔赛：赔款—领土—国际联盟/裁军/修正（节点）",
    "1923 后为后续条件"
   ],
   "regions": [
    "OZ-07"
   ],
   "world_mode": "historical_mixed"
  },
  "horizon": "1919 年（国民议会/魏玛宪法/凡尔赛条约/共和联盟）：赔款—领土—裁军—反犹右翼/左翼/妇女/犹太裔；",
  "visibility": "国民议会/魏玛宪法/凡尔赛条约/政府与政党文件、报刊（Vorwärts/Rote Fahne 等）、协约档案；",
  "composite_note": "1919 共和联盟/国民议会/魏玛宪法/凡尔赛/右翼/左翼/中央党主干据档案/议会/研究；",
  "evidence": [
   {
    "id": "ev.weimar.seat.1919",
    "statement": "1919 魏玛：国民议会/艾伯特/魏玛宪法（1919.8）/社民党—中央党—民主党联盟；",
    "evidence_status": "attested",
    "source_refs": [
     "Weimar Constitution 1919",
     "Versailles Treaty 1919",
     "Vorwärts/Rote Fahne 1919",
     "Wehler 1987–1995",
     "Winkler 1993"
    ]
   },
   {
    "id": "ev.weimar.seat.later",
    "statement": "1923 通胀、1929 大萧条、1933 纳粹掌权为 1919 之后的后续，不写入已发生；",
    "evidence_status": "attested",
    "source_refs": [
     "Wehler 1987–1995",
     "Winkler 1993",
     "Evans 2003"
    ]
   }
  ],
  "disputes": [
   {
    "id": "dispute.weimar.inevitability",
    "note": "“魏玛必然失败/民主脆弱本质” vs 条件性/多行动者/共和稳定可能；"
   },
   {
    "id": "dispute.weimar.versailles",
    "note": "凡尔赛“强加和平/战争罪责/赔款/领土” vs 修正/和解（1919 非二战唯一原因）；"
   },
   {
    "id": "dispute.weimar.right-left",
    "note": "右翼准军事/反犹/暗杀与左翼起义/罢工：暴力作背景与条件、简略；"
   },
   {
    "id": "dispute.weimar.gender-jews",
    "note": "妇女（战争寡妇/女工/选举/福利）与犹太裔/少数派被反犹右翼攻击；"
   }
  ],
  "composite_mark": {
   "type": "mixed",
   "reason": "1919 共和联盟/国民议会/宪法/凡尔赛/右翼/左翼/中央党主干据档案/议会/研究；",
   "attested_part": "国民议会/艾伯特/魏玛宪法/凡尔赛条约/各党/工会/右翼准军事/反犹组织有档案/议会/研究据证。",
   "composite_part": "工人/妇女/战争寡妇/犹太裔/少数派的日常、比例、心态多为研究重构；"
  },
  "source_confidence": "medium",
  "sensitivity": "高（战争失败/革命/政治暴力/暗杀/反犹/迫害默认简略、可切具体、不设“无”；",
  "violence_grade": "简略（可切具体）"
 },
 "dossier": {
  "id": "dossier.20c.weimar-1919",
  "names": {
   "endonym": "Deutsches Reich（德意志国；",
   "exonyms": [
    "Germany",
    "Weimar Republic",
    "德国",
    "魏玛共和国"
   ],
   "period": "1919—1933（入局 1919；"
  },
  "composite_mark": {
   "type": "mixed",
   "reason": "1919 共和联盟/国民议会/宪法/凡尔赛/右翼/左翼/中央党主干据档案/议会/研究；",
   "attested_part": "国民议会/艾伯特/魏玛宪法/凡尔赛条约/各党/工会/右翼准军事/反犹组织有据证。",
   "composite_part": "工人/妇女/战争寡妇/犹太裔/少数派的日常、比例、心态多为研究重构；"
  },
  "real_name_status": "attested",
  "composite_provenance": "据证：国民议会/魏玛宪法/凡尔赛条约/政府与政党文件、报刊、协约档案；",
  "prototype_refs": [],
  "basis": "earth-historical",
  "fictionalization_note": "不使用虚构人物；",
  "region_refs": [
   "OZ-07"
  ],
  "production_facts": [
   "fact.weimar.republic",
   "fact.weimar.versailles-shock"
  ],
  "relation_instances": [
   "relation.20c.weimar.reparations-resentment",
   "relation.20c.weimar.order-violence"
  ],
  "tradition_refs": [
   "tradition.20c.weimar.republic-constitutionalism",
   "tradition.20c.weimar.authoritarian-nationalism"
  ],
  "actor_refs": [
   "actor.20c.weimar.republic-coalition",
   "actor.20c.weimar.right-forces",
   "actor.20c.weimar.workers-left"
  ],
  "institution_refs": [
   "institution.20c.weimar.national-assembly"
  ],
  "internal_differences": [
   "地区/邦：普鲁士/柏林 vs 巴伐利亚（1920 苏维埃/1923 啤酒馆为后续条件）/萨克森/图林根/汉堡/不来梅；",
   "身份：社民党/中央党/民主党/共产党/右翼准军事/DNVP/反犹小党（DAP/希特勒，1919 边缘）；"
  ],
  "conflicts": [
   "共和联盟 vs 右翼准军事/反犹/修正凡尔赛/国防军；",
   "赔款/领土/裁军/战争罪责 vs 德国经济/纳税人/民族情绪；"
  ],
  "external_links": [],
  "succession_graph": [],
  "seat_refs": [
   "seat.20c.europe-mediterranean.weimar-1919"
  ],
  "currents_by_era": [],
  "sources": [
   {
    "label": "Die Verfassung des Deutschen Reichs (Weimar Constitution, 1919)",
    "type": "primary",
    "note": "宪法文本。"
   },
   {
    "label": "Treaty of Versailles (1919)",
    "type": "primary",
    "note": "条约文本。"
   },
   {
    "label": "Nationalversammlung and Reichstag records",
    "type": "primary",
    "note": "议会记录。"
   },
   {
    "label": "Vorwärts (SPD) (1919)",
    "type": "primary",
    "note": "社民党报刊。"
   },
   {
    "label": "Rote Fahne (KPD) (1919)",
    "type": "primary",
    "note": "共产党报刊。"
   },
   {
    "label": "Bourgeois press (1919)",
    "type": "primary",
    "note": "资产阶级报刊。"
   },
   {
    "label": "Government, party and Allied documents",
    "type": "primary",
    "note": "政府/政党/协约文件。"
   },
   {
    "label": "Hans-Ulrich Wehler, Deutsche Gesellschaftsgeschichte (München: C. H. Beck, 1987–1995；Bd. 5: 2008)",
    "type": "secondary",
    "note": "社会史。"
   },
   {
    "label": "Heinrich August Winkler, Weimar 1918–1933 (1993)",
    "type": "secondary",
    "note": "政治史。"
   },
   {
    "label": "Richard J. Evans, The Coming of the Third Reich (2003)",
    "type": "secondary",
    "note": "共和危机/反犹研究。"
   },
   {
    "label": "Detlev Peukert, The Weimar Republic (1991)",
    "type": "secondary",
    "note": "社会边缘化研究。"
   }
  ],
  "evidence": [
   {
    "id": "ev.dossier.weimar.1919",
    "statement": "1919 魏玛：国民议会/艾伯特/魏玛宪法/共和联盟；",
    "evidence_status": "attested",
    "source_refs": [
     "Weimar Constitution 1919",
     "Versailles Treaty 1919",
     "Wehler 1987–1995",
     "Winkler 1993"
    ]
   },
   {
    "id": "ev.dossier.weimar.contested",
    "statement": "魏玛必然失败/凡尔赛强加和平/右翼与左翼暴力/妇女与犹太裔处境评价有争议；",
    "evidence_status": "debated",
    "source_refs": [
     "Winkler 1993",
     "Evans 2003",
     "Peukert 1991"
    ]
   }
  ],
  "disputes": [
   {
    "id": "dispute.dossier.weimar.inevitability",
    "note": "魏玛必然失败 vs 条件性/多行动者；不写单一结论。"
   }
  ],
  "source_confidence": "medium",
  "recorded_by": [
   {
    "who": "国民议会/帝国议会/政府/政党报刊（Vorwärts/Rote Fahne 等）/协约档案",
    "perspective": "官方/政党/议会/协约视角；"
   },
   {
    "who": "后世研究者（Wehler/Winkler/Evans/Peukert 等）",
    "perspective": "社会史/政治史/共和危机研究；"
   }
  ],
  "silences": [
   {
    "who": "工人/女工/战争寡妇/家庭主妇/犹太裔/少数派/被反犹右翼攻击者",
    "what": "工资/工时/失业/复员/粮食/住房/抚恤/照料/被攻击/被迫害的亲历与自述",
    "why": "多经政党/工会/官方/报刊/研究记录；自述少或经他者转述；",
    "evidence_status": "inferred",
    "recorded_by": [
     "国民议会/帝国议会记录",
     "Vorwärts/Rote Fahne 1919",
     "Wehler 1987–1995; Winkler 1993"
    ],
    "perspective": "官方/政党/议会/研究者视角；"
   }
  ],
  "silences_note": "以沉默条目记录工人/妇女/犹太裔/少数派；",
  "counterfactual_marks": [],
  "must_not_collapse": [
   "不写“魏玛必然失败/民主脆弱本质”；",
   "不写“1923 通胀/1929 大萧条/1933 纳粹已到”；",
   "反犹右翼与共和派/左翼/中央党/妇女/犹太裔并写；",
   "不奖惩苦难、不设总分/善良分/统一胜利/排名。"
  ],
  "key_debates": [
   "魏玛必然失败/条件性（Wehler/Winkler/Peukert）；"
  ],
  "sensitivity_notes": [
   "战争失败/革命/政治暴力/暗杀/反犹/迫害默认简略、可切具体、不设“无”；",
   "不奖惩苦难/不设总分/善良分/统一胜利/排名；"
  ],
  "avoid_list": [
   "A 类词：野蛮人/原始人/文明等级；",
   "目的论：魏玛必然失败/凡尔赛=二战唯一原因/德国人天性；"
  ]
 },
 "objects": {
  "conditions": {
   "fact.weimar.republic": true,
   "fact.weimar.versailles-shock": true,
   "fact.weimar.left-radicalism": true,
   "fact.weimar.hyperinflation-1923": false,
   "fact.weimar.depression-1929": false,
   "fact.weimar.nazi-1933": false,
   "fact.weimar.kapp-1920": false
  },
  "actors": [
   {
    "id": "actor.20c.weimar.republic-coalition",
    "name": "共和国联盟（艾伯特/社民党SPD/中央党/民主党DDP/国民议会/总理/内阁）",
    "archetype": "ruling_coalition",
    "position": {
     "region": "OZ-07",
     "relation_instance_refs": [
      "relation.20c.weimar.reparations-resentment"
     ],
     "identity": "艾伯特（总统）/社民党（谢德曼/诺斯克等/中央党/民主党/国民议会/总理/内阁/工会官僚",
     "org": "总统—总理—内阁—国民议会—社民党/中央党/民主党联盟"
    },
    "resources": [
     "总统/总理/内阁/国民议会/行政/司法/宪法",
     "社民党/中央党/民主党/工会/报刊"
    ],
    "organization": {
     "type": "总统—总理—内阁—议会—政党联盟",
     "reach": "OZ-07/全国/各邦",
     "note": "共和联盟依赖议会/总统/国防军/官僚；"
    },
    "channels": [
     "总统/总理/内阁/国民议会/政党/工会/报刊"
    ],
    "exit_options": [
     "与右翼/国防军/工商业/中央党妥协；"
    ],
    "venues": [
     "venue.20c.weimar.weimar-berlin"
    ],
    "demands": [
     "共和/议会/宪法/法治/基本权利；赔款谈判/国际联盟/裁军",
     "社会改革/福利/8小时/工会；秩序/反共/复员"
    ],
    "red_lines": [
     "不接受右翼政变/反犹暴力/推翻共和；不接受共产党/苏维埃夺权",
     "不接受协约全面占领/肢解/赔款过高"
    ],
    "posture": "以议会/宪法/基本权利/社会改革/赔款谈判维系共和国；",
    "alliances": [
     "actor.20c.weimar.republic-coalition",
     "actor.20c.weimar.workers-left（社民党/工会"
    ],
    "rivals": [
     "actor.20c.weimar.right-forces",
     "actor.20c.weimar.workers-left（KPD"
    ],
    "evidence": [
     {
      "id": "ev.actor.weimar.republic-coalition",
      "statement": "1919 艾伯特/社民党/中央党/民主党/国民议会/总理/内阁；",
      "evidence_status": "attested",
      "source_refs": [
       "Weimar Constitution 1919",
       "Winkler 1993",
       "Wehler 1987–1995"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.weimar.right-forces",
    "name": "国防军/自由军团/军官团/DNVP/反犹右翼/工商业/地主",
    "archetype": "producer",
    "position": {
     "region": "OZ-07",
     "relation_instance_refs": [
      "relation.20c.weimar.order-violence",
      "relation.20c.weimar.reparations-resentment"
     ],
     "identity": "国防军/军官团/自由军团/右翼准军事；",
     "org": "国防军—军官团—自由军团—右翼准军事—DNVP/反犹组织—工商业/地主"
    },
    "resources": [
     "国防军/军官团/自由军团/武器/右翼准军事/暗杀网络",
     "DNVP/工商业/地主/报刊/高校/教会保守派"
    ],
    "organization": {
     "type": "军队—准军事—政党/利益团体—工商业",
     "reach": "全国/柏林/慕尼黑/东易北河/工业区",
     "note": "1919 非铁板：国防军/自由军团/军官团/DNVP/反犹小党/工商业/地主立场不一；"
    },
    "channels": [
     "国防军/自由军团/准军事/暗杀/政变",
     "DNVP/右翼报刊/集会/反犹宣传/工商业/地主"
    ],
    "exit_options": [
     "支持共和/国防军/参与政府；政变/暗杀/反犹暴力/流亡"
    ],
    "venues": [
     "venue.20c.weimar.weimar-berlin"
    ],
    "demands": [
     "秩序/反共/反左翼/保护财产/工商/地主/军官团地位",
     "修正凡尔赛/战争罪责/裁军/赔款/东向领土；反犹/排外/民族"
    ],
    "red_lines": [
     "不接受共和/社会主义/工会/左翼；",
     "不接受右翼暴力/反犹被镇压？不写“全体右翼支持暴力”"
    ],
    "posture": "以国防军/自由军团/右翼政党/报刊/工商业/地主/反犹宣传推动秩序/反共/修正凡尔赛；",
    "alliances": [
     "actor.20c.weimar.right-forces（内部派别）"
    ],
    "rivals": [
     "actor.20c.weimar.republic-coalition",
     "actor.20c.weimar.workers-left",
     "actor.20c.weimar.republic-coalition",
     "actor.20c.weimar.republic-coalition（反犹/被攻击）"
    ],
    "evidence": [
     {
      "id": "ev.actor.weimar.right",
      "statement": "1919 国防军/自由军团/军官团/DNVP/反犹右翼/工商业/地主；",
      "evidence_status": "attested",
      "source_refs": [
       "Winkler 1993",
       "Evans 2003"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.weimar.workers-left",
    "name": "工人/工会/社民党基层/共产党KPD/失业者",
    "archetype": "producer",
    "position": {
     "region": "OZ-07",
     "relation_instance_refs": [
      "relation.20c.weimar.order-violence"
     ],
     "identity": "工人（工厂/造船/钢铁/煤矿/女工/失业者/复员军人）/自由工会/社民党基层/共产党（KPD）/革命工团/工人委员会",
     "org": "工会（自由工会/工厂委员会/罢工/失业者组织）—社民党基层—KPD/工人委员会"
    },
    "resources": [
     "组织/罢工/工会/报刊/工人委员会/选举",
     "工人/失业者/女工/复员军人/街头/工厂"
    ],
    "organization": {
     "type": "工会—政党—工人委员会/失业者组织",
     "reach": "柏林/鲁尔/萨克森/汉堡/不来梅/工业城市",
     "note": "1919 工人/工会/社民党基层/KPD/失业者立场不一；"
    },
    "channels": [
     "工会/罢工/集体谈判/工人委员会/失业者抗议",
     "社民党/ KPD/报刊/集会/选举"
    ],
    "exit_options": [
     "支持共和联盟/社会改革/工会；罢工/起义/苏维埃"
    ],
    "venues": [
     "venue.20c.weimar.weimar-berlin"
    ],
    "demands": [
     "工资/工时/8小时/工会承认/失业救济/社会改革",
     "社会变革/苏维埃/工人权力（KPD/左翼；"
    ],
    "red_lines": [
     "不接受减薪/长工时/无工会/失业；",
     "不接受“工人=一致/暴力=唯一语言”"
    ],
    "posture": "以工会/罢工/选举/工人委员会/失业者抗议争取工资/工时/工会承认/社会改革；",
    "alliances": [
     "actor.20c.weimar.republic-coalition（社民党/工会",
     "actor.20c.weimar.republic-coalition"
    ],
    "rivals": [
     "actor.20c.weimar.right-forces",
     "actor.20c.weimar.republic-coalition（KPD/左翼"
    ],
    "evidence": [
     {
      "id": "ev.actor.weimar.workers",
      "statement": "1919 工人/工会/社民党基层/KPD/失业者；",
      "evidence_status": "attested",
      "source_refs": [
       "Vorwärts 1919",
       "Rote Fahne 1919",
       "Winkler 1993"
      ]
     }
    ]
   }
  ],
  "relations": [
   {
    "id": "relation.20c.weimar.reparations-resentment",
    "region_id": "OZ-07",
    "sector": "赔款/领土/裁军—协约/国际联盟—德国经济/纳税人/各阶层—凡尔赛",
    "type": "协约/国际联盟—德国—赔款/领土/裁军/战争罪责（强制+谈判混合）",
    "fields": {
     "possession_control": "赔款/领土（阿尔萨斯-洛林/萨尔/波兰走廊/殖民地委任统治）/裁军/莱茵兰/战争罪责条款；",
     "labor_coercion_consent": "德国纳税人/工人/农民/消费者承担赔款/税/通胀阴影；",
     "surplus_extraction": "赔款/税/关税/通胀/占领费/资源；",
     "exchange_credit_redistribution": "赔款/贷款/贸易/投资/货币/国际联盟；",
     "membership_exit": "德国/协约/国际联盟/被委任统治殖民地/少数民族；",
     "legitimation_opposition": "以“战争罪责/赔偿正义/国际和平”vs“强加和平/民族尊严/经济不可承受”正当化；"
    },
    "terms": [
     "赔款/凡尔赛/战争罪责/领土/裁军/国际联盟/莱茵兰/萨尔/殖民地委任统治"
    ],
    "predominance": {
     "status": "主导：协约/国际联盟 vs 德国；",
     "basis": "Versailles Treaty 1919; Winkler 1993"
    },
    "coexistence": {
     "with": "relation.20c.weimar.order-violence",
     "mode": "并存/互嵌：赔款/修正/右翼/政变"
    },
    "reversal_paths": [
     "修正/和解/赔款重谈；1923 后/1929 后为后续",
     "右翼修正/反犹/政变/纳粹后续）"
    ],
    "recent_changes": [
     "1919 凡尔赛条约/赔款/领土/裁军/战争罪责；"
    ],
    "settlement": {
     "region": "OZ-07",
     "register": "reparations_burden",
     "rates": {
      "extraction": 0.5,
      "incentive": 0.2,
      "coercion": 0.3
     },
     "requires": [
      "fact.weimar.versailles-shock"
     ],
     "note": "期结算示意：赔款/税/通胀/强制的组合；"
    },
    "sources": [
     {
      "label": "Versailles Treaty 1919; Winkler 1993",
      "note": "条约/研究；赔款/经济数据有争议。"
     }
    ]
   },
   {
    "id": "relation.20c.weimar.order-violence",
    "region_id": "OZ-07",
    "sector": "政治暴力/准军事/暗杀—左翼/右翼/犹太裔/少数派—国家/法院/警察",
    "type": "右翼准军事/左翼/国家—政治暴力/暗杀/政变/镇压（背景与条件，简略）",
    "fields": {
     "possession_control": "武器/准军事/街头/报刊/集会/法院/警察/国防军；",
     "labor_coercion_consent": "工人/左翼/犹太裔/少数派/右翼/准军事被卷入冲突/暗杀/政变/镇压简略）；",
     "surplus_extraction": "政治/组织/经济/财产/生命简略）；右翼/左翼/国家/政党；",
     "exchange_credit_redistribution": "组织/资金/武器/宣传/司法；政党/准军事/国家/工商业。",
     "membership_exit": "公民/政党/工会/准军事/犹太裔/少数派；",
     "legitimation_opposition": "以“秩序/反共/民族/反犹”或“革命/反资本主义/苏维埃”正当化；"
    },
    "terms": [
     "政治暴力/准军事/暗杀/政变/反犹/镇压/法院/警察/国防军"
    ],
    "predominance": {
     "status": "主导：右翼准军事/国家 vs 左翼/犹太裔/少数派；",
     "basis": "Winkler 1993; Evans 2003"
    },
    "coexistence": {
     "with": "relation.20c.weimar.reparations-resentment",
     "mode": "并存/互嵌：赔款/修正/反犹/政变"
    },
    "reversal_paths": [
     "共和/法治/和解/和平",
     "右翼政变/纳粹/独裁后续）"
    ],
    "recent_changes": [
     "1919 革命/复员/准军事/暗杀/起义/政变简略）；"
    ],
    "sources": [
     {
      "label": "Winkler 1993; Evans 2003",
      "note": "研究；暴力/暗杀数据有争议，默认简略可切具体、不设“无”。"
     }
    ]
   }
  ],
  "institutions": [
   {
    "id": "institution.20c.weimar.national-assembly",
    "type": "国民议会（魏玛）—总统—总理/内阁—魏玛宪法/比例代表制/基本权利",
    "carrier": "国民议会/总统（艾伯特）/总理/内阁/各党（社民党/中央党/民主党/共产党/右翼）/国防军/法院/官僚",
    "rules": [
     "1919.1 国民议会选举（社民党/中央党/民主党多数）；",
     "总统紧急权（宪法第48条）/国防军/法院/邦权；"
    ],
    "resources": [
     "国民议会/总统/总理/内阁/行政/司法/宪法；",
     "协约/国际联盟/赔款/领土/裁军（外部"
    ],
    "venue_refs": [
     "venue.20c.weimar.weimar-berlin"
    ],
    "creation_conditions": [
     "fact.weimar.republic",
     "fact.weimar.versailles-shock"
    ],
    "evidence": [
     {
      "id": "ev.inst.weimar.assembly",
      "statement": "1919 国民议会/艾伯特/总理/内阁/魏玛宪法/比例代表制/基本权利/社会条款；",
      "evidence_status": "attested",
      "source_refs": [
       "Weimar Constitution 1919",
       "Winkler 1993"
      ]
     }
    ],
    "lifecycle": {
     "capture": [
      {
       "trigger": "总统/国防军/法院/右翼/工商业/中央党影响国民议会/政府",
       "who_benefits": "总统/国防军/右翼/工商业/中央党",
       "who_bears": "工人/左翼/妇女/犹太裔/少数派",
       "evidence": "Weimar Constitution 1919; Winkler 1993",
       "consequence": "议会/总统权/紧急状态/妥协"
      }
     ],
     "co_optation": [
      {
       "trigger": "以宪法/基本权利/社会改革/福利/赔款谈判吸纳工人/工会/中央党/妇女",
       "who_benefits": "共和联盟/工人/工会/中央党/妇女",
       "who_bears": "右翼/旧精英/被排除者",
       "evidence": "研究",
       "consequence": "共和联盟/福利/改革"
      }
     ],
     "reinterpretation": [
      {
       "trigger": "后世以“魏玛失败/民主脆弱/宪法缺陷/凡尔赛”重释",
       "who_benefits": "研究",
       "who_bears": "被排除者",
       "evidence": "Winkler 1993; Peukert 1991",
       "consequence": "评价争议；不写必然失败"
      }
     ],
     "corruption": [
      {
       "trigger": "总统紧急权/法院/国防军/右翼/腐败/暗杀/政变",
       "who_benefits": "总统/国防军/右翼/工商业",
       "who_bears": "工人/左翼/妇女/犹太裔/少数派",
       "evidence": "研究",
       "consequence": "信任/合法性争议"
      }
     ]
    }
   }
  ],
  "venues": [
   {
    "id": "venue.20c.weimar.weimar-berlin",
    "name": "魏玛国民剧院/柏林总理府/总统府/街头—1919 国民议会/宪法/凡尔赛",
    "who_enters": [
     "国民议会议员/艾伯特/总理/内阁/社民党/中央党/民主党/共产党/右翼议员",
     "国防军/自由军团/军官团/右翼准军事/工商业/地主/报刊",
     "工人/工会/妇女/基督教/犹太裔/少数派/请愿者"
    ],
    "procedure": [
     "国民议会/魏玛宪法/总统/总理/内阁/议会表决/选举",
     "凡尔赛/赔款/领土/裁军谈判/抗议/修正",
     "政党/工会/街头/报刊/请愿/集会/暴力简略）"
    ],
    "veto_points": [
     "总统/国防军/自由军团/右翼准军事",
     "协约/国际联盟/赔款/领土/裁军；工商业/地主",
     "中央党/巴伐利亚/邦权；共产党/左翼罢工",
     "妇女/犹太裔/少数派被反犹右翼/父权排斥/攻击"
    ],
    "scope": "1919 国民议会/魏玛宪法/凡尔赛/赔款/领土/裁军/共和联盟/右翼/左翼/妇女/犹太裔/少数派；",
    "records_leakage": {
     "records": "国民议会/帝国议会记录/魏玛宪法/凡尔赛条约/政府与政党文件/报刊/研究",
     "leakage": "官员/议员/政党/协约视角；"
    },
    "active_when": [
     "fact.weimar.republic",
     "fact.weimar.versailles-shock"
    ],
    "evidence": [
     {
      "id": "ev.venue.weimar.weimar-berlin",
      "statement": "1919 魏玛国民剧院/柏林总理府/总统府/街头；",
      "evidence_status": "attested",
      "source_refs": [
       "Weimar Constitution 1919",
       "Versailles Treaty 1919",
       "Winkler 1993"
      ]
     }
    ]
   }
  ],
  "traditions": [
   {
    "id": "tradition.20c.weimar.republic-constitutionalism",
    "local_name": "共和—议会—宪法—法治—基本权利（Republikanismus / 1848—1919）",
    "category": "law",
    "provenance": {
     "period": "1848—1919（本席取1919）",
     "era_band": "EXT20",
     "year_start": 1848,
     "year_end": 1919,
     "region": "OZ-07"
    },
    "texts": {
     "oral": [
      "共和/议会/宪法/自由/权利/民主的公共话语与集会"
     ],
     "written": [
      "1848 革命/宪法文本/魏玛宪法（1919）/社会民主党/自由派/民主党纲领/报刊"
     ]
    },
    "symbols": [
     "共和国/宪法/议会/黑红金/基本权利/选举/法治"
    ],
    "concepts": [
     "term.modern.liberalism",
     "term.modern.democracy"
    ],
    "carriers": [
     "共和派/社民党/中央党/民主党/工会/妇女/知识界"
    ],
    "institutions": [
     "institution.20c.weimar.national-assembly"
    ],
    "status": "持续（1919 仍在行；共和/宪法/基本权利/社会条款；",
    "reinterpretation_evidence": [
     "韦伯/魏玛宪法/议会制/总统制/比例代表制/基本权利/社会条款之争（Wehler 1987–1995; Winkler 1993; Peukert 1991）"
    ],
    "translation_chain": [],
    "sources": [
     {
      "label": "Weimar Constitution 1919; Winkler 1993; Wehler 1987–1995",
      "note": "宪法/研究；对共和/民主评价有争议。"
     }
    ],
    "linked_currents": [
     "current.20c.weimar.republic-order"
    ],
    "misreadings": [
     "误读为“魏玛=必然失败/民主=脆弱本质/共和=西方强加”；"
    ],
    "reachability": {
     "rarity": "common",
     "basis": "宪法/议会/政党文本与研究"
    }
   },
   {
    "id": "tradition.20c.weimar.authoritarian-nationalism",
    "local_name": "君主—官僚—军队—民族—反犹—反共和传统（Obrigkeitsstaat / Nationalismus，19世纪—1919）",
    "category": "custom",
    "provenance": {
     "period": "1871—1919（本席取1919）",
     "era_band": "EXT20",
     "year_start": 1871,
     "year_end": 1919,
     "region": "OZ-07"
    },
    "texts": {
     "oral": [
      "君主/军队/秩序/民族/反犹/“背后一刀”/凡尔赛修正的公共话语"
     ],
     "written": [
      "保守派/民族自由派/DNVP/右翼报刊/军官回忆/反犹宣传/高校与教会保守派文本"
     ]
    },
    "symbols": [
     "君主/军队/秩序/民族/反犹/“背后一刀”/凡尔赛修正"
    ],
    "concepts": [
     "term.modern.nationalism",
     "term.modern.ideology"
    ],
    "carriers": [
     "国防军/军官团/自由军团/右翼准军事/DNVP/工商业/地主/高校/保守派"
    ],
    "institutions": [
     "actor.20c.weimar.right-forces"
    ],
    "status": "持续（1919 仍在行；反共和/反犹/修正凡尔赛；",
    "reinterpretation_evidence": [
     "“背后一刀”神话/凡尔赛修正/反犹/民族主义与共和之争（Winkler 1993; Evans 2003）"
    ],
    "translation_chain": [],
    "sources": [
     {
      "label": "Winkler 1993; Evans 2003",
      "note": "研究；右翼/反犹文本有立场；不写“全体德国人/单一”。"
     }
    ],
    "linked_currents": [
     "current.20c.weimar.versailles-resentment"
    ],
    "misreadings": [
     "误读为“德国人天性/单一反动/魏玛=必然失败”；"
    ],
    "reachability": {
     "rarity": "common",
     "basis": "右翼/军队/政党文本与研究"
    }
   }
  ],
  "currents": [
   {
    "id": "current.20c.weimar.republic-order",
    "context": {
     "region": "OZ-07",
     "era": "EXT20",
     "year": 1919,
     "band_id": "EXT20",
     "seat": "seat.20c.europe-mediterranean.weimar-1919",
     "conditions": [
      "fact.weimar.republic",
      "fact.weimar.versailles-shock"
     ],
     "carriers": [
      "actor.20c.weimar.republic-coalition",
      "actor.20c.weimar.republic-coalition"
     ]
    },
    "local_name": "共和联盟—国民议会—魏玛宪法—法治与福利（Weimar Republic，1919）",
    "gloss": "今语注：1919 国民议会（魏玛）/艾伯特/魏玛宪法（1919.8）/社民党—中央党—民主党联盟；",
    "claims": {
     "authority": "总统/总理/内阁/国民议会/政党/法院；",
     "obligation": "纳税人/工人/农民/消费者/战争寡妇承担赔款/税收/福利/复员；",
     "wealth_labor": "赔款/税/通胀阴影/工资/利润/土地/福利；",
     "family_gender": "妇女（战争寡妇/女工/家庭主妇/选举权/母性保护）；",
     "sacred_ritual": "以“民主/法治/宪法/基本权利/和平/国际联盟”正当化；",
     "membership": "公民/工人/农民/中央党/天主教徒/妇女/犹太裔/少数派/右翼/共产党；"
    },
    "derived_from": {
     "tradition_refs": [
      "tradition.20c.weimar.republic-constitutionalism",
      "tradition.20c.weimar.authoritarian-nationalism"
     ],
     "concept_refs": [
      "term.modern.liberalism",
      "term.modern.democracy",
      "term.modern.civil-society"
     ],
     "text_refs": [
      "Weimar Constitution 1919; Vorwärts 1919"
     ],
     "formation_schema_ref": "",
     "triggering_facts": [
      "fact.weimar.republic",
      "fact.weimar.versailles-shock"
     ]
    },
    "linked_traditions": [
     "tradition.20c.weimar.republic-constitutionalism"
    ],
    "interface_hooks": [],
    "carriers": [
     "actor.20c.weimar.republic-coalition",
     "actor.20c.weimar.republic-coalition",
     "社民党/中央党/民主党/工会/妇女/犹太裔"
    ],
    "organizations": [
     "国民议会/共和联盟/社民党/中央党/民主党/工会"
    ],
    "institutions": [
     "institution.20c.weimar.national-assembly"
    ],
    "channels": [
     "国民议会/总统/总理/内阁/政党/工会/报刊/选举"
    ],
    "patrons": [
     "工人/工会/中央党/民主党/妇女/知识界"
    ],
    "actions": [
     "国民议会/魏玛宪法（1919）",
     "凡尔赛/赔款/国际联盟/裁军",
     "社会改革/福利/8小时"
    ],
    "texts_slogans": [
     "“民主/共和/法治/基本权利”",
     "“和平/国际联盟/民族和解”"
    ],
    "stance_to": {
     "relation": "支持共和联盟/议会/宪法/赔款谈判/社会改革",
     "goal": "支持 goal.20c.weimar.republic",
     "policy": "支持 policy.20c.weimar.versailles-framework（在行）、land-settlement、social-welfare"
    },
    "allies": [
     {
      "name": "actor.20c.weimar.republic-coalition"
     },
     {
      "name": "actor.20c.weimar.republic-coalition"
     },
     {
      "name": "actor.20c.weimar.workers-left（社民党/工会"
     }
    ],
    "opponents": [
     {
      "name": "actor.20c.weimar.right-forces"
     },
     {
      "name": "actor.20c.weimar.workers-left（KPD"
     }
    ],
    "repression": [
     {
      "note": "以“秩序/法律与秩序/反共”镇压左翼起义/罢工/右翼政变；"
     }
    ],
    "co_optation": [
     {
      "note": "以议会/宪法/基本权利/社会改革/福利/赔款谈判吸纳工人/工会/中央党/妇女/犹太裔；"
     }
    ],
    "factions": [
     {
      "name": "社民党/工会（共和派）"
     },
     {
      "name": "中央党/天主教"
     },
     {
      "name": "民主党/自由派"
     },
     {
      "name": "共产党/左翼（条件性反对）"
     }
    ],
    "recent_evidence": [
     "1919.1 国民议会选举/共和联盟；"
    ],
    "appears_if": [
     "fact.weimar.republic",
     "fact.weimar.versailles-shock"
    ],
    "cannot_if": [
     "fact.weimar.nazi-1933"
    ],
    "status": "active",
    "sources": [
     {
      "label": "Weimar Constitution 1919; Vorwärts 1919; Winkler 1993",
      "note": "宪法/政党/研究；不写“必然失败”。"
     }
    ],
    "reachability": {
     "rarity": "common",
     "basis": "宪法/议会/政党/研究"
    }
   },
   {
    "id": "current.20c.weimar.versailles-resentment",
    "context": {
     "region": "OZ-07",
     "era": "EXT20",
     "year": 1919,
     "band_id": "EXT20",
     "seat": "seat.20c.europe-mediterranean.weimar-1919",
     "conditions": [
      "fact.weimar.versailles-shock",
      "fact.weimar.republic"
     ],
     "carriers": [
      "actor.20c.weimar.right-forces",
      "actor.20c.weimar.republic-coalition"
     ]
    },
    "local_name": "凡尔赛—赔款—战争罪责—修正/民族/反犹（Versailles resentment，1919）",
    "gloss": "今语注：1919 凡尔赛条约（战争罪责/赔款/领土/裁军/莱茵兰/萨尔/波兰走廊/殖民地委任统治）；",
    "claims": {
     "authority": "协约/国际联盟/德国政府/议会 vs 右翼/军方/工商业/公众；",
     "obligation": "德国纳税人/工人/农民/消费者承担赔款/裁军/领土/通胀阴影；",
     "wealth_labor": "赔款/税/通胀/领土/殖民地/工业/银行/地主；",
     "family_gender": "妇女/战争寡妇/家庭主妇承担抚恤/福利/物价/动员；",
     "sacred_ritual": "以“民族尊严/战争罪责/和平/国际法/国际联盟”正当化；",
     "membership": "德国人/协约/国际联盟/犹太人/少数派/被委任统治殖民地人民；"
    },
    "derived_from": {
     "tradition_refs": [
      "tradition.20c.weimar.authoritarian-nationalism",
      "tradition.20c.weimar.republic-constitutionalism"
     ],
     "concept_refs": [
      "term.modern.nationalism",
      "term.modern.civil-society"
     ],
     "text_refs": [
      "Versailles Treaty 1919; DNVP/right-wing press 1919"
     ],
     "formation_schema_ref": "",
     "triggering_facts": [
      "fact.weimar.versailles-shock",
      "fact.weimar.republic"
     ]
    },
    "linked_traditions": [
     "tradition.20c.weimar.authoritarian-nationalism"
    ],
    "interface_hooks": [],
    "carriers": [
     "actor.20c.weimar.right-forces",
     "actor.20c.weimar.republic-coalition",
     "右翼政党/国防军/自由军团/DNVP/反犹右翼/工商业/地主/报刊"
    ],
    "organizations": [
     "右翼政党/国防军/自由军团/DNVP/反犹组织/工商业/地主"
    ],
    "institutions": [
     "institution.20c.weimar.national-assembly"
    ],
    "channels": [
     "右翼报刊/集会/准军事/工商业/地主/高校/教会保守派",
     "国民议会/政府/外交/国际联盟"
    ],
    "patrons": [
     "工商业/地主/右翼/军官团"
    ],
    "actions": [
     "凡尔赛/赔款/领土/裁军/战争罪责（1919）",
     "右翼修正/反犹/政变/暗杀/罢工简略）",
     "赔款谈判/国际联盟/裁军"
    ],
    "texts_slogans": [
     "“凡尔赛强加和平/战争罪责谎言”",
     "“背后一刀/修正/民族尊严”",
     "“赔款/领土/裁军不可承受”"
    ],
    "stance_to": {
     "relation": "支持 relation.20c.weimar.reparations-resentment 的赔款/领土/裁军/修正/反犹",
     "goal": "支持/条件性反对 goal.20c.weimar.republic 的赔款/领土/共和部分",
     "policy": "条件性支持/反对 policy.20c.weimar.versailles-framework（在行）；"
    },
    "allies": [
     {
      "name": "actor.20c.weimar.right-forces"
     },
     {
      "name": "工商业/地主/军官团"
     }
    ],
    "opponents": [
     {
      "name": "actor.20c.weimar.republic-coalition"
     },
     {
      "name": "actor.20c.weimar.workers-left"
     },
     {
      "name": "actor.20c.weimar.republic-coalition（反犹/被迫害）"
     },
     {
      "name": "协约/国际联盟（外部）"
     }
    ],
    "repression": [
     {
      "note": "以反犹/反共和/反左翼/反“十一月罪人”话语/暴力/暗杀/政变简略）；"
     }
    ],
    "co_optation": [
     {
      "note": "以“民族/秩序/反共/修正凡尔赛/反犹”吸纳右翼/工商业/地主/部分中产/复员军人/学生；"
     }
    ],
    "factions": [
     {
      "name": "国防军/军官团/自由军团"
     },
     {
      "name": "DNVP/保守派/工商业/地主"
     },
     {
      "name": "反犹右翼/极右小党（DAP/希特勒，1919 边缘）"
     },
     {
      "name": "共和派/温和右翼"
     }
    ],
    "recent_evidence": [
     "1919 凡尔赛条约/赔款/领土/裁军/战争罪责；"
    ],
    "appears_if": [
     "fact.weimar.versailles-shock",
     "fact.weimar.republic"
    ],
    "cannot_if": [
     "fact.weimar.nazi-1933"
    ],
    "status": "active",
    "sources": [
     {
      "label": "Versailles Treaty 1919; Winkler 1993; Evans 2003",
      "note": "条约/研究；右翼/反犹文本有立场；不写“德国人天性/单一”。"
     }
    ],
    "reachability": {
     "rarity": "common",
     "basis": "条约/右翼报刊/研究"
    }
   }
  ],
  "programs": [
   {
    "program_id": "program.20c.weimar.republic-stabilization",
    "emic_name": "共和稳定—宪法/议会/社会改革/赔款谈判（Weimar stabilization）",
    "gloss": "今语注：1919 共和联盟（社民党/中央党/民主党）/艾伯特/国民议会；",
    "source_current_refs": [
     "current.20c.weimar.republic-order"
    ],
    "tradition_refs": [
     "tradition.20c.weimar.republic-constitutionalism",
     "tradition.20c.weimar.authoritarian-nationalism"
    ],
    "concept_refs": [
     "term.modern.liberalism",
     "term.modern.democracy"
    ],
    "diagnosis": "1919 战争失败/革命/复员/赔款/领土/裁军/右翼/左翼/邦权；",
    "claims": [
     "共和/议会/宪法/基本权利/法治",
     "社会改革/福利/8小时/工会承认/内迁/失业救济",
     "赔款谈判/国际联盟/裁军/和平"
    ],
    "goals": [
     {
      "claim": "共和/宪法/议会/法治",
      "priority": "首要",
      "note": "入口在行框架。"
     },
     {
      "claim": "内迁/土地/社会福利/8小时",
      "priority": "高",
      "note": "入口模板。"
     }
    ],
    "means": [
     {
      "means": "国民议会/总统/总理/内阁/共和联盟/工会",
      "conditions": [
       "fact.weimar.republic",
       "fact.weimar.versailles-shock"
      ],
      "note": "条件性。"
     },
     {
      "means": "社会改革/土地安置/福利/赔款谈判",
      "conditions": [
       "fact.weimar.republic",
       "fact.weimar.republic"
      ],
      "note": "条件性。"
     }
    ],
    "timetable": "1919 国民议会/魏玛宪法/凡尔赛/共和联盟；",
    "supporters": [
     "共和联盟/社民党/中央党/民主党/工会/妇女/知识界"
    ],
    "bearers": [
     "总统/总理/内阁/国民议会/各党/工会/国防军"
    ],
    "organizations": [
     "国民议会/共和联盟/社民党/中央党/民主党/工会"
    ],
    "patrons": [
     "工人/工会/中央党/民主党/妇女/知识界"
    ],
    "beneficiaries": [
     "工人/工会/中央党/妇女/共和派"
    ],
    "burden_bearers": [
     "工人/农民/消费者/纳税人/战争寡妇"
    ],
    "opponents": [
     "右翼/国防军/自由军团/DNVP/工商业/地主",
     "KPD/左翼",
     "旧精英/协约"
    ],
    "rivals": [
     "右翼/修正/反犹",
     "共产党/苏维埃"
    ],
    "relations_to_RGP": {
     "R": [
      "relation.20c.weimar.reparations-resentment",
      "relation.20c.weimar.order-violence"
     ],
     "G": [
      "goal.20c.weimar.republic"
     ],
     "P": [
      "policy.20c.weimar.versailles-framework",
      "policy.20c.weimar.land-settlement",
      "policy.20c.weimar.land-settlement"
     ]
    },
    "conditions": {
     "appears_if": [
      "fact.weimar.republic",
      "fact.weimar.versailles-shock"
     ],
     "cannot_if": [
      "fact.weimar.nazi-1933"
     ],
     "note": "1923/1933 为后续条件。"
    },
    "evidence_refs": [
     {
      "id": "ev.program.weimar.republic",
      "statement": "1919 共和联盟/国民议会/魏玛宪法/社会改革/赔款谈判；",
      "evidence_status": "attested",
      "source_refs": [
       "Weimar Constitution 1919",
       "Winkler 1993"
      ]
     }
    ],
    "parent_refs": [],
    "split_refs": [],
    "merge_refs": [],
    "status": "organized",
    "provenance": {
     "period": "1919（本席取1919）",
     "era_band": "EXT20",
     "year_start": 1919,
     "year_end": 1919,
     "region": "OZ-07"
    },
    "interface_hooks": []
   },
   {
    "program_id": "program.20c.weimar.national-revision",
    "emic_name": "民族修正—反共和/反犹—秩序/强国（National revision / anti-republican right）",
    "gloss": "今语注：1919 右翼（国防军/军官团/自由军团/DNVP/反犹右翼/工商业/地主）以“背后一刀/凡尔赛修正/秩序/反共/反犹/民族”动员；",
    "source_current_refs": [
     "current.20c.weimar.versailles-resentment",
     "current.20c.weimar.republic-order"
    ],
    "tradition_refs": [
     "tradition.20c.weimar.authoritarian-nationalism",
     "tradition.20c.weimar.republic-constitutionalism"
    ],
    "concept_refs": [
     "term.modern.nationalism",
     "term.modern.ideology"
    ],
    "diagnosis": "1919 凡尔赛/赔款/领土/裁军/战争罪责/共和/左翼/犹太裔；",
    "claims": [
     "修正凡尔赛/赔款/领土/裁军/战争罪责",
     "秩序/反共/反左翼/保护财产/军官团/工商业/地主",
     "反犹/排外/民族/“背后一刀”右翼极端）"
    ],
    "goals": [
     {
      "claim": "修正凡尔赛/赔款/领土/裁军",
      "priority": "首要",
      "note": "条件性；1920s 为后续。"
     },
     {
      "claim": "秩序/反共/反犹/反共和",
      "priority": "高",
      "note": "暴力/暗杀/政变（简略）。"
     }
    ],
    "means": [
     {
      "means": "国防军/自由军团/右翼准军事/暗杀/政变",
      "conditions": [
       "fact.weimar.republic"
      ],
      "note": "简略；不写“全体右翼暴力”。"
     },
     {
      "means": "右翼政党/报刊/工商业/地主/高校/教会保守派",
      "conditions": [
       "fact.weimar.versailles-shock"
      ],
      "note": "条件性。"
     }
    ],
    "timetable": "1919 凡尔赛/右翼动员/反犹/政变/暗杀；",
    "supporters": [
     "国防军/军官团/自由军团/DNVP/反犹右翼/工商业/地主/高校/保守派"
    ],
    "bearers": [
     "国防军/军官团/自由军团/DNVP/反犹组织/工商业/地主/报刊"
    ],
    "organizations": [
     "国防军/自由军团/DNVP/反犹组织/工商业/地主"
    ],
    "patrons": [
     "工商业/地主/右翼/军官团"
    ],
    "beneficiaries": [
     "右翼/军官团/工商业/地主/部分中产"
    ],
    "burden_bearers": [
     "工人/左翼/犹太裔/少数派/共和派/妇女"
    ],
    "opponents": [
     "共和联盟/社民党/中央党/民主党/工会/妇女/犹太裔/少数派",
     "KPD/左翼",
     "协约/国际联盟（外部）"
    ],
    "rivals": [
     "温和右翼/共和派",
     "国防军/准军事/政党竞争"
    ],
    "relations_to_RGP": {
     "R": [
      "relation.20c.weimar.reparations-resentment",
      "relation.20c.weimar.order-violence"
     ],
     "G": [
      "goal.20c.weimar.republic"
     ],
     "P": [
      "policy.20c.weimar.versailles-framework"
     ]
    },
    "conditions": {
     "appears_if": [
      "fact.weimar.republic",
      "fact.weimar.versailles-shock"
     ],
     "cannot_if": [
      "fact.weimar.nazi-1933"
     ],
     "note": "1923/1933 为后续条件。"
    },
    "evidence_refs": [
     {
      "id": "ev.program.weimar.revision",
      "statement": "1919 右翼/国防军/自由军团/DNVP/反犹右翼/工商业/地主；",
      "evidence_status": "attested",
      "source_refs": [
       "Winkler 1993",
       "Evans 2003"
      ]
     }
    ],
    "parent_refs": [],
    "split_refs": [],
    "merge_refs": [],
    "status": "organized",
    "provenance": {
     "period": "1919（本席取1919）",
     "era_band": "EXT20",
     "year_start": 1919,
     "year_end": 1919,
     "region": "OZ-07"
    },
    "interface_hooks": []
   }
  ],
  "goalClusters": [
   {
    "id": "goal.20c.weimar.republic",
    "seat_ref": "seat.20c.europe-mediterranean.weimar-1919",
    "claims": [
     {
      "statement": "以共和联盟—国民议会—魏玛宪法—总统/总理/国防军—右翼/共产党/中央党/工会/妇女/犹太裔的条件性竞争，决定共和/赔款/领土/社会改革；",
      "genealogy": {
       "program_refs": [
        "program.20c.weimar.republic-stabilization",
        "program.20c.weimar.national-revision"
       ],
       "current_refs": [
        "current.20c.weimar.republic-order",
        "current.20c.weimar.versailles-resentment",
        "current.20c.weimar.republic-order"
       ],
       "tradition_refs": [
        "tradition.20c.weimar.republic-constitutionalism",
        "tradition.20c.weimar.authoritarian-nationalism"
       ],
       "coalition_interests": [
        "共和联盟/社民党/中央党/民主党/工会",
        "国防军/自由军团/DNVP/反犹右翼/工商业/地主",
        "工人/工会/共产党/左翼",
        "妇女/战争寡妇/犹太裔/少数派"
       ],
       "dependencies": [
        "协约/赔款/领土/裁军",
        "总统/国防军/法院/邦权",
        "议会/政党/工会/街头",
        "工商业/地主/右翼准军事"
       ],
       "external_pressures": [
        "凡尔赛/赔款/领土/裁军/战争罪责",
        "国际联盟/协约/占领",
        "革命/复员/缺粮/通胀阴影",
        "反犹右翼/左翼起义/政变"
       ],
       "historical_commitments": [
        "1848 革命/议会传统",
        "1918 革命/共和/魏玛宪法 1919",
        "右翼“背后一刀”/凡尔赛修正/反犹"
       ],
       "path_dependencies": [
        "共和联盟依赖议会/总统/国防军",
        "赔款/经济压力",
        "右翼准军事/反犹/左翼起义",
        "妇女/犹太裔/少数派处境"
       ]
      },
      "supporters": [
       "共和联盟/社民党/中央党/民主党/工会",
       "妇女/战争寡妇/犹太裔/少数派",
       "国防军/自由军团/DNVP/右翼/工商业/地主",
       "工人/共产党/左翼"
      ],
      "payers": [
       "工人/农民/消费者/纳税人/战争寡妇",
       "犹太裔/少数派/妇女（被反犹右翼攻击",
       "协约/国际联盟/被委任统治殖民地（外部"
      ],
      "opponents": [
       "右翼/国防军/自由军团/DNVP/反犹右翼",
       "共产党/左翼",
       "协约/国际联盟（外部）",
       "旧精英/工商业/地主"
      ],
      "promise": "共和联盟以宪法/议会/基本权利/社会改革/赔款谈判；",
      "criteria": [
       {
        "criterion": "共和/宪法/赔款",
        "test": "reparations_burden 与 price_level 随凡尔赛/赔款/年度流量变化（登记量、估算口径；",
        "evidence": "Versailles Treaty 1919; Winkler 1993"
       },
       {
        "criterion": "就业/福利",
        "test": "employment 与 welfare_spending 随共和联盟/社会改革/年度流量变化（登记量、估算口径；",
        "evidence": "Weimar Constitution 1919"
       },
       {
        "criterion": "内迁/土地",
        "test": "settled_farmers 随内迁/土地改革/年度流量变化（登记量、估算口径；",
        "evidence": "Reichssiedlungsgesetz 1919"
       }
      ],
      "horizon": "1919 年（国民议会/魏玛宪法/凡尔赛/共和联盟）；",
      "tensions": [
       "共和/议会 vs 右翼准军事/国防军/旧精英",
       "赔款/领土/裁军 vs 德国经济/纳税人/民族情绪",
       "工人/工会/左翼社会变革 vs 资方/右翼/国家",
       "中央党/联邦制/教派 vs 中央集权/世俗化",
       "妇女/战争寡妇/犹太裔/少数派平等 vs 反犹右翼/父权/排外",
       "凡尔赛修正/和解 vs 国际联盟/协约"
      ],
      "test_state": "untested",
      "reinterpretation_options": [
       {
        "option": "“魏玛必然失败/民主脆弱”叙事",
        "note": "强调宪法缺陷/总统权/比例代表制/旧精英/凡尔赛；"
       },
       {
        "option": "“多行动者/条件性/共和稳定可能”叙事（Winkler 1993; Peukert 1991）",
        "note": "强调共和联盟/工人/中央党/妇女/犹太裔/左翼/右翼分化与条件性；"
       },
       {
        "option": "“社会史/边缘化/反犹”叙事（Wehler 1987–1995; Evans 2003）",
        "note": "强调工人/妇女/犹太裔/少数派的处境与右翼暴力；"
       }
      ],
      "deviation_cost": "偏离该目标：赔款/领土/裁军僵局/右翼政变/左翼起义/罢工/暗杀/反犹暴力/共和联盟破裂；",
      "evidence": [
       {
        "id": "ev.goal.weimar.republic",
        "statement": "1919 魏玛目标：共和/宪法/赔款/领土/社会改革；",
        "evidence_status": "attested",
        "source_refs": [
         "Weimar Constitution 1919",
         "Versailles Treaty 1919",
         "Winkler 1993",
         "Wehler 1987–1995"
        ]
       }
      ]
     }
    ]
   }
  ],
  "policyTemplates": [
   {
    "id": "policy.20c.weimar.versailles-framework",
    "domain": "foreign",
    "name": "凡尔赛条约框架—赔款/领土/裁军/战争罪责（1919）",
    "proposed_by": "actor.20c.weimar.republic-coalition",
    "forum_requirements": [
     "venue.20c.weimar.weimar-berlin"
    ],
    "vetoes": [],
    "executors": [
     "actor.20c.weimar.republic-coalition"
    ],
    "clauses": [
     "凡尔赛条约/赔款/领土/裁军/战争罪责/莱茵兰/萨尔/波兰走廊/殖民地委任统治；",
     "承担者：德国纳税人/工人/农民/消费者/战争寡妇；"
    ],
    "payments": {
     "who_pays": [
      "德国纳税人/工人/农民/消费者/战争寡妇",
      "德国国家/银行/工商业"
     ],
     "who_benefits": [
      "协约/国际联盟/被委任统治殖民地",
      "德国政府/右翼/工商业"
     ],
     "unaccounted": [
      "工人/农民/消费者/纳税人/战争寡妇",
      "犹太裔/少数派/被委任统治殖民地人民，条件性"
     ]
    },
    "delays": [
     {
      "years": 0,
      "note": "1919 凡尔赛条约/赔款/领土/裁军；入口已在行。"
     }
    ],
    "distortion_directions": [
     "赔款/领土/裁军/战争罪责",
     "德国经济/通胀阴影/纳税人/工人/农民",
     "右翼/军方/工商业/公众修正/反犹",
     "1923/1929/1933 为后续"
    ],
    "conditions": [
     "fact.weimar.versailles-shock",
     "fact.weimar.republic"
    ],
    "if_no_action": "不接受/不履行凡尔赛：协约/国际联盟/占领/制裁；",
    "reversibility": "中等：赔款/领土/裁军可谈判/修正；",
    "variants": [
     "1919 凡尔赛条约（入口框架）；"
    ],
    "cross_context_examples": [
     {
      "context": "1919 凡尔赛条约/共和联盟",
      "outcome": "赔款/领土/裁军/战争罪责；",
      "outcome_class": "A（条件具备）",
      "sources": [
       "Versailles Treaty 1919",
       "Winkler 1993"
      ]
     }
    ],
    "effect_hooks": [
     {
      "hook": "add_policy_clause",
      "params": {
       "clause_ref": "clause.20c.weimar.versailles-1919"
      }
     }
    ],
    "interface_hooks": [],
    "applies_if": {
     "regions": [
      "OZ-07"
     ],
     "era_bands": [
      "EXT20"
     ],
     "years": [
      1919,
      1919
     ],
     "facts": [
      "fact.weimar.versailles-shock",
      "fact.weimar.republic"
     ],
     "note": "1919 凡尔赛框架；已在行。"
    },
    "execution": {
     "executor": "actor.20c.weimar.republic-coalition",
     "requires": [
      "fact.weimar.versailles-shock",
      "fact.weimar.republic"
     ],
     "delayYears": 0,
     "durationYears": 1,
     "flows": [
      {
       "region": "OZ-07",
       "register": "reparations_burden",
       "op": "add",
       "value": 20,
       "unit": "十亿金马克（赔款负担，估算口径）",
       "note": "凡尔赛赔款/负担登记；非固定加成。"
      }
     ]
    },
    "sources": [
     {
      "label": "Versailles Treaty 1919; Winkler 1993; Wehler 1987–1995",
      "note": "条约/研究；赔款/经济数据有争议，为估算口径。"
     }
    ]
   },
   {
    "id": "policy.20c.weimar.land-settlement",
    "domain": "land",
    "name": "内迁与土地安置（Reichssiedlungsgesetz，1919）",
    "proposed_by": "actor.20c.weimar.republic-coalition",
    "forum_requirements": [
     "venue.20c.weimar.weimar-berlin"
    ],
    "vetoes": [],
    "executors": [
     "actor.20c.weimar.republic-coalition",
     "actor.20c.weimar.republic-coalition"
    ],
    "clauses": [
     "内迁/土地安置：东部/庄园/公地/新农户/复员军人/农业工人/难民；",
     "承担者：容克/地主/国家/纳税人；"
    ],
    "payments": {
     "who_pays": [
      "容克/地主/国家/纳税人",
      "农民/消费者"
     ],
     "who_benefits": [
      "新农户/复员军人/农业工人/东部",
      "共和联盟/中央党/地方"
     ],
     "unaccounted": [
      "无地农民/农业工人/妇女/难民",
      "容克/地主（条件性损失）"
     ]
    },
    "delays": [
     {
      "years": 0,
      "note": "1919 内迁/土地安置法；"
     }
    ],
    "distortion_directions": [
     "容克/地主/右翼反对/资金/土地有限",
     "东部/新农户/复员军人/农业工人分配",
     "通胀阴影/1923 后为后续",
     "容克/地主反扑/纳粹后续）"
    ],
    "conditions": [
     "fact.weimar.republic",
     "fact.weimar.republic"
    ],
    "if_no_action": "不内迁/不安置：容克/大庄园延续/农业工人/复员军人/东部农民不满/右翼/左翼；",
    "reversibility": "中等：内迁/土地/资金可调整；",
    "variants": [
     "1919 内迁/土地安置（入口）；1920s 内迁放缓为后续"
    ],
    "cross_context_examples": [
     {
      "context": "1919 魏玛内迁/土地安置",
      "outcome": "内迁/新农户/复员军人/东部/农业工人；",
      "outcome_class": "A（条件具备）",
      "sources": [
       "Reichssiedlungsgesetz 1919",
       "Wehler 1987–1995"
      ]
     }
    ],
    "effect_hooks": [
     {
      "hook": "add_policy_clause",
      "params": {
       "clause_ref": "clause.policy.20c.weimar.land-settlement"
      }
     }
    ],
    "interface_hooks": [],
    "applies_if": {
     "regions": [
      "OZ-07"
     ],
     "era_bands": [
      "EXT20"
     ],
     "years": [
      1919,
      1923
     ],
     "facts": [
      "fact.weimar.republic",
      "fact.weimar.republic"
     ],
     "note": "1919—1923 入口可提；条件：土地改革/共和。"
    },
    "execution": {
     "executor": "actor.20c.weimar.republic-coalition",
     "requires": [
      "fact.weimar.republic",
      "fact.weimar.republic"
     ],
     "delayYears": 0,
     "durationYears": 4,
     "flows": [
      {
       "region": "OZ-07",
       "register": "settled_farmers",
       "op": "add",
       "value": 5,
       "unit": "万人（内迁/新农户，估算口径）",
       "note": "内迁/土地安置年度登记；非固定加成。"
      }
     ]
    },
    "sources": [
     {
      "label": "Reichssiedlungsgesetz 1919; Wehler 1987–1995",
      "note": "法令/研究；内迁数据有争议，为估算口径。"
     }
    ]
   }
  ],
  "policies": [
   {
    "id": "clause.20c.weimar.versailles-1919",
    "clauseId": "clause.20c.weimar.versailles-1919",
    "policyRef": "policy.20c.weimar.versailles-framework",
    "status": "in_force",
    "inForce": true,
    "enactedYear": 1919,
    "proposedBy": "actor.20c.weimar.republic-coalition",
    "forum": "venue.20c.weimar.weimar-berlin",
    "executors": [
     "actor.20c.weimar.republic-coalition"
    ],
    "program_refs": [
     "program.20c.weimar.republic-stabilization"
    ],
    "evidence_refs": [
     "ev.clause.weimar.versailles"
    ],
    "text": "1919 凡尔赛条约/赔款/领土/裁军/战争罪责在行；",
    "execution": {
     "executor": "actor.20c.weimar.republic-coalition",
     "requires": [
      "fact.weimar.versailles-shock",
      "fact.weimar.republic"
     ],
     "delayYears": 0,
     "durationYears": 4,
     "flows": [
      {
       "region": "OZ-07",
       "register": "reparations_burden",
       "op": "add",
       "value": 10,
       "unit": "十亿金马克（赔款负担，估算口径）",
       "note": "凡尔赛赔款/负担在行执行；首个执行年 1920；非固定加成。"
      }
     ]
    }
   }
  ],
  "obligations": [
   {
    "id": "obligation.20c.weimar.reparations",
    "instance": "relation.20c.weimar.reparations-resentment",
    "type": "赔款/裁军/领土义务（德国—协约/国际联盟）",
    "terms": "德国纳税人/工人/农民/消费者/战争寡妇承担赔款/税/裁军/领土/通胀阴影；",
    "status": "active",
    "addedYear": 1919,
    "executor": "actor.20c.weimar.republic-coalition",
    "execution": {
     "executor": "actor.20c.weimar.republic-coalition",
     "requires": [
      "fact.weimar.versailles-shock"
     ],
     "delayYears": 0,
     "durationYears": 5,
     "flows": [
      {
       "region": "OZ-07",
       "register": "reparations_burden",
       "op": "add",
       "value": 10,
       "unit": "十亿金马克（赔款负担，估算口径）",
       "note": "赔款/裁军/领土义务年度登记；非固定加成。"
      }
     ]
    },
    "consequence": {
     "note": "拖欠/违约/拒付→协约/国际联盟/占领/制裁/通胀/冲突；"
    },
    "evidence_refs": [
     "ev.obligation.weimar.reparations"
    ]
   }
  ],
  "outcomes": [
   {
    "id": "outcome.20c.weimar.founding-1919",
    "who_orders": [
     {
      "name": "国民议会/艾伯特/共和联盟/协约/国际联盟"
     }
    ],
    "who_executes": [
     {
      "name": "国民议会/总统/总理/内阁/各党/国防军/官僚"
     }
    ],
    "who_bears": [
     {
      "name": "工人/农民/消费者/纳税人/战争寡妇/妇女/犹太裔/少数派"
     },
     {
      "name": "右翼/旧精英/工商业/地主/协约"
     }
    ],
    "harms": [
     "赔款/领土/裁军/战争罪责/通胀阴影",
     "战争失败/革命/复员/缺粮/失业/罢工/起义简略）",
     "右翼准军事/反犹/暗杀/政变/左翼起义/镇压简略）",
     "妇女/战争寡妇/犹太裔/少数派被攻击/被排斥"
    ],
    "magnitude": {
     "basis": "1919 德国人口/赔款/领土/伤亡/失业统计不确；"
    },
    "distribution": "共和联盟/社民党/中央党/民主党/工会/工人/妇女/犹太裔/右翼/国防军/工商业/地主/协约/国际联盟条件性受益/承担不同；",
    "text_concise": "1919 魏玛：国民议会/艾伯特/魏玛宪法/共和联盟；",
    "text_explicit": "1919 魏玛：1919.1 国民议会选举—艾伯特/共和联盟（社民党/中央党/民主党）—魏玛宪法（1919.8）—凡尔赛条约（赔款/领土/裁军/战争罪责/国际联盟/殖民地委任统治）；",
    "mechanism_effects": [
     "emit_consequence",
     "change_register"
    ],
    "sources": [
     {
      "label": "Weimar Constitution 1919; Versailles Treaty 1919; Vorwärts/Rote Fahne 1919; Wehler 1987–1995; Winkler 1993; Evans 2003",
      "note": "宪法/条约/报刊/研究；共和/凡尔赛/右翼/左翼评价有争议。"
     }
    ],
    "contestation": [
     {
      "note": "魏玛必然失败/宪法缺陷/凡尔赛强加和平/右翼反犹/左翼暴力/妇女与犹太裔处境评价不一；"
     }
    ],
    "memory": {
     "note": "1919 被后世以“魏玛宪法/凡尔赛/共和联盟/右翼反犹/左翼起义”反复记忆与争论；"
    },
    "accounting": {
     "counted": [
      "国民议会/艾伯特/共和联盟/各党/国防军/协约/国际联盟",
      "工人/农民/战争寡妇/妇女/犹太裔/少数派",
      "赔款/领土/裁军/就业/福利（登记量/估算口径）"
     ],
     "uncounted": [
      "工人/农民/消费者/纳税人/战争寡妇（条件性承担）",
      "右翼/旧精英/工商业/地主（条件性损失）",
      "犹太裔/少数派/被攻击者/被排除者"
     ]
    }
   }
  ],
  "facts": [
   {
    "id": "fact.weimar.republic",
    "region_id": "OZ-07",
    "domain": "政治—国民议会/魏玛宪法/共和联盟（1919）",
    "aspect": "合",
    "statement": "1919.1 国民议会选举（社民党/中央党/民主党多数）—艾伯特/总理/内阁—魏玛宪法（1919.8）：总统/总理/比例代表制/基本权利/社会条款；",
    "evidence": "Weimar Constitution 1919; Winkler 1993",
    "carrier": [
     "actor.20c.weimar.republic-coalition",
     "institution.20c.weimar.national-assembly"
    ],
    "constraint": "不写“共和=稳固/魏玛必然失败”；条件性/多行动者。",
    "trend": {
     "direction": "improving",
     "evidence": "1919 国民议会/魏玛宪法/共和联盟；"
    },
    "valid_from": 1919,
    "valid_to": 1919,
    "sources": [
     {
      "label": "Weimar Constitution 1919; Winkler 1993",
      "note": "宪法/研究。"
     }
    ]
   },
   {
    "id": "fact.weimar.versailles-shock",
    "region_id": "OZ-07",
    "domain": "外交—凡尔赛条约/赔款/领土/裁军/战争罪责（1919）",
    "aspect": "安",
    "statement": "1919 凡尔赛条约：战争罪责/赔款/领土（阿尔萨斯-洛林/萨尔/波兰走廊/殖民地委任统治）/裁军/莱茵兰/国际联盟；",
    "evidence": "Versailles Treaty 1919; Winkler 1993",
    "carrier": [
     "actor.20c.weimar.republic-coalition",
     "actor.20c.weimar.right-forces"
    ],
    "constraint": "不写“凡尔赛=二战唯一原因/德国=无辜/单一”；",
    "trend": {
     "direction": "worsening",
     "evidence": "1919 凡尔赛条约/赔款/领土/裁军/战争罪责；"
    },
    "valid_from": 1919,
    "valid_to": 1919,
    "sources": [
     {
      "label": "Versailles Treaty 1919; Winkler 1993",
      "note": "条约/研究。"
     }
    ]
   }
  ],
  "registers": [
   {
    "id": "register.weimar.reparations-burden",
    "region": "OZ-07",
    "register": "reparations_burden",
    "value": 0,
    "unit": "十亿金马克（赔款负担，估算口径）",
    "year": 1919,
    "basis": "凡尔赛赔款/税/通胀阴影；负担为估算口径",
    "note": "登记量；入口0；在行框架/义务/节点叠加；"
   },
   {
    "id": "register.weimar.price-level",
    "region": "OZ-07",
    "register": "price_level",
    "value": 100,
    "unit": "1914=100（物价指数，估算口径）",
    "year": 1919,
    "basis": "物价/通胀阴影；指数为估算口径",
    "note": "登记量；入口100；1923 通胀为后续；非精确统计。"
   },
   {
    "id": "register.weimar.employment",
    "region": "OZ-07",
    "register": "employment",
    "value": 20,
    "unit": "百万人（就业，估算口径）",
    "year": 1919,
    "basis": "复员/就业/失业；人数为估算口径",
    "note": "登记量；入口20；1929 大萧条为后续；非精确统计。"
   },
   {
    "id": "register.weimar.welfare-spending",
    "region": "OZ-07",
    "register": "welfare_spending",
    "value": 0,
    "unit": "百万马克（社会支出，估算口径）",
    "year": 1919,
    "basis": "社会救济/失业保险/福利；支出为估算口径",
    "note": "登记量；入口0；入口模板/节点叠加；非精确统计。"
   },
   {
    "id": "register.weimar.settled-farmers",
    "region": "OZ-07",
    "register": "settled_farmers",
    "value": 0,
    "unit": "万人（内迁/新农户，估算口径）",
    "year": 1919,
    "basis": "内迁/土地安置；人数为估算口径",
    "note": "登记量；入口0；入口模板/节点叠加；非精确统计。"
   }
  ],
  "events": [
   {
    "id": "event.20c.weimar.national-assembly-1919",
    "name": "1919 国民议会/魏玛宪法—共和联盟/议会制",
    "summary": "1919年1—8月：国民议会选举（社民党/中央党/民主党多数）—魏玛（国民剧院）—艾伯特/总理/内阁—魏玛宪法（1919.8）通过；",
    "trigger": {
     "appears_if": [
      "fact.weimar.republic"
     ],
     "once": true,
     "windowYears": 1,
     "severity": "major",
     "ignorable": true,
     "precursor": [
      "1918 革命/停火/复员—1919.1 国民议会选举—魏玛—魏玛宪法（1919.8）—凡尔赛条约（1919.6）"
     ]
    },
    "evidence_refs": [
     "Weimar Constitution 1919",
     "Vorwärts 1919",
     "Winkler 1993"
    ],
    "options": [
     {
      "id": "parliamentary-republic",
      "label": "议会共和/共和联盟—社民党/中央党/民主党/宪法/基本权利/社会条款",
      "executor": "actor.20c.weimar.republic-coalition",
      "conditions": [
       "fact.weimar.republic"
      ],
      "effects": [
       {
        "hook": "set_flag",
        "params": {
         "key": "weimar.event.assembly.parliamentary",
         "value": true
        }
       }
      ],
      "H": {
       "who_orders": "国民议会/艾伯特/共和联盟（社民党/中央党/民主党）",
       "who_executes": "国民议会/总统/总理/内阁/各党/官僚",
       "who_bears": [
        "工人/农民/消费者/纳税人/战争寡妇/妇女",
        "右翼/旧精英/工商业/地主"
       ],
       "harms": [
        "赔款/领土/裁军/通胀阴影",
        "凡尔赛/复员/失业/政治暴力/反犹简略）"
       ],
       "text_concise": "1919：国民议会/魏玛宪法/共和联盟；",
       "text_explicit": "1919：国民议会选举（社民党/中央党/民主党多数）/艾伯特/魏玛宪法（议会/总统/基本权利/社会条款/妇女选举权）；",
       "mechanism_effects": [
        "set_flag"
       ],
       "evidence_refs": [
        "Weimar Constitution 1919",
        "Winkler 1993"
       ]
      }
     },
     {
      "id": "council-republic",
      "label": "工人委员会/苏维埃为基础的激进路径—工人/工会/左翼",
      "executor": "actor.20c.weimar.workers-left",
      "conditions": [
       "fact.weimar.republic"
      ],
      "effects": [
       {
        "hook": "set_flag",
        "params": {
         "key": "weimar.event.assembly.council",
         "value": true
        }
       }
      ],
      "H": {
       "who_orders": "工人委员会/工会/社民党基层/KPD/左翼",
       "who_executes": "工人委员会/工会/罢工/工人组织/苏维埃",
       "who_bears": [
        "工人/农民/妇女/失业者/复员军人",
        "共和联盟/中央党/右翼/资方/协约"
       ],
       "harms": [
        "罢工/起义/镇压/冲突简略）",
        "赔款/通胀/复员/失业/粮食"
       ],
       "text_concise": "1919：工人委员会/苏维埃激进路径；",
       "text_explicit": "1919：工人委员会/工会/社民党基层/KPD 以苏维埃/工人权力/社会变革挑战议会共和；",
       "mechanism_effects": [
        "set_flag"
       ],
       "evidence_refs": [
        "Rote Fahne 1919",
        "Winkler 1993"
       ]
      }
     }
    ],
    "defaultOutcome": {
     "effects": [
      {
       "hook": "set_flag",
       "params": {
        "key": "weimar.event.assembly.expired",
        "value": true
       }
      }
     ],
     "H": {
      "who_orders": "国民议会/各党/艾伯特（未及/延宕）",
      "who_executes": "国民议会/各党/政府/罢工/准军事",
      "who_bears": [
       "工人/农民/消费者/纳税人/战争寡妇/妇女",
       "右翼/旧精英/工商业/地主"
      ],
      "harms": [
       "国民议会/宪法/共和联盟未决/僵局",
       "赔款/复员/失业/政治暴力/反犹简略）"
      ],
      "text_concise": "1919 国民议会/魏玛宪法/共和联盟未决/延宕：僵局/不确定；",
      "text_explicit": "1919 国民议会/魏玛宪法/共和联盟未及决断/延宕；",
      "mechanism_effects": [
       "set_flag"
      ],
      "evidence_refs": [
       "Vorwärts 1919",
       "Winkler 1993"
      ]
     }
    }
   }
  ],
  "nodes": [
   {
    "id": "node.20c.versailles-1919",
    "name": "1919 凡尔赛：赔款—领土—国际联盟/裁军/修正（巴黎和会—凡尔赛条约）",
    "summary": "1919 巴黎和会/凡尔赛条约：赔款/战争罪责/领土/裁军/莱茵兰/萨尔/波兰走廊/殖民地委任统治/国际联盟；",
    "trigger": {
     "appears_if": [
      "fact.weimar.versailles-shock"
     ],
     "deadlineYears": 2,
     "precursorYears": 1,
     "windowYears": 1,
     "once": true,
     "precursor": [
      "1919.1 巴黎和会—1919.5 和约草案—1919.6 凡尔赛条约—德国签署/抗议—国际联盟/裁军"
     ]
    },
    "evidence_refs": [
     "Versailles Treaty 1919",
     "Winkler 1993",
     "Wehler 1987–1995"
    ],
    "steps": [
     {
      "id": "step-reparations",
      "prompt": "1919 凡尔赛：赔款/战争罪责条款—高额赔款/德国承担战争罪责，还是降低/可承受赔款/共同责任？",
      "options": [
       {
        "id": "heavy-reparations",
        "label": "高额赔款/战争罪责条款—协约/法国强硬（德国承担主要责任",
        "executor": "actor.20c.weimar.republic-coalition",
        "conditions": [
         "fact.weimar.versailles-shock"
        ],
        "effects": [
         {
          "hook": "change_register",
          "params": {
           "region": "OZ-07",
           "register": "reparations_burden",
           "op": "add",
           "value": 50,
           "unit": "十亿金马克（赔款负担，估算口径）"
          }
         },
         {
          "hook": "set_flag",
          "params": {
           "key": "weimar.node.versailles.heavy",
           "value": true
          }
         }
        ],
        "H": {
         "who_orders": "协约/法国/英国/美国/德国政府",
         "who_executes": "协约/国际联盟/德国政府/财政部/银行",
         "who_bears": [
          "德国纳税人/工人/农民/消费者/战争寡妇",
          "德国经济/工商业/银行/协约/被委任统治殖民地"
         ],
         "harms": [
          "赔款/税/通胀阴影/经济",
          "德国公众/右翼/军方/工商业不满/修正"
         ],
         "text_concise": "1919：凡尔赛高额赔款/战争罪责条款；",
         "text_explicit": "1919：协约（法/英/美等）以战胜国条件确定高额赔款/战争罪责条款；",
         "mechanism_effects": [
          "change_register",
          "set_flag"
         ],
         "evidence_refs": [
          "Versailles Treaty 1919",
          "Winkler 1993"
         ]
        }
       },
       {
        "id": "moderate-reparations",
        "label": "降低/可承受赔款/共同责任—谈判/和解/国际联盟",
        "executor": "actor.20c.weimar.republic-coalition",
        "conditions": [
         "fact.weimar.republic"
        ],
        "effects": [
         {
          "hook": "set_flag",
          "params": {
           "key": "weimar.node.versailles.moderate",
           "value": true
          }
         }
        ],
        "H": {
         "who_orders": "协约/国际联盟/德国政府/温和派",
         "who_executes": "协约/德国政府/财政部/国际联盟/谈判代表",
         "who_bears": [
          "德国纳税人/工人/农民/消费者/战争寡妇",
          "协约/法国/右翼/军方/被委任统治殖民地"
         ],
         "harms": [
          "赔款/经济压力",
          "协约/法国/右翼/军方不满/反对/修正",
          "被委任统治殖民地/少数民族简略）"
         ],
         "text_concise": "1919：降低/可承受赔款/共同责任/谈判/和解；",
         "text_explicit": "1919：协约/国际联盟/德国政府谈判降低/可承受赔款/共同责任/和解；",
         "mechanism_effects": [
          "set_flag"
         ],
         "evidence_refs": [
          "Versailles Treaty 1919",
          "Winkler 1993"
         ]
        }
       }
      ],
      "default": "heavy-reparations"
     },
     {
      "id": "step-territory",
      "prompt": "1919 凡尔赛：领土/民族自决—割让/委任统治/少数民族条款，还是保留/修正/公投？",
      "options": [
       {
        "id": "accept-territorial",
        "label": "接受领土条款—阿尔萨斯-洛林/萨尔/波兰走廊/殖民地委任统治/裁军（德国政府/共和联盟",
        "executor": "actor.20c.weimar.republic-coalition",
        "conditions": [
         "fact.weimar.versailles-shock"
        ],
        "effects": [
         {
          "hook": "set_flag",
          "params": {
           "key": "weimar.node.versailles.territory",
           "value": true
          }
         }
        ],
        "H": {
         "who_orders": "协约/国际联盟/德国政府/国民议会",
         "who_executes": "协约/德国政府/国民议会/国防军/行政",
         "who_bears": [
          "德国纳税人/工人/农民/消费者/战争寡妇",
          "东部/波兰走廊/萨尔/阿尔萨斯-洛林/殖民地/少数民族"
         ],
         "harms": [
          "领土/裁军/难民/少数民族/经济简略）",
          "德国公众/右翼/军方/工商业不满/修正",
          "被委任统治殖民地/少数民族简略）"
         ],
         "text_concise": "1919：接受领土/裁军/殖民地委任统治/少数民族条款；",
         "text_explicit": "1919：德国政府/共和联盟/国民议会接受凡尔赛领土条款（阿尔萨斯-洛林/萨尔/波兰走廊/但泽/上西里西亚公投/殖民地委任统治/裁军/莱茵兰；",
         "mechanism_effects": [
          "set_flag"
         ],
         "evidence_refs": [
          "Versailles Treaty 1919",
          "Winkler 1993"
         ]
        }
       },
       {
        "id": "contest-territorial",
        "label": "抗议/抵制/修正领土条款—右翼/军方/民族主义",
        "executor": "actor.20c.weimar.right-forces",
        "conditions": [
         "fact.weimar.republic"
        ],
        "effects": [
         {
          "hook": "set_flag",
          "params": {
           "key": "weimar.node.versailles.contest",
           "value": true
          }
         }
        ],
        "H": {
         "who_orders": "右翼/国防军/军官团/DNVP/工商业/公众",
         "who_executes": "右翼/准军事/报刊/集会/军方",
         "who_bears": [
          "德国工人/农民/消费者/纳税人/战争寡妇",
          "东部/萨尔/殖民地/少数民族",
          "共和联盟/犹太裔/少数派"
         ],
         "harms": [
          "抗议/抵制/准军事/暗杀/政变简略）",
          "领土/裁军/经济/通胀阴影",
          "被委任统治殖民地/少数民族简略）"
         ],
         "text_concise": "1919：抗议/抵制/修正领土条款（右翼/军方/民族主义；",
         "text_explicit": "1919：右翼/国防军/军官团/DNVP/工商业/公众以抗议/抵制/准军事/暗杀/政变挑战凡尔赛领土/裁军条款简略）；",
         "mechanism_effects": [
          "set_flag"
         ],
         "evidence_refs": [
          "Winkler 1993",
          "Evans 2003"
         ]
        }
       }
      ],
      "default": "accept-territorial"
     }
    ],
    "defaultOutcome": {
     "effects": [
      {
       "hook": "set_flag",
       "params": {
        "key": "weimar.node.versailles.expired",
        "value": true
       }
      }
     ],
     "H": {
      "who_orders": "协约/德国政府/各派（未及/延宕）",
      "who_executes": "协约/国际联盟/德国政府/各党/军方",
      "who_bears": [
       "德国工人/农民/消费者/纳税人/战争寡妇",
       "协约/被委任统治殖民地/少数民族"
      ],
      "harms": [
       "凡尔赛/赔款/领土/裁军/国际联盟未决/延宕",
       "德国经济/通胀阴影/失业/政治暴力/反犹简略）"
      ],
      "text_concise": "1919：凡尔赛/赔款/领土/裁军/国际联盟未及决断/延宕；",
      "text_explicit": "1919：凡尔赛/赔款/领土/裁军/国际联盟/签署未及决断/延宕；",
      "mechanism_effects": [
       "set_flag"
      ],
      "evidence_refs": [
       "Versailles Treaty 1919",
       "Winkler 1993"
      ]
     }
    },
    "aftermath": {
     "effects": [
      {
       "hook": "set_flag",
       "params": {
        "key": "weimar.node.versailles.done",
        "value": true
       }
      },
      {
       "hook": "change_register",
       "params": {
        "region": "OZ-07",
        "register": "reparations_burden",
        "op": "add",
        "value": 10,
        "unit": "十亿金马克（赔款负担，估算口径）"
       }
      }
     ],
     "H": {
      "who_orders": "协约/国际联盟/德国政府/各派",
      "who_executes": "协约/国际联盟/德国政府/议会/军方/各党",
      "who_bears": [
       "德国工人/农民/消费者/纳税人/战争寡妇",
       "协约/法国/波兰/殖民地/少数民族",
       "共和联盟/犹太裔/少数派"
      ],
      "harms": [
       "凡尔赛/赔款/领土/裁军/国际联盟/战争罪责",
       "德国经济/通胀阴影/复员/失业/政治暴力/反犹简略）",
       "被委任统治殖民地/少数民族/协约/德国公众"
      ],
      "text_concise": "1919：凡尔赛条约经赔款—领土—国际联盟/裁军三步走向条件性结果；",
      "text_explicit": "1919：凡尔赛条约经赔款/战争罪责—领土/民族自决—国际联盟/裁军/修正或和解三步；",
      "mechanism_effects": [
       "change_register",
       "set_flag"
      ],
      "evidence_refs": [
       "Versailles Treaty 1919",
       "Winkler 1993",
       "Wehler 1987–1995"
      ]
     }
    }
   }
  ]
 }
};
export default EXT20_SEAT;
