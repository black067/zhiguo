// W8 20c 席：尼日利亚 1960（1960/X1960/OZ-08）—联邦—北区/东区/西区/酋长—政党/石油—外资/农民—市场妇女/军政。
// 时点：1960 入局；1966 政变/1967—70 比夫拉为后续。真实节点 node.20c.oil-crisis-1973（year>=1973）；真实事件 event.20c.nigeria1960.oil-accord（thresholds：nigeria1960_oil≥60 持续 2 年）；真实 failureConditions：failure.20c.nigeria1960.federal-crisis（入口不触发）。
export const EXT20_SEAT = {
 "seat": {
  "id": "seat.20c.sub-saharan-africa.nigeria-1960",
  "extension": "20c",
  "dossier_ref": "dossier.20c.nigeria-1960",
  "area_era_ref": "OZ-08-EXT20",
  "start_year": 1960,
  "entry_year": 1960,
  "entry_period": "X1960",
  "arena": {
   "forums": [
    "联邦政府/议会—拉各斯—巴勒瓦/阿齐克韦/NPC—独立/联邦/石油/发展",
    "北区/东区/西区—地区议会/酋长/埃米尔/地区政党—自治/代表/土地",
    "酋长/埃米尔/奥巴—间接统治—土地/税收/习惯法",
    "石油—外资/尼日尔三角洲/产地—分成/租让；市场妇女/小农—价格/贸易"
   ],
   "vetoes": [
    "联邦政府/巴勒瓦：联邦/独立/石油/发展",
    "地区政党/酋长：自治/代表/土地",
    "外资/石油公司：租让/分成/利润",
    "农民/市场妇女：价格/税收/贸易",
    "军队/1966 政变"
   ]
  },
  "ruling_coalition": [
   "联邦政府—巴勒瓦/阿齐克韦/NPC—独立/联邦",
   "地区—北区/东区/西区/酋长/地区政党—自治/代表",
   "外资/石油公司—壳牌/BP/尼日尔三角洲/分成",
   "农民/市场妇女/工人—小农/贸易/价格"
  ],
  "initial_goal_cluster_refs": [
   "goal.20c.nigeria1960.independence"
  ],
  "initial_current_refs": [
   "current.20c.nigeria1960.independence",
   "current.20c.nigeria1960.oil-economy",
   "current.20c.nigeria1960.cocoa"
  ],
  "in_force_policies": [
   "clause.20c.nigeria1960.federation-framework"
  ],
  "actor_refs": [
   "actor.20c.nigeria1960.federal",
   "actor.20c.nigeria1960.regions",
   "actor.20c.nigeria1960.chiefs",
   "actor.20c.nigeria1960.farmers-women",
   "actor.20c.nigeria1960.oil-foreign",
   "actor.20c.nigeria1960.military",
   "actor.20c.nigeria1960.global"
  ],
  "entry_card": {
   "who_rules": "1960 尼日利亚：联邦政府（巴勒瓦/阿齐克韦/NPC/联邦议会）—独立/联邦；北区/东区/西区—酋长/埃米尔/地区政党（NPC/NCNC/AG）—自治/代表；外资/石油公司—壳牌/BP/尼日尔三角洲/分成；农民/可可/花生/棕榈/市场妇女；军队。",
   "promise": "联邦政府以独立/联邦/发展/石油/教育回应统一与民生；地区与酋长以自治/代表/土地回应；外资以石油/分成/投资回应。",
   "who_waits_for_failure": "农民/市场妇女（价格/税收/贸易）；地区/酋长（自治/代表/土地）；石油产地/尼日尔三角洲（分成/土地/污染）；军队（军费/职位/条件性）。",
   "debts": [
    "对北区/东区/西区：联邦财政/代表/自治",
    "对农民/市场妇女：价格/税收/营销局",
    "对石油产地/尼日尔三角洲：分成/土地/污染",
    "对酋长/地区政党：间接统治/自治/代表"
   ],
   "bottlenecks": [
    "1960.10.1 独立—联邦/地区/酋长/政党—议会/宪法",
    "石油—外资/尼日尔三角洲/分成/租让",
    "可可/花生/棕榈—小农/营销局/市场妇女—价格/税收",
    "1966 政变/1967—70 比夫拉为后续，不写入 1960 已发生"
   ],
   "undercurrents": [
    "独立/联邦—联邦政府/巴勒瓦/阿齐克韦/地区",
    "自治/代表—北区/东区/西区/酋长/埃米尔/地区政党",
    "石油/外资—壳牌/BP/尼日尔三角洲/分成",
    "小农/市场妇女—可可/花生/棕榈/价格/税收"
   ],
   "paths": [
    "联邦/地区—独立/宪法/自治/代表；1963 共和国",
    "石油/外资—分成/租让/联邦财政；1973 石油危机",
    "1966 政变/1967—70 比夫拉为后续/条件性"
   ],
   "regions": [
    "OZ-08"
   ],
   "world_mode": "historical_mixed"
  },
  "horizon": "1960 起一至数年：独立/联邦/地区/酋长/政党—石油/外资/分成—可可/花生/行情—小农/市场妇女；1966 政变/1967—70 比夫拉/1973 石油危机为后续。",
  "visibility": "Nigeria Independence Act 1960/宪法/议会记录/OPEC 1973 文件/报刊/回忆录与 Falola & Heaton、Osaghae、Sklar、Apter、Watts 等研究；农民/市场妇女/尼日尔三角洲社群多经他者/后世记录。",
  "composite_note": "主干（独立/联邦/地区/酋长/政党/石油/外资）据档案/文献/研究；农民/市场妇女/尼日尔三角洲社群的经验与比例多为复合/推断。",
  "evidence": [
   {
    "id": "ev.nigeria1960.seat.independence",
    "statement": "1960.10.1 独立—联邦/北区/东区/西区/酋长/地区政党/宪法；联邦与地区、石油/外资、小农/市场妇女并写。",
    "evidence_status": "attested",
    "source_refs": [
     "Nigeria Independence Act 1960",
     "Falola & Heaton 2008"
    ],
    "date": "1960",
    "place": "拉各斯"
   },
   {
    "id": "ev.nigeria1960.seat.later",
    "statement": "1966 政变/1967—70 比夫拉/1973 石油危机为后续，不写入 1960 已发生。",
    "evidence_status": "attested",
    "source_refs": [
     "Osaghae 1998",
     "Apter 2005"
    ],
    "date": "1966-1973",
    "place": "尼日利亚"
   }
  ],
  "disputes": [
   {
    "id": "dispute.nigeria1960.federal",
    "note": "联邦/地区/代表/自治：巴勒瓦/阿齐克韦/酋长/地区政党立场不同。"
   },
   {
    "id": "dispute.nigeria1960.oil",
    "note": "石油/外资/分成/尼日尔三角洲：收益/成本/土地/污染有争议；多视角。"
   }
  ],
  "composite_mark": {
   "type": "mixed",
   "reason": "1960 独立/联邦/地区/酋长/政党/石油/外资据档案/文献/研究；农民/市场妇女/尼日尔三角洲社群经验多为复合/推断。",
   "attested_part": "1960.10.1 独立；1960 宪法/联邦/地区；酋长/间接统治；石油/外资；可可/花生/棕榈出口；市场妇女贸易。",
   "composite_part": "农民/市场妇女/尼日尔三角洲社群的日常、比例、心态多为后世研究重构；不冒充确证。"
  },
  "source_confidence": "medium",
  "sensitivity": "高（军政/地区冲突/石油污染/不平等；暴力与冲突默认简略、可切具体，不设“无”）",
  "violence_grade": "简略（可切具体）",
  "sources_note": "来源真实 ≥5：一手（Nigeria Independence Act 1960、1960/1963 宪法、OPEC 1973 文件）＋二手（Falola & Heaton 2008、Osaghae 1998、Sklar 1963、Apter 2005、Watts 1983）。",
  "notes": "W8 20c 席（1960/X1960/OZ-08）。"
 },
 "dossier": {
  "id": "dossier.20c.nigeria-1960",
  "names": {
   "endonym": "尼日利亚联邦（Federation of Nigeria）—1960",
   "exonyms": [
    "Nigeria",
    "尼日利亚",
    "Federation of Nigeria"
   ],
   "period": "1960—（本席入局 1960；1963 共和国/1966 政变/1967—70 比夫拉为后续）"
  },
  "composite_mark": {
   "type": "mixed",
   "reason": "1960 独立/联邦/地区/酋长/政党/石油/外资据档案/文献/研究；农民/市场妇女/尼日尔三角洲社群经验多为复合/推断。",
   "attested_part": "1960.10.1 独立；1960 宪法/联邦/地区；酋长/间接统治；石油/外资；可可/花生/棕榈出口；市场妇女贸易。",
   "composite_part": "农民/市场妇女/尼日尔三角洲社群的日常、比例、心态多为后世研究重构；不冒充确证。"
  },
  "real_name_status": "attested",
  "composite_provenance": "据证：Nigeria Independence Act 1960、1960/1963 宪法、OPEC 1973 文件＋Falola & Heaton 2008、Osaghae 1998、Sklar 1963、Apter 2005、Watts 1983；复合：后世研究重构底层经验；比例待外部核验。",
  "prototype_refs": [],
  "basis": "earth-historical",
  "fictionalization_note": "不使用虚构人物；不写未核定的个人伤亡细节；集体行动者与位置按史，边缘经验以复合标注；暴力/冲突细节简略可切具体，不设“无”。",
  "region_refs": [
   "OZ-08"
  ],
  "production_facts": [
   "fact.20c.nigeria1960.independence",
   "fact.20c.nigeria1960.regions",
   "fact.20c.nigeria1960.oil",
   "fact.20c.nigeria1960.cocoa"
  ],
  "relation_instances": [
   "relation.20c.nigeria1960.oil",
   "relation.20c.nigeria1960.cocoa"
  ],
  "tradition_refs": [
   "tradition.20c.nigeria1960.selfrule",
   "tradition.20c.nigeria1960.community"
  ],
  "actor_refs": [
   "actor.20c.nigeria1960.federal",
   "actor.20c.nigeria1960.regions",
   "actor.20c.nigeria1960.chiefs",
   "actor.20c.nigeria1960.farmers-women",
   "actor.20c.nigeria1960.oil-foreign",
   "actor.20c.nigeria1960.military",
   "actor.20c.nigeria1960.global"
  ],
  "institution_refs": [
   "institution.20c.nigeria1960.federation"
  ],
  "internal_differences": [
   "地域：北区/东区/西区/中带/尼日尔三角洲/拉各斯差异大。",
   "身份：联邦/地区/酋长/埃米尔/政党/外资/小农/市场妇女/军队；差异与交叉并存。"
  ],
  "conflicts": [
   "联邦 vs 地区/酋长/政党—自治/代表/财政；联邦制/条件性并写。",
   "外资/石油公司 vs 产地/联邦/社区—租让/分成/土地/污染；小农/市场妇女 vs 营销局/中间商—价格/税收。"
  ],
  "external_links": [
   "联邦政府/议会/地区/酋长/政党；石油公司/OPEC/消费国/产油国；农民/市场妇女/工人；军队/工会。"
  ],
  "succession_graph": [
   {
    "from": "英属尼日利亚—1960 独立",
    "to": "seat.20c.sub-saharan-africa.nigeria-1960",
    "type": "独立/联邦/地区/石油",
    "year": 1960,
    "note": "1960.10.1 独立/联邦/宪法/地区/酋长/石油。"
   },
   {
    "from": "seat.20c.sub-saharan-africa.nigeria-1960",
    "to": "1963 共和国/1966 政变/1967—70 比夫拉/1973 石油危机",
    "type": "后续/条件性",
    "year": 1963,
    "note": "均为后续，不写入 1960 已发生。"
   }
  ],
  "seat_refs": [
   "seat.20c.sub-saharan-africa.nigeria-1960"
  ],
  "currents_by_era": [
   {
    "era": "EXT20",
    "year_start": 1960,
    "year_end": 2000,
    "current_ref": "current.20c.nigeria1960.independence",
    "note": "独立/联邦：1960 入场即具。"
   },
   {
    "era": "EXT20",
    "year_start": 1960,
    "year_end": 2000,
    "current_ref": "current.20c.nigeria1960.oil-economy",
    "note": "石油/外资：1960 入场即具。"
   },
   {
    "era": "EXT20",
    "year_start": 1960,
    "year_end": 2000,
    "current_ref": "current.20c.nigeria1960.cocoa",
    "note": "小农/市场妇女：1960 入场即具。"
   }
  ],
  "sources": [
   {
    "label": "Nigeria Independence Act 1960; Constitution of the Federation of Nigeria 1960; Constitution of the Federal Republic of Nigeria 1963; OPEC 1973 communiqués and UN documents",
    "short": "Nigeria Independence Act 1960",
    "type": "primary",
    "note": "独立/宪法/联邦/石油—一手文献"
   },
   {
    "label": "Toyin Falola & Matthew M. Heaton, A History of Nigeria (Cambridge: Cambridge University Press, 2008)",
    "short": "Falola & Heaton 2008",
    "type": "secondary",
    "note": "尼日利亚史/联邦/地区/石油；多"
   },
   {
    "label": "Eghosa E. Osaghae, Crippled Giant: Nigeria since Independence (Bloomington: Indiana University Press, 1998)",
    "short": "Osaghae 1998",
    "type": "secondary",
    "note": "独立后政治/联邦/军政。"
   },
   {
    "label": "Richard L. Sklar, Nigerian Political Parties (Princeton: Princeton University Press, 1963)",
    "short": "Sklar 1963",
    "type": "secondary",
    "note": "政党/地区/精英/代表。"
   },
   {
    "label": "Andrew Apter, The Pan-African Nation: Oil and the Spectacle of Culture in Nigeria (Chicago: University of Chicago Press, 2005); Michael Watts, Silent Violence (Berkeley: University of California Press, 1983)",
    "short": "Apter 2005",
    "type": "secondary",
    "note": "石油/国家/小农/饥荒/不平等；"
   }
  ],
  "evidence": [
   {
    "id": "ev.nigeria1960.dossier.independence",
    "statement": "1960.10.1 独立—联邦/地区/酋长/政党/宪法；石油/外资/小农/市场妇女并写。",
    "evidence_status": "attested",
    "source_refs": [
     "Nigeria Independence Act 1960",
     "Falola & Heaton 2008"
    ],
    "date": "1960",
    "place": "拉各斯"
   },
   {
    "id": "ev.nigeria1960.dossier.later",
    "statement": "1966 政变/1967—70 比夫拉/1973 石油危机为后续，不写入 1960 已发生。",
    "evidence_status": "attested",
    "source_refs": [
     "Osaghae 1998",
     "Apter 2005"
    ],
    "date": "1966-1973",
    "place": "尼日利亚"
   }
  ],
  "disputes": [
   {
    "id": "dispute.nigeria1960.dossier.federal",
    "note": "联邦/地区/代表/自治：联邦/地区/酋长/政党立场不同。"
   },
   {
    "id": "dispute.nigeria1960.dossier.oil",
    "note": "石油/外资/分成/尼日尔三角洲：收益/成本/土地/污染争议。"
   }
  ],
  "source_confidence": "medium",
  "recorded_by": [
   {
    "who": "英国/联邦/地区/政党/石油公司/报刊",
    "perspective": "官方/政党/公司视角；对农民/市场妇女/尼日尔三角洲社群",
    "note": "独立/联邦/石油/政党主干。"
   },
   {
    "who": "报刊/回忆录/口述/后世研究（Falola & Heaton、Osaghae、Sklar、Apter、Watts）",
    "perspective": "多视角：联邦/地区/石油/小农/不平等。",
    "note": "复合/推断与争议并列的依据。"
   }
  ],
  "silences": [
   {
    "who": "农民/小农/市场妇女/尼日尔三角洲社群/少数群体/城市贫民",
    "what": "可可/花生/棕榈价格/税收/市场/土地/污染/家庭",
    "why": "官方/公司/报刊以“出口/税收/产量/发展”记录；自述少；多经后世研究重构。",
    "evidence_status": "inferred",
    "recorded_by": [
     "联邦/地区/公司/报刊",
     "后世研究/口述"
    ],
    "perspective": "不写成“被动/统一/落后/族群本质”；有组织/抵抗/分化/能动性。"
   }
  ],
  "silences_note": "“沉默”是记录视角的结构性偏差；底层/少数群体经验标为复合/推断，不冒充确证。",
  "counterfactual_marks": [
   "若独立宪法/联邦/地区/石油分成/代表不同，尼日利亚路径不同。"
  ],
  "must_not_collapse": [
   "不能把 1966 政变/1967—70 比夫拉/1973 石油危机写成 1960 已发生；它们是后续条件/模板/候选。",
   "不能把尼日利亚写成“族群冲突本质/北方=单一/东方=单一/酋长=单一/腐败本质”；多派别/阶级/地域/条件性。",
   "不能把农民/市场妇女写成“被动/落后/无能动性”；有组织/贸易/抵抗/分化。",
   "不能把石油/外资写成“单一恩赐/单一掠夺/单一诅咒”；联邦/公司/消费国/产地/民众并写。"
  ],
  "key_debates": [
   "独立/联邦/地区/代表：联邦制 vs 自治/财政/代表。",
   "石油/外资/分成/尼日尔三角洲：收益/成本/土地/污染；多视角。"
  ],
  "sensitivity_notes": [
   "军政/地区冲突/石油污染/不平等：细节简略可切具体，不设“无”；不奖惩苦难/不设总分/善良分/统一胜利/排名。",
   "1960 时点：不把 1966/1967—70/1973 节点倒投。"
  ],
  "avoid_list": [
   "1966 政变/1967—70 比夫拉/1973 石油危机 写成 1960 已发生",
   "族群冲突本质化/北方=单一/东方=单一/酋长=单一",
   "石油=单一恩赐/单一诅咒/外资=单一掠夺",
   "农民/市场妇女=被动/落后"
  ],
  "notes": "W8 20c 席（1960/X1960/OZ-08）；来源真实≥3（一手+二手）。"
 },
 "objects": {
  "conditions": {
   "fact.20c.nigeria1960.independence": true,
   "fact.20c.nigeria1960.regions": true,
   "fact.20c.nigeria1960.oil": true,
   "fact.20c.nigeria1960.cocoa": true,
   "fact.20c.nigeria1960.later.coup-1966": false,
   "fact.20c.nigeria1960.later.biafra-1967": false,
   "fact.20c.nigeria1960.later.oil-boom-1970": false
  },
  "actors": [
   {
    "id": "actor.20c.nigeria1960.federal",
    "name": "联邦政府—巴勒瓦/阿齐克韦/NPC/联邦议会—独立/联邦/石油/发展",
    "archetype": [
     "ruling_coalition"
    ],
    "position": {
     "region": "OZ-08",
     "relation_instance_refs": [
      "relation.20c.nigeria1960.oil"
     ],
     "identity": "1960 联邦政府—巴勒瓦/阿齐克韦/NPC—独立/联邦/石油/发展",
     "org": "联邦政府—议会—政党—部门"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "联邦政府—议会—政党—部门",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "联邦政府—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.nigeria1960.lagos"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "联邦—独立/联邦/石油/发展。",
    "alliances": [
     "actor.20c.nigeria1960.regions",
     "actor.20c.nigeria1960.oil-foreign"
    ],
    "rivals": [
     "地区/政党",
     "军队（1966 后续/条件性）"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.nigeria1960.federal",
      "statement": "联邦政府—巴勒瓦/阿齐克韦/NPC/联邦议会—独立/联邦/石油/发展",
      "evidence_status": "attested",
      "source_refs": [
       "Nigeria Independence Act 1960"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.nigeria1960.regions",
    "name": "北区/东区/西区—酋长/埃米尔/地区政党（NPC/NCNC/AG）—自治/代表",
    "archetype": [
     "ruling_coalition"
    ],
    "position": {
     "region": "OZ-08",
     "relation_instance_refs": [
      "relation.20c.nigeria1960.oil"
     ],
     "identity": "1960 北区/东区/西区—酋长/埃米尔/地区政党—自治/代表/土地",
     "org": "地区政府—议会—政党—酋长"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "地区政府—议会—政党—酋长",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "地区政府—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.nigeria1960.lagos"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "地区—自治/代表/土地。",
    "alliances": [
     "actor.20c.nigeria1960.chiefs",
     "actor.20c.nigeria1960.federal"
    ],
    "rivals": [
     "联邦政府",
     "其他地区"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.nigeria1960.regions",
      "statement": "北区/东区/西区—酋长/埃米尔/地区政党（NPC/NCNC/AG）—自治/代表",
      "evidence_status": "attested",
      "source_refs": [
       "Nigeria Independence Act 1960"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.nigeria1960.chiefs",
    "name": "酋长/埃米尔/奥巴—间接统治—土地/税收/习惯法",
    "archetype": [
     "intermediary_executor"
    ],
    "position": {
     "region": "OZ-08",
     "relation_instance_refs": [
      "relation.20c.nigeria1960.oil"
     ],
     "identity": "1960 酋长/埃米尔/奥巴—间接统治/土地/税收/习惯法",
     "org": "酋长/埃米尔/奥巴—酋长辖区—间接统治"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "酋长/埃米尔/奥巴—酋长辖区—间接统治",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "酋长/埃米尔/奥巴—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.nigeria1960.lagos"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "酋长/埃米尔—土地/税收/代表。",
    "alliances": [
     "actor.20c.nigeria1960.regions"
    ],
    "rivals": [
     "联邦/地区",
     "农民/青年/市场妇女"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.nigeria1960.chiefs",
      "statement": "酋长/埃米尔/奥巴—间接统治—土地/税收/习惯法",
      "evidence_status": "attested",
      "source_refs": [
       "Nigeria Independence Act 1960"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.nigeria1960.farmers-women",
    "name": "农民/可可/花生/棕榈/市场妇女—小农/营销局/价格",
    "archetype": [
     "producer"
    ],
    "position": {
     "region": "OZ-08",
     "relation_instance_refs": [
      "relation.20c.nigeria1960.oil"
     ],
     "identity": "1960 农民/小农/市场妇女—可可/花生/棕榈/价格/税收/贸易",
     "org": "小农/村社/市场妇女—农村/市场"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "小农/村社/市场妇女—农村/市场",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "小农/村社/市场妇女—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.nigeria1960.lagos"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "农民/市场妇女—价格/税收/贸易/抵抗。",
    "alliances": [
     "actor.20c.nigeria1960.regions"
    ],
    "rivals": [
     "营销局/中间商/外资",
     "酋长/税收"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.nigeria1960.farmers-women",
      "statement": "农民/可可/花生/棕榈/市场妇女—小农/营销局/价格",
      "evidence_status": "attested",
      "source_refs": [
       "Nigeria Independence Act 1960"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.nigeria1960.oil-foreign",
    "name": "壳牌/BP/外资/石油—尼日尔三角洲/产地/分成",
    "archetype": [
     "producer"
    ],
    "position": {
     "region": "OZ-08",
     "relation_instance_refs": [
      "relation.20c.nigeria1960.oil"
     ],
     "identity": "1960 壳牌/BP/外资/石油—尼日尔三角洲/产地/租让/分成",
     "org": "壳牌/BP/外资公司—油田—尼日尔三角洲"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "壳牌/BP/外资公司—油田—尼日尔三角洲",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "壳牌/BP/外资公司—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.nigeria1960.lagos"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "外资/石油公司—租让/分成/利润。",
    "alliances": [
     "actor.20c.nigeria1960.federal",
     "actor.20c.nigeria1960.oil-foreign（消费国，条件性）"
    ],
    "rivals": [
     "产地/社群/环境",
     "产油国/OPEC（1973 后续/条件性）"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.nigeria1960.oil-foreign",
      "statement": "壳牌/BP/外资/石油—尼日尔三角洲/产地/分成",
      "evidence_status": "attested",
      "source_refs": [
       "Nigeria Independence Act 1960"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.nigeria1960.military",
    "name": "军队/军官/1966 政变—联邦/地区/石油",
    "archetype": [
     "ruling_coalition"
    ],
    "position": {
     "region": "OZ-08",
     "relation_instance_refs": [
      "relation.20c.nigeria1960.oil"
     ],
     "identity": "1960 军队/军官—联邦/地区/石油/军费（1966 政变后续）",
     "org": "军队—军官团—联邦/地区"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "军队—军官团—联邦/地区",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "军队—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.nigeria1960.lagos"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "军队—联邦/地区/条件性。。",
    "alliances": [
     "联邦/地区"
    ],
    "rivals": [
     "政党/腐败/地区",
     "政变/军政"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.nigeria1960.military",
      "statement": "军队/军官/1966 政变—联邦/地区/石油",
      "evidence_status": "attested",
      "source_refs": [
       "Nigeria Independence Act 1960"
      ]
     }
    ]
   },
   {
    "id": "actor.20c.nigeria1960.global",
    "name": "1973 阿拉伯产油国/OPEC/跨国公司/消费国/石油工人/第三世界",
    "archetype": [
     "idea_knowledge_actor"
    ],
    "position": {
     "region": "OZ-08",
     "relation_instance_refs": [
      "relation.20c.nigeria1960.oil"
     ],
     "identity": "1973 阿拉伯产油国/OPEC/跨国公司/消费国/石油工人/第三世界（1973 后续）",
     "org": "产油国/OPEC/跨国公司/消费国/国际组织"
    },
    "resources": [
     "人力/资源"
    ],
    "organization": {
     "type": "产油国/OPEC/跨国公司/消费国/国际组织",
     "reach": "本区域/全国",
     "note": "条件性。"
    },
    "channels": [
     {
      "name": "产油国/OPEC/跨国公司/消费国/国际组织—组织/行动"
     }
    ],
    "exit_options": [
     "条件变化"
    ],
    "venues": [
     "venue.20c.nigeria1960.lagos"
    ],
    "demands": [
     "利益/诉求"
    ],
    "red_lines": [
     "核心利益"
    ],
    "posture": "产油国/消费国/公司—提价/禁运/调整/节能。",
    "alliances": [
     "产油国/OPEC",
     "第三世界/债务国"
    ],
    "rivals": [
     "消费国/公司",
     "贫困/债务/环境"
    ],
    "evidence": [
     {
      "id": "ev.actor.20c.nigeria1960.global",
      "statement": "1973 阿拉伯产油国/OPEC/跨国公司/消费国/石油工人/第三世界",
      "evidence_status": "attested",
      "source_refs": [
       "Nigeria Independence Act 1960"
      ]
     }
    ]
   }
  ],
  "relations": [
   {
    "id": "relation.20c.nigeria1960.oil",
    "region_id": "OZ-08",
    "sector": "联邦/地区/外资石油公司—租让/税收/分成—尼日尔三角洲/产地",
    "type": "联邦/外资~产地（石油/分成/条件性）",
    "fields": {
     "possession_control": "石油/土地—联邦/公司/产地控制/条件性。",
     "labor_coercion_consent": "石油工人/农民/社群—劳动/协商/抵抗。",
     "surplus_extraction": "租让/税收/分成—提取/再分配。",
     "exchange_credit_redistribution": "石油收入/联邦财政/分成—条件性。",
     "membership_exit": "产地/社群/联邦成员—条件性。",
     "legitimation_opposition": "联邦/公司/产地—正当性/反对。"
    },
    "terms": [
     "关系/制度/身份",
     "资源/劳动/义务"
    ],
    "predominance": {
     "status": "石油/外资/分成（1960）；1973 石油危机为后续",
     "basis": "Falola & Heaton 2008；Apter 2005。"
    },
    "coexistence": {
     "with": "relation.20c.nigeria1960.cocoa",
     "mode": "并存/交叉"
    },
    "reversal_paths": [
     "石油/分成/联邦财政",
     "租让/外资/公司—调整",
     "产地/社区/环境—抵抗/条件性"
    ],
    "recent_changes": [
     "1960 石油/外资/分成/尼日尔三角洲；1973 石油危机/国有化/禁运。"
    ],
    "sources": [
     "Falola & Heaton 2008",
     "Apter 2005"
    ]
   },
   {
    "id": "relation.20c.nigeria1960.cocoa",
    "region_id": "OZ-08",
    "sector": "小农/市场妇女—营销局/中间商/酋长—可可/花生/棕榈—价格/税收/贸易",
    "type": "小农/市场妇女~营销局/中间商（价格/税收/条件性）",
    "fields": {
     "possession_control": "土地/作物—小农/村社/酋长/条件性。",
     "labor_coercion_consent": "小农/妇女/儿童—劳动/贸易/条件性。",
     "surplus_extraction": "营销局/税收/价格差—提取/条件性。",
     "exchange_credit_redistribution": "市场/信贷/中间商—条件性。",
     "membership_exit": "村社/市场/性别身份—条件性。",
     "legitimation_opposition": "酋长/营销局/小农—正当性/抵抗。"
    },
    "terms": [
     "关系/制度/身份",
     "资源/劳动/义务"
    ],
    "predominance": {
     "status": "小农/营销局/市场妇女（1960）；1973 后",
     "basis": "Watts 1983；Falola & Heaton 2008。"
    },
    "coexistence": {
     "with": "relation.20c.nigeria1960.oil",
     "mode": "并存/交叉"
    },
    "reversal_paths": [
     "营销局/价格/税收",
     "小农/市场妇女—抗议/调整",
     "石油/出口/行情—变化"
    ],
    "recent_changes": [
     "1960 可可/花生/棕榈/营销局/市场妇女/价格；石油出口/1973。"
    ],
    "sources": [
     "Watts 1983",
     "Falola & Heaton 2008"
    ]
   }
  ],
  "institutions": [
   {
    "id": "institution.20c.nigeria1960.federation",
    "type": "联邦—地区—酋长/间接统治—营销局/石油/税收/议会",
    "carrier": "联邦/地区/酋长/埃米尔/政党/营销局—尼日利亚",
    "rules": [
     "联邦—北区/东区/西区—酋长/埃米尔/间接统治/营销局/石油/税收/议会；农民/市场妇女/尼日尔三角洲社群。",
     "1960 宪法/独立/联邦制/代表；石油/外资/分成；1963 共和国/1966 政变/1967—70 比夫拉为后续。"
    ],
    "resources": [
     "联邦/地区/酋长/政党/营销局/石油公司",
     "小农/市场妇女/工人/石油工人"
    ],
    "venue_refs": [
     "venue.20c.nigeria1960.lagos",
     "venue.20c.nigeria1960.regions"
    ],
    "creation_conditions": [
     "fact.20c.nigeria1960.independence",
     "fact.20c.nigeria1960.regions"
    ],
    "evidence": [
     {
      "id": "ev.institution.20c.nigeria1960.federation",
      "statement": "1960 联邦—地区—酋长/间接统治—营销局/石油/税收/议会。",
      "evidence_status": "attested",
      "source_refs": [
       "Nigeria Independence Act 1960"
      ]
     }
    ],
    "lifecycle": {
     "capture": [
      {
       "trigger": "联邦—北区/东区/西区—酋长/埃米尔/间接统治/营销局/石油/税收/议会；农民/市场妇女/尼日尔三角洲社群。",
       "who_benefits": "统治/组织/上层",
       "who_bears": "民众/基层/被排除者",
       "evidence": "Nigeria Independence Act 1960",
       "consequence": "制度/关系/代价并存。"
      }
     ],
     "co_optation": [],
     "reinterpretation": [],
     "corruption": []
    },
    "notes": "非“单一/已完成”；有派别/代价/争议。"
   }
  ],
  "venues": [
   {
    "id": "venue.20c.nigeria1960.lagos",
    "name": "拉各斯—联邦议会/政府/巴勒瓦/阿齐克韦/政党—独立/联邦/石油（1960）",
    "who_enters": [
     "联邦政府/议会/政党/巴勒瓦/阿齐克韦",
     "地区/酋长/工会/妇女/报刊/石油公司"
    ],
    "procedure": [
     "独立/宪法/联邦制/议会/发展计划",
     "石油/税收/分成/外资谈判"
    ],
    "veto_points": [
     "联邦/巴勒瓦",
     "地区/酋长/政党",
     "外资/石油公司"
    ],
    "scope": "拉各斯—联邦/议会/独立/石油；1960",
    "records_leakage": {
     "records": "Nigeria Independence Act 1960/议会记录/报刊/研究",
     "leakage": "农民/市场妇女/尼日尔三角洲社群多无直接记录；经后世研究重构"
    },
    "active_when": [
     "入场即具（1960）"
    ],
    "evidence": [
     {
      "id": "ev.venue.20c.nigeria1960.lagos",
      "statement": "1960 拉各斯—联邦/议会/独立/宪法/石油/政党；多行动者。",
      "evidence_status": "attested",
      "source_refs": [
       "Nigeria Independence Act 1960"
      ]
     }
    ],
    "notes": "非“单一/腐败本质/已完成”。"
   },
   {
    "id": "venue.20c.nigeria1960.regions",
    "name": "北区/东区/西区—地区议会/酋长/埃米尔/地区政党—自治/代表/土地（1960）",
    "who_enters": [
     "地区政府/酋长/埃米尔/地区政党",
     "农民/市场妇女/青年/工会/少数群体"
    ],
    "procedure": [
     "地区议会/自治/代表/土地/税收",
     "联邦—地区谈判/宪法/财政"
    ],
    "veto_points": [
     "酋长/埃米尔/地区政党",
     "联邦/巴勒瓦/条件性",
     "农民/市场妇女/条件性"
    ],
    "scope": "北区/东区/西区—地区/酋长/自治/代表；1960",
    "records_leakage": {
     "records": "地区议会/政党/酋长/报刊/研究",
     "leakage": "农民/市场妇女/少数群体多无直接记录；经后世研究重构"
    },
    "active_when": [
     "入场即具（1960）"
    ],
    "evidence": [
     {
      "id": "ev.venue.20c.nigeria1960.regions",
      "statement": "1960 北区/东区/西区—地区议会/酋长/埃米尔/地区政党—自治/代表/土地；多行动者。",
      "evidence_status": "attested",
      "source_refs": [
       "Nigeria Independence Act 1960"
      ]
     }
    ],
    "notes": "非“单一/族群本质/已完成”；多派别/地域/争议并写。"
   }
  ],
  "traditions": [
   {
    "id": "tradition.20c.nigeria1960.selfrule",
    "local_name": "自治—独立—联邦—泛尼日利亚政治传统（1940s—1960）",
    "category": "philosophy",
    "provenance": {
     "period": "1940s—1960（自治/独立/联邦；本席入局 1960）",
     "era_band": "EXT20",
     "year_start": 1945,
     "year_end": 1960,
     "region": "OZ-08"
    },
    "texts": {
     "oral": [
      "自治—独立—联邦—泛尼日利亚政治传统（1940s—1960）（口传/仪式/条件性）"
     ],
     "written": [
      "Nigeria Independence Act 1960"
     ]
    },
    "symbols": [
     "独立/联邦/自治/代表/宪法"
    ],
    "concepts": [
     "term.modern.nationalism",
     "term.early.minben",
     "自治/独立/联邦/代表"
    ],
    "carriers": [
     "联邦/地区/政党/工会/学生/报刊/妇女"
    ],
    "institutions": [
     {
      "name": "自治—组织"
     }
    ],
    "status": {
     "state": "1940s—1960 自治/独立/联邦/代表；1963 共和国/1966 政变/1967—70。",
     "evidence": "Nigeria Independence Act 1960。"
    },
    "reinterpretation_evidence": [
     "后世/研究重释自治/独立/联邦/代表。"
    ],
    "translation_chain": [],
    "sources": [
     "Falola & Heaton 2008",
     "Sklar 1963"
    ],
    "linked_currents": [
     "current.20c.nigeria1960.independence"
    ],
    "misreadings": [
     "单一民族/联邦必然崩解/西方恩赐读法"
    ],
    "reachability": {
     "rarity": "common",
     "basis": "1960 年入场即具",
     "path": "seat.20c.sub-saharan-africa.nigeria-1960 1960 初始传统",
     "seat_refs": [
      "seat.20c.sub-saharan-africa.nigeria-1960"
     ],
     "year_window": [
      1960,
      2000
     ]
    }
   },
   {
    "id": "tradition.20c.nigeria1960.community",
    "local_name": "村社—酋长/埃米尔—土地/习惯法/亲属—社群传统（1900s—1960）",
    "category": "custom",
    "provenance": {
     "period": "1900s—1960（酋长/埃米尔/土地/习惯法/亲属；本席入局 1960）",
     "era_band": "EXT20",
     "year_start": 1900,
     "year_end": 1960,
     "region": "OZ-08"
    },
    "texts": {
     "oral": [
      "村社—酋长/埃米尔—土地/习惯法/亲属—社群传统（1900s—1960）（口传/仪式/条件性）"
     ],
     "written": [
      "Nigeria Independence Act 1960"
     ]
    },
    "symbols": [
     "土地/酋长/习惯法/亲属/市场"
    ],
    "concepts": [
     "term.early.reciprocity",
     "term.early.customary-law",
     "酋长/土地/习惯法/亲属"
    ],
    "carriers": [
     "酋长/埃米尔/奥巴/村社/农民/市场妇女/青年"
    ],
    "institutions": [
     {
      "name": "村社—组织"
     }
    ],
    "status": {
     "state": "1900s—1960 酋长/埃米尔/土地/习惯法/亲属；间接统治/联邦/石油。",
     "evidence": "Nigeria Independence Act 1960。"
    },
    "reinterpretation_evidence": [
     "后世/研究重释村社/酋长/土地/习惯法。"
    ],
    "translation_chain": [],
    "sources": [
     "Watts 1983",
     "Falola & Heaton 2008"
    ],
    "linked_currents": [
     "current.20c.nigeria1960.cocoa"
    ],
    "misreadings": [
     "部落本质/单一落后/被动读法"
    ],
    "reachability": {
     "rarity": "common",
     "basis": "1960 年入场即具",
     "path": "seat.20c.sub-saharan-africa.nigeria-1960 1960 初始传统",
     "seat_refs": [
      "seat.20c.sub-saharan-africa.nigeria-1960"
     ],
     "year_window": [
      1960,
      2000
     ]
    }
   }
  ],
  "currents": [
   {
    "id": "current.20c.nigeria1960.independence",
    "context": {
     "region": "OZ-08",
     "era": "20c",
     "year": 1960,
     "band_id": "EXT20",
     "seat": "seat.20c.sub-saharan-africa.nigeria-1960",
     "society": "1960 尼日利亚—联邦/地区/酋长/政党/农民/市场妇女/工人",
     "conditions": [
      "fact.20c.nigeria1960.independence",
      "fact.20c.nigeria1960.regions"
     ],
     "carriers": [
      "actor.20c.nigeria1960.federal",
      "actor.20c.nigeria1960.regions",
      "actor.20c.nigeria1960.chiefs"
     ]
    },
    "local_name": "独立—联邦—主权—国家建设（1960）",
    "gloss": "独立—联邦—主权—国家建设（1960）；入场即具。",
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
      "tradition.20c.nigeria1960.selfrule"
     ],
     "concept_refs": [
      "term.modern.nationalism",
      "term.early.minben"
     ],
     "text_refs": [
      "Nigeria Independence Act 1960"
     ],
     "formation_schema_ref": "",
     "triggering_facts": [
      "fact.20c.nigeria1960.independence",
      "fact.20c.nigeria1960.regions"
     ]
    },
    "linked_traditions": [
     "tradition.20c.nigeria1960.selfrule"
    ],
    "interface_hooks": [],
    "carriers": [
     "actor.20c.nigeria1960.federal",
     "actor.20c.nigeria1960.regions",
     "actor.20c.nigeria1960.chiefs"
    ],
    "organizations": [],
    "institutions": [],
    "channels": [],
    "patrons": [],
    "actions": [
     {
      "name": "独立/联邦/宪法/发展"
     }
    ],
    "texts_slogans": [
     "独立/联邦/主权/国家建设"
    ],
    "stance_to": {
     "relation": "联邦/地区/外资石油公司—租让/税收/分成—尼日尔三角洲/产地",
     "goal": "支持“独立—联邦—主权—国家建设（1960）”",
     "policy": ""
    },
    "allies": [
     {
      "name": "actor.20c.nigeria1960.regions"
     },
     {
      "name": "actor.20c.nigeria1960.chiefs"
     }
    ],
    "opponents": [
     {
      "name": "军队（1966 后续/条件性）"
     },
     {
      "name": "地区/政党"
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
     "fact.20c.nigeria1960.independence",
     "fact.20c.nigeria1960.regions"
    ],
    "cannot_if": [],
    "status": {
     "state": "在行（1960）；后续为条件。",
     "evidence": "Falola & Heaton 2008；Sklar 1963"
    },
    "sources": [
     {
      "label": "Falola & Heaton 2008；Sklar 1963",
      "type": "secondary",
      "note": "多视角。"
     }
    ],
    "reachability": {
     "rarity": "common",
     "basis": "1960 年入场即具",
     "path": "seat.20c.sub-saharan-africa.nigeria-1960 1960 初始思潮",
     "seat_refs": [
      "seat.20c.sub-saharan-africa.nigeria-1960"
     ],
     "year_window": [
      1960,
      2000
     ]
    }
   },
   {
    "id": "current.20c.nigeria1960.oil-economy",
    "context": {
     "region": "OZ-08",
     "era": "20c",
     "year": 1960,
     "band_id": "EXT20",
     "seat": "seat.20c.sub-saharan-africa.nigeria-1960",
     "society": "1960 尼日利亚—联邦/外资/石油公司/尼日尔三角洲/产地/工人",
     "conditions": [
      "fact.20c.nigeria1960.oil"
     ],
     "carriers": [
      "actor.20c.nigeria1960.federal",
      "actor.20c.nigeria1960.oil-foreign"
     ]
    },
    "local_name": "石油—联邦财政—外资—尼日尔三角洲（1960）",
    "gloss": "石油—联邦财政—外资—尼日尔三角洲（1960）；入场即具。",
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
      "tradition.20c.nigeria1960.selfrule"
     ],
     "concept_refs": [
      "term.early.reciprocity",
      "term.modern.nationalism"
     ],
     "text_refs": [
      "Nigeria Independence Act 1960"
     ],
     "formation_schema_ref": "",
     "triggering_facts": [
      "fact.20c.nigeria1960.oil"
     ]
    },
    "linked_traditions": [
     "tradition.20c.nigeria1960.selfrule"
    ],
    "interface_hooks": [],
    "carriers": [
     "actor.20c.nigeria1960.federal",
     "actor.20c.nigeria1960.oil-foreign"
    ],
    "organizations": [],
    "institutions": [],
    "channels": [],
    "patrons": [],
    "actions": [
     {
      "name": "石油/分成/租让/联邦财政"
     }
    ],
    "texts_slogans": [
     "石油/分成/联邦财政/外资"
    ],
    "stance_to": {
     "relation": "联邦/地区/外资石油公司—租让/税收/分成—尼日尔三角洲/产地",
     "goal": "支持“石油—联邦财政—外资—尼日尔三角洲（1960）”",
     "policy": ""
    },
    "allies": [
     {
      "name": "actor.20c.nigeria1960.federal"
     },
     {
      "name": "actor.20c.nigeria1960.oil-foreign"
     }
    ],
    "opponents": [
     {
      "name": "产地/社群/环境"
     },
     {
      "name": "产油国/OPEC（1973 后续/条件性）"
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
     "fact.20c.nigeria1960.oil"
    ],
    "cannot_if": [],
    "status": {
     "state": "在行（1960）；后续为条件。",
     "evidence": "Apter 2005；Osaghae 1998"
    },
    "sources": [
     {
      "label": "Apter 2005；Osaghae 1998",
      "type": "secondary",
      "note": "多视角。"
     }
    ],
    "reachability": {
     "rarity": "common",
     "basis": "1960 年入场即具",
     "path": "seat.20c.sub-saharan-africa.nigeria-1960 1960 初始思潮",
     "seat_refs": [
      "seat.20c.sub-saharan-africa.nigeria-1960"
     ],
     "year_window": [
      1960,
      2000
     ]
    }
   },
   {
    "id": "current.20c.nigeria1960.cocoa",
    "context": {
     "region": "OZ-08",
     "era": "20c",
     "year": 1960,
     "band_id": "EXT20",
     "seat": "seat.20c.sub-saharan-africa.nigeria-1960",
     "society": "1960 尼日利亚—小农/村社/市场妇女/营销局/中间商/酋长",
     "conditions": [
      "fact.20c.nigeria1960.cocoa"
     ],
     "carriers": [
      "actor.20c.nigeria1960.farmers-women",
      "actor.20c.nigeria1960.chiefs"
     ]
    },
    "local_name": "可可/花生/棕榈—小农—营销局—市场妇女（1960）",
    "gloss": "可可/花生/棕榈—小农—营销局—市场妇女（1960）；入场即具。",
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
      "tradition.20c.nigeria1960.community"
     ],
     "concept_refs": [
      "term.early.reciprocity",
      "term.early.customary-law"
     ],
     "text_refs": [
      "Nigeria Independence Act 1960"
     ],
     "formation_schema_ref": "",
     "triggering_facts": [
      "fact.20c.nigeria1960.cocoa"
     ]
    },
    "linked_traditions": [
     "tradition.20c.nigeria1960.community"
    ],
    "interface_hooks": [],
    "carriers": [
     "actor.20c.nigeria1960.farmers-women",
     "actor.20c.nigeria1960.chiefs"
    ],
    "organizations": [],
    "institutions": [],
    "channels": [],
    "patrons": [],
    "actions": [
     {
      "name": "小农/市场妇女/营销局/贸易"
     }
    ],
    "texts_slogans": [
     "可可/花生/棕榈/价格/市场"
    ],
    "stance_to": {
     "relation": "联邦/地区/外资石油公司—租让/税收/分成—尼日尔三角洲/产地",
     "goal": "支持“可可/花生/棕榈—小农—营销局—市场妇女（1960）”",
     "policy": ""
    },
    "allies": [
     {
      "name": "actor.20c.nigeria1960.farmers-women"
     }
    ],
    "opponents": [
     {
      "name": "营销局/中间商/外资"
     },
     {
      "name": "税收/价格/酋长"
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
     "fact.20c.nigeria1960.cocoa"
    ],
    "cannot_if": [],
    "status": {
     "state": "在行（1960）；后续为条件。",
     "evidence": "Watts 1983；Falola & Heaton 2008"
    },
    "sources": [
     {
      "label": "Watts 1983；Falola & Heaton 2008",
      "type": "secondary",
      "note": "多视角。"
     }
    ],
    "reachability": {
     "rarity": "common",
     "basis": "1960 年入场即具",
     "path": "seat.20c.sub-saharan-africa.nigeria-1960 1960 初始思潮",
     "seat_refs": [
      "seat.20c.sub-saharan-africa.nigeria-1960"
     ],
     "year_window": [
      1960,
      2000
     ]
    }
   }
  ],
  "programs": [
   {
    "program_id": "program.20c.nigeria1960.federal",
    "emic_name": "联邦政府—独立—联邦—发展（1960）",
    "gloss": "联邦政府—独立—联邦—发展（1960）；条件性。",
    "source_current_refs": [
     "current.20c.nigeria1960.independence",
     "current.20c.nigeria1960.oil-economy"
    ],
    "tradition_refs": [
     "tradition.20c.nigeria1960.selfrule"
    ],
    "concept_refs": [
     "term.modern.nationalism",
     "term.early.minben"
    ],
    "diagnosis": "联邦政府—独立—联邦—发展（1960）：多行动者/条件性/代价/争议。",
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
       "fact.20c.nigeria1960.independence"
      ],
      "note": "条件性。"
     }
    ],
    "timetable": {
     "order": [
      "1960 入场"
     ],
     "horizons": [
      {
       "year": 1960,
       "note": "入场"
      }
     ],
     "note": "条件性。"
    },
    "supporters": [
     {
      "name": "actor.20c.nigeria1960.federal"
     },
     {
      "name": "actor.20c.nigeria1960.regions"
     }
    ],
    "bearers": [
     "actor.20c.nigeria1960.federal",
     "农民/市场妇女"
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
      "name": "地区/政党"
     },
     {
      "name": "军队（1966 后续/条件性）"
     }
    ],
    "rivals": [],
    "relations_to_RGP": {
     "R": [
      "relation.20c.nigeria1960.oil",
      "relation.20c.nigeria1960.cocoa"
     ],
     "G": [
      "goal.20c.nigeria1960.independence"
     ],
     "P": [
      "policy.20c.nigeria1960.oil",
      "policy.20c.nigeria1960.education"
     ]
    },
    "conditions": {
     "appears_if": [
      "fact.20c.nigeria1960.independence"
     ],
     "cannot_if": [],
     "note": "入场即具；条件性/后续。"
    },
    "evidence_refs": [
     "ev.program.20c.nigeria1960.federal",
     "ev.actor.20c.nigeria1960.federal"
    ],
    "parent_refs": [],
    "split_refs": [],
    "merge_refs": [],
    "status": "organized",
    "provenance": {
     "period": "1960—（本席入局 1960）",
     "era_band": "EXT20",
     "year_start": 1960,
     "year_end": 2000,
     "region": "OZ-08"
    },
    "interface_hooks": [],
    "notes": "条件性。"
   },
   {
    "program_id": "program.20c.nigeria1960.regional",
    "emic_name": "地区—酋长—政党—自治/代表（1960）",
    "gloss": "地区—酋长—政党—自治/代表（1960）；条件性。",
    "source_current_refs": [
     "current.20c.nigeria1960.independence",
     "current.20c.nigeria1960.cocoa"
    ],
    "tradition_refs": [
     "tradition.20c.nigeria1960.community"
    ],
    "concept_refs": [
     "term.early.customary-law",
     "term.modern.nationalism"
    ],
    "diagnosis": "地区—酋长—政党—自治/代表（1960）：多行动者/条件性/代价/争议。",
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
       "fact.20c.nigeria1960.regions"
      ],
      "note": "条件性。"
     }
    ],
    "timetable": {
     "order": [
      "1960 入场"
     ],
     "horizons": [
      {
       "year": 1960,
       "note": "入场"
      }
     ],
     "note": "条件性。"
    },
    "supporters": [
     {
      "name": "actor.20c.nigeria1960.regions"
     },
     {
      "name": "actor.20c.nigeria1960.chiefs"
     }
    ],
    "bearers": [
     "actor.20c.nigeria1960.regions",
     "酋长/地区/农民"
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
      "name": "联邦政府"
     },
     {
      "name": "其他地区"
     }
    ],
    "rivals": [],
    "relations_to_RGP": {
     "R": [
      "relation.20c.nigeria1960.oil",
      "relation.20c.nigeria1960.cocoa"
     ],
     "G": [
      "goal.20c.nigeria1960.independence"
     ],
     "P": [
      "policy.20c.nigeria1960.cocoa"
     ]
    },
    "conditions": {
     "appears_if": [
      "fact.20c.nigeria1960.regions"
     ],
     "cannot_if": [],
     "note": "入场即具；条件性/后续。"
    },
    "evidence_refs": [
     "ev.program.20c.nigeria1960.regional",
     "ev.actor.20c.nigeria1960.federal"
    ],
    "parent_refs": [],
    "split_refs": [],
    "merge_refs": [],
    "status": "organized",
    "provenance": {
     "period": "1960—（本席入局 1960）",
     "era_band": "EXT20",
     "year_start": 1960,
     "year_end": 2000,
     "region": "OZ-08"
    },
    "interface_hooks": [],
    "notes": "条件性。"
   },
   {
    "program_id": "program.20c.nigeria1960.oil",
    "emic_name": "石油/外资—联邦财政—产地—分成（1960）",
    "gloss": "石油/外资—联邦财政—产地—分成（1960）；条件性。",
    "source_current_refs": [
     "current.20c.nigeria1960.oil-economy"
    ],
    "tradition_refs": [
     "tradition.20c.nigeria1960.selfrule"
    ],
    "concept_refs": [
     "term.early.reciprocity",
     "term.modern.nationalism"
    ],
    "diagnosis": "石油/外资—联邦财政—产地—分成（1960）：多行动者/条件性/代价/争议。",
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
       "fact.20c.nigeria1960.oil"
      ],
      "note": "条件性。"
     }
    ],
    "timetable": {
     "order": [
      "1960 入场"
     ],
     "horizons": [
      {
       "year": 1960,
       "note": "入场"
      }
     ],
     "note": "条件性。"
    },
    "supporters": [
     {
      "name": "actor.20c.nigeria1960.federal"
     },
     {
      "name": "actor.20c.nigeria1960.oil-foreign"
     }
    ],
    "bearers": [
     "actor.20c.nigeria1960.oil-foreign",
     "尼日尔三角洲社群/石油工人/农民"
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
      "name": "产地/社群/环境"
     },
     {
      "name": "产油国/OPEC（1973 后续/条件性）"
     }
    ],
    "rivals": [],
    "relations_to_RGP": {
     "R": [
      "relation.20c.nigeria1960.oil",
      "relation.20c.nigeria1960.cocoa"
     ],
     "G": [
      "goal.20c.nigeria1960.independence"
     ],
     "P": [
      "policy.20c.nigeria1960.oil"
     ]
    },
    "conditions": {
     "appears_if": [
      "fact.20c.nigeria1960.oil"
     ],
     "cannot_if": [],
     "note": "入场即具；条件性/后续。"
    },
    "evidence_refs": [
     "ev.program.20c.nigeria1960.oil",
     "ev.actor.20c.nigeria1960.federal"
    ],
    "parent_refs": [],
    "split_refs": [],
    "merge_refs": [],
    "status": "organized",
    "provenance": {
     "period": "1960—（本席入局 1960）",
     "era_band": "EXT20",
     "year_start": 1960,
     "year_end": 2000,
     "region": "OZ-08"
    },
    "interface_hooks": [],
    "notes": "条件性。"
   }
  ],
  "goalClusters": [
   {
    "id": "goal.20c.nigeria1960.independence",
    "seat_ref": "seat.20c.sub-saharan-africa.nigeria-1960",
    "statement": "1960 年：以联邦/地区/酋长/政党—独立/联邦/自治/代表回应统一与自治；以石油/外资/分成/营销局/小农/市场妇女回应收益与民生。",
    "genealogy": {
     "program_refs": [
      "program.20c.nigeria1960.federal",
      "program.20c.nigeria1960.regional",
      "program.20c.nigeria1960.oil"
     ],
     "current_refs": [
      "current.20c.nigeria1960.independence",
      "current.20c.nigeria1960.oil-economy",
      "current.20c.nigeria1960.cocoa"
     ],
     "tradition_refs": [
      "tradition.20c.nigeria1960.selfrule",
      "tradition.20c.nigeria1960.community"
     ],
     "coalition_interests": [],
     "dependencies": [],
     "external_pressures": [],
     "path_dependencies": [],
     "historical_commitments": []
    },
    "supporters": [
     {
      "name": "actor.20c.nigeria1960.federal"
     },
     {
      "name": "actor.20c.nigeria1960.regions"
     },
     {
      "name": "actor.20c.nigeria1960.chiefs"
     },
     {
      "name": "actor.20c.nigeria1960.farmers-women"
     }
    ],
    "payers": [
     {
      "name": "农民/小农/市场妇女/工人/尼日尔三角洲社群/城市贫民"
     }
    ],
    "opponents": [
     {
      "name": "军队（1966 后续/条件性）"
     },
     {
      "name": "地区/政党"
     },
     {
      "name": "外资/营销局"
     }
    ],
    "promise": "以独立/联邦/自治/代表/石油分成/价格/教育回应各方诉求。",
    "criteria": [
     {
      "criterion": "独立/联邦/地区/酋长/石油/营销局/教育是否推进",
      "test": [
       "fact.20c.nigeria1960.independence",
       "fact.20c.nigeria1960.regions",
       "fact.20c.nigeria1960.oil",
       "fact.20c.nigeria1960.cocoa"
      ]
     },
     {
      "criterion": "1966 政变/1967—70 比夫拉/1973 石油危机",
      "test": [
       "fact.20c.nigeria1960.later.coup-1966",
       "fact.20c.nigeria1960.later.biafra-1967",
       "fact.20c.nigeria1960.later.oil-boom-1970"
      ]
     }
    ],
    "horizon": "1960—（独立/联邦/地区/酋长/政党/石油/外资/营销局/小农）；1966 政变/1967—70 比夫拉/1973 石油危机为后续",
    "tensions": [
     "联邦 vs 地区/酋长/政党—自治/代表/财政；联邦制/条件性并写",
     "外资/石油公司 vs 产地/联邦/社区—租让/分成/土地/污染"
    ],
    "test_state": "untested",
    "reinterpretation_options": [
     "“独立/联邦/地区/酋长/政党”可被联邦/地区/酋长/农民/市场妇女/后世研究重释（独立/自治/代表/族群）；反对“族群冲突本质化/单一”。"
    ],
    "deviation_cost": {
     "coalition": "支持/合作受损",
     "current": "正当性/信任受损",
     "note": "不必为固定惩罚数值。"
    },
    "evidence": [
     {
      "id": "ev.goal.20c.nigeria1960.independence",
      "statement": "1960 年：以联邦/地区/酋长/政党—独立/联邦/自治/代表回应统一与自治；以石油/外资/分成/营销局/小农/市场妇女回应收益与民生。",
      "evidence_status": "attested",
      "source_refs": [
       "Nigeria Independence Act 1960",
       "Falola & Heaton 2008",
       "Osaghae 1998",
       "Sklar 1963",
       "Apter 2005"
      ]
     }
    ],
    "notes": "入口目标；后续为条件。"
   }
  ],
  "policyTemplates": [
   {
    "id": "policy.20c.nigeria1960.federation-framework",
    "domain": "membership",
    "name": "联邦—地区/酋长/营销局框架（1960 在行）",
    "proposed_by": [
     "actor.20c.nigeria1960.federal"
    ],
    "forum_requirements": [
     "venue.20c.nigeria1960.lagos"
    ],
    "vetoes": [],
    "executors": [
     "actor.20c.nigeria1960.federal"
    ],
    "clauses": [
     "1960 联邦/地区/酋长/营销局/石油框架在行：巴勒瓦/阿齐克韦/地区政党/酋长；联邦制/代表/税收/分成。。",
     "承担者：农民/小农/市场妇女/尼日尔三角洲社群—价格/税收/分成/土地；联邦/地区/酋长/外资—收益/秩序。。"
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
     "fact.20c.nigeria1960.independence",
     "fact.20c.nigeria1960.regions"
    ],
    "if_no_action": "不维持联邦/地区/酋长/营销局框架：自治/代表/财政/石油分成争议延续。。",
    "reversibility": "中等；可调整/后续。",
    "variants": [
     "1960 联邦/地区/酋长框架（入口）"
    ],
    "cross_context_examples": [
     {
      "context": "联邦—地区/酋长/营销局框架（1960 在行）",
      "outcome": "1960 联邦/地区/酋长/营销局/石油框架在行：巴勒瓦/阿齐克韦/地区政党/酋长。",
      "outcome_class": "A（条件具备）",
      "sources": [
       "Nigeria Independence Act 1960",
       "Falola & Heaton 2008"
      ]
     }
    ],
    "effect_hooks": [
     {
      "hook": "add_policy_clause",
      "params": {
       "clause_ref": "clause.policy.20c.nigeria1960.federation-framework"
      }
     }
    ],
    "interface_hooks": [],
    "applies_if": {
     "regions": [
      "OZ-08"
     ],
     "era_bands": [
      "EXT20"
     ],
     "years": [
      1960,
      1966
     ],
     "facts": [
      "fact.20c.nigeria1960.independence",
      "fact.20c.nigeria1960.regions"
     ],
     "note": "入口可提（1960）。"
    },
    "execution": {
     "executor": "actor.20c.nigeria1960.federal",
     "requires": [],
     "delayYears": 0,
     "durationYears": 5,
     "flows": [
      {
       "region": "OZ-08",
       "register": "nigeria1960_oil",
       "op": "add",
       "value": 0,
       "unit": "万桶/日（石油产量，示意估算）",
       "note": "条件性/示意估算；非固定加成。"
      }
     ]
    },
    "sources": [
     "Nigeria Independence Act 1960",
     "Falola & Heaton 2008"
    ],
    "notes": "在行框架模板。"
   },
   {
    "id": "policy.20c.nigeria1960.oil",
    "domain": "trade",
    "name": "石油—联邦财政/分成/产地（1960 方向）",
    "proposed_by": [
     "actor.20c.nigeria1960.federal"
    ],
    "forum_requirements": [
     "venue.20c.nigeria1960.lagos"
    ],
    "vetoes": [
     "外资/石油公司",
     "产地/社群"
    ],
    "executors": [
     "actor.20c.nigeria1960.federal",
     "actor.20c.nigeria1960.oil-foreign"
    ],
    "clauses": [
     "以石油/外资/分成/租让/联邦财政/产地—联邦/壳牌/BP/尼日尔三角洲；1973 石油危机/油价。。",
     "承担者：产地/社群/石油工人/农民—土地/污染/分成/代价；联邦/外资—收益/条件性。。"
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
     "fact.20c.nigeria1960.oil"
    ],
    "if_no_action": "不推进石油/分成/联邦财政：石油收益/外资/产地分成延宕。",
    "reversibility": "中等；可调整/后续。",
    "variants": [
     "1960 石油/分成方向（入口）"
    ],
    "cross_context_examples": [
     {
      "context": "石油—联邦财政/分成/产地（1960 方向）",
      "outcome": "以石油/外资/分成/租让/联邦财政/产地—联邦/壳牌/BP/尼日尔三角洲。",
      "outcome_class": "A（条件具备）",
      "sources": [
       "Apter 2005",
       "Falola & Heaton 2008"
      ]
     }
    ],
    "effect_hooks": [
     {
      "hook": "add_policy_clause",
      "params": {
       "clause_ref": "clause.policy.20c.nigeria1960.oil"
      }
     }
    ],
    "interface_hooks": [],
    "applies_if": {
     "regions": [
      "OZ-08"
     ],
     "era_bands": [
      "EXT20"
     ],
     "years": [
      1960,
      1966
     ],
     "facts": [
      "fact.20c.nigeria1960.oil"
     ],
     "note": "入口可提（1960）。"
    },
    "execution": {
     "executor": "actor.20c.nigeria1960.federal",
     "requires": [],
     "delayYears": 0,
     "durationYears": 5,
     "flows": [
      {
       "region": "OZ-08",
       "register": "nigeria1960_oil",
       "op": "add",
       "value": 15,
       "unit": "万桶/日（石油产量，示意估算）",
       "note": "条件性/示意估算；非固定加成。"
      }
     ]
    },
    "sources": [
     "Apter 2005",
     "Falola & Heaton 2008",
     "Osaghae 1998"
    ],
    "notes": "入口可提模板。"
   },
   {
    "id": "policy.20c.nigeria1960.cocoa",
    "domain": "land",
    "name": "农业—可可/花生/营销局/小农（1960 方向）",
    "proposed_by": [
     "actor.20c.nigeria1960.federal"
    ],
    "forum_requirements": [
     "venue.20c.nigeria1960.regions"
    ],
    "vetoes": [
     "中间商/酋长",
     "营销局/条件性"
    ],
    "executors": [
     "actor.20c.nigeria1960.federal",
     "actor.20c.nigeria1960.farmers-women"
    ],
    "clauses": [
     "以农业/可可/花生/棕榈/营销局/价格/小农/市场妇女—联邦/地区/小农。。",
     "承担者：小农/市场妇女/农民—价格/税收/劳动/负担；营销局/中间商/酋长—收益/条件性。。"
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
     "fact.20c.nigeria1960.cocoa"
    ],
    "if_no_action": "不推进农业/营销局/小农：价格/税收/营销局矛盾/小农负担延续。。",
    "reversibility": "中等；可调整/后续。",
    "variants": [
     "1960 农业/营销局/小农（入口）"
    ],
    "cross_context_examples": [
     {
      "context": "农业—可可/花生/营销局/小农（1960 方向）",
      "outcome": "以农业/可可/花生/棕榈/营销局/价格/小农/市场妇女—联邦/地区/小农。。",
      "outcome_class": "A（条件具备）",
      "sources": [
       "Watts 1983",
       "Falola & Heaton 2008"
      ]
     }
    ],
    "effect_hooks": [
     {
      "hook": "add_policy_clause",
      "params": {
       "clause_ref": "clause.policy.20c.nigeria1960.cocoa"
      }
     }
    ],
    "interface_hooks": [],
    "applies_if": {
     "regions": [
      "OZ-08"
     ],
     "era_bands": [
      "EXT20"
     ],
     "years": [
      1960,
      1966
     ],
     "facts": [
      "fact.20c.nigeria1960.cocoa"
     ],
     "note": "入口可提（1960）。"
    },
    "execution": {
     "executor": "actor.20c.nigeria1960.federal",
     "requires": [],
     "delayYears": 0,
     "durationYears": 5,
     "flows": [
      {
       "region": "OZ-08",
       "register": "nigeria1960_cocoa",
       "op": "add",
       "value": 10,
       "unit": "万吨（可可/花生出口，示意估算）",
       "note": "条件性/示意估算；非固定加成。"
      }
     ]
    },
    "sources": [
     "Watts 1983",
     "Falola & Heaton 2008"
    ],
    "notes": "入口可提模板。"
   },
   {
    "id": "policy.20c.nigeria1960.education",
    "domain": "education",
    "name": "教育—联邦/地区/学校/识字（1960 方向）",
    "proposed_by": [
     "actor.20c.nigeria1960.federal"
    ],
    "forum_requirements": [
     "venue.20c.nigeria1960.lagos"
    ],
    "vetoes": [
     "地区/宗教/条件性",
     "财政/条件性"
    ],
    "executors": [
     "actor.20c.nigeria1960.federal",
     "actor.20c.nigeria1960.regions"
    ],
    "clauses": [
     "以教育/学校/识字/联邦—地区—联邦/地区/教师/学生。。",
     "承担者：农民/市场妇女/儿童/少数群体—学费/劳动/机会；联邦/地区/教师—资源/条件性。。"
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
     "fact.20c.nigeria1960.independence",
     "fact.20c.nigeria1960.regions"
    ],
    "if_no_action": "不推进教育/学校/识字：地区/城乡/性别差距延续。。",
    "reversibility": "中等；可调整/后续。",
    "variants": [
     "1960 教育/学校方向（入口）"
    ],
    "cross_context_examples": [
     {
      "context": "教育—联邦/地区/学校/识字（1960 方向）",
      "outcome": "以教育/学校/识字/联邦—地区—联邦/地区/教师/学生。。",
      "outcome_class": "A（条件具备）",
      "sources": [
       "Falola & Heaton 2008",
       "Osaghae 1998"
      ]
     }
    ],
    "effect_hooks": [
     {
      "hook": "add_policy_clause",
      "params": {
       "clause_ref": "clause.policy.20c.nigeria1960.education"
      }
     }
    ],
    "interface_hooks": [],
    "applies_if": {
     "regions": [
      "OZ-08"
     ],
     "era_bands": [
      "EXT20"
     ],
     "years": [
      1960,
      1968
     ],
     "facts": [
      "fact.20c.nigeria1960.independence",
      "fact.20c.nigeria1960.regions"
     ],
     "note": "入口可提（1960）。"
    },
    "execution": {
     "executor": "actor.20c.nigeria1960.federal",
     "requires": [],
     "delayYears": 0,
     "durationYears": 5,
     "flows": [
      {
       "region": "OZ-08",
       "register": "nigeria1960_schools",
       "op": "add",
       "value": 8,
       "unit": "所（学校，示意估算）",
       "note": "条件性/示意估算；非固定加成。"
      }
     ]
    },
    "sources": [
     "Falola & Heaton 2008",
     "Osaghae 1998"
    ],
    "notes": "入口可提模板。"
   }
  ],
  "policies": [
   {
    "id": "clause.20c.nigeria1960.federation-framework",
    "clauseId": "clause.20c.nigeria1960.federation-framework",
    "policyRef": "policy.20c.nigeria1960.federation-framework",
    "status": "in_force",
    "inForce": true,
    "enactedYear": 1960,
    "proposedBy": "actor.20c.nigeria1960.federal",
    "forum": "venue.20c.nigeria1960.lagos",
    "executors": [
     "actor.20c.nigeria1960.federal"
    ],
    "program_refs": [
     "program.20c.nigeria1960.federal"
    ],
    "evidence_refs": [
     "ev.clause.20c.nigeria1960.federation-framework"
    ],
    "text": "1960 联邦/地区/酋长/营销局/石油框架在行：联邦/巴勒瓦/阿齐克韦/地区政党/酋长；联邦制/代表/税收/分成；承担者：农民/小农/市场妇女/尼日尔三角洲社群—价格/税收/分成/土地。",
    "execution": {
     "executor": "actor.20c.nigeria1960.federal",
     "requires": [
      "fact.20c.nigeria1960.independence",
      "fact.20c.nigeria1960.regions"
     ],
     "delayYears": 0,
     "durationYears": 5,
     "flows": [
      {
       "region": "OZ-08",
       "register": "nigeria1960_oil",
       "op": "add",
       "value": 0,
       "unit": "万桶/日（石油产量，示意估算）",
       "note": "条件性/示意估算；非固定加成。"
      }
     ]
    },
    "notes": "在行 clause；引用框架模板。"
   }
  ],
  "obligations": [
   {
    "id": "obligation.20c.nigeria1960.cocoa",
    "instance": "relation.20c.nigeria1960.cocoa",
    "type": "可可/花生/营销局/税收/价格—小农/市场妇女—联邦/地区/中间商",
    "terms": "小农/市场妇女—可可/花生/棕榈/劳动/价格/税收；营销局/中间商/酋长/联邦—税收/收益。",
    "status": "active",
    "addedYear": 1960,
    "executor": "actor.20c.nigeria1960.farmers-women",
    "execution": {
     "executor": "actor.20c.nigeria1960.farmers-women",
     "requires": [
      "fact.20c.nigeria1960.cocoa"
     ],
     "delayYears": 0,
     "durationYears": 5,
     "flows": [
      {
       "region": "OZ-08",
       "register": "nigeria1960_cocoa",
       "op": "add",
       "value": 8,
       "unit": "万吨（可可/花生出口，示意估算）",
       "note": "条件性/示意估算；非固定加成。"
      }
     ]
    },
    "consequence": {
     "note": "拖欠/逃避→价格/税收/营销局/小农负担问题延续；无固定数值。"
    },
    "evidence_refs": [
     "ev.obligation.20c.nigeria1960.cocoa"
    ],
    "notes": "义务：小农/市场妇女/营销局；1960 内即具。"
   }
  ],
  "outcomes": [
   {
    "id": "outcome.20c.nigeria1960.independence",
    "who_orders": [
     {
      "name": "联邦/地区/酋长/外资/石油公司—独立/联邦/分成"
     }
    ],
    "who_executes": [
     {
      "name": "联邦/地区/酋长/政党/外资/小农/市场妇女"
     }
    ],
    "who_bears": [
     {
      "name": "农民/小农/市场妇女/石油工人/尼日尔三角洲社群/城市贫民/少数群体"
     }
    ],
    "harms": [
     "联邦/地区/酋长/税收—负担/代表不足/不平等",
     "石油/外资/租让/污染—尼日尔三角洲社群/农民/工人代价",
     "营销局/价格/税收/中间商—小农/市场妇女负担",
     "评价争议"
    ],
    "magnitude": {
     "basis": "1960 独立/联邦/石油/出口/税收等无单一确数；参与/收入/分布统计有争议；本席不写精确数字；以示意/估算标注。",
     "note": "不写具体数字。"
    },
    "distribution": "上层/支持群体—获益/条件性；民众/基层/被排除者—承担/代价。",
    "text_concise": "1960 独立/联邦/地区/酋长/政党/石油/外资—小农/市场妇女/尼日尔三角洲社群承担；联邦/石油/不平等并写。",
    "text_explicit": "1960.10.1 独立；联邦/地区/酋长/政党/宪法；石油/外资/壳牌/BP/尼日尔三角洲/分成；可可/花生/棕榈/营销局/小农/市场妇女；联邦/巴勒瓦/阿齐克韦/地区政党/酋长；农民/小农/市场妇女/尼日尔三角洲社群/城市贫民承担/参与；1963 共和国/1966 政变/1967—70 比夫拉/1973 石油危机为后续；不是“族群冲突本质/联邦必然崩解/石油单一恩赐或诅咒/单一罪责”。",
    "mechanism_effects": [
     "emit_consequence",
     "set_flag",
     "change_register"
    ],
    "sources": [
     "Nigeria Independence Act 1960",
     "Falola & Heaton 2008",
     "Osaghae 1998",
     "Sklar 1963",
     "Apter 2005"
    ],
    "contestation": [
     {
      "note": "1960 独立/联邦/地区/酋长/石油/外资/营销局有争议；不同史料立场不同；本席不写单一结论/精确数字。"
     }
    ],
    "memory": {
     "note": "Nigeria Independence Act 1960/议会记录/报刊/回忆录/后世研究（Falola & Heaton、Osaghae、Sklar、Apter、Watts）记 1960 独立/联邦/石油/小农；农民/市场妇女/尼日尔三角洲社群多经他者记录。"
    },
    "accounting": {
     "counted": [
      "联邦/地区/酋长/政党/外资—独立/联邦/分成/代表",
      "石油/营销局/学校—制度"
     ],
     "uncounted": [
      "农民/小农/市场妇女/石油工人/尼日尔三角洲社群/城市贫民/少数群体—代价/负担",
      "被排除者/不平等"
     ],
     "note": "上记为内部/对照用；不设总分/善良分/统一胜利/排名。"
    }
   }
  ],
  "facts": [
   {
    "id": "fact.20c.nigeria1960.independence",
    "region_id": "OZ-08",
    "domain": "独立—联邦（1960.10.1）",
    "aspect": "合",
    "statement": "1960.10.1 独立—联邦/地区/酋长/政党/宪法/议会；联邦/巴勒瓦/阿齐克韦；1963 共和国/1966 政变为后续。",
    "evidence": "Nigeria Independence Act 1960；Falola & Heaton 2008。",
    "carrier": [
     "actor.20c.nigeria1960.federal",
     "actor.20c.nigeria1960.regions"
    ],
    "constraint": "1960 即具；1963/1966/1967—70；条件性/争议。",
    "trend": {
     "direction": "improving",
     "evidence": "独立—联邦（1960.10.1）：入场即具/条件性。"
    },
    "valid_from": 1960,
    "valid_to": 2000,
    "sources": [
     "Nigeria Independence Act 1960",
     "Falola & Heaton 2008"
    ]
   },
   {
    "id": "fact.20c.nigeria1960.regions",
    "region_id": "OZ-08",
    "domain": "北区/东区/西区—酋长/政党/自治/代表（1960）",
    "aspect": "合",
    "statement": "1960 北区/东区/西区—酋长/埃米尔/地区政党（NPC/NCNC/AG）—自治/代表/土地/税收；联邦政府；多派别/地域/条件性。",
    "evidence": "Sklar 1963；Falola & Heaton 2008。",
    "carrier": [
     "actor.20c.nigeria1960.regions",
     "actor.20c.nigeria1960.chiefs"
    ],
    "constraint": "1960 即具；1963/1966 为后续；条件性/争议。",
    "trend": {
     "direction": "stable",
     "evidence": "北区/东区/西区—酋长/政党/自治/代表（1960）：入场即具/条件性。"
    },
    "valid_from": 1960,
    "valid_to": 2000,
    "sources": [
     "Sklar 1963",
     "Falola & Heaton 2008"
    ]
   },
   {
    "id": "fact.20c.nigeria1960.oil",
    "region_id": "OZ-08",
    "domain": "石油—外资—尼日尔三角洲—分成（1960）",
    "aspect": "安",
    "statement": "1960 石油/外资/壳牌/BP/尼日尔三角洲/产地/租让/分成/联邦财政/污染；1973 石油危机/油价为后续。",
    "evidence": "Apter 2005；Falola & Heaton 2008。",
    "carrier": [
     "actor.20c.nigeria1960.federal",
     "actor.20c.nigeria1960.oil-foreign"
    ],
    "constraint": "1960 即具；1973/石油危危机；条件性/争议。",
    "trend": {
     "direction": "improving",
     "evidence": "石油—外资—尼日尔三角洲—分成（1960）：入场即具/条件性。"
    },
    "valid_from": 1960,
    "valid_to": 2000,
    "sources": [
     "Apter 2005",
     "Falola & Heaton 2008"
    ]
   },
   {
    "id": "fact.20c.nigeria1960.cocoa",
    "region_id": "OZ-08",
    "domain": "可可/花生/棕榈—小农—营销局—市场妇女（1960）",
    "aspect": "安",
    "statement": "1960 可可/花生/棕榈—小农/市场妇女/营销局/中间商/酋长—价格/税收/贸易；联邦/地区/不平等；条件性/争议。",
    "evidence": "Watts 1983；Falola & Heaton 2008。",
    "carrier": [
     "actor.20c.nigeria1960.farmers-women",
     "actor.20c.nigeria1960.chiefs"
    ],
    "constraint": "1960 即具；1973/石油出口；条件性/争议。",
    "trend": {
     "direction": "stable",
     "evidence": "可可/花生/棕榈—小农—营销局—市场妇女（1960）：入场即具/条件性。"
    },
    "valid_from": 1960,
    "valid_to": 2000,
    "sources": [
     "Watts 1983",
     "Falola & Heaton 2008"
    ]
   }
  ],
  "registers": [
   {
    "id": "register.nigeria1960_oil",
    "region": "OZ-08",
    "register": "nigeria1960_oil",
    "value": 20,
    "unit": "万桶/日（石油产量，示意估算）",
    "year": 1960,
    "basis": "1960 石油产量示意；入口 20；估算口径",
    "note": "登记量；非精确统计/非固定加成。"
   },
   {
    "id": "register.nigeria1960_cocoa",
    "region": "OZ-08",
    "register": "nigeria1960_cocoa",
    "value": 300,
    "unit": "万吨（可可/花生出口，示意估算）",
    "year": 1960,
    "basis": "1960 可可/花生出口示意；入口 300；估算口径",
    "note": "登记量；非精确统计/非固定加成。"
   },
   {
    "id": "register.nigeria1960_schools",
    "region": "OZ-08",
    "register": "nigeria1960_schools",
    "value": 100,
    "unit": "所（学校，示意估算）",
    "year": 1960,
    "basis": "1960 学校示意；入口 100；估算口径",
    "note": "登记量；非精确统计/非固定加成。"
   }
  ],
  "flows": [
   {
    "id": "flow.nigeria1960_oil",
    "region": "OZ-08",
    "register": "nigeria1960_oil",
    "op": "add",
    "value": 5,
    "unit": "万桶/日（石油产量，示意估算）",
    "requires": [
     "fact.20c.nigeria1960.oil"
    ],
    "startYear": 1961,
    "endYear": 1976,
    "note": "1961—75 石油产量年度流量；试点估算，待校准。",
    "evidence_refs": [
     "Nigeria Independence Act 1960"
    ]
   }
  ],
  "nodes": [
   {
    "id": "node.20c.oil-crisis-1973",
    "name": "1973 石油危机（阿以战争—石油禁运—油价—滞胀—第三世界债务）",
    "summary": "1973 阿以战争/石油禁运/油价/滞胀/第三世界债务—产油国/OPEC/公司/消费国/工人/穷人/环境；选择：产油国主权/提价/禁运/国有化，或谈判/公司调整/节能；承担者：消费者/石油工人/发展中国家穷人/环境；地缘—公司—消费国—产油国民众并写。",
    "trigger": {
     "appears_if": [
      {
       "kind": "year",
       "op": "gte",
       "value": 1973
      }
     ],
     "deadlineYears": 2,
     "precursorYears": 1,
     "windowYears": 1,
     "once": true,
     "precursor": [
      "1967 阿以战争/1970s 石油需求/美元/ OPEC—1973 禁运/油价/滞胀"
     ]
    },
    "evidence_refs": [
     "OPEC 1973 documents",
     "Apter 2005"
    ],
    "steps": [
     {
      "id": "step-oil-1973",
      "prompt": "1973 年：阿以战争/石油禁运/油价/滞胀—产油国主权/提价/禁运，还是谈判/公司调整/节能？",
      "options": [
       {
        "id": "producer-sovereignty",
        "label": "产油国主权—提价/禁运/国有化/分成（产油国/OPEC；条件性）",
        "executor": "actor.20c.nigeria1960.global",
        "conditions": [],
        "effects": [
         {
          "hook": "change_register",
          "params": {
           "region": "OZ-08",
           "register": "nigeria1960_oil",
           "op": "add",
           "value": 20,
           "unit": "万桶/日（石油产量，示意估算）"
          }
         },
         {
          "hook": "set_flag",
          "params": {
           "key": "nga.node.oil-1973.producer",
           "value": true
          }
         }
        ],
        "H": {
         "who_orders": "产油国/OPEC/阿以战争/禁运—提价/国有化/分成",
         "who_executes": "产油国/OPEC/国有公司",
         "who_bears": [
          "消费者/石油工人/发展中国家穷人/环境/产油国民众"
         ],
         "harms": [
          "禁运/提价/滞胀—消费者/穷人负担/失业/通胀",
          "石油工人/产油国民众—分配/劳动/污染/环境代价",
          "第三世界债务/地缘/条件性"
         ],
         "text_concise": "1973 产油国主权/提价/禁运；消费者/石油工人/发展中国家穷人承担/参与。",
         "text_explicit": "1973 石油危机—产油国主权/提价/禁运/国有化/分成：产油国/OPEC/阿以战争；消费者/石油工人/发展中国家穷人/环境/产油国民众承受禁运/提价/滞胀/失业/通胀/债务/污染；第三世界债务/地缘。",
         "mechanism_effects": [
          "change_register",
          "set_flag"
         ]
        }
       },
       {
        "id": "negotiate-adjust",
        "label": "谈判/逐步提价—消费国/公司调整/节能",
        "executor": "actor.20c.nigeria1960.oil-foreign",
        "conditions": [],
        "effects": [
         {
          "hook": "set_flag",
          "params": {
           "key": "nga.node.oil-1973.negotiate",
           "value": true
          }
         },
         {
          "hook": "change_register",
          "params": {
           "region": "OZ-08",
           "register": "nigeria1960_oil",
           "op": "add",
           "value": 8,
           "unit": "万桶/日（石油产量，示意估算）"
          }
         }
        ],
        "H": {
         "who_orders": "消费国/公司/产油国—谈判/调整/节能",
         "who_executes": "跨国石油公司/消费国/产油国",
         "who_bears": [
          "消费者/石油工人/发展中国家穷人/环境/产油国民众"
         ],
         "harms": [
          "谈判/调整—油价/利润/分配/消费者负担",
          "石油工人/产油国民众/环境—代价/条件性",
          "第三世界债务/地缘/条件性"
         ],
         "text_concise": "1973 谈判/公司调整/节能；消费者/石油工人/发展中国家穷人承担/参与。",
         "text_explicit": "1973 石油危机—谈判/逐步提价/消费国/公司调整/节能：跨国石油公司/消费国/产油国；消费者/石油工人/发展中国家穷人/环境/产油国民众承受油价/利润/分配/债务/污染；第三世界债务/地缘。",
         "mechanism_effects": [
          "change_register",
          "set_flag"
         ]
        }
       }
      ],
      "default": "producer-sovereignty"
     },
     {
      "id": "step-oil-income",
      "prompt": "1973 后：石油收入/第三世界债务/滞胀—联邦/产油国如何使用收入，或消费国/公司节能调整？",
      "options": [
       {
        "id": "public-investment",
        "label": "联邦/产油国—石油收入用于公共投资/分成/债务",
        "executor": "actor.20c.nigeria1960.federal",
        "conditions": [],
        "effects": [
         {
          "hook": "set_flag",
          "params": {
           "key": "nga.node.oil-1973.invest",
           "value": true
          }
         },
         {
          "hook": "change_register",
          "params": {
           "region": "OZ-08",
           "register": "nigeria1960_schools",
           "op": "add",
           "value": 6,
           "unit": "所（学校，示意估算）"
          }
         }
        ],
        "H": {
         "who_orders": "联邦/产油国—石油收入/公共投资/分成/债务",
         "who_executes": "联邦/产油国/部门",
         "who_bears": [
          "产油国民众/农民/石油工人/发展中国家穷人/环境"
         ],
         "harms": [
          "石油收入/分配—不平等/地区/债务/环境",
          "石油工人/产油国民众/农民—劳动/土地/污染/代价",
          "条件性"
         ],
         "text_concise": "1973 后—联邦/产油国石油收入/公共投资/分成/债务；产油国民众/农民/石油工人承担/参与。",
         "text_explicit": "1973 后石油收入使用：联邦/产油国—石油收入用于公共投资/分成/债务；产油国民众/农民/石油工人/发展中国家穷人承受不平等/地区/债务/污染/劳动代价。",
         "mechanism_effects": [
          "change_register",
          "set_flag"
         ]
        }
       },
       {
        "id": "consumer-adjust",
        "label": "消费国/公司/节能—市场调整/替代/债务",
        "executor": "actor.20c.nigeria1960.global",
        "conditions": [],
        "effects": [
         {
          "hook": "set_flag",
          "params": {
           "key": "nga.node.oil-1973.consumer",
           "value": true
          }
         },
         {
          "hook": "change_register",
          "params": {
           "region": "OZ-08",
           "register": "nigeria1960_oil",
           "op": "sub",
           "value": 5,
           "unit": "万桶/日（石油产量，示意估算）"
          }
         }
        ],
        "H": {
         "who_orders": "消费国/公司/节能—市场调整/替代/债务",
         "who_executes": "消费国/公司/国际组织",
         "who_bears": [
          "消费者/石油工人/发展中国家穷人/环境/产油国民众"
         ],
         "harms": [
          "节能/调整/债务—消费者/穷人/产油国负担",
          "石油工人/环境—代价/条件性",
          "第三世界债务/地缘/条件性"
         ],
         "text_concise": "1973 后—消费国/公司/节能/替代/债务；消费者/石油工人/发展中国家穷人承担。",
         "text_explicit": "1973 后消费国/公司/节能—市场调整/替代/债务：消费国/公司/国际组织；消费者/石油工人/发展中国家穷人/环境/产油国民众承受节能/调整/债务/失业/通胀/污染；第三世界债务/地缘。",
         "mechanism_effects": [
          "change_register",
          "set_flag"
         ]
        }
       }
      ],
      "default": "public-investment"
     }
    ],
    "defaultOutcome": {
     "effects": [
      {
       "hook": "set_flag",
       "params": {
        "key": "node.20c.oil-crisis-1973.default",
        "value": true
       }
      }
     ],
     "H": {
      "who_orders": "产油国/OPEC/公司/消费国—1973 石油危机",
      "who_executes": "产油国/公司/消费国/国际组织",
      "who_bears": [
       "消费者/石油工人/发展中国家穷人/环境/产油国民众"
      ],
      "harms": [
       "禁运/提价/滞胀—消费者/穷人/失业/通胀/债务",
       "石油工人/环境/产油国民众—劳动/污染/分配",
       "地缘/条件性"
      ],
      "text_concise": "1973 石油危机未定或走样—消费者/石油工人/发展中国家穷人/环境承担。",
      "text_explicit": "1973 石油危机—产油国/OPEC/公司/消费国/阿以战争；消费者/石油工人/发展中国家穷人/环境/产油国民众承受禁运/提价/滞胀/失业/通胀/债务/污染；第三世界债务/地缘。",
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
        "key": "node.20c.oil-crisis-1973.done",
        "value": true
       }
      }
     ],
     "H": {
      "who_orders": "1973 后—产油国/公司/消费国/第三世界/工人",
      "who_executes": "产油国/公司/消费国/国际组织/工人",
      "who_bears": [
       "消费者/石油工人/发展中国家穷人/环境/产油国民众"
      ],
      "harms": [
       "1973 后—油价/债务/滞胀/分配/环境余波；消费者/穷人/工人/产油国民众代价/分化",
       "第三世界债务/地缘/条件性"
      ],
      "text_concise": "1973 后—产油国/公司/消费国/第三世界/工人余波；消费者/穷人/工人/产油国民众承担/分化。",
      "text_explicit": "1973 后余波：产油国/OPEC/公司/消费国/第三世界/工人；消费者/石油工人/发展中国家穷人/环境/产油国民众的代价/分化/债务；第三世界债务/地缘/条件性。",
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
    "id": "event.20c.nigeria1960.oil-accord",
    "name": "石油收入与联邦分成—结构性阈值（1960s—70s 条件）",
    "summary": "石油产量/收入达阈值（nigeria1960_oil≥60 持续 2 年）后：石油收入/联邦分成/产地/外资争议—联邦分成还是公司/产地安排？；承担者：产地/尼日尔三角洲社群/石油工人/农民/消费者；各地差异并写。",
    "trigger": {
     "appears_if": [
      {
       "kind": "year",
       "op": "gte",
       "value": 1962
      }
     ],
     "windowYears": 1,
     "once": true,
     "severity": "major",
     "ignorable": true,
     "thresholds": [
      {
       "register": "nigeria1960_oil",
       "region": "OZ-08",
       "op": "gte",
       "value": 60,
       "years": 2
      }
     ]
    },
    "options": [
     {
      "id": "federal-share",
      "label": "联邦主导—石油收入/分成/联邦财政/产地补偿",
      "executor": "actor.20c.nigeria1960.federal",
      "conditions": [],
      "effects": [
       {
        "hook": "change_register",
        "params": {
         "region": "OZ-08",
         "register": "nigeria1960_oil",
         "op": "add",
         "value": 5,
         "unit": "万桶/日（石油产量，示意估算）"
        }
       },
       {
        "hook": "set_flag",
        "params": {
         "key": "nga.event.oil-accord.federal",
         "value": true
        }
       }
      ],
      "H": {
       "who_orders": "联邦/地区/石油公司—石油收入/分成/联邦财政",
       "who_executes": "联邦/地区/石油公司/部门",
       "who_bears": [
        "尼日尔三角洲社群/石油工人/农民/市场妇女/城市贫民"
       ],
       "harms": [
        "石油/分成/租让—产地/社群土地/污染/不平等",
        "联邦/地区/分配争议",
        "条件性"
       ],
       "text_concise": "石油收入达阈值—联邦分成/产地补偿；尼日尔三角洲社群/石油工人/农民承担/参与。",
       "text_explicit": "石油产量/收入达阈值（nigeria1960_oil≥60 持续 2 年）后：联邦主导—石油收入/分成/联邦财政/产地补偿；尼日尔三角洲社群/石油工人/农民/市场妇女承受土地/污染/不平等/分配争议。",
       "mechanism_effects": [
        "change_register",
        "set_flag"
       ]
      }
     },
     {
      "id": "company-regions",
      "label": "公司/产地安排—外资/地区/分成谈判",
      "executor": "actor.20c.nigeria1960.oil-foreign",
      "conditions": [],
      "effects": [
       {
        "hook": "set_flag",
        "params": {
         "key": "nga.event.oil-accord.company",
         "value": true
        }
       },
       {
        "hook": "change_register",
        "params": {
         "region": "OZ-08",
         "register": "nigeria1960_cocoa",
         "op": "add",
         "value": 10,
         "unit": "万吨（可可/花生出口，示意估算）"
        }
       }
      ],
      "H": {
       "who_orders": "外资/石油公司/地区—租让/分成/谈判",
       "who_executes": "壳牌/BP/外资/地区",
       "who_bears": [
        "尼日尔三角洲社群/石油工人/农民/消费者"
       ],
       "harms": [
        "租让/分成/利润—产地/环境/社群代价",
        "外资/地区/联邦—对立/条件性",
        "条件性"
       ],
       "text_concise": "石油收入达阈值—公司/产地安排；尼日尔三角洲社群/石油工人/农民承担/参与。",
       "text_explicit": "石油产量/收入达阈值后：公司/产地安排—外资/地区/分成谈判；壳牌/BP/外资/地区；尼日尔三角洲社群/石油工人/农民/消费者承受环境/土地/分配/价格代价。",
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
        "key": "event.20c.nigeria1960.oil-accord.default",
        "value": true
       }
      }
     ],
     "H": {
      "who_orders": "联邦/公司/地区—石油收入/分成",
      "who_executes": "联邦/地区/石油公司",
      "who_bears": [
       "尼日尔三角洲社群/石油工人/农民/市场妇女/城市贫民"
      ],
      "harms": [
       "石油/分成/租让—产地/社群/环境/不平等问题延续",
       "分配/联邦—地区争议",
       "条件性"
      ],
      "text_concise": "石油收入阈值达—分成/产地问题未决或走样；尼日尔三角洲社群/石油工人/农民承担。",
      "text_explicit": "石油收入达阈值后分成/产地问题未决或走样：联邦/地区/公司/外资；尼日尔三角洲社群/石油工人/农民/市场妇女/城市贫民承受土地/污染/不平等/分配争议。",
      "mechanism_effects": [
       "change_register",
       "set_flag"
      ]
     }
    },
    "evidence_refs": [
     "Nigeria Independence Act 1960",
     "Falola & Heaton 2008",
     "Apter 2005"
    ]
   }
  ],
  "failureConditions": [
   {
    "id": "failure.20c.nigeria1960.federal-crisis",
    "name": "尼日利亚联邦危机—军政/地区分裂（1966 后续条件）",
    "kind": "fragmentation",
    "description": "1966 军政/地区/石油/联邦财政危机—条件性；入口不满足（fact 为 false、石油未达 120）。",
    "appears_if": [
     "fact.20c.nigeria1960.later.coup-1966"
    ],
    "thresholds": [
     {
      "register": "nigeria1960_oil",
      "region": "OZ-08",
      "op": "gte",
      "value": 120,
      "years": 2
     }
    ],
    "yearsToTrigger": 2,
    "evidence_refs": [
     "Falola & Heaton 2008",
     "Osaghae 1998"
    ],
    "whoBears": [
     "农民/小农/市场妇女/尼日尔三角洲社群/少数群体/平民"
    ],
    "effects": [
     {
      "hook": "set_flag",
      "params": {
       "key": "nigeria.failure.federal-crisis",
       "value": true
      }
     }
    ],
    "H": {
     "who_bears": [
      "农民/小农/市场妇女/尼日尔三角洲社群/少数群体/平民"
     ],
     "harms": [
      "军政/地区分裂/石油/联邦财政危机的代价—农民/市场妇女/尼日尔三角洲/少数群体/平民",
      "冲突/流离/贫困"
     ],
     "text_concise": "尼日利亚联邦危机—军政/地区分裂（1966 后续条件）：农民/市场妇女/尼日尔三角洲/少数群体/平民承担。",
     "text_explicit": "尼日利亚联邦危机—1966 军政/地区分裂/石油/联邦财政危机（后续条件；入口不满足）：农民/小农/市场妇女/尼日尔三角洲社群/少数群体/平民承受冲突/流离/贫困/石油污染/分配代价。"
    }
   }
  ]
 }
};
export default EXT20_SEAT;
