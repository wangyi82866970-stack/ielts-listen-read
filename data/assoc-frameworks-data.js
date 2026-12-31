/* IELTS Decode v2.5 · 词汇关联与同替脑 (Lexical Association & Paraphrase Radar)
 * 核心目标：训练考生在雅思听力与阅读全题型中，看到任意关键词 3 秒内触发多维联想与精准同替预判。
 * 包含两大核心框架：
 * 1. engines (7 大雅思万能联想与同替发射引擎：ae01–ae07)
 * 2. hubs (24 组高频雅思核心枢纽词多维辐射网：6 大常考域 × 4 组，hub01–hub24)
 */
window.IELTS_ASSOC_FRAMEWORKS = {
  /* ============================================================================
   * 1. engines — 7 Universal IELTS Paraphrase & Association Engines (ae01–ae07)
   * ============================================================================ */
  engines: [
    {
      id: 'ae01',
      num: 1,
      badge: '听读全题型 ★★★★★',
      title: '上下义「抽象 ↔ 具体」发射',
      enTitle: 'Abstract ↔ Concrete Ladder',
      mantra: '题干给大类，原文落实例；题干举单品，选项升大类！',
      plainExplain: '剑桥考官极少直接原词复读抽象总称词，最经典的做法是“降维拆解”：把题干里的上位大类词（如 transport、wildlife、facilities、weather）在录音或文章里拆成 1–3 个具体实物（ferries and trams、migratory seabirds、heated changing rooms）。反过来，在段落主旨题、配对题和选择题里，原文列举具体事物，正确选项则会将其“升维打包”回上位抽象词。',
      examTrigger: '审题时扫到宽泛的总称名词（cost、equipment、accommodation、diet、environment、recreation、media 等），3 秒内在脑中按场景弹出 3 个具体实物。',
      examples: [
        {
          skill: '听力',
          stemWord: 'financial support',
          disguisedAs: 'a council grant and an interest-free loan',
          snippet: '"We didn’t have to rely on personal savings—the museum qualified for a council grant alongside an interest-free loan to renovate the east wing."',
          why: '抽象大类 `financial support` 在录音中直接降维为两个具体资金形态（政府拨款 + 无息贷款），死等原词必然漏过答案窗。'
        },
        {
          skill: '听力',
          stemWord: 'severe weather',
          disguisedAs: 'gale-force winds and heavy frost',
          snippet: '"Harvesting was delayed for nearly three weeks after gale-force winds and heavy frost battered the highland orchards in late October."',
          why: '考官不会把 `severe weather` 挂在嘴边，而是直接甩出具体极端气象现象，听到 `winds / frost / flooding / drought` 要立刻向上归类。'
        },
        {
          skill: '阅读',
          stemWord: 'recreational facilities',
          disguisedAs: 'climbing walls, indoor cycling tracks and lakeside picnic decks',
          snippet: 'To attract weekend visitors, planners converted the disused dockyard into a leisure complex featuring climbing walls, indoor cycling tracks and lakeside picnic decks.',
          why: '文章罗列三个具体休闲设施，对应题干/选项高度浓缩的上位词 `recreational facilities`，这是段落配对与标题题的核心考点。'
        }
      ],
      microDrill: {
        q: '【3秒发射实战】听力 Part 1 题干出现 `dietary requirements`，录音中最可能如何降维改写？',
        options: [
          'A. The dining room opens from seven until nine each morning.',
          'B. Please let us know if any guest avoids gluten, nuts or dairy products.',
          'C. All produce on the menu is sourced from farms within twenty miles.'
        ],
        answerIndex: 1,
        why: '选 B。`dietary requirements`（饮食要求）属于抽象总称，在真实订餐/报名录音中几乎必被拆解为具体忌口食物（gluten、nuts、dairy、vegetarian 等）；A 说用餐时间，C 说食材产地。'
      }
    },
    {
      id: 'ae02',
      num: 2,
      badge: '听读全题型 ★★★★★',
      title: '词性变形「动名形副」变形记',
      enTitle: 'Word-Class Morphing',
      mantra: '剥掉词性外壳留词根，动名形副跨界认亲！',
      plainExplain: '为了避免“一眼原词照抄”，考官常保持核心词义不变，只改写句法外壳：把动词变成抽象名词短语（`criticise` → `voice criticism of`），把“副词 + 动词”改成“形容词 + 名词”（`expand rapidly` → `a rapid expansion`），或把名词拆成“形容词 + 不定式”（`lack of durability` → `not durable enough`）。只按固定词性搜词的人，即便看见同根词也会错过匹配。',
      examTrigger: '看到带常见词缀的实词（-tion / -ment / -ity / -ive / -ly / -ise）或关键动作动词时，立刻做“去皮留核”，把它的动、名、形、副家族同步点亮。',
      examples: [
        {
          skill: '阅读',
          stemWord: 'expanding rapidly (v. + adv.)',
          disguisedAs: 'a dramatic expansion (adj. + n.)',
          snippet: 'Following the opening of the coastal railway in 1882, the port underwent a dramatic expansion that reshaped local trade.',
          why: '题干用“动词+副词”描述动态变化，原文包装成“形容词+抽象名词”搭配虚义动词 `underwent`，内核完全等价。'
        },
        {
          skill: '听力',
          stemWord: 'criticised the proposal (v.)',
          disguisedAs: 'voiced sharp criticism of the scheme (n.)',
          snippet: '"Initially I expected residents to welcome the bypass, yet several parish councillors voiced sharp criticism of the scheme during the public forum."',
          why: 'Part 3/4 极爱把动词 `criticise` 改写成 `voice / face / draw criticism of`，耳朵抓住词根 `critic-` 就能瞬间锁定。'
        },
        {
          skill: '阅读',
          stemWord: 'lack of durability (n.)',
          disguisedAs: 'were not durable enough to withstand moisture (adj.)',
          snippet: 'Although early hemp-fibre panels were inexpensive to press, they were not durable enough to withstand prolonged dampness in coastal homes.',
          why: '名词短语 `lack of durability` 变形为否定形容词结构 `not durable enough`，叠加“名→形 + 词性重构”双重伪装。'
        }
      ],
      microDrill: {
        q: '【3秒发射实战】阅读题干：`The expedition failed because of inadequate preparation.` 原文哪句是标准的词性变形同替？',
        options: [
          'A. The explorers prepared detailed navigation charts months before departure.',
          'B. Funding for future polar preparations has risen sharply over the past decade.',
          'C. Because the crew was poorly prepared for sub-zero winds, the voyage had to be abandoned.'
        ],
        answerIndex: 2,
        why: '选 C。名词短语 `inadequate preparation` 精准变形为“副词 + 过去分词形容词” `poorly prepared`，`failed` 同步同替为 `had to be abandoned`。A、B 均含原词根但语义偏离。'
      }
    },
    {
      id: 'ae03',
      num: 3,
      badge: 'T/F/NG & 听力必考 ★★★★★',
      title: '正话反说 & 极性反转',
      enTitle: 'Antonym & Polarity Flip',
      mantra: '否定加反义等于肯定，听见 not / hardly 先算负负得正！',
      plainExplain: '雅思最高阶的隐形同替不是换近义词，而是“极性反转 + 否定外壳”：把 `rare` 改写成 `hardly ever observed`，把 `affordable` 说成 `doesn’t cost a fortune`，把 `compulsory` 换成 `cannot opt out of`，或把 `remained unchanged` 写成 `showed virtually no alteration`。一旦漏听/漏看半个否定词（rarely、seldom、fail to、free of、without），就会直接颠倒正误。',
      examTrigger: '题干出现带清晰正反极性的词（cheap、easy、rare、safe、permanent、compulsory、voluntary、ignore、prevent）时，立刻预热“否定词 + 反义词”表达。',
      examples: [
        {
          skill: '听力',
          stemWord: 'compulsory attendance',
          disguisedAs: 'cannot opt out of attending',
          snippet: '"The evening coding clinics are entirely optional, whereas the lab-safety induction is something first-year students simply cannot opt out of."',
          why: '考官先用 `optional` 制造对比铺垫，随后用 `cannot opt out of`（不能选择退出）负负得正，精准同替 `compulsory`（强制的）。'
        },
        {
          skill: '阅读',
          stemWord: 'remained unchanged',
          disguisedAs: 'showed virtually no alteration',
          snippet: 'Despite waves of industrial modernisation nearby, the village’s stone irrigation channels showed virtually no alteration across three centuries.',
          why: '肯定状态的 `remained unchanged` 与“否定限定 + 反义名词” `virtually no alteration` 形成完美极性等价。'
        },
        {
          skill: '听力',
          stemWord: 'affordable',
          disguisedAs: 'won’t break the bank / far from expensive',
          snippet: '"Most visitors assume the guided river tour is pricey, yet at twelve pounds for an afternoon it’s far from expensive—it certainly won’t break the bank."',
          why: '口语化听力场景中，`far from expensive` 和 `won’t break the bank` 是 `affordable / reasonable` 最地道的正话反说。'
        }
      ],
      microDrill: {
        q: '【3秒发射实战】阅读判断题：`The new water filter is completely maintenance-free.` 原文哪句能判定为 TRUE？',
        options: [
          'A. Once fitted, the cartridge requires no periodic servicing or part replacement.',
          'B. Technicians inspect the filter membrane at minimal cost every autumn.',
          'C. Earlier models broke down frequently because owners neglected routine maintenance.'
        ],
        answerIndex: 0,
        why: '选 A。`maintenance-free`（免维护）在原文通过极性反转写成 `requires no periodic servicing or part replacement`。B 仍需维护（哪怕便宜），C 讲的是旧型号。'
      }
    },
    {
      id: 'ae04',
      num: 4,
      badge: '地图&配对&填空 ★★★★☆',
      title: '同域场景关联网',
      enTitle: 'Semantic Field & Collocation Web',
      mantra: '一词拉出一片场，顺着场景搭配提前锁答案！',
      plainExplain: '地道语篇里的词汇按“语义场（Semantic Field）”抱团出现：看到 `archaeology` 就顺势牵出 `excavate、artefact、sediment、carbon dating`；看到 `urban congestion` 就预热 `commuter、peak hours、bottleneck、bypass`。哪怕原文词不是严格字典同义词，只要它在同一场景网络里承担对应功能，就能帮你在听到/读到前 1 秒提前定位答案窗口。',
      examTrigger: '浏览听力 Part 2/4 笔记大纲或阅读小标题后，先用标题里的 1–2 个领域词激活整张场景词网，预判空格附近必然现身的高频搭配。',
      examples: [
        {
          skill: '听力',
          stemWord: 'protect local wildlife',
          disguisedAs: 'install nesting boxes and fence off breeding grounds',
          snippet: '"Volunteers spent the spring installing wooden nesting boxes along the reedbeds and fencing off sensitive breeding grounds before the wading birds returned."',
          why: '虽然录音未提 `protect` 或 `wildlife`，但 `nesting boxes / breeding grounds / wading birds` 整片生态保护语义场瞬间坐实该选项。'
        },
        {
          skill: '阅读',
          stemWord: 'agricultural productivity',
          disguisedAs: 'higher cereal yields per hectare after crop rotation',
          snippet: 'Farmers who adopted leguminous crop rotation recorded substantially higher cereal yields per hectare without applying synthetic fertilisers.',
          why: '`cereal yields per hectare`（每公顷谷物单产）与 `crop rotation`（轮作）构成农业产出语义场，精准对应 `agricultural productivity`。'
        },
        {
          skill: '听力',
          stemWord: 'customer complaints',
          disguisedAs: 'callers frustrated by long queues and delayed refunds',
          snippet: '"When we audited the helpline logs, most callers were frustrated by twenty-minute queues and refunds that took over a month to arrive."',
          why: '客服场景词 `helpline / frustrated / queues / delayed refunds` 合力拼接出 `customer complaints` 的完整语义图景。'
        }
      ],
      microDrill: {
        q: '【3秒发射实战】听力 Part 4 笔记小标题为 `Acoustic challenges inside the concert hall`。录音中哪组同域词最可能紧挨着答案出现？',
        options: [
          'A. foyer seating, ticket refunds, interval refreshments',
          'B. echo, sound absorption, timber panels, resonance',
          'C. symphony conductor, composer biography, rehearsal dates'
        ],
        answerIndex: 1,
        why: '选 B。`acoustic`（声学的）直接激活建筑声学语义场：`echo`（回声）、`sound absorption`（吸音）、`timber panels`（木质吸音板）、`resonance`（共鸣）。A 属票务后勤，C 属乐团日程。'
      }
    },
    {
      id: 'ae05',
      num: 5,
      badge: '学术阅读&Part4 ★★★★★',
      title: '解释性绕口定义',
      enTitle: 'Definition & Circumlocution',
      mantra: '一个浓缩词拆成一句白话，一句长描述压缩成一个概念词！',
      plainExplain: '考官极爱玩“定义展开 ↔ 概念压缩”双向魔术：题干放一个高密度概念词（如 `perishable`、`anonymous`、`obsolete`、`nocturnal`），原文绝不直给，而是用一句通俗解释把它绕着说出来（`spoils quickly unless refrigerated`、`without putting their names on the form`）；反之，题干写一串通俗行为描述，原文可能浓缩成一个学术术语。',
      examTrigger: '在阅读摘要题、信息匹配题和听力 Part 3/4 选择题中，遇到高度概括的特征形容词或术语时，3 秒内把它翻译成“一句话通俗定义”。',
      examples: [
        {
          skill: '阅读',
          stemWord: 'perishable goods',
          disguisedAs: 'produce that spoils rapidly unless kept chilled',
          snippet: 'Before insulated railway wagons were introduced in the 1870s, dairy and soft fruit—produce that spoils rapidly unless kept chilled—rarely travelled beyond local markets.',
          why: '浓缩形容词 `perishable`（易腐败的）在文章中被拆解成完整功能定义 `spoils rapidly unless kept chilled`。'
        },
        {
          skill: '听力',
          stemWord: 'anonymous feedback',
          disguisedAs: 'submit comments without putting their names on the form',
          snippet: '"Employees tend to be far more candid when they can drop feedback cards into the box without putting their names on the form."',
          why: '`anonymous`（匿名的）在对话中绕口说成“不用在表上写名字”，抓动作本质就能一秒认出。'
        },
        {
          skill: '阅读',
          stemWord: 'sedentary lifestyle',
          disguisedAs: 'spending upwards of nine hours a day seated at desks or screens',
          snippet: 'Epidemiologists link rising metabolic disorders to urban office routines that involve spending upwards of nine hours a day seated at desks or screens.',
          why: '学术高频词 `sedentary`（久坐的）完全不现身，而是展开为日常久坐画面，考验考生能否瞬间“把长句压成概念”。'
        }
      ],
      microDrill: {
        q: '【3秒发射实战】阅读信息定位题要求找到提及 `obsolete technology` 的句子，以下哪句是精准的解释性绕口定义？',
        options: [
          'A. Engineers recently patented a lighter alloy for deep-sea tidal turbines.',
          'B. Automated assembly lines have doubled output while cutting defect rates.',
          'C. Several plants still rely on outdated machinery that manufacturers stopped supporting decades ago.'
        ],
        answerIndex: 2,
        why: '选 C。`obsolete`（过时淘汰的）被展开为 `outdated machinery that manufacturers stopped supporting decades ago`（几十年前厂家就已停服的过时机具）。A、B 均在讲前沿技术。'
      }
    },
    {
      id: 'ae06',
      num: 6,
      badge: '听读高频换算 ★★★★★',
      title: '数字、比例与时间刻度换算',
      enTitle: 'Numeric & Quantifier Mapping',
      mantra: '百分数变分数，年数变世纪，范围词秒变限定词！',
      plainExplain: '雅思极少老实复读同一种数值写法：题干给 `25%`，原文写 `a quarter` 或 `one in four`；题干写 `every two weeks`，音频说 `fortnightly`；题干写 `nearly half`，文章给 `47%`；题干写 `late 19th century`，文章写 `the 1880s`。同时，`majority / minority / peak / double / halve / exceed` 这类量化词是听力选择与阅读 T/F/NG 的头号换算靶点。',
      examTrigger: '扫到阿拉伯数字、年份、世纪、百分比、倍数、频率或程度词（most、few、almost、at least、more than）时，0.5 秒内完成“分数 ↔ 百分比 ↔ 近似词 ↔ 时间段”换算。',
      examples: [
        {
          skill: '听力',
          stemWord: 'every two weeks',
          disguisedAs: 'on a fortnightly basis',
          snippet: '"Garden waste bins aren’t collected weekly like general rubbish—our crews come round on a fortnightly basis every alternate Tuesday."',
          why: '英式雅思超高频词 `fortnightly`（每两周一次）和 `every alternate Tuesday`（隔周二）都是 `every two weeks` 的标准换算。'
        },
        {
          skill: '阅读',
          stemWord: 'roughly a third of respondents',
          disguisedAs: '32 per cent of those surveyed',
          snippet: 'Across the twelve participating cities, 32 per cent of those surveyed stated that they had shifted from car commuting to rail within the previous year.',
          why: '具体百分比 `32 per cent` 向上模糊换算为约数分数 `roughly a third`（大约三分之一），`respondents` 同替 `those surveyed`。'
        },
        {
          skill: '听力',
          stemWord: 'more than doubled',
          disguisedAs: 'rose from 140 to over 310',
          snippet: '"When the scholarship launched in 2019 we had 140 applicants; by 2024 that figure had climbed to over 310."',
          why: '录音只报起点和终点两个具体数（140 → 310+），考官在选项里直接帮你做心算汇总成 `more than doubled`（翻了一倍多）。'
        }
      ],
      microDrill: {
        q: '【3秒发射实战】阅读判断题：`A majority of the island’s coastal wetlands disappeared in the late twentieth century.` 原文哪句可判 TRUE？',
        options: [
          'A. Between 1975 and 1998, roughly 64% of the island’s tidal marshes were drained for port expansion.',
          'B. Almost 35% of the island’s coastal marshland was lost during the early 1900s.',
          'C. Conservationists restored more than half of the wetlands between 2005 and 2020.'
        ],
        answerIndex: 0,
        why: '选 A。三重数值刻度完美对齐：`A majority`（超过半数）⇄ `roughly 64%`；`late twentieth century`（20世纪末）⇄ `Between 1975 and 1998`；`disappeared` ⇄ `were drained`。B 比例与年代皆不符，C 为21世纪且方向相反。'
      }
    },
    {
      id: 'ae07',
      num: 7,
      badge: '因果&长难句 ★★★★☆',
      title: '隐性因果与主被动倒装',
      enTitle: 'Voice & Logic Reversal',
      mantra: '谁推谁倒过来写，因果藏在动词里，主动被动秒互换！',
      plainExplain: '考官改写逻辑句时最爱两招齐发：第一，把直白的 `because / so` 隐藏到学术因果动词里（`trigger、stem from、give rise to、account for、attribute to、in response to`）；第二，把施事者（因）与受事者（果）左右对调，主动翻被动、或把“A 导致 B”改成“B 归因于 A”。只认词面不辨箭头方向，极易掉进“因果倒置”的 FALSE 深坑。',
      examTrigger: '题目出现 because / lead to / result from / due to / responsible for / be caused by 时，先在脑中画清 `因 → 果` 箭头，读听时首要核对箭头有没有掉头！',
      examples: [
        {
          skill: '阅读',
          stemWord: 'Soil erosion was caused by overgrazing',
          disguisedAs: 'Excessive livestock grazing stripped away vegetation, triggering severe soil erosion',
          snippet: 'In the semi-arid plateau, excessive livestock grazing stripped away protective grass cover, triggering severe soil erosion during summer downpours.',
          why: '题干用被动句“果 + was caused by + 因”，原文翻为主动句“因 + triggering + 果”，语态倒转但 `过度放牧 → 水土流失` 箭头完全一致。'
        },
        {
          skill: '听力',
          stemWord: 'Low attendance was due to poor publicity',
          disguisedAs: 'barely anyone knew it was on, which accounts for the half-empty rooms',
          snippet: '"Honestly, the posters only went up two days beforehand so barely anyone knew the showcase was on, which accounts for the half-empty rooms."',
          why: '隐性因果短语 `accounts for`（解释了……的原因）把前因（宣传太晚）与后果（房间半空 = 出席率低）顺畅连接。'
        },
        {
          skill: '阅读',
          stemWord: 'New regulations forced airlines to cut noise',
          disguisedAs: 'Quieter aircraft engines were adopted in response to stricter municipal noise limits',
          snippet: 'Quieter turbofan engines were widely adopted across European fleets in response to stricter municipal noise limits introduced around major hubs.',
          why: '题干主动句“法规迫使航司降噪”倒装为被动句“静音引擎被采用 + in response to（为应对）+ 噪音限令”，因果方向分毫不差。'
        }
      ],
      microDrill: {
        q: '【3秒发射实战】原文：`The collapse of the regional timber trade stemmed from the rapid arrival of cheaper imported steel.` 以下哪句与原文因果方向完全一致（TRUE）？',
        options: [
          'A. The decline of regional timber exports caused overseas steel prices to drop sharply.',
          'B. An influx of lower-cost foreign steel brought about the downfall of the local timber industry.',
          'C. Local timber merchants imported steel to expand their trade volume.'
        ],
        answerIndex: 1,
        why: '选 B。原文 `A stemmed from B` 意为“B（廉价进口钢材涌入）→ A（本土木材贸易崩溃）”；B 句用 `brought about` 倒装为主动句“B 导致 A”，方向精准一致；A 属典型因果倒置陷阱。'
      }
    }
  ],

  /* ============================================================================
   * 2. hubs — 24 High-Frequency IELTS Hub Word Radiation Webs (hub01–hub24)
   *    6 Domains × 4 Hubs each
   * ============================================================================ */
  hubs: [
    /* --------------------------------------------------------------------------
     * Domain 1: 💰 钱与成本 (hub01–hub04)
     * -------------------------------------------------------------------------- */
    {
      id: 'hub01',
      domain: '💰 钱与成本',
      hubWord: 'financial / cost',
      zhCore: '财务与成本支出',
      examTip: '听读一见 financial / cost，立刻预热 budget、expenditure、fees 与“负担得起/吃紧”的正反表述，并警惕旧价炮灰。',
      audioText: 'Financial and cost: budget, expenditure, outlay, tuition fees, overheads, affordable, out of pocket.',
      rays: {
        synonyms: [
          'expense (开支费用)',
          'expenditure (经费支出)',
          'outlay (前期投入成本)',
          'monetary (货币/资金的)',
          'budgetary (预算层面的)'
        ],
        morphs: [
          'finance (v. 资助 / n. 财务)',
          'financial (adj. 财政的)',
          'financially (adv. 在经济上)',
          'costly (adj. 昂贵的)',
          'cost-effective (adj. 性价比高的)'
        ],
        concrete: [
          'tuition fees (学费)',
          'operating overheads (日常运营开支)',
          'utility bills (水电账单)',
          'maintenance charges (维护费)',
          'out-of-pocket expenses (个人自付费用)'
        ],
        flips: [
          'put a strain on the budget (让预算捉襟见肘)',
          'far from cheap to run (运营成本不菲)',
          'exceed what families can afford (超出家庭承受力)',
          'keep running costs down (压低日常开销)'
        ],
        traps: [
          'economic (经济的) ≠ economical (节俭省钱的) — 词形极近，含义截然不同！',
          'costly (昂贵的) ≠ cost-effective (划算的) — 看到 cost 切勿一律当“贵”！',
          'financial difficulty (财务吃紧) ≠ bankrupt (彻底破产) — T/F/NG 程度偷换雷区！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'Main reason the club moved venue: high maintenance costs',
          audio: '"We loved the old riverside hall, honestly, but the winter heating bills and general maintenance overheads simply became too much for our annual budget."',
          bridge: 'high maintenance costs ⇄ maintenance overheads became too much for our budget'
        },
        reading: {
          stem: 'Early solar panels failed to spread widely because of their prohibitive financial cost.',
          passage: 'Although the photovoltaic cells performed reliably in space missions, their steep manufacturing outlay put them well beyond the reach of ordinary homeowners.',
          bridge: 'prohibitive financial cost ⇄ steep manufacturing outlay beyond the reach of homeowners'
        }
      }
    },
    {
      id: 'hub02',
      domain: '💰 钱与成本',
      hubWord: 'profit / value',
      zhCore: '利润、收益与价值',
      examTip: '遇 profit / value 先分清“真金白银的净利”还是“广义社会/文化价值”，同时提防把 revenue（总营收）偷换成 profit（纯利）。',
      audioText: 'Profit and value: revenue, return, profit margin, commercial viability, invaluable, break even.',
      rays: {
        synonyms: [
          'revenue (总营收)',
          'return (投资回报)',
          'yield (产出收益)',
          'worth (价值)',
          'merit (优点/价值所在)'
        ],
        morphs: [
          'profit (v. 获利 / n. 利润)',
          'profitable (adj. 盈利的)',
          'profitability (n. 盈利能力)',
          'evaluate (v. 评估价值)',
          'invaluable (adj. 极为宝贵的)'
        ],
        concrete: [
          'net earnings (净利润)',
          'profit margin (利润率)',
          'resale value (转售价值)',
          'box-office takings (票房收入)',
          'commercial viability (商业可行性)'
        ],
        flips: [
          'break even (收支相抵、不赚不赔)',
          'operate at a loss (亏损运营)',
          'pay for itself within two years (两年内收回成本)',
          'worth every penny (物超所值)'
        ],
        traps: [
          'invaluable / priceless (无价之宝，极珍贵) ≠ valueless / worthless (一文不值) — 否定前缀头号陷阱！',
          'revenue / turnover (未扣成本的总营收) ≠ profit (扣除成本后的净利润) — 商科阅读常考概念偷换！',
          'benefit (广义益处，如健康/环保) ≠ financial profit (纯金钱收益) — 听力选择高频干扰！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'How did the café perform in its first year? — It made no profit.',
          audio: '"Customer numbers looked encouraging from day one, yet once rent and staff wages were deducted we only managed to break even across the first twelve months."',
          bridge: 'made no profit ⇄ only managed to break even'
        },
        reading: {
          stem: 'The archive proved extremely valuable to climate historians.',
          passage: 'Centuries of harbourmasters’ daily weather logs have furnished researchers with an invaluable baseline for reconstructing North Sea storm patterns.',
          bridge: 'extremely valuable ⇄ invaluable baseline'
        }
      }
    },
    {
      id: 'hub03',
      domain: '💰 钱与成本',
      hubWord: 'free / discount',
      zhCore: '免费、折扣与减免',
      examTip: '听力 Part 1/2 只要问价格或优惠，立刻紧盯 complimentary、waived、concession 及“票价已含/免收”类正话反说。',
      audioText: 'Free and discount: complimentary, waived, student concession, subsidised, no extra charge, reduced rate.',
      rays: {
        synonyms: [
          'complimentary (免费赠送的)',
          'waived (免除的)',
          'concession (优惠票价)',
          'reduction (降价减免)',
          'subsidised (受补贴优惠的)'
        ],
        morphs: [
          'discount (n. 折扣 / v. 打折；不予采信)',
          'discounted (adj. 打折后的)',
          'free of charge (adv./adj. 免费)',
          'exempt (adj. 豁免的 / v. 免除)',
          'exemption (n. 费用豁免)'
        ],
        concrete: [
          'student concession (学生优惠票)',
          'early-bird rate (早鸟价)',
          'two-for-one voucher (买一送一券)',
          'free admission (免费入场)',
          'membership perk (会员免费福利)'
        ],
        flips: [
          'at no extra charge (不另收费)',
          'included in the registration fee (报名费已含)',
          'won’t cost you a penny (分文不收)',
          'knock twenty per cent off the standard price (标准价直降两成)'
        ],
        traps: [
          'complimentary (免费的/赞美的) ≠ complementary (互补的) — 同音近形词，切勿看错写错！',
          'discount 作动词在学术阅读中常意为“忽视/不采信某观点” (discount the theory)，并非“打折”！',
          'subsidised / reduced fee (减价补贴) ≠ completely free (全免) — Part 1 缴费题高频误判点！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'Parking for workshop participants is free.',
          audio: '"Normally the multi-storey car park charges four pounds an hour, though if you bring your badge to reception the attendant will waive the fee completely."',
          bridge: 'is free ⇄ waive the fee completely'
        },
        reading: {
          stem: 'Local residents receive a discount on ferry tickets.',
          passage: 'Islanders holding a council residency pass travel on a subsidised fare set at roughly half the standard tourist tariff.',
          bridge: 'receive a discount ⇄ travel on a subsidised fare at roughly half the tariff'
        }
      }
    },
    {
      id: 'hub04',
      domain: '💰 钱与成本',
      hubWord: 'invest / fund',
      zhCore: '投资、拨款与筹资',
      examTip: '看到 invest / fund 马上分清“资金来源（政府拨款/企业赞助/众筹）”以及“是否需要偿还（grant vs loan）”。',
      audioText: 'Invest and fund: sponsor, allocate, research grant, venture capital, public subsidy, secure backing.',
      rays: {
        synonyms: [
          'sponsor (赞助出资)',
          'finance (提供资金)',
          'subsidise (财政补贴)',
          'back (资金支持)',
          'allocate (划拨款项)'
        ],
        morphs: [
          'invest (v. 投资/投入)',
          'investment (n. 投资额)',
          'investor (n. 投资者)',
          'funding (n. 专项资金)',
          'fundraising (n. 筹款活动)'
        ],
        concrete: [
          'research grant (科研拨款)',
          'venture capital (风险投资)',
          'charitable donation (慈善捐款)',
          'crowdfunding campaign (众筹活动)',
          'government subsidy (政府补贴)'
        ],
        flips: [
          'pour money into (大力砸钱投入)',
          'foot the bill (承担全部费用)',
          'secure financial backing from (获得……资金支持)',
          'run short of capital (缺乏运转资金)'
        ],
        traps: [
          'fund (资助/资金) ≠ found (建立/创立，过去式 founded) — 阅读定位差一字母意思全变！',
          'grant (无需偿还的拨款) ≠ loan (必须偿还的贷款) — 听力 Part 1/3 资金题最常偷换！',
          'invest time / effort (投入时间精力) ≠ invest money (金钱注资) — 务必核对宾语性质！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'Who funded the coastal footpath repairs?',
          audio: '"The town council couldn’t stretch its budget that far, so two local ferry operators stepped in to foot the bill for the stonework."',
          bridge: 'funded the repairs ⇄ stepped in to foot the bill'
        },
        reading: {
          stem: 'Private investors were initially reluctant to fund deep-geothermal drilling.',
          passage: 'Because exploratory boreholes carried a high failure rate, commercial backers hesitated to commit capital until public agencies underwrote the early trials.',
          bridge: 'Private investors reluctant to fund ⇄ commercial backers hesitated to commit capital'
        }
      }
    },

    /* --------------------------------------------------------------------------
     * Domain 2: ⏱️ 时间与变化 (hub05–hub08)
     * -------------------------------------------------------------------------- */
    {
      id: 'hub05',
      domain: '⏱️ 时间与变化',
      hubWord: 'decline / decrease',
      zhCore: '下降、萎缩与衰退',
      examTip: '见到 decline / decrease 立刻联想到 drop、dwindle、shrink 与“减半/创低”，同时先确认 decline 不是“礼貌拒绝”。',
      audioText: 'Decline and decrease: drop, plummet, dwindle, shrink, deteriorate, downward trend, slump.',
      rays: {
        synonyms: [
          'drop (下跌)',
          'plummet (暴跌)',
          'dwindle (日渐减少)',
          'shrink (缩水缩小)',
          'deteriorate (恶化衰退)'
        ],
        morphs: [
          'decline (v./n. 下降；婉拒)',
          'declining (adj. 下滑的)',
          'decrease (v./n. 减少)',
          'reduction (n. 削减量)',
          'diminished (adj. 削弱的)'
        ],
        concrete: [
          'falling birth rates (下滑的出生率)',
          'shrinking habitats (萎缩的栖息地)',
          'a slump in sales (销量低迷)',
          'depleted fish stocks (枯竭的鱼群)',
          'budget cuts (预算削减)'
        ],
        flips: [
          'cut in half (减半)',
          'nowhere near as high as before (远不如从前高)',
          'on a downward trajectory (呈下行轨迹)',
          'hit an all-time low (跌至历史谷底)'
        ],
        traps: [
          'decline 在对话与学术文中常作“礼貌拒绝” (= refuse，如 declined the invitation)，并非“数字下降”！',
          'slow down / level off (增速放缓/趋平) ≠ decline (总量绝对下跌) — 趋势类题高频误区！',
          'reduce (减少一部分) ≠ eliminate / eradicate (清零彻底消除) — 程度绝对化陷阱！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'Why has insect diversity decreased in the meadow?',
          audio: '"Over the past twenty years, pollinator numbers have dwindled sharply because hedgerows were cleared to widen the access tracks."',
          bridge: 'decreased ⇄ dwindled sharply'
        },
        reading: {
          stem: 'Newspaper circulation declined steadily throughout the 2000s.',
          passage: 'As free digital portals drew readers away, print dailies experienced a sustained downward slide in paid copies from 2001 onwards.',
          bridge: 'declined steadily ⇄ sustained downward slide'
        }
      }
    },
    {
      id: 'hub06',
      domain: '⏱️ 时间与变化',
      hubWord: 'grow / expand',
      zhCore: '增长、扩张与激增',
      examTip: '遇 grow / expand 马上分清“缓升（steady rise）”还是“暴涨（surge / boom）”，并把具体翻倍数字心算成增长表达。',
      audioText: 'Grow and expand: surge, escalate, proliferate, boost, urban sprawl, boom, multiply.',
      rays: {
        synonyms: [
          'surge (激增)',
          'escalate (持续攀升)',
          'proliferate (大量涌现/繁殖)',
          'boost (大幅推高)',
          'broaden (拓宽扩大)'
        ],
        morphs: [
          'grow (v. 增长/变得)',
          'growth (n. 增长)',
          'expand (v. 扩张)',
          'expansion (n. 扩建/扩张)',
          'expansive (adj. 广阔的)'
        ],
        concrete: [
          'urban sprawl (城市无序蔓延)',
          'a boom in eco-tourism (生态游井喷)',
          'doubled passenger capacity (翻倍客运量)',
          'soaring property prices (飙升房价)',
          'extended opening hours (延长开放时段)'
        ],
        flips: [
          'climb sharply (急剧攀升)',
          'multiply threefold (增至三倍)',
          'spread far beyond its original boundary (远超原有边界)',
          'show no sign of slowing down (毫无放缓迹象)'
        ],
        traps: [
          'expand (扩大/扩张) ≠ expend (消耗/花费，名词 expenditure) — 仅差一个元音，意思完全相反！',
          'grow + adj. (如 grow sceptical = 逐渐变得怀疑) 是系动词“变得”，并非“数量上升”！',
          'modest growth (温和微增) ≠ dramatic surge (剧烈暴涨) — 程度修饰词不匹配即判 FALSE！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'The library plans to expand its children’s section next spring.',
          audio: '"Because weekend story sessions are always packed out, the trustees approved knocking through the rear wall to double the floor space for young readers."',
          bridge: 'expand its children’s section ⇄ double the floor space for young readers'
        },
        reading: {
          stem: 'Online courses have grown rapidly among working adults.',
          passage: 'Part-time enrolment in accredited web-based modules has proliferated across mid-career professionals seeking flexible upskilling.',
          bridge: 'grown rapidly ⇄ proliferated'
        }
      }
    },
    {
      id: 'hub07',
      domain: '⏱️ 时间与变化',
      hubWord: 'speed / delay',
      zhCore: '速度、快慢与延期',
      examTip: '听力 Part 1/2 听见推迟信号（put off / held up / behind schedule）立刻区分“改期（delay）”与“取消（cancel）”。',
      audioText: 'Speed and delay: accelerate, prompt, postpone, stall, sluggish, behind schedule, backlog.',
      rays: {
        synonyms: [
          'accelerate (加速)',
          'prompt (迅速及时的)',
          'postpone (推迟延期)',
          'stall (停滞卡壳)',
          'sluggish (缓慢迟钝的)'
        ],
        morphs: [
          'speed up (v. 提速)',
          'speedy (adj. 迅速的)',
          'rapidly (adv. 快速地)',
          'delay (v./n. 延误)',
          'delayed (adj. 延迟的)'
        ],
        concrete: [
          'backlog of applications (积压申请)',
          'missed deadline (逾期截止日)',
          'express courier (特快专递)',
          'held up by roadworks (因修路受阻)',
          'overnight turnaround (一夜交付)'
        ],
        flips: [
          'put off until autumn (推迟到秋季)',
          'run behind schedule (进度落后)',
          'cut processing times in half (处理耗时减半)',
          'take far longer than anticipated (耗时远超预期)'
        ],
        traps: [
          'postpone / delay (延期，之后仍会进行) ≠ cancel (彻底取消) — 听力 Part 1/2 经典陷阱！',
          'fast 在医学/营养阅读中常作“禁食” (intermittent fasting)，千万别一律理解成“快”！',
          'temporary hold-up (暂时搁置) ≠ permanent halt (永久叫停) — 判断题必查时间限定！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'The opening of the new footbridge has been delayed.',
          audio: '"We originally promised ribbons would be cut in June, yet supply-chain hold-ups for the steel cables mean we’ve had to push the launch back to September."',
          bridge: 'has been delayed ⇄ push the launch back to September'
        },
        reading: {
          stem: 'Automated sorting systems greatly increased the speed of postal delivery.',
          passage: 'Optical address scanners enabled regional hubs to process letters in a fraction of the time required by manual clerks.',
          bridge: 'greatly increased the speed ⇄ process in a fraction of the time'
        }
      }
    },
    {
      id: 'hub08',
      domain: '⏱️ 时间与变化',
      hubWord: 'ancient / origin',
      zhCore: '古老、起源与早期',
      examTip: '历史与考古篇见 ancient / origin，立刻联动 dating back to、trace its roots、earliest surviving record，并辨清“原产地”与“流行地”。',
      audioText: 'Ancient and origin: primitive, prehistoric, inception, antiquity, originate, ancestral, trace back.',
      rays: {
        synonyms: [
          'primitive (原始早期的)',
          'prehistoric (史前的)',
          'root (根源)',
          'inception (创立伊始)',
          'antiquity (古代时期)'
        ],
        morphs: [
          'origin (n. 起源)',
          'originate (v. 源于)',
          'original (adj. 最初的；独创的)',
          'originally (adv. 起初)',
          'ancestral (adj. 祖先的)'
        ],
        concrete: [
          'Bronze Age settlement (青铜时代聚落)',
          'fossilised remains (化石遗骸)',
          'centuries-old manuscript (百年古手稿)',
          'early pioneers (早期先驱)',
          'dating back to 3000 BCE (追溯至公元前3000年)'
        ],
        flips: [
          'trace its roots back to (追根溯源至)',
          'long before modern times (远在现代以前)',
          'the earliest surviving record of (现存最早的记录)',
          'first emerged along the river valley (最早萌芽于河谷地带)'
        ],
        traps: [
          'original 一词两义：“最初的/原本的” vs “独创的/新颖的” — 阅读配对题极易看串义项！',
          'ancient (年代久远) ≠ crude / inferior (粗糙落后) — 雅思考古文常反套路赞叹古代工艺精妙！',
          'originate in A (发源于A地) ≠ first commercialised in B (最早在B地商用) — Passage 1 高频偷换！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'The lecturer explains the ancient origins of glassblowing.',
          audio: '"While Venetian workshops made crystal famous during the Renaissance, archaeologists trace the earliest blown vessels back to Syrian artisans in the first century BCE."',
          bridge: 'ancient origins ⇄ trace the earliest vessels back to the first century BCE'
        },
        reading: {
          stem: 'Modern chess has its origins in an early Indian strategy game.',
          passage: 'Historians generally agree that the rules of contemporary chess evolved from chaturanga, a sixth-century board game that first emerged in northern India.',
          bridge: 'has its origins in ⇄ evolved from ... first emerged in'
        }
      }
    },

    /* --------------------------------------------------------------------------
     * Domain 3: 🧪 科研与证据 (hub09–hub12)
     * -------------------------------------------------------------------------- */
    {
      id: 'hub09',
      domain: '🧪 科研与证据',
      hubWord: 'evidence / prove',
      zhCore: '证据、证实与支撑',
      examTip: '学术阅读与 Part 4 遇 evidence / prove，第一反应核对证据强度：是“初步暗示（suggest）”还是“铁证坐实（conclusively confirm）”？',
      audioText: 'Evidence and prove: proof, indication, verify, confirm, corroborate, laboratory findings, back up.',
      rays: {
        synonyms: [
          'proof (确凿证明)',
          'indication (迹象表明)',
          'verify (查证核实)',
          'confirm (确认证实)',
          'corroborate (旁证佐证)'
        ],
        morphs: [
          'evidence (n. 证据，不可数)',
          'evident (adj. 显而易见的)',
          'evidently (adv. 显然)',
          'prove (v. 证明；结果呈现为)',
          'proven (adj. 经过证实的)'
        ],
        concrete: [
          'laboratory findings (实验室结果)',
          'fossil record (化石记录)',
          'clinical trial data (临床试验数据)',
          'eyewitness accounts (目击证词)',
          'isotope analysis (同位素分析)'
        ],
        flips: [
          'back up the hypothesis (支撑该假说)',
          'leave little room for doubt (几乎无可置疑)',
          'lend weight to the argument (为论点增添说服力)',
          'rest on shaky grounds (依据薄弱站不住脚)'
        ],
        traps: [
          'preliminary evidence / suggest (初步线索/提示) ≠ conclusive proof (确凿定论) — Y/N/NG 必杀坑！',
          'evidence 是不可数名词，听力填空绝不能自作聪明加 s 写成 evidences！',
          'prove + adj. (如 prove ineffective = 事实证明无效) 表示“结果表现”，并非“拿证据证明”！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'What proved that early settlers traded with coastal tribes?',
          audio: '"Finding marine shells fifty miles inland backed up our hunch that these highland communities were bartering regularly with fishermen along the bay."',
          bridge: 'proved ⇄ backed up our hunch'
        },
        reading: {
          stem: 'Excavations provided clear evidence of year-round habitation.',
          passage: 'Storage pits packed with winter grain, together with repaired hearth stones, confirmed that families occupied the hilltop settlement throughout every season.',
          bridge: 'provided clear evidence of ⇄ confirmed that'
        }
      }
    },
    {
      id: 'hub10',
      domain: '🧪 科研与证据',
      hubWord: 'method / approach',
      zhCore: '方法、途径与策略',
      examTip: '看到 method / approach 立刻降维联想具体科研或工作手段（survey、interview、trial、protocol），并留意是否“尚未实施”。',
      audioText: 'Method and approach: technique, strategy, procedure, methodology, fieldwork, double-blind trial, protocol.',
      rays: {
        synonyms: [
          'technique (技术手法)',
          'strategy (策略方案)',
          'procedure (操作步骤)',
          'mechanism (运行机制)',
          'tactic (具体手段)'
        ],
        morphs: [
          'method (n. 方法)',
          'methodical (adj. 有条理的)',
          'methodology (n. 方法论)',
          'approach (n. 方式 / v. 接近；处理)',
          'systematic (adj. 系统的)'
        ],
        concrete: [
          'fieldwork observation (田野观察)',
          'double-blind trial (双盲试验)',
          'online questionnaire (线上问卷)',
          'trial and error (试错法)',
          'step-by-step protocol (分步操作规程)'
        ],
        flips: [
          'a fresh way of tackling the problem (破解难题的新路子)',
          'how researchers went about collecting samples (研究者采集样本的做法)',
          'depart from conventional practice (跳出传统惯例)',
          'put a standardised system in place (建立标准化流程)'
        ],
        traps: [
          'approach 作动词常表空间或时间“临近” (approaching the deadline)，不要一见就当“方法”！',
          'means (单复数同形，“手段/方法”) ≠ mean (算术平均值 / 吝啬刻薄的)！',
          'proposed approach (刚提议的设想) ≠ established method (已广泛验证的成熟方法) — 核对状态！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'Which research method do the students decide to drop?',
          audio: '"Sending out a printed questionnaire sounded tidy at first, yet return rates are dismal—we’d be far better off running short face-to-face interviews instead."',
          bridge: 'research method ⇄ printed questionnaire / face-to-face interviews'
        },
        reading: {
          stem: 'The architect adopted an unconventional approach to cooling the building.',
          passage: 'Rather than installing mechanical air-conditioning, Pearce modelled the office’s ventilation shafts on self-cooling termite mounds.',
          bridge: 'adopted an unconventional approach to cooling ⇄ modelled ventilation shafts on termite mounds rather than air-conditioning'
        }
      }
    },
    {
      id: 'hub11',
      domain: '🧪 科研与证据',
      hubWord: 'cause / trigger',
      zhCore: '原因、诱因与导致',
      examTip: '一见 cause / trigger 立刻画清 `因 → 果` 箭头，严防把“相关性（correlation）”偷换成“因果性”，或把主客方向颠倒。',
      audioText: 'Cause and trigger: spark, prompt, induce, culprit, stem from, give rise to, account for.',
      rays: {
        synonyms: [
          'spark (引爆引发)',
          'prompt (促使触发)',
          'generate (产生造成)',
          'induce (诱发引起)',
          'culprit (罪魁祸首)'
        ],
        morphs: [
          'cause (v. 导致 / n. 原因；公益事业)',
          'causal (adj. 因果关系的)',
          'causation (n. 因果作用)',
          'trigger (v. 触发 / n. 导火索)',
          'contributing factor (n. 诱因)'
        ],
        concrete: [
          'root cause (根本症结)',
          'domino effect (连锁多米诺反应)',
          'genetic predisposition (遗传易感性)',
          'human intervention (人为干扰)',
          'catalyst for reform (变革催化剂)'
        ],
        flips: [
          'give rise to (引发带来)',
          'stem from / arise from (源自于……)',
          'account for (解释了……的成因)',
          'be directly responsible for (对……负直接责任)'
        ],
        traps: [
          'correlation / association (两件事同步变化) ≠ causation (甲导致乙) — 雅思学术阅读头号逻辑雷区！',
          'cause 作名词在慈善/社区场景中常指“正义事业” (raise money for a good cause)，并非“原因”！',
          '因果倒置：`A stems from B` 是“B 导致 A”，粗心顺读极易反向误判！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'What triggered the sudden decline in local bee colonies?',
          audio: '"People immediately blamed cold springs, though lab tests pointed to a newly sprayed orchard pesticide as the real culprit behind the colony collapse."',
          bridge: 'triggered ⇄ the real culprit behind'
        },
        reading: {
          stem: 'Sleep deprivation can cause impaired decision-making.',
          passage: 'Chronic lack of restorative rest disrupts prefrontal cortex activity, giving rise to slower judgement and higher error rates under pressure.',
          bridge: 'can cause impaired decision-making ⇄ giving rise to slower judgement and higher error rates'
        }
      }
    },
    {
      id: 'hub12',
      domain: '🧪 科研与证据',
      hubWord: 'reliable / accurate',
      zhCore: '可靠、精准与可信',
      examTip: '遇 reliable / accurate 马上联动 precise、consistent、reproducible 与“无误差/经得起审查”，同时警惕 credible 近形词家族。',
      audioText: 'Reliable and accurate: precise, dependable, trustworthy, consistent, rigorous, calibrated, verifiable.',
      rays: {
        synonyms: [
          'precise (精确严谨的)',
          'dependable (值得信赖的)',
          'trustworthy (可靠的)',
          'consistent (稳定一致的)',
          'rigorous (严密严谨的)'
        ],
        morphs: [
          'rely on (v. 依赖)',
          'reliable (adj. 可靠的)',
          'reliability (n. 可靠度)',
          'accurate (adj. 准确的)',
          'accuracy (n. 精确度)'
        ],
        concrete: [
          'calibrated instruments (校准后的仪器)',
          'peer-reviewed journal (同行评审期刊)',
          'reproducible results (可复现的实验结果)',
          'narrow margin of error (极小误差范围)',
          'verified measurements (经核验的读数)'
        ],
        flips: [
          'stand up to close scrutiny (经得起严苛检验)',
          'free from distortion or bias (无偏差失真)',
          'pinpoint locations to within a metre (定位精确到一米内)',
          'far from foolproof (远非绝对可靠)'
        ],
        traps: [
          'credible (可信的) ≠ creditable (值得赞扬的) ≠ credulous (轻信他人的) — 三胞胎词形极易认错！',
          'accurate (数据精确) ≠ comprehensive (覆盖面全) — 样本很准但数量过小，绝不能画等号！',
          'consistent (每次结果一致) ≠ correct (真实准确) — 失准的秤次次偏重 1 公斤，虽 consistent 却不 accurate！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'Why does the tutor think the census figures are unreliable?',
          audio: '"The trouble with those 1841 parish tables is that enumerators rounded ages down to the nearest five years, so the numbers don’t really stand up to close scrutiny."',
          bridge: 'are unreliable ⇄ don’t really stand up to close scrutiny'
        },
        reading: {
          stem: 'Satellite altimetry yields highly accurate measurements of sea-level change.',
          passage: 'Modern radar satellites track ocean surface height with millimetre-level precision across the entire globe.',
          bridge: 'highly accurate measurements ⇄ track with millimetre-level precision'
        }
      }
    },

    /* --------------------------------------------------------------------------
     * Domain 4: 🌍 环境与城市 (hub13–hub16)
     * -------------------------------------------------------------------------- */
    {
      id: 'hub13',
      domain: '🌍 环境与城市',
      hubWord: 'protect / conserve',
      zhCore: '保护、保育与维护',
      examTip: '生态与文物类文章见 protect / conserve，迅速辐射 preserve、safeguard、sanctuary、restore，并辨清 preserve / reserve / conservative。',
      audioText: 'Protect and conserve: preserve, safeguard, shield, sustain, restore, marine sanctuary, conservation.',
      rays: {
        synonyms: [
          'preserve (保存完好)',
          'safeguard (保障捍卫)',
          'shield (防护遮挡)',
          'sustain (维系延续)',
          'restore (生态修复)'
        ],
        morphs: [
          'protect (v. 保护)',
          'protection (n. 保护措施)',
          'protective (adj. 防护性的)',
          'conserve (v. 节约/保育)',
          'conservationist (n. 自然保育人士)'
        ],
        concrete: [
          'marine sanctuary (海洋保护区)',
          'endangered species programme (濒危物种保育计划)',
          'coastal flood barrier (海岸防洪堤)',
          'reforestation corridor (再造林生态廊道)',
          'heritage listing (文物古迹挂牌保护)'
        ],
        flips: [
          'keep from dying out (防止物种灭绝)',
          'shield against winter erosion (抵御冬季侵蚀)',
          'leave untouched for future generations (原貌留给后世)',
          'halt further habitat loss (遏制栖息地继续丧失)'
        ],
        traps: [
          'conserve (节约/保护) ≠ converse (交谈；相反的) — 一字母之差，看快必翻车！',
          'preserve (保护/果酱/专有领地) ≠ reserve (预订/自然保护区/储备) — 词根相同但搭配不同！',
          'conservative (保守的/偏谨慎的估算，如 a conservative estimate) 与“环保保育”毫无关系！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'The new boardwalk was built primarily to protect fragile dunes.',
          audio: '"Raising the timber walkway two feet above the sand stops walkers trampling the marram grass and shields the dune ridges from eroding away."',
          bridge: 'protect fragile dunes ⇄ shields the dune ridges from eroding away'
        },
        reading: {
          stem: 'Traditional farming techniques helped conserve scarce groundwater.',
          passage: 'Stone terrace walls captured brief mountain showers, allowing villagers to retain moisture in the soil rather than letting it evaporate.',
          bridge: 'conserve scarce groundwater ⇄ capture showers and retain moisture'
        }
      }
    },
    {
      id: 'hub14',
      domain: '🌍 环境与城市',
      hubWord: 'pollute / waste',
      zhCore: '污染、排放与废弃',
      examTip: '环境题看到 pollute / waste，脑中立刻展开具体污染载体（runoff、emissions、landfill、plastics），并警惕 waste / waist 听力同音陷阱。',
      audioText: 'Pollute and waste: contaminate, degrade, discard, squander, chemical runoff, emissions, landfill.',
      rays: {
        synonyms: [
          'contaminate (污染/染毒)',
          'foul (弄脏污浊)',
          'degrade (使环境退化)',
          'discard (丢弃废弃)',
          'squander (挥霍浪费)'
        ],
        morphs: [
          'pollute (v. 污染)',
          'pollutant (n. 污染物)',
          'pollution (n. 污染问题)',
          'waste (n. 废物 / v. 浪费)',
          'wasteful (adj. 浪费的)'
        ],
        concrete: [
          'chemical runoff (农业/工业化学径流)',
          'carbon emissions (碳排放)',
          'single-use plastics (一次性塑料)',
          'landfill site (垃圾填埋场)',
          'untreated sewage (未经处理的污水)'
        ],
        flips: [
          'poison the local water table (污染当地地下水位)',
          'throw away perfectly edible food (丢弃完好食物)',
          'leave toxic residue behind (遗留有毒残留物)',
          'slash harmful discharges (大幅削减有害排放)'
        ],
        traps: [
          'waste (废物/浪费) vs waist (腰围) — 听力完全同音，必须靠语义锁定拼写！',
          'litter (随手丢弃的小件垃圾 / 一窝幼崽) ≠ landfill (大型垃圾填埋场) — 填空只照抄原词！',
          'biodegradable waste (可生物降解废料) 并非“零污染”，阅读常紧接指出其需要特定高温工业堆肥条件！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'Factory waste used to pollute the estuary.',
          audio: '"Up until the late eighties, three dyeing mills discharged untreated chemical runoff straight into the tidal creek, contaminating shellfish beds for miles."',
          bridge: 'pollute the estuary ⇄ discharged chemical runoff ... contaminating'
        },
        reading: {
          stem: 'Supermarket aesthetic standards lead to vast amounts of food waste.',
          passage: 'Strict retail rules on shape and skin blemishes mean tonnes of nutritious fruit are discarded on farms before ever reaching store shelves.',
          bridge: 'food waste ⇄ tonnes of nutritious fruit are discarded'
        }
      }
    },
    {
      id: 'hub15',
      domain: '🌍 环境与城市',
      hubWord: 'transport / route',
      zhCore: '交通、路线与通行',
      examTip: '地图题与城市规划篇见 transport / route，迅速预热 shuttle、footpath、corridor、divert、detour，并死防 route / root / routine 混淆。',
      audioText: 'Transport and route: transit, commute, corridor, itinerary, shuttle bus, cycle lane, detour.',
      rays: {
        synonyms: [
          'transit (公共交通运输)',
          'commute (日常通勤)',
          'corridor (交通走廊)',
          'itinerary (既定行程路线)',
          'conveyance (运送工具)'
        ],
        morphs: [
          'transport (v. 运输 / n. 交通系统)',
          'transportation (n. 交通运输)',
          'route (n. 路线 / v. 引导改道)',
          'divert (v. 使绕行分流)',
          'accessible (adj. 交通便捷可达的)'
        ],
        concrete: [
          'shuttle bus (接驳摆渡车)',
          'dedicated cycle lane (专用自行车道)',
          'pedestrian footpath (人行步道)',
          'light-rail network (轻轨网络)',
          'freight shipping (货物航运)'
        ],
        flips: [
          'get from the station to the museum (从车站前往博物馆)',
          'cut across the courtyard (抄近路穿过庭院)',
          'take a detour around the bridge (绕道避开桥梁)',
          'well served by public links (公共交通四通八达)'
        ],
        traps: [
          'route (路线，英音 /ruːt/) vs root (树根/根源) — 听力同音，地图题与植物讲座切勿拼混！',
          'routine (日常惯例/例行程序) ≠ route (物理路线) — 扫读过快常把工作流程看成行进路线！',
          'public transport (公交/轨交) ≠ private vehicles (私家车) — 听力多选题常拿两者互为干扰！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'Visitors should follow the coastal route rather than the inland road.',
          audio: '"The upper valley road is clogged with timber lorries this month, so drivers are strongly advised to take the scenic cliffside track past the lighthouse instead."',
          bridge: 'coastal route ⇄ scenic cliffside track past the lighthouse'
        },
        reading: {
          stem: 'Improved freight transport lowered grain prices across inland towns.',
          passage: 'Once barges could haul wheat cheaply along the newly linked canal network, bread costs dropped sharply in landlocked manufacturing districts.',
          bridge: 'freight transport ⇄ barges haul wheat along the canal network'
        }
      }
    },
    {
      id: 'hub16',
      domain: '🌍 环境与城市',
      hubWord: 'design / structure',
      zhCore: '设计、结构与构造',
      examTip: '建筑、工程与生物形态篇见 design / structure，迅速对应 layout、framework、facade、modular，并辨别“外观微调”与“主体大改”。',
      audioText: 'Design and structure: architecture, layout, framework, blueprint, facade, load-bearing, modular.',
      rays: {
        synonyms: [
          'architecture (建筑构造)',
          'layout (空间排布)',
          'framework (骨架框架)',
          'configuration (结构布局)',
          'blueprint (设计蓝图)'
        ],
        morphs: [
          'design (v./n. 设计)',
          'designer (n. 设计师)',
          'structure (n. 建筑/结构 / v. 组织)',
          'structural (adj. 结构性的)',
          'reconstruct (v. 重建复原)'
        ],
        concrete: [
          'curved glass facade (弧形玻璃外墙)',
          'load-bearing timber beam (承重木梁)',
          'open-plan floor (开放式平面布局)',
          'modular housing unit (模块化住宅单元)',
          'vaulted brick ceiling (砖砌拱顶)'
        ],
        flips: [
          'engineered to withstand tremors (经工程设计以抗震)',
          'arranged around a central courtyard (围绕中央庭院排布)',
          'shaped like a honeycomb (呈蜂巢状构造)',
          'built to serve a dual purpose (一物两用的巧思构造)'
        ],
        traps: [
          'by design (故意地、蓄意为之，反义 by accident) ≠ 工业或建筑“设计”！',
          'structure 在生物、化学与社会学阅读里常指“分子/组织/社会结构”，不要局限成“大楼”！',
          'cosmetic refurbishment (表面翻新刷漆) ≠ structural overhaul (主体结构大改) — Part 2 改造题高频陷阱！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'What was praised most about the new library’s design?',
          audio: '"Reviewers felt the entrance looked a bit stark, yet everyone raved about the open-plan layout that lets natural daylight flood straight down into the reading rooms."',
          bridge: 'library’s design ⇄ open-plan layout letting daylight flood in'
        },
        reading: {
          stem: 'Roman bridges owed their longevity to an arched stone structure.',
          passage: 'By channelling immense downward weight outward into deep riverbanks, semi-circular masonry arches enabled viaducts to survive floods for two millennia.',
          bridge: 'arched stone structure ⇄ semi-circular masonry arches channelling weight'
        }
      }
    },

    /* --------------------------------------------------------------------------
     * Domain 5: 👥 人群与态度 (hub17–hub20)
     * -------------------------------------------------------------------------- */
    {
      id: 'hub17',
      domain: '👥 人群与态度',
      hubWord: 'agree / cooperate',
      zhCore: '同意、共识与合作',
      examTip: '听力 Part 3 听到一方先说 `I see what you mean` 别急选 agree，多悬停 2 秒确认后面有没有 `but / though` 反转！',
      audioText: 'Agree and cooperate: concur, consent, collaborate, endorse, consensus, see eye to eye, join forces.',
      rays: {
        synonyms: [
          'concur (意见一致)',
          'consent (准许同意)',
          'collaborate (合作协同)',
          'endorse (公开赞成)',
          'align (立场契合)'
        ],
        morphs: [
          'agree (v. 同意)',
          'agreement (n. 共识/协议)',
          'cooperate (v. 配合合作)',
          'cooperative (adj. 合作的 / n. 合作社)',
          'collaborative (adj. 协作的)'
        ],
        concrete: [
          'joint venture (联合合作项目)',
          'broad consensus (广泛共识)',
          'mutual compromise (双向折中)',
          'cross-departmental team (跨部门协作小组)',
          'signed accord (签署的协定)'
        ],
        flips: [
          'see eye to eye on the priorities (在优先事项上完全一致)',
          'pool their expertise and funds (整合彼此专长与资金)',
          'go along with the revised plan (赞同修改后的方案)',
          'join forces with local schools (与当地学校联手)'
        ],
        traps: [
          'Part 3 礼貌假同意：“Fair point, though...” / “I see why you’d say that, yet...” 本质是否决，并非真正同意！',
          'compromise (各退一步达成折中) ≠ fully agree with one side (全盘接受某一方的原始主张)！',
          'consent (勉强允许放行) ≠ enthusiastically endorse (大力推崇赞美) — 态度强度截然不同！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'Both students agree that the presentation needs stronger visuals.',
          audio: '"A: I reckon our slides have way too much dense text—some crisp infographics would keep people awake. B: Definitely, I’m with you on that one; let’s swap out three tables for charts."',
          bridge: 'Both students agree ⇄ Definitely, I’m with you on that one'
        },
        reading: {
          stem: 'Rival hospitals cooperated to share scarce diagnostic scanners.',
          passage: 'Three competing regional trusts pooled their imaging budgets and scheduled joint access to a single high-field MRI suite.',
          bridge: 'cooperated to share ⇄ pooled budgets and scheduled joint access'
        }
      }
    },
    {
      id: 'hub18',
      domain: '👥 人群与态度',
      hubWord: 'criticise / doubt',
      zhCore: '批评、质疑与反对',
      examTip: '态度题与观点匹配题遇 criticise / doubt，紧盯 reservations、sceptical、pick holes in、question(v.)，并区分 critical 的正负两义。',
      audioText: 'Criticise and doubt: condemn, challenge, dispute, sceptical, backlash, reservations, cast doubt on.',
      rays: {
        synonyms: [
          'condemn (严厉谴责)',
          'challenge (公开挑战质疑)',
          'question (对……存疑)',
          'dispute (反驳争辩)',
          'sceptical (持怀疑态度的)'
        ],
        morphs: [
          'criticise (v. 批评)',
          'criticism (n. 批评意见)',
          'critic (n. 批评者/评论家)',
          'doubt (v./n. 怀疑)',
          'doubtful (adj. 令人存疑的)'
        ],
        concrete: [
          'flawed methodology (有缺陷的研究方法)',
          'public backlash (公众强烈反弹)',
          'unconvincing sample size (缺乏说服力的样本量)',
          'voiced reservations (表达保留意见)',
          'dismissed as impractical (被驳斥为不切实际)'
        ],
        flips: [
          'pick holes in the argument (挑出论点破绽)',
          'take issue with the conclusions (对结论提出异议)',
          'remain far from convinced (依然远未被说服)',
          'cast serious doubt on the claim (令该说法备受质疑)'
        ],
        traps: [
          'critical 一词两义：“批评挑剔的” vs “至关重要的” (a critical factor) — 必须看上下文判正负！',
          'reservations (保留意见/心存疑虑，常复数) ≠ table reservation (餐厅预订) — 学术场景必考义项！',
          'question 作动词是“质疑否定” (question the validity)，绝不是单纯礼貌提问！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'The professor doubts the accuracy of the historical diary.',
          audio: '"It’s a lively read, certainly, yet several dates clash with port records, so I remain far from convinced that the author witnessed those voyages firsthand."',
          bridge: 'doubts the accuracy ⇄ remain far from convinced'
        },
        reading: {
          stem: 'Urban planners widely criticised the ring-road proposal.',
          passage: 'Transport specialists voiced sharp reservations, arguing that widening the perimeter highway would merely invite heavier traffic rather than easing bottlenecks.',
          bridge: 'widely criticised ⇄ voiced sharp reservations, arguing ...'
        }
      }
    },
    {
      id: 'hub19',
      domain: '👥 人群与态度',
      hubWord: 'popular / attract',
      zhCore: '流行、吸引与受欢迎',
      examTip: '遇 popular / attract 既要预热 hit、draw crowds、in demand、waiting list，也要留心学术文里 popular 常表“民间通俗的（带误解）”。',
      audioText: 'Popular and attract: appealing, widespread, draw crowds, in demand, hotspot, prove a hit, catch on.',
      rays: {
        synonyms: [
          'appealing (具吸引力的)',
          'widespread (风行普及的)',
          'draw (吸引人流)',
          'lure (引诱吸引)',
          'in demand (大受欢迎/抢手)'
        ],
        morphs: [
          'popular (adj. 受欢迎的；大众通俗的)',
          'popularity (n. 人气普及度)',
          'popularise (v. 推广普及)',
          'attract (v. 吸引)',
          'attraction (n. 景点/魅力)'
        ],
        concrete: [
          'sold-out exhibition (门票售罄的展览)',
          'tourist hotspot (热门旅游打卡点)',
          'lengthy waiting list (排满长队的候补名单)',
          'viral social trend (爆火潮流)',
          'family crowd-pleaser (老少皆宜的热门项目)'
        ],
        flips: [
          'prove a huge hit with teenagers (在青少年中大获成功)',
          'pull in record visitor numbers (吸引创纪录客流)',
          'catch on remarkably fast (迅速流行开来)',
          'fail to win over mainstream audiences (未能赢得大众青睐)'
        ],
        traps: [
          'popular 在学术文里常指“大众流俗的” (popular misconception = 常见大众误区)，并非“正面好评”！',
          'populous (人口稠密的) ≠ popular (受欢迎的) — 城市与人口类文章高频看花眼！',
          'attract criticism / controversy (引来批评/争议) 并非正面“吸粉”，务必看清后面的宾语！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'The pottery class is particularly popular with retirees.',
          audio: '"We expected mostly university students to enrol, yet Tuesday morning ceramics has proved a huge hit with older residents—there’s already a six-week waiting list."',
          bridge: 'particularly popular with ⇄ proved a huge hit with ... six-week waiting list'
        },
        reading: {
          stem: 'Lower airfares helped attract international visitors to the region.',
          passage: 'Once budget carriers launched direct flights to the provincial airport, the valley began pulling in record numbers of overseas hikers.',
          bridge: 'attract international visitors ⇄ pulling in record numbers of overseas hikers'
        }
      }
    },
    {
      id: 'hub20',
      domain: '👥 人群与态度',
      hubWord: 'restrict / ban',
      zhCore: '限制、禁止与管控',
      examTip: '法规政策题见 restrict / ban，第一时间分清三档力度：劝阻（discourage）< 限流设限（restrict / cap）< 全面封禁（ban / prohibit）。',
      audioText: 'Restrict and ban: prohibit, forbid, curb, cap, regulate, out of bounds, clamp down on.',
      rays: {
        synonyms: [
          'prohibit (明令禁止)',
          'forbid (不准禁止)',
          'curb (遏制管控)',
          'cap (设定上限)',
          'regulate (立法规范)'
        ],
        morphs: [
          'restrict (v. 限制约束)',
          'restriction (n. 限制规定)',
          'restrictive (adj. 严苛受限的)',
          'ban (v./n. 禁令/封禁)',
          'prohibition (n. 明令禁止)'
        ],
        concrete: [
          'strict speed limit (严格限速)',
          'no-entry conservation zone (禁入保育区)',
          'daily visitor quota (每日游客配额)',
          'minimum age threshold (最低年龄门槛)',
          'blanket smoking ban (全面禁烟令)'
        ],
        flips: [
          'strictly out of bounds to the public (严禁公众入内)',
          'clamp down on illegal dumping (严厉整治非法倾倒)',
          'keep numbers within a strict ceiling (将人数锁在严限内)',
          'lift the decade-long ban (解除长达十年的禁令——极性反转!)'
        ],
        traps: [
          'restrict / cap (设限但仍部分允许) ≠ ban / prohibit (一刀切完全禁止) — T/F/NG 必考程度梯度！',
          'prohibit (规则上“禁止”) ≠ inhibit (生理/心理上“抑制、妨碍发育或发挥”) — 前缀差两字母，语义大不同！',
          'discourage (劝阻不提倡) ≠ make illegal (立法定罪) — 听读政策题务必核对强制力！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'Photography is banned inside the textile gallery.',
          audio: '"You’re welcome to snap pictures in the entrance hall, though once you step into the silk gallery cameras are strictly off-limits because flash fades the dyes."',
          bridge: 'is banned ⇄ strictly off-limits'
        },
        reading: {
          stem: 'Authorities restricted night flights to protect nearby residents.',
          passage: 'Municipal aviation rules introduced a strict nightly quota on take-offs between midnight and five a.m. to curb sleep disruption across surrounding suburbs.',
          bridge: 'restricted night flights ⇄ strict nightly quota on take-offs'
        }
      }
    },

    /* --------------------------------------------------------------------------
     * Domain 6: 🏛️ 校园与生活 (hub21–hub24)
     * -------------------------------------------------------------------------- */
    {
      id: 'hub21',
      domain: '🏛️ 校园与生活',
      hubWord: 'danger / risk',
      zhCore: '危险、风险与隐患',
      examTip: '安全须知与生态/医学篇见 danger / risk，立即联想 hazard、vulnerable、precaution，并死守“潜在风险 ≠ 既成事实伤害”红线。',
      audioText: 'Danger and risk: hazard, peril, threat, jeopardy, vulnerable, endanger, safety precaution.',
      rays: {
        synonyms: [
          'hazard (安全隐患)',
          'peril (严重危难)',
          'threat (威胁)',
          'jeopardy (险境)',
          'vulnerable (易受伤害的)'
        ],
        morphs: [
          'danger (n. 危险)',
          'dangerous (adj. 危险的)',
          'endanger (v. 危及)',
          'risk (n. 风险 / v. 冒……风险)',
          'risky (adj. 具高风险的)'
        ],
        concrete: [
          'slippery cliff footpath (湿滑崖边小径)',
          'toxic industrial fumes (有毒工业烟气)',
          'extinction threat (灭绝危机)',
          'cyber data breach (网络数据泄露风险)',
          'mandatory safety precaution (强制安全防范)'
        ],
        flips: [
          'pose a serious threat to (对……构成严重威胁)',
          'put coastal homes in jeopardy (让海滨住宅陷入险境)',
          'carry a high likelihood of injury (极易引发受伤)',
          'minimise potential harm (将潜在危害压到最低)'
        ],
        traps: [
          'potential risk (尚未发生的潜在风险) ≠ proven harm / actual damage (已证实的实际危害) — Y/N/NG 经典坑！',
          'endangered (濒危、尚存个体) ≠ extinct (彻底灭绝) — 生态听读绝不可混为一谈！',
          'at stake (处于危急关头) 在听力里切勿误听成 steak (牛排) 或错解为普通持股！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'What safety danger does the ranger mention near the waterfall?',
          audio: '"The wooden steps look sturdy enough, yet spray from the falls coats the moss in a slick film, making the lower rocks a real slipping hazard for walkers."',
          bridge: 'safety danger ⇄ a real slipping hazard'
        },
        reading: {
          stem: 'Rising ocean acidity poses a serious risk to coral reefs.',
          passage: 'Higher dissolved carbon levels weaken calcium skeletons, leaving tropical reef ecosystems increasingly vulnerable to storm damage and bleaching.',
          bridge: 'poses a serious risk to ⇄ leaving ... increasingly vulnerable to'
        }
      }
    },
    {
      id: 'hub22',
      domain: '🏛️ 校园与生活',
      hubWord: 'skill / training',
      zhCore: '技能、培训与专长',
      examTip: '校园、求职与职场篇见 skill / training，立刻联动 expertise、proficiency、workshop、induction，并严防 trainer / trainee 身份听混。',
      audioText: 'Skill and training: expertise, competence, proficiency, coaching, apprenticeship, hands-on workshop, induction.',
      rays: {
        synonyms: [
          'expertise (专业造诣)',
          'competence (胜任能力)',
          'proficiency (熟练程度)',
          'coaching (专项指导)',
          'apprenticeship (学徒实训)'
        ],
        morphs: [
          'skill (n. 技能本领)',
          'skilled (adj. 掌握熟练技能的)',
          'skilful (adj. 灵巧娴熟的)',
          'train (v. 培训训练)',
          'trainee (n. 受训学员)'
        ],
        concrete: [
          'hands-on workshop (实操工作坊)',
          'staff induction session (新员工入职培训)',
          'vocational qualification (职业资格证书)',
          'peer mentoring scheme (同伴导师帮带计划)',
          'mastery of a craft (精通传统手艺)'
        ],
        flips: [
          'pick up the practical basics fast (快速掌握实操要领)',
          'sharpen technical abilities (精进专业技术能力)',
          'require no prior experience (零基础无需先验)',
          'learn directly on the job (在岗位实干中边做边学)'
        ],
        traps: [
          'trainer (授课培训师) ≠ trainee (参训学员) — Part 1/3 人物角色、人数与收费常在此挖坑！',
          'vocational training (职业实操培训) ≠ academic degree (高校学术学位) — 教育类阅读切勿划等号！',
          'train 既可作动词“培训”也可作名词“火车”，听力快速捕捉搭配以防瞬间跑偏！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'New volunteers receive free training before guiding tours.',
          audio: '"Don’t worry if you’ve never spoken to groups before—everyone attends two Saturday coaching workshops and shadows an experienced guide before going solo."',
          bridge: 'receive training ⇄ attends two coaching workshops and shadows a guide'
        },
        reading: {
          stem: 'Automated looms reduced the need for traditional weaving skills.',
          passage: 'Power-driven machinery allowed factory operators with minimal instruction to replace artisans who had spent seven-year apprenticeships mastering handloom craft.',
          bridge: 'reduced the need for traditional skills ⇄ operators with minimal instruction replaced artisans mastering craft'
        }
      }
    },
    {
      id: 'hub23',
      domain: '🏛️ 校园与生活',
      hubWord: 'memory / focus',
      zhCore: '记忆、专注与认知',
      examTip: '心理学与学习方法篇见 memory / focus，立刻激活 recall、retention、attention span、distraction，并看清短期记忆与长期记忆的边界。',
      audioText: 'Memory and focus: recall, retention, concentration, attention span, cognition, distraction, mind-wandering.',
      rays: {
        synonyms: [
          'recall (回忆提取)',
          'retention (记忆留存)',
          'concentration (专注力)',
          'attention span (注意力持续时长)',
          'cognition (认知加工)'
        ],
        morphs: [
          'memorise (v. 背诵牢记)',
          'memorable (adj. 令人难忘的)',
          'focus (v./n. 聚焦专注)',
          'focused (adj. 高度专注的)',
          'distraction (n. 分心干扰项)'
        ],
        concrete: [
          'short-term recall (短期记忆提取)',
          'mnemonic technique (记忆术/助记法)',
          'multitasking overload (多任务注意力过载)',
          'mind-wandering (走神分心)',
          'deep sustained reading (深度持续阅读)'
        ],
        flips: [
          'slip completely from one’s mind (忘得一干二净)',
          'lock new facts into long-term storage (将新知固化进长期记忆)',
          'tune out background chatter (屏蔽背景闲聊干扰)',
          'struggle to keep one’s mind on the task (难以集中精力完成任务)'
        ],
        traps: [
          'memorable (难忘的) ≠ memorial (纪念碑/纪念性质的) — 拼写极像，场景天差地别！',
          'retention 在 HR/商业文章里常指“员工/客户留存” (staff retention)，并非“记忆保持”！',
          'working / short-term memory (工作短期记忆) ≠ long-term recall (长期记忆) — 心理学 Passage 3 必考精准区分！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'Taking handwritten notes helped students improve memory of lecture points.',
          audio: '"Groups who summarised concepts on paper rather than typing verbatim showed far stronger recall when tested a fortnight later."',
          bridge: 'improve memory ⇄ showed far stronger recall'
        },
        reading: {
          stem: 'Frequent smartphone notifications undermine sustained focus.',
          passage: 'Even brief pop-up alerts fragment concentration, forcing office workers to spend several minutes regaining deep engagement with complex documents.',
          bridge: 'undermine sustained focus ⇄ fragment concentration'
        }
      }
    },
    {
      id: 'hub24',
      domain: '🏛️ 校园与生活',
      hubWord: 'adapt / flexible',
      zhCore: '适应、灵活与调整',
      examTip: '生物进化、职场工时与设计篇见 adapt / flexible，迅速联动 adjust、modify、versatile、tailor to，并死盯头号混形词 adapt / adopt / adept！',
      audioText: 'Adapt and flexible: adjust, modify, versatile, resilient, accommodate, tailor to, adaptable.',
      rays: {
        synonyms: [
          'adjust (调整适应)',
          'modify (修改适配)',
          'versatile (多用途/多面手的)',
          'resilient (富有韧性易适应的)',
          'accommodate (顺应满足需求)'
        ],
        morphs: [
          'adapt (v. 适应/改编)',
          'adaptable (adj. 适应力强的)',
          'adaptation (n. 适应机制/改编作品)',
          'flexible (adj. 灵活弹性的)',
          'flexibility (n. 灵活性)'
        ],
        concrete: [
          'evolutionary trait (进化适应特征)',
          'adjustable workstation (可调节工位)',
          'hybrid working hours (混合弹性工时)',
          'tailored study timetable (定制化学习表)',
          'coping mechanism (心理/环境应对机制)'
        ],
        flips: [
          'tailor routines to individual needs (按个体需求灵活定制)',
          'cope smoothly with abrupt shifts (从容应对突发变动)',
          'bend the schedule when circumstances change (视情况变通日程)',
          'too rigid to survive shifting climates (过于僵化难以顺应气候巨变)'
        ],
        traps: [
          'adapt (适应/改编) ≠ adopt (采纳方案/收养) — 雅思头号混形杀手，听读写三栖重灾区！',
          'adept (adj. 精通擅长的，adept at) ≠ adapt (v. 适应) — 仅差一个元音字母！',
          'flexible hours (上下班时间弹性安排，总工时不变) ≠ reduced working hours (缩减总工作时长) — 职场阅读经典偷换！'
        ]
      },
      dualExamples: {
        listening: {
          stem: 'The course offers flexible attendance options for part-time learners.',
          audio: '"If shift work clashes with Wednesday evenings, you can switch to the Saturday seminar or stream the recording—we try to tailor the timetable around each student’s week."',
          bridge: 'flexible attendance options ⇄ switch seminars or stream ... tailor the timetable'
        },
        reading: {
          stem: 'Urban foxes quickly adapted to living alongside humans.',
          passage: 'Within a few generations, city-dwelling foxes modified their foraging routines and grew bolder around traffic, adjusting seamlessly to suburban backyards.',
          bridge: 'quickly adapted to ⇄ modified foraging routines ... adjusting seamlessly to'
        }
      }
    }
  ]
};
