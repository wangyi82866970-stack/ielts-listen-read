/* IELTS Decode · 雅思听力 6 大题型深度学习扩展库（深度概念 · 分段诊所 · 语音实验室 · 双阶实战 · 举一反三扩展 · 考官反推） */
window.IELTS_LISTENING_EXPANSION = {
  /* ==================== L1: 填空题 扩展库 ==================== */
  L1: {
    deepConcepts: [
      {
        id: 'L1_c1',
        title: '连读、弱读与吞音（Linking, Weak Forms & Elision）',
        badge: '核心语音解码',
        explanation: '雅思录音是自然语速的真实交际英语，辅音结尾紧接元音开头会发生连读（如 an_apple、check_in），而爆破音 /t/ /d/ 夹在两个辅音之间常被直接吞掉（如 next_week 读成 /neks wiːk/）。如果按单字慢读去等单词，极易把连读短语听成陌生怪词，或漏听被弱读的冠词和介词。',
        realExamples: [
          {
            audio: 'Please leave your bags at the desk in the front_entrance hall.',
            trapOrRule: '辅元连读 + /t/ 失去爆破',
            takeAway: 'front entrance 听起来像 "fron-tentrance"，靠句意与名词搭配还原为 front entrance。'
          },
          {
            audio: 'We offer a wide range of_outdoor courses for_adults.',
            trapOrRule: '虚词 of / for 弱读与连读',
            takeAway: 'of 弱读为 /əv/ 并黏在后面元音上，听到 /əˈvaʊtdɔː/ 要迅速切分为 of + outdoor。'
          }
        ],
        microDrill: {
          q: '录音快速念出 "The museum_is closed on_a Monday_afternoon"，考题为 "Closed on ________ afternoons."（ONE WORD ONLY），应填什么？',
          options: ['A. a Monday', 'B. Monday', 'C. Mondays'],
          answerIndex: 1,
          why: '题干限 ONE WORD ONLY，且空后已有复数 afternoons，Monday 作为定语修饰 afternoons 保持单数即可。'
        }
      },
      {
        id: 'L1_c2',
        title: '英澳美数字、日期与邮编读法',
        badge: 'Part 1 必考高频',
        explanation: '英澳考官读电话和邮编时极爱把 0 读作 "oh"，把相同两位/三位数字读作 "double / triple"，且英式日期习惯先说日再说月（the 14th of July），而美音常说 July 14th 且跳过 of。此外，-teen（重音在后，长元音 /iː/）与 -ty（重音在前，短元音 /ɪ/）的重音对比是避免 13/30、15/50 写反的唯一可靠依据。',
        realExamples: [
          {
            audio: 'My postcode is B-S-8, double 4, oh-W—no sorry, double 4, 9-W.',
            trapOrRule: 'double 叠读 + 0读oh + 临时改口',
            takeAway: '英国邮编格式固定为「字母+数字 空格 数字+字母」，边听边按格落笔，听到 sorry 立刻划掉 oh 改 9。'
          },
          {
            audio: 'The deposit is £15—fifteen, not fifty—payable before the third of November.',
            trapOrRule: '十几与几十重音辨析 + 序数词日期',
            takeAway: '听重音落点区分 15/50；日期写 3 November、3rd November 或 November 3 均可得分，避免写纯数字 3/11 以防英美月日歧义。'
          }
        ],
        microDrill: {
          q: '英音客服报出预约编号："That\'s triple two, eight, oh, B-D." 正确记录应为？',
          options: ['A. 2280BD', 'B. 22280BD', 'C. 3280BD'],
          answerIndex: 1,
          why: 'triple two 是三个 2（222），oh 是数字 0，所以完整编号是 22280BD。'
        }
      },
      {
        id: 'L1_c3',
        title: '单复数与冠词语法锁（Plural -s & Article Lock）',
        badge: '丢分重灾区',
        explanation: '实战中约三成填空丢分不是没听出单词，而是漏掉词尾 -s 或多写了冠词。开听前扫一眼空格前后：有 a / an / this / single 必为单数可数名词；有 several / various / many / range of 或空后接复数动词 are / were / have 时，哪怕录音里 /s/ 被后面辅音吞掉，也必须靠语法锁强制补全复数 -s。',
        realExamples: [
          {
            audio: 'Local farmers donate surplus vegetables to the community kitchen.',
            trapOrRule: '尾音 /z/ 被后面 /t/ 吞掉',
            takeAway: '题干若为 "donate excess ________"，结合可数名词无冠词裸奔规则，必须写成复数 vegetables。'
          },
          {
            audio: 'Each participant receives an insulated flask before the hike.',
            trapOrRule: '冠词 a/an 锁定单数且勿重复抄写',
            takeAway: '题干若已印 "receives an insulated ________"，只填 flask，既不能写 flasks，也不能重复写 an。'
          }
        ],
        microDrill: {
          q: '题干为 "The wetland attracts a wide variety of migratory ________ each autumn." 录音因连读没听清词尾，但听出 bird，最稳妥的答案是？',
          options: ['A. bird', 'B. birds', 'C. a bird'],
          answerIndex: 1,
          why: 'a wide variety of 后接可数名词必须用复数形态，语法锁直接帮你救回被吞掉的 -s！'
        }
      },
      {
        id: 'L1_c4',
        title: '名词中心词提取与字数压缩',
        badge: '字数红线救星',
        explanation: 'Part 4 学术笔记常限定 ONE WORD ONLY，但讲者口语中会顺口加上修饰形容词或复合定语（如 "heavy ceramic bowls"）。遇到字数超限时，必须识别并保留短语末尾的「中心名词（Head Noun）」，果断砍掉已被题干同义表达或非核心的修饰词。',
        realExamples: [
          {
            audio: 'Early builders relied on compressed volcanic ash to waterproof the walls.',
            trapOrRule: '三词名词短语压成核心一词',
            takeAway: '题干若说 "used volcanic ________ to waterproof walls"，volcanic 已给出，只填中心词 ash！'
          },
          {
            audio: 'Students must wear protective leather gloves in the workshop.',
            trapOrRule: '安全类修饰词已被题干吸收',
            takeAway: '题干为 "Safety equipment required: ________"（ONE WORD ONLY），核心物件是 gloves，砍掉 protective leather。'
          }
        ],
        microDrill: {
          q: '指令为 ONE WORD ONLY，题干为 "The new filter removes tiny plastic ________ from tap water." 录音说 "removes microscopic plastic particles"，应填？',
          options: ['A. plastic particles', 'B. particles', 'C. microscopic particles'],
          answerIndex: 1,
          why: 'tiny 已同替 microscopic，plastic 也已印在空格前，只能填中心复数名词 particles。'
        }
      },
      {
        id: 'L1_c5',
        title: '雅思高频拼写重灾区词族',
        badge: '拼写防翻车',
        explanation: '雅思填空拼错一个字母即 0 分，其中双写辅音（accommodation, committee, millennium）、不发音辅音（environment, government, autumn, column）、以及英美拼写兼容但不可混杂（colour/color, centre/center）是最常失分的三大词族。考前必须按词根和音节切分肌肉记忆，切忌临时按读音瞎拼。',
        realExamples: [
          {
            audio: 'The university guarantees on-campus accommodation for all first-year students.',
            trapOrRule: '双 c 双 m 高频王（ac-com-mo-da-tion）',
            takeAway: '默念「两个 c 两个 m」，同理记住 recommend（单 c 双 m）和 questionnaire（双 n）。'
          },
          {
            audio: 'A complete itinerary will be emailed forty-eight hours before departure.',
            trapOrRule: '弱读元音易漏写（i-tin-er-ar-y）',
            takeAway: '类似还有 February（别漏第一个 r）、Wednesday（别漏 d）、library（两个 r）、maintenance（ten 不是 tain）。'
          }
        ],
        microDrill: {
          q: '以下哪一组雅思 Part 1/4 高频填空词拼写全部正确？',
          options: [
            'A. accomodation / Febuary / enviroment',
            'B. accommodation / February / environment',
            'C. acommodation / Februrary / enviorment'
          ],
          answerIndex: 1,
          why: 'accommodation（双c双m）、February（含第一个r）、environment（含中间的n）是全对拼法。'
        }
      }
    ],
    bandClinic: [
      {
        scenario: 'Part 1 租赁公寓预约 · 门牌号与入住日双重改口',
        audioExcerpt: '"I\'m calling about the flat at 14 Station Road—oh sorry, my notes say 40 Station Road—and I\'d like to move in on the 13th, actually make that the 30th of May."',
        question: 'Address: ________ Station Road / Move-in date: ________ (NO MORE THAN TWO WORDS AND/OR A NUMBER)',
        band55Mistake: '一听到 14 和 13th 就飞速填完并提前看下一题，根本没听后面的 "oh sorry" 和 "actually make that"，而且分不清 14/40 与 13/30 的重音区别，连错两空。',
        band85Process: '开听前圈出地址数字和日期格式；听到 14 时轻写并保持耳朵在线，听到 "oh sorry" 立刻划掉改 40（听清重音在 FOR-ty）；日期先记 13，听到 "actually make that" 顺手划掉改 30 May。',
        keyDiff: '5.5 分听见第一个数字就收工，8.5 分等说话人彻底换话题才把答案锁死。'
      },
      {
        scenario: 'Part 4 海洋塑料微粒讲座 · 被动同替 + 复数吞音',
        audioExcerpt: '"Surprisingly, synthetic fibres shed during domestic laundry cycles account for the majority of coastal microplastics."',
        question: 'Most coastal microplastics originate from synthetic ________ released by household washing. (ONE WORD ONLY)',
        band55Mistake: '死等题干原词 "originate from" 和 "household washing"，结果完全错过 "account for" 和 "domestic laundry" 的同义替换；即使隐约听到 fibre，也因后面紧接 shed 把 /z/ 吞掉而写成单数 fibre。',
        band85Process: '审题时锁定空格前修饰词 synthetic（人造的）与空前无冠词 → 预判「复数名词或不可数名词」；听到 synthetic 瞬间竖耳抓住 fibres，并确认 domestic laundry = household washing，检查无冠词补齐复数 -s。',
        keyDiff: '8.5 分用空前定位词（synthetic）+ 语法单复数锁双保险，不怕原词被整体换壳。'
      },
      {
        scenario: 'Part 1 社区课程报名 · 重复抄写题干单位导致超词',
        audioExcerpt: '"The pottery workshop runs for six weeks, and the materials levy is £25 per person."',
        question: 'Duration: ________ weeks / Materials fee: £ ________ (ONE WORD AND/OR A NUMBER)',
        band55Mistake: '第一空顺手写了 "6 weeks"（跟题干印好的 weeks 重复变成 "6 weeks weeks"），第二空写了 "£25 per person" 既重复货币符号又超词数，两空全部判 0 分。',
        band85Process: '审题时特意用笔把空格外已印好的 weeks 和 £ 圈出来提醒自己「不要重复写」，听完后只干净填下 6 和 25，最后 30 秒复查连读一遍确认自然无重复。',
        keyDiff: '8.5 分永远把空格放回整句里连读检查，绝不把题干已给的单位/介词再抄一遍。'
      }
    ],
    phoneticLab: [
      {
        feature: '澳音双元音 /eɪ/ 偏近 /aɪ/（拼写字母 A/H/J/K 与日常词）',
        accent: '澳音 AU',
        written: 'Wait at Gate Eight on May the 8th (H-A-Y-E-S)',
        soundsLike: '听起来像 "Wite at Gite Ite on My the 8th"（/eɪ/ 开口度更大，接近 "爱"）',
        tip: '澳音报人名拼写时，字母 A 听起来很像 I，而字母 I 听起来像 "oi"！遇到澳音拼写先快速校准元音基准，对比 A (/æɪ/) 与 I (/ɑɪ/)。'
      },
      {
        feature: '英音非卷舌 R 与词间侵入 R（Non-rhotic & Intrusive /r/）',
        accent: '英音 UK',
        written: 'idea of / area of / law and order / car park',
        soundsLike: 'car 尾音几乎无卷舌 /kɑː/，但 idea of 会多出一个 /r/ 听成 "idear_of"',
        tip: '听到英音 "the arear_of" 或 "lawr_and order" 千万别怀疑多了一个 r 开头单词，那是标准英式侵入 R 连读！'
      },
      {
        feature: '美音闪音 T 变 D（Flap T /ɾ/）',
        accent: '美音 US',
        written: 'water bottle / data centre / forty / better',
        soundsLike: '听起来像 "wader boddle / dada cenner / fordy / bedder"',
        tip: '美音里夹在两个元音之间的 t/tt 常软化成轻快的 /d/，不要把 forty 听成 four-D，也不要把 metal 听成 medal，结合语境锁定原词。'
      }
    ],
    extraPracticeSets: [
      {
        setId: 'L1_B',
        setLabel: 'Set B · 进阶排雷',
        difficultyBadge: '进阶 7.0',
        title: 'Part 1 社区工具图书馆会员注册（澳洲布里斯班）',
        scenario: '场景：新居民致电澳洲社区工具共享图书馆办理年度会员，涉及拼写更正、旧址与新址区分、收费档位换算、押金退还与逾期罚金规则。',
        accentLabel: '澳音双人对话 · AU',
        instruction: 'Write ONE WORD AND/OR A NUMBER for each answer.',
        audioId: 'L1_pB',
        optionsBank: null,
        optionsBankTitle: '',
        lines: [
          {
            id: 'l1b_1',
            speaker: 'Coordinator',
            voice: 'en-AU-NatashaNeural',
            text: 'Good afternoon, Brisbane Community Tool Library, Chloe speaking. How can I help?',
            zh: '下午好，布里斯班社区工具图书馆，我是 Chloe，请问有什么可以帮您？',
            tags: []
          },
          {
            id: 'l1b_2',
            speaker: 'Daniel',
            voice: 'en-AU-WilliamNeural',
            text: 'Hi Chloe, I\'d like to register as a member. My surname is Callahan—that\'s C-A-L-L-A-H-A-N, double L, not double N. And I live at 28 Banksia Avenue.',
            zh: '你好 Chloe，我想注册会员。我姓 Callahan——拼作 C-A-L-L-A-H-A-N，是双 L 不是双 N。我住在 Banksia 大道 28 号。',
            tags: [
              { phrase: 'C-A-L-L-A-H-A-N', type: 'answer', note: '逐字母拼写，强调双 L 单 N' },
              { phrase: '28 Banksia Avenue', type: 'trap', note: '申请人家庭住址，不是工具图书馆搬迁后的地址' }
            ]
          },
          {
            id: 'l1b_3',
            speaker: 'Coordinator',
            voice: 'en-AU-NatashaNeural',
            text: 'Got it, Mr Callahan. Just so you know, we moved out of the old warehouse on Creek Street last month; you\'ll now pick up tools from our new depot on 145 Wharf Road.',
            zh: '记下了，Callahan 先生。提醒一下，我们上个月已经搬离 Creek 街的旧仓库了；你现在要去 145 号 Wharf 路的新站点取工具。',
            tags: [
              { phrase: 'old warehouse on Creek Street', type: 'trap', note: '已搬离的旧址干扰项' },
              { phrase: 'new depot on 145 Wharf Road', type: 'answer', note: '当前有效取工具地址：145 Wharf' }
            ]
          },
          {
            id: 'l1b_4',
            speaker: 'Daniel',
            voice: 'en-AU-WilliamNeural',
            text: 'Oh good thing you told me! And how much is the standard annual membership? My neighbour said it was 60 dollars.',
            zh: '幸好你告诉我了！那标准年费是多少？我邻居说是 60 澳元。',
            tags: [
              { phrase: '60 dollars', type: 'trap', note: '邻居提到的旧价格/传言价格' }
            ]
          },
          {
            id: 'l1b_5',
            speaker: 'Coordinator',
            voice: 'en-AU-NatashaNeural',
            text: 'That\'s the concession rate for pensioners and full-time students. For regular residents it\'s 85 dollars a year, plus a one-off refundable deposit of 30 dollars if you borrow heavy machinery.',
            zh: '那是给退休人员和全日制学生的优惠价。普通居民一年是 85 澳元，如果你借用重型机械，还需另付 30 澳元一次性可退押金。',
            tags: [
              { phrase: 'concession rate', type: 'trap', note: '优惠价不适用于普通居民' },
              { phrase: '85 dollars', type: 'answer', note: '普通居民标准年费' },
              { phrase: 'heavy machinery', type: 'anchor', note: '定位押金触发条件' },
              { phrase: '30 dollars', type: 'answer', note: '可退押金数额' }
            ]
          },
          {
            id: 'l1b_6',
            speaker: 'Coordinator',
            voice: 'en-AU-NatashaNeural',
            text: 'Lastly, most hand tools can be kept for seven days, though power drills must be returned within three days—otherwise we charge a late fee of four dollars per day. To activate your card, please bring a recent electricity bill or a driver\'s licence as proof of residence—passports aren\'t accepted since they don\'t show your local address.',
            zh: '最后，多数手工工具可借 7 天，但电钻必须在 3 天内归还——否则每天收 4 澳元逾期费。激活会员卡时，请带上近期的电费单或驾照作为居住证明——护照不收，因为上面没有本地住址。',
            tags: [
              { phrase: 'seven days', type: 'trap', note: '普通手工工具借期，非电钻借期' },
              { phrase: 'power drills', type: 'anchor', note: '锁定电钻品类' },
              { phrase: 'three days', type: 'answer', note: '电钻最长借期为 3 天' },
              { phrase: 'passports aren\'t accepted', type: 'trap', note: '明确排除护照' },
              { phrase: 'electricity bill', type: 'answer', note: '居住证明文件之一（或 licence）' }
            ]
          }
        ],
        questions: [
          {
            id: 'L1_pB_1',
            num: 1,
            type: 'text',
            maxWords: 1,
            prompt: 'Applicant Surname: ____________',
            answer: 'Callahan',
            acceptedAnswers: ['Callahan', 'callahan'],
            evidenceLineId: 'l1b_2',
            paraphrasePair: ['My surname is Callahan—C-A-L-L-A-H-A-N', 'Applicant Surname'],
            trapType: '双写字母辨音（double L, not double N）',
            hint: '注意听哪一个辅音字母是双写，哪一个是单写。',
            explanation: '说话人特意补充 "double L, not double N"，准确拼写为 Callahan。'
          },
          {
            id: 'L1_pB_2',
            num: 2,
            type: 'text',
            maxWords: 2,
            prompt: 'Current tool collection address: ____________ Road',
            answer: '145 Wharf',
            acceptedAnswers: ['145 Wharf', '145 wharf'],
            evidenceLineId: 'l1b_3',
            paraphrasePair: ['pick up tools from our new depot on 145 Wharf Road', 'Current tool collection address'],
            trapType: '旧址与家庭住址双重干扰',
            hint: '题干已有 Road，注意排除搬离的 Creek Street 和申请人的 Banksia Avenue。',
            explanation: 'Creek Street 已搬离，Banksia Avenue 是申请人住址，当前取工具的新址是 145 Wharf（Road 已印在空格外，切勿重复写）。'
          },
          {
            id: 'L1_pB_3',
            num: 3,
            type: 'text',
            maxWords: 1,
            prompt: 'Standard annual fee for regular residents: $ ________',
            answer: '85',
            acceptedAnswers: ['85', 'eighty-five'],
            evidenceLineId: 'l1b_5',
            paraphrasePair: ['For regular residents it\'s 85 dollars a year', 'Standard annual fee'],
            trapType: '优惠价与押金数字连环干扰',
            hint: '60 是学生/退休优惠价，30 是重型机械押金，找普通居民年费。',
            explanation: '60 是 concession rate，30 是押金，普通居民标准年费为 85（货币符号 $ 已给出）。'
          },
          {
            id: 'L1_pB_4',
            num: 4,
            type: 'text',
            maxWords: 1,
            prompt: 'Maximum borrowing period for power drills: ________ days',
            answer: '3',
            acceptedAnswers: ['3', 'three'],
            evidenceLineId: 'l1b_6',
            paraphrasePair: ['power drills must be returned within three days', 'Maximum borrowing period for power drills'],
            trapType: '大类规则与特例规则切换（though）',
            hint: '7 天是普通手工工具，听到 though 后面的特例数字才是电钻借期！',
            explanation: '手工工具为 7 天，但转折词 though 后明确指出电钻必须在 3 天内归还。空格外已有 days，只填 3 或 three。'
          },
          {
            id: 'L1_pB_5',
            num: 5,
            type: 'text',
            maxWords: 1,
            prompt: 'Accepted proof of local address: a driver\'s licence or a recent ________ bill',
            answer: 'electricity',
            acceptedAnswers: ['electricity'],
            evidenceLineId: 'l1b_6',
            paraphrasePair: ['proof of residence', 'proof of local address'],
            trapType: '否定排除干扰（passports aren\'t accepted）',
            hint: '空格后已有 bill，只需要填一个表示水电煤类型的词。',
            explanation: '护照因不含本地住址被拒绝，接受的是驾照或近期电费单（electricity bill），空格外已有 bill 故只填 electricity。'
          }
        ]
      },
      {
        setId: 'L1_C',
        setLabel: 'Set C · 高难冲刺',
        difficultyBadge: '冲刺 8.0+',
        title: 'Part 4 仿生建筑与白蚁丘被动降温研究（英音学术独白）',
        scenario: '场景：建筑学教授讲授非洲津巴布韦东门中心如何借鉴白蚁丘气流机制实现零传统空调能耗，全程高密度学术同替与字数单复数精准考察。',
        accentLabel: '英音学术讲座 · UK',
        instruction: 'Write ONE WORD ONLY for each answer.',
        audioId: 'L1_pC',
        optionsBank: null,
        optionsBankTitle: '',
        lines: [
          {
            id: 'l1c_1',
            speaker: 'Lecturer',
            voice: 'en-GB-RyanNeural',
            text: 'In today\'s architecture seminar, we\'re examining biomimicry—specifically how the Eastgate Centre in Harare, Zimbabwe, manages to stay cool without relying on conventional air conditioning, cutting energy consumption by roughly ninety per cent.',
            zh: '今天的建筑研讨课我们研究仿生学——具体看津巴布韦哈拉雷的东门中心如何在不依赖传统空调的情况下保持凉爽，将能耗降低约 90%。',
            tags: [
              { phrase: 'biomimicry', type: 'anchor', note: '讲座总主题路标' }
            ]
          },
          {
            id: 'l1c_2',
            speaker: 'Lecturer',
            voice: 'en-GB-RyanNeural',
            text: 'Architect Mick Pearce drew direct inspiration from mounds built by African termites. Rather than sealing heat out completely, the insects continuously open and close tiny vents around the base of the mound to regulate internal airflow.',
            zh: '建筑师 Mick Pearce 直接从非洲白蚁建造的土丘中获得灵感。昆虫们并没有把热量完全隔绝在外，而是不断开合土丘底部的微小通风口来调节内部气流。',
            tags: [
              { phrase: 'open and close tiny vents', type: 'answer', note: '同替 adjust small openings → vents' },
              { phrase: 'regulate internal airflow', type: 'anchor', note: '定位空气流通功能' }
            ]
          },
          {
            id: 'l1c_3',
            speaker: 'Lecturer',
            voice: 'en-GB-RyanNeural',
            text: 'To replicate this thermal flywheel effect, Eastgate was constructed largely from thick concrete rather than glass curtain walls, because dense masonry absorbs daytime warmth far more slowly without raising indoor temperatures.',
            zh: '为了复制这种热飞轮效应，东门中心主要采用厚混凝土而非玻璃幕墙建造，因为致密的砖石结构吸收白天热量的速度要慢得多，不会推高室内温度。',
            tags: [
              { phrase: 'glass curtain walls', type: 'trap', note: 'rather than 后的对比排除材质' },
              { phrase: 'thick concrete', type: 'answer', note: '核心建筑材料（ONE WORD 压缩为 concrete）' }
            ]
          },
          {
            id: 'l1c_4',
            speaker: 'Lecturer',
            voice: 'en-GB-RyanNeural',
            text: 'Once dusk falls and outside air cools rapidly, low-power fans draw chilly night air through hollow floors, flushing the stored daytime heat out through tall chimneys along the roof.',
            zh: '一旦夜幕降临、室外空气迅速变凉，低功率风扇就会将清凉的夜风抽入中空楼板，将白天储存的热量通过屋顶一排高耸的烟囱排出。',
            tags: [
              { phrase: 'hollow floors', type: 'trap', note: '冷空气进入通道，非热量排出口' },
              { phrase: 'flushing the stored daytime heat out', type: 'anchor', note: '同替 expelled / released' },
              { phrase: 'tall chimneys', type: 'answer', note: '热量排出口复数名词 chimneys' }
            ]
          },
          {
            id: 'l1c_5',
            speaker: 'Lecturer',
            voice: 'en-GB-RyanNeural',
            text: 'Beyond environmental gains, the passive design saved over three million dollars in upfront equipment costs, allowing office rents inside the complex to remain noticeably lower than in neighbouring towers. However, Pearce warns that such systems perform poorly in humid climates where night-time cooling is minimal.',
            zh: '除了环保效益，这种被动式设计在前期设备费用上节省了三百多万美元，使大楼内的办公室租金明显低于周边写字楼。不过 Pearce 警告，这类系统在夜间降温极少的潮湿气候中表现不佳。',
            tags: [
              { phrase: 'office rents', type: 'answer', note: '商业优势核心词 rents（注意复数）' },
              { phrase: 'humid climates', type: 'answer', note: '适用局限条件核心形容词 humid' },
              { phrase: 'night-time cooling is minimal', type: 'anchor', note: '定位限制条件解释句' }
            ]
          }
        ],
        questions: [
          {
            id: 'L1_pC_1',
            num: 1,
            type: 'text',
            maxWords: 1,
            prompt: 'Termites maintain stable airflow by opening and shutting small ________ at the bottom of their mounds.',
            answer: 'vents',
            acceptedAnswers: ['vents'],
            evidenceLineId: 'l1c_2',
            paraphrasePair: ['tiny vents around the base', 'small ____ at the bottom'],
            trapType: '同替定位 + 复数 -s 必填',
            hint: 'at the bottom 同替 around the base，空前无冠词且有 small，注意复数！',
            explanation: 'around the base = at the bottom，tiny = small，核心复数名词为 vents。'
          },
          {
            id: 'L1_pC_2',
            num: 2,
            type: 'text',
            maxWords: 1,
            prompt: 'The Eastgate Centre uses heavy ________ instead of glass to absorb daytime heat gradually.',
            answer: 'concrete',
            acceptedAnswers: ['concrete'],
            evidenceLineId: 'l1c_3',
            paraphrasePair: ['constructed largely from thick concrete rather than glass', 'uses heavy ____ instead of glass'],
            trapType: '名词中心词压缩 + rather than 排除干扰',
            hint: 'instead of glass 对应 rather than glass，填被选用的建筑材料（1个词）。',
            explanation: 'thick 被题干同替为 heavy，核心不可数名词材料是 concrete。'
          },
          {
            id: 'L1_pC_3',
            num: 3,
            type: 'text',
            maxWords: 1,
            prompt: 'At night, stored warmth is pushed out of the building through rooftop ________.',
            answer: 'chimneys',
            acceptedAnswers: ['chimneys'],
            evidenceLineId: 'l1c_4',
            paraphrasePair: ['flushing the stored daytime heat out through tall chimneys along the roof', 'pushed out ... through rooftop ____'],
            trapType: '进入通道（floors）与排出口（chimneys）混淆',
            hint: 'floors 是冷风进入的位置，热量排出是通过屋顶上的哪种复数结构？',
            explanation: 'along the roof = rooftop，flushing heat out = pushed out，排热结构为复数 chimneys（注意拼写不是 chimnies）。'
          },
          {
            id: 'L1_pC_4',
            num: 4,
            type: 'text',
            maxWords: 1,
            prompt: 'Lower equipment expenses enabled the building to keep commercial ________ below local competitors.',
            answer: 'rents',
            acceptedAnswers: ['rents'],
            evidenceLineId: 'l1c_5',
            paraphrasePair: ['allowing office rents ... to remain noticeably lower', 'keep commercial ____ below'],
            trapType: '形容词同替（office → commercial）+ 复数尾音易漏',
            hint: 'office 被替换成了 commercial，找后面紧跟的复数名词。',
            explanation: 'office 同替为 commercial，neighbouring towers 同替为 local competitors，核心复数词为 rents。'
          },
          {
            id: 'L1_pC_5',
            num: 5,
            type: 'text',
            maxWords: 1,
            prompt: 'Limitation: the system is far less effective in ________ regions where evenings stay warm.',
            answer: 'humid',
            acceptedAnswers: ['humid'],
            evidenceLineId: 'l1c_5',
            paraphrasePair: ['perform poorly in humid climates', 'far less effective in ____ regions'],
            trapType: '词性预判（空格在名词 regions 前必填形容词）',
            hint: 'regions 对应 climates，填描述气候特征的形容词。',
            explanation: 'perform poorly = far less effective，climates = regions，修饰词为形容词 humid。'
          }
        ]
      }
    ],
    extraVariants: [
      {
        id: 'L1_t3',
        badge: '变式实战 3 · 邮政编码与姓名纠错（Part 1）',
        title: '宠物诊所初诊信息核对',
        scenario: '宠物主人电话登记住址邮编，中途发现看错旧信封并立刻更正',
        accentLabel: '英音 · UK',
        audioId: 'L1_t3',
        instruction: 'Write ONE WORD AND/OR A NUMBER.',
        lines: [
          {
            id: 'l1t3_1',
            speaker: 'Owner',
            voice: 'en-GB-RyanNeural',
            text: 'Our postcode is N-W-3, 5-J-P—oh hang on, that was our previous flat in Hampstead. The new one is N-W-6, 4-G-T. That\'s G for golf, T for tango.',
            zh: '我们的邮编是 NW3 5JP——哦等等，那是我们之前在汉普斯特德的旧公寓。新的是 NW6 4GT，G 是高尔夫的 G，T 是探戈的 T。',
            tags: [
              { phrase: 'N-W-3, 5-J-P', type: 'trap', note: '旧公寓作废邮编' },
              { phrase: 'oh hang on', type: 'anchor', note: '自我修正信号' },
              { phrase: 'N-W-6, 4-G-T', type: 'answer', note: '新住址真实邮编' }
            ]
          }
        ],
        type: 'text',
        maxWords: 2,
        prompt: 'Current Postcode: ____________',
        answer: 'NW6 4GT',
        acceptedAnswers: ['NW6 4GT', 'NW64GT', 'nw6 4gt'],
        evidenceLineId: 'l1t3_1',
        paraphrasePair: ['The new one is N-W-6, 4-G-T', 'Current Postcode'],
        trapType: '旧址自我修正 + G/J 易混字母',
        hint: '听到 oh hang on 立刻划掉前一组，留意 G for golf 防止听成 J！',
        explanation: 'NW3 5JP 是 previous flat 的旧邮编，当前有效邮编是 NW6 4GT。用语音字母 G for golf 明确区分 G 与 J。'
      },
      {
        id: 'L1_t4',
        badge: '变式实战 4 · 美音数字与日期换算（Part 1）',
        title: '图书馆古籍特藏室预约',
        scenario: '北美高校档案员说明预约日期变更与人数上限',
        accentLabel: '美音 · US',
        audioId: 'L1_t4',
        instruction: 'Write ONE WORD AND/OR A NUMBER.',
        lines: [
          {
            id: 'l1t4_1',
            speaker: 'Archivist',
            voice: 'en-US-JennyNeural',
            text: 'The Rare Books Room normally seats up to fourteen researchers, though while the east wing is being rewired this month we\'ve capped capacity at eight.',
            zh: '古籍室平时最多可容纳 14 名研究者，不过本月东翼在重新布线，我们把容量上限压到了 8 人。',
            tags: [
              { phrase: 'fourteen', type: 'trap', note: '平时正常容量，非本月临时上限' },
              { phrase: 'this month we\'ve capped capacity at eight', type: 'answer', note: '当前施工期间实际人数上限' }
            ]
          }
        ],
        type: 'text',
        maxWords: 1,
        prompt: 'Maximum number of visitors permitted this month: ________',
        answer: '8',
        acceptedAnswers: ['8', 'eight'],
        evidenceLineId: 'l1t4_1',
        paraphrasePair: ['capped capacity at eight', 'Maximum number ... permitted'],
        trapType: '常态与临时限制切换（normally... though this month...）',
        hint: '看清题干时间限定词 this month，不要被平时数字 14 骗走。',
        explanation: '14 是 normally 的常态上限；题干问的是 this month，对应 capped capacity at eight，填 8 或 eight。'
      },
      {
        id: 'L1_t5',
        badge: '变式实战 5 · Part 4 复数与字数压缩',
        title: '中世纪航海地图的原料',
        scenario: '历史讲座讲解羊皮纸航海图的防水涂层来源',
        accentLabel: '英音 · UK',
        audioId: 'L1_t5',
        instruction: 'Write ONE WORD ONLY.',
        lines: [
          {
            id: 'l1t5_1',
            speaker: 'Lecturer',
            voice: 'en-GB-SoniaNeural',
            text: 'To stop sea spray from blurring the ink, Mediterranean cartographers rubbed the charts with thin coats of melted beeswax rather than olive oil, which tended to turn rancid.',
            zh: '为了防止海浪水雾弄花墨水，地中海制图师会在海图上涂抹薄薄一层融化的蜂蜡，而不用容易变质的橄榄油。',
            tags: [
              { phrase: 'melted beeswax', type: 'answer', note: '核心防水材料：一词压缩为 beeswax' },
              { phrase: 'rather than olive oil', type: 'trap', note: '明确否决的对比项' }
            ]
          }
        ],
        type: 'text',
        maxWords: 1,
        prompt: 'Early sea charts were protected against saltwater damage using a layer of ________.',
        answer: 'beeswax',
        acceptedAnswers: ['beeswax'],
        evidenceLineId: 'l1t5_1',
        paraphrasePair: ['thin coats of melted beeswax', 'a layer of ____'],
        trapType: 'ONE WORD ONLY 砍修饰词 + rather than 排除',
        hint: 'olive oil 会变质被排除；melted beeswax 必须压成 1 个核心名词。',
        explanation: 'thin coats 对应 a layer of，sea spray 对应 saltwater；在 ONE WORD ONLY 限制下砍掉形容词 melted，保留合成名词 beeswax。'
      }
    ],
    extraExaminerChallenge: {
      prompt: '【考官思维反推】在 Part 4 填空（指令 ONE WORD ONLY）中，题干写着 "The soil lacks sufficient ________ to support tall trees."，录音原话是 "Because the ground doesn\'t contain enough essential nutrients, tall trees simply cannot survive."。最可能丢分的错误写法是哪一项？',
      options: [
        '填 nutrients（准确保留核心复数名词，符合字数与语法）',
        '填 essential nutrients（因为原话是形容词+名词，觉得漏了 essential 不完整）',
        '利用 sufficient = enough 和 lacks = doesn\'t contain 定位空位'
      ],
      correctIndex: 1,
      explanation: '考官刻意把录音设计成「形容词+名词」而指令给 ONE WORD ONLY，就是专门钓鱼贪心抄全的考生！填两个词 essential nutrients 直接 0 分，必须砍掉修饰词只留中心复数词 nutrients。'
    }
  },

  /* ==================== L2: 单选题 扩展库 ==================== */
  L2: {
    deepConcepts: [
      {
        id: 'L2_c1',
        title: '委婉否定 12 种英语句式（Polite Rejection Radar）',
        badge: 'Part 2/3 核心排雷',
        explanation: '英澳学术讨论和客户沟通极少直接说 "No, that\'s wrong"，而是用「先夸后砍」的委婉否定句式：前半句先给糖（That sounds lovely / In theory that makes sense），紧接着用 but / though / I\'m not convinced / a bit ambitious / tricky to pull off 彻底推翻。只听前半句肯定词就会精准踩坑。',
        realExamples: [
          {
            audio: 'Interviewing fifty commuters sounds thorough in theory, though we\'d never finish transcribing them before Friday.',
            trapOrRule: 'in theory..., though...（理论可行实则枪毙）',
            takeAway: '12 大高危委婉否定句型：sounds great in theory / I\'d love to, if only / a bit ambitious / not entirely convinced / tricky to justify / wouldn\'t really add much / nice idea, except / might stretch our budget / tempting, yet / used to work / easier said than done / I see where you\'re coming from, but...'
          },
          {
            audio: 'I see where you\'re coming from with the colour brochure, yet our readers mostly check updates on their phones.',
            trapOrRule: 'I see where you\'re coming from, yet...（礼貌否决）',
            takeAway: '凡是听到先共情再接 yet / however / still，立刻把前一个提议打叉！'
          }
        ],
        microDrill: {
          q: '导师对学生说："Adding a historical timeline is a tempting idea, though it might dilute your main argument." 导师的态度是？',
          options: [
            'A. 鼓励学生把历史时间线加进去',
            'B. 委婉建议不要加历史时间线，免得冲淡核心论点',
            'C. 认为历史时间线写得太简略了'
          ],
          answerIndex: 1,
          why: '"a tempting idea, though it might dilute..." 是典型的英式「先扬后抑」委婉否决，本质是不建议保留。'
        }
      },
      {
        id: 'L2_c2',
        title: '原词重现钓鱼机制（Verbatim-Keyword Baiting）',
        badge: '单选头号杀手',
        explanation: '雅思单选题里，80% 的错误选项都会刻意塞进录音里原封不动出现的实词（如 museum / budget / staff），但偷偷把它的修饰关系、否定状态或时间线改掉；而正确答案往往全程用「抽象同义改写」表达，听不到选项里的任何一个原词。',
        realExamples: [
          {
            audio: 'The council didn\'t cut our grant; the delay happened simply because the roof timber arrived six weeks late.',
            trapOrRule: '原词 grant / cut 是否定干扰，真实原因被改写',
            takeAway: '若 A 写 "a reduction in council funding"（原词钓鱼但被 didn\'t 否定），B 写 "a supply-chain holdup"（全词同替），闭眼选 B！'
          },
          {
            audio: 'Several students worried the exam would be harder, when in fact the pass rate climbed slightly.',
            trapOrRule: '原词 harder 出现在 worried（担忧）后而非事实',
            takeAway: '听到选项原词时先别激动，立刻检查它前面挂着什么动词（worried / used to / avoided / ruled out）。'
          }
        ],
        microDrill: {
          q: '录音说："Visitors rarely complain about ticket prices nowadays; what frustrates them is queueing twenty minutes just to store their coats." 题干问游客最不满的是？',
          options: [
            'A. the cost of admission tickets',
            'B. slow cloakroom service',
            'C. limited storage lockers for coats'
          ],
          answerIndex: 1,
          why: 'ticket prices 前有 rarely complain（原词钓鱼）；queueing twenty minutes to store coats 同义改写为 slow cloakroom service（B）；录音未提储物柜数量不足（C 无中生有）。'
        }
      },
      {
        id: 'L2_c3',
        title: '双人对话话语权与共识拍板（Speaker Dominance & Consensus）',
        badge: 'Part 3 必胜法',
        explanation: 'Part 3 单选题常问 "What do the students decide to do?" 或 "What does the tutor recommend?"。对话里 A 先抛一个方案，B 反驳并抛出方案二，有时 A 还会再次修正——必须盯紧最后「谁被说服了」以及带有拍板信号的确认句（Good point, let\'s stick with that / Fair enough, I\'ll go along with...）。',
        realExamples: [
          {
            audio: 'Ben: Let\'s open with climate graphs. Maya: Wouldn\'t a two-minute farmer interview grab more attention? Ben: Fair point—graphs can wait until slide five.',
            trapOrRule: 'Fair point = 被说服，最终拍板后者的方案',
            takeAway: '题干问 "How will they start the presentation?" 答案是采访片段而非数据图表！'
          },
          {
            audio: 'Tutor: You could compare six supermarkets, or go deeper into just two local chains. Student: Two sounds far more manageable—let\'s narrow it down.',
            trapOrRule: '导师给双选项 + 学生拍板落地',
            takeAway: '注意题干主语！问 "What does the tutor suggest?" 要看导师倾向，问 "What do they agree on?" 必须等双方都点头。'
          }
        ],
        microDrill: {
          q: '问 "What do the students agree to change in their survey?" A说："Maybe shorten the questions?" B说："Actually the wording is fine, it\'s the sample size that\'s too small." A说："True, let\'s recruit thirty more volunteers." 答案应选？',
          options: [
            'A. simplify the wording of the questions',
            'B. increase the number of respondents',
            'C. cut out half of the survey items'
          ],
          answerIndex: 1,
          why: 'A 的缩短/改措辞提议被 B 的 the wording is fine 否决，随后 A 用 True 同意扩大样本量（recruit thirty more volunteers = increase the number of respondents）。'
        }
      },
      {
        id: 'L2_c4',
        title: '预期与现实反差信号（Expectation vs Reality Contrast）',
        badge: '高分转折雷达',
        explanation: 'Part 2 介绍项目和 Part 3 复盘实验时，考官极爱构建「原本以为 X，实际上却是 Y」的心理落差。只要听到 I assumed / we expected / at first glance / supposedly / on paper，大脑就必须亮起黄灯：前面全是铺垫炮灰，紧跟在 whereas / in reality / turned out / surprisingly 后面的才是真答案！',
        realExamples: [
          {
            audio: 'We expected the elderly participants to struggle with the tablet interface, yet they mastered it faster than the teenagers.',
            trapOrRule: 'expected... yet...（预期彻底反转）',
            takeAway: '题干若问 "What surprised the researchers?" 答案是老年人上手比青少年更快，而非老年人遇到困难。'
          },
          {
            audio: 'On paper the coastal route looked flatter, though once we cycled it, the headwinds made it exhausting.',
            trapOrRule: 'on paper... though once...（纸面印象 vs 真实体验）',
            takeAway: 'on paper / theoretically 后面出现的一切描述，在单选题里 95% 都是错误干扰项。'
          }
        ],
        microDrill: {
          q: '录音说："I\'d braced myself for a noisy, chaotic factory floor, so walking into an almost silent automated hall caught me completely off guard." 说话人对工厂最意外的是？',
          options: [
            'A. the high level of noise from the machines',
            'B. how quiet the working environment was',
            'C. the number of staff operating the hall'
          ],
          answerIndex: 1,
          why: 'braced myself for noisy 是事前预期（炮灰），caught me completely off guard 锁定真正意外之处：almost silent（非常安静）。'
        }
      },
      {
        id: 'L2_c5',
        title: '选项极端词与温和词辨别（Extreme vs Hedged Modifiers）',
        badge: '审题预判技巧',
        explanation: '雅思学术语境极其克制严谨。如果某个选项出现 only / always / completely / every / entirely / impossible 这类绝对化极端词，而录音说的是 largely / occasionally / tended to / some，该选项几乎必错；相反，带有 mainly / partially / a wider range of / likely to 等温和限定词的选项往往更贴合原意。',
        realExamples: [
          {
            audio: 'While several cafés stopped offering single-use cups, a handful near the station kept them for express commuters.',
            trapOrRule: 'several ≠ all（范围绝对化篡改）',
            takeAway: '若选项写 "All local cafés banned disposable cups"，哪怕录音提到了停用一次性杯子，也因 All 绝对化而直接淘汰！'
          },
          {
            audio: 'The software occasionally freezes when importing massive video files, though day-to-day editing runs smoothly.',
            trapOrRule: 'occasionally ≠ constantly / unusable',
            takeAway: '遇到 "frequently crashes during normal use" 立刻排除，寻找 "experiences minor issues with large files"。'
          }
        ],
        microDrill: {
          q: '录音说："The restoration focused mainly on repairing the stained-glass windows, while leaving the oak benches untouched." 以下哪个选项表述严谨正确？',
          options: [
            'A. Every part of the chapel interior was completely replaced.',
            'B. The project concentrated primarily on restoring the glasswork.',
            'C. The oak benches were the only items that needed urgent repair.'
          ],
          answerIndex: 1,
          why: 'A 的 Every/completely 绝对化错误；C 把 untouched 偷换成 only items needed repair；B 用 concentrated primarily on 精准同替 focused mainly on。'
        }
      }
    ],
    bandClinic: [
      {
        scenario: 'Part 2 城市湿地公园改造 · 大众误解 + 真正动因',
        audioExcerpt: '"Most newspapers claimed the city created the wetland to attract migrating birds, and certainly birdwatchers love it now. Still, the council\'s actual trigger was preventing winter storm water from flooding the southern subway line."',
        question: 'What was the council\'s primary reason for building the urban wetland?',
        band55Mistake: '一听到 newspapers claimed 和 attract migrating birds、birdwatchers love it 就选了 A（provide a sanctuary for wild birds），把「附带效果与媒体猜测」当成了「市政真正动因」。',
        band85Process: '审题圈出 primary reason 和 council；听到 Most newspapers claimed 立刻打上「传言炮灰」标签；等转折词 Still + actual trigger 出现后，把 preventing winter storm water from flooding 精准映射到 B（reduce flood risk to transport infrastructure）。',
        keyDiff: '5.5 分听见正面结果就选，8.5 分死咬题干限定词「primary reason」并过滤「附带好处」。'
      },
      {
        scenario: 'Part 3 论文文献评述 · 委婉否定 + 语调反转',
        audioExcerpt: '"Student: Professor Patel\'s 2018 paper is cited everywhere, so I planned to use her model. Tutor: It\'s certainly influential, though her data came exclusively from rural clinics, whereas your dissertation examines inner-city hospitals."',
        question: 'Why does the tutor advise against using Professor Patel\'s model?',
        band55Mistake: '听到 cited everywhere 和 certainly influential 觉得导师在夸这篇论文，或者错选了「数据过时（outdated）」——完全凭常识脑补，没听清 whereas 后面的样本场景不匹配！',
        band85Process: '听见 certainly influential 立刻预判后面有 though 转折；抓住核心对比 rural clinics vs inner-city hospitals，直接锁定选项「the research context differs from the student\'s focus」，绝不脑补 outdated。',
        keyDiff: '8.5 分只认录音里的真实逻辑链（农村 vs 市中心），绝不凭「2018年」脑补「过时」。'
      },
      {
        scenario: 'Part 3 小组展示复盘 · 题干主语张冠李戴',
        audioExcerpt: '"Chloe: I felt the Q&A went on far too long and dragged the pace down. Sam: Really? I thought the audience questions were the liveliest bit—my only regret was rushing through the methodology slides."',
        question: 'What is Sam dissatisfied with regarding the presentation?',
        band55Mistake: '没看清题干问的是 Sam 而不是 Chloe，听到 Chloe 吐槽 Q&A went on too long 非常响亮清晰，直接选了「the length of the question session」。',
        band85Process: '读题时用重圈标出主语 Sam 和情感词 dissatisfied；Chloe 说话时主动过滤（她不是目标人物）；切到 Sam 声音后锁定情绪锚点 my only regret，将 rushing through the methodology slides 同替为「covering the research method too hastily」。',
        keyDiff: '5.5 分只听谁声音清楚，8.5 分先锁死题干人名，把另一个人的观点直接屏蔽。'
      }
    ],
    phoneticLab: [
      {
        feature: '英式降升调（Fall-Rise Intonation）隐含的「但是/保留态度」',
        accent: '英音 UK',
        written: 'Well, the design is certainly original...',
        soundsLike: 'original 尾音先降后微微上扬（↗），听起来客气却留着半截话',
        tip: '在 Part 3 里，英音导师如果拖长 Well... 并用降升调夸某件事（interesting↗ / ambitious↗），99% 下半句就要委婉否决，马上准备听转折！'
      },
      {
        feature: '否定缩略词 can\'t vs can 在英澳美三音中的本质区别',
        accent: '通用连读',
        written: 'We can\'t fund it / We can fund it',
        soundsLike: '英澳音 can\'t 是长元音 /kɑːnt/（卡恩特），can 弱读为 /kən/；美音 can\'t 是重读 /kænt/（收尾喉塞音，常吞掉 /t/）',
        tip: '别指望听美音 can\'t 末尾的 /t/！区分美音肯定与否定的秘诀是重音与元音饱满度：肯定 can 极轻极短（/kən/），否定 can\'t 又重又长（/kæ̃ʔ/）。'
      },
      {
        feature: '澳音陈述句尾音上扬（High Rising Terminal / Uptalk）',
        accent: '澳音 AU',
        written: 'So we moved the workshop to the harbour gallery?',
        soundsLike: '陈述事实但句尾声调像问句一样轻轻上扬',
        tip: '澳洲说话人讲完一个事实经常尾音微扬，千万别误以为她在「反问、怀疑或否定」，要结合词汇本身判断这其实是确定的陈述！'
      }
    ],
    extraPracticeSets: [
      {
        setId: 'L2_B',
        setLabel: 'Set B · 进阶排雷',
        difficultyBadge: '进阶 7.0',
        title: 'Part 2 城市屋顶微农场导览介绍（英音独白）',
        scenario: '场景：伦敦一座改建自旧多层停车场的屋顶农场负责人向参观者介绍选址动因、灌溉改造、本地合作方式及近期开放调整。',
        accentLabel: '英音独白 · UK',
        instruction: 'Choose the correct letter, A, B or C.',
        audioId: 'L2_pB',
        optionsBank: null,
        optionsBankTitle: '',
        lines: [
          {
            id: 'l2b_1',
            speaker: 'Manager',
            voice: 'en-GB-SoniaNeural',
            text: 'Welcome to SkyPatch Urban Farm! People often assume we picked this former multi-storey car park because the rent was dirt cheap, or because the views draw tourists. In truth, very few commercial rooftops can carry the sheer weight of saturated soil beds—whereas a concrete parking deck was already engineered for heavy vehicles.',
            zh: '欢迎来到 SkyPatch 城市农场！人们常以为我们选这座旧多层停车场是因为租金极低，或者风景能吸引游客。实际上，极少有商业屋顶能承受浸透水的土床重量——而混凝土停车楼板原本就是按承重车辆设计的。',
            tags: [
              { phrase: 'People often assume', type: 'trap', note: '大众误解预警信号' },
              { phrase: 'rent was dirt cheap', type: 'trap', note: '误解炮灰 1（租金便宜）' },
              { phrase: 'In truth', type: 'anchor', note: '真实原因反转锚点' },
              { phrase: 'carry the sheer weight of saturated soil beds', type: 'answer', note: '同替 structural load capacity（承重能力）' }
            ]
          },
          {
            id: 'l2b_2',
            speaker: 'Manager',
            voice: 'en-GB-SoniaNeural',
            text: 'Our first summer taught us a tough lesson about watering. We initially installed overhead sprinklers linked to timers, thinking they\'d save labour, yet strong winds up on the sixth floor blew half the mist straight off the ledge. Switching to buried drip tubes solved that completely and cut our mains water bill by forty per cent.',
            zh: '第一个夏天我们在浇水上吃了大亏。最初我们装了定时高架喷头，以为能省人工，结果六楼的大风把一半水雾直接吹出了屋顶边缘。换成地下滴灌管彻底解决了这个问题，还让我们的自来水费降了四成。',
            tags: [
              { phrase: 'overhead sprinklers', type: 'trap', note: '最初安装但失败的旧设备' },
              { phrase: 'strong winds up on the sixth floor blew half the mist straight off', type: 'answer', note: '更换原因：高空大风导致水雾大量吹散浪费' },
              { phrase: 'save labour', type: 'trap', note: '原以为的好处，非更换原因' }
            ]
          },
          {
            id: 'l2b_3',
            speaker: 'Manager',
            voice: 'en-GB-SoniaNeural',
            text: 'Unlike many city farms that sell boxed veg directly to households, we supply ninety per cent of our harvest to six independent restaurants within two streets. The chefs don\'t demand identical-looking carrots—they care far more about leaves cut two hours before dinner service than about supermarket cosmetics.',
            zh: '不像很多城市农场把蔬菜箱直接卖给家庭，我们把九成收成供应给两条街以内的六家独立餐厅。主厨们不要求胡萝卜长得一模一样——相比超市那种完美外观，他们更看重晚市前两小时刚采摘的新鲜菜叶。',
            tags: [
              { phrase: 'Unlike many city farms that sell boxed veg directly to households', type: 'trap', note: '排除面向家庭零售' },
              { phrase: 'don\'t demand identical-looking carrots', type: 'answer', note: '合作原因：餐厅看重极速新鲜度而非卖相统一' }
            ]
          },
          {
            id: 'l2b_4',
            speaker: 'Manager',
            voice: 'en-GB-SoniaNeural',
            text: 'Finally, a quick word about our weekend workshops. We\'re keeping the popular composting classes running every Saturday, though from next month we\'re pausing the beekeeping taster sessions while we relocate the hives further away from the café seating area—several guests felt nervous eating lunch beside busy flight paths.',
            zh: '最后简单说一下周末工作坊。受欢迎的堆肥课每周六照常开设，不过从下个月起我们会暂停养蜂体验课，因为要把蜂箱迁离咖啡座区更远一些——好几位客人觉得在蜜蜂忙碌的飞行路线旁吃午饭很紧张。',
            tags: [
              { phrase: 'keeping the popular composting classes running', type: 'trap', note: '堆肥课照常开，没暂停' },
              { phrase: 'pausing the beekeeping taster sessions', type: 'anchor', note: '锁定暂停调整的项目' },
              { phrase: 'relocate the hives further away from the café seating area', type: 'answer', note: '暂停原因：把蜂箱移离餐饮区顾及访客安心' }
            ]
          }
        ],
        questions: [
          {
            id: 'L2_pB_1',
            num: 1,
            type: 'radio',
            prompt: 'Why did the founders choose this former car park for SkyPatch Urban Farm?',
            options: [
              'A. Its rooftop rental cost was unusually affordable.',
              'B. Its concrete structure could support heavy wet soil.',
              'C. Its scenic views attracted high tourist footfall.'
            ],
            answer: 'B',
            evidenceLineId: 'l2b_1',
            paraphrasePair: ['carry the sheer weight of saturated soil beds', 'support heavy wet soil'],
            trapType: '大众误解钓鱼（People often assume... In truth...）',
            hint: '跳过 People often assume 后面的两个猜测，盯紧 In truth 后的建筑工程优势。',
            explanation: 'A（低租金）和 C（游客风景）都被 People often assume 判定为误解；In truth 后指出混凝土停车楼板能承受湿润土床的巨大重量，对应 B。'
          },
          {
            id: 'L2_pB_2',
            num: 2,
            type: 'radio',
            prompt: 'Why did the farm replace its original overhead sprinkler system?',
            options: [
              'A. It required too much manual supervision by staff.',
              'B. High rooftop winds wasted a large portion of the water.',
              'C. Its electronic timers broke down during hot weather.'
            ],
            answer: 'B',
            evidenceLineId: 'l2b_2',
            paraphrasePair: ['strong winds ... blew half the mist straight off the ledge', 'High rooftop winds wasted a large portion of the water'],
            trapType: '预期好处 vs 真实故障原因',
            hint: '喷头本来是为了省人工（排除 A），但六楼大风导致了什么后果？',
            explanation: 'timers 和 save labour 是最初选择喷头的设想（A、C 均错），真实替换原因是六楼强风吹散了一半水雾，对应 B。'
          },
          {
            id: 'L2_pB_3',
            num: 3,
            type: 'radio',
            prompt: 'What advantage of supplying local restaurants does the manager highlight?',
            options: [
              'A. Chefs value freshness over uniform appearance.',
              'B. Restaurants pay higher prices than household subscribers.',
              'C. Delivery vans can reach them faster than outer suburbs.'
            ],
            answer: 'A',
            evidenceLineId: 'l2b_3',
            paraphrasePair: ['care far more about leaves cut two hours before dinner ... than about supermarket cosmetics', 'value freshness over uniform appearance'],
            trapType: '常识脑补干扰（未提价格高低或货车配送）',
            hint: '主厨们不在乎胡萝卜长得是否一模一样，他们在乎的是什么？',
            explanation: '录音明确对比了「开餐前两小时鲜采」与「超市整齐外观（supermarket cosmetics / identical-looking）」，完美同替 A；B 和 C 均未提及。'
          },
          {
            id: 'L2_pB_4',
            num: 4,
            type: 'radio',
            prompt: 'Why are the beekeeping taster sessions being temporarily suspended next month?',
            options: [
              'A. Attendance has dropped compared with composting classes.',
              'B. The hives are being moved away from dining visitors.',
              'C. A shortage of protective suits has delayed bookings.'
            ],
            answer: 'B',
            evidenceLineId: 'l2b_4',
            paraphrasePair: ['relocate the hives further away from the café seating area', 'moved away from dining visitors'],
            trapType: '同类活动混淆（composting 正常开）+ 细节精准同替',
            hint: '堆肥课没有受影响，找蜂箱（hives）与咖啡座区（café seating area）的关系。',
            explanation: '因客人觉得在蜜蜂飞行路线旁吃午饭很紧张，农场决定将蜂箱迁离咖啡座区，故暂停下月体验课，对应 B。'
          }
        ]
      },
      {
        setId: 'L2_C',
        setLabel: 'Set C · 高难冲刺',
        difficultyBadge: '冲刺 8.0+',
        title: 'Part 3 音乐对专注力影响的心理实验复盘（英美学术讨论）',
        scenario: '场景：两名心理学研究生与导师/同伴复盘「背景音乐对记忆任务的影响」实验设计，高频出现委婉否决、预期反转与主语分歧。',
        accentLabel: '英美双人学术讨论 · UK/US',
        instruction: 'Choose the correct letter, A, B or C.',
        audioId: 'L2_pC',
        optionsBank: null,
        optionsBankTitle: '',
        lines: [
          {
            id: 'l2c_1',
            speaker: 'Ethan',
            voice: 'en-US-GuyNeural',
            text: 'Before we write up the lab report on background music and reading recall, I was honestly shocked by the classical-music group. I\'d assumed they\'d outperform the silent control group, yet their scores were virtually identical—it was only the pop-with-lyrics track that dragged comprehension sharply downward.',
            zh: '在我们写背景音乐与阅读记忆实验报告前，古典音乐组真的让我大吃一惊。我原本以为他们会胜过静音对照组，结果分数几乎一模一样——只有带歌词的流行乐轨道把理解分大幅拉低了。',
            tags: [
              { phrase: 'I\'d assumed they\'d outperform the silent control group', type: 'trap', note: '事前错误预期' },
              { phrase: 'scores were virtually identical', type: 'answer', note: '古典乐与静音组无显著差异' },
              { phrase: 'pop-with-lyrics track that dragged comprehension sharply downward', type: 'anchor', note: '真正拉低分数的是带歌词流行乐' }
            ]
          },
          {
            id: 'l2c_2',
            speaker: 'Nadia',
            voice: 'en-GB-SoniaNeural',
            text: 'Right, which fits the phonological interference theory—your brain competes to process sung words and printed words at the same time. What worries me, though, is our participant pool. Testing forty undergraduates in one afternoon gave us plenty of numbers, yet almost all of them were music majors who already study with headphones on.',
            zh: '对，这符合语音干扰理论——大脑会同时争夺处理唱词和文字的资源。不过让我担心的是我们的被试群体。一个下午测了 40 名本科生，数据量确实够，但他们几乎全是习惯戴耳机学习的音乐系学生。',
            tags: [
              { phrase: 'gave us plenty of numbers', type: 'trap', note: '样本量并不小，排除样本太少' },
              { phrase: 'What worries me, though', type: 'anchor', note: 'Nadia 核心担忧信号' },
              { phrase: 'almost all of them were music majors', type: 'answer', note: '样本缺乏代表性（同质化偏差）' }
            ]
          },
          {
            id: 'l2c_3',
            speaker: 'Ethan',
            voice: 'en-US-GuyNeural',
            text: 'Good catch—we\'ll have to flag that in the limitations section. Speaking of the write-up, should we include the raw reaction-time spreadsheets in the main body so Dr Evans sees every single trial?',
            zh: '抓得好——我们得在局限性章节注明这一点。说到写报告，我们要不要把原始反应时表格直接放进正文，让 Evans 博士看到每一次测试？',
            tags: [
              { phrase: 'raw reaction-time spreadsheets in the main body', type: 'trap', note: 'Ethan 试探性提议，待评估' }
            ]
          },
          {
            id: 'l2c_4',
            speaker: 'Nadia',
            voice: 'en-GB-SoniaNeural',
            text: 'I see why you\'d want to show thoroughness, Ethan, though pages of raw numbers will clutter the narrative and push us way over the word-equivalent layout limit. If we summarize the averages in a single bar chart and tuck the spreadsheets into an appendix, she still gets full transparency without wading through noise.',
            zh: '我明白你想展示严谨性，Ethan，不过满页原始数字会把行文弄乱，还会让我们严重超出篇幅限制。如果我们用一张柱状图汇总均值、把表格塞进附录，她照样能看到完整数据，又不用在杂乱数字里翻找。',
            tags: [
              { phrase: 'I see why you\'d want to show thoroughness, Ethan, though', type: 'anchor', note: '经典委婉否定转折' },
              { phrase: 'summarize the averages in a single bar chart and tuck the spreadsheets into an appendix', type: 'answer', note: '正文放汇总图，原始表移至附录' }
            ]
          },
          {
            id: 'l2c_5',
            speaker: 'Ethan',
            voice: 'en-US-GuyNeural',
            text: 'Fair enough, let\'s put the raw tables in the appendix. One last thing: for our follow-up study next semester, I\'d love to test older adults in noisy cafés, whereas Dr Evans nudged us toward comparing white noise against instrumental jazz in the lab first. Honestly, her route avoids a dozen uncontrolled café variables, so I\'m leaning her way.',
            zh: '有道理，那就把原始表放附录。最后一件事：下学期的后续研究，我本来很想去嘈杂咖啡馆测老年人，而 Evans 博士建议我们先在实验室里对比白噪音和纯音乐爵士。说实话，她的方案能避开咖啡馆里十几个不可控变量，所以我偏向按她说的来。',
            tags: [
              { phrase: 'older adults in noisy cafés', type: 'trap', note: 'Ethan 原本想做但最终放弃的方案' },
              { phrase: 'comparing white noise against instrumental jazz in the lab', type: 'answer', note: '最终偏向采纳的后续实验方案' },
              { phrase: 'avoids a dozen uncontrolled café variables, so I\'m leaning her way', type: 'anchor', note: '拍板采纳导师建议的明确理由' }
            ]
          }
        ],
        questions: [
          {
            id: 'L2_pC_1',
            num: 1,
            type: 'radio',
            prompt: 'What surprised Ethan most about the results of the reading recall experiment?',
            options: [
              'A. Classical music failed to produce higher scores than silence.',
              'B. Pop songs with lyrics improved participants\' reading speed.',
              'C. The silent control group performed worse than expected.'
            ],
            answer: 'A',
            evidenceLineId: 'l2c_1',
            paraphrasePair: ['assumed they\'d outperform the silent control group, yet their scores were virtually identical', 'Classical music failed to produce higher scores than silence'],
            trapType: '预期反转（assumed... yet virtually identical）',
            hint: '古典乐并没有赢过静音组，而带歌词流行乐是拉低（而非提高）理解分。',
            explanation: 'Ethan 原本以为古典乐会胜过静音组，结果二者分数几乎一致（virtually identical），对应 A；B 与原文相反，C 未提及。'
          },
          {
            id: 'L2_pC_2',
            num: 2,
            type: 'radio',
            prompt: 'What flaw does Nadia identify in the way participants were recruited?',
            options: [
              'A. Too few undergraduates took part to make the statistics valid.',
              'B. Testing everyone in a single afternoon caused fatigue.',
              'C. The group was heavily skewed towards students with musical training.'
            ],
            answer: 'C',
            evidenceLineId: 'l2c_2',
            paraphrasePair: ['almost all of them were music majors', 'heavily skewed towards students with musical training'],
            trapType: '原词钓鱼（forty undergraduates / one afternoon 均非缺陷）',
            hint: 'Nadia 肯定了人数足够（plenty of numbers），真正的隐患在专业背景上！',
            explanation: 'Nadia 明确指出人数够（排除 A），也没提疲劳（排除 B），核心缺陷是几乎全为音乐专业学生，样本不具普遍代表性，对应 C。'
          },
          {
            id: 'L2_pC_3',
            num: 3,
            type: 'radio',
            prompt: 'What do Ethan and Nadia agree to do with the raw reaction-time spreadsheets?',
            options: [
              'A. Omit them entirely to keep the report concise.',
              'B. Move them to an appendix while showing summary charts in the main text.',
              'C. Place them in the main body so Dr Evans can check each trial.'
            ],
            answer: 'B',
            evidenceLineId: 'l2c_4',
            paraphrasePair: ['summarize the averages in a single bar chart and tuck the spreadsheets into an appendix', 'Move them to an appendix while showing summary charts in the main text'],
            trapType: '委婉否决 + 双人最终共识拍板',
            hint: 'Ethan 最初想放正文（C），Nadia 委婉否决后提出了什么折中方案？',
            explanation: 'Nadia 委婉否决了放正文（C），提议正文放汇总柱状图、原始表进附录，Ethan 在下句用 Fair enough 拍板同意，对应 B（非完全删除 A）。'
          },
          {
            id: 'L2_pC_4',
            num: 4,
            type: 'radio',
            prompt: 'Why is Ethan now inclined to follow Dr Evans\'s proposal for the next study?',
            options: [
              'A. It will be cheaper to recruit lab volunteers than café customers.',
              'B. It keeps environmental distractions under tighter experimental control.',
              'C. It allows them to test older adults alongside undergraduates.'
            ],
            answer: 'B',
            evidenceLineId: 'l2c_5',
            paraphrasePair: ['avoids a dozen uncontrolled café variables', 'keeps environmental distractions under tighter experimental control'],
            trapType: '个人偏好放弃 + 实验室控制变量同义替换',
            hint: '去咖啡馆有什么科研硬伤？对照 "avoids a dozen uncontrolled café variables"。',
            explanation: 'Ethan 放弃咖啡馆老年人方案（排除 C），原因不是省钱（排除 A），而是实验室路线能避免大量不可控变量，对应 B。'
          }
        ]
      }
    ],
    extraVariants: [
      {
        id: 'L2_t3',
        badge: '变式实战 3 · 委婉否决三连（Part 3 选题讨论）',
        title: '城市单车车道评估方案选定',
        scenario: '学生提出三种调研方法，导师逐一委婉筛掉两个，只留一个可行方案',
        accentLabel: '澳音双人 · AU',
        audioId: 'L2_t3',
        instruction: 'Choose the correct letter, A, B or C.',
        lines: [
          {
            id: 'l2t3_1',
            speaker: 'Student',
            voice: 'en-AU-WilliamNeural',
            text: 'For the cycling lane audit, I could either mount GoPro cameras on riders\' helmets, stand at intersections counting bikes, or pull six months of municipal traffic-sensor logs.',
            zh: '做单车车道评估的话，我可以给骑手头盔装 GoPro，或者站在路口人工数车，或者调取六个月的市政交通传感器日志。',
            tags: []
          },
          {
            id: 'l2t3_2',
            speaker: 'Tutor',
            voice: 'en-AU-NatashaNeural',
            text: 'Helmet footage sounds exciting, though getting ethics clearance for filming passers-by takes months. Manual counting only captures a tiny snapshot, whereas the council\'s anonymised sensor logs are already open-access and cover winter as well as summer.',
            zh: '头盔录像听起来很酷，但拍摄路人的伦理审批得花好几个月。人工计数只能抓到极短片段，而市政的匿名传感器日志已经公开开放，而且冬夏数据全覆盖。',
            tags: [
              { phrase: 'getting ethics clearance for filming passers-by takes months', type: 'trap', note: '委婉枪毙头盔录像（伦理审批太慢）' },
              { phrase: 'only captures a tiny snapshot', type: 'trap', note: '否决人工计数（样本过窄）' },
              { phrase: 'anonymised sensor logs are already open-access', type: 'answer', note: '唯一强推方案：市政公开传感器数据' }
            ]
          }
        ],
        type: 'radio',
        prompt: 'Which data-collection method does the tutor recommend for the cycling audit?',
        options: [
          'A. recording journeys with helmet-mounted cameras',
          'B. conducting manual bicycle counts at junctions',
          'C. analysing existing public traffic-sensor records'
        ],
        answer: 'C',
        evidenceLineId: 'l2t3_2',
        paraphrasePair: ['municipal traffic-sensor logs ... already open-access', 'existing public traffic-sensor records'],
        trapType: '先扬后抑委婉排雷（sounds exciting, though...）',
        hint: 'A 卡在伦理审批，B 只能抓极短片段，听 whereas 后真正被肯定的方案。',
        explanation: '导师用伦理耗时否决 A，用样本太窄否决 B，用 whereas 转出既公开又跨季节的市政传感器日志，对应 C。'
      },
      {
        id: 'L2_t4',
        badge: '变式实战 4 · 极端词排雷（Part 2 展馆公告）',
        title: '海洋博物馆夜间开放须知',
        scenario: '馆方广播告知夜间特别开放的展厅范围与票务安排',
        accentLabel: '英音 · UK',
        audioId: 'L2_t4',
        instruction: 'Choose the correct letter, A, B or C.',
        lines: [
          {
            id: 'l2t4_1',
            speaker: 'Announcer',
            voice: 'en-GB-RyanNeural',
            text: 'During our Friday Lates evenings, most permanent galleries stay illuminated until nine, although the deep-sea coral tank closes at seven so the marine life can rest in darkness. Standard daytime tickets remain valid if you want to stay on.',
            zh: '周五夜场开放期间，大多数常设展厅会亮灯到九点，不过深海珊瑚缸七点关闭，好让海洋生物在黑暗中休息。如果你想留到夜场，白天标准门票依然有效。',
            tags: [
              { phrase: 'most permanent galleries stay illuminated until nine', type: 'anchor', note: 'most 而非 all，排除极端词选项' },
              { phrase: 'deep-sea coral tank closes at seven', type: 'trap', note: '有特例七点闭馆，证伪“全部展厅开到九点”' },
              { phrase: 'Standard daytime tickets remain valid', type: 'answer', note: '日间票可继续留场，无需另买夜场票' }
            ]
          }
        ],
        type: 'radio',
        prompt: 'What is true about the museum\'s Friday Lates evenings?',
        options: [
          'A. Every gallery in the building remains open until 9 p.m.',
          'B. Visitors holding daytime passes do not need to buy a separate entry ticket.',
          'C. The coral tank is the only exhibition open after 7 p.m.'
        ],
        answer: 'B',
        evidenceLineId: 'l2t4_1',
        paraphrasePair: ['Standard daytime tickets remain valid if you want to stay on', 'do not need to buy a separate entry ticket'],
        trapType: '极端词（Every / only）双重陷阱',
        hint: '看到选项里的 Every 和 only 立刻提高警惕，核对珊瑚缸是开还是关！',
        explanation: 'A 的 Every 被珊瑚缸 7 点关闭证伪；C 把珊瑚缸 7 点关闭说反成了唯一开放；日间票继续有效精准对应 B。'
      },
      {
        id: 'L2_t5',
        badge: '变式实战 5 · 预期落差与真实评价（Part 3 实习复盘）',
        title: '设计工作室暑期实习感受',
        scenario: '学生向学姐分享进入知名建筑事务所实习后的最大意外发现',
        accentLabel: '美音 · US',
        audioId: 'L2_t5',
        instruction: 'Choose the correct letter, A, B or C.',
        lines: [
          {
            id: 'l2t5_1',
            speaker: 'Claire',
            voice: 'en-US-JennyNeural',
            text: 'Everyone warned me a top architecture firm would mean endless coffee runs and zero creative input. Actually, the senior partners invited interns into every client brainstorm from week one—what really wore me out wasn\'t the hierarchy, it was how abruptly project briefs changed overnight.',
            zh: '大家都警告我说，去顶尖建筑事务所肯定天天端咖啡、毫无创意参与权。实际上，高级合伙人第一周就让实习生参加每次客户头脑风暴——真正让我筋疲力尽的不是等级森严，而是项目需求一夜之间说变就变。',
            tags: [
              { phrase: 'endless coffee runs and zero creative input', type: 'trap', note: '他人警告的刻板印象（炮灰）' },
              { phrase: 'what really wore me out', type: 'anchor', note: '真正困难锚点' },
              { phrase: 'how abruptly project briefs changed overnight', type: 'answer', note: '真正痛点：客户/项目要求频繁突发变更' }
            ]
          }
        ],
        type: 'radio',
        prompt: 'What did Claire find most challenging during her architecture internship?',
        options: [
          'A. being excluded from creative meetings with clients',
          'B. dealing with sudden last-minute alterations to project requirements',
          'C. working under strict hierarchical rules from senior partners'
        ],
        answer: 'B',
        evidenceLineId: 'l2t5_1',
        paraphrasePair: ['how abruptly project briefs changed overnight', 'sudden last-minute alterations to project requirements'],
        trapType: '刻板预期全面反转（Everyone warned me... Actually...）',
        hint: 'A 和 C 都是别人事前吓唬她的传言，听 what really wore me out 后面！',
        explanation: 'A 被 invited interns into every client brainstorm 推翻；C 被 wasn\'t the hierarchy 推翻；真正让她疲惫的是项目简报一夜剧变，对应 B。'
      }
    ],
    extraExaminerChallenge: {
      prompt: '【考官思维反推】在 Part 3 单选题中，选项 A 写着 "The data is completely unreliable"，选项 B 写着 "The sample size was insufficient"，选项 C 写着 "Some questionnaire items were phrased ambiguously"。录音说："The responses look solid overall and we hit our target sample, though two of the survey questions could be read in two different ways." 为什么绝不能选 A？',
      options: [
        '因为录音没有提到 questionnaire 这个词',
        '因为录音先肯定了整体可靠（solid overall），只指出其中两道题存在歧义（read in two different ways = phrased ambiguously），A 用 completely 把局部瑕疵夸大成了全盘否定',
        '因为录音里没有出现 unreliable 的近义词'
      ],
      correctIndex: 1,
      explanation: '考官最擅长用极端词（completely / entirely / never）把局部问题放大成全盘否定。看到 completely unreliable 要立刻警觉，而 two questions could be read in two different ways 精准同替为 Some questionnaire items were phrased ambiguously（C）。'
    }
  },

  /* ==================== L3: 多选题 扩展库 ==================== */
  L3: {
    deepConcepts: [
      {
        id: 'L3_c1',
        title: '动态三态安检打叉法（Dynamic ✓ / ✗ / ? Screening）',
        badge: '五选二核心心法',
        explanation: '五选二多选题绝不是「听到两个对的就停耳」，因为 5 个选项往往全都会被录音提到——只是其中 3 个被否决、过期或张冠李戴。最稳的做法是对 A–E 逐一做动态三态标记：明确肯定标 ✓，明确否决/单方观点/未实现标 ✗，暂时拿不准标 ?；播完后只要划掉 3 个 ✗，剩下的 2 个自然浮出水面！',
        realExamples: [
          {
            audio: 'Parking is free, yes, though everyone takes the tram anyway, so what really drew visitors was the riverside terrace and the extended Sunday hours.',
            trapOrRule: '先让步提 A（停车），实则否决其吸引力 → 标 ✗',
            takeAway: '很多考生一听 Parking is free 就勾了 A，忘记核对题干问的是 "Which TWO features ATTRACTED visitors?"！'
          },
          {
            audio: 'We haven\'t had a single complaint about the audio quality—it\'s the cramped seating and poor ventilation people keep mentioning.',
            trapOrRule: 'haven\'t had a single complaint 明确打叉 ✗',
            takeAway: '听见否定外壳立刻划掉对应字母，哪怕录音大声念出 audio quality 也不动摇。'
          }
        ],
        microDrill: {
          q: '五选二问 "Which TWO problems are currently affecting the library?" 录音依次提到：A(噪音已通过隔音窗解决)、B(供暖老坏)、C(预算去年缩减过但今年补齐)、D(周末座位不够)、E(新电脑下周才到货)。打叉后应保留？',
          options: ['A. A & C', 'B. B & D', 'C. B & E'],
          answerIndex: 1,
          why: 'A 已解决（✗），C 去年问题今年已补齐（✗），E 是下周才到的中性进度且未提影响当前使用（或非现有故障），当前正在发生的问题是 B（供暖老坏）和 D（座位不够）。'
        }
      },
      {
        id: 'L3_c2',
        title: '虚拟语气与未来计划排雷（Hypothetical & Future-Plan Traps）',
        badge: '时态隐形杀手',
        explanation: '多选题极爱在时间轴上做手脚：题干问 "Which TWO features are ALREADY available / WERE included in the trial?"，录音却用虚拟语气（would have been nice / if we had more funding / we hope to add next year / originally planned to）带出 2 个极具诱惑力的干扰选项。只要动作停留在「想做、打算做、明年才做、原本要做」，一律按未实现判 ✗！',
        realExamples: [
          {
            audio: 'We\'d love to install solar benches next spring if the council approves the grant, though for now visitors can already use the repair stand and water refill stations.',
            trapOrRule: 'We\'d love to / next spring = 未来空头支票（✗）',
            takeAway: '盯住 for now / already / currently 后面的已落地设施（repair stand & water refill stations）。'
          },
          {
            audio: 'Ideally we would have interviewed parents as well, yet time ran out after we finished the teacher and pupil surveys.',
            trapOrRule: 'would have done = 虚拟语气（实际上没做！）',
            takeAway: '听到 would have / could have / wished we\'d，大脑立刻弹出红色大叉：这事根本没发生！'
          }
        ],
        microDrill: {
          q: '题干问 "Which TWO services are currently offered by the community clinic?" 录音说："We\'re hoping to launch evening yoga classes in autumn, while free blood-pressure checks and dietary coaching are already up and running." 哪一项必须排除？',
          options: [
            'A. evening yoga classes（hoping to launch in autumn = 尚未开放）',
            'B. free blood-pressure checks',
            'C. dietary coaching'
          ],
          answerIndex: 0,
          why: '题干限定 currently offered，hoping to launch in autumn 说明晚间瑜伽只是秋季计划，目前并未提供。'
        }
      },
      {
        id: 'L3_c3',
        title: '人群范围限定词偷换（Scope & Target-Group Switching）',
        badge: 'Part 2/3 高频陷阱',
        explanation: 'Part 2 常见 "Which TWO benefits apply to ALL members?" 或 "Which TWO activities are suitable for CHILDREN?"；Part 3 常见 "Which TWO points do BOTH speakers agree on?"。考官会把「仅限 VIP / 仅限成人 / 仅限其中一人同意」的选项混进来钓鱼——听音时必须对每个选项多问一句：「这是全部人/两人都满足的吗？」',
        realExamples: [
          {
            audio: 'Gold members get complimentary guest passes, whereas every pass holder—standard or gold—receives priority booking and a ten per cent café discount.',
            trapOrRule: 'Gold members（局部特权）≠ ALL members（全体通用）',
            takeAway: 'guest passes 只给金卡会员（✗），priority booking 和 café discount 才是 every pass holder 共享（✓）。'
          },
          {
            audio: 'Tom: The opening chapter felt way too technical. Lisa: Really? I breezed right through it—though I agree with you that the charts are unreadable and the conclusion ends too abruptly.',
            trapOrRule: '单方吐槽（✗）vs 双方共识（agree with you + and）',
            takeAway: 'opening chapter 只有 Tom 觉得难（Lisa 反驳了），两人真正达成共识的是 charts 和 conclusion！'
          }
        ],
        microDrill: {
          q: '题干问 "Which TWO facilities can non-residents use at the leisure centre?" 录音说："The rooftop pool is strictly for hotel guests, though outsiders are welcome in the sauna and climbing wall." 应选？',
          options: [
            'A. rooftop pool & sauna',
            'B. sauna & climbing wall',
            'C. rooftop pool & climbing wall'
          ],
          answerIndex: 1,
          why: 'strictly for hotel guests 把屋顶泳池排除出 non-residents 范围，outsiders (= non-residents) 可用的是 sauna 和 climbing wall。'
        }
      },
      {
        id: 'L3_c4',
        title: '具体生活描述转抽象选项（Concrete Story → Abstract Category）',
        badge: '8 分抽象转化力',
        explanation: '多选题的选项通常只有 3–5 个高度凝练的抽象名词（如 flexibility / safety concerns / social interaction / environmental impact），但录音里几乎从不直接念出这些大词，而是讲一句接地气的具体生活场景（如 "people chat over tea after class" → social interaction）。读选项时必须先在脑中把每个抽象词翻译成 2 个具体生活画面！',
        realExamples: [
          {
            audio: 'If you twist an ankle or have to work late, you can pause your pass with one click and carry the unused weeks over.',
            trapOrRule: 'pause pass & carry weeks over → flexible membership terms',
            takeAway: '听不到 flexible 这个词，但「一键暂停+剩余周数顺延」就是灵活性最地道的具象解释！'
          },
          {
            audio: 'Cyclists were constantly swerving around delivery vans double-parked right on the kerb.',
            trapOrRule: 'swerving around double-parked vans → road safety risks',
            takeAway: '具体危险动作（猛打方向躲避违停货车）必须瞬间抽象回 safety / hazard 类选项。'
          }
        ],
        microDrill: {
          q: '录音说："Our volunteers aren\'t just picking up litter—half of them stay afterwards for soup and end up forming walking clubs together." 最贴合哪个抽象选项？',
          options: [
            'A. financial incentives',
            'B. opportunities to build friendships',
            'C. formal career qualifications'
          ],
          answerIndex: 1,
          why: '活动后一起喝汤、组建徒步俱乐部是「社交与结交朋友」的具体画面，精准对应 opportunities to build friendships。'
        }
      },
      {
        id: 'L3_c5',
        title: '并列递进双解信号链（Parallel & Additive Dual-Answer Chains）',
        badge: '答案成对捕获术',
        explanation: '五选二的两个正确答案往往不是孤立散落的，而是被英语里的并列递进信号词串成一对（如 not only... but also... / on top of that / another plus is / what\'s more / alongside that / the other issue was）。一旦抓到第一个 ✓，立刻调高警觉去接下一个递进连接词，常常能在 5 秒内顺藤摸瓜拿下第二个 ✓！',
        realExamples: [
          {
            audio: 'First, the ferry cuts twenty minutes off the morning commute; on top of that, cyclists can wheel their bikes straight aboard at no extra charge.',
            trapOrRule: 'First..., on top of that...（双解并列链）',
            takeAway: 'on top of that 是 Part 2 多选题最经典的「第二个正确选项发车铃」！'
          },
          {
            audio: 'Neither of us liked the tiny font on the museum plaques, and we both felt the audio guide rushed through the medieval room.',
            trapOrRule: 'Neither of us... and we both felt...（双人共识双解链）',
            takeAway: '先锁定双人共同否定/认同主语（Neither of us / we both），再顺着 and 连续拿下两分。'
          }
        ],
        microDrill: {
          q: '录音说："We ruled out the hillside site because of steep access. What sealed the deal for the harbour warehouse was its high ceilings—plus, it sits right beside the main tram stop." 两个选址原因分别对应哪两个信号词之后？',
          options: [
            'A. ruled out 和 steep access',
            'B. What sealed the deal 和 plus',
            'C. hillside site 和 main tram stop'
          ],
          answerIndex: 1,
          why: 'ruled out 引出被淘汰的干扰地点；What sealed the deal（一锤定音）引出第一个答案（层高），plus 引出第二个答案（紧邻电车站）。'
        }
      }
    ],
    bandClinic: [
      {
        scenario: 'Part 2 乡村节庆活动介绍 · 去年旧活动 vs 今年新活动',
        audioExcerpt: '"Last year\'s fireworks display was unforgettable, though new wildlife rules mean we\'ve had to drop it this summer. Instead, we\'ve added a lantern parade down the river and brought in a local storytelling tent alongside our regular food stalls."',
        question: 'Which TWO NEW attractions have been introduced for THIS year\'s festival?',
        band55Mistake: '听到 fireworks display 和 regular food stalls 非常清晰，顺手选了烟花和美食摊——完全忽略烟花被 drop it 取消，而美食摊是往年就有的 regular（非 NEW）！',
        band85Process: '开听前重圈限定词 NEW 和 THIS year；听到 Last year\'s fireworks... drop it 立刻给烟花打 ✗；听到 regular food stalls 立刻给美食摊打 ✗（非新增）；用 Instead + added + and brought in 顺手捕获 lantern parade 和 storytelling tent！',
        keyDiff: '5.5 分漏看题干限定词 NEW，把「已取消」和「老项目」当答案；8.5 分用时间与新增滤网精准筛出两项。'
      },
      {
        scenario: 'Part 3 课程作业讨论 · 单人抱怨 vs 双人共识',
        audioExcerpt: '"Maya: I thought Dr Lin\'s marking criteria were crystal clear, though the reading list was massive! Owen: Really? I didn\'t mind the length of the reading list—most articles were short—but I totally agree with you about the short deadline and the broken library links."',
        question: 'Which TWO aspects of the assignment do BOTH Maya and Owen complain about?',
        band55Mistake: '听到 Maya 大声感叹 reading list was massive 立刻勾了「too many set readings」，没听后面的 Owen 立刻反驳 "I didn\'t mind the length of the reading list"！',
        band85Process: '审题圈出 BOTH 和 complain about；听到 Maya 说 marking criteria crystal clear → 标 ✗（好评）；Maya 吐槽 reading list → 暂时标 ?（等 Owen 表态）；Owen 反驳后把 reading list 改 ✗，顺着 "totally agree with you about..." 一次性拿下 short deadline 和 broken library links！',
        keyDiff: 'Part 3 问 BOTH 时，第一个人说完只能标「待定 ?」，必须等第二个人点头才升格为「✓」。'
      },
      {
        scenario: 'Part 2 共享办公空间招租 · 具体细节无法映射到抽象选项',
        audioExcerpt: '"There\'s no twelve-month lock-in—you simply give two weeks\' notice if your startup shrinks or expands—and every floor has soundproof booths whenever you need to take a confidential client call."',
        question: 'Which TWO features of the workspace does the speaker emphasise? (A. low rental fees / B. flexible contract lengths / C. private areas for phone calls / D. 24-hour catering / E. free parking)',
        band55Mistake: '一直在等录音里出现 contract、flexible、private phone areas 原词，听完整段只觉得讲了 startup 和 booths，没反应过来已经演完了两个答案，最后盲猜。',
        band85Process: '读选项时提前把 B 脑补成「短租/随时解约」，把 C 脑补成「隔音电话间」；听到 no twelve-month lock-in + two weeks\' notice 秒选 B，听到 soundproof booths for confidential call 秒选 C！',
        keyDiff: '8.5 分在听音前就把抽象选项「翻译成生活画面」，录音一响就能瞬间对号入座。'
      }
    ],
    phoneticLab: [
      {
        feature: '让步反转语调 "Yes..., though..." 与句末 "though" 的突然翻盘',
        accent: '英音 UK',
        written: 'The lab computers are brand new. Half the software licences expired last week, though.',
        soundsLike: '前一句语气轻快肯定，第二句末尾轻轻带出一个降调的 "though"',
        tip: '英语口语极爱把转折词 though 放在句尾！千万别只听前半句 "brand new" 就勾选项，务必等整句话彻底落地看句尾有没有 though / mind you。'
      },
      {
        feature: '弱读虚拟完成时 "would\'ve / could\'ve" 听成普通过去时',
        accent: '通用连读',
        written: 'We would\'ve added a shuttle bus if funding had come through.',
        soundsLike: 'would\'ve 极轻极快，听起来像 "we wudda added" 或几乎像 "we added"',
        tip: '如果漏听弱读的 would\'ve (/ˈwʊdəv/)，就会把「没能实现的假设」听成「已经新增了班车」！注意捕捉后面的虚拟条件词 if... had... 或遗憾词 unfortunately / sadly。'
      },
      {
        feature: '北美连读否定 "hardly ever / barely any" 弱化否定感',
        accent: '美音 US',
        written: 'There\'s barely any shade along the trail / They hardly ever open on Mondays.',
        soundsLike: 'barely any 连读成 "bair-ly-enny"，没有显眼的 not/no 标志词',
        tip: '多选题极爱用隐性否定词（barely / hardly / seldom / rarely / few / little / fail to）淘汰干扰项，耳朵必须对这些词和 not 一样敏感！'
      }
    ],
    extraPracticeSets: [
      {
        setId: 'L3_B',
        setLabel: 'Set B · 进阶排雷',
        difficultyBadge: '进阶 7.0',
        title: 'Part 2 城市旧码头文化市集导览（澳音独白 · 双五选二）',
        scenario: '场景：悉尼海港旧码头周末市集协调员向新志愿者介绍本季新增亮点及所有摊主必须遵守的两项新规（共 2 道五选二多选题）。',
        accentLabel: '澳音独白 · AU',
        instruction: 'Choose TWO letters, A–E, for each question.',
        audioId: 'L3_pB',
        optionsBank: null,
        optionsBankTitle: '',
        lines: [
          {
            id: 'l3b_1',
            speaker: 'Coordinator',
            voice: 'en-AU-NatashaNeural',
            text: 'Welcome aboard, everyone, and thanks for volunteering at Pier Seven Weekend Market! Before I hand out your lanyards, let me run through what\'s actually brand new for this autumn season, because regular visitors will definitely ask.',
            zh: '欢迎大家加入，感谢你们来七号码头周末市集做志愿者！发工作证之前，我先过一遍今年秋季真正新增的亮点，因为老顾客肯定会问。',
            tags: [
              { phrase: 'what\'s actually brand new for this autumn season', type: 'anchor', note: '第 1 题路标：今年秋季真正新增项目' }
            ]
          },
          {
            id: 'l3b_2',
            speaker: 'Coordinator',
            voice: 'en-AU-NatashaNeural',
            text: 'Our live acoustic stage and harbourside seafood stalls have been staples here for five years, so nothing\'s changed there. We\'d hoped to launch a free shuttle ferry from the central station this month, too, though council marine permits got pushed back until winter.',
            zh: '我们的现场原声舞台和海边海鲜摊已经在这儿开了五年老招牌了，没啥变化。我们本来也希望这个月开通从中心车站出发的免费接驳渡轮，但市政海事许可被推迟到了冬天。',
            tags: [
              { phrase: 'live acoustic stage and harbourside seafood stalls have been staples here for five years', type: 'trap', note: '老项目并非新增 → 标 ✗' },
              { phrase: 'council marine permits got pushed back until winter', type: 'trap', note: '未来推迟未实现 → 标 ✗' }
            ]
          },
          {
            id: 'l3b_3',
            speaker: 'Coordinator',
            voice: 'en-AU-NatashaNeural',
            text: 'What HAS just opened this weekend is our sheltered pram-and-bike valet area right by the northern arch—parents were constantly struggling with stairs before—and, on top of that, we\'ve set up a zero-waste dishwashing hub where shoppers borrow real ceramic plates instead of paper trays.',
            zh: '本周末刚刚真正开放的，是北拱门旁带遮棚的婴儿车与单车寄存区——以前家长推车上下台阶一直很费劲——除此之外，我们还建了一个零废弃洗碗站，顾客可以借用真陶瓷盘代替纸托盘。',
            tags: [
              { phrase: 'What HAS just opened this weekend', type: 'anchor', note: '本季真正新增项 1 信号' },
              { phrase: 'sheltered pram-and-bike valet area', type: 'answer', note: '新增项 1：婴儿车与自行车有棚寄存区' },
              { phrase: 'on top of that', type: 'anchor', note: '递进双解信号链' },
              { phrase: 'borrow real ceramic plates instead of paper trays', type: 'answer', note: '新增项 2：可循环复用陶瓷餐具系统' }
            ]
          },
          {
            id: 'l3b_4',
            speaker: 'Coordinator',
            voice: 'en-AU-NatashaNeural',
            text: 'Now, turning to stallholder rules—since you\'ll be helping check stalls in before eight a.m., make sure you know the TWO compulsory changes that apply to every single trader this term. Wearing matching market aprons is purely optional—only food vendors need hairnets anyway—and cash payments are still welcome alongside tap-and-go cards.',
            zh: '现在说摊主规定——因为你们要在早上八点前协助摊位签到，务必记住本季适用于每一位摊主的两项强制新规。穿市集统一围裙纯属自愿——况且只有食品摊才要戴发网——而且除了刷卡外依然欢迎收现金。',
            tags: [
              { phrase: 'TWO compulsory changes that apply to every single trader', type: 'anchor', note: '第 2 题路标：全体摊主强制新规' },
              { phrase: 'Wearing matching market aprons is purely optional', type: 'trap', note: '自愿非强制 → 标 ✗' },
              { phrase: 'cash payments are still welcome', type: 'trap', note: '并未强制无现金 → 标 ✗' }
            ]
          },
          {
            id: 'l3b_5',
            speaker: 'Coordinator',
            voice: 'en-AU-NatashaNeural',
            text: 'What is non-negotiable for all stalls now is using cast-iron weights on every gazebo leg instead of ground pegs, because harbour gusts ripped two marquees loose last spring. Equally mandatory is clearing all cardboard packaging out of the laneway before ten o\'clock so emergency vehicles have an unobstructed path.',
            zh: '现在所有摊位绝不通融的第一条，是每个帐篷脚都必须压铸铁配重块而不能钉地钉，因为去年春天海港阵风掀翻了两顶大棚。同样强制的是十点前把小巷里的纸箱包装全部清走，保证应急车辆通道畅通无阻。',
            tags: [
              { phrase: 'non-negotiable for all stalls', type: 'anchor', note: '全体强制信号 1' },
              { phrase: 'using cast-iron weights on every gazebo leg', type: 'answer', note: '强制新规 1：用重物稳固帐篷防风' },
              { phrase: 'Equally mandatory', type: 'anchor', note: '递进双解信号 2' },
              { phrase: 'clearing all cardboard packaging out of the laneway before ten', type: 'answer', note: '强制新规 2：定时清空通道内废弃包装箱' }
            ]
          }
        ],
        questions: [
          {
            id: 'L3_pB_1',
            num: 1,
            type: 'checkbox',
            prompt: 'Which TWO features are NEW at Pier Seven Weekend Market this autumn? (Select TWO)',
            options: [
              'A. a live acoustic music stage',
              'B. a free shuttle ferry from the central station',
              'C. a covered storage service for strollers and bicycles',
              'D. a reusable crockery scheme to cut down paper waste',
              'E. a waterfront row of fresh seafood stalls'
            ],
            answer: ['C', 'D'],
            evidenceLineId: 'l3b_3',
            paraphrasePair: ['sheltered pram-and-bike valet area / borrow real ceramic plates', 'covered storage for strollers and bicycles / reusable crockery scheme'],
            trapType: '老项目（A/E）+ 延期未上线（B）三态打叉排雷',
            hint: 'A 和 E 已经存在五年（老项目），B 推迟到冬天才开，盯紧 What HAS just opened 和 on top of that！',
            explanation: 'A、E 为五年常驻老项目（非新增）；B 渡轮因海事许可推迟到冬天；本周末真正新增的是 C（pram=stroller，sheltered=covered）和 D（ceramic plates=reusable crockery）。'
          },
          {
            id: 'L3_pB_2',
            num: 2,
            type: 'checkbox',
            prompt: 'Which TWO rules are now COMPULSORY for ALL stallholders at the market? (Select TWO)',
            options: [
              'A. accepting contactless card payments only',
              'B. securing tent poles with heavy metal weights',
              'C. wearing branded market aprons during trading hours',
              'D. removing empty boxes from access lanes by a set deadline',
              'E. wearing protective hairnets while serving customers'
            ],
            answer: ['B', 'D'],
            evidenceLineId: 'l3b_5',
            paraphrasePair: ['cast-iron weights on every gazebo leg / clearing cardboard packaging out of the laneway before ten', 'heavy metal weights / removing empty boxes from access lanes by a set deadline'],
            trapType: '自愿项（C）+ 仅限食品摊（E）+ 否定原词（A）范围排雷',
            hint: 'A 被现金仍可用推翻；C 纯属自愿；E 仅限食品摊而非 ALL stallholders！',
            explanation: 'A 仍收现金（✗）；C 是 optional（✗）；E 仅 food vendors 需要（非 ALL，✗）。全体强制的是 B（non-negotiable：铸铁配重固棚）和 D（Equally mandatory：十点前清空通道纸箱）。'
          }
        ]
      },
      {
        setId: 'L3_C',
        setLabel: 'Set C · 高难冲刺',
        difficultyBadge: '冲刺 8.0+',
        title: 'Part 3 城市立体停车场改造方案研讨（英美双人 · 双五选二）',
        scenario: '场景：两名城市规划系学生（Leo 与 Hannah）讨论将废弃老百货楼改造为青年社区中心的调研发现与最终修改决定（高频主语分歧 + 抽象概括）。',
        accentLabel: '英美双人学术对话 · UK/US',
        instruction: 'Choose TWO letters, A–E, for each question.',
        audioId: 'L3_pC',
        optionsBank: null,
        optionsBankTitle: '',
        lines: [
          {
            id: 'l3c_1',
            speaker: 'Leo',
            voice: 'en-GB-RyanNeural',
            text: 'Hannah, before we finalize our slides on converting the vacant department store into a youth hub, let\'s check what both of us genuinely found encouraging during the site visit. Personally, I was thrilled by the huge atrium skylight—natural daylight pours all the way down to the ground floor.',
            zh: 'Hannah，在我们把废弃百货楼改青年中心的幻灯片定稿前，先核对一下实地考察里我们俩都真正觉得令人鼓舞的优点。我个人对巨大的中庭天窗激动坏了——自然光一路倾泻到一楼。',
            tags: [
              { phrase: 'huge atrium skylight', type: 'anchor', note: 'Leo 提出第一个优点，等待 Hannah 表态' }
            ]
          },
          {
            id: 'l3c_2',
            speaker: 'Hannah',
            voice: 'en-US-JennyNeural',
            text: 'Oh, absolutely—the lighting alone will slash electricity bills, and I\'m completely with you on how effortless it is to reach by bus and underground. What I wasn\'t sold on, though, was that vintage marble staircase you loved—it\'s gorgeous, sure, yet squeezing wheelchair ramps alongside it would eat half the lobby.',
            zh: '哦，太赞同了——光自然采光就能大幅砍掉电费，而且我完全同意你说的坐公交和地铁过来极其方便。不过你很喜欢的那个复古大理石楼梯我并不买账——漂亮是漂亮，但要在旁边硬塞无障碍坡道会吃掉半个大厅。',
            tags: [
              { phrase: 'Oh, absolutely—the lighting alone will slash electricity bills', type: 'answer', note: '双人共识优点 1：中庭自然采光极佳' },
              { phrase: 'completely with you on how effortless it is to reach by bus and underground', type: 'answer', note: '双人共识优点 2：公共交通通达性强' },
              { phrase: 'wasn\'t sold on, though, was that vintage marble staircase', type: 'trap', note: '单方分歧：Hannah 否决大理石楼梯 → ✗' }
            ]
          },
          {
            id: 'l3c_3',
            speaker: 'Leo',
            voice: 'en-GB-RyanNeural',
            text: 'Fair point, accessibility beats aesthetics. And I guess the building\'s heating pipes are pretty ancient anyway, and the asking lease wasn\'t nearly as cheap as the brochure hinted. Still, those two strengths make a strong case.',
            zh: '说得对，无障碍比美观重要。而且大楼暖气管道本来就挺老旧，租金要价也没宣传册暗示的那么便宜。不过那两个优势已经很有说服力了。',
            tags: [
              { phrase: 'heating pipes are pretty ancient', type: 'trap', note: '暖气老旧是缺点 → ✗' },
              { phrase: 'asking lease wasn\'t nearly as cheap', type: 'trap', note: '租金并不便宜 → ✗' }
            ]
          },
          {
            id: 'l3c_4',
            speaker: 'Hannah',
            voice: 'en-US-JennyNeural',
            text: 'Now, about revising our project proposal after Dr Patel\'s feedback: she didn\'t think we needed to cut the community kitchen, and she said our budget spreadsheet was already detailed enough. She did suggest adding a five-year maintenance forecast—which makes total sense, let\'s definitely write that in.',
            zh: '现在说说听完 Patel 博士反馈后怎么修改方案：她不觉得我们需要砍掉社区厨房，而且说我们的预算表已经够细致了。她确实建议补一份五年维护预测——太有道理了，我们肯定加上。',
            tags: [
              { phrase: 'didn\'t think we needed to cut the community kitchen', type: 'trap', note: '无需删除社区厨房 → ✗' },
              { phrase: 'budget spreadsheet was already detailed enough', type: 'trap', note: '预算表不用重做 → ✗' },
              { phrase: 'adding a five-year maintenance forecast—which makes total sense, let\'s definitely write that in', type: 'answer', note: '共识修改 1：增加长期建筑维护成本预测' }
            ]
          },
          {
            id: 'l3c_5',
            speaker: 'Leo',
            voice: 'en-GB-RyanNeural',
            text: 'Agreed. I was also thinking of replacing all the architectural sketches with 3D animations, though with only four days left we\'d probably pull two all-nighters and still end up with glitches. Instead, why don\'t we interview ten local teenagers outside the high school tomorrow so our proposal includes direct voices from future users?',
            zh: '同意。我本来还想把全部建筑草图换成 3D 动画，但只剩四天了，通两个宵可能还满是卡顿故障。不如我们明天去高中校门口采访十名本地青少年，让方案里包含未来使用者的直接声音？',
            tags: [
              { phrase: 'replacing all the architectural sketches with 3D animations', type: 'trap', note: '3D 动画因时间太紧自我否决 → ✗' },
              { phrase: 'direct voices from future users', type: 'answer', note: '提议修改 2：补充目标群体（青少年）的实地访谈反馈' }
            ]
          },
          {
            id: 'l3c_6',
            speaker: 'Hannah',
            voice: 'en-US-JennyNeural',
            text: 'Oh, brilliant—way smarter than fighting with 3D software at midnight! Let\'s draft five quick questions tonight and head to the school gates after lunch.',
            zh: '哦，太妙了——比半夜跟 3D 软件死磕明智多了！今晚起草五个简短问题，明天午饭后就去校门口。',
            tags: [
              { phrase: 'Oh, brilliant—way smarter than fighting with 3D software', type: 'anchor', note: 'Hannah 明确拍板共识 2，同时彻底埋葬 3D 动画' }
            ]
          }
        ],
        questions: [
          {
            id: 'L3_pC_1',
            num: 1,
            type: 'checkbox',
            prompt: 'Which TWO positive features of the vacant department store do BOTH Leo and Hannah agree on? (Select TWO)',
            options: [
              'A. its surprisingly affordable leasing cost',
              'B. the abundance of natural light entering the interior',
              'C. the decorative appeal of its historic staircase',
              'D. its convenient links to public transport networks',
              'E. the modern condition of its central heating system'
            ],
            answer: ['B', 'D'],
            evidenceLineId: 'l3c_2',
            paraphrasePair: ['huge atrium skylight / effortless to reach by bus and underground', 'abundance of natural light / convenient links to public transport'],
            trapType: '单方分歧（C 大理石楼梯）+ 明确否定（A 租金、E 暖气）',
            hint: 'C 只有 Leo 喜欢而被 Hannah 否决了；A 和 E 都被 Leo 否定，盯紧 Hannah 说 absolutely 和 completely with you 的两项！',
            explanation: 'A（租金并不便宜）、E（暖气管道老旧）直接淘汰；C 复古楼梯被 Hannah 以无障碍坡道占空间否决；两人完全达成共识的是 B（中庭天窗自然采光）和 D（公交地铁便利）。'
          },
          {
            id: 'L3_pC_2',
            num: 2,
            type: 'checkbox',
            prompt: 'Which TWO changes do Leo and Hannah decide to make to their project proposal? (Select TWO)',
            options: [
              'A. remove the community kitchen to save floor space',
              'B. incorporate a long-term upkeep projection for the building',
              'C. rebuild the financial spreadsheet in greater detail',
              'D. convert their hand-drawn designs into 3D video models',
              'E. gather first-hand opinions from potential young users'
            ],
            answer: ['B', 'E'],
            evidenceLineId: 'l3c_5',
            paraphrasePair: ['five-year maintenance forecast / direct voices from future users', 'long-term upkeep projection / first-hand opinions from potential young users'],
            trapType: '自我否决（D 3D动画）+ 导师已认可无需改动（A/C）',
            hint: 'A 和 C 导师说不需要改；D 被时间太紧枪毙，抓紧维护预测和校门口采访！',
            explanation: 'A（不必砍厨房）、C（预算表够细）、D（3D 动画来不及）均打 ✗；双方最终拍板的是 B（five-year maintenance forecast = long-term upkeep projection）和 E（interview ten local teenagers = gather first-hand opinions from potential young users）。'
          }
        ]
      }
    ],
    extraVariants: [
      {
        id: 'L3_t3',
        badge: '变式实战 3 · 虚拟语气与未来计划排雷（五选二）',
        title: '国家公园步道升级通告',
        scenario: '护林员告知徒步者哪些设施已经完工启用、哪些还在筹款或明年开工',
        accentLabel: '澳音 · AU',
        audioId: 'L3_t3',
        instruction: 'Choose TWO letters, A–E.',
        lines: [
          {
            id: 'l3t3_1',
            speaker: 'Ranger',
            voice: 'en-AU-WilliamNeural',
            text: 'Before setting off on the Ridge Loop, please note what\'s actually ready for use today. We\'d love to build a suspension viewing platform next summer, and the solar phone-charging hut is still waiting on parts. However, our crew finished installing emergency beacon posts along the upper ridge last week, and the new timber boardwalk across the bog is officially open—though the old café kiosk remains boarded up.',
            zh: '出发走山脊环线前，请了解今天实际已经开放的设施。我们很想明年夏天建一座悬空观景台，太阳能手机充电亭也还在等零件。不过我们施工队上周已经沿着上山脊装好了紧急求救信号柱，穿过沼泽的新木栈道也正式开放了——而老咖啡亭依然封着木板没开。',
            tags: [
              { phrase: 'love to build a suspension viewing platform next summer', type: 'trap', note: '明年计划 → ✗' },
              { phrase: 'still waiting on parts', type: 'trap', note: '充电亭未完工 → ✗' },
              { phrase: 'finished installing emergency beacon posts', type: 'answer', note: '已完工 1：紧急定位求救柱' },
              { phrase: 'new timber boardwalk across the bog is officially open', type: 'answer', note: '已完工 2：沼泽木栈道' },
              { phrase: 'old café kiosk remains boarded up', type: 'trap', note: '依然关闭 → ✗' }
            ]
          }
        ],
        type: 'checkbox',
        prompt: 'Which TWO facilities along the Ridge Loop are CURRENTLY open for hikers to use? (Select TWO)',
        options: [
          'A. a high suspension viewing platform',
          'B. emergency safety beacons on the upper trail',
          'C. a solar-powered device charging booth',
          'D. a wooden walkway crossing the marshy section',
          'E. a lakeside refreshment kiosk'
        ],
        answer: ['B', 'D'],
        evidenceLineId: 'l3t3_1',
        paraphrasePair: ['emergency beacon posts / timber boardwalk across the bog', 'emergency safety beacons / wooden walkway crossing the marshy section'],
        trapType: '未来计划（A）+ 待零件（C）+ 封闭（E）三连排雷',
        hint: '锁定 However 之后已经 finished / officially open 的两项设施！',
        explanation: 'A 是明年夏天的愿望，C 还在等零件，E 仍然封着；当前已开放的是 B（emergency beacon posts）和 D（timber boardwalk across the bog = wooden walkway crossing the marshy section）。'
      },
      {
        id: 'L3_t4',
        badge: '变式实战 4 · 人群范围偷换排雷（五选二）',
        title: '大学研究生奖学金福利说明',
        scenario: '学院秘书说明哪些福利面向全体受助者，哪些仅限特定专业或海外生',
        accentLabel: '英音 · UK',
        audioId: 'L3_t4',
        instruction: 'Choose TWO letters, A–E.',
        lines: [
          {
            id: 'l3t4_1',
            speaker: 'Administrator',
            voice: 'en-GB-SoniaNeural',
            text: 'Every scholarship recipient—regardless of department—automatically gets an annual conference travel allowance plus dedicated desk space in the postgraduate hub. Relocation flights are only reimbursed for international entrants, lab bench fees apply solely to chemistry fellows, and hall accommodation is discounted rather than free.',
            zh: '每位奖学金获得者——不分院系——都会自动获得年度学术会议差旅津贴，外加研究生中心专属工位。搬迁机票只给国际新生报销，实验台费仅适用于化学方向研究员，而宿舍费只是打折并非免费。',
            tags: [
              { phrase: 'Every scholarship recipient—regardless of department', type: 'anchor', note: '全体无差别适用信号' },
              { phrase: 'annual conference travel allowance', type: 'answer', note: '全员福利 1：学术会议差旅资助' },
              { phrase: 'dedicated desk space in the postgraduate hub', type: 'answer', note: '全员福利 2：专属学习工位' },
              { phrase: 'only reimbursed for international entrants', type: 'trap', note: '仅限国际生 → ✗' },
              { phrase: 'discounted rather than free', type: 'trap', note: '仅打折非免费 → ✗' }
            ]
          }
        ],
        type: 'checkbox',
        prompt: 'Which TWO benefits are provided to ALL scholarship recipients? (Select TWO)',
        options: [
          'A. free university-owned student accommodation',
          'B. funding to attend academic conferences',
          'C. reimbursement for international flight tickets',
          'D. a personal workstation inside the postgraduate building',
          'E. full coverage of laboratory equipment fees'
        ],
        answer: ['B', 'D'],
        evidenceLineId: 'l3t4_1',
        paraphrasePair: ['annual conference travel allowance / dedicated desk space', 'funding to attend academic conferences / personal workstation'],
        trapType: '范围偷换（only / solely）+ 程度偷换（discounted ≠ free）',
        hint: '看到 only / solely / rather than free 立刻给对应选项打叉！',
        explanation: 'A 是打折不是 free（✗），C 仅限国际生（✗），E 仅限化学系（✗）；全体共享的是 B（会议差旅津贴）和 D（研究生中心专属工位）。'
      },
      {
        id: 'L3_t5',
        badge: '变式实战 5 · 双人讨论共识排查（五选二）',
        title: '博物馆播客音频改版复盘',
        scenario: '两位策展实习生复盘试播集，逐项核对双方共同认可的改进方向',
        accentLabel: '美音双人 · US',
        audioId: 'L3_t5',
        instruction: 'Choose TWO letters, A–E.',
        lines: [
          {
            id: 'l3t5_1',
            speaker: 'Sam',
            voice: 'en-US-GuyNeural',
            text: 'Listening back to our pilot podcast episode, I think twenty minutes is the sweet spot—definitely no need to trim it shorter. My worry is that the violin intro drags on for forty seconds before anyone speaks, and some of the archaeological terms went completely over my head without explanation.',
            zh: '回听我们的播客试播集，我觉得二十分钟刚刚好——绝对没必要剪短。我担心的是小提琴片头拖了四十秒才有人开口说话，而且有些考古术语不解释我完全听不懂。',
            tags: [
              { phrase: 'no need to trim it shorter', type: 'trap', note: '时长合适无需缩短 → ✗' },
              { phrase: 'violin intro drags on for forty seconds', type: 'anchor', note: 'Sam 提出问题 1：片头音乐太长' },
              { phrase: 'archaeological terms went completely over my head', type: 'anchor', note: 'Sam 提出问题 2：专业术语缺乏解释' }
            ]
          },
          {
            id: 'l3t5_2',
            speaker: 'Tara',
            voice: 'en-US-JennyNeural',
            text: 'Haha, I actually liked the dramatic violin opening! You\'re dead right about unpacking the jargon, though—ordinary listeners will tune out if we don\'t define technical words. Also, both of us noticed the curator\'s voice sounded echoey, so let\'s record next time in the carpeted studio rather than the stone gallery.',
            zh: '哈哈，我其实挺喜欢那段戏剧感小提琴片头的！不过你说的解释行话太对了——不解释专业词汇普通听众肯定关掉。另外咱俩都注意到策展人声音有回音，下次我们在铺地毯的录音棚录，别在石头展厅录了。',
            tags: [
              { phrase: 'I actually liked the dramatic violin opening', type: 'trap', note: 'Tara 反驳片头问题 → 单方观点 ✗' },
              { phrase: 'dead right about unpacking the jargon', type: 'answer', note: '双方共识 1：解释专业术语' },
              { phrase: 'record next time in the carpeted studio rather than the stone gallery', type: 'answer', note: '双方共识 2：更换场地消除录音回声' }
            ]
          }
        ],
        type: 'checkbox',
        prompt: 'Which TWO improvements to the podcast do BOTH Sam and Tara agree are necessary? (Select TWO)',
        options: [
          'A. reducing the overall length of each episode',
          'B. shortening the musical introduction',
          'C. explaining specialist vocabulary in plain language',
          'D. changing the recording venue to improve sound clarity',
          'E. inviting a second museum curator as co-host'
        ],
        answer: ['C', 'D'],
        evidenceLineId: 'l3t5_2',
        paraphrasePair: ['unpacking the jargon / carpeted studio rather than the stone gallery', 'explaining specialist vocabulary / changing the recording venue'],
        trapType: '单方否决（B 小提琴片头）+ 明确否定（A 时长）+ 无中生有（E）',
        hint: 'B 被 Tara 笑着反驳了！顺着 dead right 和 both of us noticed 锁定两个共同改进点。',
        explanation: 'A 被 Sam 肯定时长合适（✗）；B 小提琴片头只有 Sam 嫌长，Tara 很喜欢（✗）；E 未提换主持（✗）；两人一致同意的是 C（解释专业行话）和 D（换去地毯录音棚消除回音）。'
      }
    ],
    extraExaminerChallenge: {
      prompt: '【考官思维反推】五选二题目问 "Which TWO factors led to the decline of the town\'s weaving industry?"，考官在脚本中故意先写了 "Many historians blame cheap imported cotton, yet local records prove tariffs actually kept foreign cloth out." 考官为什么要在正确答案前面塞进这句？',
      options: [
        '为了凑足 Part 4 讲座的 5 分钟录音时长',
        '利用「大众常见归因 + 原词重现（cheap imported cotton）」诱骗不听转折词（yet）的考生提前勾选错误选项，消耗掉 2 个宝贵名额中的 1 个',
        '暗示考生后面所有历史学家的观点都是错的'
      ],
      correctIndex: 1,
      explanation: '五选二中每个名额都很珍贵！考官最爱先放一个「听起来极其合理且命中选项原词」的伪原因，再用 yet / actually / in fact 当场推翻。只要养成动态打叉习惯，听到 tariffs kept foreign cloth out 立刻给该选项标 ✗，就能完好保留两个名额给真正答案！'
    }
  },

  /* ==================== L4: 地图与流程图 扩展库 ==================== */
  L4: {
    deepConcepts: [
      {
        id: 'L4_c1',
        title: '绝对方位(N/S/E/W)与相对左右视角翻转矩阵',
        badge: '地图生死第一课',
        explanation: '地图题最惨烈的连环车祸，就是「面向不同方向时把左右搞反」。绝对方位永远不变（上北下南、左西右东），但相对左右完全取决于你当前的行进朝向：从南门向北走时，左=西、右=东；但一旦从北门向南走，你的左手边变成东、右手边变成西！开听前 5 秒必看入口在哪，甚至直接把纸面朝向（或大脑指针）旋转到行进方向。',
        realExamples: [
          {
            audio: 'Walking south from the North Gate, you\'ll see the Main Library on your right and the Robotics Lab directly opposite on your left.',
            trapOrRule: '面向正南行走 → 右手=西，左手=东（180°翻转！）',
            takeAway: '记牢四向翻转矩阵：面北(左西右东) / 面南(左东右西) / 面东(左北右南) / 面西(左南右北)。'
          },
          {
            audio: 'Turn right at the crossroads to head north, then take the first building on your left-hand side.',
            trapOrRule: '转弯后立刻刷新朝向坐标系',
            takeAway: '每次听到 turn left / turn right / bend north，笔尖必须跟着箭头转向，重新确认新的左右！'
          }
        ],
        microDrill: {
          q: '地图默认上北下南，你正从东门（East Gate）沿主路向西（West）走，此时录音说 "Look to your right, across the lawn"，你应该看主路的哪一侧？',
          options: [
            'A. 南侧（图下方）',
            'B. 北侧（图上方）',
            'C. 东侧（图右方）'
          ],
          answerIndex: 1,
          why: '面向西方行走时，右手边指向正北（图上方），左手边指向正南（图下方）。'
        }
      },
      {
        id: 'L4_c2',
        title: '道路节点术语（fork / bend / T-junction / roundabout / footbridge）',
        badge: '路线导航词典',
        explanation: '雅思地图题不会只说 go straight and turn left，而是高频使用精准的道路几何词定位「停靠点」：fork（Y 字岔路口）、bend / curve（急转弯处）、T-junction（丁字路口，直路撞到横路）、roundabout（环岛）、crossroads（十字路口）、dead-end / cul-de-sac（断头路尽头）、footbridge（步行小桥）。看图时先给每个节点标出英文名，一听就能瞬间飞到对应点！',
        realExamples: [
          {
            audio: 'Follow the winding track past the orchard until the path forks—take the right-hand branch.',
            trapOrRule: 'fork = Y 字分岔口；branch = 分支小路',
            takeAway: '在图上提前圈出所有 Y 型岔口、丁字口、环岛和弯道，它们是最高效的“坐标跳板”。'
          },
          {
            audio: 'Continue right to the end of the avenue where it meets South Road at a T-junction.',
            trapOrRule: 'T-junction = 丁字路口（直路尽头横向交汇）',
            takeAway: '听到 just before the T-junction 锁定路口内侧转角；across the T-junction 则越过横路到对面！'
          }
        ],
        microDrill: {
          q: '录音说："Keep walking along East Path until it bends sharply north, and you\'ll find the barn right at the end." 这里的 bends sharply north 指地图上的哪种特征？',
          options: [
            'A. 道路分岔成两条路',
            'B. 道路呈近直角向正北急转弯',
            'C. 道路下方有一条地下通道'
          ],
          answerIndex: 1,
          why: 'bend / curve sharply north 表示单一路径向正北方大幅拐弯，没有分岔。'
        }
      },
      {
        id: 'L4_c3',
        title: '建筑精准介词（opposite / adjacent / flanking / overlooking / tucked behind）',
        badge: '微距定位神器',
        explanation: '当两个待选框紧挨在一起（例如一个靠路边、一个藏在后面，或一左一右夹着入口）时，决定生死的往往是一个精确的方位介词：opposite（隔路正对面）、adjacent to / next to（紧邻同侧）、flanking（左右夹道/两侧护卫）、overlooking（俯瞰/紧临水岸或广场）、tucked behind（藏在某已知建筑正后方不临主路）。',
        realExamples: [
          {
            audio: 'The Quiet Study Pod isn\'t on the main road—it\'s tucked neatly behind the Library, facing the west lawn.',
            trapOrRule: 'tucked behind = 藏在某建筑背面（非临主路）',
            takeAway: '遇到「前排靠路 + 后排靠边」双框结构，tucked behind / set back from the road 必指后排框！'
          },
          {
            audio: 'Step across the footbridge and you\'ll spot the café on your left, overlooking Willow Stream.',
            trapOrRule: 'overlooking = 临水/面朝景观',
            takeAway: 'overlooking 永远指向紧贴河流、湖泊、海湾或花园边缘的那个框。'
          }
        ],
        microDrill: {
          q: '地图上 A 框在主路北侧紧贴图书馆东墙，B 框隔着主路正对图书馆，C 框藏在图书馆背后远离主路。录音说 "directly opposite the Library" 对应哪一框？',
          options: ['A. 框 A', 'B. 框 B', 'C. 框 C'],
          answerIndex: 1,
          why: 'opposite / across the road from 指隔着通道面对面（B）；A 是 adjacent to，C 是 tucked behind。'
        }
      },
      {
        id: 'L4_c4',
        title: '旧址搬迁与改建信号词（Relocation & Renovation Signals）',
        badge: 'Part 2 顶级暗坑',
        explanation: '雅思地图题最毒辣的陷阱不是方向绕，而是「新旧设施移花接木」：先报一个建筑原本在哪里（used to be / formerly occupied / originally stood），紧接着说去年被拆了、改成了别的，或者搬去了新位置（has been converted into / replaced by / relocated to / moved across to）。听到旧址描述千万别急着填字母，等完「搬去了哪 / 改成了啥」再落笔！',
        realExamples: [
          {
            audio: 'The café used to sit inside the Sculpture Lawn, though last spring we relocated it to the north bank of the stream.',
            trapOrRule: 'used to sit... relocated it to...（旧址作废，新址得分）',
            takeAway: 'Sculpture Lawn 是旧址干扰项，真正答案在 relocated to 后面的 north bank！'
          },
          {
            audio: 'Where the old cloakroom used to be—right opposite the Ticket Office—you\'ll now find our new Audio-Guide Desk.',
            trapOrRule: 'Where X used to be, you\'ll now find Y（旧瓶装新酒）',
            takeAway: '看清是谁占了谁的窝：新目标（Audio-Guide Desk）正好落在旧衣帽间原址（opposite Ticket Office）！'
          }
        ],
        microDrill: {
          q: '题干要找新落成的 "Art Studio"。录音说："The former pottery barn next to the car park was knocked down to build a bike rack, while the new Art Studio took over the old greenhouse by the pond." Art Studio 在哪里？',
          options: [
            'A. 停车场旁（原陶艺谷仓处）',
            'B. 池塘边（原温室处）',
            'C. 停车场内部'
          ],
          answerIndex: 1,
          why: '原陶艺谷仓改成了自行车架（干扰）；Art Studio 接管了池塘边的旧温室（took over the old greenhouse by the pond）。'
        }
      },
      {
        id: 'L4_c5',
        title: '流程图被动语态与时间倒装（Flow-chart Passive & Reverse Order）',
        badge: '流程图通关秘诀',
        explanation: '流程图（Flow-chart）和机械剖面图填空（Diagram）常在 Part 3/4 出现。除了盯住步骤编号和箭头方向，最容易踩的两个坑是：① 录音用主动语态或被动态翻转主宾语（"Workers strip the outer husk" vs "The outer ____ is removed"）；② 用 Before / Prior to / Once 做时间倒装，把「后一步」放在句子开头、把「前一步」藏在从句里！',
        realExamples: [
          {
            audio: 'Before the beans can be sun-dried on raised beds, they undergo fermentation in water tanks to loosen the sticky pulp.',
            trapOrRule: 'Before + 后一步（sun-dried），主句才是前一步（fermentation）！',
            takeAway: '听到 Before / Prior to 立刻意识到时间轴倒着念：主句发生的动作排在箭头前面！'
          },
          {
            audio: 'High-pressure pumps force the saltwater across a fine membrane that traps dissolved minerals.',
            trapOrRule: '主动变被动：saltwater is forced across a fine ____',
            takeAway: '按流程图箭头顺序，提前在脑中预判每个空要填「工具/容器/被过滤掉的物质/物理动作」。'
          }
        ],
        microDrill: {
          q: '流程图顺序为：[Step 2: Beans are soaked to remove ________] → [Step 3: Spread on raised tables to dry]。录音说："Prior to drying on raised tables, the beans are soaked overnight so the outer pulp slips off." Step 2 应填（ONE WORD ONLY）？',
          options: ['A. tables', 'B. pulp', 'C. overnight'],
          answerIndex: 1,
          why: 'Prior to drying 是时间倒装先提了 Step 3；回到 Step 2 动作 soaked 后，被去掉的物质是核心名词 pulp。'
        }
      }
    ],
    bandClinic: [
      {
        scenario: 'Part 2 校园平面图 · 从北门向南走的左右反向崩盘',
        audioExcerpt: '"Starting from the North Gate, walk south down the central path; the Student Café is on your left, just before the T-junction."',
        question: 'Select the zone (A–F) for the Student Café (map has North at the top; Zone D is east of the path, Zone E is west of the path).',
        band55Mistake: '完全按自己眼睛看屏幕的习惯，把 "on your left" 当成屏幕左边（西侧 Zone E），结果全图只要涉及左右全盘反选，一口气连错 3 题。',
        band85Process: '开听前先看到 North Gate 在图最上方，立刻在草稿纸上写下大字「面南：左=东(右屏)，右=西(左屏)」！听到 walk south + on your left，瞬间映射到屏幕右侧（东侧）的 Zone D。',
        keyDiff: '5.5 分用「屏幕左右」看图，8.5 分先锁定「行进者的身体左右」。'
      },
      {
        scenario: 'Part 2 博物馆改建地图 · 旧地名先响引发抢填',
        audioExcerpt: '"Regular visitors will remember the Gift Shop sitting beside the main fountain—we\'ve actually turned that corner into a quiet reading lounge, and moved the Gift Shop right next to the East Exit so people can browse on their way out."',
        question: 'Locate the Gift Shop on the NEW floor plan.',
        band55Mistake: '一听见 "Gift Shop sitting beside the main fountain" 立刻把喷泉旁的字母填进去，根本没听后面的 "we\'ve actually turned that corner into..." 和 "moved the Gift Shop"！',
        band85Process: '听到 Regular visitors will remember 立刻拉响「旧址警报」，按住笔不填喷泉旁；耐心听完 moved the Gift Shop right next to the East Exit，稳稳填出东出口旁的字母。',
        keyDiff: '8.5 分对 remember / used to / originally 零容忍，绝不在旧地名处提前落笔。'
      },
      {
        scenario: 'Part 3 净水装置剖面流程图 · 听音迷路跟丢步骤箭头',
        audioExcerpt: '"Once the coarse gravel filters out twigs and leaves, the water trickles down into a middle layer of crushed charcoal, which absorbs chemical odours before entering the final sand bed."',
        question: 'Layer 1: Coarse gravel → Layer 2: Crushed ________ (absorbs chemical odours) → Layer 3: Fine sand',
        band55Mistake: '光顾着琢磨 Layer 1 里的 twigs and leaves 拼写，没跟着箭头下移，结果错过 middle layer 里的核心词 charcoal，慌乱之下把最后的 sand 填进了第二层。',
        band85Process: '审题时发现 Layer 1 的 gravel 和 Layer 3 的 sand 都已印在图上，只把它们当「上下夹逼定位桩」；听到 gravel 后立刻把眼睛移到 Layer 2，精准接住 crushed 后的 charcoal，听到 sand 立刻确认本空结束！',
        keyDiff: '流程图/剖面图里已印出的文字是绝佳「夹逼坐标」，用来锚定未知空的前后边界。'
      }
    ],
    phoneticLab: [
      {
        feature: '方向词连读吞音 "just past / straight ahead / turn right at"',
        accent: '通用连读',
        written: 'Go straight_ahead, just_past the bend, and turn_right_at the fork.',
        soundsLike: 'just past 吞掉两个 /t/ 听成 "jus-pas"；straight ahead 连成 "stray-ta-head"',
        tip: '听到 "jus-pas" 立刻识别为 just past（刚过某地标，别停在地标本身，往前再走一格！）。'
      },
      {
        feature: '英澳高频建筑与路径词读音差异（corridor / foyer / route / terrace）',
        accent: '英音 UK',
        written: 'foyer / route / courtyard / veranda',
        soundsLike: '英音 foyer 读 /ˈfɔɪ.eɪ/（佛耶），route 读 /ruːt/（如特，美音常读 /raʊt/），terrace 读 /ˈter.əs/',
        tip: '地图题常把入口大厅叫 foyer（不是 hall），把路线叫 route（英音念 root），提前耳熟防止听懵错过起点！'
      },
      {
        feature: '流程图被动语态弱读 "is then fed into / are subsequently crushed"',
        accent: '英音 UK',
        written: 'The slurry is_then_fed_into a heated drum where moisture_is_extracted.',
        soundsLike: 'is then 极快滑过，重音全落在动词 fed / crushed / extracted 和名词 drum / moisture 上',
        tip: '听流程图时不要纠结助动词 is/are/been，把全部听力带宽留给重读的动作动词和承载容器/物质名词！'
      }
    ],
    extraPracticeSets: [
      {
        setId: 'L4_B',
        setLabel: 'Set B · 进阶排雷',
        difficultyBadge: '进阶 7.0',
        title: 'Part 2 河畔遗产博物馆园区平面图（英音导览 · 面北行进）',
        scenario: '场景：河畔遗产博物馆导览员站在南入口（South Entrance）向游客介绍园区内 5 处重装升级设施的位置，含环岛、步行桥、急转弯与搬迁干扰。',
        accentLabel: '英音导览 · UK',
        instruction: 'Label the map below. Choose the correct letter, A–F, for each facility.',
        audioId: 'L4_pB',
        optionsBankTitle: '地图区域位置一览（选 A–F）',
        optionsBank: [
          { key: 'A', text: '主大道东侧（售票处正对面）' },
          { key: 'B', text: '西小路北侧（柳溪南岸，环岛西侧）' },
          { key: 'C', text: '西小路最西端尽头' },
          { key: 'D', text: '过步行桥后北草坪西侧（俯瞰柳溪）' },
          { key: 'E', text: '过步行桥后北草坪东侧' },
          { key: 'F', text: '东小路向北急转弯后的北端尽头' }
        ],
        mapSvg: `
        <svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Riverside Heritage Museum Grounds Map">
          <rect x="0" y="0" width="640" height="340" rx="12" fill="#f5f8fc" stroke="#cbdceb"/>
          <!-- Compass -->
          <g transform="translate(592,40)">
            <circle cx="0" cy="0" r="22" fill="#ffffff" stroke="#1f538d" stroke-width="1.5"/>
            <text x="0" y="-8" text-anchor="middle" font-size="12" font-weight="800" fill="#1f538d">N</text>
            <text x="0" y="16" text-anchor="middle" font-size="10" fill="#64748b">S</text>
            <text x="13" y="4" text-anchor="middle" font-size="10" fill="#64748b">E</text>
            <text x="-13" y="4" text-anchor="middle" font-size="10" fill="#64748b">W</text>
            <polygon points="0,-5 4,4 0,2 -4,4" fill="#c94d2f"/>
          </g>
          <!-- Willow Stream -->
          <rect x="20" y="90" width="468" height="18" rx="9" fill="#b8ddf7" stroke="#5395c7" stroke-width="1.5"/>
          <text x="98" y="103" text-anchor="middle" font-size="11" font-weight="800" fill="#1f538d">Willow Stream</text>
          <!-- Roads & Paths -->
          <path d="M 320 284 L 320 201" stroke="#e4dccb" stroke-width="20" stroke-linecap="round"/>
          <path d="M 320 149 L 320 50" stroke="#e4dccb" stroke-width="18" stroke-linecap="round"/>
          <path d="M 294 175 L 112 175" stroke="#e4dccb" stroke-width="18" stroke-linecap="round"/>
          <path d="M 346 175 L 556 175 L 556 136" fill="none" stroke="#e4dccb" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Central Roundabout -->
          <circle cx="320" cy="175" r="26" fill="#e4dccb" stroke="#c8beab" stroke-width="1.5"/>
          <circle cx="320" cy="175" r="10" fill="#dcece4" stroke="#1c6b56" stroke-width="1.2"/>
          <text x="320" y="178" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1c6b56">R/A</text>
          <!-- Footbridge -->
          <rect x="304" y="84" width="32" height="30" rx="4" fill="#d9b48f" stroke="#7c4d25" stroke-width="1.5"/>
          <text x="320" y="102" text-anchor="middle" font-size="8" font-weight="800" fill="#4a2c11">Bridge</text>
          <!-- Entrance & Known Landmarks -->
          <rect x="250" y="284" width="140" height="42" rx="7" fill="#1b2430"/>
          <text x="320" y="302" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">South Entrance</text>
          <text x="320" y="317" text-anchor="middle" font-size="9.5" fill="#ffd37d">(Start Here ↑ North)</text>

          <rect x="165" y="220" width="115" height="46" rx="8" fill="#dcece4" stroke="#1c6b56" stroke-width="1.5"/>
          <text x="222" y="247" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1c6b56">Ticket Office</text>

          <rect x="500" y="220" width="116" height="52" rx="8" fill="#dcece4" stroke="#1c6b56" stroke-width="1.5"/>
          <text x="558" y="243" text-anchor="middle" font-size="11" font-weight="800" fill="#1c6b56">Sculpture</text>
          <text x="558" y="258" text-anchor="middle" font-size="11" font-weight="800" fill="#1c6b56">Lawn</text>

          <!-- Zones A-F -->
          <g font-weight="800" font-size="15">
            <rect x="360" y="220" width="115" height="46" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="417" y="248" text-anchor="middle" fill="#1f538d">A</text>

            <rect x="150" y="122" width="115" height="38" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="207" y="146" text-anchor="middle" fill="#1f538d">B</text>

            <rect x="28" y="148" width="84" height="54" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="70" y="180" text-anchor="middle" fill="#1f538d">C</text>

            <rect x="140" y="24" width="135" height="50" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="207" y="54" text-anchor="middle" fill="#1f538d">D</text>

            <rect x="365" y="24" width="130" height="50" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="430" y="54" text-anchor="middle" fill="#1f538d">E</text>

            <rect x="504" y="88" width="104" height="48" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="556" y="117" text-anchor="middle" fill="#1f538d">F</text>
          </g>
        </svg>
      `,
        lines: [
          {
            id: 'l4b_1',
            speaker: 'Guide',
            voice: 'en-GB-SoniaNeural',
            text: 'Right, everyone, gather round our map of the Riverside Heritage Museum! We\'re standing right here at the South Entrance, facing north up the main avenue. Just inside on your left is the Ticket Office, and directly opposite it on the eastern side—where the old cloakroom used to be—you can now pick up headsets at our Audio-Guide Desk.',
            zh: '好了大家，围过来看看河畔遗产博物馆地图！我们现在站在南入口，面朝北方看主大道。刚进来左手边是售票处，而在它正对面的东侧——也就是以前旧衣帽间的位置——现在是我们的语音导览台，可以领取耳机。',
            tags: [
              { phrase: 'South Entrance, facing north', type: 'anchor', note: '起点与朝向锁定：面北行进（左=西，右=东）' },
              { phrase: 'directly opposite it on the eastern side', type: 'answer', note: '售票处正对面东侧 = A' },
              { phrase: 'Audio-Guide Desk', type: 'anchor', note: '目标 1：语音导览台 → A' }
            ]
          },
          {
            id: 'l4b_2',
            speaker: 'Guide',
            voice: 'en-GB-SoniaNeural',
            text: 'Continue straight north to the central roundabout and turn left onto the western path. You\'ll pass a small maintenance storeroom on your right before the stream—ignore that—and keep walking right to the far western dead-end, where the Pottery Workshop is housed.',
            zh: '继续向正北走到中央环岛，向左拐上西侧小路。在到达小溪前右手边会经过一间维护储藏室——不用管它——一直走到最西头的尽头，陶艺工坊就在那里。',
            tags: [
              { phrase: 'central roundabout and turn left onto the western path', type: 'anchor', note: '路线节点：环岛左转走西路' },
              { phrase: 'maintenance storeroom on your right', type: 'trap', note: 'B 是储藏室干扰区' },
              { phrase: 'far western dead-end, where the Pottery Workshop is housed', type: 'answer', note: '西路最西端尽头 = C' }
            ]
          },
          {
            id: 'l4b_3',
            speaker: 'Guide',
            voice: 'en-GB-SoniaNeural',
            text: 'If instead you head straight north from the roundabout and cross the wooden footbridge over Willow Stream, you\'ll enter the North Meadow. Turn immediately right on the eastern side of the path to admire our restored Victorian Conservatory.',
            zh: '如果你不拐弯，从环岛径直向北穿过柳溪上的木步行桥，就会进入北草坪。过桥后立刻向右转到小路东侧，就能欣赏我们修复的维多利亚玻璃温室。',
            tags: [
              { phrase: 'cross the wooden footbridge over Willow Stream', type: 'anchor', note: '跨过柳溪步行桥进入北草坪' },
              { phrase: 'immediately right on the eastern side of the path', type: 'answer', note: '过桥后东侧 = E' },
              { phrase: 'Victorian Conservatory', type: 'anchor', note: '目标 3：维多利亚温室 → E' }
            ]
          },
          {
            id: 'l4b_4',
            speaker: 'Guide',
            voice: 'en-GB-SoniaNeural',
            text: 'Families with young kids will love our Children\'s Discovery Barn. To reach it from the roundabout, take the eastern path past the Sculpture Lawn on your right, then follow the walkway as it bends sharply north—the barn sits straight ahead at the top end of that path.',
            zh: '带小朋友的家庭一定会喜欢儿童探索谷仓。从环岛出发，走东侧小路，右手边经过雕塑草坪，接着顺着步道向正北急转弯——谷仓就在那条路最北端的正前方。',
            tags: [
              { phrase: 'Children\'s Discovery Barn', type: 'anchor', note: '目标 4：儿童探索谷仓' },
              { phrase: 'eastern path past the Sculpture Lawn on your right', type: 'anchor', note: '东小路经雕塑草坪北侧' },
              { phrase: 'bends sharply north—the barn sits straight ahead at the top end', type: 'answer', note: '向北急转弯尽头 = F' }
            ]
          },
          {
            id: 'l4b_5',
            speaker: 'Guide',
            voice: 'en-GB-SoniaNeural',
            text: 'Finally, for lunch, regular visitors may remember our Riverside Café sitting inside the Sculpture Lawn. Last spring, however, we relocated the café across the footbridge to the northern bank of Willow Stream—just on your left as you step off the bridge, directly overlooking the water.',
            zh: '最后说午餐，老游客可能记得我们的河畔咖啡馆以前在雕塑草坪里。不过去年春天，我们把咖啡馆搬过了步行桥，迁到柳溪北岸——一下桥就在你的左手边，正对溪水。',
            tags: [
              { phrase: 'remember our Riverside Café sitting inside the Sculpture Lawn', type: 'trap', note: '旧址雕塑草坪干扰' },
              { phrase: 'relocated the café across the footbridge to the northern bank', type: 'anchor', note: '搬迁新址锁定柳溪北岸' },
              { phrase: 'just on your left as you step off the bridge, directly overlooking the water', type: 'answer', note: '过桥后左手（西侧）临水 = D' }
            ]
          }
        ],
        questions: [
          {
            id: 'L4_pB_1',
            num: 1,
            type: 'select',
            prompt: 'Audio-Guide Desk',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            answer: 'A',
            evidenceLineId: 'l4b_1',
            paraphrasePair: ['directly opposite it [Ticket Office] on the eastern side', '售票处隔路正对面东侧 = A'],
            trapType: '旧址改造（old cloakroom 原址变新设施）',
            hint: '从南门向北进门，左手边是售票处，正对面东侧就是哪一框？',
            explanation: '售票处在主路西侧，隔路正对面的东侧位置即 A（旧衣帽间改建为语音导览台）。'
          },
          {
            id: 'L4_pB_2',
            num: 2,
            type: 'select',
            prompt: 'Pottery Workshop',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            answer: 'C',
            evidenceLineId: 'l4b_2',
            paraphrasePair: ['turn left onto the western path ... far western dead-end', '西小路最西端尽头 = C'],
            trapType: '中途经过建筑干扰（B 是储藏室，需走到尽头）',
            hint: '别停在右手边经过的储藏室 B，继续往西走到死胡同尽头！',
            explanation: '从环岛向西走，右手边 B 是 maintenance storeroom（ignore that），一直走到最西端尽头对应 C。'
          },
          {
            id: 'L4_pB_3',
            num: 3,
            type: 'select',
            prompt: 'Victorian Conservatory',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            answer: 'E',
            evidenceLineId: 'l4b_3',
            paraphrasePair: ['cross the wooden footbridge ... immediately right on the eastern side', '过步行桥后东侧 = E'],
            trapType: '跨桥后左右快速二选一（D vs E）',
            hint: '面向北过步行桥，右手（东侧）对应哪一框？',
            explanation: '过柳溪步行桥进入北草坪，右手（东侧）是 E，左手（西侧）是 D。'
          },
          {
            id: 'L4_pB_4',
            num: 4,
            type: 'select',
            prompt: 'Children\'s Discovery Barn',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            answer: 'F',
            evidenceLineId: 'l4b_4',
            paraphrasePair: ['eastern path ... bends sharply north—sits straight ahead at the top end', '东小路向北急转弯顶端 = F'],
            trapType: '道路急转弯节点定位（bends sharply north）',
            hint: '沿着东路经过雕塑草坪后，步道向北急转，顶端对着哪个框？',
            explanation: '从环岛向东经雕塑草坪北侧，顺路径急转正北直抵末端 F。'
          },
          {
            id: 'L4_pB_5',
            num: 5,
            type: 'select',
            prompt: 'Riverside Café',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            answer: 'D',
            evidenceLineId: 'l4b_5',
            paraphrasePair: ['relocated ... across the footbridge ... just on your left ... overlooking the water', '过桥后西侧临溪 = D'],
            trapType: '旧址搬迁陷阱（Sculpture Lawn → 柳溪北岸西侧）',
            hint: 'Sculpture Lawn 是去年春天的旧址，听 relocated 后的新位置：过桥左手边！',
            explanation: '咖啡馆已从雕塑草坪搬到柳溪北岸，过步行桥后左手边（西侧）俯瞰溪水即为 D。'
          }
        ]
      },
      {
        setId: 'L4_C',
        setLabel: 'Set C · 高难冲刺',
        difficultyBadge: '冲刺 8.0+',
        title: 'Part 2 大学创新园区反视角导览图（澳音 · 北门向南行进！）',
        scenario: '场景：高难度「面南反视角」校园改造平面图！起点在北门（North Gate），全程向南走，你的左手=东、右手=西，考验视角翻转与 tucked behind / T-junction 精准定位。',
        accentLabel: '澳音导览 · AU（反视角）',
        instruction: 'Label the campus map below. Choose the correct letter, A–F, for each building.',
        audioId: 'L4_pC',
        optionsBankTitle: '校园地图区域一览（面南行走：左=东，右=西）',
        optionsBank: [
          { key: 'A', text: '主图书馆正后方（西侧远离主路）' },
          { key: 'B', text: '主脊路东侧（主图书馆正对面，东巷北侧）' },
          { key: 'C', text: '东支巷最东端尽头' },
          { key: 'D', text: '主脊路东侧（东支巷与南大道之间）' },
          { key: 'E', text: '主脊路西侧（主图书馆与南大道之间）' },
          { key: 'F', text: '南大道最西端南侧（池塘以西）' }
        ],
        mapSvg: `
        <svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Westbrook University Innovation Campus Map">
          <rect x="0" y="0" width="640" height="340" rx="12" fill="#f5f8fc" stroke="#cbdceb"/>
          <!-- Compass -->
          <g transform="translate(592,40)">
            <circle cx="0" cy="0" r="22" fill="#ffffff" stroke="#1f538d" stroke-width="1.5"/>
            <text x="0" y="-8" text-anchor="middle" font-size="12" font-weight="800" fill="#1f538d">N</text>
            <text x="0" y="16" text-anchor="middle" font-size="10" fill="#64748b">S</text>
            <text x="13" y="4" text-anchor="middle" font-size="10" fill="#64748b">E</text>
            <text x="-13" y="4" text-anchor="middle" font-size="10" fill="#64748b">W</text>
            <polygon points="0,-5 4,4 0,2 -4,4" fill="#c94d2f"/>
          </g>
          <!-- Roads: Central Spine, East Side Lane, South Boulevard (T-junction) -->
          <path d="M 320 54 L 320 250" stroke="#e4dccb" stroke-width="20" stroke-linecap="round"/>
          <path d="M 320 145 L 512 145" stroke="#e4dccb" stroke-width="16" stroke-linecap="round"/>
          <path d="M 70 250 L 518 250" stroke="#e4dccb" stroke-width="18" stroke-linecap="round"/>
          <text x="430" y="254" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6b5e4c">South Boulevard</text>
          <!-- Campus Pond -->
          <ellipse cx="320" cy="300" rx="92" ry="24" fill="#b8ddf7" stroke="#5395c7" stroke-width="1.5"/>
          <text x="320" y="304" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1f538d">Campus Pond</text>
          <!-- Entrance & Known Landmarks -->
          <rect x="250" y="14" width="140" height="40" rx="7" fill="#1b2430"/>
          <text x="320" y="31" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">North Gate</text>
          <text x="320" y="45" text-anchor="middle" font-size="9.5" fill="#ffd37d">(Start Here ↓ South)</text>

          <rect x="150" y="82" width="128" height="58" rx="8" fill="#dcece4" stroke="#1c6b56" stroke-width="1.5"/>
          <text x="214" y="115" text-anchor="middle" font-size="12" font-weight="800" fill="#1c6b56">Main Library</text>

          <rect x="518" y="228" width="98" height="44" rx="8" fill="#dcece4" stroke="#1c6b56" stroke-width="1.5"/>
          <text x="567" y="254" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1c6b56">Bus Stop</text>

          <!-- Zones A-F -->
          <g font-weight="800" font-size="15">
            <rect x="28" y="82" width="92" height="58" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="74" y="116" text-anchor="middle" fill="#1f538d">A</text>

            <rect x="362" y="76" width="124" height="48" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="424" y="105" text-anchor="middle" fill="#1f538d">B</text>

            <rect x="512" y="116" width="100" height="54" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="562" y="148" text-anchor="middle" fill="#1f538d">C</text>

            <rect x="362" y="176" width="124" height="50" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="424" y="206" text-anchor="middle" fill="#1f538d">D</text>

            <rect x="150" y="176" width="128" height="50" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="214" y="206" text-anchor="middle" fill="#1f538d">E</text>

            <rect x="32" y="274" width="108" height="48" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="86" y="303" text-anchor="middle" fill="#1f538d">F</text>
          </g>
        </svg>
      `,
        lines: [
          {
            id: 'l4c_1',
            speaker: 'Coordinator',
            voice: 'en-AU-WilliamNeural',
            text: 'Welcome to Westbrook Innovation Campus! Since our tour begins at the North Gate, we\'ll be heading south down the central spine road. As you walk south, you\'ll immediately see the Main Library on your right-hand side—that\'s the western side—and directly opposite it on your left stands our brand-new Robotics Lab, built where the old bicycle shelter used to sit.',
            zh: '欢迎来到威斯布鲁克创新园区！由于导览从北门出发，我们要沿着中央主脊路向南走。往南走时，右手边（也就是西侧）立刻就能看到主图书馆，而在它正对面的左手边，矗立着全新的机器人实验室，建在以前旧单车棚的原址上。',
            tags: [
              { phrase: 'begins at the North Gate, we\'ll be heading south', type: 'anchor', note: '反视角警报：面南行走（左=东，右=西）！' },
              { phrase: 'directly opposite it on your left stands our brand-new Robotics Lab', type: 'answer', note: '图书馆正对面东侧（面南时的左手）= B' }
            ]
          },
          {
            id: 'l4c_2',
            speaker: 'Coordinator',
            voice: 'en-AU-WilliamNeural',
            text: 'If you ever need dead silence before exams, skip the main road and walk right round the back of the Main Library. Tucked behind its western wall, completely shielded from foot traffic, is the Quiet Study Pod.',
            zh: '如果考前你需要绝对安静，避开主路直接绕到主图书馆背面去。藏在它西墙后面、完全隔绝人流噪音的就是静音自习舱。',
            tags: [
              { phrase: 'Tucked behind its western wall', type: 'answer', note: '藏在主图书馆西墙正后方 = A' },
              { phrase: 'Quiet Study Pod', type: 'anchor', note: '目标 2：静音自习舱 → A' }
            ]
          },
          {
            id: 'l4c_3',
            speaker: 'Coordinator',
            voice: 'en-AU-WilliamNeural',
            text: 'Back on the central road heading south, take the very first side lane branching off to your left—heading east—and follow it right to the building at its far eastern end. That\'s our 3D Printing Hub, which moved there last month from the old Admin Block.',
            zh: '回到中央主路继续往南，走第一条向你左手边（即向东）岔出去的支巷，一直走到最东头尽头那栋楼。那就是 3D 打印中心，上个月刚从旧行政楼搬过来。',
            tags: [
              { phrase: 'side lane branching off to your left—heading east', type: 'anchor', note: '面南左转即向东支巷' },
              { phrase: 'building at its far eastern end. That\'s our 3D Printing Hub', type: 'answer', note: '东支巷最东端尽头 = C' },
              { phrase: 'from the old Admin Block', type: 'trap', note: '旧址干扰项' }
            ]
          },
          {
            id: 'l4c_4',
            speaker: 'Coordinator',
            voice: 'en-AU-WilliamNeural',
            text: 'Keep walking south past that eastern side lane toward the T-junction. On your right sits the Admin Block—no students needed there unless you lose your ID card—while across from it on your left-hand corner, just before you hit South Boulevard, is the Student Union Café.',
            zh: '继续向南走过那条东支巷，朝丁字路口前进。右手边是行政楼——除非丢了学生证否则不用去——而它对面、就在你左手边快到南大道的拐角处，是学生会咖啡厅。',
            tags: [
              { phrase: 'On your right sits the Admin Block', type: 'trap', note: '面南右手（西侧）E 是行政楼干扰项' },
              { phrase: 'on your left-hand corner, just before you hit South Boulevard, is the Student Union Café', type: 'answer', note: '面南左手（东侧）丁字路口前拐角 = D' }
            ]
          },
          {
            id: 'l4c_5',
            speaker: 'Coordinator',
            voice: 'en-AU-WilliamNeural',
            text: 'Finally, continue down to the T-junction facing Campus Pond. Turning left takes you east to the Bus Stop, whereas if you turn right onto South Boulevard and walk all the way to the western end, you\'ll find our glass Eco-Greenhouse on the southern side of the boulevard, west of the pond.',
            zh: '最后一直走到正对校园池塘的丁字路口。向左转往东是去公交站，而如果你向右转上南大道、一直走到最西头，就能在南大道南侧、池塘以西的位置看到我们的玻璃生态温室。',
            tags: [
              { phrase: 'Turning left takes you east to the Bus Stop', type: 'trap', note: '面南左转=向东去公交站（确认坐标系！）' },
              { phrase: 'turn right onto South Boulevard and walk all the way to the western end', type: 'answer', note: '面南右转=向西至最西端南侧 = F' },
              { phrase: 'Eco-Greenhouse', type: 'anchor', note: '目标 5：生态温室 → F' }
            ]
          }
        ],
        questions: [
          {
            id: 'L4_pC_1',
            num: 1,
            type: 'select',
            prompt: 'Robotics Lab',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            answer: 'B',
            evidenceLineId: 'l4c_1',
            paraphrasePair: ['walking south ... Main Library on your right ... directly opposite it on your left', '图书馆正对面东侧 = B'],
            trapType: '180° 面南视角翻转（左=东）',
            hint: '从北门向南走，左手边是屏幕右侧（东侧）！主图书馆正对面是哪一框？',
            explanation: '面向南走时，图书馆在右手（西侧），正对面左手（东侧）即 B。'
          },
          {
            id: 'L4_pC_2',
            num: 2,
            type: 'select',
            prompt: 'Quiet Study Pod',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            answer: 'A',
            evidenceLineId: 'l4c_2',
            paraphrasePair: ['Tucked behind its [Main Library\'s] western wall', '藏在主图书馆西墙正后方 = A'],
            trapType: '微距介词定位（tucked behind）',
            hint: '不在主路边，绕到主图书馆西墙背后是哪一框？',
            explanation: '主图书馆西侧正后方紧邻的独立区块为 A。'
          },
          {
            id: 'L4_pC_3',
            num: 3,
            type: 'select',
            prompt: '3D Printing Hub',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            answer: 'C',
            evidenceLineId: 'l4c_3',
            paraphrasePair: ['side lane branching off to your left—heading east ... far eastern end', '东支巷最东端尽头 = C'],
            trapType: '面南左转向东 + 旧址（Admin Block）干扰',
            hint: '沿主脊路南下，左转走那条向东的支巷一直到尽头！',
            explanation: '面南向左拐即向东走支巷，尽头区块为 C（旧行政楼为已搬离旧址）。'
          },
          {
            id: 'L4_pC_4',
            num: 4,
            type: 'select',
            prompt: 'Student Union Café',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            answer: 'D',
            evidenceLineId: 'l4c_4',
            paraphrasePair: ['on your left-hand corner, just before you hit South Boulevard', '面南左手（东侧）丁字路口前 = D'],
            trapType: '面南左右极易写反（E 是行政楼干扰！）',
            hint: '右手（西侧）E 是 Admin Block，咖啡厅在它对面左手（东侧）丁字路口前！',
            explanation: '面南时右手是西侧 E（Admin Block），左手是东侧 D（东支巷南侧、南大道北侧），对应 D。'
          },
          {
            id: 'L4_pC_5',
            num: 5,
            type: 'select',
            prompt: 'Eco-Greenhouse',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            answer: 'F',
            evidenceLineId: 'l4c_5',
            paraphrasePair: ['T-junction ... turn right onto South Boulevard ... western end ... southern side', '丁字口右转向西至南大道西端南侧 = F'],
            trapType: '丁字路口面南右转=向西',
            hint: '面朝南方走到丁字路口，向右转就是往西走，一直走到池塘西边的尽头！',
            explanation: '面南遇丁字口右转即沿南大道向西行进，最西端南侧（池塘以西）正是 F。'
          }
        ]
      }
    ],
    extraVariants: [
      {
        id: 'L4_t3',
        badge: '变式实战 3 · 流程图时间倒装（Part 4 咖啡豆湿法工艺）',
        title: '精品咖啡豆湿法水洗流程',
        scenario: '农学讲师讲解咖啡樱桃脱皮、发酵到晾晒的工序顺序，暗含 Prior to 时间倒装',
        accentLabel: '英音 · UK',
        audioId: 'L4_t3',
        instruction: 'Write ONE WORD ONLY.',
        lines: [
          {
            id: 'l4t3_1',
            speaker: 'Lecturer',
            voice: 'en-GB-RyanNeural',
            text: 'Once the ripe cherries have their outer skins stripped off by a pulping machine, the wet beans move to concrete tanks. Prior to being spread on raised drying beds, they soak in fresh water for up to thirty-six hours so natural enzymes break down the sticky mucilage.',
            zh: '成熟的咖啡果经脱皮机去皮后，湿豆进入混凝土水池。在摊上高架晒床晾干之前，它们会在清水中浸泡长达 36 小时，让天然酶分解黏稠的果胶层。',
            tags: [
              { phrase: 'Prior to being spread on raised drying beds', type: 'trap', note: '时间倒装：提前提及下一步（晒床晾干）' },
              { phrase: 'soak in fresh water', type: 'anchor', note: '回到当前步骤：清水浸泡' },
              { phrase: 'natural enzymes break down the sticky mucilage', type: 'answer', note: '核心被分解物质（或果胶）：enzymes / mucilage' }
            ]
          }
        ],
        type: 'text',
        maxWords: 1,
        prompt: 'Step 2 (Fermentation Tank): Beans are soaked in water so natural ________ break down the sticky coating → Step 3: Spread on raised drying beds.',
        answer: 'enzymes',
        acceptedAnswers: ['enzymes'],
        evidenceLineId: 'l4t3_1',
        paraphrasePair: ['natural enzymes break down the sticky mucilage', 'natural ____ break down the sticky coating'],
        trapType: 'Prior to 时间倒装 + 复数名词精准捕获',
        hint: 'Prior to 后面说的是 Step 3，稳住继续听主句里是谁分解了 sticky coating（对应 mucilage）！',
        explanation: 'Prior to 倒装先抛出了 Step 3（raised drying beds），紧接着主句给出 Step 2 核心动作：natural enzymes 分解 sticky mucilage，注意复数 enzymes。'
      },
      {
        id: 'L4_t4',
        badge: '变式实战 4 · 旧址搬迁与原地改建（Part 2 公园地图）',
        title: '植物园春季设施迁址通告',
        scenario: '园区经理说明纪念品店、茶室与兰花屋三者的位置互换关系',
        accentLabel: '澳音 · AU',
        audioId: 'L4_t4',
        instruction: 'Choose the correct letter, A, B or C.',
        lines: [
          {
            id: 'l4t4_1',
            speaker: 'Manager',
            voice: 'en-AU-NatashaNeural',
            text: 'If you visited us last year, watch out for a major swap. Our Orchid House used to occupy the sunny glass pavilion beside the rose terrace, though we needed more shade for delicate ferns—so the Orchid House has moved into the lakeside cedar lodge, while the old glass pavilion is now our new Botanical Tearoom.',
            zh: '如果你去年来过，注意一处重大对调。我们的兰花屋以前在玫瑰露台旁的阳光玻璃亭里，但娇嫩蕨类需要更多阴凉——所以兰花屋已经搬进了湖畔雪松木屋，而旧玻璃亭现在改成了新的植物茶室。',
            tags: [
              { phrase: 'used to occupy the sunny glass pavilion beside the rose terrace', type: 'trap', note: '兰花屋旧址（现改为茶室）' },
              { phrase: 'Orchid House has moved into the lakeside cedar lodge', type: 'answer', note: '兰花屋当前新址：湖畔雪松木屋' },
              { phrase: 'old glass pavilion is now our new Botanical Tearoom', type: 'trap', note: '茶室占据旧亭，非兰花屋' }
            ]
          }
        ],
        type: 'radio',
        prompt: 'Where is the Orchid House located NOW?',
        options: [
          'A. inside the sunny glass pavilion beside the rose terrace',
          'B. inside the cedar lodge next to the lake',
          'C. inside the newly renovated Botanical Tearoom'
        ],
        answer: 'B',
        evidenceLineId: 'l4t4_1',
        paraphrasePair: ['moved into the lakeside cedar lodge', 'inside the cedar lodge next to the lake'],
        trapType: '设施互换移花接木（used to occupy → moved into）',
        hint: 'A 是兰花屋去年的旧址，现已变成茶室，找 Orchid House 搬去的新地方！',
        explanation: '玫瑰露台旁的阳光玻璃亭已改为 Botanical Tearoom（A、C 错），兰花屋搬入了湖畔雪松木屋（lakeside cedar lodge），对应 B。'
      },
      {
        id: 'L4_t5',
        badge: '变式实战 5 · 装置剖面图被动填空（Part 4 海水淡化）',
        title: '反渗透海水淡化核心过滤层',
        scenario: '工程学讲师讲解高压泵将海水推过半透膜并回收残余压力的原理',
        accentLabel: '美音 · US',
        audioId: 'L4_t5',
        instruction: 'Write ONE WORD ONLY.',
        lines: [
          {
            id: 'l4t5_1',
            speaker: 'Engineer',
            voice: 'en-US-GuyNeural',
            text: 'After sand beds trap seaweed and silt, high-pressure pumps drive the pre-filtered seawater against a spiral-wound membrane. Only pure water molecules squeeze through its microscopic pores, while concentrated salt is diverted away as brine.',
            zh: '沙床滤掉海藻和泥沙后，高压泵将预过滤的海水压向一层螺旋卷绕的薄膜。只有纯水分子能挤过其微孔，而浓缩盐分则作为卤水被分流排走。',
            tags: [
              { phrase: 'sand beds trap seaweed and silt', type: 'trap', note: '前一步粗过滤，非核心脱盐层' },
              { phrase: 'drive the pre-filtered seawater against a spiral-wound membrane', type: 'answer', note: '核心脱盐组件：一词压缩为 membrane' },
              { phrase: 'concentrated salt is diverted away as brine', type: 'anchor', note: '后一步盐水排出定位桩' }
            ]
          }
        ],
        type: 'text',
        maxWords: 1,
        prompt: 'Stage 2 (Desalination Core): High pressure pushes seawater against a spiral ________ that blocks dissolved salt.',
        answer: 'membrane',
        acceptedAnswers: ['membrane'],
        evidenceLineId: 'l4t5_1',
        paraphrasePair: ['drive the pre-filtered seawater against a spiral-wound membrane', 'pushes seawater against a spiral ____'],
        trapType: '复合修饰词压缩（spiral-wound membrane → membrane）',
        hint: '空前已有 spiral，只需填那个阻挡盐分、仅让水分子通过的核心单数名词！',
        explanation: 'High-pressure pumps drive = High pressure pushes，spiral-wound 已被空前的 spiral 同替，核心单数名词是 membrane。'
      }
    ],
    extraExaminerChallenge: {
      prompt: '【考官思维反推】在一张标准上北下南的公园地图中，考官故意把 "Start Here" 入口画在地图最上方（North Entrance），然后在录音里连续说出 4 次 "on your left" 和 "turn right"。考官这样布局最核心的考察意图是什么？',
      options: [
        '检验考生是否认识 North 和 South 两个英文单词',
        '制造「面南行进」的 180° 空间视角翻转：迫使惯用屏幕左右判断的考生把左（东）和右（西）全部选反',
        '故意把录音语速调慢帮助考生拿分'
      ],
      correctIndex: 1,
      explanation: '上北下南地图从北门向下走时，行进者的左手指向屏幕右侧（东）、右手指向屏幕左侧（西）！这是雅思地图题最经典的 7.5+ 分水岭设计，开听前在纸面标出「面南：左=东，右=西」即可彻底免疫。'
    }
  },

  /* ==================== L5: 配对题 扩展库 ==================== */
  L5: {
    deepConcepts: [
      {
        id: 'L5_c1',
        title: '选项框先读与极性预分类（Pre-reading Options Bank & Polarity Grouping）',
        badge: '审题顺序决胜点',
        explanation: '配对题（Matching）的题干列表（人名、书名、地点、课程）录音几乎原词照念且严格按顺序出场，根本不需要死背；真正要命的是方框里的 6–8 个抽象选项（全程同义改写且乱序出现）！读题黄金 20 秒必须 80% 用来精读选项框，并按「情感极性/主题类别」分组（例如：正面好评 vs 缺点批评 vs 行动修改，或 钱/时间/地点/人），听音时就能直接去对应小抽屉里拿字母！',
        realExamples: [
          {
            audio: 'Options Bank: A. too costly / B. lacks recent data / C. visually engaging / D. overly technical / E. well-structured / F. poor sound quality',
            trapOrRule: '先拆成「好评组(C/E)」与「差评组(A/B/D/F)」',
            takeAway: '一旦听见学生对某篇文章是夸奖语气，瞬间屏蔽 4 个差评选项，只在 C 和 E 里 2 选 1，大脑负担直降 70%！'
          },
          {
            audio: 'When we watched the glacier clip, the narration was impossible to follow over the wind hiss.',
            trapOrRule: '差评语气 + wind hiss 锁定音频类选项 F',
            takeAway: '提前给每个选项提炼 1 个中文关键字标在旁边（A贵 / B旧 / C好看 / D难懂 / E清晰 / F音质差），扫视只需 0.3 秒。'
          }
        ],
        microDrill: {
          q: '配对题左侧是 5 位作家的名字（按录音顺序念出），右侧选项框是 7 条抽象书评（A–G）。开听前 25 秒准备时间应该把绝大部分精力花在哪里？',
          options: [
            'A. 默背左侧 5 位作家的难读姓氏拼写',
            'B. 精读右侧 7 个选项、圈出核心词并按褒贬/主题分类',
            'C. 猜测哪 2 个选项会被淘汰不用'
          ],
          answerIndex: 1,
          why: '左侧专有名词在录音里会按顺序充当路标，真正需要快速同义匹配的是右侧乱序选项框！'
        }
      },
      {
        id: 'L5_c2',
        title: '题号切换雷达与漏听止损重置（Item-Switch Radar & Recovery）',
        badge: '防连环崩盘',
        explanation: '配对题最可怕的灾难叫「多米诺错位」：第 2 题没听出来，纠结了 5 秒钟，结果录音已经把第 3 题念完了，导致后面全串行！因为题干清单严格按题号顺序推进，听音时务必把「下一题的题干名」也挂在余光里——只要耳朵捕捉到下一题的名字（如 "What about the Harbours Cafe?" / "Moving on to Section 3..."），不管上一题选没选出来，必须 0.5 秒断腕止损，立刻切入新题号！',
        realExamples: [
          {
            audio: 'Right, that settles the interview clip. Moving on to the street-market footage—I felt it dragged on way too long.',
            trapOrRule: 'Moving on to... = 强制切题铃声',
            takeAway: '上一题若仍犹豫，迅速在旁边写 2 个中文关键词待听完补推，绝不占用下一题的听音带宽！'
          },
          {
            audio: 'Okay, next on our list is the Botanical Workshop—now that one really needs a bigger room.',
            trapOrRule: 'next on our list / what about / turning to = 锚点切换',
            takeAway: '始终做到「听当前题号，余光盯下一题名」，一旦听见下一题名，立刻强制对齐不迷路。'
          }
        ],
        microDrill: {
          q: '正在听配对题第 23 题（The Silk Gallery），突然耳朵听到录音说 "Now, as for the Brass Foundry..."（第 24 题），而你第 23 题还没选出字母，最正确的应对是？',
          options: [
            'A. 先花 5 秒反复回忆第 23 题选出字母再听第 24 题',
            'B. 立刻空着第 23 题（顺手记下刚才模糊印象），马上把全部注意力切到第 24 题',
            'C. 把第 24 题的答案填到第 23 题里'
          ],
          answerIndex: 1,
          why: '强行纠结 23 题会直接连丢 24、25 题；果断切入 24 题保住后续正确率，最后 30 秒再结合排除法回填 23 题！'
        }
      },
      {
        id: 'L5_c3',
        title: '速记两字笔记法解放耳朵（2-Word Shorthand Notes）',
        badge: '8.5 分提速秘籍',
        explanation: '很多考生在多选多配对题（如 7 选 5）中边听录音边上下狂扫 7 行长选项，结果眼睛在找字母时耳朵彻底漏听了关键转折词！高分选手的秘密武器是「先听后配 + 两字速记」：如果 1 秒内没在选项框里看到对应字母，立刻在题号旁写下 2 个极简中文/英文核心词（如「旧楼」「太长砍半」「免费咖啡」），等录音切题间隙或结束后的 30 秒再从容对照选项框填字母！',
        realExamples: [
          {
            audio: 'At Paper Moon Books, half the charm is the rescued 1920s cinema seats where readers can curl up all afternoon.',
            trapOrRule: '来不及扫 7 行选项 → 速记「旧影院座/舒服」',
            takeAway: '事后扫选项框一眼撞见 "unusual vintage seating" 秒填字母，全程零漏听下一题！'
          },
          {
            audio: 'Our solar-panel chart looks crisp, though it cites figures from 2011, which Dr Reed will tear apart.',
            trapOrRule: '速记「2011旧数据」',
            takeAway: '事后精准对位 "contains outdated statistics"，彻底避免边看选项边走神。'
          }
        ],
        microDrill: {
          q: '为什么配对题在选项框多达 7–8 个长句子时，高分考生反而提倡「边听边写两字笔记」？',
          options: [
            'A. 因为考官会给试卷空白处的笔记加印象分',
            'B. 防止视觉反复扫读长选项时占用听觉注意力，导致漏听转折否决词或错过下一题切换',
            'C. 因为录音会重播两遍有时间抄写'
          ],
          answerIndex: 1,
          why: '人脑无法同时高效「阅读7条长英文」和「精听高速转折对话」，两字速记把听觉与匹配解耦，准确率飙升！'
        }
      },
      {
        id: 'L5_c4',
        title: '可复用（more than once）少配多机制',
        badge: 'Part 3 最常见格式',
        explanation: '看到题干粗体提示 **NB You may use any letter more than once.** 时，往往是「3 个选项配 5–6 道题」（例如 A. 保留 / B. 缩减修改 / C. 删除，或 A. 学生甲负责 / B. 学生乙负责 / C. 两人合做）。核心法则有两个：① 绝不可用「排除法」把用过的字母划掉；② 必须至少有一个字母会出现 2 次甚至 3 次，别因为连续两题选了同一个 B 就怀疑自己而乱改！',
        realExamples: [
          {
            audio: 'NB You may use any letter more than once: A. Keep unchanged / B. Trim and revise / C. Cut completely',
            trapOrRule: '连续两题同选 B 完全正常，切忌强行均摊',
            takeAway: '少配多时把 3 个选项极简化为单字符号（A=留 / B=改 / C=删），听音时根本不用回看选项框！'
          },
          {
            audio: 'A. Only Mark / B. Only Zoe / C. Both Mark and Zoe — "I\'ll draft the slides, though why don\'t you proofread them too?" "Sure, let\'s do the final polish together."',
            trapOrRule: '一人起草 + 另一人一起收尾 = C（Both）',
            takeAway: '分工配对里最爱先说 "I\'ll do it"（诱选 A），接着另一个人说 "Actually I\'d better join you on that"（瞬间反转成 C）！'
          }
        ],
        microDrill: {
          q: '在 3 选项（A/B/C）配 5 题的 "You may use any letter more than once" 题型中，你前 4 题听出来的答案是 B, A, B, B，第 5 题明确听出也是 A。以下哪种心态正确？',
          options: [
            'A. C 还没用过，肯定我听错了，必须强行把其中一题改成 C',
            'B. 不必为了凑齐字母而强行改答案，但检查时可以重点复核一遍有没有某一题其实隐含了 C 的意思',
            'C. 规则要求每个字母最多只能用两次，所以 B 出现三次一定有错'
          ],
          answerIndex: 1,
          why: 'more than once 并未限制最高使用次数，也未强制每个选项必须出现（尽管多数真题各选项都会用到）；坚持以录音证据为准，绝不盲目硬凑！'
        }
      },
      {
        id: 'L5_c5',
        title: '双人协商二次改主意识别（Negotiation & Second-Thought Override）',
        badge: 'Part 3 高难拉分点',
        explanation: 'Part 3 配对题最经典的设计，是让两位学生针对每个模块演一出「三回合拉锯戏」：第一回合 A 提出保留（诱选 A），第二回合 B 建议删掉（诱选 C），第三回合两人突然折中「不如留着但砍短一半」（最终答案 B）！必须一直听到「收尾确认词」（Done / Settled / Let\'s go with that / Right, next...）才算最终定案。',
        realExamples: [
          {
            audio: 'Ben: Let\'s cut the factory montage completely. Maya: Wait—without it viewers won\'t see how loud the looms are. What if we just trim it from four minutes down to forty seconds? Ben: Oh, that\'s actually clever—let\'s shorten it instead.',
            trapOrRule: '提议删(C) → 反对 → 折中缩减(B) → 拍板同意(B)',
            takeAway: '第一耳朵听到的 "cut completely" 是开场炮灰，收尾句 "let\'s shorten it instead" 才是终局裁决！'
          },
          {
            audio: 'Maya: I\'ll interview the mayor solo. Ben: Actually, since you\'re running the camera, I\'d better come along to handle the mic and questions. Maya: Good shout, two of us will be far smoother.',
            trapOrRule: '单人包揽(B) → 搭档加入 → 最终双人合做(C)',
            takeAway: '在人物分工配对中，盯紧「谁负责拿麦、谁扛相机、谁写稿」——只要两个人都参与该任务，立刻从单人跳到 Both！'
          }
        ],
        microDrill: {
          q: '选项：A. 保留原样 / B. 修改缩减 / C. 彻底删除。对话：男："The intro music is fine as it is." 女："I think it\'s dated—let\'s scrap it." 男："Scrap it? How about just fading it out after five seconds instead of thirty?" 女："Deal, five seconds works." 最终选？',
          options: ['A. A（保留原样）', 'B. B（修改缩减）', 'C. C（彻底删除）'],
          answerIndex: 1,
          why: '三回合拉锯：先说保留(A) → 再说删掉(C) → 最终协商缩减到 5 秒并用 Deal 拍板，答案是 B！'
        }
      }
    ],
    bandClinic: [
      {
        scenario: 'Part 3 纪录片剪辑会议 · 三选项可复用（A留 / B改 / C删）二次反悔',
        audioExcerpt: '"Owen: Definitely scrap the street-busker sequence—it adds nothing. Priya: Hang on, the tutor specifically praised the busker\'s quote about rising rents! Let\'s keep just that twenty-second quote and chop out the three minutes of guitar playing. Owen: Right, fair enough, trim it right down then."',
        question: 'What do the students decide to do with the street-busker sequence? (A. Keep unchanged / B. Shorten and edit / C. Cut completely)',
        band55Mistake: '一听见 Owen 掷地有声地说 "Definitely scrap the street-busker sequence" 立刻填了 C，随即低头去看下一道题，完全没听 Priya 拦下来并把结局改成了 trim it right down（B）！',
        band85Process: '深知 Part 3 第一句话 80% 是靶子，听到 scrap 先在旁轻标 c? 继续盯音；听见 Priya 用 Hang on 拦截并提议 keep just that twenty-second quote，再听到 Owen 用 Right, fair enough, trim it right down 拍板，稳稳选出 B。',
        keyDiff: '5.5 分听到语气坚决的开场白就定案，8.5 分等到对方回应并拍板才锁答案。'
      },
      {
        scenario: 'Part 2 五家书店特色 7 选 5 · 原词钓鱼 + 边扫选项边掉队',
        audioExcerpt: '"Next up is Lantern Press. Don\'t come here expecting a trendy coffee bar—they stopped serving drinks years ago—what makes locals queue outside is their midnight swap shelf, where you trade any paperback for another free of charge."',
        question: 'Match Lantern Press to one feature (A. artisan coffee bar / B. rare signed first editions / C. free book-exchange system / D. regular author readings / E. open-air rooftop garden / F. children\'s storytelling room / G. 24-hour study desks).',
        band55Mistake: '眼睛还在 7 行选项里找刚才漏掉的第 1 题，突然听见 coffee bar 马上条件反射填了 A，完全没听前面的 "Don\'t come here expecting... stopped serving drinks years ago"！',
        band85Process: '听见 Next up is Lantern Press 立刻强制切到本题；听到 coffee bar + stopped serving 迅速排除 A；听到 swap shelf + trade any paperback free of charge 在题旁速记「免费换书」，一眼命中 C（free book-exchange system）。',
        keyDiff: '8.5 分用「否定词排雷 + 两字速记」彻底免疫原词钓鱼和视觉掉队。'
      },
      {
        scenario: 'Part 3 课程模块评价 7 选 5 · 漏听一题引发全盘串行',
        audioExcerpt: '"Now Module 2, Urban Acoustics, was surprisingly hands-on... Right, what about Module 3, Coastal GIS? Honestly, the mapping software crashed every time we loaded satellite tiles."',
        question: 'Match Module 2 & Module 3 to student feedback (A–G).',
        band55Mistake: '没听懂 hands-on 的同替（practical fieldwork），对着 Module 2 发呆 6 秒，结果错过 "what about Module 3" 切换信号，把「软件频繁崩溃」错填到了 Module 2 里，后面全盘错位！',
        band85Process: '听到 Module 2 先速记「实操多」，突然捕捉到下一题锚点 Module 3 立刻跳行，记录「软件崩」，整段听完再把「实操多」配对 practical focus、「软件崩」配对 technical glitches，两题全对！',
        keyDiff: '配对题永远不能为上一题牺牲下一题，听到下一题名必须毫秒级强制跳行。'
      }
    ],
    phoneticLab: [
      {
        feature: '切题话语标记语速极快（"Right, moving on to / What about / Next up is"）',
        accent: '英音 UK',
        written: 'Right, next_up_is the harbour gallery...',
        soundsLike: 'Right 短促高音收尾，next up is 连读成 "nek-stuh-piz"，紧接着重读新题名',
        tip: '配对题里 "Right / Okay / Now / Speaking of / What about" 就是换题发令枪，每次听到都意味着上一题彻底翻篇！'
      },
      {
        feature: '英式委婉折中信号 "How about we just..." / "What if we..."',
        accent: '英音 UK',
        written: 'What_if we just trim_it back a bit? / Fair_enough, let\'s do that.',
        soundsLike: 'What if 连成 "woddif"，Fair enough 连成 "fair-inuff"',
        tip: 'Part 3 双人协商里一旦出现 "What if we..." + "Fair enough / Done / Sold"，基本就是最终折中方案（通常对应 B 修改/折中类选项）！'
      },
      {
        feature: '否定前缀与隐性排雷连读（"stopped serving / no longer / gave up"）',
        accent: '澳音 AU',
        written: 'They no longer run evening classes—they gave_it_up last term.',
        soundsLike: 'gave it up 连读成 "gay-vi-dup"；no longer 语速滑快容易被后面的 evening classes 抢走注意力',
        tip: '选项原词往往在 no longer / gave up / dropped / discontinued 后面大摇大摆地出现，听见这类词立刻准备否定后面的名词！'
      }
    ],
    extraPracticeSets: [
      {
        setId: 'L5_B',
        setLabel: 'Set B · 进阶排雷',
        difficultyBadge: '进阶 7.0',
        title: 'Part 3 校园环保纪录片剪辑决策（英美双人 · 少配多可复用 A–C）',
        scenario: '场景：两名传媒系学生（Chloe 与 Ben）在交片前逐一商定纪录片中 5 个素材片段的最终去留（A 保留原样 / B 删减修改 / C 彻底删除），含高频二次反悔与折中拍板。',
        accentLabel: '英美双人讨论 · UK/US',
        instruction: 'What do the students decide to do with each video clip? Choose A, B or C. NB You may use any letter more than once.',
        audioId: 'L5_pB',
        optionsBankTitle: '剪辑决策选项框（可重复选用 A–C）',
        optionsBank: [
          { key: 'A', text: 'Keep it unchanged（保留原样不动）' },
          { key: 'B', text: 'Shorten or edit it（剪短或修改加工）' },
          { key: 'C', text: 'Cut it completely（彻底删除不用）' }
        ],
        lines: [
          {
            id: 'l5b_1',
            speaker: 'Chloe',
            voice: 'en-GB-SoniaNeural',
            text: 'Right, Ben, our campus zero-waste documentary is four minutes over the limit, so we have to be ruthless with these five clips. First up: the drone sunrise shot over the solar roofs. Honestly, it\'s only twenty seconds long and sets the mood brilliantly—I wouldn\'t touch a single frame.',
            zh: '好，Ben，我们的校园零废弃纪录片超时四分钟了，我们必须狠下心处理这五个片段。第一个：无人机航拍太阳能屋顶日出镜头。说实话它只有二十秒，氛围拉得绝佳——我一帧都不想动。',
            tags: [
              { phrase: 'drone sunrise shot over the solar roofs', type: 'anchor', note: '题 1 锚点：太阳能屋顶航拍镜头' },
              { phrase: 'wouldn\'t touch a single frame', type: 'answer', note: '一帧不动 → 保留原样 A' }
            ]
          },
          {
            id: 'l5b_2',
            speaker: 'Ben',
            voice: 'en-US-GuyNeural',
            text: 'Completely agree—leave the drone opening exactly as it is. Next is the dining-hall food-waste interview with the head chef. I originally thought we\'d have to bin it because the kitchen clatter drowned him out, yet our audio engineer cleaned the noise right up—still, his recipe tangent drags for two minutes, so let\'s keep his core statistics and trim out the cooking chatter.',
            zh: '完全同意——航拍开场原封不动保留。下一个是食堂主厨关于食物浪费的采访。我本来以为得扔掉，因为后厨叮当声盖过他说话了，但录音师把杂音洗干净了——不过他扯到菜谱那段拖了两分钟，所以我们保留他的核心数据，把聊做菜的闲话剪掉吧。',
            tags: [
              { phrase: 'dining-hall food-waste interview', type: 'anchor', note: '题 2 锚点：食堂主厨采访' },
              { phrase: 'originally thought we\'d have to bin it', type: 'trap', note: '最初想删除（C），已因降噪成功推翻' },
              { phrase: 'keep his core statistics and trim out the cooking chatter', type: 'answer', note: '留数据剪废话 → 修改删减 B' }
            ]
          },
          {
            id: 'l5b_3',
            speaker: 'Chloe',
            voice: 'en-GB-SoniaNeural',
            text: 'Smart move, trimming the chef\'s interview saves ninety seconds right away. Moving on to the animated recycling-bin chart—I spent all Sunday building it, so could we maybe just speed the animation up?',
            zh: '明智，剪掉主厨闲话一下省了九十秒。接着看回收桶动画图表——我周日一整天都在做这个，我们能不能只是把动画倍速加快一点？',
            tags: [
              { phrase: 'animated recycling-bin chart', type: 'anchor', note: '题 3 锚点：回收桶动画图表' },
              { phrase: 'maybe just speed the animation up', type: 'trap', note: 'Chloe 试探性保留/剪短，待 Ben 回应' }
            ]
          },
          {
            id: 'l5b_4',
            speaker: 'Ben',
            voice: 'en-US-GuyNeural',
            text: 'I know you poured hours into it, Chloe, though the narrator already reads those exact percentages aloud thirty seconds earlier—having the chart too just feels repetitive, even sped up, so we ought to drop it. Now, what about the student street-survey montage? It\'s punchy and authentic, though the final interviewee wore a jacket with a giant commercial brand logo we\'re not allowed to broadcast.',
            zh: '我知道你花了好几个小时，Chloe，不过旁白三十秒前刚把一模一样的百分比念过一遍——再放图表就算加速也显得啰嗦，咱们还是拿掉吧。那街头学生采访集锦呢？节奏紧凑又真实，只是最后那位受访者外套上有个巨大的商业品牌 Logo，我们不许播出去。',
            tags: [
              { phrase: 'feels repetitive, even sped up', type: 'anchor', note: 'Ben 否决加速方案' },
              { phrase: 'student street-survey montage', type: 'anchor', note: '题 4 锚点：街头采访集锦' },
              { phrase: 'giant commercial brand logo we\'re not allowed to broadcast', type: 'trap', note: '违规商业 Logo 导致不能原样保留' }
            ]
          },
          {
            id: 'l5b_5',
            speaker: 'Chloe',
            voice: 'en-GB-SoniaNeural',
            text: 'Ugh, you\'re right—let\'s drop the animation altogether so the pacing stays crisp. As for the street survey, if we simply blur out the logo and cut the last five seconds, it\'s golden! That leaves our campus repair-café closing scene where volunteers fix broken kettles. Earlier I wondered if we should cut it for time—what do you think?',
            zh: '唉，你说得对——干脆把动画彻底拿掉，让节奏保持利落。至于街头采访，如果我们直接把 Logo 打码再剪掉最后五秒就完美了！最后剩下校园维修咖啡馆志愿者修坏水壶的结尾镜头。早先我还犹豫要不要为了控时把它删掉——你怎么看？',
            tags: [
              { phrase: 'drop the animation altogether', type: 'answer', note: 'Chloe 同意彻底删除动画图表 → C' },
              { phrase: 'blur out the logo and cut the last five seconds', type: 'answer', note: '打码并剪掉末尾 5 秒 → 编辑修改 B' },
              { phrase: 'campus repair-café closing scene', type: 'anchor', note: '题 5 锚点：维修咖啡馆结尾镜头' },
              { phrase: 'Earlier I wondered if we should cut it', type: 'trap', note: '曾经想删的旧念头干扰' }
            ]
          },
          {
            id: 'l5b_6',
            speaker: 'Ben',
            voice: 'en-US-GuyNeural',
            text: 'Done—blur and trim the tail end of the survey. And for the repair-café closing scene, now that we\'ve dropped the chart and trimmed the chef, we\'re comfortably under the limit—that warm ending brings the whole film together, so let\'s keep every single second of it completely untouched!',
            zh: '成交——街头采访打码并修剪末尾。至于维修咖啡馆结尾镜头，现在去掉了动画图表又剪了主厨，我们稳稳在时长限制内了——那个温暖的结尾把整部片子升华了，咱们一秒都别动，原封不动全留着！',
            tags: [
              { phrase: 'blur and trim the tail end', type: 'anchor', note: 'Ben 拍板同意修改街头采访 → B' },
              { phrase: 'keep every single second of it completely untouched', type: 'answer', note: '最终拍板原封不动全保留 → A' }
            ]
          }
        ],
        questions: [
          {
            id: 'L5_pB_1',
            num: 1,
            type: 'select',
            prompt: 'Drone sunrise shot over the solar roofs',
            options: ['A', 'B', 'C'],
            answer: 'A',
            evidenceLineId: 'l5b_1',
            paraphrasePair: ['wouldn\'t touch a single frame / leave ... exactly as it is', 'Keep it unchanged (A)'],
            trapType: '快速定调确认（双人立刻达成一致）',
            hint: 'Chloe 说一帧不动，Ben 说原样保留。',
            explanation: 'Chloe 说 wouldn\'t touch a single frame，Ben 紧接 leave it exactly as it is，对应 A（保留原样）。'
          },
          {
            id: 'L5_pB_2',
            num: 2,
            type: 'select',
            prompt: 'Dining-hall interview with the head chef',
            options: ['A', 'B', 'C'],
            answer: 'B',
            evidenceLineId: 'l5b_2',
            paraphrasePair: ['keep his core statistics and trim out the cooking chatter', 'Shorten or edit it (B)'],
            trapType: '先提删除（bin it）后反转改为保留数据剪掉闲话',
            hint: '杂音已经修好了，所以不用扔（排除 C），但菜谱闲话太拖沓怎么办？',
            explanation: 'Ben 先提 originally thought we\'d have to bin it（诱选 C），随后因音频已修好，拍板保留核心数据、剪掉菜谱废话，对应 B。'
          },
          {
            id: 'L5_pB_3',
            num: 3,
            type: 'select',
            prompt: 'Animated recycling-bin chart',
            options: ['A', 'B', 'C'],
            answer: 'C',
            evidenceLineId: 'l5b_5',
            paraphrasePair: ['drop the animation altogether', 'Cut it completely (C)'],
            trapType: '二回合协商（先提加速修改 B，后被说服彻底删除 C）',
            hint: 'Chloe 想倍速保留（B），但 Ben 说与旁白重复后 Chloe 最终怎么拍板？',
            explanation: 'Chloe 原本提议加快动画（诱选 B），被 Ben 以信息重复说服后拍板 drop the animation altogether，对应 C。'
          },
          {
            id: 'L5_pB_4',
            num: 4,
            type: 'select',
            prompt: 'Student street-survey montage',
            options: ['A', 'B', 'C'],
            answer: 'B',
            evidenceLineId: 'l5b_5',
            paraphrasePair: ['blur out the logo and cut the last five seconds', 'Shorten or edit it (B)'],
            trapType: '先夸节奏好（诱选 A），再因商业 Logo 需要打码剪尾（B）',
            hint: '虽然开头夸它 punchy and authentic，但最后那位受访者衣服上有什么违规元素？',
            explanation: '因商业品牌 Logo 不能播出，Chloe 提议打码并修剪末尾 5 秒，Ben 用 Done—blur and trim 拍板，对应 B（与第 2 题合法复用 B！）。'
          },
          {
            id: 'L5_pB_5',
            num: 5,
            type: 'select',
            prompt: 'Campus repair-café closing scene',
            options: ['A', 'B', 'C'],
            answer: 'A',
            evidenceLineId: 'l5b_6',
            paraphrasePair: ['keep every single second of it completely untouched', 'Keep it unchanged (A)'],
            trapType: '回顾旧念头（Earlier wondered if we should cut it）后坚决全留',
            hint: '因为前面省出时长了，Ben 拍板对这个温暖结尾一秒都不动！',
            explanation: 'Earlier wondered if we should cut it 是过时想法，现在时长充裕，最终决定 keep every single second completely untouched，对应 A（复用 A）。'
          }
        ]
      },
      {
        setId: 'L5_C',
        setLabel: 'Set C · 高难冲刺',
        difficultyBadge: '冲刺 8.0+',
        title: 'Part 2 老城区五家独立书店特色指南（澳音独白 · 多配少 7 选 5）',
        scenario: '场景：墨尔本文化电台主播向听众逐一推荐老城区五家各具特色的独立书店，选项框 7 选 5，全程零原词高度同义改写 + 否定钓鱼！',
        accentLabel: '澳音广播独白 · AU',
        instruction: 'What special feature is each independent bookshop best known for? Choose FIVE answers from the box and select the correct letter, A–G.',
        audioId: 'L5_pC',
        optionsBankTitle: '书店特色选项框（7 选 5，A–G）',
        optionsBank: [
          { key: 'A', text: 'artisan bakery and speciality coffee' },
          { key: 'B', text: 'free secondhand book exchange' },
          { key: 'C', text: 'rescued historic seating for readers' },
          { key: 'D', text: 'blind-date mystery wrapped books' },
          { key: 'E', text: 'late-night live literary readings' },
          { key: 'F', text: 'specialist maps and travel journals' },
          { key: 'G', text: 'in-house hand bookbinding workshop' }
        ],
        lines: [
          {
            id: 'l5c_1',
            speaker: 'Host',
            voice: 'en-AU-NatashaNeural',
            text: 'Welcome back to Melbourne Culture Walk! Today we\'re visiting five quirky independent bookshops tucked along Fitzroy\'s backstreets. First up is Paper Moon Books. Unlike most trendy shops, they refuse to run a noisy espresso machine—instead, regulars flock there to sink into velvet armchairs salvaged from a demolished 1920s theatre and read undisturbed for hours.',
            zh: '欢迎回到墨尔本文化漫步！今天我们探访藏在菲茨罗伊背街的五家个性独立书店。第一家是纸月书店。跟大多数网红店不同，他们拒绝摆吵闹的意式咖啡机——老顾客蜂拥而至，是为了陷进从一座拆除的 1920 年代剧院抢救下来的天鹅绒扶手椅里，不受打扰地看上几小时书。',
            tags: [
              { phrase: 'Paper Moon Books', type: 'anchor', note: '题 1 锚点：Paper Moon Books' },
              { phrase: 'refuse to run a noisy espresso machine', type: 'trap', note: '否定咖啡吧干扰（排除 A）' },
              { phrase: 'velvet armchairs salvaged from a demolished 1920s theatre', type: 'answer', note: '抢救修复的古董剧院座椅 → C' }
            ]
          },
          {
            id: 'l5c_2',
            speaker: 'Host',
            voice: 'en-AU-NatashaNeural',
            text: 'Two doors down sits Compass & Ink. You might expect rare antiques from the vintage sign, yet their real draw is wall-to-wall hiking charts, nautical atlases, and out-of-print expedition diaries for travellers planning off-grid journeys.',
            zh: '隔两扇门是罗盘与墨水书店。看复古招牌你可能以为它卖稀世古董，但真正吸睛的是满墙的徒步地图、航海图集，以及供计划冷门探险的旅行者翻阅的绝版探险日记。',
            tags: [
              { phrase: 'Compass & Ink', type: 'anchor', note: '题 2 锚点：Compass & Ink' },
              { phrase: 'hiking charts, nautical atlases, and out-of-print expedition diaries', type: 'answer', note: '专业地图与旅行游记 → F' }
            ]
          },
          {
            id: 'l5c_3',
            speaker: 'Host',
            voice: 'en-AU-NatashaNeural',
            text: 'Next on our route is Lantern Press. Don\'t look for author talks here—they haven\'t hosted an event since 2021—what keeps students lining up every Sunday is their honesty shelf near the door, where you drop off any novel you\'ve finished and walk away with another without paying a cent.',
            zh: '路线下一站是灯笼出版社书店。别指望在这儿听作家讲座——他们从 2021 年起就没办过活动了——每周日让学生排长队的是门口的诚信书架，你可以放下任意一本读完的小说，一分钱不花直接换走另一本。',
            tags: [
              { phrase: 'Lantern Press', type: 'anchor', note: '题 3 锚点：Lantern Press' },
              { phrase: 'haven\'t hosted an event since 2021', type: 'trap', note: '否定作家朗读会干扰（排除 E）' },
              { phrase: 'drop off any novel you\'ve finished and walk away with another without paying a cent', type: 'answer', note: '免费二手书互换 → B' }
            ]
          },
          {
            id: 'l5c_4',
            speaker: 'Host',
            voice: 'en-AU-NatashaNeural',
            text: 'Around the corner you\'ll find Stitch & Spine. Rather than simply stocking commercial paperbacks, the owner runs a traditional sewing press right behind the counter, teaching visitors how to stitch linen covers and repair tattered family heirlooms by hand.',
            zh: '转过拐角你会看到针线与书脊书店。店主不只是卖商业平装书，还在柜台正后方支起一台传统缝书压机，亲手教访客缝制亚麻布封面、修补破损的传家旧书。',
            tags: [
              { phrase: 'Stitch & Spine', type: 'anchor', note: '题 4 锚点：Stitch & Spine' },
              { phrase: 'stitch linen covers and repair tattered family heirlooms by hand', type: 'answer', note: '店内手工装帧工坊 → G' }
            ]
          },
          {
            id: 'l5c_5',
            speaker: 'Host',
            voice: 'en-AU-NatashaNeural',
            text: 'Finally, head upstairs to The Secret Folio. Every single title on their main table is sealed in brown kraft paper with only three hand-written clues on the front—no author, no title—daring readers to pick a surprise read purely by mood rather than cover art.',
            zh: '最后上楼去神秘对开本书店。主展台上的每一本书都被牛皮纸封得严严实实，正面只写三条手写线索——没有作者、没有书名——鼓励读者纯粹凭心境盲选一本惊喜读物，而不是看封面挑书。',
            tags: [
              { phrase: 'The Secret Folio', type: 'anchor', note: '题 5 锚点：The Secret Folio' },
              { phrase: 'sealed in brown kraft paper with only three hand-written clues on the front', type: 'answer', note: '盲盒包装神秘选书 → D' }
            ]
          }
        ],
        questions: [
          {
            id: 'L5_pC_1',
            num: 1,
            type: 'select',
            prompt: 'Paper Moon Books',
            options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
            answer: 'C',
            evidenceLineId: 'l5c_1',
            paraphrasePair: ['velvet armchairs salvaged from a demolished 1920s theatre', 'rescued historic seating for readers (C)'],
            trapType: '否定咖啡吧（排除 A）+ 高度同替（salvaged → rescued）',
            hint: '先排除拒绝摆咖啡机（A），再把「1920年代剧院抢救出来的扶手椅」速记匹配！',
            explanation: '明确拒绝咖啡机（排除 A），salvaged from a 1920s theatre velvet armchairs 精准对应 C（rescued historic seating）。'
          },
          {
            id: 'L5_pC_2',
            num: 2,
            type: 'select',
            prompt: 'Compass & Ink',
            options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
            answer: 'F',
            evidenceLineId: 'l5c_2',
            paraphrasePair: ['hiking charts, nautical atlases, and expedition diaries', 'specialist maps and travel journals (F)'],
            trapType: '多词并列抽象归纳（charts/atlases/diaries → maps & travel journals）',
            hint: '徒步图、航海图集和探险日记合起来对应选项框哪一项？',
            explanation: 'hiking charts + nautical atlases = specialist maps，expedition diaries = travel journals，精准对应 F。'
          },
          {
            id: 'L5_pC_3',
            num: 3,
            type: 'select',
            prompt: 'Lantern Press',
            options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
            answer: 'B',
            evidenceLineId: 'l5c_3',
            paraphrasePair: ['drop off any novel you\'ve finished and walk away with another without paying a cent', 'free secondhand book exchange (B)'],
            trapType: '否定旧活动（排除 E 朗读会）+ 生活画面转抽象选项',
            hint: '2021年后就不再办作家活动（排除 E），放下读完的小说免费拿走一本对应哪项？',
            explanation: '排除 E 后，「放下旧小说免费换走另一本」精准对应 B（free secondhand book exchange）。'
          },
          {
            id: 'L5_pC_4',
            num: 4,
            type: 'select',
            prompt: 'Stitch & Spine',
            options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
            answer: 'G',
            evidenceLineId: 'l5c_4',
            paraphrasePair: ['traditional sewing press ... stitch linen covers ... by hand', 'in-house hand bookbinding workshop (G)'],
            trapType: '工艺描述转专业名词（stitch covers by hand → hand bookbinding）',
            hint: '柜台后面放着缝书机、教人手工缝封面修旧书，对应哪一项？',
            explanation: 'right behind the counter = in-house，stitch linen covers by hand = hand bookbinding workshop，对应 G。'
          },
          {
            id: 'L5_pC_5',
            num: 5,
            type: 'select',
            prompt: 'The Secret Folio',
            options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
            answer: 'D',
            evidenceLineId: 'l5c_5',
            paraphrasePair: ['sealed in brown kraft paper with only three hand-written clues', 'blind-date mystery wrapped books (D)'],
            trapType: '具象包装画面转创意标签（kraft paper + clues → blind-date mystery wrapped）',
            hint: '牛皮纸封起来不露书名作者、只留三条线索盲选，对应哪一项？',
            explanation: 'sealed in kraft paper + no author, no title + surprise read 精准对应 D（blind-date mystery wrapped books）。'
          }
        ]
      }
    ],
    extraVariants: [
      {
        id: 'L5_t3',
        badge: '变式实战 3 · 分工归属二次反悔（Part 3 实验室分工）',
        title: '化学实验展示任务分配',
        scenario: '两位搭档商量谁来做风险评估表，先一人包揽后改为两人合做',
        accentLabel: '英音双人 · UK',
        audioId: 'L5_t3',
        instruction: 'Who will complete the safety risk-assessment form? Choose A, B or C.',
        lines: [
          {
            id: 'l5t3_1',
            speaker: 'Ryan',
            voice: 'en-GB-RyanNeural',
            text: 'Don\'t worry about the safety risk-assessment form, Maya—I did one last semester, so I\'ll knock it out tonight by myself.',
            zh: '安全风险评估表别操心了，Maya——我上学期填过一次，今晚我自己搞定就行。',
            tags: [
              { phrase: 'I\'ll knock it out tonight by myself', type: 'trap', note: 'Ryan 最初大包大揽（诱选 A）' }
            ]
          },
          {
            id: 'l5t3_2',
            speaker: 'Maya',
            voice: 'en-GB-SoniaNeural',
            text: 'Hang on—the lab technician said BOTH lab partners have to review the chemical disposal codes and co-sign before Friday. Let\'s sit down together after lunch and fill it in side by side.',
            zh: '等等——实验技术员说两名搭档必须共同核对化学品处理编码，并在周五前联署签字。我们午饭后坐一起并排填完吧。',
            tags: [
              { phrase: 'fill it in side by side', type: 'answer', note: '最终改为双人共同完成 → C' }
            ]
          },
          {
            id: 'l5t3_3',
            speaker: 'Ryan',
            voice: 'en-GB-RyanNeural',
            text: 'Oh, good thing you remembered! Two o\'clock in the library then.',
            zh: '哦，幸好你记得！那就两点图书馆见。',
            tags: [
              { phrase: 'Two o\'clock in the library then', type: 'anchor', note: 'Ryan 拍板同意合作' }
            ]
          }
        ],
        type: 'radio',
        prompt: 'Who will complete the safety risk-assessment form?',
        options: ['A. Ryan only', 'B. Maya only', 'C. Both Ryan and Maya'],
        answer: 'C',
        evidenceLineId: 'l5t3_2',
        paraphrasePair: ['fill it in side by side / Two o\'clock in the library then', 'Both Ryan and Maya (C)'],
        trapType: '单人包揽被硬规矩推翻成双人合作',
        hint: 'Ryan 开头说自己搞定（A），但技术员的规定逼着两人怎么完成？',
        explanation: 'Ryan 最初揽活（诱选 A），Maya 用技术员的联署要求改议午后一起填完，Ryan 敲定时间，故为 C。'
      },
      {
        id: 'L5_t4',
        badge: '变式实战 4 · 极性预分类速配（Part 3 文献评语配对）',
        title: '历史论文参考书评价匹配',
        scenario: '学生用极简褒贬语气点评一本工业革命参考书，考极性定位',
        accentLabel: '美音 · US',
        audioId: 'L5_t4',
        instruction: 'What is the student\'s main criticism of Henderson\'s book on railways? Choose A, B, C or D.',
        lines: [
          {
            id: 'l5t4_1',
            speaker: 'Student',
            voice: 'en-US-JennyNeural',
            text: 'Henderson\'s railway history is super readable and packed with crisp archival photos—no complaints on style at all. My issue is that he spends nine chapters on British lines and barely spares three pages for France or Germany, even though the title promises a European overview.',
            zh: 'Henderson 的铁路史写得极好读，而且塞满清晰的档案老照片——文风上毫无挑剔。我的不满在于他花九章写英国铁路，却只给法国和德国留了区区三页，尽管书名号称是欧洲全景。',
            tags: [
              { phrase: 'super readable and packed with crisp archival photos', type: 'trap', note: '正面夸奖，非 criticism' },
              { phrase: 'spends nine chapters on British lines and barely spares three pages for France or Germany', type: 'answer', note: '地理覆盖严重失衡 → B' }
            ]
          }
        ],
        type: 'radio',
        prompt: 'What is the student\'s main criticism of Henderson\'s book?',
        options: [
          'A. Its academic language is too dense for undergraduates.',
          'B. Its geographical coverage is heavily unbalanced.',
          'C. Its historical illustrations are poorly reproduced.',
          'D. Its economic figures have been proved inaccurate.'
        ],
        answer: 'B',
        evidenceLineId: 'l5t4_1',
        paraphrasePair: ['nine chapters on British lines ... barely three pages for France or Germany', 'geographical coverage is heavily unbalanced'],
        trapType: '先扬后抑 + 具体比例转抽象评价',
        hint: 'A 和 C 都被开头夸奖直接排除了，九章写英国、三页写法德对应什么抽象缺陷？',
        explanation: '开头肯定可读性（排除 A）与清晰老照片（排除 C），未提数据不准（排除 D）；九章英国对比三页法德精准对应 B（地理覆盖失衡）。'
      },
      {
        id: 'L5_t5',
        badge: '变式实战 5 · 否定钓鱼排雷（Part 2 社区课程匹配）',
        title: '社区艺术中心木工课特点识别',
        scenario: '主持人用否定排除两项常见误解，再给出该课程的真正卖点',
        accentLabel: '澳音 · AU',
        audioId: 'L5_t5',
        instruction: 'What is the standout feature of the Thursday Woodcraft class? Choose A, B, C or D.',
        lines: [
          {
            id: 'l5t5_1',
            speaker: 'Host',
            voice: 'en-AU-WilliamNeural',
            text: 'As for Thursday Woodcraft, beginners often fret about buying pricey chisels or struggling with heavy machinery—relax, there isn\'t a single electric saw in the room, and every piece of timber we carve is salvaged offcuts donated by local boatbuilders rather than store-bought planks.',
            zh: '至于周四木工课，新手常担心要买昂贵凿子或摆弄笨重机器——放心，教室里一台电锯都没有，而且我们雕刻的每一块木料都是本地造船厂捐赠的回收边角料，而不是商店买的新木板。',
            tags: [
              { phrase: 'isn\'t a single electric saw in the room', type: 'trap', note: '明确排除重型电动工具（排除 A）' },
              { phrase: 'salvaged offcuts donated by local boatbuilders', type: 'answer', note: '全部使用本地回收再生木料 → C' }
            ]
          }
        ],
        type: 'radio',
        prompt: 'What is the standout feature of the Thursday Woodcraft class?',
        options: [
          'A. hands-on training with industrial electric saws',
          'B. free take-home sets of professional chisels',
          'C. exclusive use of reclaimed local timber',
          'D. formal certification recognised by boatbuilders'
        ],
        answer: 'C',
        evidenceLineId: 'l5t5_1',
        paraphrasePair: ['every piece of timber ... is salvaged offcuts donated by local boatbuilders', 'exclusive use of reclaimed local timber'],
        trapType: '原词重现钓鱼（chisels / electric saw / boatbuilders 全部设坑）',
        hint: '电锯根本没有（A 错），凿子只是新手担心（B 错），船厂只是捐木料而非发证（D 错）！',
        explanation: 'every piece of timber is salvaged offcuts donated by local boatbuilders 精准同义替换为 exclusive use of reclaimed local timber（C）。'
      }
    ],
    extraExaminerChallenge: {
      prompt: '【考官思维反推】在 Part 3 可复用配对题（A. 学生甲做 / B. 学生乙做 / C. 两人合做）中，考官写下："Anna: I\'ll compile the survey graphs. Tom: Wait—my laptop has the licensed charting software, so hand the raw file over and I\'ll generate them while you write the intro. Anna: Oh, brilliant, that saves me hours!" 这道题（Compiling the survey graphs）为什么 60% 考生错选了 C（Both）？',
      options: [
        '因为两个人说话的时间一样长',
        '因为他们听到 Anna 先说要做、Tom 接着介入，就误以为是「两人合做」，却忽略了 Tom 明确说的是「把原始文件给我，我来做图，你去写引言（分工置换成了 Tom 单独做 B）！」',
        '因为 Anna 没有说同意'
      ],
      correctIndex: 1,
      explanation: '这是 Part 3 分工配对最阴险的「移交而非合做」陷阱！Tom 并没有说 "let\'s make the graphs together"，而是把做图任务彻底接盘过来（I\'ll generate them），让 Anna 去做另一项任务（while you write the intro），所以做图归属从 A 变成了 B，而不是 C！'
    }
  },

  /* ==================== L6: 句填与简答题 扩展库 ==================== */
  L6: {
    deepConcepts: [
      {
        id: 'L6_c1',
        title: '因果倒置与答案前置（主被动翻转 / Front-Loaded Answers）',
        badge: 'Part 4 杀手锏',
        explanation: '句子填空题（Sentence Completion）最高频的「防傻瓜机制」就是把题干顺序在录音里彻底倒过来！题干写「结果 is caused by ________」，录音往往先说出「原因（答案）triggers 结果」；或者题干用被动语态把空放句末，录音却用主动语态把答案放主语开头！听音时必须保持「短时回溯 3 秒记忆」，一旦听到题干后半句的同替定位词，立刻从刚刚飘过耳朵的主语里把答案捞回来！',
        realExamples: [
          {
            audio: 'Extreme winter dryness—rather than freezing temperatures—prevents medieval parchments from rotting.',
            trapOrRule: '答案前置为主语（dryness），定位词（prevents rotting）姗姗来迟',
            takeAway: '题干若为 "Medieval manuscripts were preserved mainly due to extreme ________"，听见 prevents from rotting 时迅速回溯句首捞出 dryness！'
          },
          {
            audio: 'Because volcanic minerals enriched the valley floor, ancient farmers harvested two wheat crops a year.',
            trapOrRule: '因果顺序翻转（录音先因后果，题干先果后因）',
            takeAway: '题干 "Double annual harvests were made possible by volcanic ________" → 先记前句主语 minerals，听到 two crops 瞬间锁定！'
          }
        ],
        microDrill: {
          q: '题干为 "The suspension bridge collapsed primarily because of sudden ________."（ONE WORD ONLY）。录音说："Heavy traffic was initially blamed, yet engineers later proved that fierce resonance tore the steel cables apart." 答案前置在哪个词？',
          options: ['A. traffic', 'B. resonance', 'C. cables'],
          answerIndex: 1,
          why: 'traffic 被 initially blamed 排除；后半句 tore the steel cables apart 同替 collapsed，答案前置在其主语位置：resonance（共振）！'
        }
      },
      {
        id: 'L6_c2',
        title: '简答题疑问词精准锁定（WH-Question Word Precision）',
        badge: 'Short-Answer 零失误',
        explanation: '简答题（Short-Answer Questions）比句填更自由，但也更容易答非所问！开听前必须把句首疑问词和核心名词画成铁锁：What + 名词（问具体事物/原因/材料）、Where（问具体地点，切忌多写多余介词超词数）、Who（问身份/群体而非人名，或明确人名）、How often / How long（问频率或时长）、Which part / Which group（问特定部位或特定人群）。',
        realExamples: [
          {
            audio: 'Q: Which part of the olive tree did Roman healers boil to treat fevers? Audio: "While olive oil soothed burns, doctors actually boiled the bitter leaves to reduce high fevers."',
            trapOrRule: 'Which part 锁定植物部位，排除副产品 oil',
            takeAway: '题干问 Which part of the tree，写 olive oil 必错，写 leaves（或 bitter leaves）才精准扣题！'
          },
          {
            audio: 'Q: What caused the expedition team to abandon the northern ridge? Audio: "Supplies held up well, though sudden whiteout fog forced the climbers to turn back."',
            trapOrRule: 'What caused 锁定直接致因名词短语',
            takeAway: '简洁回答 fog 或 whiteout fog，绝对不要写成完整句子 "Because of sudden fog" 导致超词 0 分！'
          }
        ],
        microDrill: {
          q: '简答题指令 NO MORE THAN TWO WORDS："Where were the earliest ceramic coins originally discovered?" 录音说："Although most museum displays suggest coastal ports, archaeologists first uncovered them inside dried riverbeds." 最稳妥的答案是？',
          options: [
            'A. inside dried riverbeds（3 词超限！）',
            'B. dried riverbeds（2 词精准答出 Where 地点名词）',
            'C. coastal ports（大众误解干扰项）'
          ],
          answerIndex: 1,
          why: 'Where 简答题通常不必抄写介词 inside/in；写 inside dried riverbeds 超出 2 词红线判 0 分，精简为 dried riverbeds 稳拿满分！'
        }
      },
      {
        id: 'L6_c3',
        title: '砍废词守字数法则（Trimming Modifiers for Word Limits）',
        badge: '救命减法公式',
        explanation: '句填与简答最常给 NO MORE THAN TWO WORDS（或 ONE WORD ONLY），但录音里的名词短语动辄 4–5 个词（如 "a remarkably thick layer of volcanic dust"）。保命减法按四级优先级砍词：① 先砍冠词 a/an/the 和题干已包含的介词；② 再砍程度副词（very / extremely / remarkably）；③ 再砍已被题干同替的形容词；④ 死保末尾核心名词（Head Noun）及其不可分割的限定定语！',
        realExamples: [
          {
            audio: 'Audio: "The birds rely on extremely faint magnetic fields to navigate at night." (NO MORE THAN TWO WORDS)',
            trapOrRule: '4 词短语 → 砍副词 extremely 与次要形容词 faint',
            takeAway: '保留不可分割的专业核心词组 magnetic fields（2 词），既表意完整又严守字数红线！'
          },
          {
            audio: 'Audio: "Workers coated the wooden hulls with a sticky mixture of pine resin." (ONE WORD ONLY) Prompt: "...coated hulls with pine ________."',
            trapOrRule: '题干已印 pine → 砍光前面所有废词只留中心词 resin',
            takeAway: '千万别写 sticky resin 或 pine resin（既超字数又重复 pine）！'
          }
        ],
        microDrill: {
          q: '指令 NO MORE THAN TWO WORDS。简答题问："What do deep-sea vents release that sustains tube worms?" 录音说："Superheated vents pour out toxic hydrogen sulphide rich in chemical energy." 最稳妥的 2 词答案是？',
          options: [
            'A. toxic hydrogen sulphide（3 词超限）',
            'B. hydrogen sulphide（2 词完整化学核心词）',
            'C. chemical energy（问的是释放的具体物质）'
          ],
          answerIndex: 1,
          why: '砍掉修饰形容词 toxic，保留核心化学物质名称 hydrogen sulphide，刚好 2 词且精准扣题！'
        }
      },
      {
        id: 'L6_c4',
        title: '动宾/介词学术同替矩阵（Academic Verb-Object Paraphrase Matrix）',
        badge: '8 分高阶定位',
        explanation: '句填题在 Part 4 之所以难，是因为空格前面整个「主语 + 动词 + 介词」往往被整体换壳：录音用口语化的动词短语（cut down on / wipe out / get rid of / rely heavily on / speed up），题干却换成正式学术动词或名词化结构（minimise / eradicate / eliminate / depend upon / accelerate）。大脑必须建好高频动宾同替映射，否则听完一整段都找不到空格在哪里！',
        realExamples: [
          {
            audio: 'Audio: "Adding crushed oyster shells helps neutralise excess acidity in farm ponds." → Prompt: "Crushed shells are added to reduce water ________."',
            trapOrRule: 'neutralise excess = reduce；farm ponds = water',
            takeAway: '动宾对位极清晰：neutralise [acidity] ↔ reduce [____]，瞬间锁定不可数名词 acidity！'
          },
          {
            audio: 'Audio: "Subsurface stone tunnels prevented precious meltwater from evaporating under the desert sun." → Prompt: "Underground channels minimised losses from ________."',
            trapOrRule: 'prevented from evaporating → minimised losses from evaporation（词性转换！）',
            takeAway: '注意！有时录音是动词 evaporating，题干介词 from 后需要名词 evaporation——但雅思绝大多数情况可直接填原文动名词 evaporating 或检查词性匹配！'
          }
        ],
        microDrill: {
          q: '句填题干："Tree roots play a vital role in preventing hillside ________ during monsoon storms." 录音说："Without deep tree roots binding the dirt, monsoon downpours quickly wash the slopes away—causing severe erosion." 应填（ONE WORD ONLY）？',
          options: ['A. downpours', 'B. erosion', 'C. roots'],
          answerIndex: 1,
          why: '题干 preventing hillside ____ 对应录音中失去树根后引发的 severe erosion（水土流失），填核心名词 erosion。'
        }
      },
      {
        id: 'L6_c5',
        title: '回读全句语法一致性安检（Post-Write Full-Sentence Grammar Audit）',
        badge: '最后 30 秒捡分王',
        explanation: '句子填空题必须满足「填入空格后，整句英语在语法上 100% 合法通顺」！每听完一节利用 30 秒检查时间，把你写的词带回原句默读一遍，专查 4 项硬伤：① 词性对不对（名词/形容词/动词原形/-ing）；② 冠词冲突没（空前已有 a/an，就别再写 a 或复数）；③ 主谓一致没（空后是 is/was 还是 are/were）；④ 介词重复没（空前已有 in/for/by，就绝不再抄一遍介词）！',
        realExamples: [
          {
            audio: 'Prompt: "The sensor measures shifts in underground ________." (Student wrote: "in pressure" → 重复 in!)',
            trapOrRule: '空前已有介词 in，误抄介词导致 "in underground in pressure"',
            takeAway: '把答案放回整句默读一眼就能揪出多余介词，立刻删掉 in 救回 1 分！'
          },
          {
            audio: 'Prompt: "Farmers spray neem extract to keep harmful ________ away from seedlings." (Student wrote: "insect" → 缺复数 -s!)',
            trapOrRule: '可数名词无冠词裸奔 → 语法强制补复数 insects',
            takeAway: 'harmful insect 既没有 a 也不是不可数名词，语法上绝对不成立，立刻改成 insects！'
          }
        ],
        microDrill: {
          q: '句填题干："Early astronomers relied on polished bronze ________ to observe solar eclipses safely." 某考生因吞音只写了 "mirror"，回读全句语法安检时应如何修改？',
          options: [
            'A. 保持 mirror 不变，因为只听见单数',
            'B. 改为 mirrors（空前无冠词 a，可数名词 mirror 不能裸奔，必须用复数）',
            'C. 改为 a mirror（擅自补冠词）'
          ],
          answerIndex: 1,
          why: '空前已有形容词 polished bronze 且无冠词，且若指令为 ONE WORD ONLY 更不能写 a mirror，按英语语法必须补齐复数 mirrors！'
        }
      }
    ],
    bandClinic: [
      {
        scenario: 'Part 4 极地海冰研究 · 答案前置 + 主被动彻底翻转',
        audioExcerpt: '"Dark soot particles carried north by industrial winds settle onto bright snowfields, drastically lowering their ability to reflect sunlight."',
        question: 'The reflectivity of Arctic snowfields is sharply reduced when ________ settles on the surface. (ONE WORD ONLY)',
        band55Mistake: '一直死等题干里的 "reflectivity" 和 "sharply reduced" 出现后再竖起耳朵抓答案，结果听到 lowering their ability to reflect sunlight 时，真正的主语 soot 早在 5 秒前句首念完了，大脑一片空白乱填了 sunlight！',
        band85Process: '开听前看到 when ________ settles on the surface，立刻预判空格是「落在雪地上的单数/不可数物质（注意动词三单 settles!）」；录音一开头听见 Dark soot particles ... settle onto bright snowfields 立刻把 soot 锁住，后面听见 lowering ability to reflect sunlight 顺手完成闭环核验！',
        keyDiff: '5.5 分等句尾定位词才开机，8.5 分用空格周围动词（settles on）提前锁定句首主语！'
      },
      {
        scenario: 'Part 3 简答题 · 抄写介词+修饰词导致超词数 0 分',
        audioExcerpt: '"Q: Where do juvenile salmon spend their first winter before migrating out to sea? (NO MORE THAN TWO WORDS) Audio: Rather than heading straight into open ocean currents, young salmon shelter beneath submerged tree roots inside calm river pools."',
        question: 'Where do juvenile salmon spend their first winter? (NO MORE THAN TWO WORDS)',
        band55Mistake: '把听到的地点照单全收写成了 "inside calm river pools"（4 个词）或 "beneath submerged tree roots"（4 个词），明明听懂了意思，却因超出 TWO WORDS 直接判 0 分。',
        band85Process: '审题重圈 TWO WORDS 与 Where；听完立刻执行「砍废词减法」：砍掉介词 inside/beneath 与形容词 calm/submerged，精炼写成 river pools（或 tree roots），仅 2 词且核心地点 100% 精准！',
        keyDiff: '简答题从来不考造完整句子，只考「在字数红线内交出最精准的核心名词短语」。'
      },
      {
        scenario: 'Part 4 古代水渠工程句填 · 词性与单复数回读未检',
        audioExcerpt: '"Because the tunnels ran deep underground, engineers had to dig vertical access shafts every fifty metres so workers could clear fallen gravel."',
        question: 'Vertical ________ were dug at regular intervals to allow workers to remove fallen debris. (ONE WORD ONLY)',
        band55Mistake: '听到 vertical access shafts 时，写成了 "access shafts"（超 ONE WORD ONLY），或者因为连读没听清末尾 /s/ 写成了单数 "shaft"，完全没看空后紧跟着复数动词 were！',
        band85Process: '开听前看到空前 Vertical 和空后复数动词 were，直接给空格打标签「复数名词 · 1词」；听到 vertical access shafts 立刻砍掉定语 access，保留核心复数名词 shafts，回读 "Vertical shafts were dug" 语法 100% 严丝合缝！',
        keyDiff: '空后的复数动词 were 是最可靠的语法安检仪，能在最后一秒把单数错误拉回满分。'
      }
    ],
    phoneticLab: [
      {
        feature: '科学复合词重音错位导致听不懂熟词（photosynthesis / archaeology / salinity）',
        accent: '英音 UK',
        written: 'salinity / permafrost / sediment / aqueduct',
        soundsLike: 'salinity 重音在第二音节 /səˈlɪn.ə.ti/（不像 salt）；aqueduct 读 /ˈæk.wɪ.dʌkt/（不像 aqua）',
        tip: 'Part 4 高频科技术语常因派生后缀（-ity / -ology / -ation）把重音后移，背学术词务必跟读重音位置，防止眼睛认识但耳朵变盲！'
      },
      {
        feature: '因果连接词高速弱读（"as a result of / due to / owing to / triggers"）',
        accent: '美音 US',
        written: 'As_a_result_of rapid thawing, trapped methane escapes.',
        soundsLike: 'As a result of 连读压缩成 "azz-a-rizult-uv"，极短一滑而过',
        tip: '句填题的因果关系常常就藏在一闪而过的 due to / owing to / stemming from / triggered by 里，听见这类信号立刻标记前后因果方向！'
      },
      {
        feature: '名词复数尾音 /ts/ /ks/ /ps/ 在高速语流中的清音吞并',
        accent: '通用连读',
        written: 'access shafts built / stone vaults collapsed / grain carts stopped',
        soundsLike: 'shafts built 里的 /fts/ 遇到 /b/ 几乎听不见 /s/，听起来极像 "shaf built"',
        tip: '绝对不要单靠耳朵判断 /ts/ /fts/ /ks/ 后面有没有复数 -s！只要题干空后是 were / are / have 或空前无冠词，无条件补齐复数！'
      }
    ],
    extraPracticeSets: [
      {
        setId: 'L6_B',
        setLabel: 'Set B · 进阶排雷',
        difficultyBadge: '进阶 7.0',
        title: 'Part 3 北极永冻土与反照率野外考察简报（英音学术讨论 · 句填+简答混合）',
        scenario: '场景：气候学导师与研究生核对北极永冻土考察报告的核心结论，包含 3 道句填与 2 道 WH 简答题，重点演练因果倒置、疑问词锁定与砍废词守字数。',
        accentLabel: '英音学术对话 · UK',
        instruction: 'Complete the sentences and answer the questions below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
        audioId: 'L6_pB',
        optionsBank: null,
        optionsBankTitle: '',
        lines: [
          {
            id: 'l6b_1',
            speaker: 'Tutor',
            voice: 'en-GB-SoniaNeural',
            text: 'Liam, let\'s tighten the key findings in your Arctic permafrost brief before tomorrow\'s seminar. First, explain clearly why shrinking sea ice speeds up polar warming.',
            zh: 'Liam，明天研讨会前我们把你那份北极永冻土简报的核心发现再收紧一下。首先，解释清楚为什么海冰缩小会加速极地升温。',
            tags: [
              { phrase: 'shrinking sea ice speeds up polar warming', type: 'anchor', note: '题 1 话题引入' }
            ]
          },
          {
            id: 'l6b_2',
            speaker: 'Liam',
            voice: 'en-GB-RyanNeural',
            text: 'Sure—fresh bright ice bounces most solar radiation back into space, whereas dark open ocean absorbs far more warmth. So when sea ice retreats, darker water traps extra heat, creating a self-reinforcing loop. Also, soot drifting north from wildfires coats remaining snow and lowers its reflectivity even further.',
            zh: '好的——洁白的新冰能把大部分太阳辐射反射回太空，而深色开阔海水会吸收多得多的热量。因此当海冰退缩，深色海水会锁住额外热量，形成自我强化的循环。此外，野火向北飘来的煤烟会覆盖残余积雪，进一步降低其反射率。',
            tags: [
              { phrase: 'darker water traps extra heat', type: 'anchor', note: '冰融化导致海水吸热机制' },
              { phrase: 'soot drifting north from wildfires coats remaining snow and lowers its reflectivity', type: 'answer', note: '答案前置：来自野火的煤烟（soot）降低积雪反射率' }
            ]
          },
          {
            id: 'l6b_3',
            speaker: 'Tutor',
            voice: 'en-GB-SoniaNeural',
            text: 'Very clear. Now turning to frozen ground—permafrost. Remind the audience what greenhouse gas worries scientists most as frozen peat thaws, and where your team placed the underground temperature sensors.',
            zh: '非常清晰。现在转到冻土——永冻土。提醒听众当冻结泥炭解冻时，科学家最担心哪种温室气体，以及你们团队把地下温度传感器埋在了哪里。',
            tags: [
              { phrase: 'what greenhouse gas worries scientists most', type: 'anchor', note: '题 2 锚点：最令人担忧的温室气体' },
              { phrase: 'where your team placed the underground temperature sensors', type: 'anchor', note: '题 3 锚点：传感器安放地点' }
            ]
          },
          {
            id: 'l6b_4',
            speaker: 'Liam',
            voice: 'en-GB-RyanNeural',
            text: 'Carbon dioxide gets the headlines, of course, yet thawed microbes in waterlogged soil release large pulses of methane, which traps far more heat per molecule in the short term. As for monitoring, instead of drilling beside highways where truck vibrations skew readings, we sank our sensor probes inside narrow wooden boreholes along dry river terraces.',
            zh: '二氧化碳当然最常上头条，不过浸水土壤里苏醒的微生物会释放大量甲烷，它在短期内单分子吸热能力强得多。至于监测点，我们没有在公路边钻孔——卡车震动会干扰读数——而是把传感器探头下放到了干旱河岸阶地上的狭窄钻孔里。',
            tags: [
              { phrase: 'Carbon dioxide gets the headlines', type: 'trap', note: '热门干扰气体（非短期最担忧气体）' },
              { phrase: 'release large pulses of methane', type: 'answer', note: '短期温室效应更强的核心气体：methane' },
              { phrase: 'beside highways', type: 'trap', note: '被避开的干扰地点' },
              { phrase: 'dry river terraces', type: 'answer', note: 'Where 精准地点（2词压缩：river terraces）' }
            ]
          },
          {
            id: 'l6b_5',
            speaker: 'Liam',
            voice: 'en-GB-RyanNeural',
            text: 'The biggest shock for local towns isn\'t rising sea levels—it\'s thawing ground sinking unevenly beneath buildings, buckling airport runways and splitting underground pipelines. To keep new clinics stable, engineers now elevate entire structures on deep steel stilts driven down to solid bedrock so indoor warmth never reaches the frozen earth.',
            zh: '对当地城镇最大的冲击不是海平面上升——而是解冻地面在建筑下方不均匀沉降，把机场跑道压弯、把地下管道拉裂。为了让新建诊所保持稳固，工程师现在把整栋建筑架高在打入坚硬基岩的深钢桩上，防止室内暖气传导到冻土层。',
            tags: [
              { phrase: 'rising sea levels', type: 'trap', note: '明确排除的干扰冲击' },
              { phrase: 'buckling airport runways and splitting underground pipelines', type: 'anchor', note: '定位基础设施破坏' },
              { phrase: 'deep steel stilts', type: 'answer', note: '建筑架高支撑结构（2词压缩：steel stilts）' },
              { phrase: 'indoor warmth never reaches the frozen earth', type: 'answer', note: '架高目的：阻止室内热量传导至冻土（indoor warmth / heat）' }
            ]
          }
        ],
        questions: [
          {
            id: 'L6_pB_1',
            num: 1,
            type: 'text',
            maxWords: 2,
            prompt: 'The ability of remaining snow to reflect sunlight drops further when it is covered by ________ from distant wildfires.',
            answer: 'soot',
            acceptedAnswers: ['soot'],
            evidenceLineId: 'l6b_2',
            paraphrasePair: ['soot drifting north from wildfires coats remaining snow and lowers its reflectivity', 'covered by ____ from distant wildfires'],
            trapType: '答案前置为主语（主动变被动）',
            hint: '录音先把覆盖雪地的物质放在句首作主语，随后才说 lowers its reflectivity！',
            explanation: 'soot coats remaining snow 被翻转成被动结构 covered by ____，精准填不可数名词 soot。'
          },
          {
            id: 'L6_pB_2',
            num: 2,
            type: 'text',
            maxWords: 2,
            prompt: 'Which greenhouse gas from thawing soil concerns climate scientists most in the short term?',
            answer: 'methane',
            acceptedAnswers: ['methane'],
            evidenceLineId: 'l6b_4',
            paraphrasePair: ['Carbon dioxide gets the headlines ... yet ... release large pulses of methane', 'Which greenhouse gas ... concerns scientists most'],
            trapType: '热门词干扰（Carbon dioxide 只是上头条，转折后才是答案）',
            hint: '跳过 Carbon dioxide，听 yet 之后短期吸热更强的气体名！',
            explanation: 'yet 后明确指出浸水土壤微生物释放的 methane 短期增温效应远强于二氧化碳，简答填 methane。'
          },
          {
            id: 'L6_pB_3',
            num: 3,
            type: 'text',
            maxWords: 2,
            prompt: 'Where did Liam\'s research team install their underground temperature probes?',
            answer: 'river terraces',
            acceptedAnswers: ['river terraces', 'wooden boreholes', 'boreholes'],
            evidenceLineId: 'l6b_4',
            paraphrasePair: ['sank our sensor probes inside narrow wooden boreholes along dry river terraces', 'Where ... install their underground temperature probes'],
            trapType: '否定排除公路旁 + 砍废词守 2 词红线',
            hint: '公路旁因卡车震动被排除；别写介词 along/inside 和形容词 dry/narrow，压缩到 2 个词！',
            explanation: '排除 beside highways，地点名词短语压缩为 2 词 river terraces（或 wooden boreholes / boreholes 亦接受）。'
          },
          {
            id: 'L6_pB_4',
            num: 4,
            type: 'text',
            maxWords: 2,
            prompt: 'Engineers now support new Arctic clinics above the ground using deep ________ anchored into bedrock.',
            answer: 'steel stilts',
            acceptedAnswers: ['steel stilts', 'stilts'],
            evidenceLineId: 'l6b_5',
            paraphrasePair: ['elevate entire structures on deep steel stilts driven down to solid bedrock', 'support new Arctic clinics ... using deep ____'],
            trapType: '空前已印 deep → 勿重复抄写，且注意复数 -s',
            hint: '题干空格前已有 deep，填后面哪两个词表示钢制高跷桩？',
            explanation: 'elevate on deep steel stilts = support using deep ____；deep 已印在空格外，填 steel stilts（或单核心词 stilts）。'
          },
          {
            id: 'L6_pB_5',
            num: 5,
            type: 'text',
            maxWords: 2,
            prompt: 'Why are buildings raised off the permafrost layer? (To stop ________ from warming the frozen ground.)',
            answer: 'indoor warmth',
            acceptedAnswers: ['indoor warmth', 'indoor heat', 'warmth'],
            evidenceLineId: 'l6b_5',
            paraphrasePair: ['so indoor warmth never reaches the frozen earth', 'To stop ____ from warming the frozen ground'],
            trapType: '目的从句（so... never reaches）同替为 stop ____ from',
            hint: '架高建筑是为了隔绝哪一种热量传进地下冻土？',
            explanation: 'so indoor warmth never reaches the frozen earth 精准对应 To stop indoor warmth from warming the frozen ground，刚好 2 词。'
          }
        ]
      },
      {
        setId: 'L6_C',
        setLabel: 'Set C · 高难冲刺',
        difficultyBadge: '冲刺 8.0+',
        title: 'Part 4 古代波斯坎儿井地下灌溉工程（美音学术独白 · 高难句填）',
        scenario: '场景：工程史教授讲授伊朗高原延续三千年的「坎儿井（Qanat）」无动力地下引水系统，密集考察因果倒置、答案前置、动宾学术同替与回读语法安检。',
        accentLabel: '美音学术讲座 · US',
        instruction: 'Complete the sentences below. Write ONE WORD ONLY for each answer.',
        audioId: 'L6_pC',
        optionsBank: null,
        optionsBankTitle: '',
        lines: [
          {
            id: 'l6c_1',
            speaker: 'Lecturer',
            voice: 'en-US-GuyNeural',
            text: 'Long before mechanical pumps existed, ancient engineers across the Iranian plateau invented qanats—gently sloping underground tunnels that delivered mountain groundwater dozens of kilometres across scorching plains using nothing but gravity.',
            zh: '早在机械水泵问世之前，伊朗高原的古代工程师就发明了坎儿井——微微倾斜的地下暗渠，仅仅依靠重力就把高山地下水输送到几十公里外炙热的平原。',
            tags: [
              { phrase: 'using nothing but gravity', type: 'answer', note: '无泵输送的唯一动力来源：gravity' },
              { phrase: 'delivered mountain groundwater', type: 'anchor', note: '定位运水功能' }
            ]
          },
          {
            id: 'l6c_2',
            speaker: 'Lecturer',
            voice: 'en-US-GuyNeural',
            text: 'Unlike open surface canals, where desert heat swiftly steals up to half the flow, routing water metres beneath the soil virtually eliminated losses through evaporation and also shielded drinking supplies from wind-blown sand.',
            zh: '不像地表明渠那样沙漠酷热会迅速夺走多达一半的水量，将水引到地下数米深处几乎消除了蒸发造成的水量损失，同时也保护了饮用水免受风沙污染。',
            tags: [
              { phrase: 'open surface canals', type: 'trap', note: '对比用的明渠干扰' },
              { phrase: 'virtually eliminated losses through evaporation', type: 'answer', note: '动宾同替 minimised water loss from → evaporation' }
            ]
          },
          {
            id: 'l6c_3',
            speaker: 'Lecturer',
            voice: 'en-US-GuyNeural',
            text: 'Digging a twenty-kilometre tunnel purely by hand posed deadly risks from collapsing soil and stagnant air. Consequently, builders sank a straight line of vertical shafts every thirty to fifty metres—both to supply fresh oxygen underground and to haul buckets of excavated rubble up to the surface.',
            zh: '纯手工开挖二十公里长的隧道面临塌方和空气窒息的致命风险。因此，建造者每隔三五十米就挖一条直线的竖井——既为地下提供新鲜氧气，又用来把一桶桶挖出的碎石拉上地面。',
            tags: [
              { phrase: 'vertical shafts', type: 'answer', note: '答案前置+复数语法锁：shafts' },
              { phrase: 'haul buckets of excavated rubble up to the surface', type: 'anchor', note: '同替 lift debris / soil out' }
            ]
          },
          {
            id: 'l6c_4',
            speaker: 'Lecturer',
            voice: 'en-US-GuyNeural',
            text: 'What surprises modern hydrologists most is the system\'s built-in ecological safeguard. Because a qanat can never draw water faster than rainfall and snowmelt replenish the mountain aquifer, it naturally prevents excessive depletion—a sharp contrast with modern electric wells that run dry within decades.',
            zh: '最令现代水文学家惊叹的是该系统自带的生态保护机制。因为坎儿井的取水速度永远不可能快过降雨和融雪对高山含水层的补给速度，它天然防止了过度枯竭——这与几十年内就会干涸的现代电动抽水井形成鲜明对比。',
            tags: [
              { phrase: 'never draw water faster than rainfall and snowmelt replenish', type: 'anchor', note: '生态可持续原理解释' },
              { phrase: 'naturally prevents excessive depletion', type: 'answer', note: '核心防止对象：depletion（过度枯竭）' },
              { phrase: 'modern electric wells', type: 'trap', note: '反面对比项，非坎儿井特征' }
            ]
          },
          {
            id: 'l6c_5',
            speaker: 'Lecturer',
            voice: 'en-US-GuyNeural',
            text: 'Yet maintaining these ancient arteries requires skilled specialists called muqannis, who crawl through cramped tunnels clearing mineral scale and reinforcing clay rings. Today, rural migration has left fewer young apprentices willing to learn this hazardous trade, threatening centuries-old oasis communities with abandonment.',
            zh: '然而维护这些古老水脉需要被称为 muqannis 的熟练工匠，他们匍匐穿过狭窄暗渠清除水垢并加固陶土护圈。如今，乡村人口外流导致愿意学习这门危险手艺的年轻学徒越来越少，使拥有数百年历史的绿洲社区面临被遗弃的危机。',
            tags: [
              { phrase: 'rural migration has left fewer young apprentices', type: 'answer', note: '答案前置为主语（rural migration → migration）或缺少学徒（apprentices）' },
              { phrase: 'willing to learn this hazardous trade', type: 'anchor', note: '定位技艺失传危机' }
            ]
          }
        ],
        questions: [
          {
            id: 'L6_pC_1',
            num: 1,
            type: 'text',
            maxWords: 1,
            prompt: 'Qanats transported mountain groundwater across dry plains relying solely on ________ rather than pumps.',
            answer: 'gravity',
            acceptedAnswers: ['gravity'],
            evidenceLineId: 'l6c_1',
            paraphrasePair: ['using nothing but gravity', 'relying solely on ____'],
            trapType: '同义替换定位（using nothing but = relying solely on）',
            hint: '在没有机械水泵的情况下，靠哪种自然力让斜坡暗渠里的水流动？',
            explanation: 'delivered = transported，using nothing but = relying solely on，核心名词为 gravity。'
          },
          {
            id: 'L6_pC_2',
            num: 2,
            type: 'text',
            maxWords: 1,
            prompt: 'Keeping channels below ground almost completely prevented water loss caused by ________.',
            answer: 'evaporation',
            acceptedAnswers: ['evaporation'],
            evidenceLineId: 'l6c_2',
            paraphrasePair: ['virtually eliminated losses through evaporation', 'almost completely prevented water loss caused by ____'],
            trapType: '动宾学术同替（virtually eliminated = almost completely prevented）',
            hint: '地表明渠在沙漠高温下损失一半水量，地下暗渠消除了什么物理过程？',
            explanation: 'virtually eliminated = almost completely prevented，losses through = water loss caused by，填不可数名词 evaporation。'
          },
          {
            id: 'L6_pC_3',
            num: 3,
            type: 'text',
            maxWords: 1,
            prompt: 'Regularly spaced vertical ________ were excavated to bring fresh air underground and lift out debris.',
            answer: 'shafts',
            acceptedAnswers: ['shafts'],
            evidenceLineId: 'l6c_3',
            paraphrasePair: ['sank a straight line of vertical shafts ... supply fresh oxygen ... haul excavated rubble', 'vertical ____ were excavated to bring fresh air ... lift out debris'],
            trapType: '被动翻转 + 空后复数动词 were 强制锁复数',
            hint: '空前有 vertical，空后是复数动词 were，千万别漏词尾 -s！',
            explanation: 'sank = excavated，rubble = debris，空后复数动词 were 与空前无冠词双重锁定复数名词 shafts。'
          },
          {
            id: 'L6_pC_4',
            num: 4,
            type: 'text',
            maxWords: 1,
            prompt: 'Because its flow never exceeds natural recharge rates, a qanat avoids severe groundwater ________.',
            answer: 'depletion',
            acceptedAnswers: ['depletion'],
            evidenceLineId: 'l6c_4',
            paraphrasePair: ['naturally prevents excessive depletion', 'avoids severe groundwater ____'],
            trapType: '高频学术抽象名词（excessive = severe，prevents = avoids）',
            hint: '对比会干涸的现代水井，坎儿井天然避免了地下水的严重什么（枯竭）？',
            explanation: 'never draw faster than replenish = never exceeds natural recharge rates，excessive = severe，核心学术名词为 depletion。'
          },
          {
            id: 'L6_pC_5',
            num: 5,
            type: 'text',
            maxWords: 1,
            prompt: 'The long-term survival of qanats is now endangered because there are fewer young ________ entering this dangerous craft.',
            answer: 'apprentices',
            acceptedAnswers: ['apprentices'],
            evidenceLineId: 'l6c_5',
            paraphrasePair: ['left fewer young apprentices willing to learn this hazardous trade', 'fewer young ____ entering this dangerous craft'],
            trapType: 'fewer 语法强锁复数 + 同替（hazardous trade = dangerous craft）',
            hint: '空前是 fewer young，必填表示「学徒」的复数名词！',
            explanation: 'hazardous trade 同替为 dangerous craft，fewer 后必填复数可数名词 apprentices（注意双 p 拼写）。'
          }
        ]
      }
    ],
    extraVariants: [
      {
        id: 'L6_t3',
        badge: '变式实战 3 · 简答题疑问词精准锁定（Part 4 仿生材料）',
        title: '壁虎脚掌超强吸附力的物理机制',
        scenario: '生物学讲师澄清壁虎爬墙不是靠黏液或吸盘，而是靠微观刚毛分子力',
        accentLabel: '美音 · US',
        audioId: 'L6_t3',
        instruction: 'Answer the question below. Write NO MORE THAN TWO WORDS.',
        lines: [
          {
            id: 'l6t3_1',
            speaker: 'Lecturer',
            voice: 'en-US-JennyNeural',
            text: 'For centuries people assumed geckos climbed smooth glass using sticky glue or tiny suction cups. Electron microscopes revealed neither exists—instead, millions of microscopic hairs on each toe generate weak molecular attraction strong enough to hold the lizard\'s entire body.',
            zh: '几个世纪以来人们以为壁虎靠黏性胶水或微小吸盘爬上光滑玻璃。电子显微镜揭示两者都不存在——相反，每根脚趾上数以百万计的微观绒毛会产生微弱的分子引力，足以撑起整只壁虎的体重。',
            tags: [
              { phrase: 'sticky glue or tiny suction cups', type: 'trap', note: '被 neither exists 彻底证伪的误解' },
              { phrase: 'millions of microscopic hairs on each toe', type: 'answer', note: '脚趾表面真实结构：microscopic hairs / hairs' }
            ]
          }
        ],
        type: 'text',
        maxWords: 2,
        prompt: 'What physical structures on a gecko\'s toes actually enable it to cling to glass?',
        answer: 'microscopic hairs',
        acceptedAnswers: ['microscopic hairs', 'hairs', 'tiny hairs'],
        evidenceLineId: 'l6t3_1',
        paraphrasePair: ['millions of microscopic hairs on each toe', 'physical structures on a gecko\'s toes'],
        trapType: '大众误解排雷（neither exists）+ 砍废词（millions of）',
        hint: '胶水和吸盘都被 neither exists 否决了，保留核心 2 词复数结构名！',
        explanation: 'glue 和 suction cups 被 neither exists 排除；砍掉数量词 millions of，保留 2 词 microscopic hairs（或单核心词 hairs）。'
      },
      {
        id: 'L6_t4',
        badge: '变式实战 4 · 答案前置主被动翻转（Part 4 古罗马混凝土）',
        title: '古罗马海港混凝土遇海水越久越坚固之谜',
        scenario: '材料学讲师解释罗马海工混凝土之所以越泡越硬的关键化学成分',
        accentLabel: '英音 · UK',
        audioId: 'L6_t4',
        instruction: 'Complete the sentence below. Write ONE WORD ONLY.',
        lines: [
          {
            id: 'l6t4_1',
            speaker: 'Lecturer',
            voice: 'en-GB-SoniaNeural',
            text: 'Whereas modern steel-reinforced piers crumble in saltwater within fifty years, Roman harbour walls have survived two millennia. Seawater seeping into tiny cracks reacts with quicklime fragments inside the mortar, triggering new mineral crystals that automatically heal fractures.',
            zh: '现代钢筋码头在海水中五十年内就会剥落崩解，而罗马海港堤墙却屹立了两千年。渗入细微裂缝的海水会与灰浆中的生石灰颗粒发生反应，催生出新的矿物晶体从而自动愈合裂缝。',
            tags: [
              { phrase: 'modern steel-reinforced piers', type: 'trap', note: '反面对比项' },
              { phrase: 'Seawater seeping into tiny cracks reacts with quicklime fragments', type: 'answer', note: '答案前置：quicklime 与渗入裂缝的海水反应' },
              { phrase: 'automatically heal fractures', type: 'anchor', note: '同替 self-repair / seal cracks' }
            ]
          }
        ],
        type: 'text',
        maxWords: 1,
        prompt: 'Roman marine concrete repairs its own cracks when invading seawater reacts with embedded ________.',
        answer: 'quicklime',
        acceptedAnswers: ['quicklime'],
        evidenceLineId: 'l6t4_1',
        paraphrasePair: ['Seawater seeping into tiny cracks reacts with quicklime fragments', 'invading seawater reacts with embedded ____'],
        trapType: 'ONE WORD ONLY 砍尾词 fragments + 句序倒置',
        hint: '题干把 heal fractures 提到了句首，找与海水反应的生石灰 1 词核心名！',
        explanation: 'automatically heal fractures 同替 repairs its own cracks；在 ONE WORD ONLY 限制下，砍掉 fragments 保留核心物质词 quicklime。'
      },
      {
        id: 'L6_t5',
        badge: '变式实战 5 · 回读语法一致性安检（Part 4 城市树冠降温）',
        title: '街道行道树对沥青路面的双重保护',
        scenario: '市政工程讲座说明树冠遮阴如何延长道路寿命、减少养护预算',
        accentLabel: '澳音 · AU',
        audioId: 'L6_t5',
        instruction: 'Complete the sentence below. Write ONE WORD ONLY.',
        lines: [
          {
            id: 'l6t5_1',
            speaker: 'Lecturer',
            voice: 'en-AU-NatashaNeural',
            text: 'Planting broad-canopy shade trees along suburban streets does far more than cool pedestrians down. By blocking fierce summer ultraviolet light, dense foliage slows the chemical breakdown of asphalt, nearly doubling the lifespan of road surfaces before councils need to repave them.',
            zh: '在郊区街道旁种植宽冠遮阴树，作用远不止为行人降温。通过阻挡强烈的夏季紫外线，浓密树叶减缓了沥青的化学分解，使市政在需要重新铺路之前将路面寿命延长了近一倍。',
            tags: [
              { phrase: 'cool pedestrians down', type: 'trap', note: '大众已知好处，非核心工程发现' },
              { phrase: 'dense foliage slows the chemical breakdown of asphalt', type: 'anchor', note: '定位保护沥青机制' },
              { phrase: 'nearly doubling the lifespan of road surfaces', type: 'answer', note: '核心单数名词 lifespan（延长道路寿命）' }
            ]
          }
        ],
        type: 'text',
        maxWords: 1,
        prompt: 'Shielding asphalt from intense sunlight can almost double the ________ of suburban roads.',
        answer: 'lifespan',
        acceptedAnswers: ['lifespan'],
        evidenceLineId: 'l6t5_1',
        paraphrasePair: ['nearly doubling the lifespan of road surfaces', 'almost double the ____ of suburban roads'],
        trapType: '空前定冠词 the + 介词 of 锁单数抽象名词',
        hint: 'almost double 对应 nearly doubling，紧跟 the 后面表示「使用寿命」的合成词是？',
        explanation: 'blocking fierce summer ultraviolet light = Shielding from intense sunlight，nearly doubling = almost double，空前 the 锁定单数合成名词 lifespan。'
      }
    ],
    extraExaminerChallenge: {
      prompt: '【考官思维反推】句子填空题写着："Early European mapmakers relied on travellers\' ________ to sketch unknown coastlines."（ONE WORD ONLY），录音原话是："Without aerial surveys, Renaissance cartographers had to piece coastlines together from handwritten diaries brought back by returning sailors." 哪一个答案会被判 0 分？',
      options: [
        'diaries（严守 ONE WORD ONLY，且 travellers\' 后接复数名词 diaries 语法完全通顺）',
        'handwritten diaries（原封不动照抄了两个词，违反 ONE WORD ONLY 绝对红线）',
        '用 returning sailors 同替 travellers、piece together 同替 sketch 来定位答案'
      ],
      correctIndex: 1,
      explanation: 'ONE WORD ONLY 在雅思阅卷中是机器级零容忍红线！无论修饰词 handwritten 听起来多重要，只要多写一个词就是 0 分。牢记「砍废词守字数法则」：保住中心复数名词 diaries 稳拿满分！'
    }
  }
};
