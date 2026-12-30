/* IELTS Decode · 扩容题库：90组新增高频同替 + 24张排雷卡 + 12题听力拆弹 + 18题T/F/NG&Y/N/NG沙盒 + 24张微概念百科卡 + 2套听力混合模考 + 2套阅读混合模考 */
window.IELTS_GYM_MOCK_EXPANSION = {
  /* ==================== 1. 新增 90 组剑雅高频同义替换（p61–p150） ==================== */
  extraParaphraseBank: [
    // 一、商业与经济 (15: p61–p75)
    { id: 'p61', category: '商业与经济', skill: '阅读', original: 'lucrative market', paraphrase: 'highly profitable sector', contextEn: 'Cold-chain logistics has emerged as a lucrative market for logistics firms.', contextZh: '冷链物流已成为物流企业利润丰厚的细分市场。', note: 'lucrative = profitable / money-making' },
    { id: 'p62', category: '商业与经济', skill: '听&读', original: 'consumer backlash', paraphrase: 'strong public disapproval', contextEn: 'Hidden surge fees provoked an immediate consumer backlash online.', contextZh: '隐形涨价费立即在网上引发了消费者强烈抵制。', note: 'backlash = hostile reaction / public resistance' },
    { id: 'p63', category: '商业与经济', skill: '阅读', original: 'curb inflation', paraphrase: 'control rising prices', contextEn: 'Central banks raised borrowing rates in an effort to curb inflation.', contextZh: '各国央行提高借贷利率以遏制通货膨胀。', note: 'curb / rein in / restrain = control' },
    { id: 'p64', category: '商业与经济', skill: '听&读', original: 'revenue streams', paraphrase: 'sources of income', contextEn: 'Regional theatres diversified their revenue streams through daytime workshops.', contextZh: '地方剧院通过开设日间工作坊拓展了收入来源。', note: 'revenue stream = income source / earnings channel' },
    { id: 'p65', category: '商业与经济', skill: '阅读', original: 'monopolise supply', paraphrase: 'dominate the market completely', contextEn: 'Two mining conglomerates sought to monopolise supply of raw cobalt.', contextZh: '两家矿业巨头试图完全垄断钴原料供应。', note: 'monopolise = control exclusively' },
    { id: 'p66', category: '商业与经济', skill: '听&读', original: 'cost-prohibitive', paraphrase: 'too expensive to afford', contextEn: 'Custom battery packs remained cost-prohibitive for small delivery fleets.', contextZh: '定制电池组对小型配送车队而言依然昂贵得难以承受。', note: 'prohibitive = unaffordable / excessively costly' },
    { id: 'p67', category: '商业与经济', skill: '阅读', original: 'spur innovation', paraphrase: 'encourage new inventions', contextEn: 'Stricter fuel standards can spur innovation across rival carmakers.', contextZh: '更严格的燃油标准能够刺激竞争车企开展创新。', note: 'spur / stimulate / foster = encourage' },
    { id: 'p68', category: '商业与经济', skill: '阅读', original: 'thin profit margins', paraphrase: 'very small earnings per sale', contextEn: 'Independent bookshops operate on notoriously thin profit margins.', contextZh: '独立书店长期在微薄的利润空间下运营。', note: 'margin = profit gap between cost and price' },
    { id: 'p69', category: '商业与经济', skill: '听&读', original: 'outsourced production', paraphrase: 'contracted manufacturing to external firms', contextEn: 'Many apparel brands outsourced production to overseas factories.', contextZh: '许多服装品牌将生产环节外包给了海外工厂。', note: 'outsource = delegate to outside suppliers' },
    { id: 'p70', category: '商业与经济', skill: '阅读', original: 'deteriorating liquidity', paraphrase: 'worsening cash flow', contextEn: 'Delayed client invoices left start-ups facing deteriorating liquidity.', contextZh: '客户延迟结款让初创企业面临现金流恶化。', note: 'liquidity = available cash / cash flow' },
    { id: 'p71', category: '商业与经济', skill: '听&读', original: 'niche audience', paraphrase: 'small specialised group of buyers', contextEn: 'Artisanal vinyl records initially appealed to a niche audience.', contextZh: '手工黑胶唱片最初只吸引小众专业消费群体。', note: 'niche = specialised small market segment' },
    { id: 'p72', category: '商业与经济', skill: '阅读', original: 'subsidised tariffs', paraphrase: 'government-supported lower rates', contextEn: 'Farmers relied on subsidised tariffs to irrigate arid fields.', contextZh: '农民依赖政府补贴后的低电价灌溉干旱农田。', note: 'subsidise = financially support with public funds' },
    { id: 'p73', category: '商业与经济', skill: '阅读', original: 'stagnant wages', paraphrase: 'pay that failed to rise', contextEn: 'Housing affordability worsened amid a decade of stagnant wages.', contextZh: '在工资十年停滞不前的背景下，住房负担能力恶化。', note: 'stagnant = flat / showing no growth' },
    { id: 'p74', category: '商业与经济', skill: '听&读', original: 'brand loyalty', paraphrase: 'repeated preference for one company', contextEn: 'Frequent software bugs can erode hard-won brand loyalty overnight.', contextZh: '频繁的软件故障可能在一夜之间瓦解来之不易的品牌忠诚度。', note: 'erode loyalty = weaken repeat custom' },
    { id: 'p75', category: '商业与经济', skill: '阅读', original: 'economies of scale', paraphrase: 'lower unit costs through bulk output', contextEn: 'Gigafactories achieved economies of scale that halved solar panel prices.', contextZh: '超级工厂凭借规模经济效应将太阳能板价格砍半。', note: '剑雅商科高频概念：量产摊薄单价' },

    // 二、教育与认知 (15: p76–p90)
    { id: 'p76', category: '教育与认知', skill: '阅读', original: 'rote memorisation', paraphrase: 'learning by mechanical repetition', contextEn: 'Critics argue that rote memorisation rarely builds analytical thinking.', contextZh: '批评者认为死记硬背很少能培养分析思维。', note: 'rote = repetitive mechanical drilling' },
    { id: 'p77', category: '教育与认知', skill: '听&读', original: 'cognitive overload', paraphrase: 'too much information to process', contextEn: 'Cluttered presentation slides trigger cognitive overload in novice learners.', contextZh: '凌乱的演示幻灯片会让初学者产生认知过载。', note: 'cognitive = mental / relating to thinking' },
    { id: 'p78', category: '教育与认知', skill: '阅读', original: 'retention of knowledge', paraphrase: 'ability to remember what was learned', contextEn: 'Spaced retrieval quizzes dramatically boost long-term retention of knowledge.', contextZh: '间隔提取测验大幅提升了长期知识留存率。', note: 'retain / retention = remember / keep in memory' },
    { id: 'p79', category: '教育与认知', skill: '阅读', original: 'intrinsic motivation', paraphrase: 'internal drive to learn', contextEn: 'External cash prizes sometimes weaken students\' intrinsic motivation.', contextZh: '外部现金奖励有时反而会削弱学生的内在学习动力。', note: 'intrinsic（内在）vs extrinsic（外在）高频反义对' },
    { id: 'p80', category: '教育与认知', skill: '听&读', original: 'formative assessment', paraphrase: 'ongoing progress feedback', contextEn: 'Weekly lab reflections serve as formative assessment rather than final grades.', contextZh: '每周实验反思用作过程性反馈，而非期末打分。', note: 'formative（过程诊断）vs summative（终结考核）' },
    { id: 'p81', category: '教育与认知', skill: '阅读', original: 'neuroplasticity', paraphrase: 'the brain\'s capacity to rewire itself', contextEn: 'Learning a musical instrument demonstrates remarkable adult neuroplasticity.', contextZh: '学习乐器展现了成年人大脑惊人的神经可塑性。', note: 'plasticity = adaptability / ability to reshape' },
    { id: 'p82', category: '教育与认知', skill: '阅读', original: 'peer collaboration', paraphrase: 'working jointly with classmates', contextEn: 'Structured peer collaboration helped shy pupils explain tricky proofs.', contextZh: '结构化的同伴协作帮助内向学生讲解复杂证明。', note: 'peer = fellow student / equal-age colleague' },
    { id: 'p83', category: '教育与认知', skill: '听&读', original: 'attention span', paraphrase: 'length of sustained focus', contextEn: 'Rapid short-video feeds may shorten readers\' sustained attention span.', contextZh: '快节奏短视频流可能缩短读者的持续专注时长。', note: 'attention span = concentration duration' },
    { id: 'p84', category: '教育与认知', skill: '阅读', original: 'spatial reasoning', paraphrase: 'mental manipulation of shapes and space', contextEn: 'Building physical block models strengthens children\'s spatial reasoning.', contextZh: '搭建实体积木模型能强化儿童的空间推理能力。', note: 'spatial = relating to 3D space & geometry' },
    { id: 'p85', category: '教育与认知', skill: '阅读', original: 'curriculum reform', paraphrase: 'overhaul of what schools teach', contextEn: 'The ministry launched a nationwide curriculum reform to add data literacy.', contextZh: '教育部启动全国课程改革，纳入数据素养模块。', note: 'curriculum = syllabus / course content' },
    { id: 'p86', category: '教育与认知', skill: '听&读', original: 'metacognitive skills', paraphrase: 'awareness of one\'s own learning process', contextEn: 'Top performers use metacognitive skills to spot gaps in understanding early.', contextZh: '高分学习者运用元认知技能及早发现理解漏洞。', note: 'meta- = 对认知本身的监控与反思' },
    { id: 'p87', category: '教育与认知', skill: '阅读', original: 'bilingual proficiency', paraphrase: 'fluency in two languages', contextEn: 'Early bilingual proficiency correlates with faster task-switching abilities.', contextZh: '早期双语熟练度与更快的任务切换能力呈正相关。', note: 'proficiency = fluency / high competence' },
    { id: 'p88', category: '教育与认知', skill: '阅读', original: 'confirmation bias', paraphrase: 'tendency to favour supporting evidence', contextEn: 'Confirmation bias leads readers to dismiss statistics that clash with their views.', contextZh: '确认偏误让读者忽略与自身立场冲突的统计数据。', note: 'bias = prejudice / systematic distortion' },
    { id: 'p89', category: '教育与认知', skill: '听&读', original: 'tailored instruction', paraphrase: 'customised teaching methods', contextEn: 'Small seminar groups enable tailored instruction for varying backgrounds.', contextZh: '小班研讨使教师能针对不同背景提供定制化教学。', note: 'tailored = personalised / adapted' },
    { id: 'p90', category: '教育与认知', skill: '阅读', original: 'empirically verified', paraphrase: 'proven through observation and experiments', contextEn: 'Popular learning-style labels have never been empirically verified.', contextZh: '流行的“学习风格”标签从未得到实证研究验证。', note: 'empirical = based on real data/experiment' },

    // 三、医疗与健康 (15: p91–p105)
    { id: 'p91', category: '医疗与健康', skill: '阅读', original: 'sedentary lifestyle', paraphrase: 'habit of sitting with little exercise', contextEn: 'A sedentary lifestyle markedly elevates the risk of metabolic disorders.', contextZh: '久坐不动的生活方式会显著抬高代谢疾病风险。', note: 'sedentary = physically inactive / desk-bound' },
    { id: 'p92', category: '医疗与健康', skill: '听&读', original: 'preventive screening', paraphrase: 'early check-ups before symptoms appear', contextEn: 'Routine preventive screening caught nine out of ten cases at a curable stage.', contextZh: '常规预防性筛查在可治愈阶段发现了九成病例。', note: 'screening = medical testing for early detection' },
    { id: 'p93', category: '医疗与健康', skill: '阅读', original: 'circadian rhythm', paraphrase: 'the body\'s internal 24-hour clock', contextEn: 'Late-night blue light disrupts the circadian rhythm and delays melatonin release.', contextZh: '深夜蓝光会扰乱昼夜节律并推迟褪黑素分泌。', note: 'circadian = daily biological sleep-wake cycle' },
    { id: 'p94', category: '医疗与健康', skill: '阅读', original: 'chronic inflammation', paraphrase: 'long-lasting internal tissue swelling', contextEn: 'Prolonged psychological stress can fuel low-grade chronic inflammation.', contextZh: '长期心理压力可能诱发低度慢性炎症。', note: 'chronic（慢性长期）vs acute（急性突发）' },
    { id: 'p95', category: '医疗与健康', skill: '听&读', original: 'antimicrobial resistance', paraphrase: 'bacteria no longer killed by drugs', contextEn: 'Overprescribing antibiotics accelerates global antimicrobial resistance.', contextZh: '过度开具抗生素加速了全球抗菌素耐药性。', note: 'resistance = immunity to medication' },
    { id: 'p96', category: '医疗与健康', skill: '阅读', original: 'placebo effect', paraphrase: 'recovery triggered by belief in treatment', contextEn: 'Double-blind clinical trials isolate genuine drug efficacy from the placebo effect.', contextZh: '双盲临床试验能将真实药效与安慰剂效应区分开来。', note: 'efficacy = medical effectiveness' },
    { id: 'p97', category: '医疗与健康', skill: '阅读', original: 'gut microbiome', paraphrase: 'community of intestinal bacteria', contextEn: 'Fermented foods support a richer gut microbiome linked to immune balance.', contextZh: '发酵食品有助于维持更丰富的肠道菌群与免疫平衡。', note: 'microbiome = microbial ecosystem' },
    { id: 'p98', category: '医疗与健康', skill: '听&读', original: 'alleviate symptoms', paraphrase: 'ease physical discomfort', contextEn: 'Targeted physiotherapy can alleviate symptoms without invasive surgery.', contextZh: '针对性物理治疗无需侵入性手术即可缓解症状。', note: 'alleviate / relieve / mitigate = reduce pain' },
    { id: 'p99', category: '医疗与健康', skill: '阅读', original: 'diagnostic accuracy', paraphrase: 'precision in identifying an illness', contextEn: 'Combining radiologists with AI tools lifted diagnostic accuracy to 96%.', contextZh: '放射科医生与人工智能工具协作将诊断准确率提升至 96%。', note: 'diagnose = identify the nature of a disease' },
    { id: 'p100', category: '医疗与健康', skill: '阅读', original: 'nutritional deficiency', paraphrase: 'shortage of essential vitamins or minerals', contextEn: 'Restricted winter diets historically caused severe nutritional deficiency.', contextZh: '冬季饮食单一在历史上曾导致严重营养缺乏。', note: 'deficiency = insufficient level / lack' },
    { id: 'p101', category: '医疗与健康', skill: '听&读', original: 'adverse reaction', paraphrase: 'harmful side effect', contextEn: 'Fewer than two percent of volunteers reported any adverse reaction.', contextZh: '不到百分之二的志愿者报告了任何不良反应。', note: 'adverse = unfavourable / harmful' },
    { id: 'p102', category: '医疗与健康', skill: '阅读', original: 'longevity gains', paraphrase: 'increases in average human lifespan', contextEn: 'Clean municipal water drove larger longevity gains than early miracle drugs.', contextZh: '清洁市政供水带来的人均寿命增长超过了早期特效药。', note: 'longevity = long life / life expectancy' },
    { id: 'p103', category: '医疗与健康', skill: '阅读', original: 'non-invasive procedure', paraphrase: 'treatment requiring no surgical cuts', contextEn: 'Ultrasound imaging offers a painless, non-invasive procedure for monitoring.', contextZh: '超声成像为监测提供了无痛且无创的检查手段。', note: 'invasive = involving incisions or entry into the body' },
    { id: 'p104', category: '医疗与健康', skill: '听&读', original: 'mental resilience', paraphrase: 'ability to bounce back from stress', contextEn: 'Regular outdoor exercise builds mental resilience during exam periods.', contextZh: '规律户外运动能在考试季增强心理韧性。', note: 'resilience = capacity to recover quickly' },
    { id: 'p105', category: '医疗与健康', skill: '阅读', original: 'airborne pathogens', paraphrase: 'disease-causing germs carried in air', contextEn: 'Hospital ventilation filters trap airborne pathogens before recirculation.', contextZh: '医院通风滤网在空气循环前截留空气传播病原体。', note: 'pathogen = infectious agent / microbe' },

    // 四、建筑与城市 (15: p106–p120)
    { id: 'p106', category: '建筑与城市', skill: '阅读', original: 'passive ventilation', paraphrase: 'natural airflow without mechanical fans', contextEn: 'Traditional Persian windcatchers relied on passive ventilation to cool rooms.', contextZh: '传统波斯风塔依靠被动通风为室内降温。', note: 'passive design = energy-free natural climate control' },
    { id: 'p107', category: '建筑与城市', skill: '听&读', original: 'urban sprawl', paraphrase: 'uncontrolled outward expansion of cities', contextEn: 'Strict green-belt zoning was introduced to halt suburban urban sprawl.', contextZh: '严格的绿带规划旨在遏制郊区无序蔓延。', note: 'sprawl = unplanned low-density spread' },
    { id: 'p108', category: '建筑与城市', skill: '阅读', original: 'retrofitting older blocks', paraphrase: 'upgrading existing buildings with modern tech', contextEn: 'Retrofitting older blocks with triple glazing cuts heating bills in half.', contextZh: '为老旧楼宇加装三层中空玻璃可将取暖费减半。', note: 'retrofit = add new features to an existing structure' },
    { id: 'p109', category: '建筑与城市', skill: '阅读', original: 'pedestrianised precinct', paraphrase: 'car-free walking district', contextEn: 'Converting the market lane into a pedestrianised precinct boosted footfall.', contextZh: '将市场街改为步行区显著提升了客流量。', note: 'pedestrianised = closed to motor vehicles' },
    { id: 'p110', category: '建筑与城市', skill: '听&读', original: 'structural integrity', paraphrase: 'overall physical strength and safety', contextEn: 'Saltwater corrosion threatened the bridge\'s long-term structural integrity.', contextZh: '海水腐蚀威胁到了桥梁的长期结构完整性。', note: 'integrity = soundness / intactness' },
    { id: 'p111', category: '建筑与城市', skill: '阅读', original: 'thermal mass', paraphrase: 'heat-storing building material', contextEn: 'Thick rammed-earth walls provide thermal mass that evens out indoor heat.', contextZh: '厚实的夯土墙具备蓄热能力，可平缓室内温差。', note: 'thermal = related to heat retention/transfer' },
    { id: 'p112', category: '建筑与城市', skill: '阅读', original: 'adaptive reuse', paraphrase: 'converting historic structures for new roles', contextEn: 'Adaptive reuse turned the Victorian grain silo into a contemporary museum.', contextZh: '适应性再利用将维多利亚时期粮仓改造成当代美术馆。', note: 'adaptive reuse ⇄ repurpose（建筑高频考点）' },
    { id: 'p113', category: '建筑与城市', skill: '听&读', original: 'acoustic dampening', paraphrase: 'absorbing unwanted noise and echoes', contextEn: 'Timber ceiling slats were chosen primarily for acoustic dampening.', contextZh: '木质吊顶格栅主要是为吸音降噪而选用的。', note: 'dampen / attenuate = reduce sound intensity' },
    { id: 'p114', category: '建筑与城市', skill: '阅读', original: 'permeable paving', paraphrase: 'surfaces that let rainwater soak through', contextEn: 'Permeable paving reduces flash flooding across dense parking plazas.', contextZh: '透水铺装可减轻密集停车广场的瞬间积水内涝。', note: 'permeable（可渗透）vs impermeable（不透水）' },
    { id: 'p115', category: '建筑与城市', skill: '阅读', original: 'mixed-use zoning', paraphrase: 'combining homes, shops and offices together', contextEn: 'Mixed-use zoning shortens daily commutes by placing cafés beneath flats.', contextZh: '混合功能分区把商铺建在公寓下方，缩短了日常通勤。', note: 'zoning = urban land-use regulation' },
    { id: 'p116', category: '建筑与城市', skill: '听&读', original: 'load-bearing pillar', paraphrase: 'column supporting the building\'s weight', contextEn: 'Architects warned contractors never to remove the central load-bearing pillar.', contextZh: '建筑师警告施工方切勿拆除中央承重柱。', note: 'load-bearing = carrying structural weight' },
    { id: 'p117', category: '建筑与城市', skill: '阅读', original: 'modular prefabrication', paraphrase: 'assembling factory-made building units on site', contextEn: 'Modular prefabrication slashed hospital construction time by nine months.', contextZh: '模块化预制装配将医院工期缩短了九个月。', note: 'prefabricated = manufactured off-site in sections' },
    { id: 'p118', category: '建筑与城市', skill: '阅读', original: 'skyline silhouette', paraphrase: 'outline of buildings against the sky', contextEn: 'Height caps protect the cathedral\'s iconic skyline silhouette from towers.', contextZh: '限高政策保护了大教堂标志性的天际线轮廓免受高楼遮挡。', note: 'silhouette = outline / visual profile' },
    { id: 'p119', category: '建筑与城市', skill: '听&读', original: 'commuter bottleneck', paraphrase: 'severe point of rush-hour congestion', contextEn: 'Widening the river footbridge eased the city\'s worst commuter bottleneck.', contextZh: '拓宽跨河人行桥缓解了全市最严重的通勤瓶颈。', note: 'bottleneck = choke point / congestion spot' },
    { id: 'p120', category: '建筑与城市', skill: '阅读', original: 'heritage preservation', paraphrase: 'protecting historically valuable sites', contextEn: 'Strict heritage preservation rules prohibited altering the Georgian facade.', contextZh: '严格的遗产保护规定禁止改动乔治亚时期立面。', note: 'preserve / conserve = safeguard historic value' },

    // 五、趋势与变化补充 (5: p121–p125)
    { id: 'p121', category: '趋势与变化', skill: '听&读', original: 'plateaued after 2015', paraphrase: 'levelled off with no further rise', contextEn: 'Domestic air passenger numbers plateaued after 2015 once fast rail opened.', contextZh: '高铁开通后，国内航空客运量在 2015 年后趋于平缓。', note: 'plateau / level off / stabilise = 趋平停涨' },
    { id: 'p122', category: '趋势与变化', skill: '阅读', original: 'eclipsed rival formats', paraphrase: 'far surpassed competing options', contextEn: 'Streaming subscriptions quickly eclipsed physical DVD rentals.', contextZh: '流媒体订阅迅速远超实体光盘租赁。', note: 'eclipse / outstrip / overtake = 远超取代' },
    { id: 'p123', category: '趋势与变化', skill: '听&读', original: 'tapered off', paraphrase: 'gradually decreased to a stop', contextEn: 'Volunteer sign-ups peaked in June before tapering off sharply in August.', contextZh: '志愿者报名在六月达峰，随后在八月明显回落。', note: 'taper off = dwindle / gradually decline' },
    { id: 'p124', category: '趋势与变化', skill: '阅读', original: 'irreversible shift', paraphrase: 'permanent change that cannot be undone', contextEn: 'Glaciologists fear thawing permafrost marks an irreversible shift.', contextZh: '冰川学家担心冻土融化标志着不可逆的转变。', note: 'irreversible = permanent / unchangeable' },
    { id: 'p125', category: '趋势与变化', skill: '听&读', original: 'gained traction', paraphrase: 'became increasingly accepted', contextEn: 'Repair cafés gained traction across Europe as landfill fees rose.', contextZh: '随着填埋费上涨，维修咖啡馆在欧洲日益流行。', note: 'gain traction = catch on / gather momentum' },

    // 六、因果与机制补充 (5: p126–p130)
    { id: 'p126', category: '因果与机制', skill: '阅读', original: 'exacerbated shortages', paraphrase: 'made existing scarcities worse', contextEn: 'Export bans exacerbated shortages of staple grains worldwide.', contextZh: '出口禁令加剧了全球主粮短缺。', note: 'exacerbate / aggravate = worsen an existing problem' },
    { id: 'p127', category: '因果与机制', skill: '听&读', original: 'hinges on', paraphrase: 'depends crucially upon', contextEn: 'The scheme\'s success hinges on reliable battery recycling networks.', contextZh: '该计划的成败关键取决于可靠的电池回收网络。', note: 'hinge on / rest on = depend critically on' },
    { id: 'p128', category: '因果与机制', skill: '阅读', original: 'mitigate erosion', paraphrase: 'reduce gradual wearing away', contextEn: 'Replanting mangrove roots helps mitigate coastal erosion during storms.', contextZh: '补种红树林根系有助于减轻风暴期间的海岸侵蚀。', note: 'mitigate = lessen the severity of' },
    { id: 'p129', category: '因果与机制', skill: '听&读', original: 'catalysed collaboration', paraphrase: 'accelerated joint teamwork', contextEn: 'Open-access gene databases catalysed collaboration among rival labs.', contextZh: '开放获取基因数据库加速了竞争实验室间的合作。', note: 'catalyse = speed up / trigger rapid progress' },
    { id: 'p130', category: '因果与机制', skill: '阅读', original: 'inadvertently disrupted', paraphrase: 'accidentally interfered with', contextEn: 'Shipping sonar inadvertently disrupted whale migration routes.', contextZh: '航运声呐无意间干扰了鲸鱼的迁徙路线。', note: 'inadvertently = unintentionally / accidentally' },

    // 七、观点与态度补充 (5: p131–p135)
    { id: 'p131', category: '观点与态度', skill: '阅读', original: 'remained sceptical', paraphrase: 'continued to doubt the claims', contextEn: 'Several geologists remained sceptical about the proposed fault-line model.', contextZh: '多位地质学家对拟议断层模型仍持怀疑态度。', note: 'sceptical / dubious / unconvinced = 怀疑' },
    { id: 'p132', category: '观点与态度', skill: '听力', original: 'missed the mark', paraphrase: 'failed to achieve the intended goal', contextEn: 'The redesign looks sleek, yet its tiny labels really missed the mark.', contextZh: '改版看起来挺时髦，但极小的标签实在没抓住重点。', note: '听力 Part 3 负面委婉评价！' },
    { id: 'p133', category: '观点与态度', skill: '阅读', original: 'unequivocally endorsed', paraphrase: 'supported without any hesitation', contextEn: 'The independent safety board unequivocally endorsed the new cockpit alert.', contextZh: '独立安全委员会毫不保留地支持了新驾驶舱警报。', note: 'unequivocal = clear, unambiguous, firm' },
    { id: 'p134', category: '观点与态度', skill: '听力', original: 'second thoughts', paraphrase: 'growing doubts about an earlier plan', contextEn: 'After seeing the lab bill, Maya had second thoughts about testing 200 vials.', contextZh: '看到实验账单后，Maya 对检测 200 支样本管打了退堂鼓。', note: 'have second thoughts = reconsider / hesitate' },
    { id: 'p135', category: '观点与态度', skill: '阅读', original: 'warranted scrutiny', paraphrase: 'deserved careful examination', contextEn: 'Unusual spikes in water readings warranted closer scientific scrutiny.', contextZh: '水质读数的异常飙升值得更严密的科学审视。', note: 'scrutiny = close critical inspection' },

    // 八、听力高频场景补充 (5: p136–p140)
    { id: 'p136', category: '听力高频场景', skill: '听力', original: 'iron out the glitches', paraphrase: 'fix remaining minor problems', contextEn: 'IT staff need two extra days to iron out the glitches in the booking portal.', contextZh: 'IT 人员还需两天解决预约系统的剩余小故障。', note: 'iron out = resolve minor issues' },
    { id: 'p137', category: '听力高频场景', skill: '听力', original: 'fully booked', paraphrase: 'no vacant places left', contextEn: 'The Saturday pottery workshop is fully booked, so try Sunday morning.', contextZh: '周六陶艺课已经报满了，试试周日上午吧。', note: 'fully booked = sold out / at full capacity' },
    { id: 'p138', category: '听力高频场景', skill: '听力', original: 'waive the deposit', paraphrase: 'cancel the upfront payment requirement', contextEn: 'Students who show a library card can have the equipment deposit waived.', contextZh: '出示借书证的学生可免交器材押金。', note: 'waive a fee = exempt someone from paying' },
    { id: 'p139', category: '听力高频场景', skill: '听力', original: 'handy shortcut', paraphrase: 'convenient quicker route', contextEn: 'Cutting beside the greenhouse gives walkers a handy shortcut to the lake.', contextZh: '从温室旁穿行能为步行者提供一条去湖边的便捷近道。', note: '地图题高频路标词：shortcut / footpath' },
    { id: 'p140', category: '听力高频场景', skill: '听力', original: 'narrow down the scope', paraphrase: 'focus on a smaller, tighter topic', contextEn: 'Your tutor suggested narrowing down the scope to coastal wetlands only.', contextZh: '导师建议把论文范围缩小到仅研究滨海湿地。', note: 'Part 3 导师高频建议：缩小选题范围' },

    // 九、数量与范围补充 (5: p141–p145)
    { id: 'p141', category: '数量与范围', skill: '阅读', original: 'negligible impact', paraphrase: 'almost no measurable effect', contextEn: 'Trace mineral additives had a negligible impact on final concrete strength.', contextZh: '微量矿物添加剂对最终混凝土强度的影响微乎其微。', note: 'negligible = too small to matter（近乎于零）' },
    { id: 'p142', category: '数量与范围', skill: '听&读', original: 'roughly two-thirds', paraphrase: 'approximately 65% to 67%', contextEn: 'Roughly two-thirds of sampled mussels contained synthetic microfibres.', contextZh: '约三分之二的抽检贻贝体内含有合成微纤维。', note: '分数与百分比互换：two-thirds ≈ 67%' },
    { id: 'p143', category: '数量与范围', skill: '阅读', original: 'intermittent bursts', paraphrase: 'occasional irregular intervals', contextEn: 'Desert aquifers are recharged only by intermittent bursts of heavy rain.', contextZh: '沙漠含水层仅靠间歇性暴雨获得补给。', note: 'intermittent = sporadic / stopping and starting' },
    { id: 'p144', category: '数量与范围', skill: '阅读', original: 'finite reserves', paraphrase: 'limited supplies that can run out', contextEn: 'Mining engineers warned that high-grade lithium exists in finite reserves.', contextZh: '采矿工程师警告高品位锂矿属于有限储量。', note: 'finite（有限的）vs infinite（无限的）' },
    { id: 'p145', category: '数量与范围', skill: '听&读', original: 'disproportionate share', paraphrase: 'unusually large portion', contextEn: 'Just ten shipping routes produce a disproportionate share of marine noise.', contextZh: '仅十条航运线路就制造了不成比例的大量海洋噪音。', note: 'disproportionate = out of proportion / excessive' },

    // 十、学术与环保补充 (5: p146–p150)
    { id: 'p146', category: '学术与环保', skill: '阅读', original: 'biodiversity hotspot', paraphrase: 'region rich in varied wildlife species', contextEn: 'Cloud forests represent a fragile biodiversity hotspot threatened by logging.', contextZh: '云雾林是受伐木威胁的脆弱生物多样性热点区。', note: 'biodiversity = variety of plant and animal life' },
    { id: 'p147', category: '学术与环保', skill: '听&读', original: 'carbon sequestration', paraphrase: 'capturing and storing atmospheric CO2', contextEn: 'Restoring seagrass meadows accelerates natural coastal carbon sequestration.', contextZh: '修复海草床能加速沿海自然固碳过程。', note: 'sequester = lock away / store carbon' },
    { id: 'p148', category: '学术与环保', skill: '阅读', original: 'reproducible results', paraphrase: 'findings other labs can repeat', contextEn: 'Open code notebooks help ensure reproducible results across institutions.', contextZh: '开源代码笔记有助于确保跨机构研究结果可复现。', note: 'reproducible / replicable = 可重复验证的' },
    { id: 'p149', category: '学术与环保', skill: '阅读', original: 'leaching into groundwater', paraphrase: 'seeping downward into underground water', contextEn: 'Unlined landfills risk heavy metals leaching into groundwater reserves.', contextZh: '未做防渗处理的填埋场存在重金属渗入地下水的风险。', note: 'leach / seep / percolate = 渗漏过滤' },
    { id: 'p150', category: '学术与环保', skill: '听&读', original: 'circular economy', paraphrase: 'system of repairing and reusing materials', contextEn: 'Right-to-repair laws push electronics makers toward a circular economy.', contextZh: '维修权法案推动电子制造商迈向循环经济。', note: 'circular = closed-loop reuse rather than single-use' }
  ],

  /* ==================== 2. 新增 24 张考官陷阱闪电排雷卡（tb17–tb40，12 true + 12 false） ==================== */
  extraTrapBlitzCards: [
    {
      id: 'tb17',
      skill: '听力 · 电话/编号纠正',
      source: '音频原话："My reference code is B-R-4-8-9—oh sorry, my glasses are smudged, that last digit is actually a 6, not a 9."',
      claim: '拟填答案：BR489',
      isTrap: true,
      trapLabel: '💣 末位数字自我纠正陷阱',
      plainExplain: '说话人念完 BR489 后紧接着用 oh sorry 纠正最后一位是 6 不是 9，正确编号应为 BR486！'
    },
    {
      id: 'tb18',
      skill: '阅读 · Y/N/NG 作者 vs 他人',
      source: '原文："Economist Dr. Lin insists that robot cashiers will erase retail jobs, yet historical data from automated banks suggests staff simply shift into advisory roles."',
      claim: '题干："The writer agrees with Dr. Lin that automation will permanently eliminate retail employment." → 判为 NO',
      isTrap: false,
      trapLabel: '✅ 精准识破作者反驳引述观点！',
      plainExplain: 'yet 后面是作者本人的立场（员工只是转岗，不会永久消失），与题干“作者同意林博士”直接冲突，判 NO 完全正确！'
    },
    {
      id: 'tb19',
      skill: '听力 · 隐性加减陷阱',
      source: '音频原话："Standard locker hire is £4 a day, though members pay half price—and there\'s a £1 refundable key fee on top."',
      claim: '题干问会员单日租柜费（不含押金）→ 拟填答案：£2',
      isTrap: false,
      trapLabel: '✅ 拆清半价与押金边界！',
      plainExplain: '标准价 £4 的半价是 £2，£1 是可退还钥匙押金，题干明确排除押金，填 2 稳拿满分！'
    },
    {
      id: 'tb20',
      skill: '阅读 · 段落标题配对',
      source: 'B 段首句提了 1920 年一位发明家的趣闻，但后 4 句全在分析“为何该专利直到 1990 年代才实现量产的经济瓶颈”。',
      claim: '拟选标题："A biographical sketch of the device\'s inventor"',
      isTrap: true,
      trapLabel: '💣 首句引入细节干扰（以点代面）',
      plainExplain: '首句只是抛砖引玉的引子，整段 80% 篇幅都在讲商业化延迟的经济原因，不能被首句人名带偏！'
    },
    {
      id: 'tb21',
      skill: '听力 · 地图题相对方位',
      source: '音频原话："Walking north past the fountain, you\'ll see the gift shop immediately on your right, directly opposite the ticket desk."',
      claim: '在面向北方的地图上，把 gift shop 标在喷泉北侧的右手边（东侧），ticket desk 在对面（西侧）',
      isTrap: false,
      trapLabel: '✅ 面向一致 + 相对方位全锁死！',
      plainExplain: 'Walking north 与常规上北下南地图方向完全一致，右手即东侧，directly opposite 锁定正对西侧，零失误！'
    },
    {
      id: 'tb22',
      skill: '阅读 · 词库摘要原词钓鱼',
      source: '原文："Desert beetles harvest morning fog by angling their grooved backs toward the breeze." 词库提供：A. rain  B. wind  C. sand  D. mist',
      claim: '摘要："Beetles tilt their shells to catch dawn ______." → 拟选 A (rain)',
      isTrap: true,
      trapLabel: '💣 近义联想乱选（fog ≠ rain）',
      plainExplain: '原文是 morning fog（晨雾），词库里 D. mist（薄雾）才是 fog 的精准同义替换，rain 是偷换概念陷阱！'
    },
    {
      id: 'tb23',
      skill: '听力 · Part 3 假同意真否决',
      source: '男生："Adding three case studies from Brazil would impress the marker." 女生："True, they\'re fascinating—still, Dr. Patel warned us we only have twelve minutes total."',
      claim: '认为两人决定加入三个巴西案例',
      isTrap: true,
      trapLabel: '💣 True... still... 礼貌驳回陷阱',
      plainExplain: 'True 只是附和案例有趣，still 后抬出导师 12 分钟限时直接否决了扩充案例的提议！'
    },
    {
      id: 'tb24',
      skill: '阅读 · 因果 vs 相关',
      source: '原文："Regions with denser public libraries tend to report higher voter turnout, although researchers stress no direct causal link has been established."',
      claim: '题干："Building more libraries directly increases the number of people who vote." → 判为 FALSE',
      isTrap: false,
      trapLabel: '✅ 原文明确否认因果 = FALSE！',
      plainExplain: '注意细节！如果原文没提因果是 NG，但这里原文白纸黑字写了 no direct causal link has been established，直接打脸判 FALSE！'
    },
    {
      id: 'tb25',
      skill: '听力 · 字数与连字符规则',
      source: '指令：Write ONE WORD ONLY。题干："Participants receive a ______ map at registration." 音频："Every runner gets a tear-resistant waterproof map."',
      claim: '拟填答案：waterproof（不抄两个形容词）',
      isTrap: false,
      trapLabel: '✅ 严守 ONE WORD ONLY 红线！',
      plainExplain: '连字符词 tear-resistant 或单词 waterproof 单独都算 1 词，若贪心写 tear-resistant waterproof 就变成 2 词直接判错！'
    },
    {
      id: 'tb26',
      skill: '阅读 · 隐性否定词漏看',
      source: '原文："Far from solving urban congestion, widening city motorways frequently attracts even more commuters within three years."',
      claim: '题干："Widening city motorways reliably reduces traffic congestion over the long term." → 判为 TRUE',
      isTrap: true,
      trapLabel: '💣 漏看隐性否定短语 Far from',
      plainExplain: 'Far from solving = 远非解决（恰恰相反，还招来更多车）！漏看句首否定词直接正反颠倒，本题应判 FALSE！'
    },
    {
      id: 'tb27',
      skill: '听力 · 过去习惯 vs 当前政策',
      source: '音频原话："For twenty years we asked visitors to leave backpacks at reception, yet since last spring small daypacks have been allowed inside every gallery."',
      claim: '单选问现行规定 → 选 "Visitors may carry small backpacks into the galleries."',
      isTrap: false,
      trapLabel: '✅ 盯死 since last spring 现行状态！',
      plainExplain: '过去 20 年寄包规定已被 yet since last spring 彻底推翻，现在允许带小背包进馆，选得漂亮！'
    },
    {
      id: 'tb28',
      skill: '阅读 · 句尾配对顺口陷阱',
      source: '句首："Early telegraph cables beneath the Atlantic failed rapidly..." 选项 D："because deep-sea sharks regularly chewed through the copper core."（原文只提绝缘层被高压烧穿，未提鲨鱼）',
      claim: '觉得选项 D 语法极通顺且听过海缆被鱼咬的新闻，直接选 D',
      isTrap: true,
      trapLabel: '💣 语感顺口 + 课外常识陷阱',
      plainExplain: '句尾配对题所有干扰项语法都故意写得无比通顺！必须回原文核对真实原因（绝缘层高压失效），绝不靠课外新闻脑补！'
    },
    {
      id: 'tb29',
      skill: '听力 · 星期与日期错配',
      source: '音频原话："Our pottery kiln fires every Tuesday, except during public holidays when we switch it to Thursday—and since next Tuesday is Bank Holiday, bring your bowls on Thursday."',
      claim: '拟填下周送碗时间：Tuesday',
      isTrap: true,
      trapLabel: '💣 例外条件覆盖常规日程陷阱',
      plainExplain: '周二是常规安排，但音频点明下周二是法定假日，适用例外条款 Thursday！'
    },
    {
      id: 'tb30',
      skill: '阅读 · 人名二次出场漏读',
      source: 'Dr. Gomez 在 B 段只出现一句介绍背景；到 D 段末尾又第二次出场并提出“潮汐发电比风电更易预测”的核心论断。',
      claim: '做人名配对时把全文每一处 Gomez（包括代词 she）全部圈完再连线',
      isTrap: false,
      trapLabel: '✅ 杜绝“只看首现漏二现”神操作！',
      plainExplain: '剑雅人名配对 60% 的真答案藏在学者第二次或第三次出场句里，全篇圈扫绝不会漏！'
    },
    {
      id: 'tb31',
      skill: '听力 · 单复数前后语法锁',
      source: '题干："The lecture highlights how coastal ______ protect towns from storm surges." 音频中湿地复数尾音略轻："coastal wetlands protect..."',
      claim: '看到后面动词是原形 protect（无 -s），坚定填入复数 wetlands',
      isTrap: false,
      trapLabel: '✅ 主谓一致秒救复数 -s！',
      plainExplain: '谓语动词 protect 未加第三人称单数 -s，说明主语必定是复数 wetlands，用语法兜底稳如泰山！'
    },
    {
      id: 'tb32',
      skill: '阅读 · 比较对象偷换',
      source: '原文："Electric ferries cut harbour noise dramatically compared with older diesel vessels."',
      claim: '题干："Electric ferries are quieter than high-speed electric trains." → 判为 FALSE',
      isTrap: true,
      trapLabel: '💣 未出现的新比较对象 = NG 而非 FALSE！',
      plainExplain: '原文只拿电动渡轮跟旧柴油船比，压根没提电动高铁！无法证实也无法证伪，必须判 NOT GIVEN，切忌错判 FALSE！'
    },
    {
      id: 'tb33',
      skill: '听力 · 多选题虚拟语气过滤',
      source: '音频原话："If we had extra funding, we\'d definitely hire a graphic designer and rent a bigger studio. Right now we can afford a better microphone and acoustic foam."',
      claim: '题干问“目前决定购买的两项” → 选 microphone 与 acoustic foam',
      isTrap: false,
      trapLabel: '✅ 秒斩 If we had 虚拟画大饼！',
      plainExplain: 'If we had... we\'d... 全是没钱干不成的虚拟愿望，Right now 后才是真正拍板购买的两项！'
    },
    {
      id: 'tb34',
      skill: '阅读 · 程度副词偷换',
      source: '原文："New biodegradable films slightly reduced shelf life for soft berries."',
      claim: '题干："The biodegradable films drastically shortened how long soft berries stay fresh." → 判为 TRUE',
      isTrap: true,
      trapLabel: '💣 程度偷换打脸（slightly ≠ drastically）',
      plainExplain: 'slightly（略微减少）被题干篡改成 drastically（急剧缩短），程度直接矛盾，必须判 FALSE！'
    },
    {
      id: 'tb35',
      skill: '听力 · 同音字母混淆核查',
      source: '音频原话："That surname is V-A-U-G-H-A-N, V for Victor, not B."',
      claim: '特别留意 V for Victor 纠偏提示，拼写为 VAUGHAN',
      isTrap: false,
      trapLabel: '✅ 抓住辅音提示词防 B/V、M/N 误听！',
      plainExplain: '英澳口音中 B/P/V、M/N 极易混听，考官给的 "V for Victor" 就是明确送分提示，精准拿下！'
    },
    {
      id: 'tb36',
      skill: '阅读 · 段落信息匹配 NB 规则',
      source: '指令写着："NB You may use any letter more than once."',
      claim: '觉得已经选过一次 C 段，剩下题干哪怕明显出自 C 段也硬改选别的段',
      isTrap: true,
      trapLabel: '💣 强迫症无视 NB 复用提示！',
      plainExplain: '只要剑雅印出 NB You may use any letter more than once，95% 以上一定有某个段落要被用两次，千万别自己吓自己！'
    },
    {
      id: 'tb37',
      skill: '听力 · 因果倒置警报',
      source: '音频原话："Because river silt clogged the old sluice gates, farmers had to abandon the lower valley."',
      claim: '题干："Abandoning the lower valley caused river silt to block the sluice gates." → 判为正确',
      isTrap: true,
      trapLabel: '💣 因果顺序完全颠倒！',
      plainExplain: '真相是“淤泥堵闸门 → 农民弃谷”，选项反写成“弃谷导致堵闸门”，属于典型因果倒置干扰项！'
    },
    {
      id: 'tb38',
      skill: '阅读 · 例子目的往前看',
      source: '前句："Urban wildlife rapidly adapts its vocal pitch to pierce traffic noise." 下句："For example, London blackbirds sing at higher frequencies than woodland birds."',
      claim: '问“作者为何举伦敦乌鸫的例子” → 选“佐证城市野生动物会调整鸣叫音高对抗交通噪音”',
      isTrap: false,
      trapLabel: '✅ 例子永远服务于上位主题句！',
      plainExplain: 'For example 后面的乌鸫只是论据，目的直指前一句抽象观点，一步命中！'
    },
    {
      id: 'tb39',
      skill: '听力 · 答案前置突袭',
      source: '题干："The sculpture was donated by a local ______." 音频："A retired local jeweller generously donated the bronze sculpture in 1984."',
      claim: '死等听到 donated 才竖耳朵，结果前面已经播过的 jeweller 漏听了',
      isTrap: true,
      trapLabel: '💣 主动/被动语态转换致答案前置！',
      plainExplain: '题干用被动（was donated by ___），音频改主动（A jeweller donated...），答案直接跑到定位词 donated 前面，提前预判职业名词才能稳抓！'
    },
    {
      id: 'tb40',
      skill: '阅读 · 拼写英美均可但不自造',
      source: '原文写英式拼写 "archaeology" 与 "behaviour"；学生在摘要填空照抄原文拼写，且不乱改单复数。',
      claim: '直接忠实抄录原文原词（含原文时态/单复数，核对语法契合）',
      isTrap: false,
      trapLabel: '✅ 摘要直接填空“忠实抄原词”铁律！',
      plainExplain: '阅读无词库填空 100% 是原文原词照搬（无需自行变词性），核对空前后语法一致即可稳拿分！'
    }
  ],

  /* ==================== 3. 新增 12 题听力干扰拆弹器（d13–d24，全配多口音真实神经音频） ==================== */
  extraDistractorClips: [
    {
      id: 'd13',
      audioId: 'gym_d13',
      accentLabel: '英音 · UK',
      trapCategory: '日期与名额双修正（Double Correction）',
      scenario: '社区急救课程改期与名额确认',
      lines: [
        {
          id: 'd13_1',
          speaker: 'Coordinator',
          voice: 'en-GB-RyanNeural',
          text: 'Our next first-aid certificate runs on 12th November—wait, sorry, the instructor is away that weekend, so we shifted it to 19th November, and we can only take 14 trainees instead of the usual 20.',
          zh: '我们下一期急救证书课在 11 月 12 日开班——等等抱歉，那周末讲师不在，所以我们调到了 11 月 19 日，而且这次只能收 14 名学员，不是平时的 20 名。',
          tags: [
            { phrase: '12th November', type: 'trap', note: '原定日期作废' },
            { phrase: '19th November', type: 'answer', note: '最终开班日期' },
            { phrase: '14 trainees', type: 'answer', note: '本次真实上限' },
            { phrase: 'usual 20', type: 'trap', note: '常规名额干扰' }
          ]
        }
      ],
      question: 'When will the next first-aid course run and how many trainees can join?',
      options: ['A. 12th November, 14 trainees', 'B. 19th November, 20 trainees', 'C. 19th November, 14 trainees'],
      answer: 'C',
      paraphrasePair: ['shifted it to 19th November ... only take 14 trainees', 'final date & capacity'],
      trapExplanation: '连续两道自我修正：日期从 12 日改到 19 日，名额从常规 20 人缩减到 14 人，必须双双更新才选对 C！'
    },
    {
      id: 'd14',
      audioId: 'gym_d14',
      accentLabel: '澳音 · AU',
      trapCategory: '旧址搬迁陷阱（Relocation Trap）',
      scenario: '植物园游客中心搬迁播报',
      lines: [
        {
          id: 'd14_1',
          speaker: 'Ranger',
          voice: 'en-AU-NatashaNeural',
          text: 'If you\'re holding an older map, ignore the little cabin beside the car park—that\'s now our staff tool shed. The visitor café has moved to the renovated glasshouse overlooking the lily pond.',
          zh: '如果你手里拿的是旧地图，别理停车场旁边那间小木屋了——那儿现在是员工工具房。游客咖啡厅已经搬到俯瞰睡莲池的翻新玻璃温室里了。',
          tags: [
            { phrase: 'little cabin beside the car park', type: 'trap', note: '旧址已变工具房' },
            { phrase: 'renovated glasshouse overlooking the lily pond', type: 'answer', note: '咖啡厅现址' }
          ]
        }
      ],
      question: 'Where is the botanical garden\'s visitor café currently located?',
      options: ['A. in the cabin beside the car park', 'B. inside the renovated glasshouse near the lily pond', 'C. next to the staff tool shed'],
      answer: 'B',
      paraphrasePair: ['moved to the renovated glasshouse overlooking the lily pond', 'currently located inside the glasshouse'],
      trapExplanation: '地图题经典旧址陷阱：停车场小木屋已沦为 tool shed（A、C 同源排除），现址明确是睡莲池旁的玻璃温室（B）！'
    },
    {
      id: 'd15',
      audioId: 'gym_d15',
      accentLabel: '英澳混合 · UK + AU',
      trapCategory: '双人观点反转（Agreement Trap）',
      scenario: '商科学生讨论问卷投放渠道',
      lines: [
        {
          id: 'd15_1',
          speaker: 'Clara',
          voice: 'en-GB-SoniaNeural',
          text: 'I initially wanted to hand out paper forms outside the train station, since commuters usually have a minute to spare.',
          zh: '我最初想在火车站外发纸质问卷，因为通勤者通常能挤出一分钟。',
          tags: [{ phrase: 'hand out paper forms outside the train station', type: 'trap', note: '最初个人设想' }]
        },
        {
          id: 'd15_2',
          speaker: 'Owen',
          voice: 'en-AU-WilliamNeural',
          text: 'In pouring rain? Half the sheets would turn to pulp! What if we place QR codes on canteen tables instead?',
          zh: '下大雨的时候吗？一半问卷得淋成纸浆！不如我们在食堂餐桌上放二维码怎么样？',
          tags: [{ phrase: 'place QR codes on canteen tables', type: 'answer', note: 'Owen 提出替代方案' }]
        },
        {
          id: 'd15_3',
          speaker: 'Clara',
          voice: 'en-GB-SoniaNeural',
          text: 'Actually, you\'re right—we\'d collect cleaner data digitally and save printing costs too.',
          zh: '说实话你是对的——线上收数据更干净，还能省下打印费。',
          tags: [{ phrase: 'Actually, you\'re right', type: 'anchor', note: '达成一致拍板信号' }]
        }
      ],
      question: 'How do Clara and Owen decide to distribute their survey?',
      options: ['A. by handing out paper questionnaires at the station', 'B. by placing digital QR links in the campus canteen', 'C. by emailing commuters through the rail company'],
      answer: 'B',
      paraphrasePair: ['place QR codes on canteen tables', 'placing digital QR links in the campus canteen'],
      trapExplanation: 'Clara 虽先提车站纸质问卷，但被 Owen 泼冷水后用 Actually, you\'re right 明确倒戈，两人敲定食堂二维码（B）！'
    },
    {
      id: 'd16',
      audioId: 'gym_d16',
      accentLabel: '美音 · US',
      trapCategory: '包含项 vs 另付费（Included vs Extra）',
      scenario: '皮划艇一日游费用明细咨询',
      lines: [
        {
          id: 'd16_1',
          speaker: 'Agent',
          voice: 'en-US-JennyNeural',
          text: 'The $95 coastal kayak tour covers your life jacket, waterproof dry bag, and guided coaching. Bear in mind that lunch isn\'t bundled in—you can either pack sandwiches or pay $16 extra at the harbour café.',
          zh: '95 美元的海岸皮划艇团包含救生衣、防水干袋和向导教学。请注意午餐不包含在内——你可以自带三明治，或在港口咖啡馆另付 16 美元。',
          tags: [
            { phrase: 'covers your life jacket, waterproof dry bag, and guided coaching', type: 'anchor', note: '费用已包含项' },
            { phrase: 'lunch isn\'t bundled in', type: 'answer', note: '午餐需自理或另付' },
            { phrase: 'pay $16 extra', type: 'trap', note: '额外支出提示' }
          ]
        }
      ],
      question: 'Which item is NOT included in the $95 kayak tour price?',
      options: ['A. a waterproof dry bag', 'B. a midday meal', 'C. guided instruction'],
      answer: 'B',
      paraphrasePair: ['lunch isn\'t bundled in', 'NOT included ... midday meal'],
      trapExplanation: '盯紧题干大写 NOT！dry bag 与 coaching 均被 covers 包含，唯有 lunch（同替 midday meal）明确 isn\'t bundled in（B）！'
    },
    {
      id: 'd17',
      audioId: 'gym_d17',
      accentLabel: '澳音 · AU',
      trapCategory: '季节时段切换（Seasonal Schedule）',
      scenario: '海滨泳池冬季开放时间提醒',
      lines: [
        {
          id: 'd17_1',
          speaker: 'Lifeguard',
          voice: 'en-AU-WilliamNeural',
          text: 'During summer we stay open until 8:30 p.m., and on Fridays until 9:00. Now that winter timetables have kicked in, however, the last lap swimmers must exit the water at 6:15 p.m. every evening.',
          zh: '夏天我们一直开到晚上 8:30，周五甚至开到 9:00。不过现在冬季时刻表已经生效，每晚最后一批游泳者必须在 6:15 离水。',
          tags: [
            { phrase: 'During summer we stay open until 8:30 p.m.', type: 'trap', note: '夏季旧时段' },
            { phrase: 'Fridays until 9:00', type: 'trap', note: '夏季周五延时' },
            { phrase: 'winter timetables have kicked in', type: 'anchor', note: '当前季节锚点' },
            { phrase: 'exit the water at 6:15 p.m.', type: 'answer', note: '冬季真实关门时间' }
          ]
        }
      ],
      question: 'What time must swimmers leave the pool during the current winter schedule?',
      options: ['A. 8:30 p.m.', 'B. 9:00 p.m.', 'C. 6:15 p.m.'],
      answer: 'C',
      paraphrasePair: ['exit the water at 6:15 p.m.', 'leave the pool'],
      trapExplanation: '连放 8:30 和 9:00 两个夏季时间烟雾弹，听到 however + winter timetables have kicked in 立刻锁定 6:15 p.m.（C）！'
    },
    {
      id: 'd18',
      audioId: 'gym_d18',
      accentLabel: '英音 · UK',
      trapCategory: '真正原因排查（True Cause Trap）',
      scenario: '心理学实验样本缩水复盘',
      lines: [
        {
          id: 'd18_1',
          speaker: 'Student',
          voice: 'en-GB-SoniaNeural',
          text: 'We only analysed 42 volunteers instead of 80. It wasn\'t because people dropped out—in fact everyone showed up on time—nor did our funding run dry. A software crash wiped half the audio logs overnight.',
          zh: '我们只分析了 42 名志愿者而不是 80 名。倒不是有人中途退出——其实大家都准时到了——经费也没花光。是一次软件崩溃在一夜之间清空了一半录音日志。',
          tags: [
            { phrase: 'wasn\'t because people dropped out', type: 'trap', note: '排除退出原因' },
            { phrase: 'nor did our funding run dry', type: 'trap', note: '排除经费不足' },
            { phrase: 'software crash wiped half the audio logs', type: 'answer', note: '真实原因：数据丢失' }
          ]
        }
      ],
      question: 'Why did the student end up analysing fewer participants than planned?',
      options: ['A. Nearly half the volunteers failed to attend.', 'B. The department ran out of money for payments.', 'C. A technical fault erased much of the recorded data.'],
      answer: 'C',
      paraphrasePair: ['software crash wiped half the audio logs', 'technical fault erased much of the recorded data'],
      trapExplanation: '经典的“两否一肯”结构：It wasn\'t... nor did... 依次枪毙 A 和 B，真因是软件崩溃删光录音（C）！'
    },
    {
      id: 'd19',
      audioId: 'gym_d19',
      accentLabel: '美音 · US',
      trapCategory: '因果倒置与对比（Cause vs Effect）',
      scenario: '农业讲座：土壤真菌与幼苗抗旱机制',
      lines: [
        {
          id: 'd19_1',
          speaker: 'Lecturer',
          voice: 'en-US-GuyNeural',
          text: 'Many students assume drought wipes out underground fungal networks first, starving the trees. Actually, the reverse is observed: healthy pine roots actively feed sugars to fungi during dry spells so the fungal threads can fetch deep moisture the roots cannot reach.',
          zh: '很多学生以为干旱先消灭地下真菌网络，从而饿死树木。实际上观测到的恰恰相反：健康松树根系在旱季会主动向真菌输送糖分，换取菌丝去汲取树根够不到的深层水分。',
          tags: [
            { phrase: 'students assume drought wipes out', type: 'trap', note: '常见误区' },
            { phrase: 'Actually, the reverse is observed', type: 'anchor', note: '学术反转路标' },
            { phrase: 'feed sugars to fungi during dry spells', type: 'answer', note: '松树向真菌供糖' },
            { phrase: 'fetch deep moisture', type: 'answer', note: '真菌汲取深层水' }
          ]
        }
      ],
      question: 'What actually happens between pine roots and underground fungi during dry periods?',
      options: ['A. The fungi die immediately and starve the trees.', 'B. The trees supply sugars so fungi bring back deep water.', 'C. The pine roots absorb moisture faster than the fungal threads.'],
      answer: 'B',
      paraphrasePair: ['feed sugars to fungi ... fetch deep moisture', 'supply sugars so fungi bring back deep water'],
      trapExplanation: 'Many students assume 是 Part 4 必杀误区信号，Actually, the reverse 之后才是真正互利共生关系（B）！'
    },
    {
      id: 'd20',
      audioId: 'gym_d20',
      accentLabel: '英音 · UK',
      trapCategory: '双写字母拼读纠偏（Double-Letter Trap）',
      scenario: '图书借阅卡登记导师姓氏',
      lines: [
        {
          id: 'd20_1',
          speaker: 'Student',
          voice: 'en-GB-RyanNeural',
          text: 'My supervisor is Professor Elliott—careful, it has two Ls and two Ts: E-L-L-I-O-T-T. Most forms drop the second T, which bounces my emails.',
          zh: '我的导师是 Elliott 教授——小心点，有两个 L 和两个 T：E-L-L-I-O-T-T。很多表格漏掉第二个 T，导致我邮件退信。',
          tags: [
            { phrase: 'two Ls and two Ts: E-L-L-I-O-T-T', type: 'answer', note: '双 L 双 T 正解' },
            { phrase: 'drop the second T', type: 'trap', note: '常见漏 T 错误' }
          ]
        }
      ],
      question: 'How is the supervisor\'s surname spelled correctly?',
      options: ['A. Elliot', 'B. Eliott', 'C. Elliott'],
      answer: 'C',
      paraphrasePair: ['two Ls and two Ts: E-L-L-I-O-T-T', 'Elliott'],
      trapExplanation: 'Part 1 高频姓氏双写陷阱：明确强调 two Ls and two Ts，并点破 drop the second T 是常见错拼，锁死 C！'
    },
    {
      id: 'd21',
      audioId: 'gym_d21',
      accentLabel: '澳音 · AU',
      trapCategory: '交通方式排除（Route Disruption）',
      scenario: '海港音乐节散场交通指引',
      lines: [
        {
          id: 'd21_1',
          speaker: 'Announcer',
          voice: 'en-AU-NatashaNeural',
          text: 'Tonight\'s harbour ferries are suspended due to high swells, and coastal buses are crawling through bridge roadworks. Your fastest route back to Central Station is the light rail departing every six minutes from Platform Two.',
          zh: '今晚海港渡轮因大浪停航，沿海公交也在大桥施工路段龟速爬行。回中央车站最快的方式是每六分钟从二号站台发车的轻轨。',
          tags: [
            { phrase: 'harbour ferries are suspended', type: 'trap', note: '渡轮停航' },
            { phrase: 'coastal buses are crawling', type: 'trap', note: '公交严重拥堵' },
            { phrase: 'fastest route back to Central Station is the light rail', type: 'answer', note: '最佳推荐方式' }
          ]
        }
      ],
      question: 'Which transport option does the announcer recommend for returning to Central Station?',
      options: ['A. the harbour ferry', 'B. the coastal bus', 'C. the light rail'],
      answer: 'C',
      paraphrasePair: ['fastest route back ... is the light rail', 'recommended transport option'],
      trapExplanation: '渡轮 suspended（停运），公交 crawling（堵车），唯一推荐的高效线路是轻轨（C）！'
    },
    {
      id: 'd22',
      audioId: 'gym_d22',
      accentLabel: '英美混合 · UK + US',
      trapCategory: '导师纠偏假说（Tutor Override）',
      scenario: '历史论文开题方向调整',
      lines: [
        {
          id: 'd22_1',
          speaker: 'Leo',
          voice: 'en-US-GuyNeural',
          text: 'I thought I\'d compare all twelve medieval spice ports across Europe and Asia in my three-thousand-word essay.',
          zh: '我想在三千字论文里对比欧亚全部十二个中世纪香料港口。',
          tags: [{ phrase: 'compare all twelve medieval spice ports', type: 'trap', note: '范围过大被毙' }]
        },
        {
          id: 'd22_2',
          speaker: 'Dr. Patel',
          voice: 'en-GB-SoniaNeural',
          text: 'Twelve ports in three thousand words would read like a shopping list! Pick just two—say Venice and Calicut—and trace how customs taxes reshaped their shipping contracts.',
          zh: '三千字写十二个港口读起来会像购物清单！只挑两个——比如威尼斯和卡利卡特——深挖关税如何重塑它们的航运契约。',
          tags: [
            { phrase: 'read like a shopping list', type: 'trap', note: '幽默否决宽泛选题' },
            { phrase: 'Pick just two', type: 'answer', note: '聚焦两城做深度对比' },
            { phrase: 'trace how customs taxes reshaped their shipping contracts', type: 'anchor', note: '研究切入视角' }
          ]
        }
      ],
      question: 'What does Dr. Patel advise Leo to do with his essay?',
      options: ['A. increase the word limit beyond three thousand words', 'B. focus deeply on just two ports instead of twelve', 'C. remove economic details like customs taxes'],
      answer: 'B',
      paraphrasePair: ['Pick just two', 'focus deeply on just two ports'],
      trapExplanation: '导师幽默吐槽 12 个港口像购物清单，明确要求只选 2 个港口深挖关税影响（B），A 未提、C 说反！'
    },
    {
      id: 'd23',
      audioId: 'gym_d23',
      accentLabel: '澳音 · AU',
      trapCategory: '旧理论被新数据推翻（Outdated Theory）',
      scenario: '考古讲座：复活节岛石像搬运新解',
      lines: [
        {
          id: 'd23_1',
          speaker: 'Lecturer',
          voice: 'en-AU-WilliamNeural',
          text: 'For decades, textbooks pictured islanders dragging giant stone statues flat on wooden sledges—causing total deforestation. Yet recent wear marks along the curved bases support a far less timber-hungry method: small teams rocking the statues upright side to side with ropes.',
          zh: '几十年来教科书描绘岛民用木橇平拖巨型石像，导致森林彻底消失。但近期弯曲底座上的磨损痕迹支持一种耗木少得多的方法：小队人马用绳索让石像直立左右摇摆前行。',
          tags: [
            { phrase: 'textbooks pictured islanders dragging giant stone statues flat on wooden sledges', type: 'trap', note: '教科书旧假说' },
            { phrase: 'recent wear marks along the curved bases', type: 'anchor', note: '新考古证据' },
            { phrase: 'rocking the statues upright side to side with ropes', type: 'answer', note: '新结论：直立绳索摇行' }
          ]
        }
      ],
      question: 'What transport method is supported by recent wear marks on the statue bases?',
      options: ['A. sliding the statues horizontally on wooden sledges', 'B. rocking the statues upright using ropes', 'C. floating the statues along coastal rafts'],
      answer: 'B',
      paraphrasePair: ['rocking the statues upright side to side with ropes', 'rocking the statues upright using ropes'],
      trapExplanation: 'For decades textbooks pictured 是典型旧假说靶子，Yet recent wear marks 引出直立绳索摇行（B）！'
    },
    {
      id: 'd24',
      audioId: 'gym_d24',
      accentLabel: '美音 · US',
      trapCategory: '折扣适用条件（Condition Trap）',
      scenario: '剧院季票早鸟折扣咨询',
      lines: [
        {
          id: 'd24_1',
          speaker: 'Box Office',
          voice: 'en-US-JennyNeural',
          text: 'Students do get 25% off weekday matinees, though that discount doesn\'t apply to Saturday evening galas. For Saturday night, the only way to save money is booking a group of four or more tickets together.',
          zh: '学生看工作日日场的确享七五折，但该折扣不适用于周六晚间盛演。周六晚场唯一省钱办法是一次团购四张及以上门票。',
          tags: [
            { phrase: 'Students do get 25% off weekday matinees', type: 'trap', note: '仅限工作日日场' },
            { phrase: 'doesn\'t apply to Saturday evening galas', type: 'trap', note: '明确排除学生折' },
            { phrase: 'booking a group of four or more tickets', type: 'answer', note: '周六晚场唯一优惠方式' }
          ]
        }
      ],
      question: 'How can a student get a lower price for a Saturday evening performance?',
      options: ['A. by showing a valid university ID card', 'B. by purchasing at least four seats together', 'C. by booking during a weekday morning'],
      answer: 'B',
      paraphrasePair: ['group of four or more tickets together', 'purchasing at least four seats together'],
      trapExplanation: '学生证七五折明确 doesn\'t apply to Saturday evening，周六晚场唯一省钱路径是四人及以上团购（B）！'
    }
  ],

  /* ==================== 4. 新增 18 题 T/F/NG & Y/N/NG 极限辨析沙盒（a13–a30） ==================== */
  extraTfngArena: [
    // --- 12 道 T/F/NG（4 TRUE + 4 FALSE + 4 NOT GIVEN） ---
    {
      id: 'a13',
      mode: 'tfng',
      topic: '同义双转换（TRUE）',
      passage: 'When Nordic railway operators replaced fluorescent tube lamps with motion-sensitive LED strips inside regional tunnels, annual electricity consumption for lighting fell by nearly 60 percent.',
      statement: 'Installing movement-activated LED lights substantially lowered the amount of power used to illuminate regional railway tunnels.',
      answer: 'TRUE',
      trapType: '多层同义改写（motion-sensitive = movement-activated）',
      keyDiff: 'electricity consumption fell by nearly 60% ⇄ substantially lowered power used to illuminate',
      explanation: 'motion-sensitive = movement-activated，lighting = illuminate，fell by nearly 60% = substantially lowered，信息 100% 吻合，选 TRUE！'
    },
    {
      id: 'a14',
      mode: 'tfng',
      topic: '时间先后打脸（FALSE）',
      passage: 'Although commercial supersonic passenger jets retired in 2003, engineers had already begun researching low-boom nose cone geometries as early as the late 1980s.',
      statement: 'Research into low-boom aircraft nose shapes did not begin until after commercial supersonic passenger flights ended.',
      answer: 'FALSE',
      trapType: '时间线直接反转（late 1980s vs after 2003）',
      keyDiff: '原文说 1980 年代末就已展开研究，远早于 2003 年退役！',
      explanation: 'not... until after 2003 与 as early as the late 1980s 构成直接时间矛盾，毫不犹豫选 FALSE！'
    },
    {
      id: 'a15',
      mode: 'tfng',
      topic: '无中生有比较（NOT GIVEN）',
      passage: 'Archaeologists uncovered ceramic fermentation jars in northern China dating back 9,000 years, alongside Stone Age grinding bowls in western Iran of comparable antiquity.',
      statement: 'The ceramic jars discovered in northern China were better preserved than the grinding bowls found in western Iran.',
      answer: 'NOT GIVEN',
      trapType: '未比较维度（只比年代，未比保存完好度）',
      keyDiff: '原文只提到两者年代相仿（comparable antiquity），完全没比较谁保存得更完好！',
      explanation: '剑雅高频 NG 模型：原文对比了维度 A（年代），题干偷换成维度 B（保存状态），属于未提及 = NOT GIVEN！'
    },
    {
      id: 'a16',
      mode: 'tfng',
      topic: '局部限定词打脸（FALSE）',
      passage: 'Of the fourteen coral nurseries monitored across the archipelago, nine regained full fish diversity within four years, whereas five near shipping lanes showed almost no recovery.',
      statement: 'Every coral nursery studied across the archipelago experienced strong ecological recovery within four years.',
      answer: 'FALSE',
      trapType: '全称绝对词（Every）被 5 处反例直接打脸',
      keyDiff: '原文明确给出反例：five near shipping lanes showed almost no recovery！',
      explanation: '14 处里明确有 5 处几乎零恢复，直接反驳 Every experienced strong recovery，铁证 FALSE！'
    },
    {
      id: 'a17',
      mode: 'tfng',
      topic: '隐性否定转化（TRUE）',
      passage: 'Contrary to early industry forecasts, introducing mandatory nutrition traffic-light labels on packaged snacks failed to trigger a decline in overall supermarket sales.',
      statement: 'Supermarket snack sales did not drop after mandatory nutrition labels were introduced.',
      answer: 'TRUE',
      trapType: '隐性否定等价（failed to trigger a decline = did not drop）',
      keyDiff: 'failed to trigger a decline（未能引发下滑）⇄ did not drop（并未下降）',
      explanation: '吃透隐性否定动词 fail to = did not，语义严丝合缝，选 TRUE！'
    },
    {
      id: 'a18',
      mode: 'tfng',
      topic: '动机未说明（NOT GIVEN）',
      passage: 'In 1912, municipal planners in Canberra launched an international competition that drew 137 architectural blueprints from across Europe, Asia, and North America.',
      statement: 'Planners held an international competition for Canberra primarily because Australia lacked experienced local architects at the time.',
      answer: 'NOT GIVEN',
      trapType: '脑补举办动机（原文未提原因）',
      keyDiff: '原文只陈述了举办国际竞赛和收到 137 份方案的事实，完全没提澳洲本土是否缺乏建筑师！',
      explanation: '千万别顺着逻辑脑补“办国际赛是因为本土没人”，原文没写原因一律 NOT GIVEN！'
    },
    {
      id: 'a19',
      mode: 'tfng',
      topic: '因果方向反转（FALSE）',
      passage: 'Prolonged soil salinity forces coastal rice varieties to divert metabolic energy into salt-pumping roots, which consequently slows overall grain growth.',
      statement: 'Slow grain growth in coastal rice is the main factor that causes surrounding soil to become salty.',
      answer: 'FALSE',
      trapType: '因果倒置打脸（高盐土壤 → 生长变慢 ≠ 变慢导致盐化）',
      keyDiff: '原文：高盐迫使根系耗能排盐 → 进而导致谷物生长变慢；题干完全颠倒因果！',
      explanation: 'consequently 清晰标定“盐碱是因、减缓生长是果”，题干把果说成因，直接打脸选 FALSE！'
    },
    {
      id: 'a20',
      mode: 'tfng',
      topic: '保留条件转化（TRUE）',
      passage: 'Small rooftop wind turbines perform reliably on exposed coastal cliffs, though turbulent airflow between tall city towers sharply reduces their output.',
      statement: 'Air turbulence created by high-rise urban buildings diminishes the electricity output of small rooftop wind turbines.',
      answer: 'TRUE',
      trapType: '同义转换（sharply reduces = diminishes）',
      keyDiff: 'turbulent airflow between tall city towers sharply reduces output ⇄ air turbulence from high-rise buildings diminishes output',
      explanation: 'tall city towers = high-rise urban buildings，sharply reduces = diminishes，精准对应选 TRUE！'
    },
    {
      id: 'a21',
      mode: 'tfng',
      topic: '未来计划脑补（NOT GIVEN）',
      passage: 'Following a successful twelve-month trial in Oslo, electric snowploughs now clear all central tram tracks without diesel exhaust.',
      statement: 'Several neighbouring Norwegian cities have signed contracts to purchase the same electric snowploughs next winter.',
      answer: 'NOT GIVEN',
      trapType: '合情合理的外推（原文只提 Oslo）',
      keyDiff: '原文只讲了奥斯陆试点成功并投入使用，压根没提邻近城市有没有签采购合同！',
      explanation: '哪怕听起来顺理成章，原文没提 neighbouring cities 或 contracts，坚定判 NOT GIVEN！'
    },
    {
      id: 'a22',
      mode: 'tfng',
      topic: '人数/角色核对（FALSE）',
      passage: 'Rather than commissioning a single master painter, Renaissance workshops typically divided large altarpieces among apprentices who specialized separately in skies, drapery, and gilded borders.',
      statement: 'Large Renaissance altarpieces were normally painted from start to finish by one master artist working alone.',
      answer: 'FALSE',
      trapType: 'Rather than 直接推翻单人独作',
      keyDiff: '原文用 Rather than a single master painter 明确指出通常由多名学徒分工协作！',
      explanation: 'Rather than... typically divided among apprentices 与 one master working alone 直接冲突，判 FALSE！'
    },
    {
      id: 'a23',
      mode: 'tfng',
      topic: '费用归属未提（NOT GIVEN）',
      passage: 'To curb single-use cup waste, Munich festival organisers introduced washable polycarbonate mugs backed by a two-euro refundable deposit.',
      statement: 'Manufacturing washable polycarbonate mugs cost Munich organisers twice as much as buying disposable paper cups.',
      answer: 'NOT GIVEN',
      trapType: '数字陷阱（提了 2 欧元押金 ≠ 提了制造成本倍率）',
      keyDiff: '原文只写顾客交 2 欧元可退押金，完全没提两种杯子的制造成本对比！',
      explanation: '别被原文出现价格数字骗去乱判 FALSE——压根没比两种杯子造价，稳选 NOT GIVEN！'
    },
    {
      id: 'a24',
      mode: 'tfng',
      topic: '程度弱化精准匹配（TRUE）',
      passage: 'While vertical indoor farms slash water usage by up to 95 percent, their heavy reliance on artificial grow-lamps currently restricts profitable crops mainly to leafy greens and herbs.',
      statement: 'High lighting electricity needs mean that vertical indoor farms are at present economically viable mostly for herbs and leafy vegetables.',
      answer: 'TRUE',
      trapType: '精准限定词保留（currently + mainly ⇄ at present + mostly）',
      keyDiff: 'heavy reliance on artificial grow-lamps restricts profitable crops mainly to leafy greens and herbs',
      explanation: 'currently = at present，mainly = mostly，profitable = economically viable，限定程度完全一致，选 TRUE！'
    },

    // --- 6 道 Y/N/NG 作者态度与观点专项（2 YES + 2 NO + 2 NOT GIVEN） ---
    {
      id: 'a25',
      mode: 'ynng',
      topic: 'Y/N/NG · 作者态度（直接赞同 YES）',
      passage: 'Too many technology commentators treat handwritten note-taking as a nostalgic relic; in reality, slowing down to paraphrase lectures on paper forces deeper mental synthesis that verbatim laptop typing rarely achieves.',
      statement: 'The writer believes that taking notes by hand encourages deeper cognitive processing than typing every word on a laptop.',
      answer: 'YES',
      trapType: 'Y/N/NG 识别作者反驳世俗偏见后的真实立场',
      keyDiff: 'in reality, ... forces deeper mental synthesis that verbatim laptop typing rarely achieves',
      explanation: '作者先驳斥“手写过时论”，紧接着用 in reality 亮明核心观点：手写迫使更深层认知整合，与题干完全一致，选 YES！'
    },
    {
      id: 'a26',
      mode: 'ynng',
      topic: 'Y/N/NG · 作者态度（反驳专家 NO）',
      passage: 'A widely cited consulting report promises that four-day school weeks will effortlessly solve teacher burnout, yet this optimistic forecast overlooks the severe childcare strain placed on working parents.',
      statement: 'The writer shares the consulting report\'s view that four-day school weeks offer an effortless solution to education challenges.',
      answer: 'NO',
      trapType: 'Y/N/NG 区分“引述报告”与“作者批判”',
      keyDiff: 'yet this optimistic forecast overlooks the severe childcare strain（作者明确批驳过于乐观）',
      explanation: '看到 yet this optimistic forecast overlooks... 就知道作者绝不认同报告的乐观断言，直接与 shares the view 冲突，选 NO！'
    },
    {
      id: 'a27',
      mode: 'ynng',
      topic: 'Y/N/NG · 作者态度（未表态 NOT GIVEN）',
      passage: 'Museum curators are debating whether returning ancient sculptures to their countries of origin will reduce visitor numbers in London and Paris, though comprehensive attendance models have yet to be compiled.',
      statement: 'The writer thinks European museums should charge higher entrance fees to offset any potential drop in visitors.',
      answer: 'NOT GIVEN',
      trapType: 'Y/N/NG 强加政策建议（作者从未提涨票价）',
      keyDiff: '原文只客观陈述策展人争议且尚缺数据模型，作者压根没对“是否涨票价”发表意见！',
      explanation: 'Y/N/NG 高频陷阱：把原文根本没提过的解决方案塞给作者当立场，稳判 NOT GIVEN！'
    },
    {
      id: 'a28',
      mode: 'ynng',
      topic: 'Y/N/NG · 作者态度（委婉肯定 YES）',
      passage: 'Critics are right to point out that congestion charges initially feel unpopular among suburban motorists, yet cities that reinvest those revenues into reliable rapid buses soon win durable public support.',
      statement: 'The writer acknowledges that suburban drivers often react negatively when congestion fees are first introduced.',
      answer: 'YES',
      trapType: 'Y/N/NG 让步句里的真实承认（Critics are right to point out...）',
      keyDiff: 'Critics are right to point out ... initially feel unpopular ⇄ acknowledges ... react negatively when first introduced',
      explanation: '哪怕后面有 yet 转折，作者前半句明确用了 Critics are right to point out 表示承认初期抵触情绪，选 YES！'
    },
    {
      id: 'a29',
      mode: 'ynng',
      topic: 'Y/N/NG · 作者态度（绝对肯定被批 NO）',
      passage: 'Treating standardised multiple-choice scores as an infallible gauge of student creativity is a costly illusion that sidelines curious thinkers who excel at open-ended problem solving.',
      statement: 'In the writer\'s opinion, standardised multiple-choice exams provide a completely reliable measure of creative ability.',
      answer: 'NO',
      trapType: 'Y/N/NG 负面评价名词（a costly illusion）直接打脸',
      keyDiff: '作者直斥“把选择题当完美标尺”是代价高昂的幻觉（costly illusion），直接反驳 completely reliable！',
      explanation: 'infallible gauge = completely reliable measure，但作者将其定性为 a costly illusion，立场截然相反，选 NO！'
    },
    {
      id: 'a30',
      mode: 'ynng',
      topic: 'Y/N/NG · 作者态度（未来走向未表态 NOT GIVEN）',
      passage: 'Supporters of lab-cultured timber claim it could one day supply furniture makers without felling natural forests, whereas timber economists note that bioreactor scaling remains painfully slow.',
      statement: 'The writer believes lab-cultured timber will replace natural wood in furniture factories before 2040.',
      answer: 'NOT GIVEN',
      trapType: 'Y/N/NG 中立呈现正反两方 + 捏造时间节点',
      keyDiff: '作者仅并列呈现支持者与经济学家的观点，既未选边站，也完全没提 2040 年时间表！',
      explanation: '原文无作者倾向判断且压根没提 2040，典型 NOT GIVEN！'
    }
  ],

  /* ==================== 5. 24 张微概念百科与速测卡（cq01–cq24，四大分类各 6 张） ==================== */
  conceptMicroQuizzes: [
    // --- 分类 1：听力发音与连读 (6: cq01–cq06) ---
    {
      id: 'cq01',
      category: '听力发音与连读',
      title: '辅音+元音连读与“假新词”拆解',
      conceptSummary: '英语自然语流中，前词结尾辅音会无缝拼接到后词开头元音上，比如 "an old oak" 听起来像 "a nol doak"，"check it out" 像 "che-ki-tout"。考场上感觉听到生词时，90% 是两个熟悉简单词发生了连读。',
      formula: '听见怪词别慌张，按意群切开“辅+元”瞬间现原形。',
      quiz: {
        prompt: '你在 Part 1 听到预订员快语速说出类似 "for-a-bout-en-hours" 的音流，空前是 "lasts roughly ______ hours"，最可能对应哪组词？',
        options: ['A. about ten hours', 'B. forty hours', 'C. fourteen hours'],
        correctIndex: 0,
        explanation: 'for about ten hours 中 about 尾音 /t/ 与 ten 开头 /t/ 发生叠合（同化省音），听起来像 "about-en"，精准对应 ten！'
      }
    },
    {
      id: 'cq02',
      category: '听力发音与连读',
      title: '失去爆破（/t/ /d/ /k/ /p/ 吞音）',
      conceptSummary: '当 /p/ /b/ /t/ /d/ /k/ /g/ 六个爆破音紧跟另一个辅音时，前一个音只做口型不吐气，例如 "next Tuesday" 听起来像 "nex Tuesday"，"booked seats" 像 "book seats"。这会导致考生听漏过去式 -ed 或否定词 can\'t 的尾音。',
      formula: '爆破逢辅只憋气，听清元音长短与重音辨肯定否定！',
      quiz: {
        prompt: '英音句子 "We can\'t park near the gate" 与 "We can park near the gate" 在失爆快读时，最可靠的区分依据是什么？',
        options: ['A. 死盯末尾是否爆出清晰 /t/ 音', 'B. 听元音音质与重读：can 常弱读 /kən/，can\'t 重读长元音 /kɑːnt/', 'C. 靠说话人语速快慢判断'],
        correctIndex: 1,
        explanation: '英音中肯定 can 在句中几乎总是弱读成轻快的 /kən/，而否定 can\'t 会重读饱满长元音 /kɑːnt/，即使 /t/ 失爆也一眼分辨！'
      }
    },
    {
      id: 'cq03',
      category: '听力发音与连读',
      title: '复数 -s 吞音与语法兜底法',
      conceptSummary: '听力快语速下，复数尾音 /s/ 或 /z/ 若紧跟 s/z/sh/th 开头词（如 "local shops sell"），极易被同化吞掉。单靠耳朵赌 -s 风险极高，必须同时检查空格前后的冠词（a/an）、数量词（several/many/various）与动词单复数。',
      formula: '耳朵听不清 -s 时，空前没 a/an 且动词原形必补复数！',
      quiz: {
        prompt: '填空题："Ancient farmers built stone ______ to store rainwater." 音频尾音很轻听不清是否带 -s，你应该填？',
        options: ['A. tank（单数，保险起见不加 s）', 'B. a tank（顺手补冠词）', 'C. tanks（复数，可数名词前无冠词必用复数）'],
        correctIndex: 2,
        explanation: 'tank 是可数名词，空前没有任何限定词（a/the/one），英语语法禁止可数单数裸奔，必须填复数 tanks！'
      }
    },
    {
      id: 'cq04',
      category: '听力发音与连读',
      title: '英音 / 澳音 / 美音高频听辨坑',
      conceptSummary: '雅思听力混合英、澳、美、加、新口音：澳音常把 /eɪ/ 念近 /aɪ/（today 听似 "to-die"，eight 听似 "ight"）；美音把元音间 /t/ 闪音化成轻 /d/（water 似 "wader"，forty 似 "fordy"）；英音词尾不卷舌（car /kɑː/）。',
      formula: '澳音 a 偏 i、美音 t 变 d、英音尾 r 藏心里。',
      quiz: {
        prompt: '一位澳洲向导在 Part 2 说 "Meet at the main gate at [aɪt] thirty"，结合澳音元音偏移规律，集合时间其实是？',
        options: ['A. 9:30', 'B. 8:30', 'C. 5:30'],
        correctIndex: 1,
        explanation: '典型澳音特征：/eɪ/ 偏移接近 /aɪ/，eight /eɪt/ 听感酷似 "ight"，千万别误听成 nine 或 five！'
      }
    },
    {
      id: 'cq05',
      category: '听力发音与连读',
      title: '十几（-teen）vs 几十（-ty）重音生死线',
      conceptSummary: '13–19（-teen）与 30–90（-ty）不仅词尾鼻音不同，最稳的判别指标其实是“重音位置与元音时长”：thirteen 重音在后且长音 /tiːn/，thirty 重音在前且短促 /ti/；在美音里 thirty 的 t 还会闪音化接近 /d/。',
      formula: '重音靠后拖长音是十几，重音砸前短脆弹是几十！',
      quiz: {
        prompt: '你听到美音讲师说 "The tunnel drops roughly [ˈfɔːrdi] metres underground"，重音清晰落在第一音节且第二音节轻短带闪音，该数字是？',
        options: ['A. 14', 'B. 40', 'C. 44'],
        correctIndex: 1,
        explanation: '重音在首音节 + 闪音 /d/ + 末尾无鼻音 /n/，100% 是 40（forty）而非 14（fourteen）！'
      }
    },
    {
      id: 'cq06',
      category: '听力发音与连读',
      title: '对比重音（Contrastive Stress）暴露真答案',
      conceptSummary: '考官不仅靠转折词，还常用“语调重读”暗示反转，例如 "It WAS scheduled for May, now it\'s June" 或 "She liked the plot, though HE found it dull"。凡是被刻意拉高音量重读的代词、助动词或时间词，往往就是真假分水岭。',
      formula: '语调突然拔高重读处，不是推翻旧话就是锁定新主语！',
      quiz: {
        prompt: 'Part 3 中女生重读助动词说："Well, the tutor DID say the graphs were clear..." 紧接着大概率会出现什么逻辑？',
        options: ['A. 全盘夸赞并立刻结束讨论', 'B. 重复一遍图表标题', 'C. 转折指出论文其他部分的严重缺陷'],
        correctIndex: 2,
        explanation: '重读助动词 DID 是典型的“先让步后杀回马枪”信号，后文 90% 紧跟 but / however 揭露真正缺点！'
      }
    },

    // --- 分类 2：听力陷阱规律 (6: cq07–cq12) ---
    {
      id: 'cq07',
      category: '听力陷阱规律',
      title: '自我修正信号词族（Self-Correction）',
      conceptSummary: 'Part 1/2 几乎每套必考自我修正：说话人先说错信息，再用 "oh hang on / wait a second / sorry I meant / actually no / scratch that" 推翻。切忌听到第一个数字或日期就立刻松懈停止记笔记。',
      formula: '第一信息先轻写，等完三秒没反转再盖章！',
      quiz: {
        prompt: '音频说："I\'ll book Room 302—actually, the projector there is broken, let\'s use 312 down the hall." 若抢先写完 302 就走神看下题，会踩中哪种陷阱？',
        options: ['A. 自我修正陷阱', 'B. 因果倒置陷阱', 'C. 复数吞音陷阱'],
        correctIndex: 0,
        explanation: 'actually 之后瞬间把 302 修正为 312，养成听完整句再翻篇的习惯即可完美避雷！'
      }
    },
    {
      id: 'cq08',
      category: '听力陷阱规律',
      title: 'Part 3 礼貌否定与“第二个人点头”法则',
      conceptSummary: '学术讨论里英美学生极少直接骂 "No, that\'s terrible"，而是先夸半句 "Sounds interesting / Fair point in theory"，随即用 "though / only problem is / bit ambitious" 优雅否决。凡问 "What do BOTH students agree on"，必须确认第二个人真点头。',
      formula: '前夸半句是礼貌，though 后半句才是刀；双人共识听次人！',
      quiz: {
        prompt: '男生提议采访当地市长，女生回："That\'d be amazing if we had a month, though our draft is due Friday." 两人对采访市长的态度是？',
        options: ['A. 一致决定去采访市长', 'B. 女生以截止日临近委婉否决该提议', 'C. 女生希望把截稿日推迟一个月'],
        correctIndex: 1,
        explanation: 'That\'d be amazing if... 是典型虚拟客套，though our draft is due Friday 明确否决了该方案！'
      }
    },
    {
      id: 'cq09',
      category: '听力陷阱规律',
      title: '时间三态过滤：过去 / 现在 / 虚拟未来',
      conceptSummary: '听力单选与多选高频用三种时间态制造干扰：过去式（used to / originally / formerly）、现在真实态（currently / now / actually）以及未落实的虚拟态（would love to / hope to / awaiting approval）。答题先画题干时态！',
      formula: '题干问现在，过去是旧闻、愿望是画饼，只认当下已落地的！',
      quiz: {
        prompt: '题干问："Which service is currently available at the new library?" 哪句音频描述才是正解？',
        options: ['A. We hope to open a 3D-printing lab next spring.', 'B. The basement used to house a bookbinding workshop.', 'C. Members can now borrow laptops for four hours at a time.'],
        correctIndex: 2,
        explanation: 'A 是未来愿望，B 是过去历史，唯有 C 的 can now 锁定 currently available！'
      }
    },
    {
      id: 'cq10',
      category: '听力陷阱规律',
      title: '地图题“起跑点 + 视角对齐”防翻转',
      conceptSummary: '地图题错题八成源于“左右看反”：若地图上北下南，而音频说 "walking south from the North Gate"，你的身体面向下方，此时音频的 "on your right" 在图纸上是左侧（西边）！读题前先拿笔顺着行进箭头画面向。',
      formula: '笔尖跟着脚步走，朝南行进左右反着看！',
      quiz: {
        prompt: '标准上北下南地图中，入口在正北方。音频说："Enter through the North Gate and walk straight south; the café is on your left." 咖啡厅在图纸哪一侧？',
        options: ['A. 右侧（东边）', 'B. 左侧（西边）', 'C. 正北方门外'],
        correctIndex: 0,
        explanation: '面朝正南行走时，左手指向东方——即上北下南图纸的右边！提前模拟朝向就能秒解。'
      }
    },
    {
      id: 'cq11',
      category: '听力陷阱规律',
      title: '字数红线与数字/连字符计分规则',
      conceptSummary: '雅思官方计数铁律：ONE WORD AND/OR A NUMBER 允许填“1词”、“1数字”或“1词+1数字”（如 18 October）；连字符复合词（check-in / part-time）算 1 个词；空格前后已经印好的介词、冠词或货币符号 £/$ 绝不要重复抄。',
      formula: '先圈字数生死线，连字符算一词，已有单位绝不重抄！',
      quiz: {
        prompt: '指令为 "ONE WORD ONLY"，题干："Visitors can borrow an audio ______ free of charge." 音频说 "borrow a free handheld audio guide"。最佳答案是？',
        options: ['A. guide', 'B. audio guide', 'C. handheld guide'],
        correctIndex: 0,
        explanation: '空前已有 audio，且限制 ONE WORD ONLY，唯一满分答案是 guide（抄 audio guide 不仅重复还超字数）！'
      }
    },
    {
      id: 'cq12',
      category: '听力陷阱规律',
      title: '配对题“题干锚定 + 选项高度抽象化”',
      conceptSummary: 'Part 2/3 配对题中，题干（人名、书名、景点名）几乎 100% 原词按顺序播报，用来当节拍器；真正的难度在选项框（A–G）——音频讲具体事例（"kids press levers and hear thunder"），选项写成抽象短语（"interactive exhibits"）。',
      formula: '题干原词当路标，听懂画面翻译成抽象选项！',
      quiz: {
        prompt: '音频评价某纪录片："Honestly, half the scenes dragged on with twenty-minute interviews saying the exact same thing." 最可能匹配哪个选项？',
        options: ['A. overly repetitive in pacing', 'B. lacking expert interviews', 'C. visually confusing'],
        correctIndex: 0,
        explanation: 'dragged on + saying the exact same thing 抽象概括为“节奏拖沓且重复（overly repetitive in pacing）”！'
      }
    },

    // --- 分类 3：阅读定位与结构 (6: cq13–cq18) ---
    {
      id: 'cq13',
      category: '阅读定位与结构',
      title: '三级定位词金字塔（3 秒扫中出处）',
      conceptSummary: '不要拿文章标题词去定位（满篇都是）！优先找第一梯队“视觉炸弹”：大写专名、人名、年份、数字、连字符词、引号词；其次找第二梯队“具象名词”（如 volcano、copper）；最后才看抽象动词与形容词（极易被同义改写）。',
      formula: '先扫大写与数字，再抓具象小名词，标题热词绝不选！',
      quiz: {
        prompt: '在一篇关于《Solar Energy》的文章里，题干为 "In 2019, researchers in Oslo tested perovskite panels during snowstorms." 最快最准的定位词组合是？',
        options: ['A. solar / energy / tested', 'B. 2019 / Oslo / perovskite', 'C. researchers / during'],
        correctIndex: 1,
        explanation: '年份 2019、地名 Oslo、专业名词 perovskite 在页面上自带视觉高亮且极难被替换，扫读 3 秒必中！'
      }
    },
    {
      id: 'cq14',
      category: '阅读定位与结构',
      title: '顺序题 vs 乱序题：三明治夹逼定位法',
      conceptSummary: '雅思阅读中，判断题（T/F/NG）、单选题、无词库摘要与句尾配对几乎严格遵守“出题顺序 = 原文顺序”；而段落信息匹配（R3）和人名配对（R6）则是乱序。做顺序题时，第 3 题找不到就先做第 4 题，把第 3 题夹在 2 和 4 中间！',
      formula: '顺序题遇卡壳先跳下题，夹逼缩小搜索区！',
      quiz: {
        prompt: '以下哪种雅思阅读题型属于典型的“乱序出题”（不可假定下一题在原文更下方）？',
        options: ['A. TRUE / FALSE / NOT GIVEN', 'B. Multiple Choice（单选题）', 'C. Which paragraph contains the following information?（段落信息匹配）'],
        correctIndex: 2,
        explanation: '段落信息匹配（R3）专门打乱段落顺序考察全局定位与细节搜寻，绝对不能按顺序死找！'
      }
    },
    {
      id: 'cq15',
      category: '阅读定位与结构',
      title: '段落真主旨：首句抛砖，However 引玉',
      conceptSummary: '很多考生做 List of Headings 只扫首句，结果掉进“欲扬先抑”大坑。学术段落常在第 1 句先摆一个传统观念或过渡承接，第 2 或第 3 句才用 However / Yet / In fact 掉头亮出整段真正核心主旨！',
      formula: '首句看完扫二句，遇见 However 立刻重定中心！',
      quiz: {
        prompt: '某段第 1 句写“人们普遍认为深海鱼类视觉退化”，第 2 句写“However, recent optical scans reveal multi-layer retinas capable of detecting faint bioluminescence”，后 3 句全在讲该视觉结构。本段主旨是？',
        options: ['A. Why deep-sea fish lost their eyesight', 'B. Unexpected visual adaptations found in deep-sea fish', 'C. How ocean currents affect fish migration'],
        correctIndex: 1,
        explanation: 'However 推翻了首句刻板印象，整段核心是深海鱼意想不到的视觉适应机制（B）！'
      }
    },
    {
      id: 'cq16',
      category: '阅读定位与结构',
      title: 'List of Headings 细节干扰排雷',
      conceptSummary: '段落标题配对最阴险的干扰项是“原词真细节”：它在某段里确实作为 1 句话的例子出现过，考生一看词全对得上就秒选，却没发现它覆盖不了整段 70% 的内容。好标题永远像一把“雨伞”，能罩住整段主线。',
      formula: '标题是伞不是针，只盖一句的真细节果断划掉！',
      quiz: {
        prompt: 'D 段讨论了降低港口碳排放的四种方法（岸电、氢能拖船、航速限制、AI 调度），其中仅用半句提到鹿特丹港的氢能拖船。哪个标题更适合 D 段？',
        options: ['A. A range of technical strategies for cutting harbour emissions', 'B. How Rotterdam invented the hydrogen tugboat', 'C. Financial penalties for slow cargo ships'],
        correctIndex: 0,
        explanation: 'B 只覆盖半句例子，属于典型以点代面细节干扰；A 的 a range of strategies 完美罩住全段四项举措！'
      }
    },
    {
      id: 'cq17',
      category: '阅读定位与结构',
      title: '人名配对：全篇圈扫 + 代词延续链',
      conceptSummary: '人名配对漏分的两大元凶：一是只看该学者第一次出场，忽略后文二次登场；二是只读含姓氏的那一句，没接着读后面以 "She adds that..." / "Their team further noted..." 承接的核心观点句。',
      formula: '人名全篇先画圈，紧盯下一句的 He / She / They！',
      quiz: {
        prompt: '原文："Dr. Sato sampled 300 urban beehives in Tokyo. She argues that balcony herbs provide steadier pollen than manicured park lawns." 做人名配对时，Dr. Sato 的核心主张在？',
        options: ['A. 第二句 She argues 引出的“阳台香草比修剪草坪提供更稳定花粉”', 'B. 仅第一句“采样 300 个蜂箱”', 'C. 两者皆非，需找他人评价'],
        correctIndex: 0,
        explanation: '第一句只交代实验动作，真正出考题的观点藏在代词 She 延续的第二句里！'
      }
    },
    {
      id: 'cq18',
      category: '阅读定位与结构',
      title: '有词库摘要：词性预筛 + 同替变装',
      conceptSummary: '有词库（A–J）摘要填空几乎从不让你直接选原文原词——考官常把原文原词当“钓鱼干扰项”放进词库，而真正答案是原文核心词的同义替换词！先根据空前后判断词性（单复数名词/形容词/动词），瞬间砍掉一半选项。',
      formula: '先定词性砍一半，原词照搬多留神，同义改写才是真！',
      quiz: {
        prompt: '原文："The glass coating resists scratching even in desert sandstorms." 摘要："The protective layer shows remarkable ______ under harsh sandy winds." 词库：A. fragile  B. durability  C. scratching  D. desert。应选？',
        options: ['A. 选词库 C (scratching)', 'B. 选词库 A (fragile)', 'C. 选词库 B (durability)'],
        correctIndex: 2,
        explanation: 'remarkable 后需接正面抽象名词，resists scratching（抗刮擦）精准同替为 durability（耐用性），scratching 是原词钓鱼陷阱！'
      }
    },

    // --- 分类 4：阅读逻辑与长难句 (6: cq19–cq24) ---
    {
      id: 'cq19',
      category: '阅读逻辑与长难句',
      title: 'FALSE 与 NOT GIVEN 黄金分界线',
      conceptSummary: '判断 FALSE 的唯一标准是“你能在原文画出一句话直接把题干摁死推翻”；如果把题干改成反义句后依然在原文找不到证据支持，那它就是 NOT GIVEN！记住：原文没说 ≠ 原文说不是。',
      formula: '能画反证判 FALSE，正反都无据稳选 NG！',
      quiz: {
        prompt: '原文："The expedition carried three solar cookers and two satellite phones." 题干："The expedition carried more satellite phones than solar cookers." 应判？',
        options: ['A. FALSE（2 小于 3，数学上直接推翻题干）', 'B. NOT GIVEN（原文没用 more... than 句型）', 'C. TRUE'],
        correctIndex: 0,
        explanation: '原文白纸黑字给了精确数量 3 与 2，2 < 3 直接构成数学反证，明确判 FALSE！'
      }
    },
    {
      id: 'cq20',
      category: '阅读逻辑与长难句',
      title: 'Y/N/NG 铁律：谁说的话算作者观点？',
      conceptSummary: 'T/F/NG 核对客观事实，Y/N/NG 核对“作者态度与主张”。学术文章常先引用他方观点（"Proponents claim..."），若作者紧接着批评（"Yet such claims ignore..."），作者立场恰恰相反；若作者无评价仅陈述两派，切勿替作者站队。',
      formula: '先分“引述嘴”和“作者嘴”，转折评价词定真立场！',
      quiz: {
        prompt: '原文："City officials boast that the new toll road will double freight speeds, a projection independent transport auditors describe as wildly unrealistic." 作者是否认同“货运速度将翻倍”？',
        options: ['A. YES（官员如此宣称）', 'B. NO（借独立审计 wildly unrealistic 否定该预测）', 'C. NOT GIVEN（未提具体车速）'],
        correctIndex: 1,
        explanation: '作者特意用 boast（吹嘘）并引入 wildly unrealistic（极不切实际）来拆台，明确否定该预测，选 NO！'
      }
    },
    {
      id: 'cq21',
      category: '阅读逻辑与长难句',
      title: '比较级陷阱：三类高频套路全透视',
      conceptSummary: '题干出现 more / less / better / faster / first 等比较或最高级时立刻拉响警报：① 原文并列提两者但没比高低 → NG；② 原文写 A > B 题干写 B > A → FALSE；③ 原文有同义比较（outperformed / surpassed）→ TRUE。',
      formula: '见比较级必回查：没比是 NG，比反是 FALSE，同替比对才是 TRUE！',
      quiz: {
        prompt: '原文："Both graphene membranes and ceramic filters are being trialled for seawater desalination." 题干："Graphene membranes remove salt more cheaply than ceramic filters." 应判？',
        options: ['A. TRUE', 'B. FALSE', 'C. NOT GIVEN'],
        correctIndex: 2,
        explanation: '原文只说两种滤膜都在试验中，对谁更便宜只字未提，典型强行比较 = NOT GIVEN！'
      }
    },
    {
      id: 'cq22',
      category: '阅读逻辑与长难句',
      title: '长难句“剥洋葱抓主干”法',
      conceptSummary: '剑雅 Passage 3 动辄 45 词长句，核心障眼法是把主语和谓语用双逗号插入语、非限制性定语从句或破折号硬生生劈开。读长句时先用括号跳过两个逗号/破折号之间的修饰语，瞬间把“谁做了什么”连成一线！',
      formula: '双逗号与破折号先括掉，主谓宾一眼现真身！',
      quiz: {
        prompt: '句子："The coastal railway—originally built in 1894 to haul coal from inland valleys—now carries over forty thousand commuters daily." 这句话最核心的主干意思是？',
        options: ['A. 这条铁路至今仍在运煤', 'B. 这条海岸铁路如今每天运送逾四万名通勤者', 'C. 1894 年有四万名矿工修建了铁路'],
        correctIndex: 1,
        explanation: '跳过双破折号里的历史背景插入语，主干清晰无比：The coastal railway now carries over 40,000 commuters daily！'
      }
    },
    {
      id: 'cq23',
      category: '阅读逻辑与长难句',
      title: '隐性否定词雷达（没有 not 却表否定）',
      conceptSummary: '雅思出题官最爱用不含 not/never 的隐性否定词让考生看反句意，必背清单：rarely / seldom / scarcely / little / few / far from / fail to / refrain from / devoid of / barely。漏看其中一个词，整道判断题就会黑白颠倒！',
      formula: '看见 little/few/rarely/fail/far from，立刻在脑中打红叉！',
      quiz: {
        prompt: '原文："There is little evidence that ultrasonic pest repellers deter garden mice." 句子表达的实际意思是？',
        options: ['A. 有不少零星证据证明它有效', 'B. 田鼠体型太小不受超声波影响', 'C. 几乎没有证据表明超声波驱鼠器能赶走田鼠'],
        correctIndex: 2,
        explanation: 'little（无 a！）表示“几乎没有”的强否定含义，a little 才表“有一点”，一字之差正反颠倒！'
      }
    },
    {
      id: 'cq24',
      category: '阅读逻辑与长难句',
      title: '时间并列 ≠ 因果关系',
      conceptSummary: '学术阅读极度严谨：两件事在同一年或按前后顺序发生（"A occurred, and during the same period B rose"），绝不等于 A 导致了 B！如果原文只陈述伴随或先后发生，题干强行写成 caused / resulted in / triggered，在无反证时稳判 NOT GIVEN。',
      formula: '前后同现不等于因果，硬扣 caused 没证据就判 NG！',
      quiz: {
        prompt: '原文："Online grocery deliveries expanded rapidly after 2020, coinciding with a rise in local bicycle courier startups." 题干："The growth of bicycle courier startups was the main cause of online grocery expansion." 应判？',
        options: ['A. TRUE', 'B. FALSE', 'C. NOT GIVEN'],
        correctIndex: 2,
        explanation: 'coinciding with 只说明两件事同期伴随发生，既没证明后者导致前者，也没否定因果，标准 NOT GIVEN！'
      }
    }
  ],

  /* ==================== 6. 新增 2 套听力混合题型模考（mock_l2 + mock_l3，各 10 题） ==================== */
  extraListeningMocks: [
    {
      id: 'mock_l2',
      title: '听力混合模考 Set 2 · Part 3 海洋微塑料校园科研项目研讨',
      subtitle: '仿真 Part 3 学术讨论混合题组：Q1–4 实验方案笔记填空 + Q5–7 研究决策单选 + Q8–10 采样点问题配对（共 10 题，建议 8 分钟）',
      durationMin: 8,
      audioId: 'mock_listening_2',
      accentLabel: '英音 + 澳音混合 · UK & AU',
      scenario: '场景：海洋科学本科生 Maya（英音）与 Liam（澳音）向导师 Dr. Bennett（英音）汇报滨海沉积物微塑料调研方案、过滤流程与四个采样点的排查难点。',
      lines: [
        {
          id: 'ml2_1',
          speaker: 'Dr. Bennett',
          voice: 'en-GB-RyanNeural',
          text: 'Morning Maya, morning Liam. Let\'s review your coastal microplastics fieldwork plan before you submit the ethics and lab-booking forms on Friday.',
          zh: '早安 Maya，早安 Liam。在你们周五提交伦理与实验室预约表之前，我们先复盘一下海岸微塑料野外采样方案。',
          tags: []
        },
        {
          id: 'ml2_2',
          speaker: 'Maya',
          voice: 'en-GB-SoniaNeural',
          text: 'Thanks Dr. Bennett. We originally planned to test only surface seawater, yet after reading your feedback we switched to collecting wet sediment from the top 5 centimetres along the tide line. We\'ll gather 36 core samples in total—down from the 50 we drafted last month.',
          zh: '谢谢 Bennett 博士。我们最初只打算测表层海水，不过看了您的反馈后，我们改采潮汐线表层 5 厘米的湿润沉积物。总共采集 36 份柱状样本——比上个月草拟的 50 份精简了。',
          tags: [
            { phrase: 'surface seawater', type: 'trap', note: '旧方案已弃用' },
            { phrase: 'wet sediment', type: 'answer', note: 'Q1 正解：sediment' },
            { phrase: '36 core samples', type: 'answer', note: 'Q2 正解：36' },
            { phrase: '50 we drafted', type: 'trap', note: '上月旧数量' }
          ]
        },
        {
          id: 'ml2_3',
          speaker: 'Liam',
          voice: 'en-AU-WilliamNeural',
          text: 'To separate plastic grains from heavier sand in the lab, we\'ll mix each jar with a dense solution of salt water so synthetic fibres float to the top. We\'re storing every vial inside glass jars rather than plastic tubs, and we\'ll wear bright cotton coats so we don\'t shed stray polyester threads from our own jumpers.',
          zh: '在实验室为了把塑料颗粒从较重沙粒中分离出来，我们会往每个罐子里加入高浓度盐水溶液，让合成纤维浮到顶层。所有样本都会装在玻璃罐而非塑料盒里，而且我们会穿纯棉实验服，免得自己毛衣掉出杂散涤纶纤维。',
          tags: [
            { phrase: 'solution of salt water', type: 'answer', note: 'Q3 正解：salt' },
            { phrase: 'plastic tubs', type: 'trap', note: '明确不用塑料盒' },
            { phrase: 'cotton coats', type: 'answer', note: 'Q4 正解：cotton' }
          ]
        },
        {
          id: 'ml2_4',
          speaker: 'Dr. Bennett',
          voice: 'en-GB-RyanNeural',
          text: 'Smart contamination control! Now, I noticed you dropped the automated laser scanner from your equipment request. Was that because the machine is still under repair?',
          zh: '很聪明的防污染措施！我注意到你们在器材申请单里删掉了自动激光扫描仪，是因为机器还在维修吗？',
          tags: [{ phrase: 'still under repair', type: 'trap', note: '导师猜测干扰 A' }]
        },
        {
          id: 'ml2_5',
          speaker: 'Maya',
          voice: 'en-GB-SoniaNeural',
          text: 'Actually it\'s working fine, and the lab fee was within our grant. The catch is that postgraduate geology students have booked every single weekday slot for the next six weeks, so manual microscope counting is our only realistic option.',
          zh: '其实机器好着呢，实验费也在经费预算内。问题在于地质系研究生把未来六周的每个工作日时段都约满了，所以我们唯一现实的办法是手动显微镜计数。',
          tags: [
            { phrase: 'lab fee was within our grant', type: 'trap', note: '排除费用过高' },
            { phrase: 'postgraduate geology students have booked every single weekday slot', type: 'answer', note: 'Q5 正解：预约排满' }
          ]
        },
        {
          id: 'ml2_6',
          speaker: 'Liam',
          voice: 'en-AU-WilliamNeural',
          text: 'Before we head to the coast, what worried me most about earlier student papers was that they skipped control blanks—leaving open dishes on the lab bench to catch floating dust—so their fibre counts looked artificially inflated.',
          zh: '出发去海边前，往届学生论文最让我担心的一点是他们省去了空白对照——也就是在实验台放敞口培养皿捕捉空气浮尘——结果他们的纤维计数被人为抬高了。',
          tags: [
            { phrase: 'skipped control blanks', type: 'answer', note: 'Q6 正解：缺少空白对照' },
            { phrase: 'fibre counts looked artificially inflated', type: 'anchor', note: '导致结果虚高' }
          ]
        },
        {
          id: 'ml2_7',
          speaker: 'Dr. Bennett',
          voice: 'en-GB-RyanNeural',
          text: 'Spot on, Liam. One more thing for your presentation next month: don\'t try to list chemical formulas for all twelve polymers. Focus instead on visualising how tides redistribute tyre rubber versus clothing fibres after storms.',
          zh: '说得太对了，Liam。下个月汇报还有一件事：别试图罗列全部十二种聚合物的化学式，把重点放在可视化呈现风暴后潮汐如何重新分布轮胎橡胶与衣物纤维上。',
          tags: [
            { phrase: 'list chemical formulas', type: 'trap', note: '导师明确否决' },
            { phrase: 'visualising how tides redistribute tyre rubber versus clothing fibres', type: 'answer', note: 'Q7 正解：可视化对比分布' }
          ]
        },
        {
          id: 'ml2_8',
          speaker: 'Maya',
          voice: 'en-GB-SoniaNeural',
          text: 'Got it. Now let\'s double-check the three remaining fieldwork sites. At Redcliff Cove, we thought erosion would block the footpath, yet the trail is clear—our actual headache there is restricted access during the two-hour low-tide window.',
          zh: '明白。现在核对剩下的三个采样点。在红崖湾，我们原以为滑坡会堵住小路，但步道畅通无阻——真正的麻烦是只能在两小时低潮窗口期进入。',
          tags: [
            { phrase: 'erosion would block the footpath', type: 'trap', note: '步道并未被堵' },
            { phrase: 'restricted access during the two-hour low-tide window', type: 'answer', note: 'Q8 正解：潮汐时段受限' }
          ]
        },
        {
          id: 'ml2_9',
          speaker: 'Liam',
          voice: 'en-AU-WilliamNeural',
          text: 'Next, at Harbour Pier, the concrete steps are safe enough, though nearby ferry washes stir up thick oily silt that clogs our metal sieves within minutes. And finally, Pelican Marsh requires written permission from the wildlife warden because rare shorebirds are currently nesting along the mudflats.',
          zh: '接着在海港码头，混凝土台阶够安全，但附近渡轮尾浪搅起厚重油腻淤泥，几分钟就能堵死我们的金属筛网。最后，鹈鹕沼泽需要野生动物管理员的书面许可，因为珍稀水鸟眼下正在滩涂筑巢。',
          tags: [
            { phrase: 'thick oily silt that clogs our metal sieves', type: 'answer', note: 'Q9 正解：淤泥堵塞设备' },
            { phrase: 'written permission from the wildlife warden', type: 'answer', note: 'Q10 正解：需申请环保准入许可' }
          ]
        }
      ],
      sections: [
        {
          title: 'Part A (Q1–Q4)：微塑料实验方案笔记填空',
          instruction: 'Write ONE WORD AND/OR A NUMBER for each answer.',
          questions: [
            {
              id: 'ml2_q1',
              num: 1,
              type: 'text',
              maxWords: 1,
              typeTag: 'L1',
              typeName: '填空题',
              prompt: 'Material to be collected along the tide line: wet __________ (top 5 cm)',
              answer: 'sediment',
              acceptedAnswers: ['sediment'],
              evidenceLineId: 'ml2_2',
              paraphrasePair: ['switched to collecting wet sediment', 'Material to be collected: wet ____'],
              trapType: '旧方案修正（seawater → sediment）',
              explanation: 'surface seawater 是被否决的旧计划，最终改采 wet sediment，空前已有 wet，只填 sediment！'
            },
            {
              id: 'ml2_q2',
              num: 2,
              type: 'text',
              maxWords: 1,
              typeTag: 'L1',
              typeName: '填空题',
              prompt: 'Revised total number of core samples: __________',
              answer: '36',
              acceptedAnswers: ['36', 'thirty-six'],
              evidenceLineId: 'ml2_2',
              paraphrasePair: ['gather 36 core samples in total—down from the 50', 'Revised total number'],
              trapType: '多数字修正（50 → 36）',
              explanation: '50 是上个月的旧草案数字，精简后的最终采样总数是 36。'
            },
            {
              id: 'ml2_q3',
              num: 3,
              type: 'text',
              maxWords: 1,
              typeTag: 'L1',
              typeName: '填空题',
              prompt: 'Fibres are separated from heavy sand using a dense __________ water solution.',
              answer: 'salt',
              acceptedAnswers: ['salt'],
              evidenceLineId: 'ml2_3',
              paraphrasePair: ['dense solution of salt water', 'dense ____ water solution'],
              trapType: '结构重组（solution of salt water → salt water solution）',
              explanation: '音频把修饰语放后面（solution of salt water），空后已有 water solution，精准填入 ONE WORD：salt。'
            },
            {
              id: 'ml2_q4',
              num: 4,
              type: 'text',
              maxWords: 1,
              typeTag: 'L1',
              typeName: '填空题',
              prompt: 'To avoid airborne clothing contamination, researchers will wear __________ coats.',
              answer: 'cotton',
              acceptedAnswers: ['cotton'],
              evidenceLineId: 'ml2_3',
              paraphrasePair: ['wear bright cotton coats so we don\'t shed stray polyester threads', 'avoid contamination ... wear ____ coats'],
              trapType: '材料干扰（polyester 是避免源，cotton 是正解）',
              explanation: 'polyester 是要防止脱落的污染源，真正要穿的实验服材质是 cotton（1 词）。'
            }
          ]
        },
        {
          title: 'Part B (Q5–Q7)：项目方法与汇报决策单选',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              id: 'ml2_q5',
              num: 5,
              type: 'radio',
              typeTag: 'L2',
              typeName: '单选题',
              prompt: 'Why did Maya and Liam decide NOT to use the automated laser scanner?',
              options: [
                'A. The equipment is currently out of order.',
                'B. Its hourly rental fee exceeds their project budget.',
                'C. Other university researchers have fully reserved it.'
              ],
              answer: 'C',
              evidenceLineId: 'ml2_5',
              paraphrasePair: ['postgraduate geology students have booked every single weekday slot', 'Other university researchers have fully reserved it'],
              trapType: '逐一排除导师猜测与预算干扰',
              explanation: 'Maya 明确澄清机器没坏（排 A）、经费也够（排 B），真正原因是地质研究生把未来六周约满了（C）！'
            },
            {
              id: 'ml2_q6',
              num: 6,
              type: 'radio',
              typeTag: 'L2',
              typeName: '单选题',
              prompt: 'What flaw did Liam identify in previous student microplastics studies?',
              options: [
                'A. They failed to monitor airborne dust contamination in the lab.',
                'B. They sampled too few beaches along the coast.',
                'C. They damaged the laboratory microscopes during analysis.'
              ],
              answer: 'A',
              evidenceLineId: 'ml2_6',
              paraphrasePair: ['skipped control blanks—leaving open dishes ... to catch floating dust', 'failed to monitor airborne dust contamination'],
              trapType: '实验术语同义解释（control blanks = monitor airborne dust）',
              explanation: 'Liam 批评往届论文省去了捕捉空气浮尘的空白对照皿，导致计数虚高，精准对应 A！'
            },
            {
              id: 'ml2_q7',
              num: 7,
              type: 'radio',
              typeTag: 'L2',
              typeName: '单选题',
              prompt: 'What does Dr. Bennett recommend highlighting in next month\'s presentation?',
              options: [
                'A. the complete chemical formulas of twelve plastic polymers',
                'B. visual comparisons of how storms redistribute different plastic sources',
                'C. the historical timeline of local ferry construction'
              ],
              answer: 'B',
              evidenceLineId: 'ml2_7',
              paraphrasePair: ['visualising how tides redistribute tyre rubber versus clothing fibres after storms', 'visual comparisons of how storms redistribute different plastic sources'],
              trapType: '否定排除（don\'t try to list chemical formulas）',
              explanation: '导师先否决 A，随后用 Focus instead on 锁定用图表对比风暴后不同来源微塑料的分布（B）！'
            }
          ]
        },
        {
          title: 'Part C (Q8–Q10)：三个海岸采样点核心挑战配对',
          instruction: 'Choose the main practical challenge (A–E) associated with each sampling site.',
          optionsBankTitle: '采样挑战选项池 (A–E)',
          optionsBank: [
            { key: 'A', text: 'footpath blocked by cliff landslides' },
            { key: 'B', text: 'very brief safe working window due to tides' },
            { key: 'C', text: 'official clearance needed to protect nesting wildlife' },
            { key: 'D', text: 'heavy mud clogging sampling equipment' },
            { key: 'E', text: 'complete ban on student vehicles' }
          ],
          questions: [
            {
              id: 'ml2_q8',
              num: 8,
              type: 'select',
              typeTag: 'L5',
              typeName: '配对题',
              prompt: 'Redcliff Cove',
              options: ['A', 'B', 'C', 'D', 'E'],
              answer: 'B',
              evidenceLineId: 'ml2_8',
              paraphrasePair: ['restricted access during the two-hour low-tide window', 'very brief safe working window due to tides'],
              trapType: '先否滑坡堵路（A）再给真难点（B）',
              explanation: '步道通畅排除 A，真正限制是仅两小时低潮窗口期，选 B！'
            },
            {
              id: 'ml2_q9',
              num: 9,
              type: 'select',
              typeTag: 'L5',
              typeName: '配对题',
              prompt: 'Harbour Pier',
              options: ['A', 'B', 'C', 'D', 'E'],
              answer: 'D',
              evidenceLineId: 'ml2_9',
              paraphrasePair: ['thick oily silt that clogs our metal sieves', 'heavy mud clogging sampling equipment'],
              trapType: '具象器材同替（metal sieves → sampling equipment）',
              explanation: '油腻淤泥（silt）迅速堵死金属筛网（metal sieves），精准对应 D！'
            },
            {
              id: 'ml2_q10',
              num: 10,
              type: 'select',
              typeTag: 'L5',
              typeName: '配对题',
              prompt: 'Pelican Marsh',
              options: ['A', 'B', 'C', 'D', 'E'],
              answer: 'C',
              evidenceLineId: 'ml2_9',
              paraphrasePair: ['written permission from the wildlife warden ... rare shorebirds are currently nesting', 'official clearance needed to protect nesting wildlife'],
              trapType: '同义转换（written permission = official clearance）',
              explanation: '珍稀水鸟筑巢需管理员书面许可，无缝对应 C！'
            }
          ]
        }
      ]
    },
    {
      id: 'mock_l3',
      title: '听力混合模考 Set 3 · Part 4 古丝绸之路沙漠地下水渠 Qanat 工程讲座',
      subtitle: '仿真 Part 4 学术独白混合题组：Q1–4 工程笔记填空 + Q5–7 机制与历史单选 + Q8–10 句子补全（共 10 题，建议 8 分钟）',
      durationMin: 8,
      audioId: 'mock_listening_3',
      accentLabel: '澳音学术独白 · AU Lecturer',
      scenario: '场景：环境工程学者（澳音）主讲古代波斯与丝绸之路坎儿井（Qanat）地下输水系统的地质选址、零能耗重力输水构造、日常维护及现代气候启示。',
      lines: [
        {
          id: 'ml3_1',
          speaker: 'Lecturer',
          voice: 'en-AU-NatashaNeural',
          text: 'Today we\'re examining one of antiquity\'s most resilient civil engineering achievements: the qanat—a sloping underground tunnel system invented in ancient Persia nearly three thousand years ago to carry mountain water across scorching deserts.',
          zh: '今天我们要探讨古代最具韧性的土木工程奇迹之一：坎儿井（qanat）——一种近三千年前在古波斯发明的倾斜地下暗渠系统，用于在酷热沙漠中输送高山融水。',
          tags: [
            { phrase: 'sloping underground tunnel system', type: 'anchor', note: '讲座主题定义' },
            { phrase: 'nearly three thousand years ago', type: 'anchor', note: '历史年代锚点' }
          ]
        },
        {
          id: 'ml3_2',
          speaker: 'Lecturer',
          voice: 'en-AU-NatashaNeural',
          text: 'Unlike surface canals, which lose up to half their volume to dry desert winds, a qanat stays completely buried so water moves smoothly without suffering rapid evaporation. Even more impressively, it relies solely on gentle gravity rather than mechanical pumps or animal power.',
          zh: '与因干燥沙漠风损失高达一半水量的地表明渠不同，坎儿井完全埋藏于地下，使水流平稳输送而不受剧烈蒸发损耗。更令人惊叹的是，它完全依靠微缓重力自流，而非机械水泵或畜力。',
          tags: [
            { phrase: 'surface canals', type: 'trap', note: '明渠对比干扰' },
            { phrase: 'rapid evaporation', type: 'answer', note: 'Q1 正解：evaporation' },
            { phrase: 'gentle gravity', type: 'answer', note: 'Q2 正解：gravity' }
          ]
        },
        {
          id: 'ml3_3',
          speaker: 'Lecturer',
          voice: 'en-AU-NatashaNeural',
          text: 'Construction always began at the foothills of a mountain range, where specialist surveyors known as muqannis dug a deep vertical mother well until they struck a reliable water table. To prevent the sandy tunnel walls from collapsing later, builders lined unstable stretches with oval rings made of baked clay.',
          zh: '施工总是从山麓起步，被称为 muqanni 的专业勘测工匠会挖一口深邃的竖直母井，直至触及稳定的地下水位。为防止沙质隧道壁日后坍塌，工匠会用烧制陶土制成的椭圆形衬圈加固松软区段。',
          tags: [
            { phrase: 'mother well', type: 'anchor', note: '母井定位锚点' },
            { phrase: 'baked clay', type: 'answer', note: 'Q3 正解：clay' }
          ]
        },
        {
          id: 'ml3_4',
          speaker: 'Lecturer',
          voice: 'en-AU-NatashaNeural',
          text: 'Along the subterranean channel—which sometimes stretched over forty kilometres—workers sank vertical ventilation shafts every thirty metres or so. These shafts served two vital functions: supplying fresh oxygen to diggers below and allowing buckets of excavated soil to be hoisted up to the surface.',
          zh: '沿着有时绵延逾四十公里的地下暗渠，工人们每隔约三十米就开凿一口垂直竖井。这些竖井肩负两大关键作用：向井下掘进工人输送新鲜氧气，并将挖出的泥土用吊桶提升至地面。',
          tags: [
            { phrase: 'forty kilometres', type: 'trap', note: '全长干扰数字' },
            { phrase: 'every thirty metres', type: 'answer', note: 'Q4 正解：30' },
            { phrase: 'supplying fresh oxygen', type: 'anchor', note: '通风功能锚点' }
          ]
        },
        {
          id: 'ml3_5',
          speaker: 'Lecturer',
          voice: 'en-AU-NatashaNeural',
          text: 'Now, students frequently guess that the steepest tunnel slope is best so water reaches desert farms faster. In fact, engineers deliberately kept the gradient extraordinarily shallow: if water rushes too quickly, it scours away the soft earthen floor and triggers sudden tunnel collapse.',
          zh: '同学们常猜隧道坡度越陡越好，水就能更快流到沙漠农田。事实上，工程师特意把坡度维持得极其平缓：如果水流过急，它会冲刷掉松软土质渠底并引发突发坍塌。',
          tags: [
            { phrase: 'steepest tunnel slope is best', type: 'trap', note: '学生常见误解' },
            { phrase: 'scours away the soft earthen floor and triggers sudden tunnel collapse', type: 'answer', note: 'Q5 正解：防冲刷坍塌' }
          ]
        },
        {
          id: 'ml3_6',
          speaker: 'Lecturer',
          voice: 'en-AU-NatashaNeural',
          text: 'How did the qanat spread eastward along the Silk Road to oasis towns like Turpan in western China? Earlier historians attributed it solely to conquering armies, whereas archaeological records show travelling merchants and skilled Persian artisans carried the technique gradually along trade caravans.',
          zh: '坎儿井是如何沿着丝绸之路向东传播至中国西部吐鲁番等绿洲城镇的呢？早期历史学家完全归因于征战军队，而考古记录表明，是往来商人与熟练的波斯工匠随着商队逐步传播了这项技术。',
          tags: [
            { phrase: 'conquering armies', type: 'trap', note: '早期史学家旧观点' },
            { phrase: 'travelling merchants and skilled Persian artisans', type: 'answer', note: 'Q6 正解：商旅与工匠传播' }
          ]
        },
        {
          id: 'ml3_7',
          speaker: 'Lecturer',
          voice: 'en-AU-NatashaNeural',
          text: 'Throughout the late twentieth century, thousands of traditional qanats fell into disuse—not because their masonry wore out, but because cheap diesel-powered tube wells pumped aquifers dry far faster than winter snowmelt could replenish them.',
          zh: '二十世纪后期，数千条传统坎儿井逐渐荒废——并非因为砖石结构老化损毁，而是因为廉价柴油机井抽干地下含水层的速度远远超过了冬季融雪的补给速度。',
          tags: [
            { phrase: 'not because their masonry wore out', type: 'trap', note: '否定结构老化' },
            { phrase: 'cheap diesel-powered tube wells pumped aquifers dry', type: 'answer', note: 'Q7 正解：机井过度抽水' }
          ]
        },
        {
          id: 'ml3_8',
          speaker: 'Lecturer',
          voice: 'en-AU-NatashaNeural',
          text: 'Interestingly, where qanats emerge into oasis villages, the chilled water was never reserved solely for fields; before reaching orchards, it first flowed through covered public chambers to provide clean drinking supplies and cool underground food cellars during summer.',
          zh: '有趣的是，当坎儿井水流涌出至绿洲村落时，清凉渠水绝非只用来浇地；在流入果园之前，它先穿过带顶棚的公共水室，为居民提供清洁饮用水，并在夏日为地下储藏室降温。',
          tags: [
            { phrase: 'before reaching orchards', type: 'anchor', note: '顺序路标' },
            { phrase: 'cool underground food cellars', type: 'answer', note: 'Q8 正解：cellars' }
          ]
        },
        {
          id: 'ml3_9',
          speaker: 'Lecturer',
          voice: 'en-AU-NatashaNeural',
          text: 'Today, hydrologists across Iran, Oman, and north-west China are restoring dormant qanats because the gravity flow automatically caps extraction at a sustainable rate. Equally important, rural communities are reviving ancient water-sharing schedules managed by elected local officials to prevent bitter disputes among farmers.',
          zh: '如今，伊朗、阿曼和中国西北的水文学家正在修复沉睡的坎儿井，因为重力自流天然将取水量限制在可持续水平。同样重要的是，乡村社区正重启由民选地方水官管理的古老配水排期表，以防止农户之间爆发激烈纠纷。',
          tags: [
            { phrase: 'automatically caps extraction at a sustainable rate', type: 'answer', note: 'Q9 正解：extraction' },
            { phrase: 'prevent bitter disputes among farmers', type: 'answer', note: 'Q10 正解：disputes' }
          ]
        }
      ],
      sections: [
        {
          title: 'Part A (Q1–Q4)：坎儿井工程结构笔记填空',
          instruction: 'Write ONE WORD AND/OR A NUMBER for each answer.',
          questions: [
            {
              id: 'ml3_q1',
              num: 1,
              type: 'text',
              maxWords: 1,
              typeTag: 'L1',
              typeName: '填空题',
              prompt: 'Burying the channel underground prevents rapid water loss through __________.',
              answer: 'evaporation',
              acceptedAnswers: ['evaporation'],
              evidenceLineId: 'ml3_2',
              paraphrasePair: ['without suffering rapid evaporation', 'prevents rapid water loss through ____'],
              trapType: '空前已有 rapid 勿重复抄',
              explanation: 'without suffering = prevents，直接填入单数不可数名词 evaporation。'
            },
            {
              id: 'ml3_q2',
              num: 2,
              type: 'text',
              maxWords: 1,
              typeTag: 'L1',
              typeName: '填空题',
              prompt: 'Water travels from foothills to desert farms using natural __________ alone.',
              answer: 'gravity',
              acceptedAnswers: ['gravity'],
              evidenceLineId: 'ml3_2',
              paraphrasePair: ['relies solely on gentle gravity', 'using natural ____ alone'],
              trapType: 'solely ⇄ alone 同替定位',
              explanation: '排除 mechanical pumps 和 animal power，唯一驱动力是 gravity！'
            },
            {
              id: 'ml3_q3',
              num: 3,
              type: 'text',
              maxWords: 1,
              typeTag: 'L1',
              typeName: '填空题',
              prompt: 'Fragile sandy sections are reinforced with oval rings of baked __________.',
              answer: 'clay',
              acceptedAnswers: ['clay'],
              evidenceLineId: 'ml3_3',
              paraphrasePair: ['lined unstable stretches with oval rings made of baked clay', 'reinforced with oval rings of baked ____'],
              trapType: '同义定位（unstable stretches = fragile sections）',
              explanation: '空前已有 baked，填入材质名词 clay 即可！'
            },
            {
              id: 'ml3_q4',
              num: 4,
              type: 'text',
              maxWords: 1,
              typeTag: 'L1',
              typeName: '填空题',
              prompt: 'Vertical ventilation shafts are spaced roughly every __________ metres along the route.',
              answer: '30',
              acceptedAnswers: ['30', 'thirty'],
              evidenceLineId: 'ml3_4',
              paraphrasePair: ['sank vertical ventilation shafts every thirty metres or so', 'spaced roughly every ____ metres'],
              trapType: '多距离干扰（40 km 全长 vs 30 m 间距）',
              explanation: 'forty kilometres 是暗渠总长，竖井间隔距离是 30 metres，填 30！'
            }
          ]
        },
        {
          title: 'Part B (Q5–Q7)：学术机制与历史演变单选',
          instruction: 'Choose the correct letter, A, B or C.',
          questions: [
            {
              id: 'ml3_q5',
              num: 5,
              type: 'radio',
              typeTag: 'L2',
              typeName: '单选题',
              prompt: 'Why did ancient engineers keep the tunnel slope remarkably shallow?',
              options: [
                'A. to reduce the number of ventilation shafts required',
                'B. to stop fast-flowing water from eroding the tunnel floor',
                'C. to keep water temperatures warm during desert winters'
              ],
              answer: 'B',
              evidenceLineId: 'ml3_5',
              paraphrasePair: ['scours away the soft earthen floor and triggers sudden tunnel collapse', 'eroding the tunnel floor'],
              trapType: '排除学生误解（steepest is best）',
              explanation: '流速过快会冲刷土质渠底（scour = erode）引发坍塌，因此坡度必须平缓（B）！'
            },
            {
              id: 'ml3_q6',
              num: 6,
              type: 'radio',
              typeTag: 'L2',
              typeName: '单选题',
              prompt: 'According to archaeological evidence, how did qanat technology reach oasis cities along the Silk Road?',
              options: [
                'A. through military expansion by Persian armies',
                'B. through trade caravans carrying merchants and craftspeople',
                'C. through printed engineering manuals sold in China'
              ],
              answer: 'B',
              evidenceLineId: 'ml3_6',
              paraphrasePair: ['travelling merchants and skilled Persian artisans carried the technique along trade caravans', 'trade caravans carrying merchants and craftspeople'],
              trapType: '旧说反驳（Earlier historians vs archaeological records）',
              explanation: '军队传播是早期史学家旧观点（排除 A），考古证据指向商队里的商人与工匠（artisans = craftspeople，选 B）！'
            },
            {
              id: 'ml3_q7',
              num: 7,
              type: 'radio',
              typeTag: 'L2',
              typeName: '单选题',
              prompt: 'What was the main cause of widespread qanat abandonment in the late twentieth century?',
              options: [
                'A. gradual decay of ancient clay tunnel linings',
                'B. severe earthquakes across mountain foothills',
                'C. over-pumping of groundwater by motorised wells'
              ],
              answer: 'C',
              evidenceLineId: 'ml3_7',
              paraphrasePair: ['cheap diesel-powered tube wells pumped aquifers dry', 'over-pumping of groundwater by motorised wells'],
              trapType: '否定排除（not because masonry wore out）',
              explanation: '明确排除了砖石老化（A），主因是柴油机井过度抽干地下水层（C）！'
            }
          ]
        },
        {
          title: 'Part C (Q8–Q10)：村落应用与当代修复句填',
          instruction: 'Complete the sentences below. Write ONE WORD ONLY for each answer.',
          questions: [
            {
              id: 'ml3_q8',
              num: 8,
              type: 'text',
              maxWords: 1,
              typeTag: 'L6',
              typeName: '句填题',
              prompt: 'Before irrigating village orchards, chilled qanat water helped keep underground food __________ cool in summer.',
              answer: 'cellars',
              acceptedAnswers: ['cellars'],
              evidenceLineId: 'ml3_8',
              paraphrasePair: ['cool underground food cellars during summer', 'keep underground food ____ cool'],
              trapType: '动词转形容词（cool [v.] → keep ... cool [adj.]）+ 复数',
              explanation: '音频里 cool 作动词“为地下储藏室降温”，题干改写为 keep ... cool，精准填复数 cellars！'
            },
            {
              id: 'ml3_q9',
              num: 9,
              type: 'text',
              maxWords: 1,
              typeTag: 'L6',
              typeName: '句填题',
              prompt: 'Modern hydrologists value gravity-fed qanats because they naturally limit water __________ to sustainable levels.',
              answer: 'extraction',
              acceptedAnswers: ['extraction'],
              evidenceLineId: 'ml3_9',
              paraphrasePair: ['automatically caps extraction at a sustainable rate', 'naturally limit water ____ to sustainable levels'],
              trapType: '同义动词定位（caps = limit）',
              explanation: 'caps（封顶限制）精准同替 limit，填入抽象名词 extraction！'
            },
            {
              id: 'ml3_q10',
              num: 10,
              type: 'text',
              maxWords: 1,
              typeTag: 'L6',
              typeName: '句填题',
              prompt: 'Reviving traditional water-sharing schedules overseen by local officials helps prevent __________ between farmers.',
              answer: 'disputes',
              acceptedAnswers: ['disputes'],
              evidenceLineId: 'ml3_9',
              paraphrasePair: ['prevent bitter disputes among farmers', 'prevent ____ between farmers'],
              trapType: '去掉修饰形容词 bitter（限 ONE WORD）+ 复数',
              explanation: '限 ONE WORD ONLY，省去形容词 bitter，填核心复数名词 disputes！'
            }
          ]
        }
      ]
    }
  ],

  /* ==================== 7. 新增 2 套学术阅读混合模考（mock_r2 + mock_r3，各 10 题） ==================== */
  extraReadingMocks: [
    {
      id: 'mock_r2',
      title: 'The Forgotten Acoustic Science of Ancient Amphitheatres',
      subtitle: '仿真学术篇 Set 2：Q1–4 观点判断（Y/N/NG）+ Q5–7 摘要填空 + Q8–9 段落标题配对 + Q10 单选（共 10 题，建议 15 分钟）',
      topic: '古代建筑声学 · Ancient Architecture & Acoustics',
      durationMin: 15,
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'mr2_s1', text: 'Standing in the topmost row of the fourth-century BC theatre at Epidaurus in Greece, a visitor can clearly hear a coin drop or a match strike on the circular stage nearly sixty metres below—even without a microphone.' },
            { id: 'mr2_s2', text: 'For generations, travel guides credited this acoustic marvel to mystical folklore, prevailing Mediterranean breezes, or hidden bronze resonance jars supposedly buried beneath the stone tiers.' },
            { id: 'mr2_s3', text: 'Yet such romantic explanations collapse under closer inspection: the theatre remains remarkably audible even on windless afternoons, and archaeological digs at Epidaurus have never unearthed a single bronze sound vessel.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'mr2_s4', text: 'The genuine physical secret was uncovered in 2007 when acoustic physicists Nico Declercq and Cindy Dekeyser modelled the stepped limestone rows using ultrasonic wave analysis.' },
            { id: 'mr2_s5', text: 'They demonstrated that the corrugated geometry of the stone benches acts like an acoustic trap—specifically filtering out low-frequency background sounds below 500 hertz, such as wind rustle and audience murmurs.' },
            { id: 'mr2_s6', text: 'Meanwhile, higher-frequency vocal tones bounce cleanly off the hard limestone steps toward the upper tiers, allowing the human brain to reconstruct missing low speech harmonics automatically through a phenomenon called virtual pitch.' }
          ]
        },
        {
          label: 'C',
          sentences: [
            { id: 'mr2_s7', text: 'Not all acoustic researchers, however, accept that Epidaurus works identically under real performance conditions. In 2017, a Dutch team led by Constant Hak conducted over ten thousand outdoor sound measurements across Epidaurus and two other classical theatres.' },
            { id: 'mr2_s8', text: 'Hak\'s team discovered that soft whispers and rustling paper were indeed audible in the front rows, yet at the back of the amphitheatre an actor still had to project a trained, resonant voice to be understood reliably.' },
            { id: 'mr2_s9', text: 'Crucially, adding a full crowd of fourteen thousand spectators alters the acoustic profile further, because human bodies and padded seat cushions absorb high-frequency reflections that bare limestone preserves.' }
          ]
        },
        {
          label: 'D',
          sentences: [
            { id: 'mr2_s10', text: 'Despite these caveats, ancient Greek amphitheatre geometry is inspiring a wave of low-energy architectural design in modern public venues.' },
            { id: 'mr2_s11', text: 'Instead of pouring electricity into massive loudspeaker arrays that often create muddy echoes in outdoor plazas, contemporary architects are sculpting stepped timber and stone seating ribs to dampen street rumble naturally.' },
            { id: 'mr2_s12', text: 'Whether Polyclitus the Younger deliberately engineered Epidaurus as a frequency filter or stumbled upon the ideal step spacing by empirical trial and error remains unknown, yet his stone bowl continues to school twenty-first-century engineers in passive acoustic mastery.' }
          ]
        }
      ],
      sections: [
        {
          title: 'Questions 1–4 · 观点判断题（YES / NO / NOT GIVEN）',
          instruction: 'Do the following statements agree with the claims of the writer? Choose YES, NO, or NOT GIVEN.',
          questions: [
            {
              id: 'mr2_q1',
              num: 1,
              type: 'ynng',
              typeTag: 'R1',
              typeName: '观点判断题',
              prompt: 'Popular tourist explanations attributing Epidaurus\'s clarity to Mediterranean breezes or bronze jars lack credible evidence.',
              answer: 'YES',
              evidenceSentenceIds: ['mr2_s2', 'mr2_s3'],
              paraphrasePair: ['such romantic explanations collapse under closer inspection', 'lack credible evidence'],
              trapType: '作者立场识别（collapse under closer inspection）',
              explanation: 'A 段末句作者直指这些浪漫说法经不起检验（无风也清晰，且从未挖出青铜共振罐），与题干完全吻合，选 YES！'
            },
            {
              id: 'mr2_q2',
              num: 2,
              type: 'ynng',
              typeTag: 'R1',
              typeName: '观点判断题',
              prompt: 'Declercq and Dekeyser showed that the limestone rows block high-frequency speech sounds while amplifying low-frequency wind noise.',
              answer: 'NO',
              evidenceSentenceIds: ['mr2_s5', 'mr2_s6'],
              paraphrasePair: ['filtering out low-frequency background sounds ... higher-frequency vocal tones bounce cleanly', 'block high-frequency ... amplifying low-frequency（完全颠倒！）'],
              trapType: '高频与低频机制正反颠倒',
              explanation: 'B 段明确写石阶过滤掉低频噪音、清晰反射高频人声，题干把高低频功能完全写反了，直接打脸选 NO！'
            },
            {
              id: 'mr2_q3',
              num: 3,
              type: 'ynng',
              typeTag: 'R1',
              typeName: '观点判断题',
              prompt: 'Constant Hak\'s 2017 study proved that ancient Greek actors wore specially shaped bronze masks to project their voices.',
              answer: 'NOT GIVEN',
              evidenceSentenceIds: ['mr2_s7', 'mr2_s8'],
              paraphrasePair: ['actor still had to project a trained, resonant voice', 'bronze masks（全文压根未提面具！）'],
              trapType: '课外历史常识脑补陷阱（NG）',
              explanation: 'C 段只说后排听清需要演员受过训练的洪亮发声，全文压根没提古希腊面具，典型 NOT GIVEN！'
            },
            {
              id: 'mr2_q4',
              num: 4,
              type: 'ynng',
              typeTag: 'R1',
              typeName: '观点判断题',
              prompt: 'We can be certain that Polyclitus the Younger intentionally calculated the exact acoustic filtering effect of the seating steps.',
              answer: 'NO',
              evidenceSentenceIds: ['mr2_s12'],
              paraphrasePair: ['Whether Polyclitus ... deliberately engineered ... or stumbled upon ... remains unknown', 'We can be certain ... intentionally calculated（直接矛盾！）'],
              trapType: '确定性打脸（remains unknown ≠ can be certain）',
              explanation: 'D 段末句白纸黑字写“是有意设计还是反复试错偶得仍属未知（remains unknown）”，直接反驳 can be certain，选 NO！'
            }
          ]
        },
        {
          title: 'Questions 5–7 · 声学机制摘要填空（ONE WORD ONLY）',
          instruction: 'Complete the summary below. Choose ONE WORD ONLY from Paragraphs B & C.',
          questions: [
            {
              id: 'mr2_q5',
              num: 5,
              type: 'text',
              maxWords: 1,
              typeTag: 'R4',
              typeName: '摘要填空',
              prompt: 'The ridged limestone benches suppress low-frequency background noise such as wind and audience __________.',
              answer: 'murmurs',
              acceptedAnswers: ['murmurs'],
              evidenceSentenceIds: ['mr2_s5'],
              paraphrasePair: ['filtering out low-frequency background sounds ... wind rustle and audience murmurs', 'suppress ... wind and audience ____'],
              trapType: '并列结构直接定位 + 保留复数',
              explanation: 'filtering out = suppress，紧跟 wind 和 audience 之后直接填入复数 murmurs！'
            },
            {
              id: 'mr2_q6',
              num: 6,
              type: 'text',
              maxWords: 1,
              typeTag: 'R4',
              typeName: '摘要填空',
              prompt: 'Listeners automatically fill in missing low speech frequencies via a mental effect termed virtual __________.',
              answer: 'pitch',
              acceptedAnswers: ['pitch'],
              evidenceSentenceIds: ['mr2_s6'],
              paraphrasePair: ['reconstruct missing low speech harmonics ... a phenomenon called virtual pitch', 'fill in missing ... termed virtual ____'],
              trapType: '术语定义定位（called = termed）',
              explanation: '空前已有 virtual，直接精准搬运原词 pitch！'
            },
            {
              id: 'mr2_q7',
              num: 7,
              type: 'text',
              maxWords: 1,
              typeTag: 'R4',
              typeName: '摘要填空',
              prompt: 'During packed performances, both spectators\' bodies and padded seat __________ soak up high-frequency sound waves.',
              answer: 'cushions',
              acceptedAnswers: ['cushions'],
              evidenceSentenceIds: ['mr2_s9'],
              paraphrasePair: ['human bodies and padded seat cushions absorb high-frequency reflections', 'bodies and padded seat ____ soak up'],
              trapType: '动词同替（absorb = soak up）+ 复数',
              explanation: 'absorb 同替 soak up，空前已有 padded seat，精准填入复数 cushions！'
            }
          ]
        },
        {
          title: 'Questions 8–9 · 段落标题配对（Matching Headings）',
          instruction: 'Choose the most suitable heading (i–v) for Paragraph C and Paragraph D.',
          wordBankTitle: '备选段落标题池 (i–v)',
          wordBank: [
            { key: 'i', text: 'Why modern outdoor loudspeakers fail completely in rainy weather' },
            { key: 'ii', text: 'Field testing that qualifies exaggerated claims about performance acoustics' },
            { key: 'iii', text: 'Ancient Roman funding models for theatre construction' },
            { key: 'iv', text: 'How classical stepped acoustics shape sustainable contemporary venues' },
            { key: 'v', text: 'Archaeological proof of buried bronze jars beneath Greek stages' }
          ],
          questions: [
            {
              id: 'mr2_q8',
              num: 8,
              type: 'select',
              typeTag: 'R2',
              typeName: '段落标题配对',
              prompt: 'Paragraph C',
              options: ['i', 'ii', 'iii', 'iv', 'v'],
              answer: 'ii',
              evidenceSentenceIds: ['mr2_s7', 'mr2_s8', 'mr2_s9'],
              paraphrasePair: ['conducted over ten thousand outdoor sound measurements ... alters the acoustic profile further', 'Field testing that qualifies exaggerated claims'],
              trapType: '主旨概括（qualify = 限定/修正）',
              explanation: 'C 段先质疑纯理论演示，再用 Hak 团队万次实测和满座吸音效应给“微弱耳语也能听清”的说法加上现实限定条件，完美对应 ii！'
            },
            {
              id: 'mr2_q9',
              num: 9,
              type: 'select',
              typeTag: 'R2',
              typeName: '段落标题配对',
              prompt: 'Paragraph D',
              options: ['i', 'ii', 'iii', 'iv', 'v'],
              answer: 'iv',
              evidenceSentenceIds: ['mr2_s10', 'mr2_s11', 'mr2_s12'],
              paraphrasePair: ['inspiring a wave of low-energy architectural design in modern public venues', 'shape sustainable contemporary venues'],
              trapType: '排除无中生有细节干扰 i（未提 rainy weather）',
              explanation: 'D 段核心是古希腊阶梯声学启发当代低能耗公共建筑设计，low-energy = sustainable，modern = contemporary，锁定 iv！'
            }
          ]
        },
        {
          title: 'Question 10 · 段落目的单选题（MCQ）',
          instruction: 'Choose the correct letter, A, B, C or D.',
          questions: [
            {
              id: 'mr2_q10',
              num: 10,
              type: 'radio',
              typeTag: 'R5',
              typeName: '单选题',
              prompt: 'Why do contemporary architects use stepped timber and stone seating ribs in outdoor plazas, according to Paragraph D?',
              options: [
                'A. Because timber reflects human speech louder than marble does',
                'B. To cut down urban background noise naturally without heavy electrical amplification',
                'C. To replicate the exact fourteen-thousand-seat capacity of Epidaurus',
                'D. Because municipal regulations have banned all outdoor loudspeaker arrays'
              ],
              answer: 'B',
              evidenceSentenceIds: ['mr2_s10', 'mr2_s11'],
              paraphrasePair: ['Instead of pouring electricity into massive loudspeaker arrays ... dampen street rumble naturally', 'cut down urban background noise naturally without heavy electrical amplification'],
              trapType: '排除无中生有与绝对化干扰（banned all）',
              explanation: 'D 段第 2 句明确对照高耗电大音箱，强调利用阶梯木石肋条自然削减街道低频轰鸣（dampen street rumble = cut down urban background noise），锁死 B！'
            }
          ]
        }
      ]
    },
    {
      id: 'mock_r3',
      title: 'Why Dynamic Pricing Is Reshaping Everyday Commerce',
      subtitle: '仿真学术篇 Set 3：Q1–3 判断题 + Q4–6 词库摘要填空 + Q7–8 学者配对 + Q9–10 句尾配对（共 10 题，建议 15 分钟）',
      topic: '行为经济学与商业定价 · Behavioural Economics & Commerce',
      durationMin: 15,
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'mr3_s1', text: 'Fixed price tags feel like an eternal law of shopping, yet they are actually a relatively modern invention introduced by nineteenth-century department stores to eliminate slow haggling at the counter.' },
            { id: 'mr3_s2', text: 'Today, algorithmic software is reversing that century-old norm: prices that once remained printed on cardboard for months can now shift every few minutes based on live demand, local weather, and remaining inventory.' },
            { id: 'mr3_s3', text: 'Although travellers grew accustomed to fluctuating airfares and hotel rooms decades ago, dynamic pricing has recently expanded into grocery aisles, concert ticketing, and household electricity bills.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'mr3_s4', text: 'Supporters point to measurable environmental gains when dynamic pricing operates in the downward direction. Operations researcher Professor Kenji Takahashi tracked 180 Japanese supermarkets that installed wireless electronic shelf labels capable of trimming prices automatically as fresh fish and salads neared their expiry date.' },
            { id: 'mr3_s5', text: 'Within eighteen months, participating stores cut unsold perishable food waste by nearly a third while attracting budget-conscious evening shoppers who appreciated transparent markdowns.' }
          ]
        },
        {
          label: 'C',
          sentences: [
            { id: 'mr3_s6', text: 'Upward surges, however, provoke fierce psychological resistance. Behavioural economist Dr. Hannah Lindholm found in controlled purchasing experiments that shoppers rarely object to an off-peak discount, yet perceive an identical price gap framed as a peak-hour surcharge as exploitative.' },
            { id: 'mr3_s7', text: 'When concert promoters raise ticket prices threefold during a frantic five-minute online queue, fans feel punished for their enthusiasm—often inflicting lasting reputational damage on the artist and platform alike.' }
          ]
        },
        {
          label: 'D',
          sentences: [
            { id: 'mr3_s8', text: 'Energy markets illustrate both the promise and the social dilemma of real-time tariffs. Economist Dr. Nadia Okafor notes that charging higher electricity rates during early-evening spikes encourages households with smart appliances to run dishwashers and charge electric vehicles overnight when wind power is abundant.' },
            { id: 'mr3_s9', text: 'Yet Dr. Okafor cautions that lower-income families living in poorly insulated flats—without automated timers or battery storage—often cannot shift when they cook or heat their homes, leaving them disproportionately exposed to sudden price spikes.' },
            { id: 'mr3_s10', text: 'Consequently, consumer advocates across Europe are pressing lawmakers not to outlaw dynamic pricing altogether, but to mandate clear ceiling caps and plain-language warnings whenever an algorithm alters a price.' }
          ]
        }
      ],
      sections: [
        {
          title: 'Questions 1–3 · 判断题（TRUE / FALSE / NOT GIVEN）',
          instruction: 'Choose TRUE, FALSE, or NOT GIVEN based strictly on the passage.',
          questions: [
            {
              id: 'mr3_q1',
              num: 1,
              type: 'tfng',
              typeTag: 'R1',
              typeName: '判断题',
              prompt: 'Fixed price tags were originally adopted by nineteenth-century department stores to save time spent bargaining with customers.',
              answer: 'TRUE',
              evidenceSentenceIds: ['mr3_s1'],
              paraphrasePair: ['eliminate slow haggling at the counter', 'save time spent bargaining'],
              trapType: '核心动词同替（haggling = bargaining）',
              explanation: 'A 段首句明确指出 19 世纪百货公司推行明码标价正是为了省去柜台缓慢讨价还价（haggling = bargaining），选 TRUE！'
            },
            {
              id: 'mr3_q2',
              num: 2,
              type: 'tfng',
              typeTag: 'R1',
              typeName: '判断题',
              prompt: 'Japanese supermarkets in Professor Takahashi\'s study saw a steep drop in overall profits after introducing automated evening markdowns.',
              answer: 'NOT GIVEN',
              evidenceSentenceIds: ['mr3_s4', 'mr3_s5'],
              paraphrasePair: ['cut unsold perishable food waste by nearly a third', 'steep drop in overall profits（原文未提总利润变化！）'],
              trapType: '指标偷换（食物浪费降 1/3 ≠ 提了整体利润升降）',
              explanation: 'B 段只说减少了近三分之一生鲜浪费并吸引晚间节俭顾客，全文压根没提超市整体利润是涨是跌，标准 NOT GIVEN！'
            },
            {
              id: 'mr3_q3',
              num: 3,
              type: 'tfng',
              typeTag: 'R1',
              typeName: '判断题',
              prompt: 'European consumer advocates are campaigning for a total legal ban on all forms of algorithmic dynamic pricing.',
              answer: 'FALSE',
              evidenceSentenceIds: ['mr3_s10'],
              paraphrasePair: ['pressing lawmakers not to outlaw dynamic pricing altogether', 'campaigning for a total legal ban（直接打脸！）'],
              trapType: '显性否定打脸（not to outlaw altogether）',
              explanation: 'D 段末句明确写消费者倡导者“并非要求全面禁止动态定价（not to outlaw altogether）”，而是呼吁设上限与透明提示，直接矛盾选 FALSE！'
            }
          ]
        },
        {
          title: 'Questions 4–6 · 有词库摘要填空（Word-Bank Summary）',
          instruction: 'Complete the summary using the list of words (A–F) below.',
          wordBankTitle: '备选词库 (A–F)',
          wordBank: [
            { key: 'A', text: 'inventory' },
            { key: 'B', text: 'spoilage' },
            { key: 'C', text: 'loyal' },
            { key: 'D', text: 'surcharges' },
            { key: 'E', text: 'transparent' },
            { key: 'F', text: 'reputation' }
          ],
          questions: [
            {
              id: 'mr3_q4',
              num: 4,
              type: 'select',
              typeTag: 'R4',
              typeName: '词库摘要填空',
              prompt: 'Electronic shelf tags helped Japanese supermarkets cut down on fresh-food __________ by roughly one-third.',
              options: ['A', 'B', 'C', 'D', 'E', 'F'],
              answer: 'B',
              evidenceSentenceIds: ['mr3_s4', 'mr3_s5'],
              paraphrasePair: ['unsold perishable food waste', 'fresh-food spoilage'],
              trapType: '同义名词替换（perishable food waste → spoilage）',
              explanation: 'B 段写临期鲜鱼与沙拉的 unsold perishable food waste 下降近 1/3，精准对应 B（spoilage 腐坏浪费）！'
            },
            {
              id: 'mr3_q5',
              num: 5,
              type: 'select',
              typeTag: 'R4',
              typeName: '词库摘要填空',
              prompt: 'In contrast, consumers strongly resent sudden peak-time __________, even when the numerical price gap matches an off-peak discount.',
              options: ['A', 'B', 'C', 'D', 'E', 'F'],
              answer: 'D',
              evidenceSentenceIds: ['mr3_s6'],
              paraphrasePair: ['framed as a peak-hour surcharge as exploitative', 'resent sudden peak-time surcharges'],
              trapType: '单复数契合 + 同义态度定位（perceive as exploitative = resent）',
              explanation: 'C 段指出消费者反感把价差包装成高峰加价（surcharge），此处空前无冠词匹配复数 D（surcharges）！'
            },
            {
              id: 'mr3_q6',
              num: 6,
              type: 'select',
              typeTag: 'R4',
              typeName: '词库摘要填空',
              prompt: 'Aggressive ticket price jumps during online sales queues can harm the long-term __________ of both performers and booking sites.',
              options: ['A', 'B', 'C', 'D', 'E', 'F'],
              answer: 'F',
              evidenceSentenceIds: ['mr3_s7'],
              paraphrasePair: ['inflicting lasting reputational damage on the artist and platform', 'harm the long-term reputation of both performers and booking sites'],
              trapType: '词性转换（形容词 reputational → 名词 reputation）',
              explanation: 'lasting reputational damage 转换为 harm the long-term reputation，artist = performers，platform = booking sites，选 F！'
            }
          ]
        },
        {
          title: 'Questions 7–8 · 学者观点配对（Matching Researchers）',
          instruction: 'Match each finding or warning with the correct researcher (A, B, or C).',
          wordBankTitle: '学者名单 (A–C)',
          wordBank: [
            { key: 'A', text: 'Professor Kenji Takahashi' },
            { key: 'B', text: 'Dr. Hannah Lindholm' },
            { key: 'C', text: 'Dr. Nadia Okafor' }
          ],
          questions: [
            {
              id: 'mr3_q7',
              num: 7,
              type: 'select',
              typeTag: 'R6',
              typeName: '人名配对',
              prompt: 'How a price difference is labelled strongly influences whether buyers consider it fair or unfair.',
              options: ['A', 'B', 'C'],
              answer: 'B',
              evidenceSentenceIds: ['mr3_s6'],
              paraphrasePair: ['identical price gap framed as a peak-hour surcharge as exploitative', 'How a price difference is labelled ... fair or unfair'],
              trapType: '动词同替（framed as = labelled）',
              explanation: 'C 段 Dr. Hannah Lindholm 实验证明同样价差包装成折扣受欢喜、包装成高峰加价就被视为剥削，锁定 B！'
            },
            {
              id: 'mr3_q8',
              num: 8,
              type: 'select',
              typeTag: 'R6',
              typeName: '人名配对',
              prompt: 'Households lacking modern energy-saving hardware risk bearing an unfair burden under real-time power pricing.',
              options: ['A', 'B', 'C'],
              answer: 'C',
              evidenceSentenceIds: ['mr3_s9'],
              paraphrasePair: ['without automated timers or battery storage ... disproportionately exposed to sudden price spikes', 'lacking modern hardware ... unfair burden'],
              trapType: '人名二次出场句定位（Yet Dr. Okafor cautions...）',
              explanation: 'D 段第 2 句 Dr. Nadia Okafor 二次出场发出警告：缺乏智能定时与储能电池的低收入家庭难以错峰用电，选 C！'
            }
          ]
        },
        {
          title: 'Questions 9–10 · 句尾配对（Matching Sentence Endings）',
          instruction: 'Complete each sentence with the correct ending (A–E) below.',
          wordBankTitle: '备选句尾池 (A–E)',
          wordBank: [
            { key: 'A', text: 'shifts appliance use toward hours when renewable electricity is plentiful.' },
            { key: 'B', text: 'forces supermarkets to abandon printed cardboard labels by law.' },
            { key: 'C', text: 'requires clear upper limits and transparent alerts whenever algorithms change prices.' },
            { key: 'D', text: 'eliminates the need for wind turbines across northern Europe.' },
            { key: 'E', text: 'encourages concertgoers to arrive five minutes before queues open.' }
          ],
          questions: [
            {
              id: 'mr3_q9',
              num: 9,
              type: 'select',
              typeTag: 'R7',
              typeName: '句尾配对',
              prompt: 'Charging higher electricity prices during early-evening peaks...',
              options: ['A', 'B', 'C', 'D', 'E'],
              answer: 'A',
              evidenceSentenceIds: ['mr3_s8'],
              paraphrasePair: ['run dishwashers and charge electric vehicles overnight when wind power is abundant', 'shifts appliance use toward hours when renewable electricity is plentiful'],
              trapType: '具体举例抽象概括（wind power is abundant = renewable electricity is plentiful）',
              explanation: 'D 段首句说明傍晚高电价促使装有智能电器的家庭改在风电充沛的夜间运行洗碗机与充电，精准匹配 A！'
            },
            {
              id: 'mr3_q10',
              num: 10,
              type: 'select',
              typeTag: 'R7',
              typeName: '句尾配对',
              prompt: 'The regulatory framework favoured by European consumer groups...',
              options: ['A', 'B', 'C', 'D', 'E'],
              answer: 'C',
              evidenceSentenceIds: ['mr3_s10'],
              paraphrasePair: ['mandate clear ceiling caps and plain-language warnings whenever an algorithm alters a price', 'requires clear upper limits and transparent alerts'],
              trapType: '同义转换（ceiling caps = upper limits；warnings = alerts）',
              explanation: 'D 段末句指出消费者组织主张设定清晰价格上限并附通俗变动提示，无缝匹配 C！'
            }
          ]
        }
      ]
    }
  ]
};
