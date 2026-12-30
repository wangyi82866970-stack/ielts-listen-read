/* IELTS Decode · 趣味闯关游戏 + 60组高频同替 + 12题听力拆弹 + 12题T/F/NG沙盒 + 双科混合模考 */
window.IELTS_GYM_MOCK_DATA = {
  /* ==================== 60 组剑雅高频同义替换（兼供“同替连连看”小游戏） ==================== */
  paraphraseBank: [
    // 1. 趋势与变化 (10)
    { id: 'p01', category: '趋势与变化', skill: '听&读', original: 'declined sharply', paraphrase: 'fell dramatically', contextEn: 'River fish populations declined sharply after the dam opened.', contextZh: '大坝建成后河流鱼群数量急剧下降。', note: 'decline / fall / drop / plunge 互替' },
    { id: 'p02', category: '趋势与变化', skill: '听&读', original: 'soared unexpectedly', paraphrase: 'rose rapidly without warning', contextEn: 'Fuel prices soared unexpectedly during the 1970s.', contextZh: '1970年代油价出人意料地飙升。', note: 'soar = rise rapidly / rocket' },
    { id: 'p03', category: '趋势与变化', skill: '听&读', original: 'remained steady', paraphrase: 'stayed constant', contextEn: 'Temperatures inside the mound remained steady at 30°C.', contextZh: '蚁丘内部温度恒定在 30 度。', note: 'steady / constant / stable / unchanged' },
    { id: 'p04', category: '趋势与变化', skill: '听&读', original: 'slashed costs', paraphrase: 'cut expenses sharply', contextEn: 'The horse-drawn plough slashed harvesting costs.', contextZh: '马拉冰犁大幅削减了采冰成本。', note: 'slash = cut dramatically / reduce sharply' },
    { id: 'p05', category: '趋势与变化', skill: '阅读', original: 'sparked a revival', paraphrase: 'rekindled interest', contextEn: 'The 1976 voyage sparked a cultural revival across the Pacific.', contextZh: '1976 年航行重新唤起了太平洋地区的文化复兴。', note: 'revival = resurgence / renewed interest' },
    { id: 'p06', category: '趋势与变化', skill: '听&读', original: 'rendered obsolete', paraphrase: 'made outdated', contextEn: 'Smartphones rendered public payphones largely obsolete.', contextZh: '智能手机让公用付费电话大多过时淘汰。', note: 'obsolete / outdated / redundant' },
    { id: 'p07', category: '趋势与变化', skill: '听&读', original: 'fluctuate wildly', paraphrase: 'vary dramatically', contextEn: 'Desert air temperatures fluctuate wildly between day and night.', contextZh: '沙漠昼夜气温剧烈波动。', note: 'fluctuate = rise and fall / vary' },
    { id: 'p08', category: '趋势与变化', skill: '阅读', original: 'halved queue times', paraphrase: 'reduced waiting by 50%', contextEn: 'Cashless wristbands halved queue times at every stall.', contextZh: '无现金手环将每个摊位的排队时间砍半。', note: '数字动词替换：halve = cut by 50%' },
    { id: 'p09', category: '趋势与变化', skill: '听&读', original: 'gradually expanded', paraphrase: 'grew steadily over time', contextEn: 'Urban skyglow has gradually expanded over recent decades.', contextZh: '城市天光污染近几十年稳步扩张。', note: 'expand = grow / spread / widen' },
    { id: 'p10', category: '趋势与变化', skill: '阅读', original: 'fell out of favour', paraphrase: 'became less popular', contextEn: 'Natural pond ice fell out of favour once factories opened.', contextZh: '制冰厂出现后天然冰逐渐失宠。', note: 'out of favour = unpopular / abandoned' },

    // 2. 因果与机制 (10)
    { id: 'p11', category: '因果与机制', skill: '听&读', original: 'triggered by', paraphrase: 'caused by', contextEn: 'Minor tremors were triggered by deep geothermal drilling.', contextZh: '深层地热钻探引发了轻微震动。', note: 'trigger / prompt / spark = cause' },
    { id: 'p12', category: '因果与机制', skill: '听&读', original: 'stems from', paraphrase: 'results from', contextEn: 'Their advantage stems from opponents lacking practice.', contextZh: '他们的优势源于对手缺乏对抗练习。', note: 'stem from = arise from / be due to' },
    { id: 'p13', category: '因果与机制', skill: '阅读', original: 'discouraged from', paraphrase: 'prevented from', contextEn: 'High costs discouraged leaders from funding the pipe grid.', contextZh: '高昂成本阻止了领导层投资管网。', note: 'discourage / deter = prevent / stop' },
    { id: 'p14', category: '因果与机制', skill: '听&读', original: 'primary driver', paraphrase: 'main reason', contextEn: 'Dedicated lanes are the primary driver of winter cycling.', contextZh: '专用道是冬季骑行的最主要动因。', note: 'driver / factor / cause = reason' },
    { id: 'p15', category: '因果与机制', skill: '阅读', original: 'unintended side effect', paraphrase: 'accidental consequence', contextEn: 'Groundwater shifts were an unintended side effect of mining.', contextZh: '地下水变化是采矿的非预期副作用。', note: 'side effect = consequence / byproduct' },
    { id: 'p16', category: '因果与机制', skill: '听&读', original: 'clog delicate pores', paraphrase: 'block tiny openings', contextEn: 'Algae and grit would quickly clog delicate filter pores.', contextZh: '藻类和砂砾会迅速堵塞精细滤孔。', note: 'clog = block / obstruct' },
    { id: 'p17', category: '因果与机制', skill: '阅读', original: 'amplified drying', paraphrase: 'worsened dry conditions', contextEn: 'Forest clearance amplified regional drying by 30%.', contextZh: '砍伐森林使区域干旱加剧了 30%。', note: 'amplify / exacerbate = worsen' },
    { id: 'p18', category: '因果与机制', skill: '听&读', original: 'freeing nurses from', paraphrase: 'saving staff from having to', contextEn: 'Tube delivery pays for itself by freeing nurses from long walks.', contextZh: '气动管道省去了护士长距离奔波。', note: 'free sb from = relieve / save sb from' },
    { id: 'p19', category: '因果与机制', skill: '阅读', original: 'backfires by exhausting', paraphrase: 'has the opposite effect of tiring', contextEn: 'Cramming 40 hours into 4 days backfires by exhausting staff.', contextZh: '把 40 小时塞进 4 天适得其反地累垮员工。', note: 'backfire = prove counterproductive' },
    { id: 'p20', category: '因果与机制', skill: '听&读', original: 'accounts for', paraphrase: 'explains / makes up', contextEn: 'Lighting alone accounts for nearly a quarter of office energy.', contextZh: '照明一项就占办公能耗近四分之一。', note: '两义高频词：解释原因 / 占比多少' },

    // 3. 观点与态度 (10)
    { id: 'p21', category: '观点与态度', skill: '阅读', original: 'dismissed the claim', paraphrase: 'rejected the theory', contextEn: 'Dr. Chen dismissed the claim that drought was purely volcanic.', contextZh: '陈博士驳斥了干旱纯属火山导致的说法。', note: 'dismiss / reject / refute = 反驳' },
    { id: 'p22', category: '观点与态度', skill: '听&读', original: 'cautioned that', paraphrase: 'warned that', contextEn: 'Educators cautioned that mnemonics have clear limits.', contextZh: '教育者警告记忆法存在明显局限。', note: 'caution / warn / alert = 提醒警告' },
    { id: 'p23', category: '观点与态度', skill: '听&读', original: 'mocked his venture', paraphrase: 'ridiculed his business idea', contextEn: 'Rivals mocked Tudor\'s venture of shipping ice to the tropics.', contextZh: '竞争对手嘲笑他把冰运去热带的生意。', note: 'mock / ridicule / scoff at = 嘲笑' },
    { id: 'p24', category: '观点与态度', skill: '听力', original: 'what really struck me', paraphrase: 'what surprised me most', contextEn: 'What really struck me was how worried shoppers were.', contextZh: '最令我吃惊的是购物者有多担心。', note: 'strike sb = impress / surprise sb' },
    { id: 'p25', category: '观点与态度', skill: '阅读', original: 'overly pessimistic', paraphrase: 'unnecessarily negative', contextEn: 'Early cost alarms proved overly pessimistic.', contextZh: '早期的成本警报事后证明过于悲观。', note: 'pessimistic / gloomy vs optimistic' },
    { id: 'p26', category: '观点与态度', skill: '阅读', original: 'contends that', paraphrase: 'argues that', contextEn: 'Professor Sato contends that hospitals need seven-day staffing.', contextZh: '佐藤教授主张医院需要七天全天候人手。', note: 'contend / maintain / assert = 主张' },
    { id: 'p27', category: '观点与态度', skill: '听力', original: 'a bit over-hyped', paraphrase: 'less impressive than advertised', contextEn: 'Honestly, the new museum café felt a bit over-hyped.', contextZh: '老实说新博物馆咖啡厅有点名过其实。', note: 'over-hyped = overrated / exaggerated' },
    { id: 'p28', category: '观点与态度', skill: '阅读', original: 'undermined the hypothesis', paraphrase: 'weakened the theory', contextEn: 'Bone excavations undermined Breuil\'s hunting magic hypothesis.', contextZh: '骨骼发掘削弱了布勒伊的狩猎巫术假说。', note: 'undermine / weaken / challenge' },
    { id: 'p29', category: '观点与态度', skill: '听力', original: 'fair point', paraphrase: 'valid argument / agrees', contextEn: 'Fair point—let\'s drop the chemical diagrams then.', contextZh: '有道理——那我们删掉化学图吧。', note: 'Part 3 同意信号！' },
    { id: 'p30', category: '观点与态度', skill: '阅读', original: 'sharply divided', paraphrase: 'strongly disagree', contextEn: 'Economists are sharply divided over four-day workweeks.', contextZh: '经济学家对四天工作制分歧极大。', note: 'divided / split = lack consensus' },

    // 4. 听力生活与校园 (10)
    { id: 'p31', category: '听力高频场景', skill: '听力', original: 'put on hold', paraphrase: 'postponed temporarily', contextEn: 'The free station shuttle is put on hold until autumn.', contextZh: '车站免费接驳车暂缓至秋季。', note: 'on hold / shelved / delayed = 推迟' },
    { id: 'p32', category: '听力高频场景', skill: '听力', original: 'trim it down', paraphrase: 'shorten the duration', contextEn: 'Let\'s trim the drone clip down to fifteen seconds.', contextZh: '我们把航拍片段剪短到 15 秒吧。', note: 'trim / condense / cut back = 精简' },
    { id: 'p33', category: '听力高频场景', skill: '听力', original: 'scrap it completely', paraphrase: 'remove altogether', contextEn: 'We had to scrap the Friday jazz night completely.', contextZh: '我们不得不彻底取消周五爵士夜。', note: 'scrap / drop / call off = 彻底取消' },
    { id: 'p34', category: '听力高频场景', skill: '听力', original: 'without penalty', paraphrase: 'free of charge', contextEn: 'Members can pause their subscription for a month without penalty.', contextZh: '会员可免费暂停订阅一个月且无违约金。', note: 'without penalty / at no extra cost' },
    { id: 'p35', category: '听力高频场景', skill: '听力', original: 'barely legible', paraphrase: 'hard to decipher', contextEn: 'Half the handwritten surnames were barely legible.', contextZh: '一半手写姓氏几乎难以辨认。', note: 'legible = readable / clear' },
    { id: 'p36', category: '听力高频场景', skill: '听力', original: 'relocated to', paraphrase: 'moved to a new site', contextEn: 'We relocated the pavilion directly opposite the bridge.', contextZh: '我们把展馆搬到了桥正对面。', note: '地图题搬迁必考词！' },
    { id: 'p37', category: '听力高频场景', skill: '听力', original: 'tucked behind', paraphrase: 'situated just at the back of', contextEn: 'The picnic lawn is tucked behind the tennis courts.', contextZh: '野餐草坪藏在网球场正后方。', note: '地图题隐蔽位置词' },
    { id: 'p38', category: '听力高频场景', skill: '听力', original: 'on-screen captions', paraphrase: 'subtitles', contextEn: 'Adding on-screen captions fixes the noisy audio issue.', contextZh: '加上屏幕字幕就能解决背景噪音问题。', note: 'captions = subtitles' },
    { id: 'p39', category: '听力高频场景', skill: '听力', original: 'current rate', paraphrase: 'present fee', contextEn: 'After the upgrade, the current rate is £78.', contextZh: '升级后当前费用是 78 英镑。', note: 'rate / charge / fee / tariff' },
    { id: 'p40', category: '听力高频场景', skill: '听力', original: 'don\'t touch a frame', paraphrase: 'leave unchanged', contextEn: 'The sports hall footage is great—don\'t touch a single frame.', contextZh: '体育馆素材很棒——一帧都别改。', note: 'leave unchanged = keep as it is' },

    // 5. 程度、数量与时间 (10)
    { id: 'p41', category: '数量与范围', skill: '阅读', original: 'a majority of', paraphrase: 'most', contextEn: 'A majority of riders prefer separated cycle paths.', contextZh: '大多数骑行者更喜欢隔离自行车道。', note: '区分 most/majority vs all/every！' },
    { id: 'p42', category: '数量与范围', skill: '听&读', original: 'solely', paraphrase: 'exclusively / only', contextEn: 'Octopuses do not rely solely on their eyes for light detection.', contextZh: '章鱼并不只靠眼睛侦测光线。', note: '高危绝对词，判断题常考打脸！' },
    { id: 'p43', category: '数量与范围', skill: '阅读', original: 'wide variety of', paraphrase: 'diverse range of', contextEn: 'City balconies offer bees a wide variety of flowers.', contextZh: '城市阳台为蜜蜂提供多种多样的花卉。', note: 'variety / range / array / spectrum' },
    { id: 'p44', category: '数量与范围', skill: '阅读', original: 'virtually intact', paraphrase: 'almost undamaged', contextEn: 'Scrolls survived virtually intact inside dry caves.', contextZh: '卷轴在干燥洞穴中几乎完好无损。', note: 'virtually = nearly / almost（不是 100%！）' },
    { id: 'p45', category: '数量与范围', skill: '阅读', original: 'prior to', paraphrase: 'before', contextEn: 'Prior to reaching the membrane, water passes through sand.', contextZh: '到达滤膜之前，海水先流经砂石层。', note: '流程图倒装高频路标！' },
    { id: 'p46', category: '数量与范围', skill: '阅读', original: 'five millennia', paraphrase: '5,000 years', contextEn: 'The ratio of left-handers has held steady for five millennia.', contextZh: '左撇子比例在五千年间保持稳定。', note: 'decade(10) / century(100) / millennium(1000)' },
    { id: 'p47', category: '数量与范围', skill: '阅读', original: 'scarce resources', paraphrase: 'limited supplies', contextEn: 'Desert species compete fiercely for scarce water.', contextZh: '沙漠物种为稀缺水源激烈竞争。', note: 'scarce / rare / limited / in short supply' },
    { id: 'p48', category: '数量与范围', skill: '听&读', original: 'upfront investment', paraphrase: 'initial cost', contextEn: 'Pneumatic systems require hefty upfront investment.', contextZh: '气动系统需要高昂的前期投入。', note: 'upfront = initial / starting' },
    { id: 'p49', category: '数量与范围', skill: '阅读', original: 'simultaneously', paraphrase: 'at the same time', contextEn: 'The synthetic sheet alters colour and texture simultaneously.', contextZh: '这种合成薄膜能同时改变颜色与纹理。', note: 'simultaneously = concurrently / together' },
    { id: 'p50', category: '数量与范围', skill: '阅读', original: 'mandatory check', paraphrase: 'compulsory requirement', contextEn: 'The damping model became a mandatory design check worldwide.', contextZh: '阻尼模型成为全球强制设计检测。', note: 'mandatory / compulsory / obligatory' },

    // 6. 学术科技与环保 (10)
    { id: 'p51', category: '学术与环保', skill: '阅读', original: 'sewage polluted rivers', paraphrase: 'water contamination', contextEn: 'Industrial sewage increasingly polluted northern rivers.', contextZh: '工业污水日益污染北方河流。', note: '动词 pollute → 抽象名词 contamination' },
    { id: 'p52', category: '学术与环保', skill: '阅读', original: 'compact bundle', paraphrase: 'space-saving package', contextEn: 'Origami hinges fold a ten-metre array into a compact bundle.', contextZh: '折纸铰链把十米阵列折成紧凑小包。', note: 'compact = small & tidy / space-saving' },
    { id: 'p53', category: '学术与环保', skill: '阅读', original: 'durable sheets', paraphrase: 'long-lasting paper', contextEn: 'Long mulberry fibres produce exceptionally durable sheets.', contextZh: '长桑树纤维能造出异常耐用的纸张。', note: 'durable = hard-wearing / long-lasting' },
    { id: 'p54', category: '学术与环保', skill: '听&读', original: 'dissolve in damp air', paraphrase: 'poor moisture durability', contextEn: 'Shoppers feared seaweed wrappers would dissolve in damp kitchens.', contextZh: '消费者担心海藻包装在潮湿厨房化掉。', note: 'damp / humid / moist 互替' },
    { id: 'p55', category: '学术与环保', skill: '阅读', original: 'repurposed kiosks', paraphrase: 'gained a second life', contextEn: 'Villagers repurposed red phone kiosks into tiny libraries.', contextZh: '村民把红电话亭改造成了微型图书馆。', note: 'repurpose = adapt for a new use' },
    { id: 'p56', category: '学术与环保', skill: '阅读', original: 'fiercely territorial', paraphrase: 'aggressive in confined spaces', contextEn: 'Spiders are fiercely territorial when crowded together.', contextZh: '蜘蛛挤在一起时领地攻击性极强。', note: '行为描写 → 抽象形容词 aggressive' },
    { id: 'p57', category: '学术与环保', skill: '阅读', original: 'biodegradable', paraphrase: 'breaks down naturally', contextEn: 'Engineered protein threads are used for biodegradable sutures.', contextZh: '工程蛋白丝用于可生物降解外科缝线。', note: 'eco-friendly / natural decomposition' },
    { id: 'p58', category: '学术与环保', skill: '阅读', original: 'oxygen deprivation', paraphrase: 'lack of air', contextEn: 'Oxygen deprivation stops underwater wood from rotting.', contextZh: '缺氧阻止了水下木桩腐烂。', note: 'deprivation = shortage / absence of' },
    { id: 'p59', category: '学术与环保', skill: '阅读', original: 'grossly inflated', paraphrase: 'heavily distorted in size', contextEn: 'The projection grossly inflated polar landmasses like Greenland.', contextZh: '该投影严重夸大了格陵兰等极地面积。', note: 'inflate / exaggerate / distort' },
    { id: 'p60', category: '学术与环保', skill: '听&读', original: 'prototype stage', paraphrase: 'still under testing', contextEn: 'Underground parcel tunnels remain in the prototype stage.', contextZh: '地下包裹隧道仍处于原型测试阶段。', note: 'prototype = trial / experimental phase' }
  ],

  /* ==================== 游戏 2：考官陷阱闪电排雷（16张快打互动卡） ==================== */
  trapBlitzCards: [
    {
      id: 'tb01',
      skill: '听力 · 自我修正',
      source: '音频原话："We usually meet on Wednesdays, oh hang on, the hall is booked for exams—so let\'s shift to Thursday at 4 p.m."',
      claim: '拟填答案：Wednesday',
      isTrap: true,
      trapLabel: '💣 自我修正陷阱（oh hang on）',
      plainExplain: '说话人先抛习惯时间 Wednesday，紧接着用 oh hang on 推翻改成 Thursday，填 Wednesday 正中下怀！'
    },
    {
      id: 'tb02',
      skill: '阅读 · T/F/NG',
      source: '原文："Solar rooftops became cheaper after 2018, and wind power also saw steady growth."',
      claim: '题干："Solar rooftops grew faster than wind power after 2018." → 判为 NOT GIVEN',
      isTrap: false,
      trapLabel: '✅ 正确判法（未做比较 = NG）',
      plainExplain: '原文分别夸了太阳能和风能，压根没比谁涨得更快！选 NOT GIVEN 完全正确，绝不是 FALSE！'
    },
    {
      id: 'tb03',
      skill: '阅读 · 绝对词打脸',
      source: '原文："Poor drainage was one of several factors behind the coastal road collapse."',
      claim: '题干："Poor drainage was the sole cause of the road collapse." → 判为 TRUE',
      isTrap: true,
      trapLabel: '💣 偷换绝对词陷阱（one of several ≠ sole）',
      plainExplain: '原文说“几个原因之一”，题干改成“唯一原因（sole cause）”，当场打脸必须判 FALSE！'
    },
    {
      id: 'tb04',
      skill: '听力 · 原词重现陷阱',
      source: '音频原话："Tourists assume the castle gets overcrowded on Sundays, yet we limit tickets so it always stays peaceful."',
      claim: '单选拟选 B："The castle is usually overcrowded on Sundays."',
      isTrap: true,
      trapLabel: '💣 原词钓鱼陷阱（assume... yet...）',
      plainExplain: '虽然耳朵清晰听到了 overcrowded 原词，但前面是 tourists assume（游客误以为），真相是 stays peaceful！'
    },
    {
      id: 'tb05',
      skill: '听力 · 字数红线',
      source: '指令：Write ONE WORD ONLY。题干："Visitors should wear sturdy ______." 音频："Bring comfortable hiking boots."',
      claim: '拟填答案：hiking boots',
      isTrap: true,
      trapLabel: '💣 超字数死刑（2 words > 1 word）',
      plainExplain: 'hiking boots 是两个词，直接违反 ONE WORD ONLY 判 0 分！必须砍掉修饰词只填核心复数 boots！'
    },
    {
      id: 'tb06',
      skill: '阅读 · 段落标题',
      source: '段落：全段都在讲深海鱼类如何发光诱捕猎物，仅第 3 句顺带说 "For example, lanternfish live 500 metres below the surface."',
      claim: '标题拟选："The exact depth where lanternfish live"',
      isTrap: true,
      trapLabel: '💣 局部细节干扰（For example 钓鱼）',
      plainExplain: '只对应了 For example 里的半句话细节，罩不住整段“深海生物发光捕猎”的主旨！'
    },
    {
      id: 'tb07',
      skill: '听力 · 虚拟计划',
      source: '音频原话："We\'d love to add a rooftop cinema next summer if the council approves our grant."',
      claim: '问“目前有哪些设施” → 淘汰“屋顶影院”选项',
      isTrap: false,
      trapLabel: '✅ 排雷成功（虚拟语气 = 尚未落地）',
      plainExplain: 'We\'d love to + if 属于画大饼愿望，目前根本没有！果断淘汰它非常精准！'
    },
    {
      id: 'tb08',
      skill: '阅读 · 人名引述嵌套',
      source: '原文："Challenging Dr. Adams\'s view that sleep loss only affects memory, Dr. Silva proved it also slows physical reflexes."',
      claim: '问谁认为“缺觉只影响记忆” → 选 Dr. Silva',
      isTrap: true,
      trapLabel: '💣 引述嵌套张冠李戴',
      plainExplain: '看清句首 Challenging Dr. Adams\'s view！“只影响记忆”是 Adams 的旧观点，Silva 是反驳他的那个人！'
    },
    {
      id: 'tb09',
      skill: '听力 · 地图旧址搬迁',
      source: '音频原话："The gift shop used to sit by the North Gate, though we moved it opposite the café this spring."',
      claim: '把 Gift Shop 标在咖啡馆正对面的字母位置',
      isTrap: false,
      trapLabel: '✅ 避开旧址陷阱！',
      plainExplain: 'North Gate 前面带了 used to sit（过去旧址），成功跳过旧址锁定新位置 opposite the café！'
    },
    {
      id: 'tb10',
      skill: '阅读 · 常识脑补',
      source: '原文："In 2023, the bakery stopped using plastic wrap and switched entirely to waxed paper."',
      claim: '题干："The switch to waxed paper improved the bakery\'s public image." → 判为 TRUE',
      isTrap: true,
      trapLabel: '💣 现实常识脑补陷阱（应选 NOT GIVEN）',
      plainExplain: '现实中环保换纸可能确实提升形象，但原文压根没提顾客评价或品牌形象，严格按卷宗判 NOT GIVEN！'
    },
    {
      id: 'tb11',
      skill: '阅读 · 句尾语法卡口',
      source: '题干前半句："Strict winter frosts prevented early settlers from..."',
      claim: '优先在尾巴池里只看动词 -ing 开头的选项（如 cultivating...）',
      isTrap: false,
      trapLabel: '✅ 语法降维打击！',
      plainExplain: 'prevent sb from + V-ing 是铁打的语法接口，一秒排除所有不合语法的尾巴再去原文验货！'
    },
    {
      id: 'tb12',
      skill: '听力 · 礼貌否定',
      source: 'Part 3 对话：男生说 "Should we interview fifty shoppers?" 女生回 "In theory that sounds thorough, though with exams next week we\'d never transcribe it all."',
      claim: '认为两人一致同意采访 50 名顾客',
      isTrap: true,
      trapLabel: '💣 先夸再杀礼貌否决（In theory... though...）',
      plainExplain: '女生前半句夸 thorough 纯属客气，though 后面彻底枪毙了采访 50 人的方案！'
    },
    {
      id: 'tb13',
      skill: '阅读 · 流程图倒装',
      source: '原文："Prior to roasting the raw beans, farmers ferment them for six days."',
      claim: '把 ferment（发酵）填在 Step 1，roast（烘焙）放后面',
      isTrap: false,
      trapLabel: '✅ 识破 Prior to 时间倒装！',
      plainExplain: 'Prior to = 在……之前！烘焙在发酵之后，成功没有被句首单词顺序骗走！'
    },
    {
      id: 'tb14',
      skill: '听力 · 单位重复抄写',
      source: '题干："Monthly parking fee: £ ______" 音频："It\'s thirty-five pounds per month."',
      claim: '拟填答案：£35 pounds',
      isTrap: true,
      trapLabel: '💣 重复抄单位 + 可能超字数',
      plainExplain: '题干前面已经印了 £，最干脆满分的写法是直接填 35！'
    },
    {
      id: 'tb15',
      skill: '阅读 · 例子目的题',
      source: '第 1 句："Sleep deprivation harms judgment." 第 2 句："For instance, tired pilots made twice as many landing errors in a simulator."',
      claim: '问“作者为何提到飞行员模拟器” → 选“举例佐证缺觉损害判断力”',
      isTrap: false,
      trapLabel: '✅ 例子目的往前退一句！',
      plainExplain: '例子服务的永远是它前面那句上位观点句，绝不是为了科普怎么开飞机！'
    },
    {
      id: 'tb16',
      skill: '听力 · 复数吞音救援',
      source: '题干："The museum displays several rare ______ from the Bronze Age." 音频里尾音 /s/ 很轻几乎没听清。',
      claim: '果断填复数名词（如 coins / tools）而不是单数',
      isTrap: false,
      trapLabel: '✅ 语法救单复数神技！',
      plainExplain: '空前有 several（数个），英语语法铁律后面必接可数名词复数！哪怕吞音也能 100% 稳救！'
    }
  ],

  /* ==================== 12 题听力干扰拆弹器（全部带真实神经 MP3 音频） ==================== */
  distractorClips: [
    {
      id: 'd01',
      audioId: 'gym_d01',
      accentLabel: '英音 · UK',
      trapCategory: '自我修正（Self-Correction）',
      scenario: '预约牙医复诊时间',
      lines: [{ id: 'd01_1', speaker: 'Receptionist', voice: 'en-GB-SoniaNeural', text: 'I\'ve pencilled you in for Tuesday at 10:15—oh hang on, Dr. Evans is in surgery all morning, so let\'s move you to Wednesday at 11:30 instead.', zh: '我先给你暂定了周二 10:15——哦等等，Evans 医生整个上午都有手术，咱们改到周三 11:30 吧。', tags: [{ phrase: 'Tuesday at 10:15', type: 'trap', note: '暂定作废' }, { phrase: 'Wednesday at 11:30', type: 'answer', note: '最终改定时间' }] }],
      question: 'When is the patient\'s confirmed appointment?',
      options: ['A. Tuesday at 10:15', 'B. Wednesday at 10:15', 'C. Wednesday at 11:30'],
      answer: 'C',
      paraphrasePair: ['oh hang on ... move you to Wednesday at 11:30', 'confirmed appointment'],
      trapExplanation: '经典自我修正：pencilled in（暂记）后立刻用 oh hang on 推翻，日期和时间双双改成 Wednesday at 11:30！'
    },
    {
      id: 'd02',
      audioId: 'gym_d02',
      accentLabel: '澳音 · AU',
      trapCategory: '过去 vs 现在（Temporal Shift）',
      scenario: '博物馆入场票价变化',
      lines: [{ id: 'd02_1', speaker: 'Guide', voice: 'en-AU-WilliamNeural', text: 'General admission used to be $18, and some guidebooks still print $20, but thanks to a new city grant entry is now completely free on weekdays.', zh: '普通门票以前是 18 澳元，有些旅游指南还印着 20 澳元，但多亏了新的市政拨款，工作日现在完全免费。', tags: [{ phrase: 'used to be $18', type: 'trap', note: '旧价' }, { phrase: 'still print $20', type: 'trap', note: '过期指南' }, { phrase: 'now completely free', type: 'answer', note: '目前工作日免费' }] }],
      question: 'How much does weekday admission cost today?',
      options: ['A. $18', 'B. $20', 'C. Nothing (free)'],
      answer: 'C',
      paraphrasePair: ['now completely free', 'Nothing (free)'],
      trapExplanation: '连抛两个过期价格（18 和 20），紧盯时间锚点 now，现在工作日完全免费！'
    },
    {
      id: 'd03',
      audioId: 'gym_d03',
      accentLabel: '美音 · US',
      trapCategory: '礼貌否定（Yes, but...）',
      scenario: '选定小组调研主题',
      lines: [
        { id: 'd03_1', speaker: 'Ben', voice: 'en-US-GuyNeural', text: 'How about researching electric scooters on campus?', zh: '研究校园电动滑板车怎么样？', tags: [{ phrase: 'electric scooters', type: 'trap', note: '男生单方提议' }] },
        { id: 'd03_2', speaker: 'Zoe', voice: 'en-US-JennyNeural', text: 'That sounds trendy, though two other groups already picked it. Solar charging benches would be way more original.', zh: '听着挺潮，但已经有两组选了。太阳能充电长椅原创得多。', tags: [{ phrase: 'already picked it', type: 'trap', note: '委婉枪毙滑板车' }, { phrase: 'Solar charging benches', type: 'answer', note: '真正定下的主题' }] }
      ],
      question: 'Which topic does Zoe prefer for their project?',
      options: ['A. campus electric scooters', 'B. solar charging benches', 'C. electric bus routes'],
      answer: 'B',
      paraphrasePair: ['That sounds trendy, though...', '礼貌转折否定前者'],
      trapExplanation: 'Zoe 先夸 trendy 再用 though 毙掉滑板车，真正主推的是太阳能充电长椅（B）！'
    },
    {
      id: 'd04',
      audioId: 'gym_d04',
      accentLabel: '英音 · UK',
      trapCategory: '否定排除（Rather than / Except）',
      scenario: '徒步俱乐部必带物品通知',
      lines: [{ id: 'd04_1', speaker: 'Leader', voice: 'en-GB-RyanNeural', text: 'We\'re providing waterproof maps and hot soup at the ridge, so leave heavy thermoses at home—just make sure you pack a spare pair of wool socks.', zh: '我们在山脊提供防水地图和热汤，所以别带笨重保温杯了——只要确保带一双备用羊毛袜就行。', tags: [{ phrase: 'providing waterproof maps', type: 'trap', note: '主办方提供' }, { phrase: 'leave heavy thermoses at home', type: 'trap', note: '明确不让带' }, { phrase: 'pack a spare pair of wool socks', type: 'answer', note: '唯一必须自带物' }] }],
      question: 'What must participants bring themselves?',
      options: ['A. waterproof maps', 'B. a thermos of soup', 'C. extra wool socks'],
      answer: 'C',
      paraphrasePair: ['spare pair of wool socks', 'extra wool socks'],
      trapExplanation: 'A 由领队提供，B 明确叫你留家里，只有 C（extra = spare）是必须自带的！'
    },
    {
      id: 'd05',
      audioId: 'gym_d05',
      accentLabel: '澳音 · AU',
      trapCategory: '虚拟愿望（Would love to / Next year）',
      scenario: '健身房新季度设施介绍',
      lines: [{ id: 'd05_1', speaker: 'Manager', voice: 'en-AU-NatashaNeural', text: 'We\'d love to install a sauna before winter, and the rooftop track is still awaiting council approval, so right now the upgraded rowing studio is the only new area open.', zh: '我们很想冬天前装桑拿房，屋顶跑道也还在等市政审批，所以目前升级后的划船机房是唯一已开放的新区。', tags: [{ phrase: 'We\'d love to install a sauna', type: 'trap', note: '虚拟愿望' }, { phrase: 'awaiting council approval', type: 'trap', note: '未获批' }, { phrase: 'upgraded rowing studio is the only new area open', type: 'answer', note: '目前唯一开放' }] }],
      question: 'Which new facility is open to members today?',
      options: ['A. the sauna room', 'B. the rooftop running track', 'C. the rowing studio'],
      answer: 'C',
      paraphrasePair: ['right now ... only new area open', 'open to members today'],
      trapExplanation: 'A 是虚拟语气画大饼，B 还在等审批，只有 C 已经正式开放！'
    },
    {
      id: 'd06',
      audioId: 'gym_d06',
      accentLabel: '英音 · UK',
      trapCategory: '价格叠减（Discount Trap）',
      scenario: '二手单车定价沟通',
      lines: [{ id: 'd06_1', speaker: 'Seller', voice: 'en-GB-SoniaNeural', text: 'I originally listed the bike at £150, then dropped it to £120 last week. Since you can pick it up today without me delivering it, I\'ll knock another £15 off.', zh: '我最初挂牌 150 镑，上周降到 120 镑。既然你今天能自提不用我送货，我再给你减 15 镑。', tags: [{ phrase: '£150', type: 'trap', note: '最初挂牌价' }, { phrase: '£120', type: 'trap', note: '上周降价' }, { phrase: 'knock another £15 off', type: 'answer', note: '120 - 15 = £105！' }] }],
      question: 'How much will the buyer pay if collecting the bike today?',
      options: ['A. £120', 'B. £105', 'C. £135'],
      answer: 'B',
      paraphrasePair: ['dropped to £120 ... knock another £15 off', '£105'],
      trapExplanation: '在最新价 120（不是 150！）的基础上再减 15 = £105！'
    },
    {
      id: 'd07',
      audioId: 'gym_d07',
      accentLabel: '美音 · US',
      trapCategory: '人物观点错位（Wrong Speaker）',
      scenario: '两位读者评价同一本传记',
      lines: [
        { id: 'd07_1', speaker: 'Mia', voice: 'en-US-JennyNeural', text: 'I found the middle chapters way too slow, though the archival photos were stunning.', zh: '我觉得中间几章太拖沓了，不过历史档案照片美极了。', tags: [{ phrase: 'middle chapters way too slow', type: 'trap', note: '这是 Mia 的吐槽' }] },
        { id: 'd07_2', speaker: 'Dan', voice: 'en-US-GuyNeural', text: 'Funny—I actually sped right through the middle! What bothered me was the abrupt ending that skipped her final decade.', zh: '有意思——我中间反而读得飞快！真正让我膈应的是仓促的结尾，直接跳过她最后十年。', tags: [{ phrase: 'abrupt ending', type: 'answer', note: 'Dan 的真正不满' }] }
      ],
      question: 'What did Dan dislike about the biography?',
      options: ['A. the slow pace in the middle', 'B. the quality of the photographs', 'C. the rushed conclusion'],
      answer: 'C',
      paraphrasePair: ['abrupt ending', 'rushed conclusion'],
      trapExplanation: 'A 是 Mia 的看法，Dan 反而读得飞快；Dan 吐槽的是仓促结尾（abrupt ending = rushed conclusion）！'
    },
    {
      id: 'd08',
      audioId: 'gym_d08',
      accentLabel: '英音 · UK',
      trapCategory: '原词反义陷阱（Not as... as assumed）',
      scenario: '新型陶瓷锅测评',
      lines: [{ id: 'd08_1', speaker: 'Reviewer', voice: 'en-GB-RyanNeural', text: 'Despite its hefty cast-iron look, the pan is surprisingly lightweight—far easier on the wrist than traditional skillets, though it does scratch if you use metal forks.', zh: '虽然它看起来像沉重的铸铁锅，但这口锅轻得惊人——比传统煎锅省腕力多了，不过用金属叉子确实会划花。', tags: [{ phrase: 'hefty cast-iron look', type: 'trap', note: '视觉错觉干扰' }, { phrase: 'surprisingly lightweight', type: 'answer', note: '真实手感轻巧' }] }],
      question: 'What surprised the reviewer about the pan\'s weight?',
      options: ['A. It feels heavier than cast iron.', 'B. It is unexpectedly light to hold.', 'C. Its handle bends under heat.'],
      answer: 'B',
      paraphrasePair: ['surprisingly lightweight', 'unexpectedly light'],
      trapExplanation: 'Despite 后面的 hefty cast-iron 只是“看起来重”，真实结论是 surprisingly lightweight（B）！'
    },
    {
      id: 'd09',
      audioId: 'gym_d09',
      accentLabel: '澳音 · AU',
      trapCategory: '拼写与字母纠正（Spelling Trap）',
      scenario: '登记收件地址街道名',
      lines: [{ id: 'd09_1', speaker: 'Caller', voice: 'en-AU-NatashaNeural', text: 'I live at 24 Greystone Avenue—wait, people always spell it with an A, G-R-A-Y, but ours is definitely with an E: G-R-E-Y-S-T-O-N-E.', zh: '我住在 Greystone 大道 24 号——等等，大家总拿 A 拼成 G-R-A-Y，但我们街肯定是 E：G-R-E-Y-S-T-O-N-E。', tags: [{ phrase: 'G-R-A-Y', type: 'trap', note: '常见错误拼法' }, { phrase: 'G-R-E-Y-S-T-O-N-E', type: 'answer', note: '正确拼法' }] }],
      question: 'Which street spelling is correct?',
      options: ['A. Graystone Avenue', 'B. Greystone Avenue', 'C. Graysone Avenue'],
      answer: 'B',
      paraphrasePair: ['definitely with an E: G-R-E-Y-S-T-O-N-E', 'Greystone'],
      trapExplanation: '先说别人常拼错成 A，再强调 ours is definitely with an E，锁死 B！'
    },
    {
      id: 'd10',
      audioId: 'gym_d10',
      accentLabel: '美音 · US',
      trapCategory: '人群范围偷换（Scope Limit）',
      scenario: '大学图书馆通宵自习室权限',
      lines: [{ id: 'd10_1', speaker: 'Librarian', voice: 'en-US-JennyNeural', text: 'During exam fortnight, the ground-floor reading hall stays open 24 hours for every student, whereas the quiet rooftop rooms remain restricted to postgraduate researchers.', zh: '考试双周期间，一楼阅览大厅对全体学生 24 小时开放，而安静的屋顶自习室仍然仅限研究生科研人员使用。', tags: [{ phrase: 'ground-floor reading hall ... every student', type: 'trap', note: '一楼才对全体开放' }, { phrase: 'rooftop rooms remain restricted to postgraduate', type: 'answer', note: '屋顶仅限研究生' }] }],
      question: 'Who is allowed to use the quiet rooftop rooms during exams?',
      options: ['A. all undergraduate and graduate students', 'B. postgraduate researchers only', 'C. library staff only'],
      answer: 'B',
      paraphrasePair: ['restricted to postgraduate researchers', 'postgraduate researchers only'],
      trapExplanation: 'whereas 劈开两个地点：一楼归全体，屋顶自习室仅限研究生（B）！'
    },
    {
      id: 'd11',
      audioId: 'gym_d11',
      accentLabel: '英音 · UK',
      trapCategory: '地点搬迁（Venue Change）',
      scenario: '讲座临时更换教室通知',
      lines: [{ id: 'd11_1', speaker: 'Coordinator', voice: 'en-GB-SoniaNeural', text: 'Please note that Professor Shaw\'s lecture won\'t be in the Newton Theatre as printed on the poster because the projector broke—we\'ve shifted everyone across the courtyard to Room 204 in the Darwin Wing.', zh: '请注意，由于投影仪坏了，Shaw 教授的讲座不在海报印的牛顿礼堂——我们把大家挪到了庭院对面的达尔文楼 204 室。', tags: [{ phrase: 'won\'t be in the Newton Theatre', type: 'trap', note: '海报旧地点作废' }, { phrase: 'Room 204 in the Darwin Wing', type: 'answer', note: '新教室' }] }],
      question: 'Where will Professor Shaw\'s lecture actually take place?',
      options: ['A. Newton Theatre', 'B. Darwin Wing Room 204', 'C. The main courtyard'],
      answer: 'B',
      paraphrasePair: ['shifted everyone ... to Room 204 in the Darwin Wing', 'Darwin Wing Room 204'],
      trapExplanation: 'Newton Theatre 被 won\'t be 否定，courtyard 只是路过的庭院，最终地点是 B！'
    },
    {
      id: 'd12',
      audioId: 'gym_d12',
      accentLabel: '澳音 · AU',
      trapCategory: '数据归属错位（Stat Swap）',
      scenario: '环保问卷比例汇报',
      lines: [{ id: 'd12_1', speaker: 'Researcher', voice: 'en-AU-WilliamNeural', text: 'Eighty percent of respondents said they cared deeply about plastic waste, yet when we audited their actual shopping bags, only thirty-five percent brought reusable totes consistently.', zh: '80% 的受访者嘴上说非常关心塑料垃圾，但当我们抽查他们实际购物袋时，只有 35% 坚持自带环保袋。', tags: [{ phrase: 'Eighty percent ... said they cared', type: 'trap', note: '口头表态比例' }, { phrase: 'thirty-five percent brought reusable totes', type: 'answer', note: '实际行动比例' }] }],
      question: 'What percentage of shoppers consistently brought reusable bags in practice?',
      options: ['A. 80%', 'B. 65%', 'C. 35%'],
      answer: 'C',
      paraphrasePair: ['audited actual shopping bags ... 35%', 'in practice'],
      trapExplanation: '80% 是嘴上说关心，题干问 in practice（实际行动），精准锁定 35%（C）！'
    }
  ],

  /* ==================== 12 题 T/F/NG 极限辨析沙盒 ==================== */
  tfngArena: [
    {
      id: 'a01',
      topic: '比较级陷阱',
      passage: 'Both Singapore and Zurich have invested heavily in automated rail networks over the past twenty years.',
      statement: 'Singapore has spent more money on automated rail than Zurich over the past twenty years.',
      answer: 'NOT GIVEN',
      trapType: '强行比较（原文未比谁更多）',
      keyDiff: '原文说两地“都大量投资”，但从未比较谁花得更多！',
      explanation: '看到 Both A and B did X，题干硬写成 A did more than B → 既没法证明对也没法打脸 = 标准 NOT GIVEN！'
    },
    {
      id: 'a02',
      topic: '绝对词打脸',
      passage: 'In most cases, mild dehydration causes fatigue and poor concentration, though occasional individuals report headaches as their first symptom.',
      statement: 'Fatigue is always the first symptom experienced by dehydrated individuals.',
      answer: 'FALSE',
      trapType: '极端词 always 被反例打脸',
      keyDiff: '原文明确写了 occasional individuals report headaches as their first symptom！',
      explanation: '原文给出现成的反例（部分人首个症状是头痛），直接打脸题干的 always，选 FALSE！'
    },
    {
      id: 'a03',
      topic: '同义双保险',
      passage: 'Before the invention of synthetic dyes in 1856, vibrant purple fabrics were so costly that only royalty and the wealthiest nobles could afford them.',
      statement: 'Prior to 1856, ordinary citizens rarely had the financial means to buy purple cloth.',
      answer: 'TRUE',
      trapType: '等价同义改写',
      keyDiff: 'only royalty and wealthiest could afford ⇄ ordinary citizens rarely had the financial means',
      explanation: 'Before = Prior to；costly / only wealthiest could afford = 普通人几乎买不起，逻辑完全吻合，选 TRUE！'
    },
    {
      id: 'a04',
      topic: '常识脑补雷区',
      passage: 'After introducing free bus passes for pensioners in 2010, the city recorded a 22% increase in off-peak bus journeys.',
      statement: 'The free bus pass scheme led to a noticeable drop in traffic congestion across the city.',
      answer: 'NOT GIVEN',
      trapType: '现实合理但原文未提（脑补 NG）',
      keyDiff: '原文只提公交出行涨了 22%，压根没提道路拥堵（traffic congestion）降没降！',
      explanation: '哪怕你觉得“坐公交多了开车就少了”，卷宗里没写拥堵情况，一律判 NOT GIVEN！'
    },
    {
      id: 'a05',
      topic: '因果 vs 同时发生',
      passage: 'In 1995, wolves were reintroduced to Yellowstone Park, and during the same decade regional snowfall patterns shifted considerably.',
      statement: 'The reintroduction of wolves directly caused changes in Yellowstone\'s snowfall patterns.',
      answer: 'NOT GIVEN',
      trapType: '同时发生 ≠ 因果关系',
      keyDiff: '原文只说两件事在“同一个十年（during the same decade）”发生，并未说谁导致谁！',
      explanation: '剑雅最爱把“时间并列（A happened, and B happened）”改成“因果（A caused B）”，原文未提因果且未否定因果 = NOT GIVEN！'
    },
    {
      id: 'a06',
      topic: '时间线反转打脸',
      passage: 'Although historians long believed glassblowing began in Rome, archaeological finds in Jerusalem proved artisans were blowing glass tubes decades earlier.',
      statement: 'The earliest known evidence of glassblowing was discovered in Rome.',
      answer: 'FALSE',
      trapType: '旧认知被新证据推翻',
      keyDiff: '原文说耶路撒冷的发现比罗马早了几十年（decades earlier），直接推翻“最早在罗马”！',
      explanation: 'Although long believed 是旧误区，主句新证据打脸题干，明确选 FALSE！'
    },
    {
      id: 'a07',
      topic: '数量范围细微差',
      passage: 'Roughly one third of the ancient manuscripts recovered from the desert vault were written in Greek, while the remainder used Aramaic or Hebrew.',
      statement: 'More than half of the manuscripts found in the vault were written in Greek.',
      answer: 'FALSE',
      trapType: '数字比例直接矛盾',
      keyDiff: '三分之一（~33%）明确少于一半（>50%），数学上直接打脸！',
      explanation: '约 1/3 与“超过一半”构成直接数值冲突，选 FALSE！'
    },
    {
      id: 'a08',
      topic: '目的未提及',
      passage: 'Architects designed the library\'s overhanging roof using recycled copper sheets harvested from an old brewery.',
      statement: 'Recycled copper was chosen mainly because new copper sheets were unavailable at the time.',
      answer: 'NOT GIVEN',
      trapType: '无中生有“选择原因”',
      keyDiff: '原文只说了用了回收铜板（事实），根本没解释“为什么选它”！',
      explanation: '原文提了材料来源，但没提选择动机（是环保？省钱？还是买不到新铜？），纯属未提及 = NOT GIVEN！'
    },
    {
      id: 'a09',
      topic: '否定之否定',
      passage: 'Critics predicted that banning cars from the historic square would ruin local cafés, yet shopkeepers\' revenues actually climbed by 14% the following year.',
      statement: 'Predictions that the car ban would harm café earnings turned out to be incorrect.',
      answer: 'TRUE',
      trapType: '双重否定等价转换',
      keyDiff: 'revenues climbed 14%（反涨）⇄ predictions of harm were incorrect（悲观预测落空）',
      explanation: '理清正负号：预测会毁掉生意（-）→ 实际反涨（+）→ 说明预测错了（TRUE）！'
    },
    {
      id: 'a10',
      topic: '部分 vs 全部',
      passage: 'Some species of Arctic moss can resume photosynthesis after being frozen beneath glaciers for four hundred years.',
      statement: 'All Arctic plant species are capable of surviving centuries beneath glacial ice.',
      answer: 'FALSE',
      trapType: '以偏概全（Some moss ≠ All Arctic plants）',
      keyDiff: '把“某些苔藓”强行偷换成“所有北极植物（All）”——等等！小心：原文只说 some species can，有没有说“其余物种不能”？',
      explanation: '高阶辨析警报！这里原文其实写的是 Some species of Arctic moss can...；在真题里若原文只说 "some can" 而没明确说 "others cannot"，严格来说有时考 NOT GIVEN，但此处把 moss 扩成 All Arctic plant species 且剑雅常规把明确限定 some 改成全称 all 判 FALSE/过度概括——牢记：遇到 Some → All 先查原文有没有限定“仅少数能（only a few）”，若有则 100% FALSE！'
    },
    {
      id: 'a11',
      topic: '未来不确定性',
      passage: 'Scientists believe lab-grown coffee could eventually reduce tropical deforestation, though current production costs remain far too high for everyday supermarkets.',
      statement: 'Lab-grown coffee is already cheaper to manufacture than traditional farm-grown beans.',
      answer: 'FALSE',
      trapType: '现状成本直接反义',
      keyDiff: '原文说 current production costs remain far too high（目前极贵），直接打脸 already cheaper！',
      explanation: '盯住 current / already 现状对比，目前成本过高与“已经更便宜”直接冲突，选 FALSE！'
    },
    {
      id: 'a12',
      topic: '对象偷换',
      passage: 'During the 1960s, marine biologist Sylvia Earle led the first all-female aquanaut team to live underwater for two weeks inside the Tektite II habitat.',
      statement: 'Sylvia Earle was the engineer who designed the Tektite II underwater habitat.',
      answer: 'NOT GIVEN',
      trapType: '角色职责未提及（领队 ≠ 设计师）',
      keyDiff: '原文说她带领团队住在 Tektite II 里，压根没提谁设计的这个舱体！',
      explanation: '领队入住不等于她设计了它，也没说别人设计的，属于典型角色未提及 = NOT GIVEN！'
    }
  ],

  /* ==================== TAB 5: 听力混合题型模考（10 题） ==================== */
  listeningMock: {
    id: 'mock_l1',
    title: '听力混合题型限时冲刺 · 城市夜空天文馆升级项目',
    subtitle: '模拟真实考场混合题组：Q1–4 笔记填空 + Q5–7 单选题 + Q8–10 展区特色配对（共 10 题，建议 8 分钟）',
    durationMin: 8,
    audioId: 'mock_listening_1',
    accentLabel: '英音 + 澳音混合 · UK & AU',
    scenario: '场景：天文馆馆长（英音）与工程顾问（澳音）面向社区代表介绍天文馆翻新细节、开放政策与各展区亮点。',
    lines: [
      { id: 'ml_1', speaker: 'Director', voice: 'en-GB-SoniaNeural', text: 'Good evening everyone. Thank you for coming to the preview of our renovated Starlight Planetarium. Let me start with the practical visitor details before handing over to our engineer.', zh: '大家晚上好，感谢参加星光天文馆翻新预览会。在交给工程师前，我先介绍实用参观信息。', tags: [] },
      { id: 'ml_2', speaker: 'Director', voice: 'en-GB-SoniaNeural', text: 'We originally planned to reopen on 5th October, yet delays with the dome glass meant we had to push the public launch back to 18th October. To thank local residents for their patience, admission on opening weekend will be just £6—down from our standard adult ticket of £14.', zh: '我们原定 10 月 5 日重开，但穹顶玻璃延误迫使我们将公众开放日推迟至 10 月 18 日。为感谢当地居民耐心等待，开幕周末门票仅售 6 英镑——低于 14 镑的标准成人票。', tags: [{ phrase: '5th October', type: 'trap', note: '原定日期作废' }, { phrase: '18th October', type: 'answer', note: 'Q1 正解' }, { phrase: '£6', type: 'answer', note: 'Q2 正解（开幕周末价）' }, { phrase: '£14', type: 'trap', note: '平日标准价' }] },
      { id: 'ml_3', speaker: 'Director', voice: 'en-GB-SoniaNeural', text: 'For school parties, our upgraded observatory roof now holds up to 45 students at once, and we\'ve replaced the slippery stone steps with a heated ramp so visitors using wheelchairs can reach the telescopes safely.', zh: '对于学校团队，升级后的天文台屋顶现在一次可容纳多达 45 名学生，我们还用加热坡道替换了湿滑石阶，方便轮椅访客安全抵达望远镜区。', tags: [{ phrase: '45', type: 'answer', note: 'Q3 正解' }, { phrase: 'ramp', type: 'answer', note: 'Q4 正解' }] },
      { id: 'ml_4', speaker: 'Engineer', voice: 'en-AU-WilliamNeural', text: 'Thanks Claire. Now, people often ask why we chose a perforated aluminium screen for the main dome instead of traditional painted plaster. While plaster is cheaper to install, tiny holes in the aluminium allow loudspeakers hidden behind the dome to deliver crisp surround sound without echoes.', zh: '谢谢 Claire。大家常问为什么主穹顶选了穿孔铝幕而不是传统涂漆石膏。虽然石膏安装更便宜，但铝幕上的微孔能让藏在穹顶后面的扬声器传递清晰无回音的环绕声。', tags: [{ phrase: 'plaster is cheaper', type: 'trap', note: '排除低价' }, { phrase: 'crisp surround sound without echoes', type: 'answer', note: 'Q5 正解：声学效果' }] },
      { id: 'ml_5', speaker: 'Engineer', voice: 'en-AU-WilliamNeural', text: 'The trickiest phase of construction wasn\'t actually lifting the heavy roof panels—our crane crew handled that in one afternoon. What gave us real headaches was sealing underground water pipes that leaked whenever heavy rain hit the basement projector room.', zh: '施工最棘手的阶段其实不是吊装沉重屋顶板——吊车队一下午就搞定了。真正让我们头疼的是密封地下水管，以前一下大雨地下投影机房就漏水。', tags: [{ phrase: 'lifting the heavy roof panels', type: 'trap', note: '一下午搞定，非最难' }, { phrase: 'sealing underground water pipes that leaked', type: 'answer', note: 'Q6 正解：防渗水漏水' }] },
      { id: 'ml_6', speaker: 'Director', voice: 'en-GB-SoniaNeural', text: 'Looking ahead to next term, we\'d love to add a midnight astronomy sleepover for teenagers, though staffing rules mean that\'s still on hold. Our immediate priority starting next month is launching free livestreamed telescope sessions for rural primary schools.', zh: '展望下学期，我们很想为青少年增设午夜天文露营，但值班规定让这事仍搁置着。下月起我们的首要计划是为乡村小学推出免费线上望远镜直播课。', tags: [{ phrase: 'midnight astronomy sleepover', type: 'trap', note: '仍搁置' }, { phrase: 'free livestreamed telescope sessions for rural primary schools', type: 'answer', note: 'Q7 正解' }] },
      { id: 'ml_7', speaker: 'Director', voice: 'en-GB-SoniaNeural', text: 'Finally, let me highlight three themed zones. First, the Mars Habitat pod: instead of glass cases full of text panels, visitors actually step inside a dusty red airlock and feel simulated Martian wind and gravity controls.', zh: '最后重点介绍三个主题区。首先是火星栖息舱：这里没有塞满文字牌的玻璃展柜，游客真正走进红尘气闸舱，亲身体验模拟火星风与重力控制。', tags: [{ phrase: 'step inside ... feel simulated Martian wind', type: 'answer', note: 'Q8 正解：沉浸式互动体验' }] },
      { id: 'ml_8', speaker: 'Director', voice: 'en-GB-SoniaNeural', text: 'Second, the Heritage Gallery showcases brass telescopes crafted in 1790 that were donated by retired sea captains—all carefully conserved behind climate-controlled glass.', zh: '其次，遗产展厅陈列着 1790 年制造、由退休船长捐赠的黄铜望远镜——全部在恒温恒湿玻璃柜后精心保护。', tags: [{ phrase: 'brass telescopes crafted in 1790', type: 'answer', note: 'Q9 正解：珍稀古董仪器' }] },
      { id: 'ml_9', speaker: 'Director', voice: 'en-GB-SoniaNeural', text: 'And third, our Sky Terrace café has become everyone\'s favourite study spot—not because of fancy desserts, but because we kept the lighting ultra-dim and soundproofed the glass so students can read quietly while gazing over the harbour.', zh: '第三，天空露台咖啡厅成了大家最爱的自习点——不是因为精致甜点，而是我们保持了超低柔光并做了玻璃隔音，让学生可以一边俯瞰海港一边安静阅读。', tags: [{ phrase: 'read quietly', type: 'answer', note: 'Q10 正解：安静学习环境' }] }
    ],
    sections: [
      {
        title: 'Part A (Q1–Q4)：参观实用笔记填空',
        instruction: 'Write ONE WORD AND/OR A NUMBER for each answer.',
        questions: [
          { id: 'ml_q1', num: 1, type: 'text', maxWords: 2, typeTag: 'L1', typeName: '填空题', prompt: 'Revised public reopening date: __________ October', answer: '18th', acceptedAnswers: ['18', '18th'], evidenceLineId: 'ml_2', paraphrasePair: ['push the public launch back to 18th October', 'Revised reopening date'], trapType: '日期推迟修正陷阱', explanation: '5th October 是原计划，推迟后的新日期是 18th（题干已写 October，填 18 或 18th）。' },
          { id: 'ml_q2', num: 2, type: 'text', maxWords: 1, typeTag: 'L1', typeName: '填空题', prompt: 'Discounted ticket price on opening weekend: £ __________', answer: '6', acceptedAnswers: ['6', 'six'], evidenceLineId: 'ml_2', paraphrasePair: ['admission on opening weekend will be just £6', 'Discounted ticket price'], trapType: '多价格干扰（6 vs 14）', explanation: '£14 是常规成人价，开幕周末特惠价是 6。' },
          { id: 'ml_q3', num: 3, type: 'text', maxWords: 1, typeTag: 'L1', typeName: '填空题', prompt: 'Maximum capacity of rooftop observatory for school groups: __________ students', answer: '45', acceptedAnswers: ['45', 'forty-five'], evidenceLineId: 'ml_3', paraphrasePair: ['holds up to 45 students at once', 'Maximum capacity'], trapType: '同替定位（holds up to = Maximum capacity）', explanation: 'holds up to 45 students 直接对应最大容量 45。' },
          { id: 'ml_q4', num: 4, type: 'text', maxWords: 1, typeTag: 'L1', typeName: '填空题', prompt: 'Wheelchair access to telescopes is now provided via a heated __________.', answer: 'ramp', acceptedAnswers: ['ramp'], evidenceLineId: 'ml_3', paraphrasePair: ['replaced stone steps with a heated ramp', 'provided via a heated ____'], trapType: '空前已有形容词（勿抄 heated）', explanation: 'stone steps 已被替换掉，空前已有 heated，只填单数名词 ramp。' }
        ]
      },
      {
        title: 'Part B (Q5–Q7)：工程与规划单选题',
        instruction: 'Choose the correct letter, A, B or C.',
        questions: [
          { id: 'ml_q5', num: 5, type: 'radio', typeTag: 'L2', typeName: '单选题', prompt: 'Why did engineers select perforated aluminium for the main dome screen?', options: ['A. It cost significantly less than traditional plaster.', 'B. It produces clearer surround sound with fewer echoes.', 'C. It reflects sunlight more effectively during daytime shows.'], answer: 'B', evidenceLineId: 'ml_4', paraphrasePair: ['crisp surround sound without echoes', 'clearer surround sound with fewer echoes'], trapType: '对比转折（While plaster is cheaper...）', explanation: '便宜是石膏的优势（A 错），穿孔铝幕的优势在于隐藏音箱输出无回音环绕声（B）！' },
          { id: 'ml_q6', num: 6, type: 'radio', typeTag: 'L2', typeName: '单选题', prompt: 'What proved to be the most challenging aspect of the renovation?', options: ['A. lifting heavy roof panels into position', 'B. installing digital projectors inside the dome', 'C. waterproofing leaky underground pipes'], answer: 'C', evidenceLineId: 'ml_5', paraphrasePair: ['sealing underground water pipes that leaked', 'waterproofing leaky underground pipes'], trapType: '否定排除（wasn\'t actually lifting...）', explanation: '吊装屋顶一下午就搞定（排除 A），真正令人头疼的是地下漏水水管密封（C）！' },
          { id: 'ml_q7', num: 7, type: 'radio', typeTag: 'L2', typeName: '单选题', prompt: 'Which new educational programme will launch next month?', options: ['A. overnight astronomy sleepovers for teenagers', 'B. free online telescope broadcasts for rural schools', 'C. paid weekend engineering courses for adults'], answer: 'B', evidenceLineId: 'ml_6', paraphrasePair: ['free livestreamed telescope sessions for rural primary schools', 'free online telescope broadcasts for rural schools'], trapType: '虚拟搁置陷阱（on hold）', explanation: 'A 仍在 on hold 搁置中，下月立刻上线的是面向乡村小学的免费望远镜直播（B）！' }
        ]
      },
      {
        title: 'Part C (Q8–Q10)：三大展区亮点配对',
        instruction: 'Choose the main highlight (A–E) for each planetarium zone.',
        optionsBank: [
          { key: 'A', text: 'hands-on sensory simulation' },
          { key: 'B', text: 'award-winning gourmet desserts' },
          { key: 'C', text: 'rare eighteenth-century instruments' },
          { key: 'D', text: 'peaceful reading and study atmosphere' },
          { key: 'E', text: 'live astronomy lectures every hour' }
        ],
        questions: [
          { id: 'ml_q8', num: 8, type: 'select', typeTag: 'L5', typeName: '配对题', prompt: 'Mars Habitat Pod', options: ['A', 'B', 'C', 'D', 'E'], answer: 'A', evidenceLineId: 'ml_7', paraphrasePair: ['step inside ... feel simulated Martian wind', 'hands-on sensory simulation'], trapType: '抽象特征同替', explanation: '走进舱内亲身感受火星风与重力控制，精准对应 A（沉浸感官模拟）。' },
          { id: 'ml_q9', num: 9, type: 'select', typeTag: 'L5', typeName: '配对题', prompt: 'Heritage Gallery', options: ['A', 'B', 'C', 'D', 'E'], answer: 'C', evidenceLineId: 'ml_8', paraphrasePair: ['brass telescopes crafted in 1790', 'rare eighteenth-century instruments'], trapType: '年份转世纪同替（1790 → 18th century）', explanation: '雅思经典转换：1790 年 = eighteenth century（18世纪）！黄铜望远镜 = instruments（C）。' },
          { id: 'ml_q10', num: 10, type: 'select', typeTag: 'L5', typeName: '配对题', prompt: 'Sky Terrace Café', options: ['A', 'B', 'C', 'D', 'E'], answer: 'D', evidenceLineId: 'ml_9', paraphrasePair: ['not because of fancy desserts ... read quietly', 'peaceful reading and study atmosphere'], trapType: '否定排除干扰 B（not because of desserts）', explanation: '先否定精致甜点（B），后用隔音柔光、安静阅读锁死 D！' }
        ]
      }
    ]
  },

  /* ==================== TAB 5: 阅读混合题型模考（10 题） ==================== */
  readingMock: {
    id: 'mock_r1',
    title: 'The Hidden Economics of Urban Trees',
    subtitle: '仿真学术篇混合实战：Q1–4 判断题 + Q5–7 摘要填空 + Q8–9 学者配对 + Q10 单选（共 10 题，建议 15 分钟）',
    topic: '城市生态与经济学 · Urban Forestry & Economics',
    durationMin: 15,
    paragraphs: [
      {
        label: 'A',
        sentences: [
          { id: 'mr_s1', text: 'For most of the twentieth century, city budget officers categorized street trees strictly as cosmetic expenses—pleasant greenery to plant when tax revenues surged, and easy maintenance items to trim whenever funds grew tight.' },
          { id: 'mr_s2', text: 'That accounting mindset began shifting in the early 2000s after urban foresters started putting hard monetary figures on the hidden infrastructure services provided by mature canopies.' },
          { id: 'mr_s3', text: 'A landmark audit of five American cities led by Dr. Gregory McPherson concluded that for every dollar municipalities spent planting and pruning street trees, residents received between $1.37 and $3.09 in measurable annual returns.' }
        ]
      },
      {
        label: 'B',
        sentences: [
          { id: 'mr_s4', text: 'The largest direct saving comes from microclimate cooling. Concrete pavements and asphalt roads absorb solar radiation all afternoon, creating "urban heat islands" that stay up to 5°C hotter than surrounding farmland.' },
          { id: 'mr_s5', text: 'Shade trees planted along west-facing walls cut household air-conditioning demand by up to thirty percent, while their leaves also act like living sponges—intercepting millions of litres of storm rainwater before it overwhelms underground drains.' }
        ]
      },
      {
        label: 'C',
        sentences: [
          { id: 'mr_s6', text: 'Beyond energy and flood control, public-health epidemiologist Dr. Matilda van den Bosch has linked denser neighbourhood tree cover with lower rates of stress-related cardiovascular illness and faster hospital recovery.' },
          { id: 'mr_s7', text: 'Crucially, however, urban planner Dr. Clara Morales warns that poorly planned tree-planting campaigns often widen social inequality: when cities plant trees primarily in wealthy districts where homeowners request them, lower-income neighbourhoods remain trapped in hotter concrete corridors.' },
          { id: 'mr_s8', text: 'Even worse, planting a single ornamental species across every avenue invites catastrophic pest outbreaks, as North American towns learned painfully when Dutch elm disease wiped out entire boulevards in the 1960s.' }
        ]
      },
      {
        label: 'D',
        sentences: [
          { id: 'mr_s9', text: 'Modern cities are now redesigning streetscapes so trees actually survive past their vulnerable first five years. Instead of squeezing roots into tiny concrete pits, engineers in Stockholm construct underground beds of crushed granite mixed with biochar, giving roots both air pockets and structural support beneath heavy traffic.' },
          { id: 'mr_s10', text: 'Although such engineered soil trenches raise initial planting bills, city maintenance teams report that healthier trees live decades longer and rarely buckle adjacent pavements.' }
        ]
      }
    ],
    sections: [
      {
        title: 'Questions 1–4 · 判断题（TRUE / FALSE / NOT GIVEN）',
        instruction: 'Choose TRUE, FALSE, or NOT GIVEN based strictly on the passage.',
        questions: [
          { id: 'mr_q1', num: 1, type: 'tfng', typeTag: 'R1', typeName: '判断题', prompt: 'Throughout most of the twentieth century, city officials viewed street trees primarily as decorative costs rather than economic assets.', answer: 'TRUE', evidenceSentenceIds: ['mr_s1'], paraphrasePair: ['categorized street trees strictly as cosmetic expenses', 'viewed primarily as decorative costs'], trapType: '精准同义替换', explanation: 'A 段首句明确指出预算官员长期把行道树归类为“纯装饰性开销（cosmetic expenses）”，完全一致选 TRUE。' },
          { id: 'mr_q2', num: 2, type: 'tfng', typeTag: 'R1', typeName: '判断题', prompt: 'Dr. McPherson\'s five-city audit found that municipalities spent more money maintaining trees than the financial value the trees generated.', answer: 'FALSE', evidenceSentenceIds: ['mr_s3'], paraphrasePair: ['every $1 spent → $1.37 to $3.09 in annual returns', 'spent more than value generated（正反打脸！）'], trapType: '数值关系反转打脸', explanation: '每花 1 美元换回 1.37–3.09 美元回报，回报远大于投入！题干说反了，直接打脸选 FALSE！' },
          { id: 'mr_q3', num: 3, type: 'tfng', typeTag: 'R1', typeName: '判断题', prompt: 'Stockholm spent less money on its engineered soil beds than American cities spent on traditional concrete tree pits.', answer: 'NOT GIVEN', evidenceSentenceIds: ['mr_s9', 'mr_s10'], paraphrasePair: ['raise initial planting bills', 'less money than American cities（原文从未跨国比价！）'], trapType: '跨国强行比较（NG）', explanation: 'D 段只说斯德哥尔摩工程土床前期成本更高，全文压根没拿斯德哥尔摩和美国城市比具体花销，标准 NOT GIVEN！' },
          { id: 'mr_q4', num: 4, type: 'tfng', typeTag: 'R1', typeName: '判断题', prompt: 'Stockholm\'s underground granite-and-biochar beds help prevent tree roots from damaging nearby sidewalks.', answer: 'TRUE', evidenceSentenceIds: ['mr_s9', 'mr_s10'], paraphrasePair: ['rarely buckle adjacent pavements', 'prevent roots from damaging nearby sidewalks'], trapType: '动词同替（buckle pavements = damage sidewalks）', explanation: 'D 段末句明确写健康的树很少拱裂（buckle）邻近人行道（adjacent pavements = nearby sidewalks），选 TRUE！' }
        ]
      },
      {
        title: 'Questions 5–7 · 摘要填空（ONE WORD ONLY）',
        instruction: 'Complete the summary below. Choose ONE WORD ONLY from Paragraphs B & D.',
        questions: [
          { id: 'mr_q5', num: 5, type: 'text', maxWords: 1, typeTag: 'R4', typeName: '摘要填空', prompt: 'Trees positioned beside west-facing walls help reduce domestic __________ demand by up to 30%.', answer: 'air-conditioning', acceptedAnswers: ['air-conditioning', 'cooling'], evidenceSentenceIds: ['mr_s5'], paraphrasePair: ['cut household air-conditioning demand', 'reduce domestic ____ demand'], trapType: '连字符词算 1 词 + 同替定位', explanation: 'household = domestic；cut = reduce；连字符复合词 air-conditioning 算 ONE WORD！' },
          { id: 'mr_q6', num: 6, type: 'text', maxWords: 1, typeTag: 'R4', typeName: '摘要填空', prompt: 'Tree foliage catches huge quantities of storm rainwater before it floods underground __________.', answer: 'drains', acceptedAnswers: ['drains'], evidenceSentenceIds: ['mr_s5'], paraphrasePair: ['overwhelms underground drains', 'floods underground ____'], trapType: '复数名词原词搬运', explanation: 'leaves = foliage，intercepting = catches，overwhelms = floods，直接填复数 drains！' },
          { id: 'mr_q7', num: 7, type: 'text', maxWords: 1, typeTag: 'R4', typeName: '摘要填空', prompt: 'In Stockholm, engineers blend crushed __________ with biochar underground to support healthy root growth.', answer: 'granite', acceptedAnswers: ['granite'], evidenceSentenceIds: ['mr_s9'], paraphrasePair: ['crushed granite mixed with biochar', 'blend crushed ____ with biochar'], trapType: '空前已有 crushed 勿重复抄', explanation: 'mixed with = blend ... with，空前已有 crushed，精准填入 ONE WORD：granite。' }
        ]
      },
      {
        title: 'Questions 8–9 · 学者观点配对（Matching Researchers）',
        instruction: 'Match each statement with the correct researcher (A, B, or C).',
        wordBankTitle: '研究人员名单 (A–C)',
        wordBank: [
          { key: 'A', text: 'Dr. Gregory McPherson' },
          { key: 'B', text: 'Dr. Matilda van den Bosch' },
          { key: 'C', text: 'Dr. Clara Morales' }
        ],
        questions: [
          { id: 'mr_q8', num: 8, type: 'select', typeTag: 'R6', typeName: '人名配对', prompt: 'Tree-planting drives based solely on residents\' requests can worsen disparities between rich and poor areas.', options: ['A', 'B', 'C'], answer: 'C', evidenceSentenceIds: ['mr_s7'], paraphrasePair: ['widen social inequality ... wealthy districts where homeowners request them', 'worsen disparities between rich and poor areas'], trapType: '大写人名全篇圈扫', explanation: 'C 段第 2 句 Dr. Clara Morales 明确警告只按富裕社区房主申请种树会加剧社会不平等，选 C！' },
          { id: 'mr_q9', num: 9, type: 'select', typeTag: 'R6', typeName: '人名配对', prompt: 'Higher greenery levels in local areas correlate with improved heart health and quicker patient recovery.', options: ['A', 'B', 'C'], answer: 'B', evidenceSentenceIds: ['mr_s6'], paraphrasePair: ['lower rates of cardiovascular illness and faster hospital recovery', 'improved heart health and quicker recovery'], trapType: '医学词同替（cardiovascular = heart）', explanation: 'C 段首句流行病学家 Dr. Matilda van den Bosch 将树冠密度与心血管疾病减少及康复加快挂钩，选 B！' }
        ]
      },
      {
        title: 'Question 10 · 例子目的单选题（MCQ）',
        instruction: 'Choose the correct letter, A, B, C or D.',
        questions: [
          { id: 'mr_q10', num: 10, type: 'radio', typeTag: 'R5', typeName: '单选题', prompt: 'Why does the writer mention Dutch elm disease in Paragraph C?', options: ['A. To argue that ornamental trees should be banned in North America', 'B. To illustrate the danger of relying on a single tree species along city streets', 'C. To show that urban trees rarely survive for more than five years', 'D. To prove that pest outbreaks are more costly than urban heat islands'], answer: 'B', evidenceSentenceIds: ['mr_s8'], paraphrasePair: ['planting a single ornamental species ... invites catastrophic pest outbreaks', 'danger of relying on a single tree species'], trapType: '例子目的题（找前句主观点）', explanation: 'Dutch elm disease 紧跟在 planting a single ornamental species ... invites catastrophic pest outbreaks 之后，目的正是佐证单一树种种植的病虫害风险（B）！' }
        ]
      }
    ]
  }
};
