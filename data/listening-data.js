/* IELTS Decode · 雅思听力 6 大题型完整题库（要领 · 精讲 · 实战 · 举一反三） */
window.IELTS_LISTENING_TYPES = [
  /* ==================== L1: 填空题 ==================== */
  {
    id: 'L1',
    code: 'L1',
    name: '填空题',
    enName: 'Form / Note / Table / Summary Completion',
    parts: 'Part 1（生活表格）& Part 4（学术笔记）',
    difficulty: '拿分基石 · 必须冲高正确率',
    weight: '占比约 45%–55%',
    tagline: '字数红线 + 词性单复数预判 + 自我修正排雷',
    accent: '英音 UK / 澳音 AU',
    eli5: {
      title: '就像帮朋友记外卖地址——他嘴瓢改了门牌号，千万别把划掉的旧地址写给骑手！',
      analogy: '雅思听力填空就像一边接电话一边填登记表：考官最爱先报一个旧时间/旧价格，再用 "actually / oh sorry" 瞬间推翻。开听前先看空格限几个词、猜猜要填数字还是复数名词，听到反转词立刻把前面的划掉换后面！',
      miniRule: '一句话口诀：先圈字数猜词性，听到“哦抱歉”立刻换答案，写完查复数！'
    },
    playbook: {
      coreLogic: '填空题考的不是听懂整段对话，而是「精准预判空缺属性 + 过滤先说后改的干扰信息 + 无误拼写」。Part 1 侧重日期、价格、地址、人名拼写与信息更正；Part 4 侧重跟着学术路标词定位单复数名词与动词短语的同义替换。',
      steps: [
        {
          num: 1,
          title: '先圈字数上限（生死红线）',
          action: '开听前 3 秒圈出 ONE WORD ONLY 或 NO MORE THAN TWO WORDS AND/OR A NUMBER，超 1 个词直接 0 分。',
          tip: '连字符合成词（如 part-time, check-in）算 1 个词；数字如 250 或 14th 算 1 个数字。'
        },
        {
          num: 2,
          title: '空前空后预判词性与格式',
          action: '扫读空格前后介词/冠词：a/an 后填可数单数；many/various 后必填复数；on + 日期/星期；in + 月份/地点。',
          tip: '提前在心里把空格标成 [人名拼写] [价格£] [复数名词] [形容词]，听音时大脑会自动过滤无关词！'
        },
        {
          num: 3,
          title: '抓“定位锚点”+ 等完转折再落笔',
          action: '听到题干锚点词（或它的同义替换）时先记候选答案，但务必多听 3 秒看说话人是否用 actually / sorry / used to 推翻。',
          tip: 'Part 4 几乎每空前都有明显换气或小标题路标词（Turning to..., Another major factor is...）。'
        },
        {
          num: 4,
          title: '听完必查三件套：拼写、单复数、多余词',
          action: '检查是否把空格外已印好的单位/冠词重复抄进去了（例如题干已有 £ ____，只填数字不重复写 pounds）。',
          tip: '如果听到尾音 /s/ 或 /z/ 被吞音，立刻根据题干动词（are / were / have）反推必须加 -s！'
        }
      ],
      traps: [
        {
          name: '自我修正陷阱（Self-Correction）',
          signal: 'actually / oh sorry / wait / hang on',
          example: '"Shall we book Tuesday the 12th? Oh wait, I have a dentist appointment—let\'s make it Thursday the 14th."',
          counter: '第一耳朵听到的数字/日期先轻写，听到反转词立刻划掉换后者！'
        },
        {
          name: '双数混淆与吞音陷阱',
          signal: '15 vs 50 / double / triple / oh',
          example: 'fifteen（重音在 -teen，长元音）vs fifty（重音在 fif-）；邮编里字母 O 常读作数字 zero 或 oh。',
          counter: '听清重音位置，遇到人名/地名拼写务必逐字母跟写，不要凭印象瞎猜！'
        },
        {
          name: '时间线偷换陷阱（Past vs Now）',
          signal: 'used to / originally / previously / now',
          example: '"The membership fee used to be £35, though from this month it\'s gone up to £42."',
          counter: '审题看清问的是“现在”还是“过去”，旧价格/旧地址一律是炮灰干扰。'
        }
      ],
      signals: [
        { group: '信息修正信号', phrases: ['actually', 'sorry, I meant', 'hang on', 'on second thought'], meaning: '前面刚说的信息作废，答案紧跟其后！' },
        { group: 'Part 4 段落切换', phrases: ['turning now to', 'another key factor', 'in contrast', 'equally important'], meaning: '帮你重新对齐题号，防止漏听后迷路。' },
        { group: '拼写与精确信息', phrases: ['let me spell that', 'that\'s with a double', 'not with a C'], meaning: '高能预警：专有名词逐字拼写即将开始。' }
      ],
      quickFormula: '先圈字数判词性 → 锚点落位防反悔 → 吞音靠语法救复数 → 绝不重复抄题干！'
    },
    lesson: {
      title: 'Part 1 社区水上运动中心报名登记',
      scenario: '场景：新学员致电水上运动中心前台办理季卡与周六课程预约（含日期修正、姓名拼写、价格变化与携带物品）。',
      accentLabel: '英音双人对话 · UK',
      audioId: 'L1_lesson',
      lines: [
        {
          id: 'l1_1',
          speaker: 'Receptionist',
          voice: 'en-GB-SoniaNeural',
          text: 'Good morning, Harbour Watersports Centre. How can I help you today?',
          zh: '早上好，海港水上运动中心，请问有什么可以帮您？',
          tags: []
        },
        {
          id: 'l1_2',
          speaker: 'Liam',
          voice: 'en-GB-RyanNeural',
          text: 'Hi, I\'d like to sign up for the beginner kayaking course. My name is Liam Hardwick—that\'s H-A-R-D-W-I-C-K.',
          zh: '你好，我想报名初级皮划艇课程。我叫 Liam Hardwick，拼作 H-A-R-D-W-I-C-K。',
          tags: [
            { phrase: 'H-A-R-D-W-I-C-K', type: 'answer', note: '专有名词直接拼读，逐字母跟写' }
          ]
        },
        {
          id: 'l1_3',
          speaker: 'Receptionist',
          voice: 'en-GB-SoniaNeural',
          text: 'Lovely. Our next intake starts on 12th April... oh sorry, that group filled up yesterday, so we\'ve opened an extra session on 19th April instead.',
          zh: '好的。我们下一期原本 4 月 12 日开班……哦抱歉，那个班昨天报满了，所以我们改在 4 月 19 日加开了一期。',
          tags: [
            { phrase: '12th April', type: 'trap', note: '先抛出的旧日期，已被报满作废' },
            { phrase: 'oh sorry', type: 'anchor', note: '经典自我修正转折信号' },
            { phrase: '19th April', type: 'answer', note: '最终确认开课日期' }
          ]
        },
        {
          id: 'l1_4',
          speaker: 'Liam',
          voice: 'en-GB-RyanNeural',
          text: 'The nineteenth works for me. And how much is the full course? I saw £65 on an old leaflet.',
          zh: '19 号我可以。全程费用是多少？我在旧传单上看到是 65 英镑。',
          tags: [
            { phrase: '£65 on an old leaflet', type: 'trap', note: '旧传单过期价格干扰' }
          ]
        },
        {
          id: 'l1_5',
          speaker: 'Receptionist',
          voice: 'en-GB-SoniaNeural',
          text: 'That was last summer\'s rate. Because we upgraded all our equipment, the current fee is £78, which includes a wetsuit and life jacket, though you must bring your own towel.',
          zh: '那是去年夏天的价格。因为我们升级了全部装备，目前费用是 78 英镑，包含潜水服和救生衣，但你必须自带毛巾。',
          tags: [
            { phrase: 'current fee', type: 'anchor', note: '锁定“当前价格”' },
            { phrase: '£78', type: 'answer', note: '真实费用（注意题干若已有£只填78）' },
            { phrase: 'wetsuit and life jacket', type: 'trap', note: '中心已提供，不是自带物品' },
            { phrase: 'towel', type: 'answer', note: '同替 required to bring = must bring' }
          ]
        }
      ],
      walkthrough: [
        {
          step: '考点 1 · 拼写核对',
          focusLineId: 'l1_2',
          questionSnippet: 'Applicant Surname: ____________',
          paraphrase: ['My name is Liam Hardwick', 'Applicant Surname'],
          answer: 'Hardwick',
          analysis: 'Surname 指姓氏，不要把名 Liam 写进去。听到拼读信号词 that\'s 时立刻提笔跟写每个字母。'
        },
        {
          step: '考点 2 · 自我修正排雷',
          focusLineId: 'l1_3',
          questionSnippet: 'Course Start Date: ____________',
          paraphrase: ['opened an extra session on 19th April', 'Course Start Date'],
          answer: '19th April',
          analysis: '前台先抛出 12th April，立刻用 oh sorry + filled up 否决，再给出 19th April。千万别听到第一个日期就停止注意力！'
        },
        {
          step: '考点 3 · 过期信息排除',
          focusLineId: 'l1_5',
          questionSnippet: 'Current Course Fee: £ ________',
          paraphrase: ['old leaflet (£65) → current fee (£78)', 'Current Course Fee'],
          answer: '78',
          analysis: '题干已印好货币符号 £，答案只写 78 即可。65 是去年旧价，被 last summer\'s rate 明确排除。'
        },
        {
          step: '考点 4 · 否定与限定词',
          focusLineId: 'l1_5',
          questionSnippet: 'Item participants must supply themselves: a ________',
          paraphrase: ['bring your own towel', 'must supply themselves'],
          answer: 'towel',
          analysis: '空格前有冠词 a，预判填可数单数名词。wetsuit 和 life jacket 紧跟在 includes 后，是中心提供的干扰项；though 后的 towel 才是自带物品！'
        }
      ]
    },
    practice: {
      title: 'Part 4 学术讲座笔记：城市屋顶蜜蜂养殖计划',
      scenario: '场景：澳音生态学讲师介绍城市高楼屋顶养蜂的优势、挑战与最新科研数据。',
      accentLabel: '澳音学术独白 · AU',
      instruction: 'Write ONE WORD AND/OR A NUMBER for each answer.',
      audioId: 'L1_practice',
      lines: [
        {
          id: 'l1_p1',
          speaker: 'Lecturer',
          voice: 'en-AU-WilliamNeural',
          text: 'Today we\'re examining urban beekeeping, specifically why major cities from Melbourne to London are installing beehives on commercial rooftops.',
          zh: '今天我们探讨城市养蜂，尤其是为什么从墨尔本到伦敦的大城市都在商业楼顶安装蜂箱。',
          tags: [{ phrase: 'urban beekeeping', type: 'anchor', note: '讲座开篇定位主题' }]
        },
        {
          id: 'l1_p2',
          speaker: 'Lecturer',
          voice: 'en-AU-WilliamNeural',
          text: 'Surprisingly, studies show that city bees often survive winter better than rural colonies. One major reason is the wide variety of flowers grown in parks and balconies, whereas farmland often relies on a single crop.',
          zh: '令人惊讶的是，研究表明城市蜜蜂往往比农村蜂群更容易过冬。一个主要原因是公园和阳台上种植了种类繁多的花卉，而农田往往只依赖单一作物。',
          tags: [
            { phrase: 'wide variety of', type: 'anchor', note: '对应题干 diverse range of' },
            { phrase: 'flowers', type: 'answer', note: '必须用复数 flowers！' }
          ]
        },
        {
          id: 'l1_p3',
          speaker: 'Lecturer',
          voice: 'en-AU-WilliamNeural',
          text: 'Another advantage involves temperature. Because concrete buildings absorb heat during the day, rooftops stay around 3 degrees warmer than open countryside—though earlier surveys wrongly estimated it at 5 degrees.',
          zh: '另一个优势与温度有关。由于混凝土建筑白天吸热，屋顶比开阔乡村大约暖和 3 度——尽管早期调查曾错误估计为 5 度。',
          tags: [
            { phrase: '3', type: 'answer', note: '当前准确温差为 3 度' },
            { phrase: 'wrongly estimated it at 5 degrees', type: 'trap', note: '早期错误数据 5 是典型干扰项' }
          ]
        },
        {
          id: 'l1_p4',
          speaker: 'Lecturer',
          voice: 'en-AU-WilliamNeural',
          text: 'However, rooftop hives also face practical challenges. Strong wind is the biggest hazard, so beekeepers position boxes behind low walls to provide adequate shelter.',
          zh: '然而，屋顶蜂箱也面临实际挑战。强风是最大的威胁，因此养蜂人会把箱子放在矮墙后面，以提供充足的遮蔽。',
          tags: [
            { phrase: 'biggest hazard', type: 'anchor', note: '同替 main threat' },
            { phrase: 'wind', type: 'answer', note: '空格前有 Strong，只填 wind 不超字数！' },
            { phrase: 'shelter', type: 'answer', note: '同替 protection' }
          ]
        },
        {
          id: 'l1_p5',
          speaker: 'Lecturer',
          voice: 'en-AU-WilliamNeural',
          text: 'Finally, in terms of regulation, keepers must inspect each hive weekly to prevent disease, and register their location with the local council before harvesting any honey.',
          zh: '最后，在监管方面，养蜂人必须每周检查一次蜂箱以防疾病，并在采蜜前向当地市政委员会登记位置。',
          tags: [
            { phrase: 'register their location', type: 'anchor', note: '对应题干 official registration' },
            { phrase: 'council', type: 'answer', note: '空前已有 local，只需填 council' }
          ]
        }
      ],
      questions: [
        {
          id: 'L1_p1',
          num: 1,
          type: 'text',
          maxWords: 1,
          prompt: 'Urban bees benefit from a diverse range of __________ in parks and on balconies.',
          answer: 'flowers',
          acceptedAnswers: ['flowers'],
          evidenceLineId: 'l1_p2',
          paraphrasePair: ['wide variety of', 'diverse range of'],
          trapType: '单复数与同替定位',
          explanation: '音频说 wide variety of flowers，题干同义替换为 diverse range of ____。范围大必然接复数名词 flowers，漏写 -s 会扣分。'
        },
        {
          id: 'L1_p2',
          num: 2,
          type: 'text',
          maxWords: 1,
          prompt: 'City rooftops remain roughly __________ degrees warmer than rural areas.',
          answer: '3',
          acceptedAnswers: ['3', 'three'],
          evidenceLineId: 'l1_p3',
          paraphrasePair: ['around 3 degrees warmer', 'roughly ___ degrees warmer'],
          trapType: '数据反转陷阱',
          explanation: '紧随其后的 5 degrees 被 wrongly estimated（错误估计）直接否定，正确数字是 3（空后已印有 degrees，勿重复填写）。'
        },
        {
          id: 'L1_p3',
          num: 3,
          type: 'text',
          maxWords: 1,
          prompt: 'The main physical threat to rooftop hives is strong __________.',
          answer: 'wind',
          acceptedAnswers: ['wind'],
          evidenceLineId: 'l1_p4',
          paraphrasePair: ['biggest hazard', 'main physical threat'],
          trapType: '字数限制与重复抄词陷阱',
          explanation: '题干空格前已经写好了 strong，如果把 strong wind 都写进去就会超字数且语义重复，只填 wind。'
        },
        {
          id: 'L1_p4',
          num: 4,
          type: 'text',
          maxWords: 1,
          prompt: 'Before collecting honey, keepers must register hive locations with the local __________.',
          answer: 'council',
          acceptedAnswers: ['council'],
          evidenceLineId: 'l1_p5',
          paraphrasePair: ['harvesting any honey', 'collecting honey'],
          trapType: '学术动宾同义替换',
          explanation: 'harvesting honey 同义替换为 collecting honey；题干已有 local，因此填入单数名词 council。'
        }
      ]
    },
    transfer: {
      intro: '做对上面 4 道题不算真会——下面看考官如何把「自我修正」和「单复数/字数限制」套进完全不同的生活与科研场景里，完成两道全新音频变式！',
      mutationCompare: [
        {
          badge: '母题逻辑',
          badgeClass: 'mut-var',
          quote: '"...stays around 3 degrees warmer, though earlier surveys wrongly estimated 5."',
          change: '先真后假（后置否定干扰）',
          why: '不要以为后面说的就一定对！要听清修饰态度词（wrongly estimated / outdated）。'
        },
        {
          badge: '变式 A · 单位换算',
          badgeClass: 'mut-false',
          quote: '"Entry is £12 for adults, or half price if you hold a student card."',
          change: '不直接念答案，考口算/换算',
          why: '题目问 Student ticket: £___，需要听到 half price 立刻算出 6！'
        },
        {
          badge: '变式 B · 词性倒装',
          badgeClass: 'mut-ng',
          quote: '"We need volunteers who are reliable." → 题干: "Volunteers must demonstrate ____."',
          change: '音频形容词 → 填空变名词（极少见但高难）或题干换主被动',
          why: '雅思填空答案一定是原词原形，所以遇到句式倒装时要锁定真正匹配的那个名词原词，绝不自己硬改词形。'
        }
      ],
      variants: [
        {
          id: 'L1_t1',
          badge: '变式实战 1 · 价格与条件换算（Part 1）',
          title: '植物园年卡办理费用核实',
          scenario: '游客咨询会员卡费用，前台报出原价、线上价与学生价',
          accentLabel: '英音 · UK',
          audioId: 'L1_t1',
          instruction: 'Write A NUMBER ONLY.',
          lines: [
            { id: 'l1t1_1', speaker: 'Staff', voice: 'en-GB-SoniaNeural', text: 'A standard annual pass costs £48 at the desk, or £40 if you sign up online. Oh, and since you mentioned you\'re a postgraduate student, we take a further £10 off the online rate.', zh: '标准年卡柜台价 48 镑，网上办理 40 镑。哦，既然你提到你是研究生，我们在线上价基础上再减 10 镑。', tags: [{ phrase: '£48', type: 'trap', note: '柜台原价' }, { phrase: '£40', type: 'trap', note: '普通线上价' }, { phrase: 'further £10 off the online rate', type: 'answer', note: '40 - 10 = 30！' }] }
          ],
          type: 'text',
          maxWords: 1,
          prompt: 'Final online annual pass price for the caller: £ ________',
          answer: '30',
          acceptedAnswers: ['30', 'thirty'],
          evidenceLineId: 'l1t1_1',
          paraphrasePair: ['take a further £10 off the online rate', 'Final online price'],
          trapType: '多重价格叠减陷阱',
          explanation: '考官连甩三个数字 48、40、10，必须锁定“线上价 40 再减 10”得出 30，千万不能直接抄最后一个听到的数字 10！'
        },
        {
          id: 'L1_t2',
          badge: '变式实战 2 · 跨学科单复数定位（Part 4）',
          title: '古罗马混凝土抗海水侵蚀机制',
          scenario: '美音建筑史讲座，考学术名词单复数与主动变被动',
          accentLabel: '美音 · US',
          audioId: 'L1_t2',
          instruction: 'Write ONE WORD ONLY.',
          lines: [
            { id: 'l1t2_1', speaker: 'Professor', voice: 'en-US-GuyNeural', text: 'Modern steel-reinforced concrete often cracks within decades of exposure to seawater. By contrast, Roman piers actually grew stronger over centuries because volcanic ash reacted with seawater to form interlocking crystals inside tiny gaps.', zh: '现代钢筋混凝土接触海水几十年就会开裂。相比之下，罗马码头几个世纪反而越来越坚固，因为火山灰与海水反应，在微小缝隙中形成了互锁晶体。', tags: [{ phrase: 'volcanic ash', type: 'anchor', note: '定位成分' }, { phrase: 'crystals', type: 'answer', note: '复数名词，无冠词直接填 crystals' }] }
          ],
          type: 'text',
          maxWords: 1,
          prompt: 'Chemical reactions between seawater and volcanic ash produced interlocking __________ that sealed cracks.',
          answer: 'crystals',
          acceptedAnswers: ['crystals'],
          evidenceLineId: 'l1t2_1',
          paraphrasePair: ['to form', 'produced'],
          trapType: '无冠词复数判断',
          explanation: '空格前没有任何冠词 a/an，且前有形容词 interlocking 修饰，直接锁定原词复数 crystals。'
        }
      ],
      paraphraseChain: [
        { coreMeaning: '费用 / 价格', expressions: ['fee', 'charge', 'rate', 'cost', 'admission', 'tuition'] },
        { coreMeaning: '主要危害 / 挑战', expressions: ['biggest hazard', 'main threat', 'primary obstacle', 'major drawback'] },
        { coreMeaning: '多种多样', expressions: ['wide variety of', 'diverse range of', 'broad spectrum of', 'numerous types of'] },
        { coreMeaning: '取消 / 改期', expressions: ['cancelled', 'called off', 'postponed', 'put back', 'rescheduled'] }
      ],
      examinerChallenge: {
        prompt: '【考官思维反推】如果题目要求 Write ONE WORD ONLY，空格句是 "Visitors are advised to wear sturdy ________."，录音里说 "Make sure you have comfortable walking boots."，此时最稳妥的满分答案是什么？',
        options: [
          'walking boots（因为录音原话就是两个词）',
          'boots（保留核心复数名词，严格遵守 ONE WORD ONLY）',
          'boot（因为只填一个词所以改成单数）'
        ],
        correctIndex: 1,
        explanation: 'ONE WORD ONLY 是绝对红线，写 walking boots 直接判错；而且鞋子成双出现、空前无冠词 a，必须保留核心复数名词 boots！'
      },
      checklist: [
        '开听前已用笔圈出字数上限（1 word / 2 words / number）。',
        '每个空格都提前在心里标好了词性与单复数预期。',
        '遇到数字、星期、日期，多等 2 秒确认没有 actually / sorry 推翻。',
        '写完立刻回看空格前后：有没有重复抄题干里的介词、冠词或单位符号？'
      ]
    }
  },

  /* ==================== L2: 单选题 ==================== */
  {
    id: 'L2',
    code: 'L2',
    name: '单选题',
    enName: 'Multiple Choice (Single Answer)',
    parts: 'Part 2（独白导览）& Part 3（学术讨论）',
    difficulty: '中高难度 · 极易掉原词陷阱',
    weight: '占比约 18%–25%',
    tagline: '先抓选项差异词 + 警惕原词重现 + 锁定观点转折',
    accent: '英音 UK / 美音 US',
    eli5: {
      title: '把选择题当成“识破嘴甜心黑的销售”——夸得越响，后面转折越狠！',
      analogy: '英语对话里大家极少直接说“No”，而是先客气夸一句 "Sounds great! / Many people think..."，接着用 "though / actually / in reality" 一巴掌拍死！所以听到选项原词时千万别急着选，等他把转折说完看谁活到最后！',
      miniRule: '一句话口诀：先划选项不同处，原词一字不差多是坑，礼貌转折后面才是真！'
    },
    playbook: {
      coreLogic: '雅思听力单选最大的死穴是「听到哪个选项里的原词就选哪个」。恰恰相反：音频里一字不差念出来的选项词，超过 70% 是被否定、被推翻或只属于其中一人的干扰项；真正的正确答案往往披着「同义替换」的外衣！',
      steps: [
        {
          num: 1,
          title: '读题阶段：题干看“问谁/问啥”，选项只划“差异核”',
          action: 'Part 3 一定要看清问的是「男生认为」「女生认为」还是「两人一致同意 (both agree)」！选项不要整句通读，只划掉相同部分，圈出 A/B/C 的核心差异词。',
          tip: '如果三个选项长得像长难句，优先精读题干 + 每个选项的动词/形容词核心。'
        },
        {
          num: 2,
          title: '听音阶段：用“三选项同台过筛法”',
          action: '几乎所有雅思单选都会按乱序提及全部 3 个选项！听到 A 时别急着定，在脑中给每个选项贴标签：❌被否定 / ⏳待定 / ✅被肯定。',
          tip: '一旦听到某选项前面出现 used to / might / only if / I thought，立刻标为高危干扰！'
        },
        {
          num: 3,
          title: '抓“真正表态人”与“最终拍板”',
          action: 'Part 3 学术讨论中，A 同学提出观点后，如果 B 同学说 "Fair enough, though actually..." 或 "I see your point, but..."，最终结论在后者！',
          tip: '听到 "Yes, that\'s spot on / You\'re right there / Let\'s go with that" 才是达成共识 (both agree)。'
        },
        {
          num: 4,
          title: '选出“语义等价”而非“字面相似”',
          action: '优先选择用不同词表达了核心意思的选项；如果某选项原词全中但逻辑反转（比如音频说 cheap 没变贵，选项写 affordable 而不是 expensive），果断选同替项！',
          tip: '哪怕漏了一个选项的否定词，只要确定另外两个明确错了，果断用排除法锁死唯一幸存者。'
        }
      ],
      traps: [
        {
          name: '原词重现陷阱（Verbatim Trap）',
          signal: '选项原词直接被念出',
          example: '选项 B 写 "It is too crowded." 音频说："People assume it gets overcrowded, yet we cap tickets so it always feels spacious."',
          counter: '听到选项原词时千万别激动，立刻竖起耳朵听前后 3 个词有没有否定、转折或归属别人！'
        },
        {
          name: '张冠李戴陷阱（Wrong Speaker）',
          signal: 'What does Sarah think...? / Both agree...',
          example: '男生说实验数据太少，女生说“我觉得样本量够了，真正缺的是对照组”。问女生观点，选“缺对照组”而非“数据少”。',
          counter: '双人对话题干先圈人名或 both，一个人说了不算 both agree！'
        },
        {
          name: '以偏概全 / 偷换程度',
          signal: 'all / only / completely / mainly',
          example: '音频说“偶尔会晚点”，选项写成“frequently delayed”。',
          counter: '警惕选项中的极端词（all / never / solely / entirely），雅思正确答案极偏爱温和词（some / mainly / tends to）。'
        }
      ],
      signals: [
        { group: '共识达成信号', phrases: ['you\'re right there', 'I\'m with you on that', 'that makes sense', 'fair point'], meaning: 'Part 3 "both agree" 题的黄金答案落点！' },
        { group: '礼貌否定信号', phrases: ['I see what you mean, but', 'true, although', 'in theory yes, however'], meaning: '前半句礼貌附和全是假动作，真正态度在 but / although 后面！' },
        { group: '原因与重点强调', phrases: ['what really struck me was', 'the main reason is', 'above all'], meaning: '直接指向题干的 main reason / most surprising 答案。' }
      ],
      quickFormula: '题干圈人名，选项划差异；原词重现多是坑，礼貌转折后面藏正解！'
    },
    lesson: {
      title: 'Part 3 学术研讨：海藻生物塑料调研复盘',
      scenario: '场景：两名大学生 Maya 与 Tom 讨论他们关于海藻包装材料（seaweed packaging）的小组调研进展与修改方案。',
      accentLabel: '英音男女学术讨论 · UK',
      audioId: 'L2_lesson',
      lines: [
        {
          id: 'l2_1',
          speaker: 'Tom',
          voice: 'en-GB-RyanNeural',
          text: 'So Maya, before we meet Dr. Patel, what did you think of the consumer survey results on seaweed food wrappers?',
          zh: 'Maya，在见 Patel 博士前，你怎么看关于海藻食品包装的消费者问卷结果？',
          tags: [{ phrase: 'consumer survey results', type: 'anchor', note: '锚定第 1 题话题' }]
        },
        {
          id: 'l2_2',
          speaker: 'Maya',
          voice: 'en-GB-SoniaNeural',
          text: 'Honestly, I expected people to complain about the price, since eco-packaging is usually pricey. Instead, almost nobody minded paying extra—what really surprised me was how worried shoppers were about whether it would dissolve in damp kitchens.',
          zh: '说实话，我原以为大家会抱怨价格，毕竟环保包装通常贵。结果几乎没人介意多花钱——真正让我惊讶的是，购物者非常担心它会不会在潮湿厨房里化掉。',
          tags: [
            { phrase: 'expected people to complain about the price', type: 'trap', note: '干扰 A：预期而非实际惊讶点' },
            { phrase: 'what really surprised me', type: 'anchor', note: '精准对接题干 surprised Maya' },
            { phrase: 'dissolve in damp kitchens', type: 'answer', note: '同替 durability in humid conditions' }
          ]
        },
        {
          id: 'l2_3',
          speaker: 'Tom',
          voice: 'en-GB-RyanNeural',
          text: 'Yeah, fair point. Now for our presentation slides—I thought we should add more chemical diagrams, or maybe interview another supermarket manager.',
          zh: '有道理。那说到我们的展示 PPT——我觉得可以多加些化学结构图，或者再采访一位超市经理。',
          tags: [
            { phrase: 'chemical diagrams', type: 'trap', note: 'Tom 单方面提议' },
            { phrase: 'interview another supermarket manager', type: 'trap', note: '将被 Maya 否决' }
          ]
        },
        {
          id: 'l2_4',
          speaker: 'Maya',
          voice: 'en-GB-SoniaNeural',
          text: 'We\'re out of time for new interviews, and chemistry slides will lose the business students. What we really lack is a clear breakdown of manufacturing costs over five years.',
          zh: '我们没时间做新采访了，而且化学图会让商科同学听懵。我们真正缺的是一份清晰的五年制造成本拆解。',
          tags: [
            { phrase: 'out of time for new interviews', type: 'trap', note: '排除采访选项' },
            { phrase: 'breakdown of manufacturing costs', type: 'answer', note: '同替 long-term financial figures' }
          ]
        },
        {
          id: 'l2_5',
          speaker: 'Tom',
          voice: 'en-GB-RyanNeural',
          text: 'True, you\'re right there. Let\'s drop the diagrams and focus our final section on those cost projections.',
          zh: '确实，你说得对。那把化学图删掉，最后部分聚焦在成本预测上吧。',
          tags: [
            { phrase: 'you\'re right there', type: 'anchor', note: '双方达成共识信号！' },
            { phrase: 'cost projections', type: 'answer', note: '确认两人共同决定' }
          ]
        }
      ],
      walkthrough: [
        {
          step: '考点 1 · 预期 vs 现实反转',
          focusLineId: 'l2_2',
          questionSnippet: 'What surprised Maya most about the consumer survey?  A. resistance to higher costs  B. doubts about durability in moist conditions  C. confusion over recycling labels',
          paraphrase: ['dissolve in damp kitchens', 'durability in moist conditions'],
          answer: 'B',
          analysis: '选项 A 里的 price / costs 被先说出来但被 "almost nobody minded" 彻底否定；what really surprised me 后面紧跟 dissolve in damp kitchens，完美同义替换为 B！'
        },
        {
          step: '考点 2 · 双人共识拍板（Both Agree）',
          focusLineId: 'l2_5',
          questionSnippet: 'What do Tom and Maya BOTH agree to include in their presentation?  A. detailed chemical diagrams  B. an additional retail interview  C. long-term production cost data',
          paraphrase: ['breakdown of manufacturing costs over five years', 'long-term production cost data'],
          answer: 'C',
          analysis: 'A 和 B 都是 Tom 先提的炮灰，被 Maya 逐一驳回；Maya 提出成本拆解后，Tom 用 "True, you\'re right there" 拍板同意，因此选 C！'
        }
      ]
    },
    practice: {
      title: 'Part 2 城市旧电站改造艺术馆导览介绍',
      scenario: '场景：馆长面向参观团介绍旧火力发电厂如何转型为当代艺术中心及其运营特点。',
      accentLabel: '英音独白导览 · UK',
      instruction: 'Choose the correct letter, A, B or C.',
      audioId: 'L2_practice',
      lines: [
        {
          id: 'l2_p1',
          speaker: 'Curator',
          voice: 'en-GB-SoniaNeural',
          text: 'Welcome to the Riverside Turbine Gallery. Many visitors assume the city council saved this 1930s power station mainly because of its famous brickwork chimney. In reality, local engineers proved that demolishing the reinforced foundations would cost twice as much as converting the shell.',
          zh: '欢迎来到河畔涡轮艺术馆。许多游客以为市政厅保留这座 1930 年代的电站主要是因为它著名的砖砌烟囱。实际上，当地工程师证明拆除加固地基的成本是改造外壳的两倍。',
          tags: [
            { phrase: 'famous brickwork chimney', type: 'trap', note: '游客误解，非真实主因' },
            { phrase: 'In reality', type: 'anchor', note: '反转引入真正原因' },
            { phrase: 'demolishing the reinforced foundations would cost twice as much', type: 'answer', note: '经济账更划算 = cheaper than knocking it down' }
          ]
        },
        {
          id: 'l2_p2',
          speaker: 'Curator',
          voice: 'en-GB-SoniaNeural',
          text: 'Our main exhibition hall is deliberately kept free of permanent walls. While some art critics complained that hanging small paintings feels awkward here, the open layout allows sculptors to bring in huge industrial pieces straight through the riverside loading doors.',
          zh: '我们的主展厅刻意不设固定隔墙。尽管有艺术评论家抱怨在这里挂小画很别扭，但开放式布局让雕塑家可以直接从河畔装卸门运入巨型工业装置。',
          tags: [
            { phrase: 'small paintings feels awkward', type: 'trap', note: '负面吐槽，非刻意保留开放布局的目的' },
            { phrase: 'huge industrial pieces', type: 'answer', note: '同替 large-scale artworks' }
          ]
        },
        {
          id: 'l2_p3',
          speaker: 'Curator',
          voice: 'en-GB-SoniaNeural',
          text: 'Before we head upstairs, a quick note on our evening workshops. We used to offer oil painting every Friday, and people still ask about pottery classes, which won\'t launch until autumn. Right now, our Thursday digital sound lab is the only evening course with open places.',
          zh: '上楼前简单说一下晚间工作坊。我们以前每周五有油画课，大家也常问陶艺课，但陶艺要到秋天才开。目前，周四的数字声音实验课是唯一还有空位的晚间课程。',
          tags: [
            { phrase: 'used to offer oil painting', type: 'trap', note: '过去时态已停办' },
            { phrase: 'won\'t launch until autumn', type: 'trap', note: '未来尚未开放' },
            { phrase: 'digital sound lab is the only evening course with open places', type: 'answer', note: '目前唯一可报名课程' }
          ]
        }
      ],
      questions: [
        {
          id: 'L2_p1',
          num: 1,
          type: 'radio',
          prompt: 'Why was the old power station originally preserved rather than demolished?',
          options: [
            'A. Its brick chimney had protected heritage status.',
            'B. Adapting the structure was less expensive than tearing it down.',
            'C. Local residents campaigned to keep its original machinery.'
          ],
          answer: 'B',
          evidenceLineId: 'l2_p1',
          paraphrasePair: ['demolishing ... cost twice as much as converting', 'Adapting ... less expensive than tearing it down'],
          trapType: '大众误解反转（Many assume... In reality...）',
          explanation: '听到 brickwork chimney 时千万别直接选 A，前面有 Many visitors assume（很多人误以为），In reality 之后才是真正的经济原因 B。'
        },
        {
          id: 'L2_p2',
          num: 2,
          type: 'radio',
          prompt: 'What is the main advantage of having no permanent walls in the main hall?',
          options: [
            'A. Small paintings can be displayed under natural daylight.',
            'B. Visitor crowds can move more safely during emergencies.',
            'C. Oversized sculptures can be easily moved inside and exhibited.'
          ],
          answer: 'C',
          evidenceLineId: 'l2_p2',
          paraphrasePair: ['bring in huge industrial pieces', 'Oversized sculptures can be easily moved inside'],
          trapType: '原词拼凑干扰',
          explanation: 'A 选项把音频里的 small paintings 拼凑进来，但原文说的是挂小画 feels awkward（别扭）；真正优势是方便巨型工业雕塑进场（C）。'
        },
        {
          id: 'L2_p3',
          num: 3,
          type: 'radio',
          prompt: 'Which evening workshop can visitors currently book?',
          options: [
            'A. oil painting',
            'B. digital sound production',
            'C. pottery making'
          ],
          answer: 'B',
          evidenceLineId: 'l2_p3',
          paraphrasePair: ['digital sound lab ... open places', 'digital sound production ... currently book'],
          trapType: '三时态并列干扰（过去/将来/现在）',
          explanation: '经典雅思时态三连击：oil painting（used to 过去）、pottery（until autumn 将来）、digital sound lab（Right now 现在唯一有空位）。'
        }
      ]
    },
    transfer: {
      intro: '单选题的核心是「听懂态度转向 + 识破原词拼凑」。下面通过原题变式对比与两段新对话，练出对礼貌否定的瞬时反应！',
      mutationCompare: [
        {
          badge: '陷阱原型',
          badgeClass: 'mut-var',
          quote: '"Many assume it was saved for its chimney. In reality, demolishing cost twice as much."',
          change: '大众假设 vs 事实真相',
          why: 'assume / suppose / expect 后面几乎必跟错误选项。'
        },
        {
          badge: '变式 A · 礼貌反驳',
          badgeClass: 'mut-false',
          quote: '"That\'s an interesting angle, though we might struggle to get ethics approval in time."',
          change: '先夸再杀（Yes, but...）',
          why: '英语学术讨论极少直接说 No，常用 interesting / valid / sounds great + though/but 委婉毙掉选项。'
        },
        {
          badge: '变式 B · 时态三选一',
          badgeClass: 'mut-ng',
          quote: '"Previously A... Eventually C... For the time being, B."',
          change: '过去、现在、未来同句出现',
          why: '一定圈出题干时间词（currently / originally / next term），精准对应时态！'
        }
      ],
      variants: [
        {
          id: 'L2_t1',
          badge: '变式实战 1 · 礼貌否决（Part 3 导师面谈）',
          title: '论文研究方法定案',
          scenario: '导师评价学生提议的三种数据收集方案',
          accentLabel: '澳音师生对话 · AU',
          audioId: 'L2_t1',
          instruction: 'Choose the correct letter, A, B or C.',
          lines: [
            { id: 'l2t1_1', speaker: 'Student', voice: 'en-AU-NatashaNeural', text: 'I was thinking of running focus groups with teenagers, or maybe analysing hospital records.', zh: '我想组织青少年焦点小组，或者分析医院记录。', tags: [{ phrase: 'focus groups', type: 'trap', note: '待导师审核' }] },
            { id: 'l2t1_2', speaker: 'Tutor', voice: 'en-AU-WilliamNeural', text: 'Hospital records sound impressive on paper, yet getting clearance takes six months. Focus groups are lively, though shy participants often just repeat the loudest voice. An anonymous online diary would give you far cleaner longitudinal data.', zh: '医院记录听着厉害，但拿审批要六个月。焦点小组很热闹，但害羞的人常跟着嗓门最大的复读。匿名线上日志能给你干净得多的追踪数据。', tags: [{ phrase: 'takes six months', type: 'trap', note: '礼貌毙掉 B' }, { phrase: 'repeat the loudest voice', type: 'trap', note: '礼貌毙掉 A' }, { phrase: 'anonymous online diary', type: 'answer', note: '导师真正推荐方案' }] }
          ],
          type: 'radio',
          prompt: 'Which research method does the tutor recommend?',
          options: [
            'A. teenager focus groups',
            'B. official hospital records',
            'C. anonymous digital journals'
          ],
          answer: 'C',
          evidenceLineId: 'l2t1_2',
          paraphrasePair: ['anonymous online diary', 'anonymous digital journals'],
          trapType: '礼貌否定 + 同义替换',
          explanation: '导师先夸 impressive / lively 再用 yet / though 逐一否决 A 和 B，最后推荐 online diary（同义替换为 digital journals）。'
        },
        {
          id: 'L2_t2',
          badge: '变式实战 2 · 谁说了算（Part 3 观点归属）',
          title: '图书馆翻新评价',
          scenario: '两名学生对新图书馆不同区域的看法分歧',
          accentLabel: '美音双人对话 · US',
          audioId: 'L2_t2',
          instruction: 'Choose the correct letter, A, B or C.',
          lines: [
            { id: 'l2t2_1', speaker: 'Alex', voice: 'en-US-GuyNeural', text: 'The glass silent pods look sleek, though I find the lighting way too harsh after an hour.', zh: '玻璃静音舱看着挺酷，但我坐一小时就觉得灯光太刺眼了。', tags: [{ phrase: 'lighting way too harsh', type: 'trap', note: '这是 Alex 的看法，不是 Chloe 的！' }] },
            { id: 'l2t2_2', speaker: 'Chloe', voice: 'en-US-JennyNeural', text: 'Really? The brightness actually helps me stay awake! My real issue is the booking app—it crashes every morning right when slots open.', zh: '真的吗？亮一点反而帮我提神！我真正的槽点是预约软件——每天一放号就崩溃。', tags: [{ phrase: 'helps me stay awake', type: 'trap', note: 'Chloe 不嫌灯亮' }, { phrase: 'booking app—it crashes', type: 'answer', note: '同替 unreliable reservation system' }] }
          ],
          type: 'radio',
          prompt: 'What is Chloe\'s main criticism of the renovated library?',
          options: [
            'A. The overhead lighting causes eye strain.',
            'B. The seat reservation system is unreliable.',
            'C. The silent pods are poorly soundproofed.'
          ],
          answer: 'B',
          evidenceLineId: 'l2t2_2',
          paraphrasePair: ['booking app—it crashes', 'reservation system is unreliable'],
          trapType: '张冠李戴（不同说话人观点）',
          explanation: '灯光刺眼是 Alex 说的，Chloe 反而喜欢明亮；Chloe 的真正批评是预约 app 每天崩溃（B）。'
        }
      ],
      paraphraseChain: [
        { coreMeaning: '价格昂贵 / 划算', expressions: ['pricey', 'costly', 'less expensive', 'economical', 'budget-friendly'] },
        { coreMeaning: '耐用 / 脆弱', expressions: ['durability', 'dissolve in damp', 'wear out', 'withstand moisture'] },
        { coreMeaning: '不可靠 / 故障', expressions: ['crashes', 'unreliable', 'breaks down', 'prone to glitches'] },
        { coreMeaning: '长期预测', expressions: ['over five years', 'cost projections', 'long-term financial figures'] }
      ],
      examinerChallenge: {
        prompt: '【考官思维反推】在 Part 3 单选题中，若题干问 "What do the students BOTH agree needs improving?"，以下哪种对话交互才代表真正的正确答案落点？',
        options: [
          '男生充满激情地连续讲了 15 秒某个缺点，女生没接茬直接换话题。',
          '女生提出某问题后，男生回应 "I hadn\'t thought of that, actually you\'re spot on."',
          '男生提出方案 A，女生回答 "In theory yes, though we\'d never finish in time."'
        ],
        correctIndex: 1,
        explanation: '只有当另一方明确给出肯定反馈（you\'re spot on / fair point / I agree）时才构成 BOTH agree；C 是典型礼貌否决，A 只是单方观点。'
      },
      checklist: [
        '读题先圈「说话人是谁」和「时间限定词（now / used to / next）」。',
        '选项只划差异核心词，不浪费时间通读相同主语。',
        '听到选项原词时强制停顿 2 秒，警惕前后的否定与转折。',
        '用排除法动态标记 A/B/C，不把鸡蛋押在第一个听到的选项上。'
      ]
    }
  },

  /* ==================== L3: 多选题 ==================== */
  {
    id: 'L3',
    code: 'L3',
    name: '多选题',
    enName: 'Multiple Choice (Choose TWO / THREE)',
    parts: 'Part 2 & Part 3（五选二 / 七选三）',
    difficulty: '中高难度 · 信息密度大',
    weight: '占比约 10%–15%',
    tagline: '动态划叉排除法 + 抓并列递进 + 识破虚拟/取消项',
    accent: '澳音 AU / 英音 UK',
    eli5: {
      title: '五选二就像当机场安检员——5 个选项全都会走过安检门，帮你拦下 3 个不合格的！',
      analogy: '千万别听完靠模糊印象蒙 2 个！开听前把 A–E 五个选项缩成 5 个中文大字贴心里，音频每提到一个就当场盖章：❌去年取消了 / ❌明年才打算建 / ❌另一个人不赞成——只要划掉 3 个，剩下的 2 个稳稳到手！',
      miniRule: '一句话口诀：选项缩一词，五个过安检；画大饼与旧项目全打叉！'
    },
    playbook: {
      coreLogic: '五选二/七选三绝不是“选两个听着耳熟的”，而是把 5 个选项逐个过安检：通常 5 个选项全都会被提到，其中 3 个分别死于「已取消 / 以前有 / 预算不够 / 另一人反对」，剩下 2 个靠同义替换幸存！',
      steps: [
        {
          num: 1,
          title: '先圈选几个（TWO / THREE）并把选项浓缩成 1 个词',
          action: '把 A–E 五个选项在心里压缩成 5 个标签（例如：A 停车 / B 餐饮 / C 导览 / D 门票 / E 纪念品），这样听音时眼睛一扫就能瞬间定位到对应字母！',
          tip: '不要试图死记完整选项句子，记住 5 个“核心名词锚”扫描速度翻倍。'
        },
        {
          num: 2,
          title: '听音实时做三态标记：✓ / ✗ / ?',
          action: '每提到一个选项主题，立刻判断说话人对它是「肯定 ✓」还是「排除 ✗」。明确排除掉 3 个，另外 2 个自然水落石出。',
          tip: '特别留意并列连接词：as well as, another thing, on top of that, equally，往往串联第 1 个和第 2 个正确选项！'
        },
        {
          num: 3,
          title: '识破“伪肯定”（虚拟语气 & 未来计划）',
          action: '说话人说 "We\'d love to add free shuttles if the council gives us funding next year"——看似夸它，其实今年根本没有！果断打 ✗！',
          tip: 'would love to / hope to / used to / had to postpone 统统是排除信号！'
        },
        {
          num: 4,
          title: '双人题必须核验“第二个人点没点头”',
          action: '如果题干问 Which TWO features do BOTH speakers like? 一个人夸完别急着打 ✓，必须等另一人附和！',
          tip: '多选题两个正确答案的填写顺序在考场上不分先后（选 B, E 和 E, B 等价）。'
        }
      ],
      traps: [
        {
          name: '虚拟愿望陷阱（Wishful Thinking）',
          signal: 'would love to / if we had / ideally / next year',
          example: '"Ideally we\'d install solar canopies across the car park, though our budget won\'t stretch to that yet."',
          counter: '虚拟语气 = 现实不存在！问“已实施/已包含”时立刻打叉。'
        },
        {
          name: '半真半假拼接陷阱',
          signal: 'only for / except / unless',
          example: '选项写 "Free lunch for all attendees"，音频说 "Volunteers get meal vouchers, while regular visitors buy their own food."',
          counter: '限定对象被偷换（volunteers ≠ all attendees），立刻淘汰！'
        },
        {
          name: '高频同替隐身正解',
          signal: '无原词重现',
          example: '选项写 "reduced entry fees"，音频只说 "anyone living locally gets in for half the usual ticket price"。',
          counter: '没听到原词恰恰说明可能是真答案，紧盯“语义等价”！'
        }
      ],
      signals: [
        { group: '正确答案串联词', phrases: ['not only... but also', 'on top of that', 'another big plus is', 'equally'], meaning: '找到第一个正解后，紧跟这些词大概率出现第二个正解！' },
        { group: '排除信号词', phrases: ['had to scrap', 'put on hold', 'unfortunately cancelled', 'used to'], meaning: '对应选项直接打叉淘汰。' },
        { group: '范围限制词', phrases: ['only available to', 'strictly for', 'not included in'], meaning: '核对选项是否夸大了适用人群。' }
      ],
      quickFormula: '选项缩一词，五个过安检；虚拟与过去全打叉，并列递进串双解！'
    },
    lesson: {
      title: 'Part 2 社区生态节志愿者福利说明',
      scenario: '场景：活动组织者向新志愿者说明今年生态节确定提供的两项新变化（五选二全项逐一过筛）。',
      accentLabel: '澳音独白 · AU',
      audioId: 'L3_lesson',
      lines: [
        {
          id: 'l3_1',
          speaker: 'Coordinator',
          voice: 'en-AU-NatashaNeural',
          text: 'Thanks for volunteering at the Green Valley Festival. Let me quickly run through what\'s actually new for this year\'s event.',
          zh: '感谢大家担任绿谷生态节志愿者。我快速过一下今年活动真正新增的变化。',
          tags: [{ phrase: 'actually new for this year', type: 'anchor', note: '锚定“今年真正新增的”' }]
        },
        {
          id: 'l3_2',
          speaker: 'Coordinator',
          voice: 'en-AU-NatashaNeural',
          text: 'First, we\'d hoped to run a free electric shuttle from the train station, but the bus company pulled out last week, so that\'s on hold until next autumn.',
          zh: '首先，我们原本希望从火车站开通免费电动接驳车，但公交公司上周退出了，所以这事推迟到明年秋天。',
          tags: [
            { phrase: 'free electric shuttle', type: 'trap', note: '选项 A 提及但被推迟' },
            { phrase: 'on hold until next autumn', type: 'trap', note: '今年不实施 → 淘汰 A' }
          ]
        },
        {
          id: 'l3_3',
          speaker: 'Coordinator',
          voice: 'en-AU-NatashaNeural',
          text: 'What we have managed to introduce is a completely cashless wristband system at every food stall, which should halve queue times.',
          zh: '我们确实成功引入的是所有食品摊位全面启用无现金手环支付系统，这应该能让排队时间减半。',
          tags: [
            { phrase: 'have managed to introduce', type: 'anchor', note: '现在完成时确认已落地！' },
            { phrase: 'cashless wristband system', type: 'answer', note: '正解 1：同替 digital payment at stalls' }
          ]
        },
        {
          id: 'l3_4',
          speaker: 'Coordinator',
          voice: 'en-AU-NatashaNeural',
          text: 'Live acoustic stages are back as usual, just like the last four years, and we\'re keeping the same ticket prices rather than offering early-bird discounts.',
          zh: '原声现场舞台照常回归，跟过去四年一样；门票也维持原价，不搞早鸟折扣。',
          tags: [
            { phrase: 'just like the last four years', type: 'trap', note: '不是今年新增的 → 淘汰“音乐舞台”' },
            { phrase: 'rather than offering early-bird discounts', type: 'trap', note: '明确否定折扣 → 淘汰“门票降价”' }
          ]
        },
        {
          id: 'l3_5',
          speaker: 'Coordinator',
          voice: 'en-AU-NatashaNeural',
          text: 'On top of that, for the very first time we\'ve set up a shaded quiet tent staffed by qualified childcare workers so parents can attend talks without worry.',
          zh: '此外，我们史上首次搭建了由专业育儿人员值守的阴凉托管区，让家长可以安心听讲座。',
          tags: [
            { phrase: 'On top of that, for the very first time', type: 'anchor', note: '并列递进 + 首次新增信号！' },
            { phrase: 'qualified childcare workers', type: 'answer', note: '正解 2：同替 supervised children\'s area' }
          ]
        }
      ],
      walkthrough: [
        {
          step: '排查 3 个干扰项（A / C / D）',
          focusLineId: 'l3_2',
          questionSnippet: 'Which TWO features are NEW at this year\'s festival?  A. station shuttle bus  B. digital payment at food stalls  C. live acoustic music  D. early-bird ticket discounts  E. supervised childcare zone',
          paraphrase: ['on hold / last four years / rather than', '三大经典排除模型'],
          answer: '淘汰 A, C, D',
          analysis: 'A（接驳车）死于 on hold（推迟）；C（现场音乐）死于 last four years（旧项目不是 NEW）；D（早鸟票）死于 rather than（直接否定）。'
        },
        {
          step: '锁定 2 个同替正解（B & E）',
          focusLineId: 'l3_5',
          questionSnippet: '正解组合：B + E',
          paraphrase: ['cashless wristband / qualified childcare workers', 'digital payment / supervised childcare zone'],
          answer: 'B, E',
          analysis: '两个正解分别由 "have managed to introduce" 和 "On top of that, for the very first time" 清晰引出，且都做了精准同义替换！'
        }
      ]
    },
    practice: {
      title: 'Part 3 学术讨论：校史档案数字化项目评估',
      scenario: '场景：两名历史系学生 Oliver 与 Priya 复盘他们在大学档案馆实习两周后的共同发现。',
      accentLabel: '英音男女对话 · UK',
      instruction: 'Choose TWO letters, A–E, for each question.',
      audioId: 'L3_practice',
      lines: [
        {
          id: 'l3_p1',
          speaker: 'Oliver',
          voice: 'en-GB-RyanNeural',
          text: 'Priya, for our internship report, we need to list the two main problems we both ran into while scanning the nineteenth-century ledgers.',
          zh: 'Priya，写实习报告时，咱们得列出扫描 19 世纪账本时两个人都遇到的两大主要问题。',
          tags: [{ phrase: 'both ran into', type: 'anchor', note: '必须两人都认同的问题！' }]
        },
        {
          id: 'l3_p2',
          speaker: 'Priya',
          voice: 'en-GB-SoniaNeural',
          text: 'Well, the overhead scanners themselves were surprisingly fast once we learned the settings—I had zero technical breakdowns.',
          zh: '其实一旦摸清设置，高拍仪本身快得惊人——我一次技术故障也没遇到。',
          tags: [{ phrase: 'zero technical breakdowns', type: 'trap', note: '排除设备故障' }]
        },
        {
          id: 'l3_p3',
          speaker: 'Oliver',
          voice: 'en-GB-RyanNeural',
          text: 'Same here, the hardware was solid. What drove me mad was the faded handwriting—half the surnames were barely legible. Oh, and the basement storage room was freezing!',
          zh: '我也是，硬件很稳。逼疯我的是褪色的手写体——一半姓氏几乎认不出来。哦，还有地下室储藏间冷得要命！',
          tags: [
            { phrase: 'faded handwriting—half the surnames were barely legible', type: 'answer', note: '候选 1：字迹难以辨认' },
            { phrase: 'basement storage room was freezing', type: 'trap', note: '看 Priya 同不同意温度问题' }
          ]
        },
        {
          id: 'l3_p4',
          speaker: 'Priya',
          voice: 'en-GB-SoniaNeural',
          text: 'Haha, I actually liked the cool air—kept me alert! You\'re totally right about the illegible ink though, we spent hours guessing names. And what about the catalogue tags? Half the boxes had been mislabelled in the 1980s.',
          zh: '哈哈，我反而喜欢凉快的空气——让人清醒！不过你说褪色墨水看不清太对了，咱们花了好几小时猜人名。还有目录标签呢？一半盒子在 1980 年代被贴错了标。',
          tags: [
            { phrase: 'actually liked the cool air', type: 'trap', note: 'Priya 不同意冷 → 排除温度选项' },
            { phrase: 'totally right about the illegible ink', type: 'answer', note: '两人共识 1：字迹难辨' },
            { phrase: 'boxes had been mislabelled', type: 'answer', note: '候选 2：标签混乱' }
          ]
        },
        {
          id: 'l3_p5',
          speaker: 'Oliver',
          voice: 'en-GB-RyanNeural',
          text: 'Ugh, don\'t remind me—tracking down misplaced folders wasted at least two full mornings. At least the archivists were super helpful whenever we asked.',
          zh: '唉，别提了——找放错位置的文件夹至少浪费了两个整上午。好在档案员们只要咱们一问就超级热情帮忙。',
          tags: [
            { phrase: 'misplaced folders wasted at least two full mornings', type: 'answer', note: '两人共识 2：索引/标签出错' },
            { phrase: 'archivists were super helpful', type: 'trap', note: '排除“缺乏员工支持”' }
          ]
        }
      ],
      questions: [
        {
          id: 'L3_p1',
          num: 1,
          type: 'checkbox',
          prompt: 'Which TWO difficulties did BOTH Oliver and Priya experience during the archive project? (Select TWO)',
          options: [
            'A. frequent malfunctions of the scanning equipment',
            'B. difficulty deciphering old handwritten text',
            'C. uncomfortable temperatures in the storage room',
            'D. inaccurate labelling of archive boxes',
            'E. insufficient guidance from archive staff'
          ],
          answer: ['B', 'D'],
          evidenceLineId: 'l3_p4',
          paraphrasePair: ['faded handwriting / boxes mislabelled', 'deciphering handwritten text / inaccurate labelling'],
          trapType: '双人共识排查（5选2全过筛）',
          explanation: 'A 被 zero breakdowns 否定；C 只有 Oliver 嫌冷，Priya 反而喜欢；E 被 super helpful 否定；两人完全达成一致的是 B（手写字迹褪色难辨）和 D（1980年代贴错标签）。'
        }
      ]
    },
    transfer: {
      intro: '多选题练到顶，就是“耳朵边听、眼睛边划叉”。下面换到全新的商业与自然场景，试试能不能一眼识破“单方观点”和“未落地计划”！',
      mutationCompare: [
        {
          badge: '母题套路',
          badgeClass: 'mut-var',
          quote: '五选二：3 个明确否定/分歧 + 2 个共识同替',
          change: '标准双人分歧排查',
          why: '只要一人说 "I actually liked..."，立刻把该选项从“共同缺点”中剔除。'
        },
        {
          badge: '变式 A · 同替藏得很深',
          badgeClass: 'mut-false',
          quote: '音频："There\'s no extra charge if you cancel up to 24 hours ahead."',
          change: '整句解释 → 浓缩为 2 词抽象选项',
          why: '对应选项可能写成 "flexible booking policy"，要练“具体例子 → 抽象概括”的瞬间映射。'
        },
        {
          badge: '变式 B · 否定反转肯定',
          badgeClass: 'mut-ng',
          quote: '"I thought the trail would be dull, yet the cliff views completely blew me away."',
          change: '先抑后扬',
          why: '千万别听到 dull 就给 scenery 打叉，后面 blew me away 是极致夸赞！'
        }
      ],
      variants: [
        {
          id: 'L3_t1',
          badge: '变式实战 1 · 具体描述转抽象概括（五选二）',
          title: '共享办公空间会员优势评估',
          scenario: '自由职业者介绍她续费某共享办公空间的两个核心原因',
          accentLabel: '美音独白 · US',
          audioId: 'L3_t1',
          instruction: 'Choose TWO letters, A–E.',
          lines: [
            { id: 'l3t1_1', speaker: 'Freelancer', voice: 'en-US-JennyNeural', text: 'People ask why I renewed at LoftSpace even though it\'s slightly pricier than cafés and the parking nearby is awful. Honestly, being able to walk in at 11 p.m. to take calls with clients in Europe is a lifesaver. On top of that, they let you pause your membership for a month whenever you travel, without penalty.', zh: '大家问我为什么虽然 LoftSpace 比咖啡馆略贵、附近停车又糟心，我还是续费了。说真的，晚上 11 点还能刷卡进去和欧洲客户开电话会太救命了。此外，只要你出差旅游，他们允许你暂停会员一个月还不收违约金。', tags: [{ phrase: 'pricier', type: 'trap', note: '淘汰低价' }, { phrase: 'parking nearby is awful', type: 'trap', note: '淘汰停车便利' }, { phrase: 'walk in at 11 p.m.', type: 'answer', note: '同替 extended opening hours' }, { phrase: 'pause your membership ... without penalty', type: 'answer', note: '同替 flexible contract terms' }] }
          ],
          type: 'checkbox',
          prompt: 'Which TWO reasons does the speaker give for renewing her co-working membership? (Select TWO)',
          options: [
            'A. competitive monthly pricing',
            'B. convenient parking facilities',
            'C. extended late-night access',
            'D. free barista coffee all day',
            'E. flexible membership suspension rules'
          ],
          answer: ['C', 'E'],
          evidenceLineId: 'l3t1_1',
          paraphrasePair: ['walk in at 11 p.m. / pause without penalty', 'extended late-night access / flexible suspension rules'],
          trapType: '具体生活场景 → 抽象学术选项',
          explanation: 'A（略贵）与 B（停车糟）明确负面；D（咖啡）压根没提；C 对应晚上 11 点刷卡进入，E 对应出差免费暂停会员！'
        }
      ],
      paraphraseChain: [
        { coreMeaning: '灵活的政策', expressions: ['flexible terms', 'pause without penalty', 'cancel free of charge', 'switch dates easily'] },
        { coreMeaning: '搁置 / 取消', expressions: ['put on hold', 'pulled out', 'scrapped', 'shelved until next year'] },
        { coreMeaning: '专业监管', expressions: ['qualified staff', 'supervised zone', 'trained instructors'] },
        { coreMeaning: '字迹难辨', expressions: ['faded handwriting', 'barely legible', 'hard to decipher'] }
      ],
      examinerChallenge: {
        prompt: '【考官思维反推】五选二题干问 "Which TWO services are currently included in the basic fee?"，录音出现以下 3 句话，哪一句对应的选项必须被果断打叉？',
        options: [
          '"Basic members automatically get full access to the heated pool."',
          '"On top of that, locker hire won\'t cost you a penny extra."',
          '"We\'re planning to bundle free towel service into the basic tier early next year."'
        ],
        correctIndex: 2,
        explanation: '注意题干时间词 currently（目前）！选项 C 是 planning to ... early next year（明年才计划上线），属于典型“未来计划陷阱”，必须打叉。'
      },
      checklist: [
        '开听前把 A–E 五个选项各提炼成 1–2 个中文或英文锚词。',
        '听到每个选项后立刻做标记（✓ / ✗），绝不靠听完后的模糊印象蒙。',
        '遇到 would love to / next year / used to / only for X 立刻警觉并核对题干条件。',
        '听到 On top of that / Another thing / Equally 时高度专注，常引出第二个正解！'
      ]
    }
  },

  /* ==================== L4: 地图与流程图 ==================== */
  {
    id: 'L4',
    code: 'L4',
    name: '地图与流程图',
    enName: 'Map / Plan / Diagram Labelling',
    parts: 'Part 2（高频重灾区）',
    difficulty: '一旦跟丢全盘崩 · 掌握方位词则满血送分',
    weight: '占比约 8%–12%',
    tagline: '起点锚定 + 指南针方向 + 笔尖随声移动法',
    accent: '英音 UK / 澳音 AU',
    eli5: {
      title: '把地图题当成“开着语音导航逛新公园”——眼睛跟着定位小红点走，千万别自己瞬移！',
      analogy: '地图题最怕走神 2 秒不知道自己现在站在哪。开听前先把“你在这里”、指南针 N/S/E/W 和已知大楼看熟；音频一响，手指/鼠标就按导航沿着路移动，而且小心“朝南折返时左右互换”以及“以前在 A、今年搬去 C”的搬迁坑！',
      miniRule: '一句话口诀：先看入口指南针，笔尖随声走地图；对面过路紧挨同侧，旧址搬迁只认新！'
    },
    playbook: {
      coreLogic: '地图题是雅思听力里「最容易从 0 分直接逆袭到满分」的题型！它几乎不考高难词汇，只考两件事：① 听音前 15 秒把已知地标和指南针扫进脑子；② 听音时笔尖一直跟着说话人的路线实时移动，绝不脱离当前参照物！',
      steps: [
        {
          num: 1,
          title: '先找 3 个定海神针：入口、指南针、已标地标',
          action: '开听前先看图上有没有 "You are here / Main Entrance" 以及右上角有没有 N/S/E/W 指南针（有指南针必考东南西北，没指南针必考左右/对面！）。',
          tip: '把空白字母 A–H 周围紧挨着的“已知参照物”（如 Lake, Bridge, Main Road, Reception）快速瞄一遍，心里预判方位词！'
        },
        {
          num: 2,
          title: '题号一定按音频顺序出！但字母 A–H 是乱序的',
          action: '永远盯着下一题要找的地名（如 Q15 Gift Shop），不要乱猜字母顺序。听到地名时立刻抓它和哪个已知建筑的关系。',
          tip: '如果听到 "go back to the main entrance"，立刻把笔尖拉回入口重新出发！'
        },
        {
          num: 3,
          title: '吃透 8 大核心空间关系词（零秒反应）',
          action: '区分 opposite（隔路正对面）vs adjacent to / next to（紧挨同侧）；just past（刚过）vs just before（快到之前）；at the fork / bend（岔路口/拐弯处）；in the far corner（最远角落）。',
          tip: '注意区分 "on your left as you enter"（面向里走时的左手边），千万别把地图上下看反了！'
        },
        {
          num: 4,
          title: '遇到“旧址搬迁”陷阱别上当',
          action: '地图题超爱考：“以前咖啡馆在东边，今年搬到了湖对面”。一定要听清 now / newly moved to 后的新位置！',
          tip: '流程图同理：紧盯先后顺序词（firstly → next → once cooled → finally）与被动动作（is filtered / is crushed）。'
        }
      ],
      traps: [
        {
          name: '旧址搬迁陷阱（Relocation Trap）',
          signal: 'used to be / originally stood / has been moved to',
          example: '"The visitor centre used to be in the corner by the gate, but we\'ve relocated it to the larger building directly opposite the bridge."',
          counter: '听到 used to / formerly 立刻忽略该字母，笔尖跟着 relocated / now 走！'
        },
        {
          name: '左右视角翻转陷阱',
          signal: 'as you walk north / heading back towards',
          example: '面向北方走时东在右、西在左；但如果说话人说“沿着小路往南折返”，左右就会完全互换！',
          counter: '用指南针（N/S/E/W）辅助校准，绝不死记“左=西”。'
        },
        {
          name: '近义方位词混淆（opposite vs next to）',
          signal: 'across from / facing / alongside / tucked behind',
          example: 'across from / facing = 隔路对面；alongside / bordering = 紧贴边缘；tucked behind = 藏在……正后方。',
          counter: '把 across from / opposite 统一视觉化为“过马路/过河到对面”。'
        }
      ],
      signals: [
        { group: '动态路线词', phrases: ['head north along', 'take the first turning right', 'follow the path as it bends', 'cross the footbridge'], meaning: '笔尖必须跟着这些动作实时在图上画线！' },
        { group: '精准位置词', phrases: ['directly opposite', 'adjacent to', 'tucked just behind', 'on the far side of', 'at the junction'], meaning: '锁定具体字母 A–H 的临门一脚。' },
        { group: '重置起点信号', phrases: ['going back to the entrance', 'now looking to the east of', 'from the central fountain'], meaning: '就算上一题迷路，听到它立刻瞬间复活重置定位！' }
      ],
      quickFormula: '先找入口指南针，笔尖随声走地图；对面过路紧挨同侧，旧址搬迁只认新！'
    },
    lesson: {
      title: 'Part 2 生态植物园改造导览图（含互动 SVG 平面图）',
      scenario: '场景：植物园主管从南侧主入口（Main Gate）出发，带领游客熟悉园内 3 个重点区域的新位置。',
      accentLabel: '英音园区导览 · UK',
      audioId: 'L4_lesson',
      mapSvg: `
        <svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Botanical Park Lesson Map">
          <rect x="0" y="0" width="640" height="330" rx="12" fill="#f7faf6" stroke="#d5e3d8"/>
          <!-- Compass -->
          <g transform="translate(590,42)">
            <circle cx="0" cy="0" r="22" fill="#ffffff" stroke="#1f538d" stroke-width="1.5"/>
            <text x="0" y="-8" text-anchor="middle" font-size="12" font-weight="800" fill="#1f538d">N</text>
            <text x="0" y="16" text-anchor="middle" font-size="10" fill="#64748b">S</text>
            <text x="13" y="4" text-anchor="middle" font-size="10" fill="#64748b">E</text>
            <text x="-13" y="4" text-anchor="middle" font-size="10" fill="#64748b">W</text>
            <polygon points="0,-5 4,4 0,2 -4,4" fill="#c94d2f"/>
          </g>
          <!-- Main Path & River -->
          <path d="M 310 295 L 310 75" stroke="#e4dccb" stroke-width="24" stroke-linecap="round"/>
          <path d="M 110 175 L 530 175" stroke="#e4dccb" stroke-width="20" stroke-linecap="round"/>
          <path d="M 40 95 Q 320 135 600 85" fill="none" stroke="#9ecae8" stroke-width="16" opacity="0.85"/>
          <text x="480" y="92" font-size="11" font-weight="700" fill="#1f538d">Stream</text>
          <!-- Footbridge -->
          <rect x="292" y="94" width="36" height="24" rx="4" fill="#b47012" opacity="0.9"/>
          <text x="310" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">Bridge</text>
          <!-- Known Landmarks -->
          <rect x="245" y="286" width="130" height="30" rx="7" fill="#1b2430"/>
          <text x="310" y="305" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">Main Gate (You are here)</text>
          <rect x="120" y="205" width="135" height="58" rx="8" fill="#dcece4" stroke="#1c6b56" stroke-width="1.5"/>
          <text x="187" y="238" text-anchor="middle" font-size="12" font-weight="800" fill="#1c6b56">Glasshouse</text>
          <!-- Lettered Zones A-E -->
          <g font-weight="800" font-size="15">
            <rect x="370" y="205" width="110" height="58" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="425" y="239" text-anchor="middle" fill="#1f538d">A</text>

            <rect x="120" y="115" width="110" height="44" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="175" y="142" text-anchor="middle" fill="#1f538d">B</text>

            <rect x="248" y="26" width="124" height="48" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="310" y="55" text-anchor="middle" fill="#1f538d">C</text>

            <rect x="400" y="122" width="115" height="40" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="457" y="147" text-anchor="middle" fill="#1f538d">D</text>

            <rect x="36" y="205" width="68" height="58" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="70" y="239" text-anchor="middle" fill="#1f538d">E</text>
          </g>
        </svg>
      `,
      lines: [
        {
          id: 'l4_1',
          speaker: 'Director',
          voice: 'en-GB-RyanNeural',
          text: 'We\'re standing right at the Main Gate on the southern edge. Walk straight north up the central avenue: on your left is the Victorian Glasshouse, and directly opposite it on the eastern side is our brand-new Seed Library.',
          zh: '我们现在站在最南边的主大门。沿着中央大道笔直向北走：你的左手边是维多利亚玻璃温室，而在它正对面的东侧就是我们全新的种子图书馆。',
          tags: [
            { phrase: 'Main Gate on the southern edge', type: 'anchor', note: '锚定起点与方向（向北走）' },
            { phrase: 'directly opposite it on the eastern side', type: 'answer', note: 'Glasshouse 隔路正对面东侧 = A！' }
          ]
        },
        {
          id: 'l4_2',
          speaker: 'Director',
          voice: 'en-GB-RyanNeural',
          text: 'Keep heading north across the wooden footbridge over the stream, and right ahead of you sits the Butterfly Pavilion—it used to be tucked west of the Glasshouse, but needed far more sunlight.',
          zh: '继续向北走过跨溪木人行桥，正前方就是蝴蝶馆——它以前藏在玻璃温室西侧，但现在需要更多阳光。',
          tags: [
            { phrase: 'across the wooden footbridge', type: 'anchor', note: '笔尖过桥到北岸' },
            { phrase: 'right ahead of you', type: 'answer', note: '过桥正前方 = C！' },
            { phrase: 'used to be tucked west of the Glasshouse', type: 'trap', note: '旧址 E 已搬迁，千万别选 E！' }
          ]
        },
        {
          id: 'l4_3',
          speaker: 'Director',
          voice: 'en-GB-RyanNeural',
          text: 'Finally, if you want lunch, come back south over the bridge and turn right onto the cross-path; the Herb Café sits on the north side of that path, just south of the stream.',
          zh: '最后，如果想吃午饭，过桥往南走回十字路口然后右转走上横向小路；香草咖啡馆就在那条路的北侧、紧贴小溪南边。',
          tags: [
            { phrase: 'come back south over the bridge and turn right', type: 'anchor', note: '面向南走时“右转”其实是往西走！' },
            { phrase: 'north side of that path, just south of the stream', type: 'answer', note: '西侧横路北边、溪水南边 = B！' }
          ]
        }
      ],
      walkthrough: [
        {
          step: '定位 1 · 隔路正对面（Opposite）',
          focusLineId: 'l4_1',
          questionSnippet: 'Seed Library → Letter ____',
          paraphrase: ['directly opposite the Glasshouse on the eastern side', '位置 A'],
          answer: 'A',
          analysis: '笔尖从 Main Gate 向北走，左边看到已知地标 Glasshouse，隔着中央大道正对面东侧就是 A！'
        },
        {
          step: '定位 2 · 排除旧址搬迁（Used to be）',
          focusLineId: 'l4_2',
          questionSnippet: 'Butterfly Pavilion → Letter ____',
          paraphrase: ['across the footbridge, right ahead', '位置 C（排除旧址 E）'],
          answer: 'C',
          analysis: '考官故意顺嘴提了一句“以前在温室西边（E）”，但前面带了 used to be！笔尖过桥正前方就是 C。'
        },
        {
          step: '定位 3 · 视角翻转（往南走再右转 = 向西！）',
          focusLineId: 'l4_3',
          questionSnippet: 'Herb Café → Letter ____',
          paraphrase: ['come back south ... turn right (= West), north of path', '位置 B'],
          answer: 'B',
          analysis: '全场最大杀招！面向南折返时，你的右手边是西边（左半张图）！紧贴横路北侧、小溪南侧正是 B，绝不是 D！'
        }
      ]
    },
    practice: {
      title: 'Part 2 滨海体育公园翻新平面图实战',
      scenario: '场景：公园管理员站在 West Entrance，介绍翻新后的 4 处设施位置。',
      accentLabel: '澳音导览 · AU',
      instruction: 'Write the correct letter, A–F, next to questions 1–4.',
      audioId: 'L4_practice',
      mapSvg: `
        <svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Coastal Sports Park Map">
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
          <!-- Main Road & Fork -->
          <path d="M 80 175 L 320 175 L 540 175" stroke="#e4dccb" stroke-width="22" stroke-linecap="round"/>
          <path d="M 320 175 L 320 55" stroke="#e4dccb" stroke-width="18" stroke-linecap="round"/>
          <path d="M 320 175 L 320 295" stroke="#e4dccb" stroke-width="18" stroke-linecap="round"/>
          <!-- Lake -->
          <ellipse cx="475" cy="260" rx="85" ry="44" fill="#b8ddf7" stroke="#5395c7" stroke-width="1.5"/>
          <text x="475" y="264" text-anchor="middle" font-size="12" font-weight="800" fill="#1f538d">Boating Lake</text>
          <!-- Entrance & Known Building -->
          <rect x="14" y="152" width="108" height="46" rx="7" fill="#1b2430"/>
          <text x="68" y="172" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">West Entrance</text>
          <text x="68" y="187" text-anchor="middle" font-size="9.5" fill="#ffd37d">(Start Here)</text>

          <rect x="152" y="210" width="132" height="60" rx="8" fill="#dcece4" stroke="#1c6b56" stroke-width="1.5"/>
          <text x="218" y="244" text-anchor="middle" font-size="12" font-weight="800" fill="#1c6b56">Tennis Courts</text>

          <!-- Zones A-F -->
          <g font-weight="800" font-size="15">
            <rect x="152" y="88" width="124" height="54" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="214" y="120" text-anchor="middle" fill="#1f538d">A</text>

            <rect x="180" y="24" width="106" height="46" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="233" y="52" text-anchor="middle" fill="#1f538d">B</text>

            <rect x="360" y="34" width="126" height="54" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="423" y="66" text-anchor="middle" fill="#1f538d">C</text>

            <rect x="360" y="106" width="126" height="44" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="423" y="133" text-anchor="middle" fill="#1f538d">D</text>

            <rect x="524" y="136" width="90" height="72" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="569" y="177" text-anchor="middle" fill="#1f538d">E</text>

            <rect x="152" y="284" width="132" height="42" rx="8" fill="#fff" stroke="#1f538d" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="218" y="310" text-anchor="middle" fill="#1f538d">F</text>
          </g>
        </svg>
      `,
      optionsBank: [
        { key: 'A', text: '主路北侧（网球场对面）' },
        { key: 'B', text: '西北角（A 的正北后方）' },
        { key: 'C', text: '东北上区' },
        { key: 'D', text: '东北下区（主路与南北岔路交汇东北角）' },
        { key: 'E', text: '最东端主路尽头' },
        { key: 'F', text: '西南角（网球场正南后方）' }
      ],
      optionsBankTitle: '地图字母方位对照（建议只看上方平面图独立判断）',
      lines: [
        {
          id: 'l4_p1',
          speaker: 'Manager',
          voice: 'en-AU-WilliamNeural',
          text: 'Let\'s orient ourselves from the West Entrance. As you walk east along the main walkway, you\'ll see the Tennis Courts on your right. Directly across the walkway from the courts is the new Bike Hire Shed.',
          zh: '我们从西入口开始看。沿着主步道向东走，右手边是网球场。穿过主步道正对网球场的，就是新建的自行车租赁棚。',
          tags: [{ phrase: 'Directly across the walkway from the courts', type: 'answer', note: 'Tennis Courts 隔主路正对面 = A' }]
        },
        {
          id: 'l4_p2',
          speaker: 'Manager',
          voice: 'en-AU-WilliamNeural',
          text: 'If you carry on east past the central crossroads all the way to the far eastern end of the walkway, overlooking the lake, we\'ve built a wooden Observation Deck.',
          zh: '如果你继续向东走过中心十字路口，一直走到步道最东端、俯瞰湖面的位置，我们建了一座木质观景台。',
          tags: [{ phrase: 'far eastern end of the walkway', type: 'answer', note: '主路最东端尽头 = E' }]
        },
        {
          id: 'l4_p3',
          speaker: 'Manager',
          voice: 'en-AU-WilliamNeural',
          text: 'Now, back to the central crossroads and turn north. Right on the corner to your right is a small first-aid kiosk, and immediately north of that—in the upper north-eastern block—is the Climbing Wall.',
          zh: '现在回到中心十字路口向北拐。右手边拐角处是个小型急救亭，紧邻急救亭正北边——东北最上方区域——是攀岩墙。',
          tags: [
            { phrase: 'corner to your right is a small first-aid kiosk', type: 'trap', note: 'D 是急救亭，不是攀岩墙！' },
            { phrase: 'immediately north of that—in the upper north-eastern block', type: 'answer', note: 'D 的正上方东北角 = C' }
          ]
        },
        {
          id: 'l4_p4',
          speaker: 'Manager',
          voice: 'en-AU-WilliamNeural',
          text: 'Finally, for families with toddlers, the Picnic Lawn used to sit behind the Bike Hire Shed, but we moved it to the quiet strip tucked directly south of the Tennis Courts.',
          zh: '最后，针对带幼儿的家庭，野餐草坪以前在租车棚后面，但我们把它搬到了紧邻网球场正南边的安静长条区。',
          tags: [
            { phrase: 'used to sit behind the Bike Hire Shed', type: 'trap', note: '旧址 B 已搬走！' },
            { phrase: 'directly south of the Tennis Courts', type: 'answer', note: '网球场正南侧 = F' }
          ]
        }
      ],
      questions: [
        {
          id: 'L4_p1',
          num: 1,
          type: 'select',
          prompt: 'Bike Hire Shed',
          options: ['A', 'B', 'C', 'D', 'E', 'F'],
          answer: 'A',
          evidenceLineId: 'l4_p1',
          paraphrasePair: ['across the walkway from Tennis Courts', '隔主路正对面 = A'],
          trapType: '隔路正对面定位',
          explanation: '从 West Entrance 向东走，网球场在右手边（南侧），正对面隔着主步道就是 A。'
        },
        {
          id: 'L4_p2',
          num: 2,
          type: 'select',
          prompt: 'Observation Deck',
          options: ['A', 'B', 'C', 'D', 'E', 'F'],
          answer: 'E',
          evidenceLineId: 'l4_p2',
          paraphrasePair: ['far eastern end of the walkway', '主路最东端尽头 = E'],
          trapType: '尽头方位词定位',
          explanation: '沿着主路一直向东越过十字路口到达最东端尽头，正是俯瞰湖面的 E。'
        },
        {
          id: 'L4_p3',
          num: 3,
          type: 'select',
          prompt: 'Climbing Wall',
          options: ['A', 'B', 'C', 'D', 'E', 'F'],
          answer: 'C',
          evidenceLineId: 'l4_p3',
          paraphrasePair: ['immediately north of the corner kiosk', 'D 的正北方 = C'],
          trapType: '连续递进方位（先说 D 再说 C）',
          explanation: '拐角处 D 先被赋予急救亭，千万别急着选 D；紧接着 north of that / upper north-eastern block 锁定 C！'
        },
        {
          id: 'L4_p4',
          num: 4,
          type: 'select',
          prompt: 'Picnic Lawn',
          options: ['A', 'B', 'C', 'D', 'E', 'F'],
          answer: 'F',
          evidenceLineId: 'l4_p4',
          paraphrasePair: ['tucked directly south of the Tennis Courts', '网球场正南边 = F（排除旧址 B）'],
          trapType: '旧址搬迁陷阱',
          explanation: 'B 是租车棚后方的旧址（used to sit），搬迁后的新位置在网球场正南边 F！'
        }
      ]
    },
    transfer: {
      intro: '地图题不仅考平面园区，还常考「室内楼层平面」与「工业流程图」。下面练 2 道高频变式：室内房间方位转换 + 咖啡豆加工流程图！',
      mutationCompare: [
        {
          badge: '户外公园地图',
          badgeClass: 'mut-var',
          quote: '"Head north, across the bridge, turn right..."',
          change: '靠指南针 + 道路/河流定位',
          why: '优先标出 N/S/E/W 与已标地标。'
        },
        {
          badge: '变式 A · 室内平面图',
          badgeClass: 'mut-false',
          quote: '"Pass reception, go through the double doors, second room on your left."',
          change: '靠走廊门数与相对位置（adjacent / opposite / corner）',
          why: '室内图常无指南针，务必分清 first / second / far end！'
        },
        {
          badge: '变式 B · 机械/工艺流程图',
          badgeClass: 'mut-ng',
          quote: '"Once the beans are hulled, they pass into a rotating drum where..."',
          change: '空间方位 → 时间/工序流向',
          why: '盯着箭头流向词（next / subsequently / before being...），空里填的通常是部件名词或动作结果。'
        }
      ],
      variants: [
        {
          id: 'L4_t1',
          badge: '变式实战 1 · 流程图填空（Diagram / Flow-chart）',
          title: '雨水回收过滤系统工作原理',
          scenario: '工程师讲解校园雨水回收装置的关键净化步骤',
          accentLabel: '英音 · UK',
          audioId: 'L4_t1',
          instruction: 'Write ONE WORD ONLY.',
          lines: [
            { id: 'l4t1_1', speaker: 'Engineer', voice: 'en-GB-RyanNeural', text: 'Rainwater first flows off the roof gutters through a coarse mesh screen that traps leaves and twigs. Next, it drains into an underground tank where heavy particles settle at the bottom, before passing through a fine charcoal filter that removes any unpleasant odour.', zh: '雨水先从屋顶天沟流经粗网筛以拦截树叶和细枝，接着流入地下蓄水箱让重颗粒沉淀在底部，最后通过细木炭过滤器去除异味。', tags: [{ phrase: 'coarse mesh screen', type: 'trap', note: '第一步拦截树叶' }, { phrase: 'charcoal filter', type: 'answer', note: '最后一步过滤材质' }] }
          ],
          type: 'text',
          maxWords: 1,
          prompt: 'Step 3 of rainwater system: Water passes through a fine __________ filter to eliminate smells.',
          answer: 'charcoal',
          acceptedAnswers: ['charcoal'],
          evidenceLineId: 'l4t1_1',
          paraphrasePair: ['removes any unpleasant odour', 'eliminate smells'],
          trapType: '流程图步骤锚定 + 同替',
          explanation: '顺着 first → Next → before passing through 锁定 Step 3，odour 同义替换为 smells，核心材质词为 charcoal。'
        },
        {
          id: 'L4_t2',
          badge: '变式实战 2 · 室内相对方位判断',
          title: '博物馆二楼展厅指路',
          scenario: '前台告诉游客如何找到临时摄影展厅',
          accentLabel: '美音 · US',
          audioId: 'L4_t2',
          instruction: 'Choose the correct letter, A, B or C.',
          lines: [
            { id: 'l4t2_1', speaker: 'Guide', voice: 'en-US-JennyNeural', text: 'Step out of the lift on level two and turn left down the corridor. You\'ll pass the Bookshop on your left and the Audio Desk directly opposite it. Keep going past one more doorway—the Photo Exhibition is the corner room right at the end of the hall, next to the café.', zh: '在二楼走出电梯左转进走廊。你会经过左手边的书店和正对面的语音导览台。再往前走过一扇门——摄影展厅就在走廊尽头的拐角房间，紧挨着咖啡馆。', tags: [{ phrase: 'opposite it', type: 'trap', note: '语音导览台在书店对面' }, { phrase: 'corner room right at the end of the hall, next to the café', type: 'answer', note: '走廊尽头拐角 + 紧邻咖啡馆' }] }
          ],
          type: 'radio',
          prompt: 'Where is the Photo Exhibition located?',
          options: [
            'A. directly opposite the Bookshop',
            'B. immediately beside the lift entrance',
            'C. at the far end of the corridor adjacent to the café'
          ],
          answer: 'C',
          evidenceLineId: 'l4t2_1',
          paraphrasePair: ['right at the end of the hall, next to the café', 'at the far end ... adjacent to the café'],
          trapType: '室内连续参照物干扰',
          explanation: '书店对面是语音导览台（排除 A），电梯口需要左转走到底（排除 B），走廊尽头紧挨咖啡馆对应 C。'
        }
      ],
      paraphraseChain: [
        { coreMeaning: '在……对面', expressions: ['opposite', 'across from', 'facing', 'on the other side of'] },
        { coreMeaning: '紧邻 / 旁边', expressions: ['next to', 'adjacent to', 'beside', 'bordering', 'alongside'] },
        { coreMeaning: '搬迁 / 改建', expressions: ['relocated to', 'moved to', 'converted into', 'replaced by'] },
        { coreMeaning: '尽头 / 角落', expressions: ['at the far end', 'tucked in the corner', 'at the junction / fork'] }
      ],
      examinerChallenge: {
        prompt: '【考官思维反推】地图上方标有北箭头 N，入口在最北边（Top）。音频说："Walk straight south from the North Gate, then turn LEFT at the fountain." 此时你应该往地图的哪一侧移动？',
        options: [
          '往纸面的左侧（西边 West）移动',
          '往纸面的右侧（东边 East）移动',
          '原地掉头往北走'
        ],
        correctIndex: 1,
        explanation: '超级经典视角坑！面向南走（从上往下走）时，你的左手边是地图的右侧（东边 East）！下次遇到朝南走，直接把头想象成面向下，或顺手旋转地图！'
      },
      checklist: [
        '开听前 10 秒先标出起点、指南针和所有已知地标名称。',
        '听音全程笔尖停在当前参照物上，随路线实时滑动。',
        '听到面朝南/西折返时，立刻校准“左右”对应的实际东南西北。',
        '听到 used to / formerly 一律跳过旧址，只锁定 now / relocated 后的新字母！'
      ]
    }
  },

  /* ==================== L5: 配对题 ==================== */
  {
    id: 'L5',
    code: 'L5',
    name: '配对题',
    enName: 'Matching (Opinions / Features / Actions)',
    parts: 'Part 2 & Part 3（高节奏高同替核心）',
    difficulty: '高难度 · 节奏极快易错位',
    weight: '占比约 12%–18%',
    tagline: '题干顺序做锚 + 选项框高度同替 + 漏听锚点重置',
    accent: '英音 UK / 美音 US',
    eli5: {
      title: '配对题就像“一边听朋友疯狂吐槽 5 家餐厅，一边给它们贴情绪标签”！',
      analogy: '左边的 5 家店名（题号）永远乖乖按顺序念，根本不用死背；真正要提前熟记的是右边选项框里的标签（太贵 / 风景绝 / 缺人手）。听到哪家店来不及找字母？直接在旁边速记 2 个汉字（如“复古”），播完从容对号入座！',
      miniRule: '一句话口诀：读题专攻选项框，听音跟紧题号名；来不及找先记两字笔记！'
    },
    playbook: {
      coreLogic: '配对题（如 5 个研究课题配 A–G 7 种意见，或 5 家博物馆配 A–C 三种特色）有一个铁律：**左侧题号（21–25）100% 按音频顺序出现，右侧选项（A–G）完全乱序且全是同义替换！** 决胜关键在于死死盯住题号专有名词，听到它时瞬间把说话人的评价翻译成框里的抽象选项。',
      steps: [
        {
          num: 1,
          title: '先读右侧“选项框”并做关键词分类！',
          action: '左侧题干（往往是项目名/书名/景点名）在音频里几乎原词念出，根本不用提前细背！把 80% 的读题时间花在吃透右侧选项框 A–G 的核心含义，甚至标出正负面（+ / -）。',
          tip: '看清指令里有没有 "You may choose any letter more than once"——如果有，说明肯定有字母会被重复选！'
        },
        {
          num: 2,
          title: '听音用“题号切换雷达”防跟丢',
          action: '每当音频念出下一个题号的项目名（比如 "What about the Solar Roofs module?"），立刻逼迫大脑结束上一题，哪怕上一题没想好也要先标记待定，绝对紧跟新题号！',
          tip: '配对题最惨的死法是“卡在第 21 题想 5 秒，结果 22、23 全错过”。'
        },
        {
          num: 3,
          title: '边听边记“1 个中文评价词”，播完再配字母',
          action: '如果选项框有 7 个长选项来不及扫，听到题号内容时迅速在题号旁写 2 个字（如“太贵”、“缺图”、“超有用”），再回头精准匹配 A–G！',
          tip: '笔记法能让你把耳朵解放出来，绝不会因为眼睛找字母而漏听下一句！'
        },
        {
          num: 4,
          title: '双人对话配对：盯住“最终拍板动作”',
          action: 'Part 3 经常一人说“删掉它吧”，另一人说“别，留着但缩减篇幅”，最终归属的是“缩减篇幅（shorten）”而不是“删掉（cut）”！',
          tip: '注意选项框里有没有一对近义干扰项（如 too expensive vs lack of funding），务必抓核心差异。'
        }
      ],
      traps: [
        {
          name: '先提后翻的决定陷阱',
          signal: 'I thought we\'d cut it, but actually...',
          example: '学生 A 说 "Let\'s drop the history section"，B 说 "No, the tutor loves it—let\'s just update the dates." 动作从 cut 变成了 revise/update。',
          counter: '双人决定题，必须听到最后一句达成一致才落笔！'
        },
        {
          name: '选项框高度抽象化',
          signal: '音频具体例子 → 选项抽象名词',
          example: '音频说 "half the links gave a 404 error and the charts were from 2004"，对应选项是 "outdated information"。',
          counter: '把音频里具体吐槽翻译成 4 字大白话（“数据过时”），再对照选项框秒配。'
        },
        {
          name: '多对少复用选项心理障碍',
          signal: 'You may choose any letter more than once',
          example: '很多考生选了两次 A 就不敢再选第三次 A，强行改错。',
          counter: '只要指令允许复用，完全按音频真实意思选，连续两题同字母在剑雅极其常见！'
        }
      ],
      signals: [
        { group: '题号切换信号', phrases: ['Moving on to...', 'What about...?', 'Then there\'s...', 'As for...'], meaning: '题号立刻 +1，强制切换注意力！' },
        { group: '保留与修改信号', phrases: ['keep it as it is', 'trim it down', 'scrap it completely', 'expand on'], meaning: 'Part 3 论文/PPT 修改动作配对核心高频词。' },
        { group: '情绪评价信号', phrases: ['a bit over-hyped', 'surprisingly practical', 'felt rushed'], meaning: '精准映射选项框里的褒贬态度！' }
      ],
      quickFormula: '读题专攻选项框，题干原词当路标；来不及找先记两字笔记，双人配对听拍板！'
    },
    lesson: {
      title: 'Part 3 纪录片剪辑定稿会（动作配对）',
      scenario: '场景：两名传媒学生逐一讨论 3 段校园纪录片素材最终如何处理（保留 / 删减 / 重拍 / 补加字幕）。',
      accentLabel: '美音双人讨论 · US',
      audioId: 'L5_lesson',
      lines: [
        {
          id: 'l5_1',
          speaker: 'Sam',
          voice: 'en-US-GuyNeural',
          text: 'Okay, let\'s decide what to do with each clip in our campus documentary. First up: the library roof drone footage.',
          zh: '好，咱们决定校园纪录片里每段素材怎么处理。第一段：图书馆楼顶无人机航拍。',
          tags: [{ phrase: 'library roof drone footage', type: 'anchor', note: '题号 1 原词出现' }]
        },
        {
          id: 'l5_2',
          speaker: 'Nora',
          voice: 'en-US-JennyNeural',
          text: 'The visuals are gorgeous, though forty seconds of slow panning drags a bit. We don\'t need to cut it entirely—just trim it down to fifteen seconds.',
          zh: '画面美极了，不过 40 秒慢摇有点拖沓。不用整段删掉——剪短到 15 秒就行。',
          tags: [
            { phrase: 'don\'t need to cut it entirely', type: 'trap', note: '排除“完全删除”' },
            { phrase: 'trim it down to fifteen seconds', type: 'answer', note: '对应选项：shorten the duration' }
          ]
        },
        {
          id: 'l5_3',
          speaker: 'Sam',
          voice: 'en-US-GuyNeural',
          text: 'Done. Next is the interview with the retiring chef. I know the kitchen fans were loud in the background—should we film him again?',
          zh: '搞定。下一个是即将退休的食堂大厨采访。我知道后厨排风扇声音很大——要重拍吗？',
          tags: [
            { phrase: 'interview with the retiring chef', type: 'anchor', note: '题号 2 锚定' },
            { phrase: 'film him again', type: 'trap', note: '提议重拍，看 Nora 同不同意' }
          ]
        },
        {
          id: 'l5_4',
          speaker: 'Nora',
          voice: 'en-US-JennyNeural',
          text: 'He left for Spain yesterday, so reshooting is impossible! Luckily his stories are gold—if we add on-screen captions, viewers won\'t miss a word.',
          zh: '他昨天就去西班牙了，根本没法重拍！好在他的故事太棒了——只要加上屏幕字幕，观众一个字也不会漏。',
          tags: [
            { phrase: 'reshooting is impossible', type: 'trap', note: '淘汰“重新拍摄”' },
            { phrase: 'add on-screen captions', type: 'answer', note: '对应选项：insert subtitles' }
          ]
        },
        {
          id: 'l5_5',
          speaker: 'Sam',
          voice: 'en-US-GuyNeural',
          text: 'Smart fix. And what about the sports hall sequence? I actually think the energy and sound are spot on already.',
          zh: '机智的补救。那体育馆那段呢？我觉得那段的活力和收音已经恰到好处了。',
          tags: [{ phrase: 'sports hall sequence', type: 'anchor', note: '题号 3 锚定' }]
        },
        {
          id: 'l5_6',
          speaker: 'Nora',
          voice: 'en-US-JennyNeural',
          text: 'Agreed—don\'t touch a single frame of that one.',
          zh: '同意——那一帧都别动。',
          tags: [{ phrase: 'don\'t touch a single frame', type: 'answer', note: '对应选项：leave unchanged' }]
        }
      ],
      walkthrough: [
        {
          step: '题号 1 · Drone footage',
          focusLineId: 'l5_2',
          questionSnippet: '选项池：A. remove completely  B. shorten the clip  C. record again  D. insert subtitles  E. leave unchanged',
          paraphrase: ['trim it down to 15 seconds', 'B. shorten the clip'],
          answer: 'B',
          analysis: '先排除 A（don\'t cut entirely），再锁定 trim it down = shorten（B）。'
        },
        {
          step: '题号 2 · Retiring chef interview',
          focusLineId: 'l5_4',
          questionSnippet: '大厨采访段如何处理？',
          paraphrase: ['add on-screen captions', 'D. insert subtitles'],
          answer: 'D',
          analysis: 'Sam 抛出干扰词 film him again（C），Nora 以去西班牙为由枪毙 C，提出 add captions = insert subtitles（D）！'
        },
        {
          step: '题号 3 · Sports hall sequence',
          focusLineId: 'l5_6',
          questionSnippet: '体育馆素材如何处理？',
          paraphrase: ['don\'t touch a single frame', 'E. leave unchanged'],
          answer: 'E',
          analysis: '两人高度一致，don\'t touch a single frame 完美同替 leave unchanged（E）。'
        }
      ]
    },
    practice: {
      title: 'Part 2 城市四家特色咖啡烘焙馆评价配对',
      scenario: '场景：美食电台主持人逐一介绍 4 家本地独立咖啡馆各自最突出的特色（选项多于题干，且每项仅用一次）。',
      accentLabel: '英音广播节目 · UK',
      instruction: 'What is the main attraction of each café? Choose FOUR answers from the box (A–F).',
      audioId: 'L5_practice',
      optionsBankTitle: '选项框 Features (A–F)',
      optionsBank: [
        { key: 'A', text: 'live evening music' },
        { key: 'B', text: 'ethically sourced rare beans' },
        { key: 'C', text: 'child-friendly play corner' },
        { key: 'D', text: 'restored historic interior' },
        { key: 'E', text: 'free barista training workshops' },
        { key: 'F', text: 'panoramic harbour views' }
      ],
      lines: [
        {
          id: 'l5_p1',
          speaker: 'Host',
          voice: 'en-GB-SoniaNeural',
          text: 'Let\'s start our coffee tour at Copper Kettle. Don\'t come expecting sea views—it\'s tucked in a narrow alley—but step inside and you\'ll marvel at the original 1890s Victorian tiles and oak counters lovingly brought back to life.',
          zh: '先从铜壶咖啡开始。别指望看海景——它藏在窄巷里——但走进去你会惊叹于被精心修复重生的 1890 年代维多利亚瓷砖与橡木吧台。',
          tags: [
            { phrase: 'Don\'t come expecting sea views', type: 'trap', note: '排除 F' },
            { phrase: 'original 1890s Victorian tiles ... brought back to life', type: 'answer', note: '同替 D. restored historic interior' }
          ]
        },
        {
          id: 'l5_p2',
          speaker: 'Host',
          voice: 'en-GB-SoniaNeural',
          text: 'Next up is Harbour Roast, perched on the fourth floor of the old granary. The beans are fairly standard, yet grabbing a window seat lets you gaze straight across the entire bay and watch ferries glide in.',
          zh: '下一家是海港烘焙，位于老粮仓四楼。咖啡豆算中规中矩，但抢个窗边位能俯瞰整个海湾、看渡轮驶入。',
          tags: [
            { phrase: 'beans are fairly standard', type: 'trap', note: '排除 B' },
            { phrase: 'gaze straight across the entire bay', type: 'answer', note: '同替 F. panoramic harbour views' }
          ]
        },
        {
          id: 'l5_p3',
          speaker: 'Host',
          voice: 'en-GB-SoniaNeural',
          text: 'Over on Elm Street, Bean Lab is heaven for serious coffee nerds. They partner directly with tiny highland farms in Colombia and Ethiopia to import micro-lots you simply won\'t taste anywhere else, paying growers well above market rates.',
          zh: '榆树街上的豆子实验室是硬核咖啡迷的天堂。他们直接与哥伦比亚和埃塞俄比亚的小型高地农场合作，高价直采别处根本喝不到的微批次稀有豆。',
          tags: [
            { phrase: 'micro-lots you simply won\'t taste anywhere else, paying growers well above market rates', type: 'answer', note: '同替 B. ethically sourced rare beans' }
          ]
        },
        {
          id: 'l5_p4',
          speaker: 'Host',
          voice: 'en-GB-SoniaNeural',
          text: 'Finally, Sunny Courtyard has become a magnet for young families. While they stopped hosting Friday jazz bands last winter, their enclosed wooden deck packed with picture books and soft blocks keeps toddlers happily busy while parents sip lattes.',
          zh: '最后，阳光庭院成了年轻家庭的磁铁。虽然他们去年冬天停掉了周五爵士乐队，但围合式木质露台里塞满绘本和软积木，让幼儿玩得开心、爸妈安心喝拿铁。',
          tags: [
            { phrase: 'stopped hosting Friday jazz bands', type: 'trap', note: '过去停办，排除 A' },
            { phrase: 'keeps toddlers happily busy', type: 'answer', note: '同替 C. child-friendly play corner' }
          ]
        }
      ],
      questions: [
        {
          id: 'L5_p1',
          num: 1,
          type: 'select',
          prompt: 'Copper Kettle',
          options: ['A', 'B', 'C', 'D', 'E', 'F'],
          answer: 'D',
          evidenceLineId: 'l5_p1',
          paraphrasePair: ['1890s Victorian tiles brought back to life', 'restored historic interior'],
          trapType: '否定排除 + 历史建筑同替',
          explanation: '一上来先排除海景（F），接着“1890年代维多利亚瓷砖修复重生”精准对应 D（修复的历史室内装潢）。'
        },
        {
          id: 'L5_p2',
          num: 2,
          type: 'select',
          prompt: 'Harbour Roast',
          options: ['A', 'B', 'C', 'D', 'E', 'F'],
          answer: 'F',
          evidenceLineId: 'l5_p2',
          paraphrasePair: ['gaze straight across the entire bay', 'panoramic harbour views'],
          trapType: '平庸否定干扰 + 全景同替',
          explanation: '先用 fairly standard 排除稀有豆（B），再用俯瞰整个海湾对应 panoramic harbour views（F）。'
        },
        {
          id: 'L5_p3',
          num: 3,
          type: 'select',
          prompt: 'Bean Lab',
          options: ['A', 'B', 'C', 'D', 'E', 'F'],
          answer: 'B',
          evidenceLineId: 'l5_p3',
          paraphrasePair: ['paying growers above market rates + micro-lots', 'ethically sourced rare beans'],
          trapType: '双特征拆分同替',
          explanation: '选项 B 包含两个核心点：ethically sourced（高价公平直采）+ rare beans（别处喝不到的微批次），音频用两句话分别呼应！'
        },
        {
          id: 'L5_p4',
          num: 4,
          type: 'select',
          prompt: 'Sunny Courtyard',
          options: ['A', 'B', 'C', 'D', 'E', 'F'],
          answer: 'C',
          evidenceLineId: 'l5_p4',
          paraphrasePair: ['picture books & soft blocks keeps toddlers busy', 'child-friendly play corner'],
          trapType: '已停办活动干扰',
          explanation: 'Friday jazz bands 被 stopped hosting 排除（不选 A），绘本与积木让幼儿开心玩耍对应 C。'
        }
      ]
    },
    transfer: {
      intro: '配对题另一大考法是「可复用三选多（A/B/C 可重复选，例如：男生负责 / 女生负责 / 两人合做）」！下面直接实测这种高频变式！',
      mutationCompare: [
        {
          badge: '多选少（7选4）',
          badgeClass: 'mut-var',
          quote: '选项框 A–G 不可复用，每次选掉就少一个。',
          change: '读题专攻选项框差异',
          why: '用完的选项可以轻划掉，越做到后面范围越小！'
        },
        {
          badge: '变式 A · 少配多可复用（3配5）',
          badgeClass: 'mut-false',
          quote: 'A. Only Mark  B. Only Lucy  C. Both Mark and Lucy',
          change: '可重复选择，常连续出现相同答案',
          why: '绝不能靠“A还没选过”来猜！必须听清每件事到底谁干、谁赞成。'
        },
        {
          badge: '变式 B · 时间段归类',
          badgeClass: 'mut-ng',
          quote: 'A. Completed  B. In progress  C. Not started yet',
          change: '考动词时态（have finished / currently / haven\'t even...）',
          why: '耳朵像雷达一样只锁动词时态即可秒杀！'
        }
      ],
      variants: [
        {
          id: 'L5_t1',
          badge: '变式实战 1 · 可复用三选一（分工归属）',
          title: '小组实验任务分工核对',
          scenario: '两名同学确认实验报告中“文献综述”与“图表制作”各自归谁负责',
          accentLabel: '澳音双人对话 · AU',
          audioId: 'L5_t1',
          instruction: 'Choose A (Leo only), B (Hannah only), or C (Both Leo and Hannah).',
          lines: [
            { id: 'l5t1_1', speaker: 'Leo', voice: 'en-AU-WilliamNeural', text: 'For the statistical charts, I know you originally offered to build them, Hannah, but since I\'ve got R-Studio set up, why don\'t I handle the raw plots and you join me on Friday to polish the colour layout together?', zh: '至于统计图表，Hannah 我知道你最初主动提出你来做，但既然我装了 R-Studio，不如我先跑原始图，周五你跟我一起润色配色排版？', tags: [{ phrase: 'originally offered', type: 'trap', note: '最初分工已变动' }, { phrase: 'I handle ... and you join me ... together', type: 'answer', note: '两人合做 = C！' }] },
            { id: 'l5t1_2', speaker: 'Hannah', voice: 'en-AU-NatashaNeural', text: 'Deal! That\'s way faster than either of us doing it solo.', zh: '成交！这比咱俩谁单干都快多了。', tags: [{ phrase: 'Deal!', type: 'anchor', note: '正式拍板两人合作' }] }
          ],
          type: 'radio',
          prompt: 'Who will work on the statistical charts?',
          options: [
            'A. Leo only',
            'B. Hannah only',
            'C. Both Leo and Hannah'
          ],
          answer: 'C',
          evidenceLineId: 'l5t1_1',
          paraphrasePair: ['I handle raw plots + you join me together', 'C. Both Leo and Hannah'],
          trapType: '分工二次协商陷阱',
          explanation: '最初是 Hannah 提议单干（排除 B），接着 Leo 看似接手（易误选 A），但后半句邀请 Hannah 周五一起完善且 Hannah 答应 Deal，最终是 Both（C）！'
        }
      ],
      paraphraseChain: [
        { coreMeaning: '保留原样', expressions: ['leave unchanged', 'keep as it is', 'don\'t touch a frame', 'retain'] },
        { coreMeaning: '精简缩短', expressions: ['shorten', 'trim down', 'condense', 'cut back on length'] },
        { coreMeaning: '彻底删除', expressions: ['remove completely', 'scrap', 'drop', 'omit entirely'] },
        { coreMeaning: '过时 / 需更新', expressions: ['outdated', 'needs updating', 'no longer current', 'obsolete'] }
      ],
      examinerChallenge: {
        prompt: '【考官思维反推】配对题进行到第 23 题时，你发现自己完全走神没听到第 22 题的答案，此时音频正好说出 "Now, turning to the third case study..."，最正确的考场操作是什么？',
        options: [
          '立刻停下来回忆刚才那句，想出第 22 题再听第 23 题。',
          '立刻放弃纠结第 22 题，把笔尖瞬间跳到第 23 题抓定位，最后检查时再凭排除法补蒙 22 题。',
          '把剩下的 23–25 题都顺延写错一格。'
        ],
        correctIndex: 1,
        explanation: '配对题是典型的“多米诺骨牌题”：纠结 1 题 3 秒钟就会连丢 3 题！立刻用题号锚点重置跳到第 23 题，止损才能稳拿高分。'
      },
      checklist: [
        '读题 80% 的时间花在右侧选项框，标出核心词与褒贬极性。',
        '审清是否允许字母重复使用（more than once）。',
        '听音紧盯左侧题号原词切换，绝不在上一题停留超过 1 秒。',
        '来不及找字母时先在题号旁速记 2 个汉字评价，播完再精准匹配。'
      ]
    }
  },

  /* ==================== L6: 句子完成与简答题 ==================== */
  {
    id: 'L6',
    code: 'L6',
    name: '句填与简答题',
    enName: 'Sentence Completion & Short-Answer Questions',
    parts: 'Part 2, Part 3 & Part 4',
    difficulty: '中等偏上 · 极考句式重组与同替',
    weight: '占比约 8%–12%',
    tagline: '疑问词锁定核心 + 主动被动翻转 + 因果关系抓取',
    accent: '美音 US / 英音 UK',
    eli5: {
      title: '句填与简答最爱玩“倒装魔术”——把答案偷偷藏在定位词前面！',
      analogy: '题干写“木桥塌了是因为____”，录音偏偏说“____冲垮了木桥”！答案其实在整句话一开头就蹦出来了。读题先圈疑问词和“因为/为了/防止”这种逻辑连词，耳朵随时保持 3 秒回放记忆，填完默读一遍确认语法顺嘴！',
      miniRule: '一句话口诀：圈疑问词防答偏，防答案先于锚点出现，砍掉废词守字数！'
    },
    playbook: {
      coreLogic: '相比表格填空，句子完成与简答题的句式更长、**主被动翻转与因果倒置**最频繁！例如题干写 "The bridge collapsed because of ____"，而音频说 "____ caused the entire structure to fail"。你必须在读题时把整句话拆成「主干逻辑关系（因果/条件/目的/对比）」，才能在音频倒装句里一把抓出原词！',
      steps: [
        {
          num: 1,
          title: '简答题先圈疑问词（What / Who / Where / How many / Why）',
          action: '问 Who 必答人物/身份；问 What material 必答材质；问 Which two factors 必须写满两项且遵守字数限制！',
          tip: '绝不要把问句里的主语抄进答案里（问 What caused the delay? 答 fog，不要写 fog caused it）。'
        },
        {
          num: 2,
          title: '句子完成题先划“逻辑连词”',
          action: '圈出句子里的 because of / in order to / prevents... from / compared with，提前在脑中预演音频可能用的“反向表达”（比如 cause ↔ result from）。',
          tip: '句填答案填回去后，整句话必须在语法上完全通顺（单复数、动词 -ing、介词搭配零冲突）！'
        },
        {
          num: 3,
          title: '预判高频学术同替动词',
          action: '音频极少照念题干动词：prevent → stop/block；encourage → motivate/prompt；discover → uncover/detect；reduce → cut/minimise。',
          tip: '锁定空格紧挨着的那 1 个关键限定词，等它换马甲出现时立刻抓空！'
        },
        {
          num: 4,
          title: '回读全句做语法安检',
          action: '填完后默读一遍完整句子：冠词 a/an 后的词是否单数？to 后是不是动词原形？by 后是不是名词或动名词？',
          tip: '只要语法读起来别扭，90% 是漏了复数 -s 或抄多了冠词！'
        }
      ],
      traps: [
        {
          name: '因果倒置陷阱（Cause ↔ Effect Flip）',
          signal: 'because of ↔ led to / triggered',
          example: '题干："Coral bleaching increased due to rising ____." 音频："Higher ocean acidity triggered widespread coral bleaching."（答案藏在主语里！）',
          counter: '音频常常把“原因”放句首当主语，千万别等听到 because 才竖耳朵！'
        },
        {
          name: '答案前置陷阱（Answer Before Anchor）',
          signal: '被动变主动',
          example: '题干："The sculpture was donated by a local ____." 音频："A retired banker generously gifted the bronze statue to the town."',
          counter: '听到相关主题句时要保持短期工作记忆（3–5 秒回放），不要只记锚点后面的词！'
        },
        {
          name: '简答题超字数陷阱',
          signal: 'NO MORE THAN TWO WORDS',
          example: '问 "What two items must hikers pack?" 写 "a map and a torch"（5词超标！）→ 正确拆分两空分别写 map / torch。',
          counter: '去掉多余冠词 a / an / the 和修饰废话，只保留最核心实词！'
        }
      ],
      signals: [
        { group: '因果倒装组', phrases: ['triggered by', 'stems from', 'gives rise to', 'accounts for'], meaning: '题干 due to / because of 的高频马甲！' },
        { group: '目的与功能组', phrases: ['designed to', 'serves to', 'enables... to', 'prevents... from'], meaning: '精准锁定工具/机制类句填空格。' },
        { group: '对比与例外组', phrases: ['unlike', 'whereas', 'apart from', 'rather than'], meaning: '区分两个对象的专属特征，避免填反！' }
      ],
      quickFormula: '圈疑问词划逻辑，防因果倒置答案前置；回读全句查语法，砍掉废词守字数！'
    },
    lesson: {
      title: 'Part 4 海洋生物微课：章鱼的伪装与神经机制',
      scenario: '场景：海洋生物学家讲解章鱼如何实现毫秒级变色伪装以及科学家据此开发的仿生材料。',
      accentLabel: '美音学术讲座 · US',
      audioId: 'L6_lesson',
      lines: [
        {
          id: 'l6_1',
          speaker: 'Biologist',
          voice: 'en-US-JennyNeural',
          text: 'Octopuses can match a rocky seabed in under a second, even though—remarkably—their eyes are completely colour-blind.',
          zh: '章鱼能在不到一秒内模拟岩石海床，尽管令人惊奇的是它们的眼睛其实是完全色盲的。',
          tags: [{ phrase: 'colour-blind', type: 'anchor', note: '铺垫对比背景' }]
        },
        {
          id: 'l6_2',
          speaker: 'Biologist',
          voice: 'en-US-JennyNeural',
          text: 'How do they manage it? Rather than relying solely on their eyes, tiny light-sensitive proteins scattered across their skin detect shifting wavelengths directly.',
          zh: '它们怎么做到的？它们并非只靠眼睛，而是靠分布在皮肤上的微小感光蛋白直接侦测变化的光波。',
          tags: [
            { phrase: 'Rather than relying solely on their eyes', type: 'trap', note: '排除 eyes' },
            { phrase: 'skin', type: 'answer', note: '答案前置在句子前半段：皮肤感光！' }
          ]
        },
        {
          id: 'l6_3',
          speaker: 'Biologist',
          voice: 'en-US-JennyNeural',
          text: 'Inspired by these pigment sacs, materials engineers have created flexible synthetic sheets that alter both colour and texture. Military designers initially funded the work, yet medical researchers now expect the biggest impact to be in wearable sensors that monitor patient stress.',
          zh: '受这些色素囊启发，材料工程师制造出了能同时改变颜色和纹理的柔性合成薄膜。最初是军方出资资助研究，但医学研究者如今预计最大影响将体现在监测患者压力的可穿戴传感器上。',
          tags: [
            { phrase: 'colour and texture', type: 'answer', note: '两项物理特性之一：texture' },
            { phrase: 'Military designers initially funded', type: 'trap', note: '最初资助方，非“预计最大影响领域”' },
            { phrase: 'wearable sensors', type: 'answer', note: '最大未来应用场景' }
          ]
        }
      ],
      walkthrough: [
        {
          step: '考点 1 · 排除否定项 + 定位感官部位',
          focusLineId: 'l6_2',
          questionSnippet: 'Because octopuses are colour-blind, they sense surrounding light using proteins located in their ________.',
          paraphrase: ['light-sensitive proteins scattered across their skin', 'proteins located in their ____'],
          answer: 'skin',
          analysis: 'Rather than 排除了 eyes；scattered across 同义替换为 located in，精准抓出单数不可数名词 skin。'
        },
        {
          step: '考点 2 · 并列特征抓缺失项',
          focusLineId: 'l6_3',
          questionSnippet: 'New octopus-inspired synthetic sheets are able to change colour as well as ________.',
          paraphrase: ['alter both colour and texture', 'change colour as well as ____'],
          answer: 'texture',
          analysis: 'alter = change，both A and B = A as well as B，直接填出缺失项 texture！'
        },
        {
          step: '考点 3 · 简答题排除“最初背景”',
          focusLineId: 'l6_3',
          questionSnippet: 'In which type of medical device do researchers expect the material to have the greatest impact? (NO MORE THAN TWO WORDS)',
          paraphrase: ['biggest impact to be in wearable sensors', 'greatest impact'],
          answer: 'wearable sensors',
          analysis: 'Military 是最初资助者（initially），不是医学设备；biggest impact = greatest impact，严格两词：wearable sensors。'
        }
      ]
    },
    practice: {
      title: 'Part 4 建筑生态讲座：沙漠白蚁丘的被动制冷智慧',
      scenario: '场景：建筑教授解析非洲白蚁丘如何在酷热沙漠中不用空调维持恒温，以及如何启发津巴布韦的东门中心大楼。',
      accentLabel: '英音学术讲座 · UK',
      instruction: 'Complete the sentences & answer the questions. Write NO MORE THAN TWO WORDS for each answer.',
      audioId: 'L6_practice',
      lines: [
        {
          id: 'l6_p1',
          speaker: 'Professor',
          voice: 'en-GB-RyanNeural',
          text: 'Across southern Africa, termite mounds tower up to five metres high, yet inside the nest the temperature stays remarkably steady at 30 degrees, even when desert air swings from freezing to 40 degrees.',
          zh: '在非洲南部，白蚁丘高达五米，但即使沙漠气温从冰点飙升到 40 度，巢穴内部温度仍惊人地稳定在 30 度。',
          tags: [{ phrase: 'stays remarkably steady', type: 'anchor', note: '恒温背景引入' }]
        },
        {
          id: 'l6_p2',
          speaker: 'Professor',
          voice: 'en-GB-RyanNeural',
          text: 'Many textbooks claim termites maintain this stable climate for their own comfort, but actually they do it to farm a delicate fungus that serves as their main food source.',
          zh: '许多教科书称白蚁维持恒温是为了自己舒服，但实际上它们是为了培育一种作为主要食物来源的娇嫩真菌。',
          tags: [
            { phrase: 'for their own comfort', type: 'trap', note: '教科书误解' },
            { phrase: 'fungus', type: 'answer', note: '真正恒温目的：培育真菌！' }
          ]
        },
        {
          id: 'l6_p3',
          speaker: 'Professor',
          voice: 'en-GB-RyanNeural',
          text: 'To achieve passive cooling, termites constantly open and close tiny vents along the outer walls, allowing stale warm air to escape while drawing cool air up from deep underground.',
          zh: '为实现被动制冷，白蚁不断开关外壁上的微小通风孔，让污浊热空气排出，同时从地下深处抽吸冷空气。',
          tags: [{ phrase: 'vents', type: 'answer', note: '关键结构词：vents' }]
        },
        {
          id: 'l6_p4',
          speaker: 'Professor',
          voice: 'en-GB-RyanNeural',
          text: 'Architect Mick Pearce copied this principle in Harare\'s Eastgate Centre. By using thick concrete slabs that absorb daytime heat and flushing them with cool night air, the complex consumes roughly ten percent of the energy of a conventional office block—saving owners millions in electricity bills.',
          zh: '建筑师 Mick Pearce 在哈拉雷东门中心复制了这一原理。通过厚混凝土板白天吸热并在夜间引入凉风冲刷，大楼能耗仅为传统办公楼的约 10%，为业主省下数百万电费。',
          tags: [
            { phrase: 'thick concrete slabs', type: 'answer', note: '白天吸热建筑材料' },
            { phrase: 'ten percent of the energy', type: 'anchor', note: '节能 90% 背景' }
          ]
        }
      ],
      questions: [
        {
          id: 'L6_p1',
          num: 1,
          type: 'text',
          maxWords: 2,
          prompt: 'Termites strictly regulate nest temperatures primarily to grow a type of __________ for food.',
          answer: 'fungus',
          acceptedAnswers: ['fungus', 'delicate fungus'],
          evidenceLineId: 'l6_p2',
          paraphrasePair: ['farm a delicate fungus', 'grow a type of ____'],
          trapType: '大众误解反转（Many textbooks claim... actually...）',
          explanation: '排除 comfort（教科书误解），动词 farm 同义替换为 grow，核心名词是 fungus（写 delicate fungus 亦不超过两词）。'
        },
        {
          id: 'L6_p2',
          num: 2,
          type: 'text',
          maxWords: 2,
          prompt: 'Airflow inside the mound is controlled by repeatedly opening and sealing small __________ in the walls.',
          answer: 'vents',
          acceptedAnswers: ['vents'],
          evidenceLineId: 'l6_p3',
          paraphrasePair: ['constantly open and close tiny vents', 'repeatedly opening and sealing small ____'],
          trapType: '复数名词 + 同替定位',
          explanation: 'constantly = repeatedly，close = sealing，tiny = small，空前无冠词，必须填复数 vents！'
        },
        {
          id: 'L6_p3',
          num: 3,
          type: 'text',
          maxWords: 2,
          prompt: 'What building material absorbs daytime heat inside Harare\'s Eastgate Centre? (Short Answer)',
          answer: 'concrete slabs',
          acceptedAnswers: ['concrete', 'concrete slabs'],
          evidenceLineId: 'l6_p4',
          paraphrasePair: ['thick concrete slabs that absorb daytime heat', 'What building material absorbs daytime heat'],
          trapType: '简答题砍废词守字数',
          explanation: '原文是 thick concrete slabs（3 个词），超过 NO MORE THAN TWO WORDS！砍掉形容词 thick，填 concrete slabs 或 concrete 均精准得分。'
        }
      ]
    },
    transfer: {
      intro: '句填与简答题最杀人的变式是「答案出现在定位词之前（答案前置）」！来亲手破解一道主动被动大翻转的变式题。',
      mutationCompare: [
        {
          badge: '常规语序',
          badgeClass: 'mut-var',
          quote: '"The machine cools air using ____." ← 音频："It cools air by passing it over ice."',
          change: '锚点在前，答案在后',
          why: '顺耳朵听就能抓到。'
        },
        {
          badge: '变式 A · 主被动倒装（答案前置）',
          badgeClass: 'mut-false',
          quote: '题干："Early maps were damaged by ____." ← 音频："Humidity ruined most early coastal maps."',
          change: '答案 Humidity 在整句话第一个词就念完了！',
          why: '一定要提前根据题干意思，对“破坏因素”保持全局警觉，绝不等听到 damaged 才开机！'
        },
        {
          badge: '变式 B · 简答字数精简',
          badgeClass: 'mut-ng',
          quote: '问 "What caused the delay?"（限制 2 词）← 音频："A sudden violent hailstorm delayed flights."',
          change: '音频 4 词名词短语 → 砍修饰词',
          why: '只留核心名词 hailstorm（或 sudden hailstorm），绝不超字数！'
        }
      ],
      variants: [
        {
          id: 'L6_t1',
          badge: '变式实战 1 · 答案前置主被动翻转（Part 4）',
          title: '古埃及莎草纸卷轴保存之谜',
          scenario: '考古学家解释是什么环境因素让沙漠洞穴里的古卷轴保存千年',
          accentLabel: '澳音讲座 · AU',
          audioId: 'L6_t1',
          instruction: 'Write ONE WORD ONLY.',
          lines: [
            { id: 'l6t1_1', speaker: 'Archaeologist', voice: 'en-AU-NatashaNeural', text: 'In damp coastal cities like Alexandria, ink faded and fibres rotted within a century. Remarkably, constant dryness inside sealed limestone caves preserved thousands of fragile papyrus scrolls virtually intact.', zh: '在亚历山大港等潮湿海滨城市，墨水褪色、纤维百年内腐烂。令人惊叹的是，密封石灰岩洞穴中持续的干燥让数千卷脆弱的莎草纸卷轴几乎完好无损地保存了下来。', tags: [{ phrase: 'damp', type: 'trap', note: '导致腐烂的反面因素' }, { phrase: 'dryness', type: 'answer', note: '答案在定位词 preserved 之前就念出来了！' }] }
          ],
          type: 'text',
          maxWords: 1,
          prompt: 'Thousands of fragile papyrus scrolls survived intact inside caves primarily due to constant __________.',
          answer: 'dryness',
          acceptedAnswers: ['dryness'],
          evidenceLineId: 'l6t1_1',
          paraphrasePair: ['constant dryness ... preserved scrolls intact', 'survived intact ... due to constant ____'],
          trapType: '答案前置（主被动因果翻转）',
          explanation: '高频高难套路！题干把原因放句尾（due to constant ____），但音频把 constant dryness 放在了主语位置、早于 preserved 和 papyrus scrolls 出现！'
        }
      ],
      paraphraseChain: [
        { coreMeaning: '因为 / 导致', expressions: ['due to', 'because of', 'triggered by', 'stems from', 'resulted in'] },
        { coreMeaning: '阻止 / 消除', expressions: ['prevent', 'eliminate', 'block', 'guard against', 'keep out'] },
        { coreMeaning: '培育 / 生产', expressions: ['farm', 'cultivate', 'grow', 'produce', 'generate'] },
        { coreMeaning: '完好保存', expressions: ['preserved intact', 'survived undamaged', 'remained well-kept'] }
      ],
      examinerChallenge: {
        prompt: '【考官思维反推】简答题限制 NO MORE THAN TWO WORDS，问 "Which animal inspired the bullet train\'s nose design?"，音频说 "Engineers modelled the nose cone on the streamlined beak of the Japanese kingfisher." 怎么写最稳？',
        options: [
          'the Japanese kingfisher（3词）',
          'Japanese kingfisher 或 kingfisher（1–2词且精准回答 Which animal）',
          'streamlined beak（答成了身体部位而不是动物本身）'
        ],
        correctIndex: 1,
        explanation: '一要严格盯住疑问词 Which animal（问动物，不问部位 beak）；二要严守 NO MORE THAN TWO WORDS（砍掉冠词 the），写 kingfisher 或 Japanese kingfisher 满分！'
      },
      checklist: [
        '简答题必圈疑问词（What / Who / Which），确保答非所问率为 0%。',
        '句填题必划因果/目的/对比连词，提前防备“答案先于定位词念出”。',
        '填完后整句默读一遍，验证语法、单复数和字数上限。',
        '遇到超过字数的长名词短语，果断砍掉冠词与次要形容词，保住核心名词！'
      ]
    }
  }
];
