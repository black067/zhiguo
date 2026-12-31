// 《执国》v8.1 20c 扩展席（W8 精简版）。
export const EXT20_SEAT = {
 "seat": {
  "id": "seat.20c.andes-south-america.brazil-1964",
  "extension": "20c",
  "dossier_ref": "dossier.20c.brazil-1964",
  "area_era_ref": "OZ-11-EXT20",
  "start_year": 1964,
  "entry_year": 1964,
  "entry_period": "X1964",
  "arena": {
   "forums": [
    "总统府/三军最高司令部/国会（巴西利亚，1960 启用）",
    "PAEG 技术官僚（计划部/财政部/1964.12 国家货币委员会、中央银行）",
    "工会（CGT）/农民协会/等",
    "庄园主/州长（米纳斯、圣保罗、瓜纳巴拉）/保守党/美国使馆与企业（外部）"
   ],
   "vetoes": [
    "三军/强硬派",
    "庄园主/保守党/州长",
    "美国/外资/债权国（外部）",
    "工人/农民/学生抗议"
   ]
  },
  "ruling_coalition": [
   "卡斯特洛·布兰科—军人—技术官僚（1964.4 就任；AI-1；PAEG）",
   "城市工业/银行/外资—庄园主/保守党/州长—中产/教会/女性协会",
   "古拉特/PTB/等；美国（外部）"
  ],
  "initial_goal_cluster_refs": [
   "goal.20c.brazil.order-growth"
  ],
  "initial_current_refs": [
   "current.20c.brazil.order-development",
   "current.20c.brazil.catholic-family-march",
   "current.20c.brazil.national-developmentalism"
  ],
  "in_force_policies": [
   "clause.20c.brazil.ai1-1964"
  ],
  "actor_refs": [
   "actor.20c.brazil.military-castelo",
   "actor.20c.brazil.goulart-ptb",
   "actor.20c.brazil.workers-peasants",
   "actor.20c.brazil.rural-landowners",
   "actor.20c.brazil.business-technocrats",
   "actor.20c.brazil.us-business-state"
  ],
  "entry_card": {
   "who_rules": "卡斯特洛·布兰科—军人—技术官僚（1964.4.15 就任；AI-1 清洗政敌；PAEG）；庄园主/保守党/等；古拉特/PTB/等。",
   "promise": "以恢复秩序、反贪腐/反颠覆、稳定物价与经济增长（PAEG/外资/出口）动员；同时宣称维护 1946 宪法与“有限、暂时的”军人干预。",
   "who_waits_for_failure": "工人/工会（工资/等；农民/无地农民（土地改革落空）；古拉特/PTB/等；庄园主（对土地章程不满）；城市中产（通胀/反腐未达预期）。",
   "debts": [
    "工人/工会：工资压缩/工会干预/罢工限制",
    "农民/无地农民：土地集中/农村冲突/土地章程落实",
    "古拉特/PTB/等：清洗/流亡/政治权利被剥夺"
   ],
   "bottlenecks": [
    "通胀约九成/财政赤字/等",
    "军人内部温和派 vs 强硬派；清洗与制度化的张力"
   ],
   "undercurrents": [
    "反古拉特/反共/反贪腐/“家庭与上帝”动员；秩序与发展话语",
    "工人/农民/等"
   ],
   "paths": [
    "AI-1/清洗/制度安排（在行框架，入口已具）",
    "PAEG 稳定/财政调整/等 paeg）",
    "土地章程/安置/土地税（入口模板 estatuto-terra）"
   ],
   "regions": [
    "OZ-11"
   ],
   "world_mode": "historical_mixed"
  },
  "horizon": "1964 起 1—5 年：稳定/增长/等；1968 AI-5 为条件事件（阈值触发）；1968—73“经济奇迹”与 1985 再民主化为后续条件，不写入已发生。",
  "visibility": "巴西政府公报/军政权 AI-1、PAEG、土地章程（1964）；美国 FRUS 巴西卷/使馆电报、企业与报刊；工人/农民/等、报刊与后世研究重构；数量为估算。",
  "composite_note": "主干（1964.3.31—4.1 政变/AI-1 4.9/卡斯特洛·布兰科 4.15 就任/PAEG/土地章程 11.30/工会干预）据政府文件、FRUS 与研究；工人/农民/等；登记量为估算。",
  "evidence": [
   {
    "id": "ev.brazil.seat.1964",
    "statement": "1964.3.31—4.1 军人政变；古拉特被罢黜/流亡；4.9 AI-1；4.15 卡斯特洛·布兰科就任；PAEG；11.30 土地章程；工会被干预/清洗。",
    "evidence_status": "attested",
    "source_refs": [
     "Ato Institucional No. 1 (1964)",
     "PAEG 1964",
     "FRUS 1964–1968 Vol. XXXI",
     "Skidmore 1967"
    ],
    "date": "1964",
    "place": "巴西利亚/里约/圣保罗"
   },
   {
    "id": "ev.brazil.seat.plurality",
    "statement": "1964 巴西并非单一：军人内部温和派/强硬派；工人/农民/等。",
    "evidence_status": "attested",
    "source_refs": [
     "Skidmore 1967",
     "Stepan 1971",
     "Alves 1985"
    ],
    "date": "1964",
    "place": "巴西"
   }
  ],
  "disputes": [
   {
    "id": "dispute.brazil.coup",
    "note": "政变评价之争：反共/反贪腐/等 vs 破坏民主/镇压/排除改革；并写多行动者与代价。"
   },
   {
    "id": "dispute.brazil.military",
    "note": "军人政权评价：发展主义/技术官僚现代化 vs 威权镇压/工会压缩/人权侵犯；二者并非互斥；不写单一。"
   }
  ],
  "composite_mark": {
   "type": "mixed",
   "reason": "政变/AI-1/等、FRUS 与研究；工人/农民/等构。",
   "attested_part": "1964.3.31—4.1 政变、AI-1、卡斯特洛·布兰科就任、PAEG、土地章程、美国承认与援助有据证。",
   "composite_part": "工人/农民/等构；登记量为估算。"
  },
  "source_confidence": "medium",
  "sensitivity": "中—高（政变/清洗/等，默认简略可切具体；不写血腥细节/奇观）",
  "violence_grade": "简略（可切具体）",
  "notes": "反错置：1964 不写 1985 再民主化已到、不写 1968 AI-5 已定（为条件事件）；不写“军人=单纯发展主义/单纯镇压”。"
 },
 "dossier": {
  "id": "dossier.20c.brazil-1964",
  "names": {
   "endonym": "Brasil（巴西共和国，Estados Unidos do Brasil）",
   "exonyms": [
    "Brazil",
    "巴西"
   ],
   "period": "1964—（本席入局 1964.4；1968 后为条件或后续）"
  },
  "composite_mark": {
   "type": "mixed",
   "reason": "政变/AI-1/等、FRUS 与研究；工人/农民/等。",
   "attested_part": "1964.3.31—4.1 政变/AI-1/卡斯特洛·布兰科就任/PAEG/等。",
   "composite_part": "工人/农民/等、比例与心态为研究重构；登记量为估算。"
  },
  "real_name_status": "attested",
  "composite_provenance": "据证：Ato Institucional No. 1 (1964)、PAEG (1964)、Estatuto da Terra (Lei 4.504/1964)、US FRUS 1964–1968 Vol. XXXI；研究：Skidmore 1967; Stepan 1971; Alves 1985; Gaspari 2002。复合：以官方/报刊/研究重构工人、农民、学生、中产、女性与庄园主经验；比例为估算。",
  "prototype_refs": [],
  "basis": "earth-historical",
  "fictionalization_note": "不使用虚构人物；不写未核定私密细节；集体行动者与位置按史；边缘经验复合标注；清洗/拘押/等、可切具体；不设“无”。",
  "region_refs": [
   "OZ-11"
  ],
  "production_facts": [
   "fact.brazil.coup",
   "fact.brazil.inflation-crisis",
   "fact.brazil.reform-crisis",
   "fact.brazil.land-conflict",
   "fact.brazil.foreign-capital",
   "fact.brazil.church-middle"
  ],
  "relation_instances": [
   "relation.20c.brazil.latifundio",
   "relation.20c.brazil.capital-labor",
   "relation.20c.brazil.us-capital"
  ],
  "tradition_refs": [
   "tradition.20c.brazil.varguismo",
   "tradition.20c.brazil.catholic-conservatism",
   "tradition.20c.brazil.legalism-positivism"
  ],
  "actor_refs": [
   "actor.20c.brazil.military-castelo",
   "actor.20c.brazil.goulart-ptb",
   "actor.20c.brazil.workers-peasants",
   "actor.20c.brazil.rural-landowners",
   "actor.20c.brazil.business-technocrats",
   "actor.20c.brazil.us-business-state"
  ],
  "institution_refs": [
   "institution.20c.brazil.military-command",
   "institution.20c.brazil.economic-policy"
  ],
  "internal_differences": [
   "地区：圣保罗/里约（工业、金融、报刊）/米纳斯/东北部（甘蔗、贫困、农民动员）/南部（牧业、移民）/中西部（巴西利亚、新首都、农牧边疆）；城乡差异。",
   "身份：大庄园主/小农/等。"
  ],
  "conflicts": [
   "通胀/财政赤字/等 vs 工资/就业/公共支出；PAEG 的稳定代价。",
   "土地集中/农村冲突/基础改革 vs 庄园主/保守党/土地章程的有限落实。",
   "古拉特/PTB/等 vs 军人/中产/等；政权内部温和派 vs 强硬派。",
   "美国/外资/IMF 的援助与压力 vs 民族发展主义/国有化与利润汇出争议。"
  ],
  "external_links": [],
  "succession_graph": [],
  "seat_refs": [
   "seat.20c.andes-south-america.brazil-1964"
  ],
  "currents_by_era": [
   {
    "era": "EXT20/X1964（1964 入局）",
    "current_ref": "current.20c.brazil.order-development",
    "note": "入口条件 coup 为真。"
   },
   {
    "era": "EXT20/X1964（1964 入局）",
    "current_ref": "current.20c.brazil.catholic-family-march",
    "note": "入口条件 church-middle 为真。"
   },
   {
    "era": "EXT20/X1964（1964 入局）",
    "current_ref": "current.20c.brazil.national-developmentalism",
    "note": "入口条件 reform-crisis 为真（被罢黜的改革派思潮）。"
   }
  ],
  "sources": [
   {
    "label": "Ato Institucional No. 1 (9 April 1964) 与 Atos Institucionais/1964—1967 政府公报（Diário Oficial）",
    "type": "primary"
   },
   {
    "label": "Plano de Ação Econômica do Governo (PAEG) 1964–1966（Ministério do Planejamento；Roberto Campos/Octávio G. de Bulhões）",
    "type": "primary"
   },
   {
    "label": "Estatuto da Terra (Lei No. 4.504, 30 November 1964)",
    "type": "primary"
   },
   {
    "label": "U.S. Department of State, Foreign Relations of the United States, 1964–1968, Vol. XXXI: South and Central America; Mexico",
    "type": "primary"
   },
   {
    "label": "Jornal do Brasil/O Estado de S. Paulo/Manchete (1964) 与 Marcha da Família com Deus pela Liberdade 材料",
    "type": "primary"
   },
   {
    "label": "Thomas E. Skidmore, Politics in Brazil, 1930–1964: An Experiment in Democracy (1967)",
    "type": "secondary"
   },
   {
    "label": "Alfred Stepan, The Military in Politics: Changing Patterns in Brazil (1971)",
    "type": "secondary"
   },
   {
    "label": "Maria Helena Moreira Alves, State and Opposition in Military Brazil (1985)",
    "type": "secondary"
   },
   {
    "label": "Youssef Cohen, The Manipulation of Consent: The State and Working-Class Consciousness in Brazil (1989)",
    "type": "secondary"
   },
   {
    "label": "Elio Gaspari, A Ditadura Envergonhada (2002)",
    "type": "secondary"
   }
  ],
  "evidence": [
   {
    "id": "ev.dossier.brazil.1964",
    "statement": "1964.3.31—4.1 政变；古拉特被罢黜；AI-1；卡斯特洛·布兰科就任；PAEG；土地章程；工会干预/清洗；美国承认；工人/农民/等。",
    "evidence_status": "attested",
    "source_refs": [
     "Ato Institucional No. 1 (1964)",
     "PAEG 1964",
     "FRUS 1964–1968 Vol. XXXI",
     "Skidmore 1967"
    ],
    "date": "1964",
    "place": "巴西"
   },
   {
    "id": "ev.dossier.brazil.later",
    "statement": "1968 AI-5、1968—73 增长、1985 再民主化为条件或后续；不写入 1964 已发生。",
    "evidence_status": "attested",
    "source_refs": [
     "Alves 1985",
     "Gaspari 2002"
    ],
    "date": "1968—1985（后续）",
    "place": "巴西"
   }
  ],
  "disputes": [
   {
    "id": "dispute.dossier.brazil.coup",
    "note": "政变之争：反共/反贪腐/等 vs 破坏民主/镇压/排除改革；不写单一评价。"
   },
   {
    "id": "dispute.dossier.brazil.military",
    "note": "军人政权之争：发展主义/技术官僚 vs 威权镇压/人权侵犯；二者并非互斥。"
   }
  ],
  "source_confidence": "medium",
  "recorded_by": [
   "军政府/计划部/等",
   "美国国务院/使馆/FRUS（外部视角）",
   "报刊（Jornal do Brasil/O Estado de S. Paulo）与教会/女性协会材料",
   "后世研究者（Skidmore 1967; Stepan 1971; Alves 1985; Cohen 1989; Gaspari 2002）"
  ],
  "silences": [
   {
    "who": "工人/工会/等",
    "what": "工资压缩/工会干预/拘押与流亡经验",
    "why": "多经军政府档案、报刊与后世研究重构；自述受限",
    "evidence_status": "composite",
    "recorded_by": [
     "Alves 1985; Cohen 1989"
    ],
    "perspective": "被压迫/被排除者"
   },
   {
    "who": "无地农民/佃农/等",
    "what": "土地集中/农村冲突/土地章程落实",
    "why": "官方统计与报刊少；研究重构",
    "evidence_status": "composite",
    "recorded_by": [
     "Skidmore 1967; 后世研究"
    ],
    "perspective": "基层/农村"
   }
  ],
  "counterfactual_marks": [],
  "must_not_collapse": [
   "军政权并非单纯发展主义或单纯镇压：技术官僚/PAEG/等。",
   "工人/农民/等“人民”或“反动派”。"
  ],
  "key_debates": [
   "1964 政变是“反共/反贪腐/恢复秩序”还是“破坏民主/排除改革”？",
   "PAEG/外资/等？"
  ],
  "sensitivity_notes": [
   "政变/清洗/等，默认简略、可切具体、不设“无”；不写血腥细节/奇观。"
  ],
  "avoid_list": [
   "不写 1985 再民主化已到、不写 1968 AI-5 已定（为条件事件）。"
  ]
 },
 "objects": {
  "conditions": {
   "fact.brazil.coup": true,
   "fact.brazil.inflation-crisis": true,
   "fact.brazil.reform-crisis": true,
   "fact.brazil.land-conflict": true,
   "fact.brazil.foreign-capital": true,
   "fact.brazil.church-middle": true,
   "fact.brazil.hardline-pressure": false
  },
  "actors": [
   {
    "id": "actor.20c.brazil.military-castelo",
    "name": "军人—卡斯特洛·布兰科—最高司令部",
    "archetype": "ruling_coalition",
    "position": {
     "region": "OZ-11",
     "relation_instance_refs": [
      "relation.20c.brazil.capital-labor",
      "relation.20c.brazil.latifundio"
     ],
     "identity": "1964.4.15 就任总统；三军/最高司令部/AI-1；温和派（Castelo Branco）与强硬派（Costa e Silva 等）并存；1964.6 设国家情报局（SNI）",
     "org": "三军/最高司令部/等"
    },
    "resources": [
     "军队/军令"
    ],
    "organization": {
     "type": "军人—技术官僚政府",
     "reach": "全国"
    },
    "channels": [
     "总统令/AI"
    ],
    "exit_options": [
     "制度内的有限选举"
    ],
    "venues": [
     "venue.20c.brazil.brasilia"
    ],
    "demands": [
     "秩序/反共"
    ],
    "red_lines": [
     "“颠覆”/武装斗争"
    ],
    "posture": "以“有限干预/恢复秩序”自居，推行 PAEG 与清洗；对强硬派压力与反对派动员 CONDITIONAL 回应。",
    "alliances": [
     "actor.20c.brazil.rural-landowners"
    ],
    "rivals": [
     "actor.20c.brazil.goulart-ptb"
    ],
    "evidence": [
     {
      "id": "ev.actor.brazil.military",
      "evidence_status": "attested",
      "source_refs": [
       "Ato Institucional No. 1 (1964)",
       "Stepan 1971",
       "Gaspari 2002"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.brazil.goulart-ptb",
    "name": "古拉特—PTB—改革派（被罢黜）",
    "archetype": "subordinated_excluded",
    "position": {
     "region": "OZ-11",
     "relation_instance_refs": [
      "relation.20c.brazil.capital-labor",
      "relation.20c.brazil.latifundio"
     ],
     "identity": "1961—64 总统（工党 PTB）；1964.4.1 被罢黜、流亡乌拉圭；基础改革/民族主义/工会与农民动员的支持者与争议中心",
     "org": "工党（PTB）/总统府/改革派"
    },
    "resources": [
     "总统职位（1964.4 前）"
    ],
    "organization": {
     "type": "被罢黜的政府—政党—运动",
     "reach": "全国（1964 后流亡/地下）"
    },
    "channels": [
     "总统演说/广播"
    ],
    "exit_options": [
     "流亡/地下"
    ],
    "venues": [
     "里约/阿雷格里港/流亡地"
    ],
    "demands": [
     "基础改革（土地/选举/教育）"
    ],
    "red_lines": [
     "被军方罢黜/流亡"
    ],
    "posture": "被罢黜后边缘化；部分支持者转向抵抗，另一些退出/流亡。",
    "alliances": [
     "actor.20c.brazil.workers-peasants"
    ],
    "rivals": [
     "actor.20c.brazil.military-castelo"
    ],
    "evidence": [
     {
      "id": "ev.actor.brazil.goulart",
      "evidence_status": "attested",
      "source_refs": [
       "Skidmore 1967",
       "Ato Institucional No. 1 (1964)"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.brazil.workers-peasants",
    "name": "工会—工人—农民协会—学生",
    "archetype": "producer",
    "position": {
     "region": "OZ-11",
     "relation_instance_refs": [
      "relation.20c.brazil.capital-labor",
      "relation.20c.brazil.latifundio"
     ],
     "identity": "产业工人/港口与铁路工人/等；1964 前有罢工与农民协会动员，政变后被干预/清洗",
     "org": "工会（CGT 等）/农民协会（ULTAB/等"
    },
    "resources": [
     "罢工/集会"
    ],
    "organization": {
     "type": "工会—农民协会—学生",
     "reach": "圣保罗/里约/等"
    },
    "channels": [
     "工会/农民协会/学生"
    ],
    "exit_options": [
     "接受工资压缩/工会干预"
    ],
    "venues": [
     "venue.20c.brazil.rio-saopaulo"
    ],
    "demands": [
     "工资/就业/工会权利"
    ],
    "red_lines": [
     "工资压缩/工会被干预"
    ],
    "posture": "1964 被压制后分化：部分接受/沉默，部分转入地下/流亡/抵抗。",
    "alliances": [
     "actor.20c.brazil.goulart-ptb"
    ],
    "rivals": [
     "actor.20c.brazil.military-castelo"
    ],
    "evidence": [
     {
      "id": "ev.actor.brazil.workers",
      "evidence_status": "debated",
      "source_refs": [
       "Cohen 1989",
       "Alves 1985",
       "Skidmore 1967"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.brazil.rural-landowners",
    "name": "庄园主—大地产—保守党—州长",
    "archetype": "ruling_coalition",
    "position": {
     "region": "OZ-11",
     "relation_instance_refs": [
      "relation.20c.brazil.latifundio"
     ],
     "identity": "咖啡/甘蔗/等úndio）/农村寡头；保守党（PSD/UDN）与州长（米纳斯/等；支持政变但反对强制土改",
     "org": "庄园主协会/PSD/等"
    },
    "resources": [
     "土地/地方权力"
    ],
    "organization": {
     "type": "地方寡头—保守党—州政府",
     "reach": "圣保罗/米纳斯/等"
    },
    "channels": [
     "州政府/警察"
    ],
    "exit_options": [
     "支持军政府换取土地诉求"
    ],
    "venues": [
     "圣保罗/里约/等"
    ],
    "demands": [
     "保护产权/反对强制土改"
    ],
    "red_lines": [
     "强制征收/土地章程的激进执行"
    ],
    "posture": "支持 1964 政变与清洗；对土地章程的激进执行与工资/税收政策有条件合作或反对。",
    "alliances": [
     "actor.20c.brazil.military-castelo"
    ],
    "rivals": [
     "actor.20c.brazil.workers-peasants"
    ],
    "evidence": [
     {
      "id": "ev.actor.brazil.landowners",
      "evidence_status": "attested",
      "source_refs": [
       "Skidmore 1967",
       "Stepan 1971"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.brazil.business-technocrats",
    "name": "城市工业/银行/外资—技术官僚—中产/教会/女性协会",
    "archetype": "intermediary_executor",
    "position": {
     "region": "OZ-11",
     "relation_instance_refs": [
      "relation.20c.brazil.capital-labor",
      "relation.20c.brazil.us-capital"
     ],
     "identity": "工业/银行/商业与外资企业；技术官僚（Roberto Campos/Octávio Bulhões/PAEG）；中产/专业人士/等；“家庭与上帝游行”（1964.3）动员者",
     "org": "计划部/财政部/等"
    },
    "resources": [
     "资本/信贷/等"
    ],
    "organization": {
     "type": "企业—技术官僚—中产社团",
     "reach": "圣保罗/里约/巴西利亚"
    },
    "channels": [
     "计划部/财政部/央行"
    ],
    "exit_options": [
     "支持军政府改革"
    ],
    "venues": [
     "venue.20c.brazil.brasilia",
     "venue.20c.brazil.rio-saopaulo"
    ],
    "demands": [
     "稳定/反通胀/反共"
    ],
    "red_lines": [
     "工资/土地/国有化的激进改革"
    ],
    "posture": "支持 1964 政变与 PAEG；对清洗/审查与后期强硬化的容忍有条件。",
    "alliances": [
     "actor.20c.brazil.military-castelo"
    ],
    "rivals": [
     "actor.20c.brazil.goulart-ptb"
    ],
    "evidence": [
     {
      "id": "ev.actor.brazil.technocrats",
      "evidence_status": "attested",
      "source_refs": [
       "PAEG 1964",
       "Skidmore 1967",
       "Gaspari 2002"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.brazil.us-business-state",
    "name": "美国—白宫/国务院/等 IMF",
    "archetype": "intermediary_executor",
    "position": {
     "region": "OZ-11",
     "relation_instance_refs": [
      "relation.20c.brazil.us-capital"
     ],
     "identity": "美国政府（肯尼迪—约翰逊；1964 迅速承认军政府；“Brother Sam”行动）；美国企业与银行；IMF/美洲开发银行/援助；内部对古拉特/政变/改革立场不一",
     "org": "美国国务院/白宫/等"
    },
    "resources": [
     "援助/贷款/投资"
    ],
    "organization": {
     "type": "国家—企业—国际金融机构",
     "reach": "美国/巴西/拉美"
    },
    "channels": [
     "使馆/外交"
    ],
    "exit_options": [
     "支持军政府"
    ],
    "venues": [
     "华盛顿/里约/巴西利亚（外部）"
    ],
    "demands": [
     "保护美资/反共/稳定"
    ],
    "red_lines": [
     "古拉特式民族主义/土地改革/工会动员"
    ],
    "posture": "1964 乐见古拉特被罢黜并迅速承认军政府；对清洗/人权/土地章程有条件批评或容忍。",
    "alliances": [
     "actor.20c.brazil.military-castelo"
    ],
    "rivals": [
     "actor.20c.brazil.goulart-ptb"
    ],
    "evidence": [
     {
      "id": "ev.actor.brazil.us",
      "evidence_status": "attested",
      "source_refs": [
       "FRUS 1964–1968 Vol. XXXI",
       "Skidmore 1967"
      ]
     }
    ]
   }
  ],
  "relations": [
   {
    "id": "relation.20c.brazil.latifundio",
    "region_id": "OZ-11",
    "sector": "大地产（咖啡/甘蔗/牧业）—佃农/雇工/无地农民—土地/租佃/工资",
    "type": "大地产—佃农/雇工/无地农民（租佃、分成与半强制混合）",
    "fields": {
     "possession_control": "土地/咖啡园/等；庄园主/公司/教会；佃农/占耕者/无地农民。",
     "labor_coercion_consent": "佃农/分成农/等；地租/劳役/等；强制/同意/市场混合。",
     "surplus_extraction": "咖啡/甘蔗/等；庄园主/银行/等；劳动者承担。",
     "exchange_credit_redistribution": "土地/信贷/等；分配依据土地章程/地方权力；有争议。",
     "membership_exit": "小农/佃农/等；迁徙/城市/等。",
     "legitimation_opposition": "以“产权/秩序/等”正当化；反对来自农民协会/工会/教会基础社群。"
    },
    "terms": [
     "大地产/咖啡园/等"
    ],
    "predominance": {
     "status": "主导：大庄园/保守党/州长 vs 佃农/雇工/无地农民",
     "basis": "Estatuto da Terra 1964；Skidmore 1967; Stepan 1971"
    },
    "coexistence": {
     "with": "relation.20c.brazil.capital-labor",
     "mode": "并存/互嵌：农产品出口—工资—通胀"
    },
    "reversal_paths": [
     "1964 土地章程（有限）/安置/土地税"
    ],
    "recent_changes": [
     "1964 政变—土地章程 11.30—土地集中延续；农村动员被压制。"
    ],
    "settlement": {
     "region": "OZ-11",
     "register": "land-redistributed",
     "rates": {
      "extraction": 0.55,
      "incentive": 0.2,
      "coercion": 0.25
     },
     "requires": [
      "fact.brazil.land-conflict"
     ],
     "note": "期结算示意：地租/工资/等。"
    },
    "sources": [
     {
      "label": "Estatuto da Terra (Lei 4.504/1964)；Skidmore 1967; Stepan 1971"
     }
    ]
   },
   {
    "id": "relation.20c.brazil.capital-labor",
    "region_id": "OZ-11",
    "sector": "工业/城市资本—工会/工人—工资/工时/等",
    "type": "资本—劳工（市场、国家干预与强制混合）",
    "fields": {
     "possession_control": "工厂/设备/资本；企业/外资/国家；工人技能/劳动。",
     "labor_coercion_consent": "工资/工时/等；1964 后工会被干预/罢工限制/工资压缩；强制/同意/市场混合。",
     "surplus_extraction": "利润/工资/等；企业/资本/等；工人承担通胀与压缩。",
     "exchange_credit_redistribution": "工资/福利/等；分配有争议。",
     "membership_exit": "工人可转厂/失业/等。",
     "legitimation_opposition": "以“发​​展/稳定/等”正当化；反对来自工会/罢工/学生。"
    },
    "terms": [
     "产业工人/工会/等"
    ],
    "predominance": {
     "status": "主导：企业/国家 vs 工会/工人（1964 后压缩）",
     "basis": "PAEG 1964；Cohen 1989; Alves 1985"
    },
    "coexistence": {
     "with": "relation.20c.brazil.latifundio",
     "mode": "互嵌：农产品/通胀—工资/就业"
    },
    "reversal_paths": [
     "工会干预/工资压缩（1964 后）"
    ],
    "recent_changes": [
     "1964 政变—工会干预/IPM/工资压缩。"
    ],
    "settlement": {
     "region": "OZ-11",
     "register": "real-wage",
     "rates": {
      "extraction": 0.5,
      "incentive": 0.25,
      "coercion": 0.25
     },
     "requires": [
      "fact.brazil.coup"
     ],
     "note": "期结算示意：工资/干预/通胀组合。"
    },
    "sources": [
     {
      "label": "PAEG (1964)；Cohen 1989; Alves 1985"
     }
    ]
   },
   {
    "id": "relation.20c.brazil.us-capital",
    "region_id": "OZ-11",
    "sector": "美国/外资—资本/技术/等",
    "type": "不对称依赖—外资与援助（谈判、市场与压力混合）",
    "fields": {
     "possession_control": "投资/银行/等；美企/多国公司/银行；巴西国家/本地资本。",
     "labor_coercion_consent": "外资工厂/服务业的巴西劳工；资本通过工资/雇佣/技术影响；同意/强制/市场混合。",
     "surplus_extraction": "利润/红利/等；外资/银行/债权国；巴西国家/工人/纳税人承担。",
     "exchange_credit_redistribution": "贷款/援助/等；分配有争议。",
     "membership_exit": "巴西可选择鼓励/限制外资/控制汇出；美国可选择援助/制裁。",
     "legitimation_opposition": "以“发展/技术/等” vs “民族主权/依赖/利润汇出”正当化；双方内部有分歧。"
    },
    "terms": [
     "外资/美企/多国公司"
    ],
    "predominance": {
     "status": "不对称：美国/外资 vs 巴西国家/本地资本",
     "basis": "FRUS 1964–1968 Vol. XXXI；Skidmore 1967"
    },
    "coexistence": {
     "with": "relation.20c.brazil.capital-labor",
     "mode": "互嵌：外资—工业—工资/就业"
    },
    "reversal_paths": [
     "1964 后鼓励外资/出口/债务"
    ],
    "recent_changes": [
     "1964 美国迅速承认军政府、继续援助；军政府鼓励外资。"
    ],
    "settlement": {
     "region": "OZ-11",
     "register": "foreign-investment",
     "rates": {
      "extraction": 0.5,
      "incentive": 0.3,
      "coercion": 0.2
     },
     "requires": [
      "fact.brazil.foreign-capital"
     ],
     "note": "期结算示意：投资/利润/债务组合。"
    },
    "sources": [
     {
      "label": "US FRUS 1964–1968 Vol. XXXI；Skidmore 1967"
     }
    ]
   }
  ],
  "institutions": [
   {
    "id": "institution.20c.brazil.military-command",
    "type": "最高司令部/总统/1964.6 国家情报局（SNI）/IPM—军令/AI-1 清洗权/调查—军队/政敌/等",
    "carrier": "三军/最高司令部/等 调查；被清洗的政客/军官/等",
    "rules": [
     "AI-1（1964.4.9）：赋予军政权罢免/停职/等；保留 1946 宪法但以“例外权”运作。"
    ],
    "resources": [
     "军队/军令"
    ],
    "venue_refs": [
     "venue.20c.brazil.brasilia"
    ],
    "creation_conditions": [
     "fact.brazil.coup"
    ],
    "evidence": [
     {
      "id": "ev.inst.brazil.military",
      "evidence_status": "attested",
      "source_refs": [
       "Ato Institucional No. 1 (1964)",
       "Stepan 1971",
       "Gaspari 2002"
      ]
     }
    ],
    "lifecycle": {
     "capture": [
      {
       "trigger": "军政权以 AI-1/SNI/IPM 清洗扩张权力",
       "consequence": "政治权利被剥夺/拘押/等"
      }
     ],
     "co_optation": [
      {
       "trigger": "以发展/反共/等",
       "consequence": "支持与不满并存"
      }
     ],
     "reinterpretation": [
      {
       "trigger": "后世以“发展主义/技术官僚”或“威权镇压/人权侵犯”重释",
       "consequence": "评价争议；不写单一"
      }
     ],
     "corruption": [
      {
       "trigger": "军政权/情报/等",
       "consequence": "信任/人权/效率争议"
      }
     ]
    }
   },
   {
    "id": "institution.20c.brazil.economic-policy",
    "type": "计划部/财政部/1964.12 国家货币委员会与中央银行（Law 4.595）/PAEG—稳定/信贷/等—工资/价格/就业",
    "carrier": "计划部（Roberto Campos）/财政部（Octávio Bulhões）/国家货币委员会/中央银行（1965 起）/企业/银行；工人/消费者/农民",
    "rules": [
     "PAEG（1964—66）：反通胀/财政调整/等；1964.12 金融改革（CMN/央行）/1965 银行改革。"
    ],
    "resources": [
     "财政/货币/等"
    ],
    "venue_refs": [
     "venue.20c.brazil.brasilia"
    ],
    "creation_conditions": [
     "fact.brazil.coup",
     "fact.brazil.inflation-crisis"
    ],
    "evidence": [
     {
      "id": "ev.inst.brazil.econ",
      "evidence_status": "attested",
      "source_refs": [
       "PAEG 1964",
       "Skidmore 1967",
       "Gaspari 2002"
      ]
     }
    ],
    "lifecycle": {
     "capture": [
      {
       "trigger": "技术官僚/银行/等",
       "consequence": "工资压缩/信贷集中/通胀再分配争议"
      }
     ],
     "co_optation": [
      {
       "trigger": "以稳定/增长/等",
       "consequence": "支持与不满并存"
      }
     ],
     "reinterpretation": [
      {
       "trigger": "后世以“经济稳定/发展”或“工资压缩/依赖外资/债务”重释",
       "consequence": "评价争议；不写单一"
      }
     ],
     "corruption": [
      {
       "trigger": "军政权/银行/等",
       "consequence": "信任/效率/分配争议"
      }
     ]
    }
   }
  ],
  "venues": [
   {
    "id": "venue.20c.brazil.brasilia",
    "name": "巴西利亚—总统府/国会/等 启用）",
    "who_enters": [
     "总统/军令/等",
     "军人/警察/等"
    ],
    "procedure": [
     "总统令/AI/国会（1964 后受限）/军令",
     "PAEG/预算/等"
    ],
    "veto_points": [
     "三军/强硬派",
     "保守党/州长/庄园主"
    ],
    "scope": "政变后的制度安排/清洗/等；1968 后为条件。",
    "records_leakage": {
     "records": "官方公报/AI/等",
     "leakage": "军政府/技术官僚/美国视角为主；工人/农民/等；SNI/IPM/拘押记录不公开。"
    },
    "active_when": [
     "fact.brazil.coup"
    ],
    "evidence": [
     {
      "id": "ev.venue.brazil.brasilia",
      "evidence_status": "attested",
      "source_refs": [
       "Ato Institucional No. 1 (1964)",
       "PAEG 1964",
       "FRUS 1964–1968 Vol. XXXI"
      ]
     }
    ]
   },
   {
    "id": "venue.20c.brazil.rio-saopaulo",
    "name": "里约/圣保罗—街头/工厂/等",
    "who_enters": [
     "工人/工会/等",
     "军人/警察/等"
    ],
    "procedure": [
     "工会集会/罢工/等",
     "“家庭与上帝游行”（1964.3.19 圣保罗等）/报刊/讲坛"
    ],
    "veto_points": [
     "军警/情报/审查",
     "企业/庄园主/州长"
    ],
    "scope": "政变前后的街头动员/罢工/等；1968 后为条件。",
    "records_leakage": {
     "records": "报刊/工会/等",
     "leakage": "工人/农民/等；军警/情报/拘押记录不公开。"
    },
    "active_when": [
     "fact.brazil.coup"
    ],
    "evidence": [
     {
      "id": "ev.venue.brazil.rio",
      "evidence_status": "attested",
      "source_refs": [
       "Skidmore 1967",
       "Gaspari 2002"
      ]
     }
    ]
   }
  ],
  "traditions": [
   {
    "id": "tradition.20c.brazil.varguismo",
    "local_name": "瓦加斯主义—工党—国家主导发展（Varguismo / Trabalhismo，1930—1964）",
    "category": "philosophy",
    "provenance": {
     "period": "1930—1964（本席取 1964）",
     "era_band": "EXT20",
     "year_start": 1930,
     "year_end": 1964,
     "region": "OZ-11"
    },
    "texts": {
     "oral": [
      "瓦加斯/工党/工会集会与广播口传"
     ],
     "written": [
      "劳工法（CLT，1943）/瓦加斯与工党演说/PTB 纲领"
     ]
    },
    "symbols": [
     "劳工法/国家/等"
    ],
    "concepts": [
     "term.modern.nationalism",
     "term.modern.socialism",
     "term.modern.civil-society"
    ],
    "carriers": [
     "工党（PTB）/工会/等"
    ],
    "institutions": [
     "工党/劳工部/等"
    ],
    "status": "持续（1964 前主导；政变后受压制，部分被军政府吸纳）",
    "reinterpretation_evidence": [
     "瓦加斯主义被不同派别援引：发展/劳工权利/等；1964 后的评价争议（Skidmore 1967; Cohen 1989）"
    ],
    "translation_chain": [],
    "sources": [
     {
      "label": "CLT (1943)/瓦加斯与工党文本；Skidmore 1967; Cohen 1989"
     }
    ],
    "linked_currents": [
     "current.20c.brazil.national-developmentalism"
    ],
    "misreadings": [
     "误读为“瓦加斯/工党=单一社会主义/民粹”；本席写多派援引与矛盾。"
    ],
    "reachability": {
     "rarity": "common",
     "basis": "劳工法/工党文本/研究"
    }
   },
   {
    "id": "tradition.20c.brazil.catholic-conservatism",
    "local_name": "天主教家庭—财产—秩序传统（Família, Propriedade e Deus，1930s—1964）",
    "category": "religion",
    "provenance": {
     "period": "1930s—1964（本席取 1964）",
     "era_band": "EXT20",
     "year_start": 1930,
     "year_end": 1964,
     "region": "OZ-11"
    },
    "texts": {
     "oral": [
      "讲道/牧函/家庭与上帝游行口号"
     ],
     "written": [
      "主教牧函/天主教报刊/女性协会与游行材料"
     ]
    },
    "symbols": [
     "十字架/家庭/等"
    ],
    "concepts": [
     "term.early.kinship-ethics",
     "term.c.religion",
     "term.modern.civil-society"
    ],
    "carriers": [
     "天主教会/主教/等"
    ],
    "institutions": [
     "教会/教区/等"
    ],
    "status": "持续（1964 动员支持政变；部分教会后来批评军政府/人权）",
    "reinterpretation_evidence": [
     "教会对家庭/财产/等 1964—1970s 变化（Skidmore 1967; Alves 1985）"
    ],
    "translation_chain": [],
    "sources": [
     {
      "label": "天主教报刊/牧函/游行材料；Skidmore 1967; Alves 1985"
     }
    ],
    "linked_currents": [
     "current.20c.brazil.catholic-family-march"
    ],
    "misreadings": [
     "误读为“教会=单一反动/单一进步”；本席写教会内部与中产的分化。"
    ],
    "reachability": {
     "rarity": "common",
     "basis": "教会文本/游行材料/研究"
    }
   },
   {
    "id": "tradition.20c.brazil.legalism-positivism",
    "local_name": "秩序与进步—军人护宪/实证主义传统（Ordem e Progresso，1889—1964）",
    "category": "philosophy",
    "provenance": {
     "period": "1889—1964（本席取 1964）",
     "era_band": "EXT20",
     "year_start": 1889,
     "year_end": 1964,
     "region": "OZ-11"
    },
    "texts": {
     "oral": [
      "军人/军校/ positivista 口号与仪式"
     ],
     "written": [
      "1889 共和以来的实证主义/军人干预文献；AI-1（1964）文本"
     ]
    },
    "symbols": [
     "秩序与进步/国旗/等"
    ],
    "concepts": [
     "term.modern.nationalism",
     "term.modern.liberalism",
     "term.modern.democracy"
    ],
    "carriers": [
     "军人/军校/等"
    ],
    "institutions": [
     "军队/军校/等"
    ],
    "status": "持续（1964 军人以“维护宪法/恢复秩序”自我正当化）",
    "reinterpretation_evidence": [
     "军人“护宪/秩序”与“清洗/威权”的双重解释（Stepan 1971; Gaspari 2002）"
    ],
    "translation_chain": [],
    "sources": [
     {
      "label": "AI-1 (1964)/军人文献；Stepan 1971; Gaspari 2002"
     }
    ],
    "linked_currents": [
     "current.20c.brazil.order-development"
    ],
    "misreadings": [
     "误读为“军人=纯粹发展主义/纯粹镇压”；本席写护宪话语与清洗/威权的并存。"
    ],
    "reachability": {
     "rarity": "common",
     "basis": "军人文本/研究"
    }
   }
  ],
  "currents": [
   {
    "id": "current.20c.brazil.order-development",
    "context": {
     "region": "OZ-11",
     "era": "EXT20",
     "year": 1964,
     "band_id": "EXT20",
     "seat": "seat.20c.andes-south-america.brazil-1964",
     "society": "军人/技术官僚/企业—秩序/稳定/发展—清洗/工资压缩",
     "conditions": [
      "fact.brazil.coup"
     ],
     "carriers": [
      "actor.20c.brazil.military-castelo",
      "actor.20c.brazil.business-technocrats"
     ]
    },
    "local_name": "秩序、安全与发展（Ordem, Segurança e Desenvolvimento，1964）",
    "gloss": "今语注：1964.4 政变后军人/技术官僚以反共/等；同时以 AI-1/IPM/工会干预清洗政敌；二者并行。",
    "claims": {
     "authority": "最高司令部/卡斯特洛·布兰科/SNI/AI-1；非“全民一致/已永久军政府”。",
     "obligation": "工人/农民/等；非“全民同利”。",
     "wealth_labor": "稳定/增长/等；企业/银行/等；非“全民发展”。",
     "family_gender": "家庭/秩序/反共动员；女性协会/母亲角色；非“性别平等/妇女解放”。",
     "sacred_ritual": "以秩序/进步/等；非“单一信仰/神权”。",
     "membership": "公民/军人/等；古拉特/PTB/等。"
    },
    "derived_from": {
     "tradition_refs": [
      "tradition.20c.brazil.legalism-positivism",
      "tradition.20c.brazil.catholic-conservatism"
     ],
     "concept_refs": [
      "term.modern.nationalism",
      "term.modern.liberalism",
      "term.modern.democracy"
     ],
     "text_refs": [
      "AI-1 (1964)/PAEG (1964)/军人演说"
     ],
     "formation_schema_ref": "",
     "triggering_facts": [
      "fact.brazil.coup",
      "fact.brazil.inflation-crisis"
     ]
    },
    "linked_traditions": [
     "tradition.20c.brazil.legalism-positivism",
     "tradition.20c.brazil.catholic-conservatism"
    ],
    "interface_hooks": [],
    "carriers": [
     "actor.20c.brazil.military-castelo"
    ],
    "organizations": [],
    "institutions": [],
    "channels": [],
    "patrons": [],
    "actions": [],
    "texts_slogans": [
     "“秩序与进步”（Ordem e Progresso）"
    ],
    "stance_to": {
     "relation": "支持 PAEG/外资/土地章程有限执行；压制工会/农民动员",
     "goal": "支持 goal.20c.brazil.order-growth",
     "policy": "支持 clause.20c.brazil.ai1-1964 与入口模板 paeg/estatuto-terra"
    },
    "allies": [
     {
      "name": "actor.20c.brazil.business-technocrats"
     }
    ],
    "opponents": [
     {
      "name": "actor.20c.brazil.goulart-ptb"
     }
    ],
    "repression": [
     {
      "note": "AI-1/IPM/SNI 清洗、拘押、审查、工会干预；对罢工/学生/农民动员的压制；细节简略可切具体。"
     }
    ],
    "co_optation": [
     {
      "note": "以发展/外资/等。"
     }
    ],
    "factions": [
     {
      "name": "温和派（Castelo Branco；制度内有限选举）"
     }
    ],
    "recent_evidence": [
     {
      "note": "1964 AI-1/PAEG/等；1968 AI-5 为条件（后续）。"
     }
    ],
    "appears_if": [
     "fact.brazil.coup"
    ],
    "cannot_if": [],
    "status": "active",
    "sources": [
     {
      "label": "AI-1 (1964)/PAEG (1964)/FRUS 1964–1968 Vol. XXXI；Stepan 1971; Gaspari 2002"
     }
    ],
    "reachability": {
     "rarity": "common",
     "basis": "运动/档案/研究"
    }
   },
   {
    "id": "current.20c.brazil.catholic-family-march",
    "context": {
     "region": "OZ-11",
     "era": "EXT20",
     "year": 1964,
     "band_id": "EXT20",
     "seat": "seat.20c.andes-south-america.brazil-1964",
     "society": "教会/女性协会/等—家庭/财产/反共—游行/报刊",
     "conditions": [
      "fact.brazil.church-middle"
     ],
     "carriers": [
      "actor.20c.brazil.business-technocrats",
      "actor.20c.brazil.rural-landowners"
     ]
    },
    "local_name": "家庭与上帝游行—天主教反共动员（Marcha da Família com Deus pela Liberdade，1964）",
    "gloss": "今语注：1964.3 圣保罗/里约等地“家庭与上帝游行”；教会/女性协会/等；支持政变；部分教会后来转向人权批评。",
    "claims": {
     "authority": "教会/女性协会/等；非“教会=政治领导/全民”。",
     "obligation": "中产/女性/等；非“全民支持”。",
     "wealth_labor": "家庭/财产/等；城市中产/教会；非“反对一切发展”。",
     "family_gender": "家庭/母职/等；女性在协会/游行中的角色；非“妇女=单一保守”。",
     "sacred_ritual": "以信仰/家庭/等；非“神权政治/单一信仰”。",
     "membership": "天主教徒/中产/等；工人/农民/等。"
    },
    "derived_from": {
     "tradition_refs": [
      "tradition.20c.brazil.catholic-conservatism"
     ],
     "concept_refs": [
      "term.early.kinship-ethics",
      "term.c.religion",
      "term.modern.civil-society"
     ],
     "text_refs": [
      "主教牧函/女性协会/游行材料"
     ],
     "formation_schema_ref": "",
     "triggering_facts": [
      "fact.brazil.church-middle"
     ]
    },
    "linked_traditions": [
     "tradition.20c.brazil.catholic-conservatism"
    ],
    "interface_hooks": [],
    "carriers": [
     "actor.20c.brazil.business-technocrats"
    ],
    "organizations": [],
    "institutions": [],
    "channels": [],
    "patrons": [],
    "actions": [],
    "texts_slogans": [
     "“家庭与上帝”（Família e Deus）"
    ],
    "stance_to": {
     "relation": "支持财产/秩序；反对土地/工资激进改革",
     "goal": "支持 goal.20c.brazil.order-growth",
     "policy": "支持 AI-1/PAEG"
    },
    "allies": [
     {
      "name": "actor.20c.brazil.business-technocrats"
     }
    ],
    "opponents": [
     {
      "name": "actor.20c.brazil.goulart-ptb"
     }
    ],
    "repression": [
     {
      "note": "对左翼/工人/农民的排斥；部分教会/学生被军政府审查或拘押；细节简略。"
     }
    ],
    "co_optation": [
     {
      "note": "以家庭/财产/等。"
     }
    ],
    "factions": [
     {
      "name": "保守/反共派"
     }
    ],
    "recent_evidence": [
     {
      "note": "1964.3 游行/牧函/女性协会；支持政变。"
     }
    ],
    "appears_if": [
     "fact.brazil.church-middle"
    ],
    "cannot_if": [],
    "status": "active",
    "sources": [
     {
      "label": "天主教报刊/牧函/游行材料；Skidmore 1967; Alves 1985"
     }
    ],
    "reachability": {
     "rarity": "common",
     "basis": "运动/档案/研究"
    }
   },
   {
    "id": "current.20c.brazil.national-developmentalism",
    "context": {
     "region": "OZ-11",
     "era": "EXT20",
     "year": 1964,
     "band_id": "EXT20",
     "seat": "seat.20c.andes-south-america.brazil-1964",
     "society": "古拉特/PTB/等—基础改革/民族主义—被罢黜",
     "conditions": [
      "fact.brazil.reform-crisis"
     ],
     "carriers": [
      "actor.20c.brazil.goulart-ptb",
      "actor.20c.brazil.workers-peasants"
     ]
    },
    "local_name": "民族发展主义—基础改革（Desenvolvimentismo / Reformas de Base，1964）",
    "gloss": "今语注：古拉特/PTB/等；1964.4 被政变罢黜/清洗；仍为反对派记忆与动员资源。",
    "claims": {
     "authority": "古拉特/PTB/等；非“全民一致/已夺权”。",
     "obligation": "工人/农民/等；非“全民同利”。",
     "wealth_labor": "土地/工资/等；工人/农民/中产；非“社会主义胜利”。",
     "family_gender": "家庭/青年/等；性别平等有限。",
     "sacred_ritual": "以民族主义/社会正义/等；与教会/中产反共动员冲突。",
     "membership": "工人/农民/等；庄园主/军人/等。"
    },
    "derived_from": {
     "tradition_refs": [
      "tradition.20c.brazil.varguismo"
     ],
     "concept_refs": [
      "term.modern.nationalism",
      "term.modern.socialism",
      "term.modern.democracy"
     ],
     "text_refs": [
      "古拉特演说/PTB 纲领/工会与农民协会材料"
     ],
     "formation_schema_ref": "",
     "triggering_facts": [
      "fact.brazil.reform-crisis"
     ]
    },
    "linked_traditions": [
     "tradition.20c.brazil.varguismo"
    ],
    "interface_hooks": [],
    "carriers": [
     "actor.20c.brazil.goulart-ptb"
    ],
    "organizations": [],
    "institutions": [],
    "channels": [],
    "patrons": [],
    "actions": [],
    "texts_slogans": [
     "“基础改革”（Reformas de Base）"
    ],
    "stance_to": {
     "relation": "支持土地改革/工会/工资；反对军政府/外资",
     "goal": "替代性目标（被压制）",
     "policy": "反对 AI-1/PAEG"
    },
    "allies": [
     {
      "name": "actor.20c.brazil.workers-peasants"
     }
    ],
    "opponents": [
     {
      "name": "actor.20c.brazil.military-castelo"
     }
    ],
    "repression": [
     {
      "note": "被政变罢黜、清洗、流亡/地下；对激进派的压制；细节简略。"
     }
    ],
    "co_optation": [
     {
      "note": "部分工会/中产被军政府吸纳或退出。"
     }
    ],
    "factions": [
     {
      "name": "PTB/工会/左翼"
     }
    ],
    "recent_evidence": [
     {
      "note": "1964.3 古拉特中央集会/水兵事件/基础改革；4.1 被罢黜。"
     }
    ],
    "appears_if": [
     "fact.brazil.reform-crisis"
    ],
    "cannot_if": [],
    "status": "active",
    "sources": [
     {
      "label": "古拉特演说/PTB/工会材料；Skidmore 1967; Cohen 1989"
     }
    ],
    "reachability": {
     "rarity": "common",
     "basis": "运动/档案/研究"
    }
   }
  ],
  "programs": [
   {
    "program_id": "program.20c.brazil.paeg",
    "emic_name": "政府经济行动纲要（Plano de Ação Econômica do Governo，PAEG，1964—1967）",
    "gloss": "今语注：1964 军政府/计划部长 Roberto Campos、财政部长 Octávio Bulhões 的稳定计划：反通胀/财政调整/等；评价争议。",
    "source_current_refs": [
     "current.20c.brazil.order-development"
    ],
    "tradition_refs": [
     "tradition.20c.brazil.legalism-positivism"
    ],
    "concept_refs": [
     "term.modern.nationalism",
     "term.modern.liberalism"
    ],
    "diagnosis": "通胀约九成/财政赤字/等与民粹的结果；稳定与外资/出口导向被当作恢复增长的前提。",
    "claims": [
     "稳定/反通胀/财政调整"
    ],
    "goals": [
     "降低通胀（估算/）"
    ],
    "means": [
     "PAEG/财政与货币紧缩"
    ],
    "timetable": "1964—1966（PAEG）；1968—73 增长为后续条件",
    "supporters": [
     "actor.20c.brazil.military-castelo"
    ],
    "bearers": [
     "工人/农民/纳税人"
    ],
    "organizations": [],
    "patrons": [],
    "beneficiaries": [],
    "burden_bearers": [
     "工人（工资压缩）/农民（价格/等"
    ],
    "opponents": [],
    "rivals": [],
    "relations_to_RGP": {
     "R": [
      "relation.20c.brazil.capital-labor",
      "relation.20c.brazil.us-capital"
     ],
     "G": [
      "goal.20c.brazil.order-growth"
     ],
     "P": [
      "policy.20c.brazil.paeg"
     ]
    },
    "conditions": {
     "appears_if": [
      "fact.brazil.coup",
      "fact.brazil.inflation-crisis"
     ],
     "note": "政变与通胀危机为入口条件。"
    },
    "evidence_refs": [
     {
      "id": "ev.program.brazil.paeg",
      "statement": "1964 PAEG/计划部/财政部；反通胀/工资压缩/等；评价争议；1968—73 增长为后续条件。",
      "evidence_status": "attested",
      "source_refs": [
       "PAEG 1964",
       "Skidmore 1967",
       "Gaspari 2002"
      ]
     }
    ],
    "parent_refs": [],
    "split_refs": [],
    "merge_refs": [],
    "status": "organized",
    "provenance": {
     "period": "1964—1967（本席取 1964）",
     "era_band": "EXT20",
     "year_start": 1964,
     "year_end": 1967,
     "region": "OZ-11"
    },
    "interface_hooks": []
   },
   {
    "program_id": "program.20c.brazil.base-reforms",
    "emic_name": "基础改革（Reformas de Base，1961—1964）",
    "gloss": "今语注：古拉特/PTB/等；1964.4 被政变罢黜/清洗。",
    "source_current_refs": [
     "current.20c.brazil.national-developmentalism"
    ],
    "tradition_refs": [
     "tradition.20c.brazil.varguismo"
    ],
    "concept_refs": [
     "term.modern.nationalism",
     "term.modern.socialism",
     "term.modern.democracy"
    ],
    "diagnosis": "土地高度集中/农村贫困/等赤字；改革被视为民族主权与民主化的路径。",
    "claims": [
     "土地改革/农村工资/农民组织"
    ],
    "goals": [
     "土地改革与农民组织"
    ],
    "means": [
     "总统令/国会（受阻）/群众动员"
    ],
    "timetable": "1961—1964（被政变终止）；1964 后为地下/记忆",
    "supporters": [
     "actor.20c.brazil.goulart-ptb"
    ],
    "bearers": [
     "工人/农民/等"
    ],
    "organizations": [],
    "patrons": [],
    "beneficiaries": [],
    "burden_bearers": [
     "庄园主/外资/等"
    ],
    "opponents": [],
    "rivals": [],
    "relations_to_RGP": {
     "R": [
      "relation.20c.brazil.latifundio",
      "relation.20c.brazil.capital-labor"
     ],
     "G": [
      "goal.20c.brazil.order-growth"
     ],
     "P": [
      "policy.20c.brazil.estatuto-terra"
     ]
    },
    "conditions": {
     "appears_if": [
      "fact.brazil.reform-crisis"
     ],
     "note": "1964.3 改革危机为入口条件。"
    },
    "evidence_refs": [
     {
      "id": "ev.program.brazil.reforms",
      "statement": "1964 古拉特/PTB/等；4.1 被罢黜；被清洗/流亡；评价争议。",
      "evidence_status": "attested",
      "source_refs": [
       "Skidmore 1967",
       "Cohen 1989",
       "Alves 1985"
      ]
     }
    ],
    "parent_refs": [],
    "split_refs": [],
    "merge_refs": [],
    "status": "suppressed",
    "provenance": {
     "period": "1961—1964（本席取 1964）",
     "era_band": "EXT20",
     "year_start": 1961,
     "year_end": 1964,
     "region": "OZ-11"
    },
    "interface_hooks": []
   },
   {
    "program_id": "program.20c.brazil.anti-corruption-purge",
    "emic_name": "清洗与调查（Operação Limpeza / IPM，1964）",
    "gloss": "今语注：1964 政变后军政府以“反贪腐/反颠覆”进行 IPM 调查、罢免与清洗（cassações）；同时推进 PAEG。",
    "source_current_refs": [
     "current.20c.brazil.order-development"
    ],
    "tradition_refs": [
     "tradition.20c.brazil.legalism-positivism",
     "tradition.20c.brazil.catholic-conservatism"
    ],
    "concept_refs": [
     "term.modern.nationalism",
     "term.modern.liberalism"
    ],
    "diagnosis": "古拉特政府/PTB/等“贪腐/煽动/颠覆”；军政府以调查/清洗恢复秩序与自身合法性。",
    "claims": [
     "反贪腐/反颠覆/清洗"
    ],
    "goals": [
     "清除政敌/工会/等"
    ],
    "means": [
     "AI-1/IPM/等"
    ],
    "timetable": "1964—1966（清洗高峰）；1968 后扩大为条件（后续）",
    "supporters": [
     "actor.20c.brazil.military-castelo"
    ],
    "bearers": [
     "古拉特/PTB/等"
    ],
    "organizations": [],
    "patrons": [],
    "beneficiaries": [],
    "burden_bearers": [
     "政客/工会干部/等"
    ],
    "opponents": [],
    "rivals": [],
    "relations_to_RGP": {
     "R": [
      "relation.20c.brazil.capital-labor"
     ],
     "G": [
      "goal.20c.brazil.order-growth"
     ],
     "P": [
      "clause.20c.brazil.ai1-1964"
     ]
    },
    "conditions": {
     "appears_if": [
      "fact.brazil.coup",
      "fact.brazil.reform-crisis"
     ],
     "note": "政变/1964.3 危机为入口条件。"
    },
    "evidence_refs": [
     {
      "id": "ev.program.brazil.purge",
      "statement": "1964 军政府以 IPM/SNI/AI-1 清洗政敌、工会、学生、左翼；反贪腐与反颠覆话语；人权/民主争议。",
      "evidence_status": "attested",
      "source_refs": [
       "Ato Institucional No. 1 (1964)",
       "Alves 1985",
       "Gaspari 2002"
      ]
     }
    ],
    "parent_refs": [],
    "split_refs": [],
    "merge_refs": [],
    "status": "organized",
    "provenance": {
     "period": "1964—1966（本席取 1964）",
     "era_band": "EXT20",
     "year_start": 1964,
     "year_end": 1966,
     "region": "OZ-11"
    },
    "interface_hooks": []
   }
  ],
  "goalClusters": [
   {
    "id": "goal.20c.brazil.order-growth",
    "seat_ref": "seat.20c.andes-south-america.brazil-1964",
    "claims": [
     {
      "statement": "以军人—技术官僚—城市工业/外资—庄园主/保守党—中产/教会/女性协会的联盟，稳定经济、推动增长、排除古拉特/PTB/等。",
      "genealogy": {
       "program_refs": [
        "program.20c.brazil.paeg",
        "program.20c.brazil.anti-corruption-purge"
       ],
       "current_refs": [
        "current.20c.brazil.order-development",
        "current.20c.brazil.catholic-family-march"
       ],
       "tradition_refs": [
        "tradition.20c.brazil.legalism-positivism",
        "tradition.20c.brazil.catholic-conservatism"
       ],
       "coalition_interests": [
        "军人/最高司令部/技术官僚",
        "工业/银行/等"
       ],
       "dependencies": [
        "通胀/财政/等",
        "土地集中/农村冲突"
       ],
       "external_pressures": [
        "美国/反共/冷战"
       ],
       "historical_commitments": [
        "瓦加斯主义/劳工法/等"
       ],
       "path_dependencies": [
        "咖啡/甘蔗/牧业大地产"
       ]
      },
      "supporters": [
       "军人/技术官僚/等"
      ],
      "payers": [
       "工人/工会/等"
      ],
      "opponents": [
       "工会/罢工者"
      ],
      "promise": "以恢复秩序/反贪腐/反共、稳定物价与经济增长（PAEG/外资/出口）、有限土地章程动员支持为承诺。",
      "criteria": [
       {
        "criterion": "通胀/稳定/增长",
        "test": "inflation-rate/real-wage/foreign-investment 随 PAEG/年度流量变化（登记量、估算；非目标值）。",
        "evidence": "PAEG 1964；Skidmore 1967"
       },
       {
        "criterion": "土地改革/农村冲突",
        "test": "land-redistributed 随土地章程/年度流量变化（登记量、估算；非目标值）；土地集中延续。",
        "evidence": "Estatuto da Terra 1964；Stepan 1971"
       }
      ],
      "horizon": "1964—1968（入口 1—5 年）；1968 AI-5 为条件事件；1968—73 增长、1985 再民主化为后续条件，不写入 1964 已发生。",
      "tensions": [
       "稳定/增长 vs 工资压缩/通胀/等"
      ],
      "test_state": "untested",
      "reinterpretation_options": [
       {
        "option": "“反共/反贪腐/等”叙事（军政府/中产/企业）",
        "note": "强调稳定/PAEG/等；被批评为忽视清洗/工资压缩/等。"
       }
      ],
      "deviation_cost": "偏离该目标：通胀/财政/增长失败、罢工/学生抗议、工会/农民/左翼动员、军人强硬派压力、美国/外资/债务问题；无固定数值。",
      "evidence": [
       {
        "id": "ev.goal.brazil.order",
        "statement": "1964 巴西目标：秩序/稳定/等；多行动者与争议。",
        "evidence_status": "attested",
        "source_refs": [
         "Ato Institucional No. 1 (1964)",
         "PAEG 1964",
         "FRUS 1964–1968 Vol. XXXI",
         "Skidmore 1967",
         "Stepan 1971"
        ]
       }
      ]
     }
    ]
   }
  ],
  "policyTemplates": [
   {
    "id": "policy.20c.brazil.paeg",
    "domain": "money_credit",
    "name": "政府经济行动纲要—稳定/财政调整/外资（PAEG，1964）",
    "proposed_by": "actor.20c.brazil.military-castelo",
    "forum_requirements": [
     "venue.20c.brazil.brasilia"
    ],
    "vetoes": [
     "工人/工会/学生"
    ],
    "executors": [
     "actor.20c.brazil.military-castelo",
     "actor.20c.brazil.business-technocrats"
    ],
    "clauses": [
     "PAEG（1964—66）：反通胀/财政调整/等；1964.12 金融改革/1965 银行改革。"
    ],
    "payments": {
     "who_pays": [
      "工人/农民/等"
     ],
     "who_benefits": [
      "银行/工业/等"
     ],
     "unaccounted": [
      "工人/农民/等"
     ]
    },
    "delays": [
     {
      "years": 0
     }
    ],
    "distortion_directions": [
     "工资压缩/失业/集中"
    ],
    "conditions": [
     "fact.brazil.coup",
     "fact.brazil.inflation-crisis"
    ],
    "if_no_action": "不实施稳定：通胀/财政/外债延续，增长与投资受抑，军政府合法性与美援/外资受限。",
    "reversibility": "中：财政/货币/外资政策可调；既得利益与债务难逆。",
    "variants": [
     "PAEG（入口）；1968—73 增长/1968 AI-5 后（后续条件）"
    ],
    "cross_context_examples": [
     {
      "context": "1964 巴西 PAEG/稳定",
      "outcome": "反通胀/工资压缩/等；银行/工业/外资受益；工人/农民/消费者承担；评价争议。",
      "outcome_class": "A（条件具备）",
      "sources": [
       "PAEG 1964",
       "Skidmore 1967"
      ]
     }
    ],
    "effect_hooks": [
     {
      "hook": "add_policy_clause",
      "params": {
       "clause_ref": "clause.policy.20c.brazil.paeg"
      }
     }
    ],
    "interface_hooks": [],
    "applies_if": {
     "regions": [
      "OZ-11"
     ],
     "era_bands": [
      "EXT20"
     ],
     "years": [
      1964,
      1968
     ],
     "facts": [
      "fact.brazil.coup",
      "fact.brazil.inflation-crisis"
     ],
     "note": "1964—1968 入口可提；条件：政变/通胀危机。"
    },
    "execution": {
     "executor": "actor.20c.brazil.military-castelo",
     "requires": [
      "fact.brazil.coup",
      "fact.brazil.inflation-crisis"
     ],
     "delayYears": 0,
     "durationYears": 4,
     "flows": [
      {
       "region": "OZ-11",
       "register": "inflation-rate",
       "op": "sub",
       "value": 20,
       "unit": "%（年通胀率，估算）",
       "note": "PAEG 稳定/工资压缩/财政调整。"
      }
     ]
    },
    "program_refs": [
     "program.20c.brazil.paeg"
    ],
    "sources": [
     {
      "label": "PAEG (1964)；Skidmore 1967; Gaspari 2002"
     }
    ]
   },
   {
    "id": "policy.20c.brazil.estatuto-terra",
    "domain": "land",
    "name": "土地章程与农村改革（Estatuto da Terra，1964）",
    "proposed_by": "actor.20c.brazil.military-castelo",
    "forum_requirements": [
     "venue.20c.brazil.brasilia"
    ],
    "vetoes": [
     "庄园主/保守党/州长"
    ],
    "executors": [
     "actor.20c.brazil.military-castelo",
     "actor.20c.brazil.rural-landowners"
    ],
    "clauses": [
     "1964.11.30 土地章程（Lei 4.504）/IBRA/INDA：土地税/征收/等；执行有限、以土地税/殖民化为主。"
    ],
    "payments": {
     "who_pays": [
      "庄园主/大地产（土地税/征收）"
     ],
     "who_benefits": [
      "无地农民/佃农/等"
     ],
     "unaccounted": [
      "无地农民/东北部穷人/等"
     ]
    },
    "delays": [
     {
      "years": 0
     }
    ],
    "distortion_directions": [
     "执行有限/地方权力/庄园主阻力"
    ],
    "conditions": [
     "fact.brazil.coup",
     "fact.brazil.land-conflict"
    ],
    "if_no_action": "不推行土地章程：土地集中/农村冲突延续，农民协会/左翼动员与庄园主压力并存。",
    "reversibility": "中—高：征收/安置难逆，土地税/执行可调。",
    "variants": [
     "1964 土地章程（入口）；1968 后/1970s 殖民化与土地集中（后续条件）"
    ],
    "cross_context_examples": [
     {
      "context": "1964 巴西土地章程",
      "outcome": "土地税/征收/等；无地农民/佃农/农村工人受益；庄园主/大地产承担；评价争议。",
      "outcome_class": "A（条件具备）",
      "sources": [
       "Estatuto da Terra 1964",
       "Stepan 1971"
      ]
     }
    ],
    "effect_hooks": [
     {
      "hook": "add_policy_clause",
      "params": {
       "clause_ref": "clause.policy.20c.brazil.estatuto-terra"
      }
     }
    ],
    "interface_hooks": [],
    "applies_if": {
     "regions": [
      "OZ-11"
     ],
     "era_bands": [
      "EXT20"
     ],
     "years": [
      1964,
      1968
     ],
     "facts": [
      "fact.brazil.coup",
      "fact.brazil.land-conflict"
     ],
     "note": "1964—1968 入口可提；条件：政变/土地冲突。"
    },
    "execution": {
     "executor": "actor.20c.brazil.military-castelo",
     "requires": [
      "fact.brazil.coup",
      "fact.brazil.land-conflict"
     ],
     "delayYears": 0,
     "durationYears": 4,
     "flows": [
      {
       "region": "OZ-11",
       "register": "land-redistributed",
       "op": "add",
       "value": 1,
       "unit": "万公顷（征收/安置，估算）",
       "note": "土地章程征收/安置（有限/估算）。"
      }
     ]
    },
    "program_refs": [
     "program.20c.brazil.base-reforms"
    ],
    "sources": [
     {
      "label": "Estatuto da Terra (Lei 4.504/1964)；Stepan 1971"
     }
    ]
   },
   {
    "id": "policy.20c.brazil.order-framework",
    "domain": "military",
    "name": "秩序与国家安全框架（AI-1，1964）",
    "proposed_by": "actor.20c.brazil.military-castelo",
    "forum_requirements": [
     "venue.20c.brazil.brasilia"
    ],
    "vetoes": [
     "国会/司法残余"
    ],
    "executors": [
     "actor.20c.brazil.military-castelo"
    ],
    "clauses": [
     "AI-1（1964.4.9）：军政权罢免/停职/等；最高司令部/SNI/IPM；保留 1946 宪法但以例外权运作。"
    ],
    "payments": {
     "who_pays": [
      "政客/工会干部/等"
     ],
     "who_benefits": [
      "军政府/强硬派/支持政变的团体"
     ],
     "unaccounted": [
      "被清洗者/家属/流亡者"
     ]
    },
    "delays": [
     {
      "years": 0
     }
    ],
    "distortion_directions": [
     "清洗扩大/强硬派"
    ],
    "conditions": [
     "fact.brazil.coup"
    ],
    "if_no_action": "不推行 AI-1：古拉特/PTB/等，军政府内部分裂/反向清洗。",
    "reversibility": "低—中：清洗/拘押难逆；制度/选举可调。",
    "variants": [
     "1964 AI-1（入口）；1965 AI-2/1966 AI-3/1968 AI-5（后续条件）"
    ],
    "cross_context_examples": [
     {
      "context": "1964 巴西 AI-1/清洗",
      "outcome": "罢免/停职/等；军政府/强硬派受益；政客/工会/等；评价争议。",
      "outcome_class": "A（条件具备）",
      "sources": [
       "Ato Institucional No. 1 (1964)",
       "Alves 1985"
      ]
     }
    ],
    "effect_hooks": [
     {
      "hook": "add_policy_clause",
      "params": {
       "clause_ref": "clause.20c.brazil.ai1-1964"
      }
     }
    ],
    "interface_hooks": [],
    "applies_if": {
     "regions": [
      "OZ-11"
     ],
     "era_bands": [
      "EXT20"
     ],
     "years": [
      1964,
      1968
     ],
     "facts": [
      "fact.brazil.coup"
     ],
     "note": "在行框架（clause.20c.brazil.ai1-1964 指向）；入口不重复提。"
    },
    "execution": {
     "executor": "actor.20c.brazil.military-castelo",
     "requires": [
      "fact.brazil.coup"
     ],
     "delayYears": 0,
     "durationYears": 4,
     "flows": [
      {
       "region": "OZ-11",
       "register": "political-cassations",
       "op": "add",
       "value": 100,
       "unit": "人（被剥夺政治权利/停职者，估算）",
       "note": "AI-1/IPM 清洗。"
      }
     ]
    },
    "program_refs": [
     "program.20c.brazil.anti-corruption-purge"
    ],
    "sources": [
     {
      "label": "Ato Institucional No. 1 (1964)；Alves 1985; Gaspari 2002"
     }
    ]
   }
  ],
  "policies": [
   {
    "id": "clause.20c.brazil.ai1-1964",
    "clauseId": "clause.20c.brazil.ai1-1964",
    "policyRef": "policy.20c.brazil.order-framework",
    "status": "in_force",
    "inForce": true,
    "enactedYear": 1964,
    "proposedBy": "actor.20c.brazil.military-castelo",
    "forum": "venue.20c.brazil.brasilia",
    "executors": [
     "actor.20c.brazil.military-castelo"
    ],
    "program_refs": [
     "program.20c.brazil.anti-corruption-purge"
    ],
    "evidence_refs": [
     "ev.clause.brazil.ai1"
    ],
    "text": "1964.4.9 AI-1 在行：最高司令部/军政府罢免/等；保留 1946 宪法但以例外权运作；政客/工会/等。",
    "execution": {
     "executor": "actor.20c.brazil.military-castelo",
     "requires": [
      "fact.brazil.coup"
     ],
     "delayYears": 0,
     "durationYears": 4,
     "flows": [
      {
       "region": "OZ-11",
       "register": "political-cassations",
       "op": "add",
       "value": 100,
       "unit": "人（被剥夺政治权利/停职者，估算）",
       "note": "AI-1/IPM 清洗；首个执行年 1965。"
      }
     ]
    }
   }
  ],
  "obligations": [
   {
    "id": "obligation.20c.brazil.labor-peace",
    "instance": "relation.20c.brazil.capital-labor",
    "type": "工会干预/工资压缩/罢工限制义务（1964）",
    "terms": "工人/工会承担工资压缩/等；企业/国家/等。",
    "status": "active",
    "addedYear": 1964,
    "executor": "actor.20c.brazil.military-castelo",
    "execution": {
     "executor": "actor.20c.brazil.military-castelo",
     "requires": [
      "fact.brazil.coup"
     ],
     "delayYears": 0,
     "durationYears": 3,
     "flows": [
      {
       "region": "OZ-11",
       "register": "real-wage",
       "op": "sub",
       "value": 4,
       "unit": "指数（1964=100，实际最低工资，估算）",
       "note": "工资压缩/工会干预。"
      }
     ]
    },
    "consequence": {
     "note": "罢工/抗议/地下工会→干预/拘押/处罚；无固定数值；工人/工会处境更受限。"
    },
    "evidence_refs": [
     "ev.obligation.brazil.labor"
    ]
   }
  ],
  "outcomes": [
   {
    "id": "outcome.20c.brazil.coup-1964",
    "who_orders": [
     {
      "name": "三军最高司令部/卡斯特洛·布兰科/州长/保守派"
     }
    ],
    "who_executes": [
     {
      "name": "军队/军警/等"
     }
    ],
    "who_bears": [
     {
      "name": "古拉特/PTB/等"
     },
     {
      "name": "工人/农民/等"
     }
    ],
    "harms": [
     "政治权利被剥夺/清洗/等",
     "工资压缩/通胀/等"
    ],
    "magnitude": {
     "basis": "1964.3.31—4.1 政变/AI-1/PAEG；清洗人数、工资压缩幅度、通胀/增长数据有争议；本席不写精确数字、不设“无”；以登记量/估算表示。"
    },
    "distribution": "军政府/技术官僚/等；工人/农民/等。",
    "text_concise": "1964 政变/AI-1：军人—技术官僚掌权，清洗与 PAEG 并行；工会/农民/学生被压制，庄园主/企业/等；评价争议。",
    "text_explicit": "1964.3.31—4.1 军事政变：古拉特/PTB 被罢黜，卡斯特洛·布兰科/最高司令部掌权，AI-1/IPM/SNI 清洗政敌与工会（细节简略可切）；PAEG 稳定/工资压缩/等；工人/农民/等，企业/银行/等；土地集中/农村冲突延续；美国迅速承认并援助；评价争议。",
    "mechanism_effects": [
     "emit_consequence",
     "change_register"
    ],
    "sources": [
     {
      "label": "Ato Institucional No. 1 (1964)；PAEG (1964)；FRUS 1964–1968 Vol. XXXI；Skidmore 1967; Alves 1985"
     }
    ],
    "contestation": [
     {
      "note": "政变“反共/反贪腐/等” vs “破坏民主/镇压/排除改革”之争；工会/农民/等；本席并写不写单一结论。"
     }
    ],
    "memory": {
     "note": "1964 政变被后世以“反共/秩序/发展”或“威权/清洗/人权侵犯”记忆与争论；1968 AI-5/1985 再民主化为后续条件。"
    },
    "accounting": {
     "counted": [
      "军政府/最高司令部/等"
     ],
     "uncounted": [
      "工人/农民/等"
     ]
    }
   }
  ],
  "facts": [
   {
    "id": "fact.brazil.coup",
    "region_id": "OZ-11",
    "domain": "政治—军事政变/军人执政（1964）",
    "aspect": "合",
    "statement": "1964.3.31—4.1 军人政变；古拉特被罢黜/流亡；4.9 AI-1；4.15 卡斯特洛·布兰科就任总统；美国迅速承认；军中温和派与强硬派并存。",
    "evidence": "Ato Institucional No. 1 (1964)；FRUS 1964–1968 Vol. XXXI；Skidmore 1967",
    "carrier": [
     "actor.20c.brazil.military-castelo"
    ],
    "trend": {
     "direction": "worsening",
     "evidence": "1964 政变/清洗；1968 AI-5 为条件（后续）。"
    },
    "valid_from": 1964,
    "valid_to": 1968,
    "sources": [
     {
      "label": "AI-1 (1964)/FRUS 1964–1968 Vol. XXXI；Skidmore 1967",
      "note": "法令/美国档案/研究。"
     }
    ]
   },
   {
    "id": "fact.brazil.inflation-crisis",
    "region_id": "OZ-11",
    "domain": "经济—通胀/财政/外债（1964）",
    "aspect": "地",
    "statement": "1964 年通胀约九成财政赤字/外债/等；工资与价格螺旋；PAEG 以稳定/工资压缩/财政调整回应。",
    "evidence": "PAEG (1964)；Skidmore 1967",
    "carrier": [
     "institution.20c.brazil.economic-policy"
    ],
    "trend": {
     "direction": "worsening",
     "evidence": "1964 高通胀/赤字；PAEG 后为条件。"
    },
    "valid_from": 1963,
    "valid_to": 1967,
    "sources": [
     {
      "label": "PAEG 1964；Skidmore 1967",
      "note": "计划文件/研究；数据有差异。"
     }
    ]
   },
   {
    "id": "fact.brazil.reform-crisis",
    "region_id": "OZ-11",
    "domain": "政治—基础改革/古拉特危机（1964.3）",
    "aspect": "合",
    "statement": "1964.3 古拉特推动基础改革/中央集会（3.13）/水兵事件（3.25—26）；保守派/教会/等“家庭与上帝游行”）；军方/州长/美国关切；4.1 政变。",
    "evidence": "Skidmore 1967；FRUS 1964–1968 Vol. XXXI；报刊（1964）",
    "carrier": [
     "actor.20c.brazil.goulart-ptb"
    ],
    "trend": {
     "direction": "worsening",
     "evidence": "1964.3 危机/4.1 政变；改革被终止。"
    },
    "valid_from": 1964,
    "valid_to": 1964,
    "sources": [
     {
      "label": "Skidmore 1967；FRUS 1964–1968 Vol. XXXI；报刊（1964）",
      "note": "研究/美国档案/报刊。"
     }
    ]
   },
   {
    "id": "fact.brazil.land-conflict",
    "region_id": "OZ-11",
    "domain": "土地—大地产/农村冲突/农民协会（1964）",
    "aspect": "地",
    "statement": "土地高度集中（咖啡/甘蔗/牧业大地产）；佃农/分成农/等；农民协会（ULTAB/MASTER/Ligas Camponesas）/教会基础社群动员；东北部贫困与农村冲突；1964 后土地章程有限落实。",
    "evidence": "Estatuto da Terra 1964；Stepan 1971；Skidmore 1967",
    "carrier": [
     "actor.20c.brazil.rural-landowners"
    ],
    "trend": {
     "direction": "worsening",
     "evidence": "1964 前农村动员/冲突；政变后被压制。"
    },
    "valid_from": 1960,
    "valid_to": 1968,
    "sources": [
     {
      "label": "Estatuto da Terra 1964；Stepan 1971",
      "note": "法条/研究；土地集中数据有争议。"
     }
    ]
   },
   {
    "id": "fact.brazil.foreign-capital",
    "region_id": "OZ-11",
    "domain": "外部—美国/外资/等",
    "aspect": "合",
    "statement": "美国/外资/等；1964 美国迅速承认军政府并继续援助；军政府鼓励外资/出口；“Brother Sam”行动与安全合作；1968 后债务/石油为后续条件。",
    "evidence": "FRUS 1964–1968 Vol. XXXI；Skidmore 1967",
    "carrier": [
     "actor.20c.brazil.us-business-state"
    ],
    "trend": {
     "direction": "improving",
     "evidence": "1964 承认/援助/外资；债务/依赖为条件。"
    },
    "valid_from": 1964,
    "valid_to": 1970,
    "sources": [
     {
      "label": "FRUS 1964–1968 Vol. XXXI；Skidmore 1967",
      "note": "美国档案/研究。"
     }
    ]
   },
   {
    "id": "fact.brazil.church-middle",
    "region_id": "OZ-11",
    "domain": "社会—教会/中产/等",
    "aspect": "人",
    "statement": "天主教会/女性协会/等 1964.3 动员“家庭与上帝游行”；反共/反古拉特/保家庭与财产；部分教会/学生后来批评军政府/人权。",
    "evidence": "Skidmore 1967；Alves 1985；报刊（1964）",
    "carrier": [
     "actor.20c.brazil.business-technocrats"
    ],
    "trend": {
     "direction": "stable",
     "evidence": "1964 支持政变；1968 后部分转向人权批评。"
    },
    "valid_from": 1964,
    "valid_to": 1970,
    "sources": [
     {
      "label": "Skidmore 1967；Alves 1985",
      "note": "研究；教会内部立场不一。"
     }
    ]
   }
  ],
  "registers": [
   {
    "id": "register.brazil.inflation-rate",
    "region": "OZ-11",
    "register": "inflation-rate",
    "value": 90,
    "unit": "%（年通胀率，估算）",
    "year": 1964,
    "basis": "1964 通胀约九成",
    "note": "登记量；估算；PAEG/事件叠加；非精确统计。"
   },
   {
    "id": "register.brazil.land-redistributed",
    "region": "OZ-11",
    "register": "land-redistributed",
    "value": 0,
    "unit": "万公顷（征收/安置，估算）",
    "year": 1964,
    "basis": "1964 土地章程/征收/安置",
    "note": "登记量；入口 0；模板/年度流量叠加；非精确统计。"
   },
   {
    "id": "register.brazil.political-cassations",
    "region": "OZ-11",
    "register": "political-cassations",
    "value": 0,
    "unit": "人（被剥夺政治权利/停职者，估算）",
    "year": 1964,
    "basis": "AI-1/IPM 清洗",
    "note": "登记量；入口 0；在行条款/事件叠加；非精确统计。"
   },
   {
    "id": "register.brazil.real-wage",
    "region": "OZ-11",
    "register": "real-wage",
    "value": 100,
    "unit": "指数（1964=100，实际最低工资，估算）",
    "year": 1964,
    "basis": "1964 实际最低工资指数",
    "note": "登记量；估算；义务/PAEG 叠加；非精确统计。"
   },
   {
    "id": "register.brazil.protest-actions",
    "region": "OZ-11",
    "register": "protest-actions",
    "value": 0,
    "unit": "件/年（罢工/等，估算）",
    "year": 1964,
    "basis": "1964—68 抗议/罢工事件",
    "note": "登记量；入口 0；年度流量叠加；AI-5 阈值用；非精确统计。"
   },
   {
    "id": "register.brazil.foreign-investment",
    "region": "OZ-11",
    "register": "foreign-investment",
    "value": 0,
    "unit": "百万美元（年流入/再投资，估算）",
    "year": 1964,
    "basis": "1964 后外资流入",
    "note": "登记量；入口 0；年度流量叠加；非精确统计。"
   }
  ],
  "flows": [
   {
    "id": "flow.brazil.protest-actions",
    "region": "OZ-11",
    "register": "protest-actions",
    "op": "add",
    "value": 10,
    "unit": "件/年（罢工/等，估算）",
    "requires": [
     "fact.brazil.coup"
    ],
    "startYear": 1965,
    "endYear": 1975,
    "note": "1964 后罢工/学生/反对派抗议年度登记为 1968 AI-5 阈值依据。",
    "evidence_refs": [
     "fact.brazil.coup"
    ]
   },
   {
    "id": "flow.brazil.foreign-investment",
    "region": "OZ-11",
    "register": "foreign-investment",
    "op": "add",
    "value": 30,
    "unit": "百万美元（年流入/再投资，估算）",
    "requires": [
     "fact.brazil.foreign-capital"
    ],
    "startYear": 1965,
    "endYear": 1972,
    "note": "外资流入年度登记。",
    "evidence_refs": [
     "fact.brazil.foreign-capital"
    ]
   },
   {
    "id": "flow.brazil.land-redistributed",
    "region": "OZ-11",
    "register": "land-redistributed",
    "op": "add",
    "value": 0.3,
    "unit": "万公顷（征收/安置，估算）",
    "requires": [
     "fact.brazil.land-conflict"
    ],
    "startYear": 1965,
    "endYear": 1972,
    "note": "土地章程征收/安置年度登记（有限，估算）。",
    "evidence_refs": [
     "fact.brazil.land-conflict"
    ]
   }
  ],
  "events": [
   {
    "id": "event.20c.brazil.coup-1964",
    "name": "1964 年军事政变与 AI-1",
    "summary": "1964.3.31—4.1 军人政变：古拉特被罢黜、流亡；AI-1（4.9）清洗/调查；卡斯特洛·布兰科 4.15 就任；选择：温和派（有限清洗/制度内选举）或强硬派（扩大清洗/集中）；工人/农民/等。",
    "trigger": {
     "appears_if": [
      "fact.brazil.coup"
     ],
     "once": true,
     "windowYears": 1,
     "severity": "major",
     "ignorable": true,
     "precursor": [
      "1964.3 古拉特集会/水兵事件—家庭与上帝游行—军方/州长/美国施压—3.31—4.1 政变"
     ]
    },
    "evidence_refs": [
     "Ato Institucional No. 1 (1964)"
    ],
    "options": [
     {
      "id": "moderate-castelo",
      "label": "卡斯特洛·布兰科“温和派”：有限清洗/制度内选举/PAEG",
      "executor": "actor.20c.brazil.military-castelo",
      "effects": [
       {
        "hook": "change_register",
        "params": {
         "region": "OZ-11",
         "register": "political-cassations",
         "op": "add",
         "value": 100,
         "unit": "人（被剥夺政治权利/停职者，估算）"
        }
       },
       {
        "hook": "set_flag",
        "params": {
         "key": "brazil.event.coup.moderate",
         "value": true
        }
       }
      ],
      "H": {
       "who_bears": [
        "古拉特/PTB/等"
       ],
       "harms": [
        "政治权利被剥夺/流亡/审查（细节简略）"
       ],
       "text_concise": "1964 政变：温和派有限清洗/制度内选举/PAEG；工人/农民/学生被压制，企业/庄园主/等；评价争议。",
       "text_explicit": "1964.3.31—4.1 政变后，最高司令部/卡斯特洛·布兰科选择“温和派”路线：AI-1 有限清洗/制度内选举/PAEG 稳定；古拉特/PTB/等；工人/农民承担工资压缩/土地集中；企业/银行/等；美国迅速承认并援助；评价争议。",
       "mechanism_effects": [
        "change_register",
        "set_flag"
       ]
      }
     },
     {
      "id": "hardline",
      "label": "强硬派：扩大清洗/集中权力/压制反对派",
      "executor": "actor.20c.brazil.military-castelo",
      "effects": [
       {
        "hook": "change_register",
        "params": {
         "region": "OZ-11",
         "register": "political-cassations",
         "op": "add",
         "value": 200,
         "unit": "人（被剥夺政治权利/停职者，估算）"
        }
       },
       {
        "hook": "set_flag",
        "params": {
         "key": "brazil.event.coup.hardline",
         "value": true
        }
       }
      ],
      "H": {
       "who_bears": [
        "政客/军官/等"
       ],
       "harms": [
        "清洗/拘押/流亡扩大（细节简略）"
       ],
       "text_concise": "1964 政变：强硬派扩大清洗/集中权力/压制反对派；政客/工会/等；中产/教会/美国反应不一；评价争议。",
       "text_explicit": "1964.3.31—4.1 政变后，最高司令部/强硬派扩大清洗、集中权力、压制反对派；政客/军官/等；工人/农民承担工资压缩/土地集中；中产/教会/国会有限支持或不安；美国/外资/企业受益但人权批评；评价争议。",
       "mechanism_effects": [
        "change_register",
        "set_flag"
       ]
      }
     }
    ],
    "defaultOutcome": {
     "effects": [
      {
       "hook": "change_register",
       "params": {
        "region": "OZ-11",
        "register": "political-cassations",
        "op": "add",
        "value": 120,
        "unit": "人（被剥夺政治权利/停职者，估算）"
       }
      },
      {
       "hook": "set_flag",
       "params": {
        "key": "brazil.event.coup.default",
        "value": true
       }
      }
     ],
     "H": {
      "who_bears": [
       "古拉特/PTB/等"
      ],
      "harms": [
       "清洗/流亡/审查"
      ],
      "text_concise": "1964 政变默认演进：AI-1 清洗/PAEG/有限土地章程；工人/农民/学生被压制，企业/庄园主/中产并写；评价争议。",
      "text_explicit": "1964.3.31—4.1 政变未经激烈抉择而默认演进：AI-1 清洗/PAEG 稳定/有限土地章程；古拉特/PTB/等；工人/农民承担工资压缩/土地集中；企业/银行/等；美国承认并援助；评价争议。",
      "mechanism_effects": [
       "change_register",
       "set_flag"
      ]
     }
    }
   },
   {
    "id": "event.20c.brazil.ai5-1968",
    "name": "1968 年强硬转向与 AI-5（条件事件）",
    "summary": "1968 年罢工/学生抗议/反对派动员持续（protest-actions ≥20 件/年并持续 2 年）且年份≥1968，触发强硬转向：颁布 AI-5、关闭国会/扩大镇压，或有限让步/对话；工人/学生/等；不写 AI-5 已定。",
    "trigger": {
     "appears_if": [
      {
       "kind": "year",
       "op": "gte",
       "value": 1968
      },
      "fact.brazil.coup"
     ],
     "thresholds": [
      {
       "register": "protest-actions",
       "region": "OZ-11",
       "op": "gte",
       "value": 20,
       "years": 2
      }
     ],
     "once": true,
     "windowYears": 1,
     "severity": "major",
     "ignorable": true,
     "precursor": [
      "1965—68 罢工/学生抗议/反对派动员累积—军中强硬派施压—1968 年危机"
     ]
    },
    "evidence_refs": [
     "Alves 1985"
    ],
    "options": [
     {
      "id": "ai5",
      "label": "颁布 AI-5/关闭国会/扩大镇压（强硬派）",
      "executor": "actor.20c.brazil.military-castelo",
      "effects": [
       {
        "hook": "change_register",
        "params": {
         "region": "OZ-11",
         "register": "political-cassations",
         "op": "add",
         "value": 200,
         "unit": "人（被剥夺政治权利/停职者，估算）"
        }
       },
       {
        "hook": "set_flag",
        "params": {
         "key": "brazil.event.ai5.enacted",
         "value": true
        }
       }
      ],
      "H": {
       "who_bears": [
        "政客/学生/等"
       ],
       "harms": [
        "政治权利被剥夺/拘押/等"
       ],
       "text_concise": "1968 强硬转向：AI-5/关闭国会/扩大镇压；政客/学生/等；中产/教会/美国反应不一；评价争议。",
       "text_explicit": "1968 年在抗议/罢工持续与军中强硬派压力下颁布 AI-5、关闭国会/扩大镇压（仅 1968 年条件成熟后才触发）；政客/学生/等；工人/农民承担；中产/教会/等；评价争议。",
       "mechanism_effects": [
        "change_register",
        "set_flag"
       ]
      }
     },
     {
      "id": "concede",
      "label": "不颁布 AI-5/有限让步/与反对派对话",
      "executor": "actor.20c.brazil.military-castelo",
      "effects": [
       {
        "hook": "set_flag",
        "params": {
         "key": "brazil.event.ai5.concede",
         "value": true
        }
       }
      ],
      "H": {
       "who_bears": [
        "学生/工会/等"
       ],
       "harms": [
        "强硬派不满/军中分裂"
       ],
       "text_concise": "1968 危机：不颁布 AI-5/有限让步/对话；反对派部分释放/强硬派不满；中产/企业/美国反应不一；评价争议。",
       "text_explicit": "1968 年危机中，总统/温和派选择不颁布 AI-5、有限让步/与反对派对话；学生/工会/等；强硬派/军警不满、军中分裂；中产/企业/美国有限支持或怀疑；抗议/罢工可能延续；评价争议。",
       "mechanism_effects": [
        "set_flag"
       ]
      }
     }
    ],
    "defaultOutcome": {
     "effects": [
      {
       "hook": "change_register",
       "params": {
        "region": "OZ-11",
        "register": "political-cassations",
        "op": "add",
        "value": 80,
        "unit": "人（被剥夺政治权利/停职者，估算）"
       }
      },
      {
       "hook": "set_flag",
       "params": {
        "key": "brazil.event.ai5.default",
        "value": true
       }
      }
     ],
     "H": {
      "who_bears": [
       "学生/工会/等"
      ],
      "harms": [
       "部分清洗/审查/拘押（细节简略）"
      ],
      "text_concise": "1968 危机默认演进：部分清洗/审查/拘押，未全面关闭国会；学生/工会/记者部分承担；中产/教会/美国反应不一。",
      "text_explicit": "1968 年危机未经激烈抉择而默认演进：部分清洗/审查/拘押（细节简略）；学生/工会/等；工人/农民承担；中产/教会/美国反应不一；抗议/罢工与强硬派压力并存；评价争议。",
      "mechanism_effects": [
       "change_register",
       "set_flag"
      ]
     }
    }
   }
  ]
 }
};
export default EXT20_SEAT;
