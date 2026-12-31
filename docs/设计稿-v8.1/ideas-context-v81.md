# 从“26 个思潮家族”到历史情境中的思想生成

## ——v8.1 思潮粒度研究：给系统、世界与内容架构的证据与设计启示

> 《执国》v8.1 历史研究 · 2026-12-31 · tree-f08566b58a567bf5 / v81-ideas-context  
> 只做研究与设计启示，不改仓库、不写代码或 UI。用户对 v8.0 的批评——**“石器时代的人会产生什么自由主义的思潮吗？不会吧，具体情况具体分析”**——是对的。本稿不是把 26 个家族换成 20 个，而是换掉“思潮是跨时代可枚举模块”的本体。

**总命题**：生产/生活处境先改变**问题与经验**；长期**思想资源**（宗教、礼法、经典、亲属伦理、法律、哲学、习俗）被重新解释；在具体**载体**（士人、教团、行会、官僚、军官、妇女/亲属网络、城市、移民等）与**机构**（书院、寺庙/教会、学校、报刊、议会、社团、宫廷等）中，才形成**当下思潮/运动**及**行动纲领**。思潮可被命名、分裂、融合、收编、压制、误读、反噬；没有跨时代通用的“主义菜单”。

## 一、为什么 v8.0 的“家族制”仍不成立

v8.0 设每文明 4–6 个“家族”、共 26 个（澜河5、塞尔文6、海砧6、北原4、南洲5），配组织度 0–4、资源、议程、salience，并按代生成 1–2 个新家族，允许分裂、融合、衰亡（[systems-design-v8.md](./systems-design-v8.md)）。它取消了“支持度百分比”、强调思潮有载体与机构，这个直觉是对的；但整套设计仍是**固定、可计算、按文明配额的家族册**，问题有五：

1. **混装异类。** 儒学、伊斯兰、佛教是长期传统、经典、制度与生活方式的复合体；自由主义、社会主义、民族主义是近代意识形态与运动；宪章派、青年奥斯曼人、道学是特定情境的组织化思潮。把它们并列成同一“家族”、共用组织度/资源/议程字段，是虚假的可比性。它们还高度重叠：一个人可同时是基督徒、保皇派、地方自治派。
2. **固定名额与全球 ID 是内容规划，不是历史结构。** 每文明 4–6 个服务于排版与生产，但非文字社会可能没有“政治思潮”这一分化单位，现代工业社会则可能有几十个相互重叠的宗派、政党与运动。固定名额会逼每个社会“凑齐政治光谱”，并把地方、妇女、被奴役者、被殖民者吞没。数量应由证据决定：0、1、很多，或根本没有可命名的思潮。
3. **跨时代 ID 必然时代错置。** 只要自由主义、社会主义、民族主义、保守主义、女权主义、废奴主义作为“可生成家族”存在于前现代，条件引擎迟早就因 F 变量满足而生成它们——即使没有法律人格、契约市场、代表制度、报纸、工会与工厂。反过来，天命、礼、ma'at、dharma、fiqh 也不能与“自由主义”并列成同一层级：它们属于不同宇宙论与法律世界。现代术语本身有历史，不是“人类政治思想的基本元素”。
4. **严格量化复活了它声称取消的东西。** 组织度 0–4、salience、资源、支持者、每代新增上限会进入 AI 选择、玩家资助/打压与目标排序，最后变成“哪种思潮更强”的可优化分数。不同情境的“组织”不可通约：寺院、行会、报刊网络、政党不能共用一个 0–4；即便只作内部辅助，也难免伪精确与跨时代排序。
5. **模块化生命周期忽略模糊与沉默。** “生成→分裂→融合→衰亡”预设了可命名、有组织、可确认边界；但许多思潮是弥散的、无名的、被误读的，失败后转入地下或口耳相传，被压迫者的观念常不留文本。只认“有组织、可命名”会漏掉沉默者，也会把“组织度低”误读为“不重要”。

应保留的正确直觉：思潮有载体、机构、文本、仪式、网络、资源，有相对自主性；会分裂、融合、被收编、被压制、反噬；会超前或滞后。要改的是本体与量化方式，不是抛弃“思潮”。

## 二、历史情境化：不同时代/文明能产生什么，为什么

### 1. 史前、新石器与非文字社会：亲属、祖先、互惠与神圣秩序

旧石器、新石器与非文字社会没有现代“政治意识形态”，但不等于没有政治。亲属与婚姻交换、祖先与祖灵、互惠与礼物、神圣秩序、仪式、图腾、长老/萨满/氏族议事构成权威与义务的语汇（Lévi-Strauss 1949；Mauss 1925；Sahlins 1972；Clastres 1974；Wengrow & Graeber 2021）。对首领的约束、平分机制、避让与迁徙都是政治；只是不必以“纲领—政党—意识形态”出现。同时避免浪漫化：这类社会同样有等级、性别支配、复仇、排斥与暴力（Scott 2017）。应读为“亲属—仪式—互惠”的权威结构，不是“原始民主”或“尚未开化”。

### 2. 早期国家：农业、贡赋、神庙/宫室与宇宙论王权

农业剩余、贡赋、战争与人口集中，使神庙/宫室、书吏/账册（或结绳）、常备武力、宇宙论王权成为可能（Yoffee 2005；Scott 2017）。埃及的 ma'at（秩序/正义）与法老的中保；两河的神庙、王权与法典（如《汉谟拉比法典》）；商代甲骨占卜与王室祖先祭祀，周人以“天命/德”解释兴亡（Keightley 2000；Chang 1980；Loewe & Shaughnessy 1999）；阿兹特克、玛雅、印加的宇宙论王权与贡赋。这些不是社会契约、个人权利或“公共舆论”；批评暴君常以失德、失礼、失天命表述，不是权利学说。也避免“水利专制”单因：治水组织并非铁律决定专制，战争、贡赋与城市更关键。

### 3. 古代与“轴心时代”：礼、法、救赎、公民与宇宙秩序

雅斯贝尔斯（1949）的“轴心时代”是争议性假设：它高估同步性、忽略相互接触与地区差异，但提醒我们公元前一千年左右中国、印度、希腊、以色列等出现了反思性思想（Eisenstadt 1986；Bellah & Joas 2012）。中国：礼、仁、道、法、墨；诸子有后世追认与分类，孔子、孟子、荀子、老庄、商鞅/韩非、墨翟各有立场（Bol 1992）。印度：沙门思潮、佛教、耆那教与婆罗门传统；“印度教”作为统一宗教是近代建构（Sontheimer & Kulke 1989；Thapar 2002）。希腊：城邦公民自由、公民大会、法律与哲学；但公民权排除妇女、外邦人与奴隶，“民主”并非雅典人的自我描述。罗马：共和、法学家、公民权/万民法与帝国（Pocock 1975）。西亚—北非：先知、律法、一神崇拜与祭司制度。

### 4. 中世纪：宗教—封建—游牧与法律/身份网络

欧洲：教会法、教皇与皇帝/国王之争、领主司法、庄园与身份等级、城市自治特许、大学与经院、修道院与异端（Burns 1988；Reynolds 1994）。伊斯兰：fiqh 与 ulema、qadi、苏丹与哈里发、shura、苏菲教团、经学院（madrasa）、瓦克夫，以及 falsafa 与神学的争论（Hallaq 2009；Crone 2004）。南亚：dharma、王权与种姓/村社、寺庙经济与巴克提虔信；“印度教”标签化约了多元传统。中国：礼法、科举、道学/理学、书院、宗族与乡约（Bol 1992；Elman 2000）。草原：亲属—部落习惯法、腾格里信仰、忽里台议事与可汗权威。这些是长期思想资源与制度安排，不是现代“意识形态”。

### 5. 早期现代：印刷、商业、城市、殖民与主权

印刷、城市、商业与信贷、火药与远洋航行、宗教分裂与殖民扩张，以及财政—军事国家、常备军与国债，改变了传播与制度条件（Eisenstein 1979；Skinner 1978）。宗教改革与反宗教改革、宗教战争（如三十年战争）、主权学说、自然法与社会契约、重商主义、公民共和、启蒙与公共领域，都在这些条件下被反复论证（Grotius 1625；Hobbes 1651；Locke 1689；Pocock 1975；Habermas 1962/1989）。但宗教改革不是世俗化：它以神学之争为主，强化了教派与教会权威；启蒙不等于世俗化或民主；殖民话语与被殖民者的反殖民挪用同时存在——双方都援用、改写这些语汇。

### 6. 工业与现代：诸种“主义”各自的条件

工资劳动、工厂、铁路、城市、大众报刊、帝国与奴隶制，创造了新的经验与行动者（Thompson 1963；Engels 1845；Hobsbawm 1962）。现代国家制度、义务教育、电报与大众报刊、政党政治，又为“主义”的组织与动员提供了条件。自由主义约在19世纪初成形，社会主义在19世纪初出现，民族主义自18世纪末—19世纪，保守主义在法国大革命之后，女权主义在19—20世纪，废奴主义在18世纪末以后（Freeden 2015；Gellner 1983；Hobsbawm 1990；Davis 1975；Offen 2000；Bevir 2011）。这些不是工业化的自动产物：工业化没有自动带来民主或社会主义；英国、德国、俄国路径不同。非欧洲：奥斯曼的坦齐马特（1839、1856）、青年奥斯曼人（1865）、泛伊斯兰与青年土耳其（1908）；中国的自强与新学、印度的民族主义与反殖民、日本的明治。它们用本地宗教、礼法、语言翻译并改造这些语汇（Mardin 1962；Findley 2010；Chatterjee 1993；Fairbank & Liu 1980；Sarkar 1983；Jansen 2000）。

## 三、概念区分：不要把“思想资源”直接当“当下思潮”

- **长期思想资源/传统 vs 当下思潮/运动**：传统是经典、宗教、礼法、亲属伦理、法律、哲学、习俗，可被不同阵营援引——儒家经典被王安石、司马光、道学共同援用；圣经被路德与天主教双方援引；fiqh 被苏丹与乌里玛援用。传统可存续数百年，也可死、可复兴、可被误读。
- **观念/话语/意识形态/纲领**：观念是较散的看法；话语是问题与语汇的框架；意识形态是社会群体的系统化政治信念；纲领是具体行动方案。四者不可混用。
- **载体与机构**：载体是阶级/等级、士人、教士/乌里玛、僧团/教团、行会、官僚、军队/军官、妇女/亲属网络、城市、移民等；机构是书院、寺庙/教会、经学院、学校、报刊/印刷、议会、社团、行会、宫廷等。载体不限于阶级。
- **传播**：翻译、误读、借用、本土化、拒斥，不是技术扩散；自然法、权利、宗教的非欧接受都是改造。
- **相对自主与反决定论**：思想可超前或滞后；印刷不自动产生宗教改革，工业化不自动产生民主/社会主义；不能经济还原，也不能观念自由漂浮。

## 四、给游戏机制的具体设计启示（不是 UI）

### 4.1 换掉“家族”：三层对象

- **思想资源 repertoire**：长期传统/经典/礼法/习俗；字段：名称、时代/地区、文本与语言、核心语汇、制度载体、可被援用的方式、证据。
- **当下形成物 formation**：特定处境中的思潮/运动/网络；字段：情境标签（时代/地区/危机）、自称/他称、核心诉求、文本/仪式/实践、载体/机构、资源/保护人、派系、同盟/对手、行动方式、所用思想资源、相对自主与演变、出现条件、禁止条件、当时话语、证据。
- **纲领 program**：具体政策/行动承诺束；字段：要求、对象、手段、时间表、与思潮/联盟的关系。

记录“谁在说、依据什么文本/传统、借哪些机构、要什么、谁能压制/收买”，不记“支持度”。

### 4.2 生成逻辑：条件生成“问题与语汇”，不生成“名称”

经验/利益/危机 × 既有结构/传统/识字/传播/外部接触 → 问题与旧语汇 → 载体/机构 → 诉求/文本/行动 → 命名/组织化/传播/分裂/压制 → 成败/潜伏。同一条件可产生多个相互竞争的思潮、只有无名不满、或什么都不产生；也可产生“复古”而非新东西；名称常是后来追加的。不按 F 直接生成“主义”。

### 4.3 反时代错置：四重校验

①**名称/语义**：自称是否用此词？语义与今天是否相同？禁止把后世标签当自我认同。②**制度/载体**：是否有机构、网络、传播渠道、资源？没有就不得生成。③**物质/法律关系**：是否有相应的法律人格、契约/市场、地权、阶级关系？④**谱系/证据**：文本、考古或他者记录是否支持？谱系可追？缺证据宁可不生成。

**自由主义条件**（争议性的“家族相似”条件组，非所有学者同意的充分必要条件）：个体法律主体、契约与市场关系、印刷/公共讨论、代表/参与制度、国家—教会或领主权力分离、商业城市与识字/文士网络、宗教改革/启蒙话语。条件不齐也可能有局部自由语汇，但不宜称自由主义。

### 4.4 替代量化：用证据性谓词/能力，不用支持度

以“能否集会、有无固定场所/学校/报刊、资助与保护、能否动员、被禁/流亡、文本/请愿/罢工/暴动”等证据性谓词替代组织度 0–4、salience、支持度。只在同一情境内限定比较，不跨时代/文明排序。不读心：对沉默者用实践、仪式、考古、他者记录间接呈现。系统不设 universal_family_id、support_score、组织度 0–4、salience 总分。

### 4.5 跨文明传播：翻译、误读、借用、本土化、拒斥

传播链：出发资源/人物/文本 → 路线/中介 → 接受地载体/机构 → 翻译/误读 → 本地政治 → 接受/拒斥/混合/再出口。例：佛教入华“格义”（老庄/玄学词汇比附般若）；希腊哲学入阿拉伯（Hunayn ibn Ishaq；《亚里士多德神学》实为普罗提诺改写）；天主教入日本（“大日”误译，1614年禁教）；新学入奥斯曼（坦齐马特、青年奥斯曼人用伊斯兰语汇论证宪政）。传播不是“科技扩散”。

### 4.6 与合法性、目标、政策接口

目标仍按 b：formation/纲领 × 联盟 × 外部压力 × 历史承诺 × 能力 → 目标簇；玩家在簇中选择/组合/解释，偏离付支持与合法性代价；无“家族支持度→目标”自动加权。思潮影响合法性、目标词汇、政策可行性、动员与联盟；可超前/滞后、被统治者挪用、被收买、被压制后地下化、反噬。

### 4.7 给系统/世界的规则清单

- 无 universal_family_id、support_score、组织度 0–4、salience 总分；不固定每文明 4–6 个；不设支持度百分比。
- 用区域—时代知识包，不用全球家族表；新增文明=新知识包+规则+审核，不是新增 4–6 个家族。
- AI 生成需四重校验与证据；缺证据不生成；自称/他称/当时话语分开存。
- 思潮各有出现条件、禁止条件、载体/机构/渠道、证据、分裂/融合/衰亡；与六环 F/R/G/P 接口。
- 对接：regional-historian 做地区审核；content-architect 定义 schema/QA；world-architect 保证多洲多时代覆盖与可变时间压缩。

## 五、例子、负清单与内容边界

### 5.1 跨时代例子（9 个；条件→可出现的思潮/主张是示例，不是菜单）

| # | 情境 | 条件 | 可出现的思潮/主张（示例，非全量） | 不应出现/需额外条件 |
|---|---|---|---|---|
| 1 | 旧石器/新石器、非文字 | 亲属、互惠、祖灵、仪式、长老/萨满 | 图腾谱系、礼物义务、禁忌、对首领的约束 | 无自由主义/民族主义/社会主义/现代人权 |
| 2 | 青铜早期国家（商周、埃及、两河） | 农业剩余、贡赋、文字/占卜、神庙/王权、战争 | ma'at、天命/德、祖先祭祀、王权中保 | 无个人权利/公民大会；不能用“水利专制”单因 |
| 3 | 春秋战国 | 礼崩、官僚化、列国竞争、士人流动 | 儒（礼/仁）、道、法、墨、阴阳 | 无“意识形态”/政党；后世分类≠时人自称 |
| 4 | 轴心印度/希腊/罗马 | 沙门、城邦、共和与法 | 佛教/耆那教、公民自由、自然法/万民法 | 无统一的“印度教”；公民权排除妇女、奴隶、外邦人 |
| 5 | 阿拔斯伊斯兰 | 翻译、商业、经学院、伊斯兰法 | fiqh、ulema、苏菲、falsafa、王权咨询 | 无“伊斯兰意识形态”/世俗主义/民族国家 |
| 6 | 中世纪欧洲/南亚/中国/草原 | 教会/领主/大学、寺庙/种姓、科举/书院、部落习惯法 | 教会法、异端、dharma、巴克提、理学、忽里台 | 无“世俗化”/“印度教”/“自由主义” |
| 7 | 近代早期商业—印刷—宗教分裂 | 印刷、城市、战乱、殖民、远洋 | 宗教改革、主权、自然法/契约、重商、公民共和、启蒙 | 非自动；同一印刷被天主教与君主使用 |
| 8 | 工业英国/工业现代 | 工厂、铁路、工资劳动、报刊、帝国/奴隶制 | 自由主义、社会主义、宪章、工会、女权、废奴、民族主义、保守主义 | 非“工业化→民主/社会主义”；德俄路径不同 |
| 9 | 非欧现代（奥斯曼/中国/印度/日本） | 军事—财政危机、外债、新学校/报刊、列强压力 | 坦齐马特、青年奥斯曼人、泛伊斯兰、反殖民民族主义、明治 | 不是“现代化=世俗化/西化” |

### 5.2 反时代错置负清单与“当时话语”

- **自由主义** → 史前/古代/中世纪禁用；用自由/自治/特权/豁免/礼法/德/道/仁/法/正义/公民/共和，但不等同。
- **民族主义** → 族类/王国/天下/教团/乡土/臣民/王国共同体；需印刷、国家教育、政治动员。
- **社会主义** → 均田/公田/共有/济贫/互助等，但不是19世纪社会主义。
- **现代人权** → 礼/法/正义/特权/豁免/自然法/ius；语义不同。
- **阶级** → 等级/种姓/行会/士绅/农民；现代阶级需条件。
- **世俗化** → 王权/教权/宗教改革/政教关系/正统/异端；宗教改革不是世俗化。
- **公共舆论/政党** → 清议/朝议/乡论/布告/请愿/朋党/学派/教团/派系。
- “经济/宗教/意识形态”作为现代分析范畴不可无中介套用；禁止“前自由主义/前民族主义”式预告；不得把“阶层民主+奴隶制”当雅典人自称。

### 5.3 哪些可作游戏内容，哪些不宜游戏化

不宜：跨时代家族数/ID、意识形态支持率、思想等级、0–4 组织度、4–6 家族配额、菜单选意识形态、研习解锁主义、所有成员共有一种信念、文明思想总分、给沉默者编造统一教义。

可游戏化：亲属/仪式/法律/土地/税役/学校/文本/翻译/事件等具体条件与证据；思潮通过“谁在说、谁被禁/资助、哪些文本流传、哪份请愿/暴动出现”进入合法性、目标、政策与联盟。

**对用户“具体分析”的回应**：具体分析＝每个思潮条目都带时代/地区/条件/载体/证据，不能从总表里挑；同名在不同处境中的含义、行动方式与正当性来源可以不同；条件不成立时，允许没有思潮、只有无名的实践或不满。

## 六、来源

**旧稿复用**：本稿沿用 [research-forces-ideas.md](./research-forces-ideas.md) 的理论/印刷/中国/工业/奥斯曼条目，以及 [research-modes.md](../zhiguo-v7-design/research-modes.md) 的 Mauss、Graeber 等条目；v8.0 家族制见 [systems-design-v8.md](./systems-design-v8.md)；用户决定见 [BRIEF-V81.md](./BRIEF-V81.md)。下列为本次新增/核对的主要来源。

**语境主义/思想史方法**
- Quentin Skinner, “Meaning and Understanding in the History of Ideas,” *History and Theory* 8, no. 1 (1969): 3–53；*Liberty before Liberalism* (Cambridge University Press, 1998).
- J. G. A. Pocock, *The Machiavellian Moment* (Princeton University Press, 1975)；Reinhart Koselleck, *Futures Past* (1979; MIT Press, 1985).
- S. N. Eisenstadt, “Multiple Modernities,” *Daedalus* 129, no. 1 (2000): 1–29；Michael Freeden and Andrew Vincent, eds., *Comparative Political Thought: Theorizing Practices* (Routledge, 2013).
- Lionel M. Jensen, *Manufacturing Confucianism: Chinese Traditions and Universal Civilization* (Duke University Press, 1997)；Günther D. Sontheimer and Hermann Kulke, eds., *Hinduism Reconsidered* (Manohar, 1989).

**早期社会、早期国家、轴心时代**
- Claude Lévi-Strauss, *Les structures élémentaires de la parenté* (1949)；Marshall Sahlins, *Stone Age Economics* (Aldine, 1972)；Pierre Clastres, *La société contre l'État* (1974; English 1977)；James C. Scott, *Against the Grain* (Yale University Press, 2017)；David Wengrow and David Graeber, *The Dawn of Everything* (FSG, 2021).
- Norman Yoffee, *Myths of the Archaic State* (Cambridge University Press, 2005)；Henri Frankfort, *Kingship and the Gods* (University of Chicago Press, 1948)；Jan Assmann, *The Mind of Egypt* (1996; English 2002).
- David N. Keightley, *The Ancestral Landscape* (University of California Press, 2000)；Kwang-chih Chang, *Shang Civilization* (Yale University Press, 1980)；Michael Loewe and Edward L. Shaughnessy, eds., *The Cambridge History of Ancient China* (Cambridge University Press, 1999).
- Karl Jaspers, *The Origin and Goal of History* (1949; Yale University Press, 1953)；S. N. Eisenstadt, ed., *The Origins and Diversity of Axial Age Civilizations* (SUNY Press, 1986)；Robert N. Bellah and Hans Joas, eds., *The Axial Age and Its Consequences* (Harvard University Press, 2012).
- Peter K. Bol, *"This Culture of Ours"* (Stanford University Press, 1992)；Benjamin A. Elman, *A Cultural History of Civil Examinations in Late Imperial China* (University of California Press, 2000)；Romila Thapar, *Early India* (Allen Lane, 2002)；Stanley J. Tambiah, *World Conqueror and World Renouncer* (Cambridge University Press, 1976).

**中世纪、早期现代、现代与非欧洲现代**
- J. H. Burns, ed., *The Cambridge History of Medieval Political Thought, c.350–c.1450* (Cambridge University Press, 1988)；Susan Reynolds, *Fiefs and Vassals* (Oxford University Press, 1994)；Wael B. Hallaq, *An Introduction to Islamic Law* (Cambridge University Press, 2009)；Patricia Crone, *God's Rule: Government and Islam* (Columbia University Press, 2004).
- Quentin Skinner, *The Foundations of Modern Political Thought* (Cambridge University Press, 1978)；J. H. Burns and Mark Goldie, eds., *The Cambridge History of Political Thought 1450–1700* (Cambridge University Press, 1991).
- Gareth Stedman Jones and Gregory Claeys, eds., *The Cambridge History of Nineteenth-Century Political Thought* (Cambridge University Press, 2011)；Michael Freeden, *Liberalism: A Very Short Introduction* (Oxford University Press, 2015)；Ernest Gellner, *Nations and Nationalism* (Cornell University Press, 1983)；Eric Hobsbawm, *Nations and Nationalism since 1780* (Cambridge University Press, 1990).
- Edmund Burke, *Reflections on the Revolution in France* (1790)；David Brion Davis, *The Problem of Slavery in the Age of Revolution, 1770–1823* (Cornell University Press, 1975)；*Inhuman Bondage* (Oxford University Press, 2006)；Karen Offen, *European Feminisms, 1700–1950* (Stanford University Press, 2000)；Mark Bevir, *The Making of British Socialism* (Princeton University Press, 2011).
- Şerif Mardin, *The Genesis of Young Ottoman Thought* (Princeton University Press, 1962)；Selim Deringil, *The Well-Protected Domains* (I. B. Tauris, 1998)；Carter V. Findley, *Turkey, Islam, Nationalism, and Modernity* (Yale University Press, 2010).
- Partha Chatterjee, *The Nation and Its Fragments* (Princeton University Press, 1993)；John K. Fairbank and Kwang-Ching Liu, eds., *The Cambridge History of China, Vol. 11: Late Ch'ing* (Cambridge University Press, 1980)；Merle Goldman and Leo Ou-fan Lee, eds., *An Intellectual History of Modern China* (Cambridge University Press, 2002)；Sumit Sarkar, *Modern India: 1885–1947* (Macmillan, 1983)；Marius B. Jansen, *The Making of Modern Japan* (Harvard University Press, 2000).

**翻译/误读/本土化**
- Erik Zürcher, *The Buddhist Conquest of China* (Brill, 1959; 3rd ed. 2007)；Dimitri Gutas, *Greek Thought, Arabic Culture* (Routledge, 1998)；Richard Walzer, *Greek into Arabic* (Harvard University Press, 1962)；George Elison, *Deus Destroyed* (Harvard University Press, 1973; 1988).

**核查说明**：v8.0 的 26 家族/0–4 组织度/每代生成等描述核自项目 `systems-design-v8.md` 及附录；用户决定核自 `BRIEF-V81.md`；早期社会、轴心时代、伊斯兰法/政治、印刷/翻译、现代诸思潮、奥斯曼/中国/印度/日本等关键事实与书目，经 web_search 与出版社/图书馆目录/摘要交叉核对；部分期刊页有付费墙或反爬，书目以出版社/WorldCat/图书馆目录为准。本稿为研究与设计建议，不是实现规范；未改动仓库或其他研究稿。
