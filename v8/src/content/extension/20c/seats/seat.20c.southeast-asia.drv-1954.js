// W8 20c 席：越南民主共和国 1954（1954/X1954/OZ-05）—胡志明/劳动党/越盟；南越保大—吴庭艳；法国/日内瓦；地主—农民—天主教；中苏美。
// 时点：1954 入局；1956 选举取消/1965 美军/1975 统一为后续。真实节点 node.20c.1968（year>=1968）；真实事件 event.20c.drv1954.geneva-accords。
export const EXT20_SEAT = {
 "seat": {
  "id": "seat.20c.southeast-asia.drv-1954",
  "extension": "20c",
  "dossier_ref": "dossier.20c.drv-1954",
  "area_era_ref": "OZ-05-EXT20",
  "start_year": 1954,
  "entry_year": 1954,
  "entry_period": "X1954",
  "arena": {
   "forums": [
    "日内瓦会议—法/越盟/越南国/中苏美英—停火/分界/选举",
    "越南民主共和国—劳动党/政府/越盟—土改/动员",
    "南越—保大/吴庭艳/天主教/地主—国家/土地",
    "农民/天主教徒/山地社群—土地/迁徙/信仰"
   ],
   "vetoes": [
    "法国/法军：停火/撤出/谈判",
    "劳动党/越盟：土改/统一/动员",
    "南越/吴庭艳：反共/土地/安全",
    "美国/中苏：援助/承认/冷战",
    "农民/天主教徒：土地/迁徙/信仰"
   ]
  },
  "ruling_coalition": [
   "越南民主共和国—胡志明/劳动党/越盟/武元甲/范文同",
   "法国/法军/奠边府（1954.5）—日内瓦/撤出",
   "南越—保大/吴庭艳（1954.6 回国）—国家/土地",
   "中苏美—援助/承认/冷战"
  ],
  "initial_goal_cluster_refs": [
   "goal.20c.drv1954.vietnam"
  ],
  "initial_current_refs": [
   "current.20c.drv1954.vietminh",
   "current.20c.drv1954.southstate",
   "current.20c.drv1954.geneva"
  ],
  "in_force_policies": [
   "clause.20c.drv1954.ceasefire-framework"
  ],
  "actor_refs": [
   "actor.20c.drv1954.drv",
   "actor.20c.drv1954.south",
   "actor.20c.drv1954.france",
   "actor.20c.drv1954.peasants",
   "actor.20c.drv1954.catholics",
   "actor.20c.drv1954.patrons",
   "actor.20c.drv1954.global-movements"
  ],
  "entry_card": {
   "who_rules": "1954 越南：越南民主共和国（胡志明/劳动党/越盟/武元甲/范文同）—土改/动员；法国/法军/奠边府（1954.5）—日内瓦；南越（保大/吴庭艳 1954.6 回国）—国家/土地；地主/农民/天主教；中苏美。",
   "promise": "劳动党/越盟以土改/减租/动员/统一选举回应土地与独立；法国以日内瓦停火/分界/撤出；吴庭艳以南越国家/反共/土地/安置回应。",
   "who_waits_for_failure": "农民/佃农/天主教徒（土地/迁徙/信仰）；南越（国家/安全）；劳动党（统一/选举）；法国（撤出/体面）；美国/中苏（冷战/影响力）。",
   "debts": [
    "对农民：土地/减租/粮食",
    "对天主教徒：信仰/安全/迁徙",
    "对南越：国家/安全/反共",
    "对日内瓦：停火/选举/分界监督"
   ],
   "bottlenecks": [
    "奠边府（1954.5）/日内瓦（1954.7）—停火/临时分界/统一选举（1956）",
    "土改/减租/动员（1953—56 后续）；地主/农民/天主教",
    "吴庭艳（1954.6 回国）/南越国家/土地/安置（1955 公投后续）",
    "1956 选举取消/1965 美军/1975 统一为后续，不写入 1954 已发生"
   ],
   "undercurrents": [
    "抗战/独立—劳动党/越盟/胡志明/农民/工人",
    "南越国家—保大/吴庭艳/天主教/地主/城市",
    "日内瓦/停火—分界/选举/法/中苏美",
    "土地/租佃—地主/农民/减租/土改；天主教/山地社群"
   ],
   "paths": [
    "土改/减租—农民/越盟；南越土地/安置—吴庭艳",
    "日内瓦—停火/分界/统一选举；法军撤出；1956 选举",
    "1956 取消/1965 美军/1975 统一为后续/条件性"
   ],
   "regions": [
    "OZ-05"
   ],
   "world_mode": "historical_mixed"
  },
  "horizon": "1954 起一至数年：日内瓦停火/分界/统一选举（1956）—土改/减租—吴庭艳/南越—中苏美；1956 取消/1965 美军/1975 统一为后续。",
  "visibility": "日内瓦会议文件/法国与越盟文献/FRUS 1952—54/报刊/回忆录与 Marr、Duiker、Chapman、Taylor、Nguyen 等研究；农民/妇女/天主教徒/山地社群多经他者/后世记录。",
  "composite_note": "主干（奠边府/日内瓦/停火/分界/土改/吴庭艳回国）据档案/文献/研究；农民/妇女/天主教徒/山地社群的经验与比例多为复合/推断。",
  "evidence": [
   {
    "id": "ev.drv1954.seat.dienbien-geneva",
    "statement": "1954.5 奠边府/1954.7 日内瓦协议—停火/临时分界/1956 统一选举；法/越盟/南越/中苏美多方；殖民与冷战并写。",
    "evidence_status": "attested",
    "source_refs": [
     "日内瓦会议文件 1954",
     "Marr 2013"
    ],
    "date": "1954",
    "place": "奠边府/日内瓦"
   },
   {
    "id": "ev.drv1954.seat.later",
    "statement": "1956 选举取消/1965 美军/1975 统一为后续，不写入 1954 已发生。",
    "evidence_status": "attested",
    "source_refs": [
     "Chapman 2013",
     "Nguyen 2012"
    ],
    "date": "1956-1975",
    "place": "越南"
   }
  ],
  "disputes": [
   {
    "id": "dispute.drv1954.geneva",
    "note": "日内瓦分界/选举：法/越盟/南越/中苏美立场不同；分界=临时/条件性。"
   },
   {
    "id": "dispute.drv1954.land",
    "note": "土改/减租/地主/农民/天主教：多视角/代价/争议；不写单一。"
   }
  ],
  "composite_mark": {
   "type": "mixed",
   "reason": "1954 奠边府/日内瓦/停火/分界/土改/吴庭艳回国据档案/文献/研究；农民/妇女/天主教徒/山地社群经验多为复合/推断。",
   "attested_part": "1954.5 奠边府；1954.7 日内瓦协议/停火/临时分界/1956 选举；吴庭艳 1954.6 回国；土改/减租（1953—56）。",
   "composite_part": "农民/妇女/天主教徒/山地社群的日常、比例、心态多为后世研究重构；不冒充确证。"
  },
  "source_confidence": "medium",
  "sensitivity": "高（战争/土改/迁徙/镇压；暴力默认简略、可切具体，不设“无”）",
  "violence_grade": "简略（可切具体）",
  "sources_note": "来源真实 ≥5：一手（日内瓦会议文件 1954、FRUS 1952—54、越南劳动党/越盟文献）＋二手（Marr 2013、Duiker 2000、Chapman 2013、Taylor 2013、Nguyen 2012）。",
  "notes": "W8 20c 席（1954/X1954/OZ-05）。"
 },
 "dossier": {
  "id": "dossier.20c.drv-1954",
  "names": {
   "endonym": "越南民主共和国（DRV）—1954",
   "exonyms": [
    "北越",
    "越南民主共和国",
    "DRV"
   ],
   "period": "1954—（本席入局 1954；1956 选举取消/1965 美军/1975 统一为后续）"
  },
  "composite_mark": {
   "type": "mixed",
   "reason": "1954 奠边府/日内瓦/停火/分界/土改/吴庭艳回国据档案/文献/研究；农民/妇女/天主教徒/山地社群经验多为复合/推断。",
   "attested_part": "1954.5 奠边府；1954.7 日内瓦协议/停火/临时分界/1956 选举；吴庭艳 1954.6 回国；土改/减租（1953—56）。",
   "composite_part": "农民/妇女/天主教徒/山地社群的日常、比例、心态多为后世研究重构；不冒充确证。"
  },
  "real_name_status": "attested",
  "composite_provenance": "据证：日内瓦会议文件（1954）、FRUS 1952—54、越南劳动党/越盟文献＋Marr 2013、Duiker 2000、Chapman 2013、Taylor 2013、Nguyen 2012；复合：后世研究重构底层经验；比例待外部核验。",
  "prototype_refs": [],
  "basis": "earth-historical",
  "fictionalization_note": "不使用虚构人物；不写未核定的个人伤亡细节；集体行动者与位置按史，边缘经验以复合标注；暴力/冲突细节简略可切具体，不设“无”。",
  "region_refs": [
   "OZ-05"
  ],
  "production_facts": [
   "fact.20c.drv1954.dien-bien",
   "fact.20c.drv1954.geneva",
   "fact.20c.drv1954.drv-state",
   "fact.20c.drv1954.south-state",
   "fact.20c.drv1954.land"
  ],
  "relation_instances": [
   "relation.20c.drv1954.land",
   "relation.20c.drv1954.geneva"
  ],
  "tradition_refs": [
   "tradition.20c.drv1954.vietnam-nation",
   "tradition.20c.drv1954.catholic"
  ],
  "actor_refs": [
   "actor.20c.drv1954.drv",
   "actor.20c.drv1954.south",
   "actor.20c.drv1954.france",
   "actor.20c.drv1954.peasants",
   "actor.20c.drv1954.catholics",
   "actor.20c.drv1954.patrons",
   "actor.20c.drv1954.global-movements"
  ],
  "institution_refs": [
   "institution.20c.drv1954.drvstate"
  ],
  "internal_differences": [
   "地域：北/中/南/山地/三角洲/城市差异大。",
   "身份：劳动党/越盟/政府 vs 地主/农民/天主教徒/南越官员/法军/华侨/山地社群。"
  ],
  "conflicts": [
   "法国/法军 vs 越盟/越南民主共和国—奠边府/日内瓦/撤出；殖民与冷战并写。",
   "地主 vs 农民/佃农—租佃/减租/土改；南越国家 vs 越盟—反共/土地/安全。"
  ],
  "external_links": [
   "法国/法军/日内瓦；越南民主共和国/劳动党/越盟；南越/保大/吴庭艳；中国/苏联/美国；天主教廷/教区；农民/妇女。"
  ],
  "succession_graph": [
   {
    "from": "法国印度支那—1954 日内瓦",
    "to": "seat.20c.southeast-asia.drv-1954",
    "type": "停火/分界/土改/国家建设",
    "year": 1954,
    "note": "1954 奠边府/日内瓦/停火/临时分界/1956 选举。"
   },
   {
    "from": "seat.20c.southeast-asia.drv-1954",
    "to": "1955 公投/1956 选举取消/1965 美军/1975 统一",
    "type": "后续/条件性",
    "year": 1955,
    "note": "均为后续，不写入 1954 已发生。"
   }
  ],
  "seat_refs": [
   "seat.20c.southeast-asia.drv-1954"
  ],
  "currents_by_era": [
   {
    "era": "EXT20",
    "year_start": 1954,
    "year_end": 2000,
    "current_ref": "current.20c.drv1954.vietminh",
    "note": "抗战/土改：1954 入场即具。"
   },
   {
    "era": "EXT20",
    "year_start": 1954,
    "year_end": 2000,
    "current_ref": "current.20c.drv1954.southstate",
    "note": "南越国家：1954 入场即具。"
   },
   {
    "era": "EXT20",
    "year_start": 1954,
    "year_end": 2000,
    "current_ref": "current.20c.drv1954.geneva",
    "note": "日内瓦停火/分界：1954 入场即具。"
   }
  ],
  "sources": [
   {
    "label": "日内瓦会议文件（1954）；Foreign Relations of the United States, 1952–1954, Vol. XIII (Indochina)；越南劳动党/越盟文献（1953—54）",
    "short": "日内瓦文件 1954",
    "type": "primary",
    "note": "停火/分界/选举/土改—一手文献"
   },
   {
    "label": "David G. Marr, Vietnam: State, War, and Revolution (1945–1946) (Berkeley: University of California Press, 2013)",
    "short": "Marr 2013",
    "type": "secondary",
    "note": "越南国家/战争/政治；多视角。"
   },
   {
    "label": "William J. Duiker, Ho Chi Minh: A Life (New York: Hyperion, 2000)",
    "short": "Duiker 2000",
    "type": "secondary",
    "note": "胡志明/越盟/劳动党。"
   },
   {
    "label": "Jessica M. Chapman, Cauldron of Resistance: Ngo Dinh Diem, the United States, and 1950s Southern Vietnam (Ithaca: Cornell University Press, 2013)",
    "short": "Chapman 2013",
    "type": "secondary",
    "note": "吴庭艳/南越/美国/土地/天主教"
   },
   {
    "label": "Keith W. Taylor, A History of the Vietnamese (Cambridge: Cambridge University Press, 2013); Lien-Hang T. Nguyen, Hanoi’s War (Chapel Hill: University of North Carolina Press, 2012)",
    "short": "Taylor 2013",
    "type": "secondary",
    "note": "越南史/冷战/谈判；多视角。"
   }
  ],
  "evidence": [
   {
    "id": "ev.drv1954.dossier.geneva",
    "statement": "1954.5 奠边府/1954.7 日内瓦—停火/临时分界/1956 统一选举；法/越盟/南越/中苏美；殖民与冷战并写。",
    "evidence_status": "attested",
    "source_refs": [
     "日内瓦文件 1954",
     "Marr 2013"
    ],
    "date": "1954",
    "place": "日内瓦"
   },
   {
    "id": "ev.drv1954.dossier.later",
    "statement": "1956 选举取消/1965 美军/1975 统一为后续，不写入 1954 已发生。",
    "evidence_status": "attested",
    "source_refs": [
     "Chapman 2013",
     "Nguyen 2012"
    ],
    "date": "1956-1975",
    "place": "越南"
   }
  ],
  "disputes": [
   {
    "id": "dispute.drv1954.dossier.geneva",
    "note": "日内瓦分界/选举：法/越盟/南越/中苏美立场不同；分界=临时/条件性。"
   },
   {
    "id": "dispute.drv1954.dossier.land",
    "note": "土改/减租/地主/农民/天主教：多视角/代价/争议。"
   }
  ],
  "source_confidence": "medium",
  "recorded_by": [
   {
    "who": "法国/越盟/南越/中苏美/日内瓦会议",
    "perspective": "官方/外交/军事视角；对农民/妇女/天主教徒/山地社群记",
    "note": "停火/分界/选举/土改主干。"
   },
   {
    "who": "报刊/回忆录/口述/后世研究（Marr、Duiker、Chapman、Taylor、Nguyen）",
    "perspective": "多视角：战争/土地/南越/冷战。",
    "note": "复合/推断与争议并列的依据。"
   }
  ],
  "silences": [
   {
    "who": "农民/佃农/妇女/天主教徒/山地社群/城市贫民",
    "what": "租佃/减租/土改/迁徙/信仰/家庭/粮食",
    "why": "官方/政党/军事文献以“土改/治安/迁徙/难民”记录；自述少；多经后世研究重构。",
    "evidence_status": "inferred",
    "recorded_by": [
     "法/越盟/南越/报刊",
     "后世研究/口述"
    ],
    "perspective": "不写成“被动/统一/落后/盲从”；有动员/抵抗/分化/能动性。"
   }
  ],
  "silences_note": "“沉默”是记录视角的结构性偏差；底层/少数群体经验标为复合/推断，不冒充确证。",
  "counterfactual_marks": [
   "若日内瓦分界/选举/土改/吴庭艳回国不同，越南路径不同。"
  ],
  "must_not_collapse": [
   "不能把 1956 选举取消/1965 美军/1975 统一写成 1954 已发生；它们是后续条件/模板/候选。",
   "不能把北方/越南民主共和国写成“单一/铁板”，南方/南越写成“单一/傀儡/腐败本质”；各有派别/条件性。",
   "不能把农民写成“被动/落后/等待解放”；有动员/抵抗/分化/能动性。",
   "不能把日内瓦写成“和平必然/分界永久/西方恩赐”；停火/临时分界/选举/冷战并写。"
  ],
  "key_debates": [
   "日内瓦分界/选举：临时分界 vs 政治解决/统一选举；法/越盟/南越/中苏美立场不同。",
   "土改/减租/地主/农民/天主教：土地/代价/暴力/动员；多视角/争议。"
  ],
  "sensitivity_notes": [
   "战争/土改/迁徙/镇压：细节简略可切具体，不设“无”；不奖惩苦难/不设总分/善良分/统一胜利/排名。",
   "1954 时点：不把 1955 公投/1956 取消/1965 美军/1975 统一/1968 节点倒投。"
  ],
  "avoid_list": [
   "1956 选举取消/1965 美军/1975 统一/1968 抗议 写成 1954 已发生",
   "北方=单一/南方=单一/农民=被动/地主=单一",
   "日内瓦=和平必然/分界永久/西方恩赐",
   "土改/镇压=无暴力/血腥奇观/得分"
  ],
  "notes": "W8 20c 席（1954/X1954/OZ-05）；来源真实≥3（一手+二手）。"
 },
 "objects": {
  "conditions": {
   "fact.20c.drv1954.dien-bien": true,
   "fact.20c.drv1954.geneva": true,
   "fact.20c.drv1954.drv-state": true,
   "fact.20c.drv1954.south-state": true,
   "fact.20c.drv1954.land": true,
   "fact.20c.drv1954.later.elections-cancelled-1956": false,
   "fact.20c.drv1954.later.us-troops-1965": false,
   "fact.20c.drv1954.later.reunification-1975": false
  },
  "actors": [
   {
    "id": "actor.20c.drv1954.drv",
    "name": "越南民主共和国—胡志明/劳动党/越盟/武元甲/范文同",
    "archetype": [
     "ruling_coalition"
    ],
    "position": {
     "region": "OZ-05",
     "relation_instance_refs": [
      "relation.20c.drv1954.land"
     ],
     "identity": "1954 越南民主共和国—胡志明/劳动党/越盟—土改/动员/统一选举",
     "org": "劳动党—政府—越盟—军队"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "劳动党—政府—越盟—军队",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "劳动党—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.drv1954.geneva"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "劳动党/越盟—土改/动员/统一。",
    "alliances": [
     "actor.20c.drv1954.peasants",
     "actor.20c.drv1954.patrons（中苏，条件性）"
    ],
    "rivals": [
     "actor.20c.drv1954.france",
     "actor.20c.drv1954.south",
     "actor.20c.drv1954.patrons（美国，条件性）"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.drv1954.drv",
      "statement": "越南民主共和国—胡志明/劳动党/越盟/武元甲/范文同",
      "evidence_status": "attested",
      "source_refs": [
       "日内瓦文件 1954"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.drv1954.south",
    "name": "南越—保大/阮朝遗绪—吴庭艳（1954.6 回国）—国家/土地/反共",
    "archetype": [
     "ruling_coalition"
    ],
    "position": {
     "region": "OZ-05",
     "relation_instance_refs": [
      "relation.20c.drv1954.land"
     ],
     "identity": "1954 南越—保大/吴庭艳（1954.6 回国）—国家/土地/反共/安置",
     "org": "南越政府—军队—天主教/地主"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "南越政府—军队—天主教/地主",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "南越政府—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.drv1954.geneva"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "南越—保大/吴庭艳—国家/土地/反共。",
    "alliances": [
     "actor.20c.drv1954.patrons（美国，条件性）",
     "actor.20c.drv1954.catholics",
     "actor.20c.drv1954.france"
    ],
    "rivals": [
     "actor.20c.drv1954.drv",
     "actor.20c.drv1954.peasants"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.drv1954.south",
      "statement": "南越—保大/阮朝遗绪—吴庭艳（1954.6 回国）—国家/土地/反共",
      "evidence_status": "attested",
      "source_refs": [
       "日内瓦文件 1954"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.drv1954.france",
    "name": "法国/法军/远征军/奠边府（1954.5）/日内瓦—撤出/谈判",
    "archetype": [
     "ruling_coalition"
    ],
    "position": {
     "region": "OZ-05",
     "relation_instance_refs": [
      "relation.20c.drv1954.land"
     ],
     "identity": "1954 法国/法军—奠边府/日内瓦/停火/撤出/谈判",
     "org": "法国政府—远征军—日内瓦代表团"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "法国政府—远征军—日内瓦代表团",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "法国政府—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.drv1954.geneva"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "法国—停火/撤出/谈判。",
    "alliances": [
     "actor.20c.drv1954.south",
     "actor.20c.drv1954.patrons（美国，条件性）"
    ],
    "rivals": [
     "actor.20c.drv1954.drv"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.drv1954.france",
      "statement": "法国/法军/远征军/奠边府（1954.5）/日内瓦—撤出/谈判",
      "evidence_status": "attested",
      "source_refs": [
       "日内瓦文件 1954"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.drv1954.peasants",
    "name": "农民/佃农/工人—地主/租佃/减租/土改—高台/和好/山地社群",
    "archetype": [
     "producer"
    ],
    "position": {
     "region": "OZ-05",
     "relation_instance_refs": [
      "relation.20c.drv1954.land"
     ],
     "identity": "1954 农民/佃农/工人—租佃/减租/土改/负担",
     "org": "农民/佃农/村社/农会—农村/种植园"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "农民/佃农/村社/农会—农村/种植园",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "农民/佃农/村社/农会—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.drv1954.geneva"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "农民—土地/减租/抵抗/动员。",
    "alliances": [
     "actor.20c.drv1954.drv",
     "actor.20c.drv1954.south"
    ],
    "rivals": [
     "地主/村社上层",
     "负担/贫困"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.drv1954.peasants",
      "statement": "农民/佃农/工人—地主/租佃/减租/土改—高台/和好/山地社群",
      "evidence_status": "attested",
      "source_refs": [
       "日内瓦文件 1954"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.drv1954.catholics",
    "name": "天主教徒/教区—北迁/南迁（1954—55 后续）—信仰/土地/安置",
    "archetype": [
     "subordinated_excluded"
    ],
    "position": {
     "region": "OZ-05",
     "relation_instance_refs": [
      "relation.20c.drv1954.land"
     ],
     "identity": "1954 天主教徒/教区—信仰/安全/土地/迁徙",
     "org": "天主教教区—教徒—农村/城市"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "天主教教区—教徒—农村/城市",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "天主教教区—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.drv1954.geneva"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "天主教徒—信仰/安全/迁徙。",
    "alliances": [
     "actor.20c.drv1954.south"
    ],
    "rivals": [
     "actor.20c.drv1954.drv",
     "土地/安置/恐慌"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.drv1954.catholics",
      "statement": "天主教徒/教区—北迁/南迁（1954—55 后续）—信仰/土地/安置",
      "evidence_status": "attested",
      "source_refs": [
       "日内瓦文件 1954"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.drv1954.patrons",
    "name": "中国/苏联/美国—援助/承认/冷战—日内瓦/停火/分界",
    "archetype": [
     "idea_knowledge_actor"
    ],
    "position": {
     "region": "OZ-05",
     "relation_instance_refs": [
      "relation.20c.drv1954.land"
     ],
     "identity": "1954 中国/苏联/美国—援助/承认/冷战/日内瓦",
     "org": "中国/苏联/美国政府—外交/援助"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "中国/苏联/美国政府—外交/援助",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "中国/苏联/美国政府—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.drv1954.geneva"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "中苏美—援助/承认/冷战。",
    "alliances": [
     "actor.20c.drv1954.drv（中苏，条件性）",
     "actor.20c.drv1954.south（美国，条件性）"
    ],
    "rivals": [
     "actor.20c.drv1954.patrons（彼此，条件性）"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.drv1954.patrons",
      "statement": "中国/苏联/美国—援助/承认/冷战—日内瓦/停火/分界",
      "evidence_status": "attested",
      "source_refs": [
       "日内瓦文件 1954"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.drv1954.global-movements",
    "name": "1968 全球青年/学生/工人/反战/民权/布拉格之春/第三世界",
    "archetype": [
     "idea_knowledge_actor"
    ],
    "position": {
     "region": "OZ-05",
     "relation_instance_refs": [
      "relation.20c.drv1954.land"
     ],
     "identity": "1968 全球运动—青年/学生/工人/反战/民权/布拉格/第三世界（1968 后续）",
     "org": "学生/青年/工人/反战/民权/第三世界—运动"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "学生/青年/工人/反战/民权/第三世界—运动",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "学生/青年/工人/反战/民权/第三世界—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.drv1954.geneva"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "全球运动—反战/民权/改革。",
    "alliances": [
     "actor.20c.drv1954.peasants",
     "工人/少数群体/被镇压者"
    ],
    "rivals": [
     "秩序/冷战/镇压",
     "各国当局/条件性"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.drv1954.global-movements",
      "statement": "1968 全球青年/学生/工人/反战/民权/布拉格之春/第三世界",
      "evidence_status": "attested",
      "source_refs": [
       "日内瓦文件 1954"
      ]
     }
    ]
   }
  ],
  "relations": [
   {
    "id": "relation.20c.drv1954.land",
    "region_id": "OZ-05",
    "sector": "地主/村社—农民/佃农/工人—租佃/减租/土改/负担",
    "type": "地主/村社~农民/佃农（租佃/减租/条件性）",
    "fields": {
     "possession_control": "土地—地主/村社占有；农民耕作/租佃。",
     "labor_coercion_consent": "佃农/妇女—劳动/地租/减租/抵抗。",
     "surplus_extraction": "地租/税/减租—提取/再分配。",
     "exchange_credit_redistribution": "借贷/粮食/减息—条件性。",
     "membership_exit": "村社/教区/农会成员—条件性。",
     "legitimation_opposition": "地主/国家/越盟/农民—正当性/抵抗。"
    },
    "terms": [
     "关系/制度/身份",
     "资源/劳动/义务"
    ],
    "predominance": {
     "status": "租佃/减租/土改（1954）；土改（1953—56 后续）",
     "basis": "Marr 2013；Chapman 2013。"
    },
    "coexistence": {
     "with": "relation.20c.drv1954.geneva",
     "mode": "并存/交叉"
    },
    "reversal_paths": [
     "减租/土改/农会",
     "租佃/地租/负担—维持",
     "农民分化/迁徙/抵抗"
    ],
    "recent_changes": [
     "1954 租佃/减租/负担；土改/减租（1953—56 后续）。"
    ],
    "sources": [
     "Marr 2013",
     "Chapman 2013"
    ]
   },
   {
    "id": "relation.20c.drv1954.geneva",
    "region_id": "OZ-05",
    "sector": "法国/法军/日内瓦—越南民主共和国/南越/中苏美—停火/分界/选举",
    "type": "法/越盟/南越/中苏美~日内瓦（停火/分界/条件性）",
    "fields": {
     "possession_control": "停火线/分界—临时控制/条件性。",
     "labor_coercion_consent": "南迁/北迁/动员—迁徙/选择/条件性。",
     "surplus_extraction": "援助/军费/资源—条件性。",
     "exchange_credit_redistribution": "援助/贸易/分界—条件性。",
     "membership_exit": "南北归属/选举资格—条件性。",
     "legitimation_opposition": "各方正当性/承认/反对—条件性。"
    },
    "terms": [
     "关系/制度/身份",
     "资源/劳动/义务"
    ],
    "predominance": {
     "status": "停火/临时分界/统一选举（1954）；1956 选举",
     "basis": "日内瓦会议文件 1954；FRUS 1952–54。"
    },
    "coexistence": {
     "with": "relation.20c.drv1954.land",
     "mode": "并存/交叉"
    },
    "reversal_paths": [
     "停火/分界/选举",
     "吴庭艳/南越/美国—拒绝/博弈",
     "继续战争/升级"
    ],
    "recent_changes": [
     "1954 日内瓦—停火/临时分界/统一选举（1956）；法军撤出；中苏美。"
    ],
    "sources": [
     "日内瓦文件 1954",
     "Marr 2013"
    ]
   }
  ],
  "institutions": [
   {
    "id": "institution.20c.drv1954.drvstate",
    "type": "越南民主共和国—劳动党/政府/越盟/军队—土改/动员/行政",
    "carrier": "劳动党/政府/越盟/军队/农会—北/中/南",
    "rules": [
     "越南民主共和国—劳动党/政府/越盟—土改/减租/动员/行政；农民/佃农/妇女/少数民族/天主教徒。",
     "日内瓦—停火/临时分界/统一选举；南越/吴庭艳/美国/中苏—回应；1956 选举为后续。"
    ],
    "resources": [
     "劳动党/政府/越盟/军队/农会/村社/报刊",
     "农民/佃农/工人/妇女/少数民族"
    ],
    "venue_refs": [
     "venue.20c.drv1954.hanoi",
     "venue.20c.drv1954.geneva"
    ],
    "creation_conditions": [
     "fact.20c.drv1954.drv-state"
    ],
    "evidence": [
     {
      "id": "ev.institution.20c.drv1954.drvstate",
      "statement": "1954 越南民主共和国—劳动党/政府/越盟—土改/动员/行政。",
      "evidence_status": "attested",
      "source_refs": [
       "日内瓦文件 1954"
      ]
     }
    ],
    "lifecycle": {
     "capture": [
      {
       "trigger": "越南民主共和国—劳动党/政府/越盟—土改/减租/动员/行政；农民/佃农/妇女/少数民族/天主教徒。",
       "who_benefits": "统治/组织/上层",
       "who_bears": "民众/基层/被排除者",
       "evidence": "日内瓦文件 1954",
       "consequence": "制度/关系/代价并存。"
      }
     ],
     "co_optation": [],
     "reinterpretation": [],
     "corruption": []
    },
    "notes": "非“单一铁板/已完成”；有派别/代价/争议。"
   }
  ],
  "venues": [
   {
    "id": "venue.20c.drv1954.geneva",
    "name": "日内瓦—1954 会议—法/越盟/越南国/中苏美英—停火/分界/选举",
    "who_enters": [
     "法国/法军/越盟/越南民主共和国/越南国/中苏美英",
     "记者/观察员/非政府组织/条件性"
    ],
    "procedure": [
     "停火/临时分界/统一选举（1956）/法军撤出（1954.7；后续）",
     "谈判/协议/联合委员会/监督"
    ],
    "veto_points": [
     "法国/美国/越盟/中苏",
     "南越/吴庭艳/条件性",
     "冷战/条件性"
    ],
    "scope": "日内瓦—停火/分界/选举/撤出；1954",
    "records_leakage": {
     "records": "日内瓦会议文件 1954/FRUS/报刊/研究",
     "leakage": "农民/妇女/天主教徒/山地社群多无直接记录；经后世研究重构"
    },
    "active_when": [
     "入场即具（1954）"
    ],
    "evidence": [
     {
      "id": "ev.venue.20c.drv1954.geneva",
      "statement": "1954.7 日内瓦—停火/临时分界/统一选举；法军撤出；中苏美。",
      "evidence_status": "attested",
      "source_refs": [
       "日内瓦文件 1954"
      ]
     }
    ],
    "notes": "非“和平必然/分界永久/西方恩赐”。"
   },
   {
    "id": "venue.20c.drv1954.hanoi",
    "name": "河内—劳动党/政府/越盟—土改/动员/行政（1954）",
    "who_enters": [
     "胡志明/劳动党/越盟/政府/军队",
     "农民/佃农/工人/妇女/天主教徒/少数民族"
    ],
    "procedure": [
     "土改/减租/减息/动员/行政（1953—56 后续）",
     "统一选举/停火/分界/谈判"
    ],
    "veto_points": [
     "劳动党/越盟",
     "法国/南越/美国/条件性",
     "地主/天主教徒/农民/条件性"
    ],
    "scope": "河内—劳动党/政府/越盟/土改/动员；1954",
    "records_leakage": {
     "records": "越南劳动党/越盟文献/报刊/研究",
     "leakage": "农民/妇女/天主教徒/少数民族多无直接记录；经后世研究重构"
    },
    "active_when": [
     "入场即具（1954）"
    ],
    "evidence": [
     {
      "id": "ev.venue.20c.drv1954.hanoi",
      "statement": "1954 河内—劳动党/政府/越盟—土改/动员/行政；多行动者。",
      "evidence_status": "attested",
      "source_refs": [
       "日内瓦文件 1954"
      ]
     }
    ],
    "notes": "非“单一铁板/已完成”。"
   }
  ],
  "traditions": [
   {
    "id": "tradition.20c.drv1954.vietnam-nation",
    "local_name": "越南—独立—统一—村社/民族传统（1945—1954）",
    "category": "philosophy",
    "provenance": {
     "period": "1945—1954（越南民主共和国/独立/统一；本席入局 1954）",
     "era_band": "EXT20",
     "year_start": 1945,
     "year_end": 1954,
     "region": "OZ-05"
    },
    "texts": {
     "oral": [
      "越南—独立—统一—村社/民族传统（1945—1954）（口传/仪式/条件性）"
     ],
     "written": [
      "日内瓦文件 1954"
     ]
    },
    "symbols": [
     "独立/统一/同文同种/村社"
    ],
    "concepts": [
     "term.modern.nationalism",
     "term.early.minben",
     "越南独立/统一/村社/民族"
    ],
    "carriers": [
     "胡志明/劳动党/越盟/农民/工人/妇女/知识分子"
    ],
    "institutions": [
     {
      "name": "越南—组织"
     }
    ],
    "status": {
     "state": "1945—1954 越南独立/统一/村社；1954 日内瓦/分界/土改；1956/1965/1975。",
     "evidence": "日内瓦文件 1954。"
    },
    "reinterpretation_evidence": [
     "后世/研究重释独立/统一/村社/分界。"
    ],
    "translation_chain": [],
    "sources": [
     "Marr 2013",
     "Duiker 2000"
    ],
    "linked_currents": [
     "current.20c.drv1954.vietminh"
    ],
    "misreadings": [
     "单一民族/必然统一/苏联或中国傀儡读法"
    ],
    "reachability": {
     "rarity": "common",
     "basis": "1954 年入场即具",
     "path": "seat.20c.southeast-asia.drv-1954 1954 初始传统",
     "seat_refs": [
      "seat.20c.southeast-asia.drv-1954"
     ],
     "year_window": [
      1954,
      2000
     ]
    }
   },
   {
    "id": "tradition.20c.drv1954.catholic",
    "local_name": "天主教—教区—信仰—南北迁徙（1954—1955）",
    "category": "religion",
    "provenance": {
     "period": "1900s—1955（天主教教区/教徒/南北迁徙；本席入局 1954）",
     "era_band": "EXT20",
     "year_start": 1900,
     "year_end": 1954,
     "region": "OZ-05"
    },
    "texts": {
     "oral": [
      "天主教—教区—信仰—南北迁徙（1954—1955）（口传/仪式/条件性）"
     ],
     "written": [
      "日内瓦文件 1954"
     ]
    },
    "symbols": [
     "十字架/教区/圣像/迁徙"
    ],
    "concepts": [
     "term.early.customary-law",
     "term.early.reciprocity",
     "天主教/教区/信仰/迁徙"
    ],
    "carriers": [
     "天主教徒/教区/神职人员/南北信众"
    ],
    "institutions": [
     {
      "name": "天主教—组织"
     }
    ],
    "status": {
     "state": "1900s—1954 天主教/教区/信仰；1954—55 南北迁徙。",
     "evidence": "日内瓦文件 1954。"
    },
    "reinterpretation_evidence": [
     "后世/研究重释天主教/迁徙/信仰/政治。"
    ],
    "translation_chain": [],
    "sources": [
     "Chapman 2013",
     "Taylor 2013"
    ],
    "linked_currents": [
     "current.20c.drv1954.southstate"
    ],
    "misreadings": [
     "单一反共/统一/被动读法"
    ],
    "reachability": {
     "rarity": "common",
     "basis": "1954 年入场即具",
     "path": "seat.20c.southeast-asia.drv-1954 1954 初始传统",
     "seat_refs": [
      "seat.20c.southeast-asia.drv-1954"
     ],
     "year_window": [
      1954,
      2000
     ]
    }
   }
  ],
  "currents": [
   {
    "id": "current.20c.drv1954.vietminh",
    "context": {
     "region": "OZ-05",
     "era": "20c",
     "year": 1954,
     "band_id": "EXT20",
     "seat": "seat.20c.southeast-asia.drv-1954",
     "society": "1954 越南—劳动党/越盟/胡志明/农民/工人/妇女/天主教徒/少数民族",
     "conditions": [
      "fact.20c.drv1954.drv-state",
      "fact.20c.drv1954.land"
     ],
     "carriers": [
      "actor.20c.drv1954.drv",
      "actor.20c.drv1954.peasants"
     ]
    },
    "local_name": "抗战—独立—土改—越南民主共和国（1954）",
    "gloss": "抗战—独立—土改—越南民主共和国（1954）；入场即具。",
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
      "tradition.20c.drv1954.vietnam-nation"
     ],
     "concept_refs": [
      "term.modern.nationalism",
      "term.early.minben"
     ],
     "text_refs": [
      "日内瓦文件 1954"
     ],
     "formation_schema_ref": "",
     "triggering_facts": [
      "fact.20c.drv1954.drv-state",
      "fact.20c.drv1954.land"
     ]
    },
    "linked_traditions": [
     "tradition.20c.drv1954.vietnam-nation"
    ],
    "interface_hooks": [],
    "carriers": [
     "actor.20c.drv1954.drv",
     "actor.20c.drv1954.peasants"
    ],
    "organizations": [],
    "institutions": [],
    "channels": [],
    "patrons": [],
    "actions": [
     {
      "name": "土改/减租/动员/统一选举"
     }
    ],
    "texts_slogans": [
     "独立/统一/抗战/土改/减租"
    ],
    "stance_to": {
     "relation": "地主/村社—农民/佃农/工人—租佃/减租/土改/负担",
     "goal": "支持“抗战—独立—土改—越南民主共和国（1954）”",
     "policy": ""
    },
    "allies": [
     {
      "name": "actor.20c.drv1954.peasants"
     },
     {
      "name": "actor.20c.drv1954.patrons（中苏，条件性）"
     }
    ],
    "opponents": [
     {
      "name": "actor.20c.drv1954.france"
     },
     {
      "name": "actor.20c.drv1954.south"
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
    "factions": [],
    "recent_evidence": [
     "入场即具。"
    ],
    "appears_if": [
     "fact.20c.drv1954.drv-state",
     "fact.20c.drv1954.land"
    ],
    "cannot_if": [],
    "status": {
     "state": "在行（1954）；后续为条件。",
     "evidence": "Marr 2013；Duiker 2000"
    },
    "sources": [
     {
      "label": "Marr 2013；Duiker 2000",
      "type": "secondary",
      "note": "多视角。"
     }
    ],
    "reachability": {
     "rarity": "common",
     "basis": "1954 年入场即具",
     "path": "seat.20c.southeast-asia.drv-1954 1954 初始思潮",
     "seat_refs": [
      "seat.20c.southeast-asia.drv-1954"
     ],
     "year_window": [
      1954,
      2000
     ]
    }
   },
   {
    "id": "current.20c.drv1954.southstate",
    "context": {
     "region": "OZ-05",
     "era": "20c",
     "year": 1954,
     "band_id": "EXT20",
     "seat": "seat.20c.southeast-asia.drv-1954",
     "society": "1954 南越—保大/吴庭艳/天主教/地主/城市/农民",
     "conditions": [
      "fact.20c.drv1954.south-state"
     ],
     "carriers": [
      "actor.20c.drv1954.south",
      "actor.20c.drv1954.catholics"
     ]
    },
    "local_name": "南越国家—吴庭艳—反共—土地/天主教（1954）",
    "gloss": "南越国家—吴庭艳—反共—土地/天主教（1954）；入场即具。",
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
      "tradition.20c.drv1954.catholic"
     ],
     "concept_refs": [
      "term.early.customary-law",
      "term.modern.nationalism"
     ],
     "text_refs": [
      "日内瓦文件 1954"
     ],
     "formation_schema_ref": "",
     "triggering_facts": [
      "fact.20c.drv1954.south-state"
     ]
    },
    "linked_traditions": [
     "tradition.20c.drv1954.catholic"
    ],
    "interface_hooks": [],
    "carriers": [
     "actor.20c.drv1954.south",
     "actor.20c.drv1954.catholics"
    ],
    "organizations": [],
    "institutions": [],
    "channels": [],
    "patrons": [],
    "actions": [
     {
      "name": "国家建设/反共/土地/安置"
     }
    ],
    "texts_slogans": [
     "国家/反共/土地/天主教/安全"
    ],
    "stance_to": {
     "relation": "地主/村社—农民/佃农/工人—租佃/减租/土改/负担",
     "goal": "支持“南越国家—吴庭艳—反共—土地/天主教（1954）”",
     "policy": ""
    },
    "allies": [
     {
      "name": "actor.20c.drv1954.patrons（美国，条件性）"
     },
     {
      "name": "actor.20c.drv1954.catholics"
     }
    ],
    "opponents": [
     {
      "name": "actor.20c.drv1954.drv"
     },
     {
      "name": "actor.20c.drv1954.peasants"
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
    "factions": [],
    "recent_evidence": [
     "入场即具。"
    ],
    "appears_if": [
     "fact.20c.drv1954.south-state"
    ],
    "cannot_if": [],
    "status": {
     "state": "在行（1954）；后续为条件。",
     "evidence": "Chapman 2013；Taylor 2013"
    },
    "sources": [
     {
      "label": "Chapman 2013；Taylor 2013",
      "type": "secondary",
      "note": "多视角。"
     }
    ],
    "reachability": {
     "rarity": "common",
     "basis": "1954 年入场即具",
     "path": "seat.20c.southeast-asia.drv-1954 1954 初始思潮",
     "seat_refs": [
      "seat.20c.southeast-asia.drv-1954"
     ],
     "year_window": [
      1954,
      2000
     ]
    }
   },
   {
    "id": "current.20c.drv1954.geneva",
    "context": {
     "region": "OZ-05",
     "era": "20c",
     "year": 1954,
     "band_id": "EXT20",
     "seat": "seat.20c.southeast-asia.drv-1954",
     "society": "1954 日内瓦—法/越盟/南越/中苏美英/越南",
     "conditions": [
      "fact.20c.drv1954.geneva"
     ],
     "carriers": [
      "actor.20c.drv1954.france",
      "actor.20c.drv1954.drv",
      "actor.20c.drv1954.south"
     ]
    },
    "local_name": "日内瓦—停火—分界—统一选举（1954）",
    "gloss": "日内瓦—停火—分界—统一选举（1954）；入场即具。",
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
      "tradition.20c.drv1954.vietnam-nation"
     ],
     "concept_refs": [
      "term.early.reciprocity",
      "term.modern.nationalism"
     ],
     "text_refs": [
      "日内瓦文件 1954"
     ],
     "formation_schema_ref": "",
     "triggering_facts": [
      "fact.20c.drv1954.geneva"
     ]
    },
    "linked_traditions": [
     "tradition.20c.drv1954.vietnam-nation"
    ],
    "interface_hooks": [],
    "carriers": [
     "actor.20c.drv1954.france",
     "actor.20c.drv1954.drv",
     "actor.20c.drv1954.south"
    ],
    "organizations": [],
    "institutions": [],
    "channels": [],
    "patrons": [],
    "actions": [
     {
      "name": "停火/分界/选举监督/谈判"
     }
    ],
    "texts_slogans": [
     "停火/分界/统一选举（1956）/撤出"
    ],
    "stance_to": {
     "relation": "地主/村社—农民/佃农/工人—租佃/减租/土改/负担",
     "goal": "支持“日内瓦—停火—分界—统一选举（1954）”",
     "policy": ""
    },
    "allies": [
     {
      "name": "actor.20c.drv1954.france"
     },
     {
      "name": "actor.20c.drv1954.drv"
     }
    ],
    "opponents": [
     {
      "name": "actor.20c.drv1954.south"
     },
     {
      "name": "actor.20c.drv1954.patrons"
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
    "factions": [],
    "recent_evidence": [
     "入场即具。"
    ],
    "appears_if": [
     "fact.20c.drv1954.geneva"
    ],
    "cannot_if": [],
    "status": {
     "state": "在行（1954）；后续为条件。",
     "evidence": "日内瓦文件 1954；Marr 2013"
    },
    "sources": [
     {
      "label": "日内瓦文件 1954；Marr 2013",
      "type": "secondary",
      "note": "多视角。"
     }
    ],
    "reachability": {
     "rarity": "common",
     "basis": "1954 年入场即具",
     "path": "seat.20c.southeast-asia.drv-1954 1954 初始思潮",
     "seat_refs": [
      "seat.20c.southeast-asia.drv-1954"
     ],
     "year_window": [
      1954,
      2000
     ]
    }
   }
  ],
  "programs": [
   {
    "program_id": "program.20c.drv1954.drv-construction",
    "emic_name": "劳动党—越盟—土改—独立—统一（1954）",
    "gloss": "劳动党—越盟—土改—独立—统一（1954）；条件性。",
    "source_current_refs": [
     "current.20c.drv1954.vietminh"
    ],
    "tradition_refs": [
     "tradition.20c.drv1954.vietnam-nation"
    ],
    "concept_refs": [
     "term.modern.nationalism",
     "term.early.minben"
    ],
    "diagnosis": "劳动党—越盟—土改—独立—统一（1954）：多行动者/条件性/代价/争议。",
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
       "fact.20c.drv1954.drv-state"
      ],
      "note": "条件性。"
     }
    ],
    "timetable": {
     "order": [
      "1954 入场"
     ],
     "horizons": [
      {
       "year": 1954,
       "note": "入场"
      }
     ],
     "note": "条件性。"
    },
    "supporters": [
     {
      "name": "actor.20c.drv1954.drv"
     },
     {
      "name": "actor.20c.drv1954.peasants"
     }
    ],
    "bearers": [
     "actor.20c.drv1954.drv",
     "农民/妇女/少数民族"
    ],
    "organizations": [],
    "patrons": [],
    "beneficiaries": [
     "支持群体"
    ],
    "burden_bearers": [
     "民众/基层"
    ],
    "opponents": [
     {
      "name": "actor.20c.drv1954.france"
     },
     {
      "name": "actor.20c.drv1954.south"
     }
    ],
    "rivals": [],
    "relations_to_RGP": {
     "R": [
      "relation.20c.drv1954.land",
      "relation.20c.drv1954.geneva"
     ],
     "G": [
      "goal.20c.drv1954.vietnam"
     ],
     "P": [
      "policy.20c.drv1954.land-reform",
      "policy.20c.drv1954.general-election"
     ]
    },
    "conditions": {
     "appears_if": [
      "fact.20c.drv1954.drv-state"
     ],
     "cannot_if": [],
     "note": "入场即具；条件性/后续。"
    },
    "evidence_refs": [
     "ev.program.20c.drv1954.drv-construction",
     "ev.actor.20c.drv1954.drv"
    ],
    "parent_refs": [],
    "split_refs": [],
    "merge_refs": [],
    "status": "organized",
    "provenance": {
     "period": "1954—（本席入局 1954）",
     "era_band": "EXT20",
     "year_start": 1954,
     "year_end": 2000,
     "region": "OZ-05"
    },
    "interface_hooks": [],
    "notes": "条件性。"
   },
   {
    "program_id": "program.20c.drv1954.south-state",
    "emic_name": "南越—吴庭艳—国家—反共—土地（1954）",
    "gloss": "南越—吴庭艳—国家—反共—土地（1954）；条件性。",
    "source_current_refs": [
     "current.20c.drv1954.southstate"
    ],
    "tradition_refs": [
     "tradition.20c.drv1954.catholic"
    ],
    "concept_refs": [
     "term.early.customary-law",
     "term.modern.nationalism"
    ],
    "diagnosis": "南越—吴庭艳—国家—反共—土地（1954）：多行动者/条件性/代价/争议。",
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
       "fact.20c.drv1954.south-state"
      ],
      "note": "条件性。"
     }
    ],
    "timetable": {
     "order": [
      "1954 入场"
     ],
     "horizons": [
      {
       "year": 1954,
       "note": "入场"
      }
     ],
     "note": "条件性。"
    },
    "supporters": [
     {
      "name": "actor.20c.drv1954.south"
     },
     {
      "name": "actor.20c.drv1954.catholics"
     }
    ],
    "bearers": [
     "actor.20c.drv1954.south",
     "地主/城市/天主教徒"
    ],
    "organizations": [],
    "patrons": [],
    "beneficiaries": [
     "支持群体"
    ],
    "burden_bearers": [
     "民众/基层"
    ],
    "opponents": [
     {
      "name": "actor.20c.drv1954.drv"
     },
     {
      "name": "actor.20c.drv1954.peasants"
     }
    ],
    "rivals": [],
    "relations_to_RGP": {
     "R": [
      "relation.20c.drv1954.land",
      "relation.20c.drv1954.geneva"
     ],
     "G": [
      "goal.20c.drv1954.vietnam"
     ],
     "P": [
      "policy.20c.drv1954.south-land"
     ]
    },
    "conditions": {
     "appears_if": [
      "fact.20c.drv1954.south-state"
     ],
     "cannot_if": [],
     "note": "入场即具；条件性/后续。"
    },
    "evidence_refs": [
     "ev.program.20c.drv1954.south-state",
     "ev.actor.20c.drv1954.drv"
    ],
    "parent_refs": [],
    "split_refs": [],
    "merge_refs": [],
    "status": "organized",
    "provenance": {
     "period": "1954—（本席入局 1954）",
     "era_band": "EXT20",
     "year_start": 1954,
     "year_end": 2000,
     "region": "OZ-05"
    },
    "interface_hooks": [],
    "notes": "条件性。"
   },
   {
    "program_id": "program.20c.drv1954.geneva-order",
    "emic_name": "日内瓦—法/越盟/南越—停火/分界/统一选举（1954）",
    "gloss": "日内瓦—法/越盟/南越—停火/分界/统一选举（1954）；条件性。",
    "source_current_refs": [
     "current.20c.drv1954.geneva"
    ],
    "tradition_refs": [
     "tradition.20c.drv1954.vietnam-nation"
    ],
    "concept_refs": [
     "term.early.reciprocity",
     "term.modern.nationalism"
    ],
    "diagnosis": "日内瓦—法/越盟/南越—停火/分界/统一选举（1954）：多行动者/条件性/代价/争议。",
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
       "fact.20c.drv1954.geneva"
      ],
      "note": "条件性。"
     }
    ],
    "timetable": {
     "order": [
      "1954 入场"
     ],
     "horizons": [
      {
       "year": 1954,
       "note": "入场"
      }
     ],
     "note": "条件性。"
    },
    "supporters": [
     {
      "name": "actor.20c.drv1954.france"
     },
     {
      "name": "actor.20c.drv1954.drv"
     }
    ],
    "bearers": [
     "actor.20c.drv1954.france",
     "法/越盟/南越/中苏美"
    ],
    "organizations": [],
    "patrons": [],
    "beneficiaries": [
     "支持群体"
    ],
    "burden_bearers": [
     "民众/基层"
    ],
    "opponents": [
     {
      "name": "actor.20c.drv1954.south"
     },
     {
      "name": "actor.20c.drv1954.patrons"
     }
    ],
    "rivals": [],
    "relations_to_RGP": {
     "R": [
      "relation.20c.drv1954.land",
      "relation.20c.drv1954.geneva"
     ],
     "G": [
      "goal.20c.drv1954.vietnam"
     ],
     "P": [
      "policy.20c.drv1954.ceasefire-framework"
     ]
    },
    "conditions": {
     "appears_if": [
      "fact.20c.drv1954.geneva"
     ],
     "cannot_if": [],
     "note": "入场即具；条件性/后续。"
    },
    "evidence_refs": [
     "ev.program.20c.drv1954.geneva-order",
     "ev.actor.20c.drv1954.drv"
    ],
    "parent_refs": [],
    "split_refs": [],
    "merge_refs": [],
    "status": "organized",
    "provenance": {
     "period": "1954—（本席入局 1954）",
     "era_band": "EXT20",
     "year_start": 1954,
     "year_end": 2000,
     "region": "OZ-05"
    },
    "interface_hooks": [],
    "notes": "条件性。"
   }
  ],
  "goalClusters": [
   {
    "id": "goal.20c.drv1954.vietnam",
    "seat_ref": "seat.20c.southeast-asia.drv-1954",
    "statement": "1954 年：以劳动党/越盟—土改/减租/动员/统一选举回应土地/独立/分界；以南越—土地/安置/反共回应。",
    "genealogy": {
     "program_refs": [
      "program.20c.drv1954.drv-construction",
      "program.20c.drv1954.south-state",
      "program.20c.drv1954.geneva-order"
     ],
     "current_refs": [
      "current.20c.drv1954.vietminh",
      "current.20c.drv1954.southstate",
      "current.20c.drv1954.geneva"
     ],
     "tradition_refs": [
      "tradition.20c.drv1954.vietnam-nation",
      "tradition.20c.drv1954.catholic"
     ],
     "coalition_interests": [],
     "dependencies": [],
     "external_pressures": [],
     "path_dependencies": [],
     "historical_commitments": []
    },
    "supporters": [
     {
      "name": "actor.20c.drv1954.drv"
     },
     {
      "name": "actor.20c.drv1954.peasants"
     },
     {
      "name": "actor.20c.drv1954.south"
     },
     {
      "name": "actor.20c.drv1954.france"
     }
    ],
    "payers": [
     {
      "name": "农民/佃农/妇女/天主教徒/山地社群/城市贫民"
     }
    ],
    "opponents": [
     {
      "name": "actor.20c.drv1954.france"
     },
     {
      "name": "actor.20c.drv1954.south"
     },
     {
      "name": "actor.20c.drv1954.drv"
     },
     {
      "name": "actor.20c.drv1954.patrons"
     }
    ],
    "promise": "以土改/减租/统一选举/停火/土地回应农民/南越/法/日内瓦诉求。",
    "criteria": [
     {
      "criterion": "日内瓦停火/分界/统一选举/土改是否推进",
      "test": [
       "fact.20c.drv1954.geneva",
       "fact.20c.drv1954.drv-state",
       "fact.20c.drv1954.south-state",
       "fact.20c.drv1954.land"
      ]
     },
     {
      "criterion": "1956 选举取消/1965 美军/1975 统一",
      "test": [
       "fact.20c.drv1954.later.elections-cancelled-1956",
       "fact.20c.drv1954.later.us-troops-1965",
       "fact.20c.drv1954.later.reunification-1975"
      ]
     }
    ],
    "horizon": "1954—（奠边府/日内瓦/停火/临时分界/统一选举 1956/土改）；1956 取消/1965 美军/1975 统一为后续",
    "tensions": [
     "法国/法军 vs 劳动党/越盟—停火/撤出/统一；殖民与冷战并写",
     "地主 vs 农民/佃农—租佃/减租/土改；南越国家 vs 越盟—反共/土地/安全"
    ],
    "test_state": "untested",
    "reinterpretation_options": [
     "“日内瓦/停火/分界/统一选举”可被法/越盟/南越/中苏美/后世研究重释（和平/分界永久/选举/冷战）；反对“单一定性”。"
    ],
    "deviation_cost": {
     "coalition": "支持/合作受损",
     "current": "正当性/信任受损",
     "note": "不必为固定惩罚数值。"
    },
    "evidence": [
     {
      "id": "ev.goal.20c.drv1954.vietnam",
      "statement": "1954 年：以劳动党/越盟—土改/减租/动员/统一选举回应土地/独立/分界；以南越—土地/安置/反共回应。",
      "evidence_status": "attested",
      "source_refs": [
       "日内瓦文件 1954",
       "Marr 2013",
       "Duiker 2000",
       "Chapman 2013",
       "Taylor 2013"
      ]
     }
    ],
    "notes": "入口目标；后续为条件。"
   }
  ],
  "policyTemplates": [
   {
    "id": "policy.20c.drv1954.ceasefire-framework",
    "domain": "foreign",
    "name": "日内瓦停火—分界/统一选举框架（1954 在行）",
    "proposed_by": [
     "actor.20c.drv1954.france"
    ],
    "forum_requirements": [
     "venue.20c.drv1954.geneva"
    ],
    "vetoes": [],
    "executors": [
     "actor.20c.drv1954.france"
    ],
    "clauses": [
     "日内瓦停火/临时分界/统一选举（1956）/法军撤出—法/越盟/南越/中苏美；殖民与冷战并写。。",
     "承担者：法军/越盟/南越/农民/天主教徒/妇女/山地社群—停火/分界/迁徙/不确定。。"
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
     "fact.20c.drv1954.geneva"
    ],
    "if_no_action": "不维持日内瓦停火/分界/选举：战事/分界/迁徙/冷战延续。",
    "reversibility": "中等；可调整/后续。",
    "variants": [
     "1954 日内瓦停火/分界（入口）"
    ],
    "cross_context_examples": [
     {
      "context": "日内瓦停火—分界/统一选举框架（1954 在行）",
      "outcome": "日内瓦停火/临时分界/统一选举（1956）/法军撤出—法/越盟/南越/中苏美。",
      "outcome_class": "A（条件具备）",
      "sources": [
       "日内瓦文件 1954",
       "Marr 2013"
      ]
     }
    ],
    "effect_hooks": [
     {
      "hook": "add_policy_clause",
      "params": {
       "clause_ref": "clause.policy.20c.drv1954.ceasefire-framework"
      }
     }
    ],
    "interface_hooks": [],
    "applies_if": {
     "regions": [
      "OZ-05"
     ],
     "era_bands": [
      "EXT20"
     ],
     "years": [
      1954,
      1960
     ],
     "facts": [
      "fact.20c.drv1954.geneva"
     ],
     "note": "入口可提（1954）。"
    },
    "execution": {
     "executor": "actor.20c.drv1954.france",
     "requires": [],
     "delayYears": 0,
     "durationYears": 5,
     "flows": [
      {
       "region": "OZ-05",
       "register": "drv1954_rice",
       "op": "add",
       "value": 5,
       "unit": "万吨（稻米，示意估算）",
       "note": "条件性/示意估算；非固定加成。"
      }
     ]
    },
    "sources": [
     "日内瓦文件 1954",
     "Marr 2013"
    ],
    "notes": "在行框架模板。"
   },
   {
    "id": "policy.20c.drv1954.land-reform",
    "domain": "land",
    "name": "土改—减租/减息/农会（1954 方向）",
    "proposed_by": [
     "actor.20c.drv1954.drv"
    ],
    "forum_requirements": [
     "venue.20c.drv1954.hanoi"
    ],
    "vetoes": [
     "地主/天主教徒/南越/条件性",
     "劳动党内部/条件性"
    ],
    "executors": [
     "actor.20c.drv1954.drv",
     "actor.20c.drv1954.peasants"
    ],
    "clauses": [
     "以土改/减租/减息/农会/动员—劳动党/越盟/胡志明/农民/佃农/妇女；土改（1953—56 后续）。。",
     "承担者：地主/村社上层/天主教徒—土地/抵抗/迁徙；农民/佃农/妇女—参与/代价。。"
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
     "fact.20c.drv1954.drv-state",
     "fact.20c.drv1954.land"
    ],
    "if_no_action": "不推进土改/减租/农会：地主/租佃/负担延续。",
    "reversibility": "中等；可调整/后续。",
    "variants": [
     "1954 土改/减租方向（入口）"
    ],
    "cross_context_examples": [
     {
      "context": "土改—减租/减息/农会（1954 方向）",
      "outcome": "以土改/减租/减息/农会/动员—劳动党/越盟/胡志明/农民/佃农/妇女。",
      "outcome_class": "A（条件具备）",
      "sources": [
       "Marr 2013",
       "Chapman 2013"
      ]
     }
    ],
    "effect_hooks": [
     {
      "hook": "add_policy_clause",
      "params": {
       "clause_ref": "clause.policy.20c.drv1954.land-reform"
      }
     }
    ],
    "interface_hooks": [],
    "applies_if": {
     "regions": [
      "OZ-05"
     ],
     "era_bands": [
      "EXT20"
     ],
     "years": [
      1954,
      1962
     ],
     "facts": [
      "fact.20c.drv1954.drv-state",
      "fact.20c.drv1954.land"
     ],
     "note": "入口可提（1954）。"
    },
    "execution": {
     "executor": "actor.20c.drv1954.drv",
     "requires": [],
     "delayYears": 0,
     "durationYears": 5,
     "flows": [
      {
       "region": "OZ-05",
       "register": "drv1954_land",
       "op": "add",
       "value": 120,
       "unit": "万亩（耕地/土改，示意估算）",
       "note": "条件性/示意估算；非固定加成。"
      }
     ]
    },
    "sources": [
     "Marr 2013",
     "Chapman 2013"
    ],
    "notes": "在行框架模板。"
   },
   {
    "id": "policy.20c.drv1954.general-election",
    "domain": "membership",
    "name": "统一选举—1956 协商/监督（1954 方向）",
    "proposed_by": [
     "actor.20c.drv1954.drv"
    ],
    "forum_requirements": [
     "venue.20c.drv1954.geneva"
    ],
    "vetoes": [
     "南越/吴庭艳/条件性",
     "美国/条件性"
    ],
    "executors": [
     "actor.20c.drv1954.drv",
     "actor.20c.drv1954.france"
    ],
    "clauses": [
     "以日内瓦统一选举（1956）/协商/监督/分界—劳动党/越盟/法/南越/中苏美；1956 选举取消。。",
     "承担者：南北民众/农民/天主教徒/妇女—分界/迁徙/不确定/动员；法/越盟/南越/中苏美—谈判/监督。。"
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
     "fact.20c.drv1954.geneva"
    ],
    "if_no_action": "不推进统一选举/协商：分界/冷战/南北对立延续。",
    "reversibility": "中等；可调整/后续。",
    "variants": [
     "1954 统一选举方向（入口）"
    ],
    "cross_context_examples": [
     {
      "context": "统一选举—1956 协商/监督（1954 方向）",
      "outcome": "以日内瓦统一选举（1956）/协商/监督/分界—劳动党/越盟/法/南越/中苏美。",
      "outcome_class": "A（条件具备）",
      "sources": [
       "日内瓦文件 1954",
       "Chapman 2013"
      ]
     }
    ],
    "effect_hooks": [
     {
      "hook": "add_policy_clause",
      "params": {
       "clause_ref": "clause.policy.20c.drv1954.general-election"
      }
     }
    ],
    "interface_hooks": [],
    "applies_if": {
     "regions": [
      "OZ-05"
     ],
     "era_bands": [
      "EXT20"
     ],
     "years": [
      1954,
      1958
     ],
     "facts": [
      "fact.20c.drv1954.geneva"
     ],
     "note": "入口可提（1954）。"
    },
    "execution": {
     "executor": "actor.20c.drv1954.drv",
     "requires": [],
     "delayYears": 0,
     "durationYears": 5,
     "flows": [
      {
       "region": "OZ-05",
       "register": "drv1954_rice",
       "op": "add",
       "value": 20,
       "unit": "万吨（稻米，示意估算）",
       "note": "条件性/示意估算；非固定加成。"
      }
     ]
    },
    "sources": [
     "日内瓦文件 1954",
     "Chapman 2013",
     "Nguyen 2012"
    ],
    "notes": "在行框架模板。"
   },
   {
    "id": "policy.20c.drv1954.south-land",
    "domain": "land",
    "name": "南越土地/安置—反共/国家建设（1954 方向）",
    "proposed_by": [
     "actor.20c.drv1954.south"
    ],
    "forum_requirements": [
     "venue.20c.drv1954.hanoi"
    ],
    "vetoes": [
     "越盟/劳动党/条件性",
     "地主/农民/条件性"
    ],
    "executors": [
     "actor.20c.drv1954.south"
    ],
    "clauses": [
     "以南越国家/土地/安置/反共—保大/吴庭艳/天主教/地主/美国；1955 公投/1956 选举。。",
     "承担者：农民/佃农/天主教徒/南迁者—土地/安置/负担；地主/城市/美国—支持/条件性。。"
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
     "fact.20c.drv1954.south-state"
    ],
    "if_no_action": "不推进南越土地/安置/国家建设：农民/佃农/天主教徒/南迁者生计困难。",
    "reversibility": "中等；可调整/后续。",
    "variants": [
     "1954 南越土地/安置（入口）"
    ],
    "cross_context_examples": [
     {
      "context": "南越土地/安置—反共/国家建设（1954 方向）",
      "outcome": "以南越国家/土地/安置/反共—保大/吴庭艳/天主教/地主/美国。",
      "outcome_class": "A（条件具备）",
      "sources": [
       "Chapman 2013",
       "Taylor 2013"
      ]
     }
    ],
    "effect_hooks": [
     {
      "hook": "add_policy_clause",
      "params": {
       "clause_ref": "clause.policy.20c.drv1954.south-land"
      }
     }
    ],
    "interface_hooks": [],
    "applies_if": {
     "regions": [
      "OZ-05"
     ],
     "era_bands": [
      "EXT20"
     ],
     "years": [
      1954,
      1960
     ],
     "facts": [
      "fact.20c.drv1954.south-state"
     ],
     "note": "入口可提（1954）。"
    },
    "execution": {
     "executor": "actor.20c.drv1954.south",
     "requires": [],
     "delayYears": 0,
     "durationYears": 5,
     "flows": [
      {
       "region": "OZ-05",
       "register": "drv1954_rice",
       "op": "add",
       "value": 15,
       "unit": "万吨（稻米，示意估算）",
       "note": "条件性/示意估算；非固定加成。"
      }
     ]
    },
    "sources": [
     "Chapman 2013",
     "Taylor 2013"
    ],
    "notes": "在行框架模板。"
   }
  ],
  "policies": [
   {
    "id": "clause.20c.drv1954.ceasefire-framework",
    "clauseId": "clause.20c.drv1954.ceasefire-framework",
    "policyRef": "policy.20c.drv1954.ceasefire-framework",
    "status": "in_force",
    "inForce": true,
    "enactedYear": 1954,
    "proposedBy": "actor.20c.drv1954.france",
    "forum": "venue.20c.drv1954.geneva",
    "executors": [
     "actor.20c.drv1954.france"
    ],
    "program_refs": [
     "program.20c.drv1954.geneva-order"
    ],
    "evidence_refs": [
     "ev.clause.20c.drv1954.ceasefire-framework"
    ],
    "text": "1954 日内瓦停火/分界/统一选举框架在行：法/越盟/南越/中苏美；停火/临时分界/选举/撤出；农民/天主教徒/妇女承担/迁徙。",
    "execution": {
     "executor": "actor.20c.drv1954.france",
     "requires": [
      "fact.20c.drv1954.geneva"
     ],
     "delayYears": 0,
     "durationYears": 5,
     "flows": [
      {
       "region": "OZ-05",
       "register": "drv1954_rice",
       "op": "add",
       "value": 5,
       "unit": "万吨（稻米，示意估算）",
       "note": "条件性/示意估算；非固定加成。"
      }
     ]
    },
    "notes": "在行 clause；引用框架模板。"
   }
  ],
  "obligations": [
   {
    "id": "obligation.20c.drv1954.elections",
    "instance": "relation.20c.drv1954.geneva",
    "type": "停火/分界/统一选举/监督—法/越盟/南越/中苏美—民众",
    "terms": "法/越盟/南越/中苏美—停火/分界/统一选举（1956）/监督；农民/天主教徒/妇女/山地社群—分界/迁徙/不确定。",
    "status": "active",
    "addedYear": 1954,
    "executor": "actor.20c.drv1954.drv",
    "execution": {
     "executor": "actor.20c.drv1954.drv",
     "requires": [
      "fact.20c.drv1954.geneva"
     ],
     "delayYears": 0,
     "durationYears": 5,
     "flows": [
      {
       "region": "OZ-05",
       "register": "drv1954_rice",
       "op": "add",
       "value": 10,
       "unit": "万吨（稻米，示意估算）",
       "note": "条件性/示意估算；非固定加成。"
      }
     ]
    },
    "consequence": {
     "note": "拖欠/逃避→分界/冷战/对立/迁徙问题延续；无固定数值。"
    },
    "evidence_refs": [
     "ev.obligation.20c.drv1954.elections"
    ],
    "notes": "义务：日内瓦停火/统一选举；1954 内即具。"
   }
  ],
  "outcomes": [
   {
    "id": "outcome.20c.drv1954.geneva",
    "who_orders": [
     {
      "name": "法/越盟/南越/中苏美—日内瓦/停火/分界"
     }
    ],
    "who_executes": [
     {
      "name": "劳动党/越盟/法/南越/农民/天主教徒"
     }
    ],
    "who_bears": [
     {
      "name": "农民/佃农/妇女/天主教徒/山地社群/城市贫民/南迁者/北迁者"
     }
    ],
    "harms": [
     "战争/停火/分界—伤亡/迁徙/家庭分离/不确定",
     "土改/减租/租佃—地主/农民/天主教徒代价/抵抗",
     "冷战/援助/安全—负担/压制/不确定",
     "评价争议"
    ],
    "magnitude": {
     "basis": "1954 奠边府/日内瓦/停火/分界/土改等无单一确数；伤亡/迁徙/土地统计有争议；本席不写精确数字；以示意/估算标注。",
     "note": "不写具体数字。"
    },
    "distribution": "上层/支持群体—获益/条件性；民众/基层/被排除者—承担/代价。",
    "text_concise": "1954 奠边府/日内瓦/停火/分界—劳动党/越盟/法/南越/中苏美；土改/减租—农民/佃农/天主教徒承担；代价并写。",
    "text_explicit": "1954.5 奠边府；1954.7 日内瓦停火/临时分界/统一选举（1956）；劳动党/越盟/胡志明—土改/减租/动员；法国/法军—撤出/谈判；南越/保大/吴庭艳（1954.6 回国）—国家/反共/土地；农民/佃农/妇女/天主教徒/山地社群—土地/迁徙/代价；中苏美—援助/冷战；1956/1965/1975 为后续；不是“和平必然/分界永久/南方=单一/北方=单一/农民被动/单一罪责”。",
    "mechanism_effects": [
     "emit_consequence",
     "set_flag",
     "change_register"
    ],
    "sources": [
     "日内瓦文件 1954",
     "Marr 2013",
     "Duiker 2000",
     "Chapman 2013",
     "Taylor 2013"
    ],
    "contestation": [
     {
      "note": "1954 日内瓦/分界/土改/吴庭艳/美国/中苏有争议；不同史料立场不同；本席不写单一结论/精确数字。"
     }
    ],
    "memory": {
     "note": "日内瓦文件 1954/FRUS/越南劳动党文献/报刊/回忆录/后世研究（Marr、Duiker、Chapman、Taylor、Nguyen）记 1954 奠边府/日内瓦/土改/分界；农民/妇女/天主教徒/山地社群的经历多经他者记录。"
    },
    "accounting": {
     "counted": [
      "法/越盟/南越/中苏美—停火/分界/选举/谈判",
      "劳动党/越盟—土改/动员"
     ],
     "uncounted": [
      "农民/佃农/妇女/天主教徒/山地社群/城市贫民—土地/迁徙/负担/代价",
      "战争/分裂/被排除者"
     ],
     "note": "上记为内部/对照用；不设总分/善良分/统一胜利/排名。"
    }
   }
  ],
  "facts": [
   {
    "id": "fact.20c.drv1954.dien-bien",
    "region_id": "OZ-05",
    "domain": "奠边府—法军失败（1954.5）",
    "aspect": "合",
    "statement": "1954.5 奠边府—法军/远征军/空军/空降/包围/失败；越盟/武元甲/中国/苏联援助；日内瓦谈判。",
    "evidence": "Marr 2013；Duiker 2000。",
    "carrier": [
     "actor.20c.drv1954.france",
     "actor.20c.drv1954.drv"
    ],
    "constraint": "1954 即具；日内瓦/1956/1965/1975 为后续；条件性/争议。",
    "trend": {
     "direction": "worsening",
     "evidence": "奠边府—法军失败（1954.5）：入场即具/条件性。"
    },
    "valid_from": 1954,
    "valid_to": 2000,
    "sources": [
     "Marr 2013",
     "Duiker 2000"
    ]
   },
   {
    "id": "fact.20c.drv1954.geneva",
    "region_id": "OZ-05",
    "domain": "日内瓦协议—停火/临时分界/统一选举（1954.7）",
    "aspect": "合",
    "statement": "1954.7 日内瓦—停火/临时分界/统一选举（1956）/法军撤出；法/越盟/南越/越南国/中苏美英；南越/美国立场。",
    "evidence": "日内瓦会议文件 1954；FRUS 1952–54。",
    "carrier": [
     "actor.20c.drv1954.france",
     "actor.20c.drv1954.drv"
    ],
    "constraint": "1954 即具；1956 选举/取消/1965/1975 为后续；条件性/争议。",
    "trend": {
     "direction": "stable",
     "evidence": "日内瓦协议—停火/临时分界/统一选举（1954.7）：入场即具/条件性。"
    },
    "valid_from": 1954,
    "valid_to": 2000,
    "sources": [
     "日内瓦文件 1954",
     "Marr 2013"
    ]
   },
   {
    "id": "fact.20c.drv1954.drv-state",
    "region_id": "OZ-05",
    "domain": "越南民主共和国—劳动党/越盟/政府（1954）",
    "aspect": "合",
    "statement": "1954 越南民主共和国—劳动党/越盟/胡志明/武元甲/范文同—土改/减租/动员/统一方向；农民/佃农/妇女/少数民族/天主教徒。",
    "evidence": "Marr 2013；Duiker 2000。",
    "carrier": [
     "actor.20c.drv1954.drv",
     "actor.20c.drv1954.peasants"
    ],
    "constraint": "1954 即具；1956/1965/1975 为后续；条件性/争议。",
    "trend": {
     "direction": "stable",
     "evidence": "越南民主共和国—劳动党/越盟/政府（1954）：入场即具/条件性。"
    },
    "valid_from": 1954,
    "valid_to": 2000,
    "sources": [
     "Marr 2013",
     "Duiker 2000"
    ]
   },
   {
    "id": "fact.20c.drv1954.south-state",
    "region_id": "OZ-05",
    "domain": "南越—保大/吴庭艳回国—国家/反共（1954）",
    "aspect": "合",
    "statement": "1954 南越—保大/阮朝遗绪/吴庭艳（1954.6 回国）/天主教/地主/城市/美国援助—国家/反共/土地/安置；1955 公投/1956 选举为后续。",
    "evidence": "Chapman 2013；Taylor 2013。",
    "carrier": [
     "actor.20c.drv1954.south",
     "actor.20c.drv1954.catholics"
    ],
    "constraint": "1954 即具；1955/1956/1965 为后续；条件性/争议。",
    "trend": {
     "direction": "stable",
     "evidence": "南越—保大/吴庭艳回国—国家/反共（1954）：入场即具/条件性。"
    },
    "valid_from": 1954,
    "valid_to": 2000,
    "sources": [
     "Chapman 2013",
     "Taylor 2013"
    ]
   },
   {
    "id": "fact.20c.drv1954.land",
    "region_id": "OZ-05",
    "domain": "土地/租佃/减租/土改（1953—1956）",
    "aspect": "安",
    "statement": "1954 土地/租佃/地租/减租/减息/土改/农会；地主/村社上层/农民/佃农/妇女/天主教徒/山地社群；土改（1953—56 后续）；多行动者/代价/争议。",
    "evidence": "Marr 2013；Chapman 2013。",
    "carrier": [
     "actor.20c.drv1954.peasants",
     "actor.20c.drv1954.drv"
    ],
    "constraint": "1954 即具；1955—56 土改/1956 选举为后续；条件性/争议。",
    "trend": {
     "direction": "improving",
     "evidence": "土地/租佃/减租/土改（1953—1956）：入场即具/条件性。"
    },
    "valid_from": 1954,
    "valid_to": 2000,
    "sources": [
     "Marr 2013",
     "Chapman 2013"
    ]
   }
  ],
  "registers": [
   {
    "id": "register.drv1954_rice",
    "region": "OZ-05",
    "register": "drv1954_rice",
    "value": 1800,
    "unit": "万吨（稻米，示意估算）",
    "year": 1954,
    "basis": "1954 稻米产量示意；估算口径",
    "note": "登记量；非精确统计/非固定加成。"
   },
   {
    "id": "register.drv1954_land",
    "region": "OZ-05",
    "register": "drv1954_land",
    "value": 0,
    "unit": "万亩（耕地/土改，示意估算）",
    "year": 1954,
    "basis": "1954 土改/耕地面积示意；入口 0；估算口径",
    "note": "登记量；非精确统计/非固定加成。"
   },
   {
    "id": "register.drv1954_movements",
    "region": "OZ-05",
    "register": "drv1954_movements",
    "value": 0,
    "unit": "万人（1968 抗议/参与，示意估算）",
    "year": 1954,
    "basis": "1968 全球抗议/参与示意；入口 0；估算口径",
    "note": "登记量；非精确统计/非固定加成。"
   }
  ],
  "flows": [
   {
    "id": "flow.drv1954_rice",
    "region": "OZ-05",
    "register": "drv1954_rice",
    "op": "add",
    "value": 8,
    "unit": "万吨（稻米，示意估算）",
    "requires": [
     "fact.20c.drv1954.geneva"
    ],
    "startYear": 1955,
    "endYear": 1960,
    "note": "1955—59 稻米年度流量；试点估算，待校准。",
    "evidence_refs": [
     "日内瓦文件 1954"
    ]
   }
  ],
  "nodes": [
   {
    "id": "node.20c.1968",
    "name": "1968 全球抗议与越南战争转折（青年—反战—民权—布拉格之春—第三世界）",
    "summary": "1968 全球青年/学生/工人/反战/民权/布拉格之春/第三世界—抗议/改革/镇压；越南战争转折（春节攻势/反战/停炸/巴黎谈判）；各地差异并写；冲突/骚乱简略；承担者青年/学生/工人/被殖民/少数群体/被镇压者/越南平民。",
    "trigger": {
     "appears_if": [
      {
       "kind": "year",
       "op": "gte",
       "value": 1968
      }
     ],
     "deadlineYears": 2,
     "precursorYears": 1,
     "windowYears": 1,
     "once": true,
     "precursor": [
      "1960s 民权/反战/青年/第三世界—1968 全球抗议/布拉格之春/越南战争转折"
     ]
    },
    "evidence_refs": [
     "1968 全球抗议/越南战争研究（Marr 2013；Taylor 2013；Nguyen 2012）",
     "日内瓦文件 1954"
    ],
    "steps": [
     {
      "id": "step-movements",
      "prompt": "1968 年：青年/学生/工人/反战/民权/布拉格之春/第三世界—抗议扩大，还是秩序/冷战优先？",
      "options": [
       {
        "id": "expand-movements",
        "label": "1968 全球青年/反战/民权/工人/第三世界—扩大抗议/改革（各地差异；条件性）",
        "executor": "actor.20c.drv1954.global-movements",
        "conditions": [],
        "effects": [
         {
          "hook": "change_register",
          "params": {
           "region": "OZ-05",
           "register": "drv1954_movements",
           "op": "add",
           "value": 30,
           "unit": "万人（1968 抗议/参与，示意估算）"
          }
         },
         {
          "hook": "set_flag",
          "params": {
           "key": "drv.node.1968.movements",
           "value": true
          }
         }
        ],
        "H": {
         "who_orders": "1968 全球青年/学生/工人/反战/民权/第三世界—抗议/改革",
         "who_executes": "青年/学生/工人/反战/民权/布拉格/第三世界",
         "who_bears": [
          "青年/学生/工人/被殖民/少数群体/越南平民/被镇压者"
         ],
         "harms": [
          "抗议/骚乱/镇压—伤亡/拘押/失学/家庭分离",
          "越南战争/反战/停炸/巴黎谈判—平民伤亡/迁徙/不确定",
          "各地差异/压制/条件性"
         ],
         "text_concise": "1968 全球青年/反战/民权/工人/第三世界—抗议/改革；青年/学生/工人/被殖民/少数群体/越南平民承担/参与；各地差异/镇压。",
         "text_explicit": "1968 全球青年/学生/工人/反战/民权/布拉格之春/第三世界—扩大抗议/改革：青年/学生/工人/被殖民/少数群体/越南平民/被镇压者参与/承担骚乱/镇压/伤亡/拘押/失学/家庭分离；越南战争/反战/停炸/巴黎谈判；各地差异并写。",
         "mechanism_effects": [
          "change_register",
          "set_flag"
         ]
        }
       },
       {
        "id": "order-first-1968",
        "label": "秩序/冷战优先—治安/镇压/继续战争",
        "executor": "actor.20c.drv1954.patrons",
        "conditions": [],
        "effects": [
         {
          "hook": "set_flag",
          "params": {
           "key": "drv.node.1968.order",
           "value": true
          }
         },
         {
          "hook": "change_register",
          "params": {
           "region": "OZ-05",
           "register": "drv1954_movements",
           "op": "add",
           "value": 8,
           "unit": "万人（1968 抗议/参与，示意估算）"
          }
         }
        ],
        "H": {
         "who_orders": "各国当局/美国/苏联/冷战—秩序/镇压/继续战争",
         "who_executes": "警察/军队/当局/冷战",
         "who_bears": [
          "青年/学生/工人/被殖民/少数群体/越南平民/被镇压者"
         ],
         "harms": [
          "镇压/拘押/伤亡/失学/家庭分离",
          "越南战争/继续战争/升级—平民伤亡/迁徙",
          "冷战/压制/条件性"
         ],
         "text_concise": "1968 秩序/冷战优先—治安/镇压/继续战争；青年/学生/工人/少数群体/越南平民承担镇压/战争代价。",
         "text_explicit": "1968 秩序/冷战优先—治安/镇压/继续战争/升级：各国当局/美国/苏联/冷战；青年/学生/工人/被殖民/少数群体/越南平民/被镇压者承受镇压/拘押/伤亡/失学/家庭分离/战争代价；各地差异。",
         "mechanism_effects": [
          "change_register",
          "set_flag"
         ]
        }
       }
      ],
      "default": "expand-movements"
     },
     {
      "id": "step-vietnam",
      "prompt": "1968 越南战争转折：停炸/巴黎谈判/反战撤出，还是继续战争/升级？",
      "options": [
       {
        "id": "deescalate",
        "label": "停炸/巴黎谈判/反战—谈判解决（1968 后续；条件性）",
        "executor": "actor.20c.drv1954.drv",
        "conditions": [],
        "effects": [
         {
          "hook": "set_flag",
          "params": {
           "key": "drv.node.1968.deescalate",
           "value": true
          }
         },
         {
          "hook": "change_register",
          "params": {
           "region": "OZ-05",
           "register": "drv1954_movements",
           "op": "add",
           "value": 12,
           "unit": "万人（1968 抗议/参与，示意估算）"
          }
         }
        ],
        "H": {
         "who_orders": "越盟/劳动党/美国/反战—停炸/巴黎谈判",
         "who_executes": "越盟/劳动党/美国/谈判代表",
         "who_bears": [
          "越南平民/士兵/青年/学生/反战者/被镇压者"
         ],
         "harms": [
          "停炸/谈判未定—战争延续/伤亡/迁徙/家庭分离",
          "反战/民权/布拉格之春—镇压/拘押",
          "各地差异/条件性"
         ],
         "text_concise": "1968 停炸/巴黎谈判/反战；越南平民/士兵/青年/反战者承担/期待。",
         "text_explicit": "1968 越南停炸/巴黎谈判/反战—谈判解决：越盟/劳动党/美国/反战；越南平民/士兵/青年/学生/反战者/被镇压者参与/承担战争延续/伤亡/迁徙/家庭分离/镇压；各地差异。",
         "mechanism_effects": [
          "change_register",
          "set_flag"
         ]
        }
       },
       {
        "id": "escalate-1968",
        "label": "继续战争/升级/秩序优先",
        "executor": "actor.20c.drv1954.patrons",
        "conditions": [],
        "effects": [
         {
          "hook": "set_flag",
          "params": {
           "key": "drv.node.1968.escalate",
           "value": true
          }
         }
        ],
        "H": {
         "who_orders": "美国/南越/军队/冷战—继续战争/升级",
         "who_executes": "美国/南越/军队",
         "who_bears": [
          "越南平民/士兵/青年/学生/反战者/被镇压者"
         ],
         "harms": [
          "战争/升级—伤亡/轰炸/迁徙/家庭分离",
          "反战/民权/布拉格之春—镇压/拘押",
          "各地差异/条件性"
         ],
         "text_concise": "1968 继续战争/升级/秩序优先；越南平民/士兵/青年/反战者承受战争/镇压代价。",
         "text_explicit": "1968 继续战争/升级/秩序优先：美国/南越/军队/冷战；越南平民/士兵/青年/学生/反战者/被镇压者承受战争/轰炸/伤亡/迁徙/家庭分离/镇压/拘押；各地差异。",
         "mechanism_effects": [
          "change_register",
          "set_flag"
         ]
        }
       }
      ],
      "default": "deescalate"
     }
    ],
    "defaultOutcome": {
     "effects": [
      {
       "hook": "set_flag",
       "params": {
        "key": "node.20c.1968.default",
        "value": true
       }
      }
     ],
     "H": {
      "who_orders": "1968 全球抗议/越南战争—各方",
      "who_executes": "青年/学生/工人/反战/民权/第三世界/越南各方",
      "who_bears": [
       "青年/学生/工人/被殖民/少数群体/被镇压者/越南平民"
      ],
      "harms": [
       "抗议/骚乱/镇压—伤亡/拘押/失学/家庭分离",
       "越南战争—平民伤亡/迁徙/不确定",
       "冷战/各地差异/条件性"
      ],
      "text_concise": "1968 全球抗议/越南战争未定或走样；青年/学生/工人/少数群体/越南平民承担。",
      "text_explicit": "1968 全球抗议/越南战争未定或走样：青年/学生/工人/反战/民权/第三世界/越南各方；青年/学生/工人/被殖民/少数群体/被镇压者/越南平民承受骚乱/镇压/伤亡/拘押/失学/家庭分离/战争；冷战/各地差异。",
      "mechanism_effects": [
       "change_register",
       "set_flag"
      ]
     }
    },
    "aftermath": {
     "effects": [
      {
       "hook": "set_flag",
       "params": {
        "key": "node.20c.1968.done",
        "value": true
       }
      }
     ],
     "H": {
      "who_orders": "1968 后—全球运动/越南/冷战/第三世界",
      "who_executes": "青年/学生/工人/反战/民权/第三世界/越南各方",
      "who_bears": [
       "青年/学生/工人/被殖民/少数群体/被镇压者/越南平民"
      ],
      "harms": [
       "1968 后—抗议/改革/镇压余波；青年/学生/工人/少数群体/越南平民代价/分化",
       "越南战争/停炸/巴黎谈判/1975 为后续",
       "冷战/各地差异/条件性"
      ],
      "text_concise": "1968 后—全球运动/越南/冷战/第三世界余波；青年/学生/工人/少数群体/越南平民承担/期待。",
      "text_explicit": "1968 后余波：全球青年/学生/工人/反战/民权/第三世界/越南各方；青年/学生/工人/被殖民/少数群体/被镇压者/越南平民的期待/分化/代价；冷战/各地差异/压制/条件性。",
      "mechanism_effects": [
       "change_register",
       "set_flag"
      ]
     }
    }
   }
  ],
  "events": [
   {
    "id": "event.20c.drv1954.geneva-accords",
    "name": "1954 日内瓦协议—停火/分界/统一选举",
    "summary": "1954.7 日内瓦会议—停火/临时分界/统一选举（1956）/法军撤出；法/越盟/南越/越南国/中苏美英；选择：落实停火/分界/选举，或继续战争/分界军管；承担者：农民/天主教徒/妇女/山地社群/南北民众。",
    "trigger": {
     "appears_if": [
      "fact.20c.drv1954.geneva"
     ],
     "windowYears": 1,
     "once": true,
     "severity": "major",
     "ignorable": true
    },
    "options": [
     {
      "id": "implement-geneva",
      "label": "落实日内瓦—停火/临时分界/统一选举（1956）监督/协商",
      "executor": "actor.20c.drv1954.france",
      "conditions": [],
      "effects": [
       {
        "hook": "change_register",
        "params": {
         "region": "OZ-05",
         "register": "drv1954_rice",
         "op": "add",
         "value": 20,
         "unit": "万吨（稻米，示意估算）"
        }
       },
       {
        "hook": "set_flag",
        "params": {
         "key": "drv.event.geneva.implement",
         "value": true
        }
       }
      ],
      "H": {
       "who_orders": "法/越盟/南越/中苏美—日内瓦停火/分界/选举",
       "who_executes": "法/越盟/南越/联合委员会",
       "who_bears": [
        "农民/天主教徒/妇女/山地社群/南北民众"
       ],
       "harms": [
        "停火/分界/统一选举—不确定/迁徙/分界/冷战",
        "南越/美国抵制/分界/南北对立"
       ],
       "text_concise": "1954 落实日内瓦停火/分界/统一选举；农民/天主教徒/妇女/南北民众承担/期待。",
       "text_explicit": "1954.7 日内瓦停火/临时分界/统一选举（1956）：法/越盟/南越/中苏美；农民/天主教徒/妇女/山地社群/南北民众—分界/迁徙/不确定；南越/美国抵制/冷战。",
       "mechanism_effects": [
        "change_register",
        "set_flag"
       ]
      }
     },
     {
      "id": "continue-war",
      "label": "继续战争/分界军管/拒绝选举",
      "executor": "actor.20c.drv1954.south",
      "conditions": [],
      "effects": [
       {
        "hook": "set_flag",
        "params": {
         "key": "drv.event.geneva.continue",
         "value": true
        }
       },
       {
        "hook": "change_register",
        "params": {
         "region": "OZ-05",
         "register": "drv1954_rice",
         "op": "sub",
         "value": 10,
         "unit": "万吨（稻米，示意估算）"
        }
       }
      ],
      "H": {
       "who_orders": "法/南越/美国/军队—继续战争/分界",
       "who_executes": "法/南越/美国/军队",
       "who_bears": [
        "农民/天主教徒/妇女/山地社群/南北民众"
       ],
       "harms": [
        "战争/分界延续—伤亡/迁徙/家庭分离/不确定",
        "压制/反共/冷战"
       ],
       "text_concise": "1954 继续战争/分界军管—停火/选举受阻；农民/天主教徒/妇女/南北民众承担战争/迁徙/不确定。",
       "text_explicit": "1954 继续战争/分界军管/拒绝选举：法/南越/美国/军队；农民/天主教徒/妇女/山地社群/南北民众承受战争/迁徙/家庭分离/反共压制；冷战/援助。",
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
       "hook": "set_flag",
       "params": {
        "key": "event.20c.drv1954.geneva-accords.default",
        "value": true
       }
      }
     ],
     "H": {
      "who_orders": "法/越盟/南越/中苏美—日内瓦停火/分界",
      "who_executes": "法/越盟/南越/联合委员会",
      "who_bears": [
       "农民/天主教徒/妇女/山地社群/南北民众"
      ],
      "harms": [
       "停火/分界/统一选举未落实或走样；迁徙/不确定/战争延续",
       "南越/美国/冷战—有限执行"
      ],
      "text_concise": "1954 日内瓦停火/分界/选举未落实或走样；农民/天主教徒/妇女/南北民众承担。",
      "text_explicit": "1954 日内瓦停火/分界/统一选举未落实或走样：法/越盟/南越/中苏美；农民/天主教徒/妇女/山地社群/南北民众承受迁徙/不确定/战争延续/冷战。",
      "mechanism_effects": [
       "change_register",
       "set_flag"
      ]
     }
    },
    "evidence_refs": [
     "日内瓦文件 1954",
     "FRUS 1952–54",
     "Marr 2013"
    ]
   }
  ]
 }
};
export default EXT20_SEAT;
