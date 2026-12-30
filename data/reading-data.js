/* IELTS Decode · 雅思阅读 7 大题型完整题库（大白话秒懂 · 要领 · 精讲 · 实战 · 举一反三） */
window.IELTS_READING_TYPES = [
  /* ==================== R1: 判断题 T/F/NG & Y/N/NG ==================== */
  {
    id: 'R1',
    code: 'R1',
    name: '判断题',
    enName: 'True / False / Not Given & Yes / No / Not Given',
    orderRule: '顺序出题（定位极其友好）',
    orderType: 'ordered',
    difficulty: '高频第一拦路虎 · 极易混 F 与 NG',
    weight: '几乎每套必考 10–14 题',
    tagline: '定位词找句 + 考点词判真假 + 绝不脑补常识',
    eli5: {
      title: '把雅思阅读考官当成一位“超死板的法庭书记员”',
      analogy: '你只能看卷宗（原文）白纸黑字写下的话来判案：原文用换种说法讲了同一件事 = TRUE；原文能直接当场打脸、推翻题干 = FALSE；原文根本没提、没做对比，哪怕现实生活里地球人都知道它是对的 = NOT GIVEN！',
      miniRule: '一句话口诀：能打脸才选 FALSE，猜不着就选 NOT GIVEN！'
    },
    playbook: {
      coreLogic: '判断题 100% 遵循「顺序原则」（第 2 题一定夹在第 1 题和第 3 题之间）。它真正考的不是翻译整段，而是精准区分每道题里的「定位词（帮你找位置）」与「考点词（决定对错的那 1–2 个词：比较级、绝对词、因果、时间、数字）」。',
      decisionTree: [
        {
          type: 'true',
          title: '✅ TRUE / YES（一致）',
          desc: '题干意思与原文定位句完全吻合，通常通过「同义替换」或「归纳概括」呈现。',
          rule: '判别：把题干核心词换成原文对应表达，逻辑严丝合缝，没有夸大也没有缩小。'
        },
        {
          type: 'false',
          title: '❌ FALSE / NO（直接打脸）',
          desc: '原文与题干存在明确的「逻辑冲突」：反义词、时间/数字不符、因果倒置、或者原文说 some/sometimes 而题干硬写成 all/only/always。',
          rule: '判别：你必须能在原文指着某几个字说“你看，原文明确说了相反的！”'
        },
        {
          type: 'ng',
          title: '❓ NOT GIVEN（未提及 / 无法推）',
          desc: '原文压根没提该细节，或者原文分别提了 A 和 B 却根本没比较谁更高、谁更早、谁导致了谁。',
          rule: '判别：既不能证明它对，也没法用原文直接打脸，千万别用自己脑子里的常识补剧情！'
        }
      ],
      steps: [
        {
          num: 1,
          title: '先看清写 TRUE/FALSE 还是 YES/NO',
          action: 'T/F/NG 针对客观事实，Y/N/NG 针对作者观点，机考/纸考写混格式直接 0 分！',
          tip: '解题方法完全一样，唯独 Y/N/NG 要格外留心作者是不是在转述“别人”的观点（critics argue...）。'
        },
        {
          num: 2,
          title: '把题干一刀切两半：定位词 + 考点词',
          action: '「定位词」选不容易被替换的词（大写人名/地名/年代/数字/专有名词）去原文找句子；「考点词」圈出比较级（more/better）、绝对词（only/all/never）、因果词（because/led to）和动词态度。',
          tip: '如果一道题定位词怎么也找不到，先跳过做下一题——利用顺序原则把它卡在两题中间，它就大概率藏在那几行里（或直接是 NOT GIVEN）！'
        },
        {
          num: 3,
          title: '用“能否打脸测试”秒分 FALSE 与 NOT GIVEN',
          action: '定位到原文句后问自己：如果我把题干改成反义句，原文支持吗？支持 = 原题干是 FALSE；如果正着说、反着说原文都没提 = 果断选 NOT GIVEN！',
          tip: '例：原文说“A 比去年销量涨了”，题干说“A 比 B 卖得好”→ 原文没提 B，正反都推不出 = NOT GIVEN！'
        },
        {
          num: 4,
          title: '严查极端限定词（80% FALSE 制造机）',
          action: '题干一旦出现 only / solely / all / every / never / always / completely / first，立刻警觉：原文只要出现 mainly / most / some / one of the factors，直接判 FALSE！',
          tip: '但也别见 only 就闭眼选 FALSE！偶尔原文真说了 exclusively / unique to，那它就是 TRUE，务必回文核对 3 秒。'
        }
      ],
      traps: [
        {
          name: '无中生有“强行比较”陷阱',
          signal: 'more ... than / faster / better / the most',
          example: '原文："Solar panels became affordable in 2015, and wind turbines also expanded rapidly." 题干："Solar panels grew faster than wind turbines."',
          counter: '两样东西原文都提了，但根本没比谁更快！没比较 = NOT GIVEN，绝不是 FALSE！'
        },
        {
          name: '以偏概全 / 偷换绝对词陷阱',
          signal: 'only / exclusively / completely / all',
          example: '原文："Temperature was a major factor in the collapse." 题干："Temperature was the sole cause of the collapse."',
          counter: 'a major factor（主要原因之一）≠ sole cause（唯一原因），明确缩小/绝对化 = FALSE！'
        },
        {
          name: '常识脑补陷阱（Common Sense Trap）',
          signal: '现实生活里看起来很合理',
          example: '原文："The cafe banned laptops on weekends." 题干："The laptop ban increased weekend profits."',
          counter: '现实里翻台率高可能确实多赚钱，但原文只要没提利润 profits，统统 NOT GIVEN！'
        }
      ],
      signals: [
        { group: '高危绝对词（警惕 FALSE）', phrases: ['only', 'solely', 'exclusively', 'all', 'never', 'impossible'], meaning: '一旦原文只是 some / partly / mainly，立刻打脸判 FALSE！' },
        { group: '比较关系词（警惕 NG）', phrases: ['more than', 'superior to', 'faster than', 'the largest'], meaning: '先查原文到底有没有把两者拉在一起比较！' },
        { group: '因果关系词', phrases: ['caused by', 'as a result of', 'led to', 'prevented'], meaning: '原文若只是“同时发生（A and B）”而非因果，常为 NG 或 FALSE。' }
      ],
      quickFormula: '定位词找句，考点词判案；能打脸才选 FALSE，没提没比别脑补，直接 NOT GIVEN！'
    },
    lesson: {
      title: 'The Unexpected Return of Pneumatic Tubes',
      topic: '科技与建筑史 · Technology History',
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R1_l_s1', text: 'In the late nineteenth century, underground networks of pressurised air tubes carried letters and telegrams across London, Paris, and New York at speeds rivaling early automobiles.' },
            { id: 'R1_l_s2', text: 'Although email and smartphones eventually made city-wide mail tubes obsolete, the underlying technology never truly vanished.' },
            { id: 'R1_l_s3', text: 'Today, thousands of modern hospitals rely on computer-guided pneumatic tubes to send blood samples and urgent medication between wards in under two minutes.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R1_l_s4', text: 'Hospital administrators note that installing these networks is expensive upfront, yet the system pays for itself by freeing nurses from walking kilometres down corridors every shift.' },
            { id: 'R1_l_s5', text: 'Surprisingly, designers have even adapted sealed capsules with shock-absorbing cushions so delicate laboratory flasks arrive undamaged.' },
            { id: 'R1_l_s6', text: 'Several European logistics firms are now testing wider underground tunnels for residential parcel delivery, though commercial rollout remains in the prototype stage.' }
          ]
        }
      ],
      walkthrough: [
        {
          step: '精讲 1 · 完美同义替换（TRUE）',
          question: 'Modern hospitals use pneumatic tubes to transport urgent medical items rapidly between departments.',
          answer: 'TRUE',
          evidenceSentenceIds: ['R1_l_s3'],
          paraphrase: ['blood samples and urgent medication ... in under two minutes', 'urgent medical items rapidly'],
          analysis: '用 Modern hospitals 定位到 A 段第 3 句：send = transport，blood samples and urgent medication = urgent medical items，wards = departments，under two minutes = rapidly，逻辑 100% 吻合！',
          whyNotOther: '全部核心信息在原文均有明确对应，没有夸大或遗漏。'
        },
        {
          step: '精讲 2 · 直接打脸反义（FALSE）',
          question: 'Installing pneumatic tube systems in hospitals requires very little initial financial investment.',
          answer: 'FALSE',
          evidenceSentenceIds: ['R1_l_s4'],
          paraphrase: ['expensive upfront', 'very little initial financial investment（反义打脸！）'],
          analysis: '定位到 B 段第 1 句：原文明确写 installing these networks is expensive upfront（前期安装昂贵），题干却说 requires very little initial investment（几乎不需要前期投入），直接正面打脸！',
          whyNotOther: '为什么不是 NOT GIVEN？因为原文白纸黑字说了 expensive upfront，可直接反驳题干！'
        },
        {
          step: '精讲 3 · 隐蔽未比较（NOT GIVEN）',
          question: 'European residential parcel tunnels will be cheaper to maintain than hospital tube systems.',
          answer: 'NOT GIVEN',
          evidenceSentenceIds: ['R1_l_s6'],
          paraphrase: ['testing wider underground tunnels ... prototype stage', 'cheaper to maintain than hospital systems（原文压根没比！）'],
          analysis: '定位到 B 段末句：原文确实提到了 European logistics firms 正在测试包裹隧道，也提了 hospital systems，但全文只字未提两者的维护费用（maintain cost）谁更便宜！',
          whyNotOther: '为什么不是 FALSE？原文没有说“它更贵”，我们既不能证明更便宜也不能证明更贵，就是典型的强行比较 NG！'
        }
      ]
    },
    practice: {
      title: 'Why Ancient Sailors Navigated Without Compasses',
      topic: '航海与人类学 · Maritime Anthropology',
      timeMinutes: 6,
      instruction: 'Do the following statements agree with the information in the passage? Choose TRUE, FALSE, or NOT GIVEN.',
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R1_p_s1', text: 'Long before magnetic compasses reached the Pacific, Polynesian wayfinders crossed thousands of kilometres of open ocean in double-hulled wooden canoes.' },
            { id: 'R1_p_s2', text: 'Rather than relying on written charts, apprentices spent decades memorising star paths—learning exactly where over 150 stars rose and set along the horizon.' },
            { id: 'R1_p_s3', text: 'When heavy clouds hid the night sky, navigators shifted their attention to ocean swells, feeling subtle changes in how waves bounced off distant invisible islands.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R1_p_s4', text: 'In the mid-twentieth century, some Western historians argued that Polynesian settlement of remote islands must have happened purely by accidental drift during storms.' },
            { id: 'R1_p_s5', text: 'To challenge this view, the Polynesian Voyaging Society built the traditional canoe Hokulea in 1976 and sailed from Hawaii to Tahiti using zero modern instruments.' },
            { id: 'R1_p_s6', text: 'Guided by Micronesian master navigator Mau Piailug, the crew reached Tahiti accurately after thirty-one days, sparking a cultural revival of non-instrument navigation across the Pacific.' }
          ]
        }
      ],
      questions: [
        {
          id: 'R1_p1',
          num: 1,
          type: 'tfng',
          prompt: 'Polynesian apprentice navigators studied detailed paper star maps during their training.',
          answer: 'FALSE',
          evidenceSentenceIds: ['R1_p_s2'],
          paraphrasePair: ['Rather than relying on written charts, apprentices spent decades memorising', 'studied detailed paper star maps（反义打脸）'],
          trapType: '否定转折打脸（Rather than...）',
          hint: '用 apprentices 定位到 A 段第 2 句，重点看句首的 Rather than！',
          explanation: '原文明确写 Rather than relying on written charts（并不依赖书面星图），而是靠几十年死记硬背，因此直接推翻题干，选 FALSE！'
        },
        {
          id: 'R1_p2',
          num: 2,
          type: 'tfng',
          prompt: 'When clouds blocked the stars, navigators could still judge direction by sensing ocean wave patterns.',
          answer: 'TRUE',
          evidenceSentenceIds: ['R1_p_s3'],
          paraphrasePair: ['shifted attention to ocean swells, feeling subtle changes in waves', 'judge direction by sensing ocean wave patterns'],
          trapType: '精准同义替换',
          hint: '盯住 clouds 定位到 A 段第 3 句，核对 ocean swells 和 waves 的同替。',
          explanation: 'hid the night sky = blocked the stars；feeling subtle changes in ocean swells = sensing ocean wave patterns，完全一致，选 TRUE。'
        },
        {
          id: 'R1_p3',
          num: 3,
          type: 'tfng',
          prompt: 'Mau Piailug was the youngest navigator to complete the 1976 voyage on the Hokulea.',
          answer: 'NOT GIVEN',
          evidenceSentenceIds: ['R1_p_s6'],
          paraphrasePair: ['Micronesian master navigator Mau Piailug', 'the youngest navigator（原文未提年龄对比！）'],
          trapType: '最高级无中生有（年龄未提及）',
          hint: '用人名 Mau Piailug 定位 B 段末句，检查原文提没提他的年龄或“最年轻”。',
          explanation: '原文只称 Mau Piailug 是 master navigator（大师级领航员），全文根本没提他的年龄，也没跟船员比谁最年轻，属于典型最高级 NOT GIVEN！'
        },
        {
          id: 'R1_p4',
          num: 4,
          type: 'tfng',
          prompt: 'The 1976 voyage of the Hokulea helped rekindle regional interest in traditional navigation.',
          answer: 'TRUE',
          evidenceSentenceIds: ['R1_p_s6'],
          paraphrasePair: ['sparking a cultural revival of non-instrument navigation across the Pacific', 'helped rekindle regional interest in traditional navigation'],
          trapType: '动词与抽象名词高阶同替',
          hint: '看 B 段最后一句话的后半句：sparking a cultural revival...',
          explanation: 'sparking a revival = helped rekindle interest；across the Pacific = regional；non-instrument navigation = traditional navigation，精准 TRUE！'
        }
      ]
    },
    transfer: {
      intro: '真正掌握 T/F/NG 的标志是：给你同一句原文，你一眼就能看出考官改哪 1 个词会把它变成 TRUE、改哪 1 个词变 FALSE、改哪 1 个词变 NOT GIVEN！',
      mutationLab: {
        baseLabel: '原文母句（仔细看每个限定词）',
        baseSentence: 'Most urban cyclists in Copenhagen report that dedicated bike lanes are the primary reason they commute by bicycle, even in winter.',
        mutations: [
          {
            verdict: 'TRUE',
            badgeClass: 'mut-true',
            statement: 'A majority of Copenhagen riders cite separated cycle paths as the main factor behind their choice to bike.',
            changedWords: 'Most → A majority / dedicated → separated / primary → main',
            why: '只是忠实同义替换，范围（大部分）与因果（主因）完全没变！'
          },
          {
            verdict: 'FALSE',
            badgeClass: 'mut-false',
            statement: 'Dedicated bike lanes are the sole reason Copenhagen residents cycle to work.',
            changedWords: 'primary reason（主要原因）→ sole reason（唯一原因）',
            why: '偷偷把“主要原因”改成绝对词“唯一原因”，范围被强行锁死，直接打脸判 FALSE！'
          },
          {
            verdict: 'NOT GIVEN',
            badgeClass: 'mut-ng',
            statement: 'Copenhagen has invested more money in bike lanes than any other European capital.',
            changedWords: '无中生有加入“财政投入对比（more money than）”',
            why: '现实里哥本哈根可能确实投了很多钱，但母句只说了骑车人的感受，压根没提预算对比，果断 NOT GIVEN！'
          }
        ]
      },
      crossTopicMini: {
        title: 'The Secret Language of Forest Fungi',
        topic: '跨学科迁移 · 森林生态学',
        instruction: '用刚刚学到的方法挑战全新生态学短文：选出 TRUE / FALSE / NOT GIVEN。',
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R1_t_s1', text: 'Beneath every woodland floor lies an intricate web of microscopic fungal threads that link the roots of neighbouring trees.' },
              { id: 'R1_t_s2', text: 'Through these underground filaments, older sunlit trees transfer excess carbon sugars to shaded seedlings, while receiving soil minerals such as phosphorus in return.' },
              { id: 'R1_t_s3', text: 'Although popular media often romanticises this network as purely cooperative, ecologists point out that certain orchid species exploit the system by stealing nutrients without giving anything back.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R1_t1',
            num: 1,
            type: 'tfng',
            prompt: 'Every plant connected to the underground fungal network shares nutrients mutually.',
            answer: 'FALSE',
            evidenceSentenceIds: ['R1_t_s3'],
            paraphrasePair: ['certain orchid species exploit the system ... without giving anything back', 'Every plant ... shares mutually（绝对词被打脸！）'],
            trapType: '绝对词 Every 被例外反例打脸',
            hint: '盯住题干绝对词 Every，回原文找转折词 Although 后面有没有反例！',
            explanation: '原文末句用 Although 转折指出某些兰花只偷营养不回馈，直接打脸题干的 Every plant（所有植物互惠），选 FALSE！'
          },
          {
            id: 'R1_t2',
            num: 2,
            type: 'tfng',
            prompt: 'Young seedlings require more phosphorus than mature trees to survive.',
            answer: 'NOT GIVEN',
            evidenceSentenceIds: ['R1_t_s2'],
            paraphrasePair: ['receiving soil minerals such as phosphorus', 'require more phosphorus than mature trees（未做需求量对比）'],
            trapType: '强行比较陷阱（more ... than）',
            hint: '原文提到 seedlings、mature trees 和 phosphorus，但有没有比较谁“需要更多磷”？',
            explanation: '原文只说大树给幼苗碳糖并换取磷等矿物质，根本没比较幼苗和大树谁更需要磷！经典强行比较 NOT GIVEN！'
          }
        ]
      },
      paraphraseChain: [
        { coreMeaning: '主要原因（非唯一）', expressions: ['primary reason', 'major factor', 'main driver', 'key contributor'] },
        { coreMeaning: '唯一 / 仅仅', expressions: ['sole', 'only', 'exclusively', 'purely', 'nothing but'] },
        { coreMeaning: '重新唤起 / 复兴', expressions: ['spark a revival', 'rekindle interest', 'renew enthusiasm', 'resurgence'] },
        { coreMeaning: '过时 / 被淘汰', expressions: ['obsolete', 'outdated', 'superseded', 'fallen out of use'] }
      ],
      examinerChallenge: {
        prompt: '【考官视角反推】原文写 "Dr. Lin\'s team tested the vaccine on 40 volunteers in 2022, and no serious side effects were observed." 如果考官想把题干改成一道标准的 NOT GIVEN，以下哪种改法最符合剑雅命题逻辑？',
        options: [
          '"Several participants in Dr. Lin\'s 2022 trial suffered severe side effects."',
          '"Dr. Lin\'s vaccine proved more effective than rival treatments tested in 2022."',
          '"Forty people took part in Dr. Lin\'s vaccine study in 2022."'
        ],
        correctIndex: 1,
        explanation: '选项 A 直接反义打脸 = FALSE；选项 C 同义改写 = TRUE；只有选项 B 引入了原文压根没提的“比竞争对手疫苗更有效（more effective than rival treatments）”，是教科书级 NOT GIVEN！'
      },
      checklist: [
        '核对格式要求：TRUE/FALSE/NOT GIVEN 还是 YES/NO/NOT GIVEN。',
        '每题先找 1 个定位词（进文找句），再圈 1 个考点词（比真假）。',
        '遇比较级/最高级，第一反应先查“原文到底比没比”。',
        '判 FALSE 前问自己：我能用手指点出原文哪句话直接打脸吗？点不出来立刻转 NG！'
      ]
    }
  },

  /* ==================== R2: 段落标题配对 List of Headings ==================== */
  {
    id: 'R2',
    code: 'R2',
    name: '段落标题配对',
    enName: 'Matching Headings (List of Headings)',
    orderRule: '按段落 A→B→C 逐段攻克（标题池乱序）',
    orderType: 'unordered',
    difficulty: '中高难度 · 最怕被“局部细节”骗走',
    weight: '高频主干题型（每篇 5–8 题）',
    tagline: '首尾转折提炼主旨 + 拒绝“一闪而过的细节标题”',
    eli5: {
      title: '给每段文章起一个“不标题党的短视频封面标题”',
      analogy: '如果一段 6 句话全在讲“咖啡如何改变欧洲社交文化”，只在第 4 句顺嘴提了一句“1652 年伦敦开了第一家咖啡馆”，那“伦敦第一家咖啡馆的开业年份”就是拿小配角当封面的【细节干扰项】！真正标题必须能罩住整段的核心意思！',
      miniRule: '一句话口诀：先看首尾和转折，细节例子全跳过，选能罩住整段的“大帽子”！'
    },
    playbook: {
      coreLogic: 'List of Headings 考的是「宏观概括力 (Main Idea)」而非局部词匹配。英文学术段落绝大多数遵循“总—分”或“引子—转折（真正主旨！）—论证”结构。抓住**首句 + 第二句 + 转折句（But / However / Yet）+ 尾句**，再把具体的举例句（for example / such as）直接跳过，就能 30 秒锁死段落主旨！',
      steps: [
        {
          num: 1,
          title: '先扫标题池，划掉例题已选标题，再把相似标题配对标记',
          action: '先用 20 秒浏览所有小罗马数字标题（i, ii, iii...），圈出每个标题的「核心抽象词」（如 causes / financial impact / historical origin / criticism）。',
          tip: '把长得最像的两个标题标出来（比如 iv. Early financial losses 和 vii. Unexpected commercial profits），读段落时自然会重点区分它们！'
        },
        {
          num: 2,
          title: '从“最短的段落”开始做！（迅速缩圈）',
          action: '不必死板从最长的 A 段啃起！先攻克字数最短、主旨最直白的段落，选走一个就划掉一个标题，长段落的候选项瞬间减半！',
          tip: '标题题永远“每个标题最多用一次”，划掉已用项会极大降低干扰。'
        },
        {
          num: 3,
          title: '“黄金三刀”速读段落：首句 → 转折句 → 尾句',
          action: '先读前 1–2 句，然后扫视段落中间有没有大转折词（However / Yet / In contrast / Surprisingly）——如果有，真正主旨 90% 在转折句之后！最后瞄一眼尾句总结。',
          tip: '看到 for instance / such as / in one experiment 直接跳读，里面全是用来骗人的细节词！'
        },
        {
          num: 4,
          title: '“大帽子检验法”排除细节陷阱',
          action: '如果在两个标题间犹豫，问自己：这个标题能概括这段 70% 以上的内容吗？还是只对应了其中半句话的某个例子？只占半句话的立刻踢出局！',
          tip: '注意区分抽象复数词：标题写 "Two reasons for..." 或 "Various obstacles"，原文段落里通常真的能数出至少 2 个并列点！'
        }
      ],
      traps: [
        {
          name: '以点代面“细节干扰”陷阱',
          signal: '段落原词一字不差出现在标题里',
          example: '段落讲古代运河如何促进农业、税收和贸易，顺带一句“砖块是从北方运来的”。干扰标题写 "Northern brick production methods"——原词全中，但只是 10% 细节！',
          counter: '原词一模一样照搬的标题要高度警惕，真正主旨标题往往是「更高一级的抽象概括」！'
        },
        {
          name: '首句“欲扬先抑”反转陷阱',
          signal: 'First sentence says A... However, B!',
          example: '首句说“许多人认为电子书会彻底消灭纸质书。”第二句转折：“However, recent sales figures reveal a surprising resurgence of printed novels.”',
          counter: '只读首句必中招！扫段落一定要把眼睛放到中间找 But / However / Yet！'
        },
        {
          name: '过渡段“承上启下”选错重心',
          signal: 'While previous studies focused on X, this section examines Y',
          example: '第一句总结上一段内容（X），后四句展开本段新主题（Y）。',
          counter: 'While / Although 引导的让步从句是上一段的旧信息，主句后面的 Y 才是本段亲儿子！'
        }
      ],
      signals: [
        { group: '段落真实主旨转折', phrases: ['However,', 'Yet in reality,', 'Surprisingly,', 'Nevertheless,'], meaning: '主旨立刻大拐弯，抛弃转折前的内容！' },
        { group: '可以放心跳读的细节', phrases: ['For example,', 'Such as', 'Take the case of', 'In 1994, Dr. X'], meaning: '纯举例支撑，千万别把例子内容当整段标题！' },
        { group: '并列复数信号', phrases: ['First... Second...', 'Another factor', 'Equally'], meaning: '对应标题里的 factors / challenges / reasons 等复数抽象词！' }
      ],
      quickFormula: '先攻短段划标题，首尾转折抓主旨；跳过举例防细节，帽大罩全才正确！'
    },
    lesson: {
      title: 'The Architecture of Acoustic Concert Halls',
      topic: '声学与建筑设计 · Acoustic Architecture',
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R2_l_s1', text: 'For centuries, building a concert hall with warm, resonant sound seemed closer to guesswork than engineering.' },
            { id: 'R2_l_s2', text: 'Even when architects copied the exact dimensions of Vienna\'s famed Musikverein, the resulting venues frequently sounded flat or muddy.' },
            { id: 'R2_l_s3', text: 'Without tools to measure how sound waves bounced off plaster, wood, and audience clothing, acoustic success remained frustratingly unpredictable.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R2_l_s4', text: 'Many listeners assume that larger halls simply require louder orchestras to fill the space.' },
            { id: 'R2_l_s5', text: 'However, modern acoustic research proves that lateral reflections—sound waves striking side walls before reaching listeners\' ears—matter far more than sheer volume.' },
            { id: 'R2_l_s6', text: 'When narrow side walls bounce sound sideways within milliseconds, audiences feel enveloped inside the music rather than watching it from afar.' }
          ]
        }
      ],
      walkthrough: [
        {
          step: 'A 段主旨拆解',
          question: '为 Paragraph A 选择最佳标题：i. Why early acoustic success was hard to guarantee  ii. A detailed history of Vienna\'s Musikverein  iii. How audience clothing absorbs low notes',
          answer: 'i',
          evidenceSentenceIds: ['R2_l_s1', 'R2_l_s3'],
          paraphrase: ['closer to guesswork ... remained frustratingly unpredictable', 'hard to guarantee'],
          analysis: '首句说声学设计靠猜（guesswork），尾句呼应难以预测（unpredictable），完美锁定标题 i！',
          whyNotOther: 'ii（维也纳金色大厅）和 iii（观众衣服）都在原文出现过原词，但各自只占半句话的例子，都是典型细节干扰！'
        },
        {
          step: 'B 段转折主旨拆解',
          question: '为 Paragraph B 选择最佳标题：iv. The crucial role of side-wall sound reflections  v. Why orchestras have grown larger over time',
          answer: 'iv',
          evidenceSentenceIds: ['R2_l_s5', 'R2_l_s6'],
          paraphrase: ['However, lateral reflections—sound waves striking side walls ... matter far more', 'crucial role of side-wall sound reflections'],
          analysis: 'B 段首句是“许多人误以为大音乐厅只需要更响的乐队”（假靶子），第 2 句用 However 大转折，引出真正主旨：侧墙反射（lateral reflections）才是核心！',
          whyNotOther: '如果只读首句就容易被 v 带偏——一定要盯住 However 后面的干货！'
        }
      ]
    },
    practice: {
      title: 'Rethinking Urban Dark-Sky Policies',
      topic: '城市规划与光污染 · Urban Ecology',
      timeMinutes: 7,
      instruction: 'Choose the correct heading (i–vi) for Paragraphs A, B, and C. There are more headings than paragraphs.',
      wordBankTitle: '备选标题池 List of Headings (i–vi)',
      wordBank: [
        { key: 'i', text: 'Unexpected health and ecological costs of bright streets' },
        { key: 'ii', text: 'Why dark-sky rules failed to reduce electricity bills' },
        { key: 'iii', text: 'Practical lighting designs that protect night skies without sacrificing safety' },
        { key: 'iv', text: 'How artificial light gradually erased stars from modern cities' },
        { key: 'v', text: 'A disagreement between astronomers and police officers' },
        { key: 'vi', text: 'Financial penalties imposed on brightly lit shopping malls' }
      ],
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R2_p_s1', text: 'A century ago, stepping into a city courtyard at midnight still revealed the glowing band of the Milky Way overhead.' },
            { id: 'R2_p_s2', text: 'Since the post-war boom in highway lamps, illuminated billboards, and glass skyscrapers, however, skyglow has expanded at nearly ten percent per year.' },
            { id: 'R2_p_s3', text: 'Today, an estimated eighty percent of Europeans and North Americans live beneath night skies so bright that most constellations are completely invisible.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R2_p_s4', text: 'For decades, urban planners treated stray light as a harmless inconvenience for amateur stargazers.' },
            { id: 'R2_p_s5', text: 'Recent biomedical and wildlife studies tell a far darker story: harsh blue-rich LED streetlamps suppress human melatonin production, disrupting sleep cycles, while disorienting migrating songbirds and halving nocturnal pollination by moths.' }
          ]
        },
        {
          label: 'C',
          sentences: [
            { id: 'R2_p_s6', text: 'Fixing the problem does not mean plunging pavements into dangerous darkness.' },
            { id: 'R2_p_s7', text: 'By fitting downward-pointing shields on lampposts, switching to warm amber bulbs, and adding motion dimmers in quiet side streets, cities like Flagstaff maintain crisp pedestrian visibility while cutting wasted upward glare by over sixty percent.' }
          ]
        }
      ],
      questions: [
        {
          id: 'R2_p1',
          num: 1,
          type: 'select',
          prompt: 'Paragraph A',
          options: ['i', 'ii', 'iii', 'iv', 'v', 'vi'],
          answer: 'iv',
          evidenceSentenceIds: ['R2_p_s1', 'R2_p_s3'],
          paraphrasePair: ['skyglow expanded ... most constellations completely invisible', 'gradually erased stars from modern cities'],
          trapType: '首尾呼应提炼主旨',
          hint: '对比 A 段第 1 句（百年前能看到银河）和末句（如今 80% 欧美居民看不见星座）。',
          explanation: 'A 段从百年前能看银河过渡到如今人造光扩张导致星座彻底消失，精准对应 iv！'
        },
        {
          id: 'R2_p2',
          num: 2,
          type: 'select',
          prompt: 'Paragraph B',
          options: ['i', 'ii', 'iii', 'iv', 'v', 'vi'],
          answer: 'i',
          evidenceSentenceIds: ['R2_p_s5'],
          paraphrasePair: ['suppress human melatonin ... disorienting songbirds & moths', 'Unexpected health and ecological costs'],
          trapType: '首句旧观念反转（For decades... Recent studies...）',
          hint: '跳过首句的旧看法，看第 2 句列举的两类后果：人类睡眠（health）+ 鸟类与飞蛾（ecological）！',
          explanation: '首句先说以前以为无害，第 2 句反转抛出“人类健康（褪黑素睡眠）+ 生态代价（候鸟/飞蛾）”，完美匹配 i（health and ecological costs）！'
        },
        {
          id: 'R2_p3',
          num: 3,
          type: 'select',
          prompt: 'Paragraph C',
          options: ['i', 'ii', 'iii', 'iv', 'v', 'vi'],
          answer: 'iii',
          evidenceSentenceIds: ['R2_p_s6', 'R2_p_s7'],
          paraphrasePair: ['downward shields, amber bulbs, dimmers ... maintain pedestrian visibility', 'Practical lighting designs ... without sacrificing safety'],
          trapType: '解决方案段落主旨归纳',
          hint: '首句说不用陷入危险黑暗（without sacrificing safety），接着列举了 3 种具体灯具改良方案。',
          explanation: '整段讲的是向下遮光罩、暖琥珀灯和感应调光器如何在保障行人能见度/安全的同时减少光污染，精准对应 iii！'
        }
      ]
    },
    transfer: {
      intro: '标题配对最核心的功力是一眼分清「整段主旨大帽子」vs「局部细节小碎片」vs「偷换态度假标题」！来练一次母段三变与全新跨学科微段！',
      mutationLab: {
        baseLabel: '原文段落（3 句话）',
        baseSentence: 'Bamboo grows up to ninety centimetres a day, making it one of the fastest-renewing construction materials on Earth. Unlike hardwood timber, harvesting bamboo culms leaves the root network intact so the grove regenerates without replanting. Engineers in Colombia have even built earthquake-resistant bridges from laminated bamboo beams.',
        mutations: [
          {
            verdict: '✅ 正确主旨标题',
            badgeClass: 'mut-true',
            statement: 'Why bamboo is an exceptionally sustainable and versatile building material',
            changedWords: '覆盖：速生 + 免重种再生 + 抗震建桥用途',
            why: '大帽子完美罩住全部 3 句话，高度抽象概括！'
          },
          {
            verdict: '❌ 细节干扰标题',
            badgeClass: 'mut-false',
            statement: 'Colombian highway bridge engineering regulations',
            changedWords: '只抓了末句的 Colombia 和 bridges 原词，还编了 regulations',
            why: '哥伦比亚造桥只是最后一个支撑例子，绝不能代表整段主旨！'
          },
          {
            verdict: '❌ 反转失真标题',
            badgeClass: 'mut-ng',
            statement: 'Drawbacks of replacing traditional hardwood with bamboo',
            changedWords: '原文在夸竹子胜过硬木，标题硬改成“缺点 Drawbacks”',
            why: '词都沾边（hardwood, bamboo），但感情色彩正反颠倒！'
          }
        ]
      },
      crossTopicMini: {
        title: 'Micro-Libraries in Unused Phone Boxes',
        topic: '跨学科迁移 · 社区文化再生',
        instruction: '为下面 2 个全新短段各选 1 个最贴合的标题（i–iv）。',
        wordBankTitle: '可选标题池 (i–iv)',
        wordBank: [
          { key: 'i', text: 'A brief history of British red telephone kiosks' },
          { key: 'ii', text: 'How obsolete street structures gained a community second life' },
          { key: 'iii', text: 'Unexpected maintenance headaches faced by local volunteers' },
          { key: 'iv', text: 'Why digital e-readers replaced village libraries' }
        ],
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R2_t_s1', text: 'Once smartphones rendered public payphones largely redundant, hundreds of rural British parishes bought their iconic red kiosks for just one pound each.' },
              { id: 'R2_t_s2', text: 'Rather than letting them rust, residents fitted timber shelves inside and turned them into 24-hour book swaps where neighbours freely borrow and donate novels.' }
            ]
          },
          {
            label: 'B',
            sentences: [
              { id: 'R2_t_s3', text: 'Running these tiny libraries sounds effortless at first glance.' },
              { id: 'R2_t_s4', text: 'Yet volunteer caretakers soon discovered that damp winters warp paperbacks, leaking door seals require constant repainting, and anonymous visitors occasionally dump boxes of outdated encyclopaedias inside.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R2_t1',
            num: 1,
            type: 'select',
            prompt: 'Paragraph A',
            options: ['i', 'ii', 'iii', 'iv'],
            answer: 'ii',
            evidenceSentenceIds: ['R2_t_s1', 'R2_t_s2'],
            paraphrasePair: ['redundant payphones → 24-hour book swaps', 'obsolete structures gained a community second life'],
            trapType: '抽象隐喻概括（second life）',
            hint: 'A 段没讲电话亭百年历史，而是讲废旧电话亭怎么焕发社区新生。',
            explanation: 'redundant = obsolete；turned into 24-hour book swaps = gained a community second life，选 ii！'
          },
          {
            id: 'R2_t2',
            num: 2,
            type: 'select',
            prompt: 'Paragraph B',
            options: ['i', 'ii', 'iii', 'iv'],
            answer: 'iii',
            evidenceSentenceIds: ['R2_t_s4'],
            paraphrasePair: ['Yet caretakers discovered damp winters, leaking seals, dumped books', 'Unexpected maintenance headaches'],
            trapType: '首句反转（sounds effortless... Yet...）',
            hint: '紧盯第 2 句的 Yet 后面列举的三个头疼维护问题！',
            explanation: '首句欲扬先抑（sounds effortless），Yet 后面连甩三个维护难题，精准对应 iii！'
          }
        ]
      },
      paraphraseChain: [
        { coreMeaning: '意想不到的代价/问题', expressions: ['unexpected costs', 'unforeseen headaches', 'hidden drawbacks', 'darker story'] },
        { coreMeaning: '实用解决方案', expressions: ['practical designs', 'viable measures', 'workable fixes', 'effective approach'] },
        { coreMeaning: '难以预测/靠运气', expressions: ['unpredictable', 'guesswork', 'hard to guarantee', 'hit-and-miss'] },
        { coreMeaning: '焕发新生 / 再利用', expressions: ['second life', 'repurposed', 'revitalised', 'adapted for new use'] }
      ],
      examinerChallenge: {
        prompt: '【考官视角反推】如果你在段落里看到某句写着 "For example, in 1982, a Swedish ferry sank due to icy fog."，而标题池里正好有个选项叫 "The causes of the 1982 Swedish maritime disaster"，这个选项最可能是什么？',
        options: [
          '一定是正确答案，因为 1982 和 Swedish 原词完全对上了！',
          '大概率是「细节干扰项」，因为原句前面带有 For example，它只是整段主旨的一个支撑例子！',
          '说明这段话没有主旨。'
        ],
        correctIndex: 1,
        explanation: '超级高频防坑规律！带 For example / Such as 的具体年份地名例子，在标题题里 95% 是拿来钓鱼的细节干扰项，务必回看该例子前面支撑的那个“大观点句”！'
      },
      checklist: [
        '先划掉例题已选标题，再优先攻克最短的段落。',
        '每段必扫“首句 + 中间转折句（However/Yet）+ 尾句”，跳过具体例子。',
        '选标题前先问：它能罩住整段 70% 内容吗？还是只对应其中 1 个例子？',
        '检查标题里的褒贬情绪（benefits / drawbacks / criticism）是否与段落一致！'
      ]
    }
  },

  /* ==================== R3: 段落信息匹配 Which paragraph contains ==================== */
  {
    id: 'R3',
    code: 'R3',
    name: '段落信息匹配',
    enName: 'Matching Information (Which paragraph contains...)',
    orderRule: '完全乱序（强烈建议放最后做！）',
    orderType: 'unordered',
    difficulty: '全场最耗时“断子绝孙题”',
    weight: 'Passage 2 / 3 高频出现',
    tagline: '先做细节题后扫它 + 破译抽象概括词（a reference to / a comparison）',
    eli5: {
      title: '不要一上来就像无头苍蝇一样满屋子找 5 根针！',
      analogy: '如果一篇文章同时考「段落信息匹配（乱序）」和「填空/判断（顺序）」，千万别先硬刚段落匹配！先花 30 秒把匹配题的关键词记个眼熟，然后去做顺手的填空/判断——等你做完顺手题，整篇文章已经被你地毯式扫完一遍，刚才眼熟的宝藏分别藏在哪个房间你早就顺手记下来了！',
      miniRule: '一句话口诀：先瞄一眼放最后，顺手牵羊省半命；抽象名词换具体，数字对比最显眼！'
    },
    playbook: {
      coreLogic: '与 R2（找整段主旨）截然不同，R3 找的是藏在段落任意角落里的「具体细节信息」，且**完全乱序、同一个段落可能被重复选两次（NB: You may use any letter more than once）**！它的破解密码有二：① 战略排序（放本篇最后做）；② 把题干开头的抽象标签词（a comparison / a statistic / a criticism / an example of failure）翻译成原文里肉眼可见的具体形态！',
      steps: [
        {
          num: 1,
          title: '战略偷懒：同篇有其他题型时，把 R3 放最后做！',
          action: '开篇先花 30 秒精读 R3 的 4–6 道题干，圈出最醒目的关键词印在脑子里；然后先做本篇的填空/判断/单选。每读完一段就顺手瞄一眼：这段撞上 R3 某题了吗？',
          tip: '这一招是所有阅读 8.5+ 选手的公开秘密：同一篇文章绝不读两遍！'
        },
        {
          num: 2,
          title: '破译题干开头的“抽象暗号词”！',
          action: 'R3 题干几乎都以抽象名词开头，你要立刻把它翻译成原文长相：a figure/percentage → 找数字 %；a comparison → 找 more than / unlike / twice as；a financial difficulty → 找 cost / budget / expensive；a criticism → 找 doubted / flawed / argued against！',
          tip: '越具体的暗号（如数字、年份、比较、身体部位、地理范围）越好先找，先秒杀容易的！'
        },
        {
          num: 3,
          title: '盯紧 NB 提示：允许同一段复用！',
          action: '只要指令出现 "NB You may use any letter more than once"，说明 99% 至少有一个段落字母会出现两次，千万别因为 B 段选过一次就把它划掉！',
          tip: '如果没写 NB，则每段最多用一次，选完一段即可排除。'
        },
        {
          num: 4,
          title: '用“双元素核验”避免误选沾边段',
          action: '每道 R3 题干其实都包含 2 个信息块（例如：an explanation of [how X works] + [during winter]），两个信息块必须都在同一段里齐聚才算命中！',
          tip: '只撞上一个高频词就急着写段落字母，是 R3 丢分的头号杀手。'
        }
      ],
      traps: [
        {
          name: '把 R3 当成 R2（只读首尾句漏掉中间细节）',
          signal: '信息藏在段落第 4 句',
          example: 'R2 标题看首尾句，但 R3 找的“一个具体数据/一项失败原因”常常藏在段落最中间的半句话里！',
          counter: 'R3 必须扫读全段（结合前面做细节题时对每段的通读记忆），绝不能只读首尾句！'
        },
        {
          name: '单元素沾边陷阱',
          signal: '题干 2 个条件只中了 1 个',
          example: '题干："a reference to how funding shortages delayed construction"。A 段提了 funding，C 段提了 delayed because budget ran dry。必须选 C！',
          counter: '圈出题干的“动作+对象”双核，确保同一段里双核全中。'
        },
        {
          name: '遗忘 NB 复用规则',
          signal: 'NB: You may use any letter more than once',
          example: '很多同学选完 B 段就划掉 B，结果另一题真答案也在 B 段却死活找不到。',
          counter: '看到 NB 立刻在题号旁边画个星号提醒自己：段落可复选！'
        }
      ],
      signals: [
        { group: '数据与比例暗号', phrases: ['a figure / statistic', 'an estimate of', 'the proportion of'], meaning: '眼睛直接扫描原文阿拉伯数字、% 、half、a quarter！' },
        { group: '对比与差异暗号', phrases: ['a comparison between', 'a contrast with', 'a difference in'], meaning: '原文速扫 whereas / unlike / compared to / faster than！' },
        { group: '原因与失误暗号', phrases: ['an explanation of why', 'a flaw / drawback', 'an account of a failure'], meaning: '原文速扫 because / failed to / collapsed / flaw / criticism！' }
      ],
      quickFormula: '先扫题干放最后，做细节题顺手收；抽象暗号换具体，双核全中不选丢！'
    },
    lesson: {
      title: 'The Engineering Behind Venice\'s Wooden Foundations',
      topic: '建筑奇观与材料学 · Heritage Engineering',
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R3_l_s1', text: 'Unlike stone capitals built on solid bedrock, historic Venice rests on millions of alder and oak tree trunks driven vertically into marshy lagoon mud.' },
            { id: 'R3_l_s2', text: 'Constructing the seventeenth-century basilica of Santa Maria della Salute alone required over one million individual timber piles.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R3_l_s3', text: 'Visitors frequently wonder why submerged wood does not rot away within a few decades.' },
            { id: 'R3_l_s4', text: 'The secret lies in oxygen deprivation: buried tightly inside silt under salt water, decay-causing fungi and bacteria cannot breathe, while mineral-rich lagoon water gradually petrifies the wood into a rock-hard core.' }
          ]
        },
        {
          label: 'C',
          sentences: [
            { id: 'R3_l_s5', text: 'Modern threats to these ancient supports come not from age, but from heavy motorboat wakes eroding protective mud layers and exposing timber heads to open air.' },
            { id: 'R3_l_s6', text: 'Conservationists have criticised municipal speed limits as poorly enforced, arguing that wave damage accelerates every tourist summer.' }
          ]
        }
      ],
      walkthrough: [
        {
          step: '暗号破译 1 · an explanation of why...',
          question: 'Which paragraph contains an explanation of why underwater wooden supports resist decay?',
          answer: 'B',
          evidenceSentenceIds: ['R3_l_s4'],
          paraphrase: ['oxygen deprivation ... fungi cannot breathe ... petrifies', 'explanation of why wooden supports resist decay'],
          analysis: '把抽象暗号 an explanation of why 翻译成“因果原理解释（The secret lies in...）”，resist decay = does not rot away，瞬间锁死 B 段！',
          whyNotOther: 'A 段只说了用了多少木桩（数量），没解释“为什么不腐烂”。'
        },
        {
          step: '暗号破译 2 · a specific figure illustrating scale',
          question: 'Which paragraph gives a numerical figure showing the massive quantity of timber needed for a single building?',
          answer: 'A',
          evidenceSentenceIds: ['R3_l_s2'],
          paraphrase: ['over one million individual timber piles ... basilica alone', 'numerical figure ... single building'],
          analysis: '看到 numerical figure（数字暗号）眼睛直接扫全篇找数字：A 段第 2 句的 over one million 加上 alone（单个建筑）双核命中！',
          whyNotOther: 'B、C 两段根本没有具体数量数据。'
        },
        {
          step: '暗号破译 3 · criticism of official measures',
          question: 'Which paragraph mentions criticism of how local transport rules are enforced?',
          answer: 'C',
          evidenceSentenceIds: ['R3_l_s6'],
          paraphrase: ['criticised municipal speed limits as poorly enforced', 'criticism of how local transport rules are enforced'],
          analysis: '暗号 criticism + local rules 直接对应 C 段末句 municipal speed limits as poorly enforced！',
          whyNotOther: '双核“批评 + 官方限速执法”全部集中在 C 段最后一句。'
        }
      ]
    },
    practice: {
      title: 'How Memory Palaces Train Ordinary Brains',
      topic: '认知心理学 · Cognitive Psychology',
      timeMinutes: 7,
      instruction: 'Which paragraph (A–D) contains the following information? NB: You may use any letter more than once.',
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R3_p_s1', text: 'At annual memory championships, competitors routinely memorise the exact order of a shuffled deck of 52 playing cards in under thirty seconds.' },
            { id: 'R3_p_s2', text: 'When neuroscientists scanned the brains of these mental athletes, however, they found no structural differences compared with ordinary volunteers of the same age.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R3_p_s3', text: 'Instead of innate genius, champions rely on the "method of loci"—an ancient Greek technique in which abstract facts are turned into vivid, bizarre images and placed along a familiar route such as one\'s childhood home.' },
            { id: 'R3_p_s4', text: 'Because human evolution finely tuned our brains to remember physical spaces where food or danger lay, attaching dull lists to rooms makes recall remarkably effortless.' }
          ]
        },
        {
          label: 'C',
          sentences: [
            { id: 'R3_p_s5', text: 'In a landmark 2017 experiment, researchers trained twenty-three average adults in the memory palace method for thirty minutes a day over six weeks.' },
            { id: 'R3_p_s6', text: 'By the end of the trial, participants more than doubled their word-recall scores, and fMRI scans showed their brain connectivity had begun resembling that of elite memory champions.' }
          ]
        },
        {
          label: 'D',
          sentences: [
            { id: 'R3_p_s7', text: 'Educators caution, nevertheless, that visual mnemonics are best suited for ordered facts—like medical terminology or historical timelines—rather than deep conceptual problem-solving.' },
            { id: 'R3_p_s8', text: 'Memorising a sequence of physics formulas along an imaginary hallway will not automatically teach a student when to apply each equation.' }
          ]
        }
      ],
      questions: [
        {
          id: 'R3_p1',
          num: 1,
          type: 'select',
          prompt: 'an evolutionary reason why spatial imagery aids human recall',
          options: ['A', 'B', 'C', 'D'],
          answer: 'B',
          evidenceSentenceIds: ['R3_p_s4'],
          paraphrasePair: ['human evolution finely tuned our brains to remember physical spaces', 'evolutionary reason why spatial imagery aids recall'],
          trapType: '抽象暗号破译（evolutionary reason）',
          hint: '去文章扫 evolution / physical spaces 藏在哪一段！',
          explanation: 'B 段第 2 句明确解释人类进化让大脑极其擅长记住食物与危险所在的空间位置，双核命中 B！'
        },
        {
          id: 'R3_p2',
          num: 2,
          type: 'select',
          prompt: 'a warning about the types of learning tasks where the technique has limitations',
          options: ['A', 'B', 'C', 'D'],
          answer: 'D',
          evidenceSentenceIds: ['R3_p_s7', 'R3_p_s8'],
          paraphrasePair: ['Educators caution ... rather than deep conceptual problem-solving', 'warning about ... limitations'],
          trapType: '态度暗号破译（a warning / limitations）',
          hint: '找表示提醒/警告的动词（caution / warn）以及不适合哪类学习任务。',
          explanation: 'D 段 Educators caution（警告）并指出它不擅长深层概念解题（物理公式应用），精准对应 D！'
        },
        {
          id: 'R3_p3',
          num: 3,
          type: 'select',
          prompt: 'evidence that ordinary people\'s brain patterns can change after short-term practice',
          options: ['A', 'B', 'C', 'D'],
          answer: 'C',
          evidenceSentenceIds: ['R3_p_s5', 'R3_p_s6'],
          paraphrasePair: ['six weeks ... fMRI scans showed their brain connectivity had begun resembling champions', 'brain patterns change after short-term practice'],
          trapType: '实验结果暗号 + 避免与 A 段混淆',
          hint: 'A 段也提了大脑扫描（scanned brains），但哪一段提的是“普通人经过短期训练后脑连接改变”？',
          explanation: '超经典双段沾边陷阱！A 段说冠军天生脑结构没区别；真正讲普通人训练 6 周后脑扫描改变的是 C 段！'
        },
        {
          id: 'R3_p4',
          num: 4,
          type: 'select',
          prompt: 'a comparison showing no physical brain advantage among memory champions',
          options: ['A', 'B', 'C', 'D'],
          answer: 'A',
          evidenceSentenceIds: ['R3_p_s2'],
          paraphrasePair: ['no structural differences compared with ordinary volunteers', 'comparison showing no physical brain advantage'],
          trapType: '比较暗号（a comparison）',
          hint: '找 compared with 以及 no structural differences。',
          explanation: 'A 段第 2 句用 compared with ordinary volunteers 直接点明冠军大脑无结构优势，选 A！'
        }
      ]
    },
    transfer: {
      intro: 'R3 举一反三的绝招是练出「抽象暗号 → 原文形态」的瞬时翻译能力！先看考官怎么把同一个句子改写成不同暗号，再实测 2 道跨学科变式！',
      mutationLab: {
        baseLabel: '原文单句（1 句话可衍生 3 种不同 R3 问法）',
        baseSentence: 'In 2019, Iceland\'s geothermal plants generated 25% more power than coal stations had produced a decade earlier, though drilling deep boreholes still triggers occasional minor tremors.',
        mutations: [
          {
            verdict: '问法 A · 比较与数据',
            badgeClass: 'mut-true',
            statement: 'a percentage comparison between two energy sources across different eras',
            changedWords: '25% more than ... a decade earlier → percentage comparison',
            why: '眼睛一扫看到 25% + more than 瞬间锁定！'
          },
          {
            verdict: '问法 B · 副作用暗号',
            badgeClass: 'mut-false',
            statement: 'an unintended geological side effect of extracting underground heat',
            changedWords: 'triggers occasional minor tremors → unintended geological side effect',
            why: '把“微小地震”抽象升级为“非预期地质副作用”，这正是 R3 最爱考的抽象替换！'
          },
          {
            verdict: '问法 C · 易混假问法（不匹配！）',
            badgeClass: 'mut-ng',
            statement: 'a financial breakdown of geothermal drilling costs',
            changedWords: '钻井原词 drilling 出现，但根本没提费用 financial breakdown！',
            why: '单元素沾边不能选，必须双核齐聚！'
          }
        ]
      },
      crossTopicMini: {
        title: 'Why Some Bridges Sway When Crowds Walk',
        topic: '跨学科迁移 · 土木工程与力学',
        instruction: '下面有 A、B 两段，NB 可复用字母，请为 2 道题匹配正确段落！',
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R3_t_s1', text: 'When London\'s sleek Millennium Footbridge opened in June 2000, thousands of pedestrians felt the deck begin to sway sideways so violently that officials closed it after just two days.' },
              { id: 'R3_t_s2', text: 'Puzzled engineers initially suspected faulty steel cables, yet video footage revealed that walkers were subconsciously matching their footsteps to the bridge\'s gentle wobble, amplifying it like a child pumping a swing.' }
            ]
          },
          {
            label: 'B',
            sentences: [
              { id: 'R3_t_s3', text: 'To stop this feedback loop without ruining the bridge\'s slim silhouette, specialists installed ninety-one hydraulic dampers hidden beneath the deck at a cost of five million pounds.' },
              { id: 'R3_t_s4', text: 'Since reopening in 2002, the redesigned damping framework has been adopted as a mandatory design check for long-span footbridges worldwide.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R3_t1',
            num: 1,
            type: 'select',
            prompt: 'an everyday analogy used to explain a physical engineering phenomenon',
            options: ['A', 'B'],
            answer: 'A',
            evidenceSentenceIds: ['R3_t_s2'],
            paraphrasePair: ['like a child pumping a swing', 'an everyday analogy'],
            trapType: '修辞暗号（an analogy = like / similar to）',
            hint: '暗号 analogy（生活类比）在原文通常以 like ... / much as ... 的形态出现！',
            explanation: 'A 段末句 "like a child pumping a swing"（像小孩荡秋千一样）正是用来解释共振现象的日常类比，选 A！'
          },
          {
            id: 'R3_t2',
            num: 2,
            type: 'select',
            prompt: 'an example of a local fix influencing international engineering standards',
            options: ['A', 'B'],
            answer: 'B',
            evidenceSentenceIds: ['R3_t_s4'],
            paraphrasePair: ['adopted as a mandatory design check ... worldwide', 'influencing international engineering standards'],
            trapType: '影响范围暗号（international = worldwide）',
            hint: '看哪一段提到了 worldwide 和 mandatory design check！',
            explanation: 'B 段末句点明伦敦这座桥的阻尼方案已成为全球长跨度人行桥的强制检测标准，精准对应 B！'
          }
        ]
      },
      paraphraseChain: [
        { coreMeaning: '生活类比（暗号）', expressions: ['an analogy', 'like a...', 'comparable to', 'resembles'] },
        { coreMeaning: '副作用 / 隐患', expressions: ['unintended side effect', 'drawback', 'triggers tremors', 'unforeseen consequence'] },
        { coreMeaning: '质疑 / 批评', expressions: ['criticism', 'cautioned', 'doubted', 'poorly enforced', 'flawed'] },
        { coreMeaning: '全球标准', expressions: ['international standards', 'worldwide', 'mandatory design check', 'global benchmark'] }
      ],
      examinerChallenge: {
        prompt: '【考官视角反推】一场考试里，Passage 2 同时配了 5 道「段落信息匹配（R3）」和 8 道「摘要填空+判断题」，为了保证时间充裕、正确率最高，你的最佳做题顺序是？',
        options: [
          '严格按题号顺序，先花 12 分钟死磕完 5 道段落信息匹配，再做填空和判断。',
          '先用 30 秒把 5 道 R3 的关键词扫进脑子，立刻跳去做顺序出题的填空和判断；每读一段顺手勾选撞上的 R3，最后只花 2 分钟收尾剩下 1–2 题！',
          '把整篇文章从头到尾逐句翻译成中文再开始看题。'
        ],
        correctIndex: 1,
        explanation: '「先看一眼 R3 → 做顺序细节题 → 顺手收 R3」是公认最省时间的王牌节奏，让你一次通读同时干掉两类题！'
      },
      checklist: [
        '同篇遇到 R3 + 其他题型，先扫 R3 关键词记脑中，把 R3 放最后统一收尾！',
        '先看指令有没有 NB（允许复选同一段落字母），有则绝不划掉已选段落。',
        '把抽象暗号翻译成具体搜索目标（figure→数字，analogy→like，criticism→负面动词）。',
        '提交前核对题干里的两个信息核是否都在同一段落内完整出现！'
      ]
    }
  },

  /* ==================== R4: 摘要与图表填空 Summary / Note Completion ==================== */
  {
    id: 'R4',
    code: 'R4',
    name: '摘要与表格填空',
    enName: 'Summary / Note / Table / Sentence Completion',
    orderRule: '绝大部分顺序出题（定位集中于 2–3 段）',
    orderType: 'ordered',
    difficulty: '高回报必拿分题型',
    weight: '几乎每篇必考 4–8 题',
    tagline: '精准缩段定位 + 词性语法预判 + 有词库二级同替',
    eli5: {
      title: '无词库填空 = 原文“复制粘贴”；有词库摘要 = 先找原文词，再给它找“同义双胞胎”！',
      analogy: '做无词库填空时，你是个忠实的搬运工——按字数限制原封不动把原文词搬进空格（绝不乱改单复数）；但遇到带 A–H 词库的摘要填空时，你得升级成“翻译官”：先在原文找到真词（比如 toxic），再去词库里挑它的同义双胞胎（比如 poisonous）！',
      miniRule: '一句话口诀：先定区间缩范围，空前空后判词性；无库搬原词，有库找双胞胎！'
    },
    playbook: {
      coreLogic: '摘要填空分两种：① **无词库原文填词**（考精准定位 + 同义替换 + 守字数）；② **有词库选词填空 (Summary with Word Bank)**（难度升级！答案往往不直接用原文原词，而是先用语法词性把词库 8 个词分成名词组/动词组/形容词组，再跟原文意思配对同义替换！）。',
      steps: [
        {
          num: 1,
          title: '先看小标题/首句定位词，把整篇缩小到 2–3 段！',
          action: '大多数 Summary 只对应文章里的连续 2–3 个段落（而不是全篇！）。用摘要小标题或第一句话里的专有名词/年份，瞬间把搜索框定在一个局部区间。',
          tip: '不要拿着第 1 空满篇乱扫——一旦找到第 1 空所在句，后面几空通常会像串糖葫芦一样紧挨着往下排！'
        },
        {
          num: 2,
          title: '用语法给每个空格贴上“词性身份证”',
          action: 'a/an + 单数名词；the + 名词；to + 动词原形；be + 过去分词/形容词；副词修饰动词。有词库题这一步能直接把 8 个词砍成 2–3 个候选！',
          tip: '例如词库里有 8 个词，但只有 2 个形容词，而空格需要形容词——你连原文都还没读，正确率就已经飙到 50%！'
        },
        {
          num: 3,
          title: '紧盯空格紧邻词的“同义变形”',
          action: '空格前后的介词/动词往往在原文换了马甲：e.g. 摘要写 "prevents ____ from entering"，原文写 "blocks ____ before they get inside"。顺着动词马甲一抓一个准！',
          tip: '无词库题千万核对字数上限（ONE WORD ONLY / NO MORE THAN TWO WORDS），绝不重复抄空格外已经写好的词！'
        },
        {
          num: 4,
          title: '有词库题最后一步：双重核验（意思对 + 语法通）',
          action: '先用原文锁定意思（比如原文说 scarce 稀缺），再去词库里找词性吻合且意思等价的词（如 limited / rare），填进去默读全句确认通顺！',
          tip: '注意词库里经常放一个“原文原词但语法/逻辑不对”的假朋友来钓鱼！'
        }
      ],
      traps: [
        {
          name: '有词库“原词钓鱼”陷阱',
          signal: '词库里出现原文一模一样的词',
          example: '原文说 "expensive machinery delayed the harvest"，摘要写 "a shortage of ____ delayed the harvest"，词库里有 machinery 也有 funds。别看原词就填 machinery，要看意思对应 shortage of！',
          counter: '有词库摘要 70% 考同义替换，必须“原文意思 + 摘要语法”双达标！'
        },
        {
          name: '乱改原文词性 / 漏掉复数',
          signal: 'ONE WORD ONLY 原文填词',
          example: '原文是 "ancient volcanic eruptions"，摘要写 "caused by ____"，自己脑补把复数改单数 eruption 导致丢分。',
          counter: '原文填词永远直接照抄原文原形（带不带 -s 以原文和空格语法共同为准），绝不自造派生词！'
        },
        {
          name: '抄多了空格外已有词',
          signal: '题干已有形容词或冠词',
          example: '原文写 "deep underground springs"，题干已写 "from deep ____"，只填 springs 或 underground springs（看字数限制），别把 deep 再抄一遍！',
          counter: '填完后把空格前后连起来读一遍，立刻发现重复词！'
        }
      ],
      signals: [
        { group: '因果与机制同替', phrases: ['triggered by ↔ caused by', 'enables ↔ allows', 'prevents ↔ stops'], meaning: '顺着动词马甲直抓空格里的核心名词！' },
        { group: '词性秒判锚点', phrases: ['a/an + [单数n.]', 'several + [复数n.]', 'is + [adj./done]'], meaning: '有词库题瞬间砍掉 70% 干扰选项。' },
        { group: '顺序推进词', phrases: ['Initially', 'Subsequently', 'In addition', 'Eventually'], meaning: '帮你确认下一空就在原文紧接着的后 1–2 句里。' }
      ],
      quickFormula: '先锁段落缩区间，语法词性先过滤；无库照搬守字数，有库专找同义双胞胎！'
    },
    lesson: {
      title: 'How Spider Silk Outperforms Synthetic Steel',
      topic: '仿生材料科学 · Biomaterials',
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R4_l_s1', text: 'Weight for weight, the dragline silk spun by golden orb-weaver spiders is five times stronger than structural steel, yet can stretch nearly forty percent beyond its original length without snapping.' },
            { id: 'R4_l_s2', text: 'Unlike industrial nylon, which requires toxic chemical solvents and high furnaces, spiders manufacture this fibre at room temperature using ordinary water as a solvent.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R4_l_s3', text: 'Harvesting silk directly from live spiders on a commercial scale has proved impractical because the creatures are fiercely territorial and often eat one another when crowded together.' },
            { id: 'R4_l_s4', text: 'Consequently, biotechnology startups now insert spider-silk genes into engineered yeast microbes, brewing liquid protein inside fermentation tanks before spinning it into threads for biodegradable surgical sutures.' }
          ]
        }
      ],
      walkthrough: [
        {
          step: '无词库精讲 1 · 定位对比句抓名词',
          question: 'Unlike nylon manufacturing, spiders produce silk at room temperature using plain ________ instead of hazardous chemicals. (ONE WORD ONLY)',
          answer: 'water',
          evidenceSentenceIds: ['R4_l_s2'],
          paraphrase: ['toxic chemical solvents / ordinary water', 'hazardous chemicals / plain ____'],
          analysis: '用 nylon 和 room temperature 秒定 A 段第 2 句：hazardous chemicals = toxic chemical solvents，ordinary = plain，空格填单数不可数名词 water！',
          whyNotOther: '不要多写 solvent（超 ONE WORD ONLY），核心物质词就是 water。'
        },
        {
          step: '有词库精讲 2 · 词性过滤 + 同义双胞胎',
          question: 'Farming live spiders fails commercially because they behave in an ________ way in confined spaces. [词库：A. aggressive  B. expensive  C. fragile  D. water]',
          answer: 'A',
          evidenceSentenceIds: ['R4_l_s3'],
          paraphrase: ['fiercely territorial and often eat one another', 'aggressive（同义双胞胎！）'],
          analysis: '先判词性：an ____ way 必须填元音开头形容词！词库里只剩 A (aggressive) 和 B (expensive)；回看 B 段第 1 句“极强领地意识且同类相食”，秒锁 A. aggressive！',
          whyNotOther: '即使没看清原文，光靠 an + 元音开头形容词就已经把 C 和 D 秒踢出局！'
        }
      ]
    },
    practice: {
      title: 'The Forgotten Craft of Ice Harvesting',
      topic: '商业与生活史 · Commercial History',
      timeMinutes: 7,
      instruction: 'Questions 1–2: Complete with ONE WORD ONLY from the passage. Questions 3–4: Choose the correct letter from the Word Bank (A–F).',
      wordBankTitle: '第 3–4 题专用词库 Word Bank (A–F)',
      wordBank: [
        { key: 'A', text: 'insulation' },
        { key: 'B', text: 'tropical' },
        { key: 'C', text: 'contamination' },
        { key: 'D', text: 'affordability' },
        { key: 'E', text: 'artificial' },
        { key: 'F', text: 'labour' }
      ],
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R4_p_s1', text: 'Before mechanical refrigerators arrived, nineteenth-century New England entrepreneur Frederic Tudor built a global empire by shipping blocks of frozen lake ice to sweltering cities as far away as Havana and Calcutta.' },
            { id: 'R4_p_s2', text: 'Early rivals mocked his venture, convinced the cargo would turn into tepid water before crossing the equator.' },
            { id: 'R4_p_s3', text: 'Tudor solved the melting problem by packing each block tightly in pine sawdust—a cheap waste product from local sawmills—which trapped cold air so effectively that over eighty percent of the ice survived a four-month sea voyage.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R4_p_s4', text: 'Harvesting winter lakes initially relied on slow hand saws, until inventor Nathaniel Wyeth designed a horse-drawn metal plough that scored uniform grid lines across frozen ponds, slashing cutting costs dramatically.' },
            { id: 'R4_p_s5', text: 'Yet by the late 1800s, industrial sewage increasingly polluted northern rivers, raising public alarm over dirty natural ice just as factory-made refrigeration plants began offering pure, year-round ice at competitive prices.' }
          ]
        }
      ],
      questions: [
        {
          id: 'R4_p1',
          num: 1,
          type: 'text',
          maxWords: 1,
          prompt: '[原文填空 · ONE WORD] Tudor prevented ice blocks from melting during long voyages by packing them in cheap pine __________.',
          answer: 'sawdust',
          acceptedAnswers: ['sawdust'],
          evidenceSentenceIds: ['R4_p_s3'],
          paraphrasePair: ['solved the melting problem by packing each block in pine sawdust', 'prevented ... from melting ... pine ____'],
          trapType: '空前已有修饰词（勿重复抄 pine）',
          hint: '用 melting 和 pine 定位到 A 段末句，注意空格前已经印好了 pine！',
          explanation: '原文为 pine sawdust，题干空格前已有 pine 且限 ONE WORD ONLY，因此只填 sawdust。'
        },
        {
          id: 'R4_p2',
          num: 2,
          type: 'text',
          maxWords: 1,
          prompt: '[原文填空 · ONE WORD] Cutting expenses fell sharply after Nathaniel Wyeth invented a special __________ pulled by horses.',
          answer: 'plough',
          acceptedAnswers: ['plough', 'plow'],
          evidenceSentenceIds: ['R4_p_s4'],
          paraphrasePair: ['horse-drawn metal plough ... slashing cutting costs', '____ pulled by horses ... cutting expenses fell'],
          trapType: '同替动词 + 选核心中心词',
          hint: '人名 Nathaniel Wyeth 一秒定位 B 段第 1 句，horse-drawn = pulled by horses！',
          explanation: 'slashing costs = expenses fell sharply；horse-drawn = pulled by horses；限定 ONE WORD ONLY，取中心名词 plough。'
        },
        {
          id: 'R4_p3',
          num: 3,
          type: 'select',
          prompt: '[有词库选词] Tudor shipped natural lake ice from New England to hot __________ destinations such as Calcutta.',
          options: ['A', 'B', 'C', 'D', 'E', 'F'],
          answer: 'B',
          evidenceSentenceIds: ['R4_p_s1'],
          paraphrasePair: ['sweltering cities ... Havana and Calcutta / equator', 'hot tropical destinations'],
          trapType: '词性秒杀（填形容词）+ 语义归纳',
          hint: 'hot ____ destinations 中间缺形容词！词库里只有 B (tropical) 和 E (artificial) 是形容词！',
          explanation: '语法先排掉 4 个名词，只剩 B 和 E；对应原文酷热的哈瓦那/加尔各答和赤道，秒选 B (tropical)！'
        },
        {
          id: 'R4_p4',
          num: 4,
          type: 'select',
          prompt: '[有词库选词] In the late 1800s, natural ice fell out of favour partly because of water __________ from factories.',
          options: ['A', 'B', 'C', 'D', 'E', 'F'],
          answer: 'C',
          evidenceSentenceIds: ['R4_p_s5'],
          paraphrasePair: ['industrial sewage increasingly polluted northern rivers', 'water contamination from factories'],
          trapType: '动词变抽象名词二级同替',
          hint: '回看 B 段末句：industrial sewage polluted rivers 对应词库里哪个名词？',
          explanation: 'industrial = from factories；polluted（动词污染）二级同义转换为词库名词 C (contamination 污染)！'
        }
      ]
    },
    transfer: {
      intro: '学会“先判词性缩圈 + 再找同义双胞胎”，有词库摘要题反而比无词库更稳！来体验一次词性降维打击和跨学科微文迁移！',
      mutationLab: {
        baseLabel: '原文母句',
        baseSentence: 'Because desert beetles possess microscopic bumps on their wings, morning fog condenses into droplets that roll straight into their mouths.',
        mutations: [
          {
            verdict: '无词库考法（搬原词）',
            badgeClass: 'mut-true',
            statement: 'Tiny ________ on the beetle\'s wings allow fog to collect into water drops. (ONE WORD)',
            changedWords: 'microscopic → Tiny / condenses → collect',
            why: '空前无冠词且动词为复数 allow，搬原词复数 bumps！'
          },
          {
            verdict: '有词库考法（同义双胞胎）',
            badgeClass: 'mut-var',
            statement: 'The beetle harvests morning ________ using specially textured wings. [词库: A. moisture  B. sand  C. wings]',
            changedWords: 'fog / droplets → 词库抽象上位词 A. moisture',
            why: '原文没有 moisture 这个词，它是 fog/droplets 的高级同义双胞胎！'
          },
          {
            verdict: '字数/重复词坑',
            badgeClass: 'mut-false',
            statement: '错误填法：写 microscopic bumps 填进 "Tiny ____" 里',
            changedWords: '既超 ONE WORD 又和 Tiny 语义重复！',
            why: '永远把答案塞回题干默读一遍！'
          }
        ]
      },
      crossTopicMini: {
        title: 'Why Origami Is Reshaping Space Engineering',
        topic: '跨学科迁移 · 航天折纸工程',
        instruction: 'Q1 原文填空（ONE WORD ONLY）；Q2 从词库 A–D 中选出最佳同义词。',
        wordBankTitle: 'Q2 词库 (A–D)',
        wordBank: [
          { key: 'A', text: 'compact' },
          { key: 'B', text: 'fragile' },
          { key: 'C', text: 'heavy' },
          { key: 'D', text: 'manual' }
        ],
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R4_t_s1', text: 'Launching huge solar arrays into orbit poses a classic dilemma: satellites need vast sunlit surfaces, yet rocket nose cones offer very cramped cargo bays.' },
              { id: 'R4_t_s2', text: 'Inspired by Japanese paper folding, aerospace engineers devised Miura-ori hinge patterns that fold a ten-metre panel into a tidy bundle no wider than a suitcase, then spring open smoothly via a single motor once in space.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R4_t1',
            num: 1,
            type: 'text',
            maxWords: 1,
            prompt: '[原文填空 · ONE WORD] Once in orbit, the folded solar array expands smoothly using just one __________.',
            answer: 'motor',
            acceptedAnswers: ['motor'],
            evidenceSentenceIds: ['R4_t_s2'],
            paraphrasePair: ['spring open smoothly via a single motor', 'expands smoothly using just one ____'],
            trapType: '数词同替定位（a single → just one）',
            hint: '盯住 spring open = expands 和 a single = just one！',
            explanation: 'a single motor = just one motor，空前已有 one，精准填入单数名词 motor。'
          },
          {
            id: 'R4_t2',
            num: 2,
            type: 'select',
            prompt: '[有词库选词] Origami folding transforms a giant solar array into a remarkably __________ package during rocket launch.',
            options: ['A', 'B', 'C', 'D'],
            answer: 'A',
            evidenceSentenceIds: ['R4_t_s2'],
            paraphrasePair: ['tidy bundle no wider than a suitcase', 'remarkably compact package'],
            trapType: '具象比喻 → 抽象形容词同替',
            hint: '十米太阳能板折成“不超过行李箱宽的小包”，对应词库哪个形容词？',
            explanation: 'tidy bundle no wider than a suitcase（紧凑到像行李箱一样小）完美同义替换为 A. compact（紧凑的）！'
          }
        ]
      },
      paraphraseChain: [
        { coreMeaning: '污染 / 脏污', expressions: ['polluted', 'contamination', 'sewage', 'tainted', 'hazardous'] },
        { coreMeaning: '紧凑 / 小巧', expressions: ['compact', 'cramped', 'tidy bundle', 'space-saving'] },
        { coreMeaning: '展开 / 扩大', expressions: ['spring open', 'expand', 'unfold', 'deploy'] },
        { coreMeaning: '大幅降成本', expressions: ['slashing costs', 'expenses fell sharply', 'economical', 'cut outlays'] }
      ],
      examinerChallenge: {
        prompt: '【考官视角反推】有词库摘要题中，空格所在句是 "Researchers discovered that early exposure to music noticeably ________ children\'s spatial reasoning." 甚至还没看原文，你应该先去词库里筛出哪种词性的单词？',
        options: [
          '复数名词（如 abilities, scores）',
          '动词第三人称单数或过去式（如 enhances, improved）',
          '形容词（如 creative, acoustic）'
        ],
        correctIndex: 1,
        explanation: '主语是单数抽象短语 early exposure to music，空格前有副词 noticeably 修饰、后面直接跟宾语 children\'s spatial reasoning，语法上 100% 必须是及物动词（单三或过去式）！这一步直接干掉 70% 无关词！'
      },
      checklist: [
        '先定位摘要对应的原文段落区间（通常集中在 2–3 段），再顺序往下做。',
        '先用语法给每一空标好词性/单复数，有词库题直接分组缩圈。',
        '无词库题严格搬运原文原词，核对字数上限且绝不重复抄题干已有词。',
        '有词库题专防“原词钓鱼”，确认语义同替 + 语法通顺再落笔！'
      ]
    }
  },

  /* ==================== R5: 单选与多选题 ==================== */
  {
    id: 'R5',
    code: 'R5',
    name: '单选与多选题',
    enName: 'Multiple Choice Questions (Single & Multi)',
    orderRule: '严格顺序出题',
    orderType: 'ordered',
    difficulty: 'Passage 3 压轴高难区',
    weight: '占比约 15%–20%',
    tagline: '精读定位句群 + 识破四大干扰模型（拼凑/过度推断/张冠李戴/反向）',
    eli5: {
      title: '阅读单选不是选“长得最像原文的”，而是抓“4 选 1 里的 3 个戏精骗子”！',
      analogy: '出题人最爱把原文里的 3 个高级原词剪下来乱拼成 A 选项，让你一眼觉得“哇我刚才在原文见过这些词！”结果仔细一看意思全拧巴了；而真正正确的选项反而穿着朴素的同义词外衣静静待在旁边！',
      miniRule: '一句话口诀：先定位不盲扫选项，原词拼凑多是坑，抓出 3 个戏精错误最稳当！'
    },
    playbook: {
      coreLogic: '雅思阅读选择题（尤其 Passage 3）考的是「深度逻辑理解 + 识别伪装干扰项」。最稳的方法是**先只读题干定位原文句群并自己总结大意**，再去 4 个选项里做“正向匹配 + 反向排错（识别张冠李戴、过度推断、无中生有、以偏概全）”。',
      steps: [
        {
          num: 1,
          title: '先看题干不看 4 个选项（防先入为主被洗脑）',
          action: '4 个选项里有 3 个是精心编造的假话！一开始就把 4 个选项全读完只会把假记忆塞进大脑。先抓题干定位词（人名/段号/核心概念）直接进原文定位！',
          tip: '如果题干直接给了 "In the third paragraph, why does the writer mention..."，这简直是送定位，直奔第 3 段！'
        },
        {
          num: 2,
          title: '精读定位句及前后各 1 句，用 10 个中文字概括答案',
          action: '尤其留意目的题（Why does the writer mention X?）：例子本身不是答案，**例子前面那句总观点句**（或例子后面那句总结句）才是作者举这个例子的目的！',
          tip: '80% 的“作者为什么提到某例子”题，答案都藏在那个例子前一句话里！'
        },
        {
          num: 3,
          title: '带着自己的概括去扫 A–D，给每个错误项贴“错因标签”',
          action: '遇到看着很顺眼的选项先查它是不是犯了四大经典错误之一：① 原词乱拼；② 过度拔高（some→all / may→must）；③ 张冠李戴（把 A 的特点安在 B 头上）；④ 原文没提。',
          tip: '如果某选项把原文的具体描述做了一次漂亮的高级抽象同义改写，它 90% 就是真答案！'
        },
        {
          num: 4,
          title: '多选题（五选二）：全员核对法',
          action: '五选二通常集中在连续 2 段里，给 A–E 逐一做定位验证，明确标出哪 3 个错了，绝不凭语感瞎蒙。',
          tip: '遇到主旨标题题（What is the best title for the passage?）放在全篇最后做，结合首段引入与尾段结论秒选！'
        }
      ],
      traps: [
        {
          name: '四大干扰模型之①：原词拼凑（Frankenstein Option）',
          signal: '选项塞满原文原词',
          example: '原文说“早期火车票很贵，但后来修建了隧道缩短了路程。”拼凑选项："Building tunnels made early train tickets more expensive."（原词全中，因果胡编！）',
          counter: '警惕“原词浓度过高”的选项，核对主语、动词和因果方向是否真的对应！'
        },
        {
          name: '四大干扰模型之②：过度推断 / 偷换程度',
          signal: 'proves / completely / impossible / only',
          example: '原文说 "may partially explain"，选项写成 "provides a definitive explanation"。',
          counter: '学术阅读极重分寸感（hedging），把可能改成肯定、把部分改成全部一律淘汰！'
        },
        {
          name: '四大干扰模型之③：例子题误选“例子细节本身”',
          signal: 'Why does the writer mention [Example]?',
          example: '作者举了“企鹅挤在一起取暖”来证明群体合作降低能量损耗。错误选项只复述企鹅羽毛很厚，正解应是 "to illustrate how group behaviour conserves energy"。',
          counter: '例子题找“上位观点句”，不选复述例子碎片的选项！'
        }
      ],
      signals: [
        { group: '作者举例子目的信号', phrases: ['To illustrate this,', 'For instance,', 'A case in point is'], meaning: '往前退一句就是 Why does the writer mention 的标准答案！' },
        { group: '温和正确选项高频词', phrases: ['suggests that', 'partially', 'tends to', 'indicates'], meaning: '学术严谨表达，正确率远高于绝对词选项！' },
        { group: '作者真实态度信号', phrases: ['Yet this overlooks...', 'More convincingly,', 'Curiously,'], meaning: '精准指向 writer\'s attitude / view 题！' }
      ],
      quickFormula: '先定原文再看项，例子目的往前找；原词乱拼多是坑，谦虚同替真王道！'
    },
    lesson: {
      title: 'Why Boredom Sparks Creative Thinking',
      topic: '心理学与创造力 · Psychology of Creativity',
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R5_l_s1', text: 'In an era of endless smartphone feeds, modern adults treat boredom as an urgent discomfort to be eliminated within seconds.' },
            { id: 'R5_l_s2', text: 'Yet neuroscientists studying the brain\'s "default mode network" argue that brief periods of unstimulated daydreaming play a vital role in connecting distant memories into original ideas.' },
            { id: 'R5_l_s3', text: 'Consider a 2014 study by Sandi Mann, where volunteers who first spent fifteen minutes copying numbers from a dull phone directory later generated far more inventive uses for plastic cups than a control group.' }
          ]
        }
      ],
      walkthrough: [
        {
          step: '精讲 · 例子目的题（Why does the writer mention...）',
          question: 'Why does the writer mention Sandi Mann\'s 2014 phone-directory study?  A. To show that copying telephone numbers improves memory skills  B. To provide experimental support for the creative benefit of mundane tasks  C. To criticise smartphone use among university students  D. To prove that plastic cups are widely recycled',
          answer: 'B',
          evidenceSentenceIds: ['R5_l_s2', 'R5_l_s3'],
          paraphrase: ['brief periods of unstimulated daydreaming ... original ideas + phone directory study', 'experimental support for the creative benefit of mundane tasks'],
          analysis: '看到 Why does the writer mention [Sandi Mann\'s study]，立刻往前退 1 句看总观点（第 2 句：无聊放空能激发原创想法）！因此举这个抄电话簿的实验是为了“给无聊任务激发创造力提供实验佐证（B）”！',
          whyNotOther: 'A 是原词拼凑（抄号码没练记忆力，只用来让人无聊）；C 把首句的 smartphone 拉来张冠李戴；D 瞎扯塑料杯回收！'
        }
      ]
    },
    practice: {
      title: 'The Paradox of Choice in Modern Supermarkets',
      topic: '行为经济学 · Behavioural Economics',
      timeMinutes: 7,
      instruction: 'Choose the correct letter, A, B, C or D (Q1–Q2), and TWO letters A–E for Q3.',
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R5_p_s1', text: 'Conventional economics assumes that giving consumers more options always raises satisfaction, because shoppers can find a product closer to their exact preference.' },
            { id: 'R5_p_s2', text: 'However, in a famous California grocery experiment, psychologists set up tasting booths displaying either twenty-four varieties of gourmet jam or just six.' },
            { id: 'R5_p_s3', text: 'Although the larger display attracted more passers-by to stop and sample, thirty percent of visitors at the small six-jam table actually bought a jar, compared with only three percent at the oversized booth.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R5_p_s4', text: 'Follow-up research suggests this "choice overload" does not happen in every shopping context.' },
            { id: 'R5_p_s5', text: 'It strikes hardest when buyers lack clear prior preferences, feel rushed by time limits, or fear regretting an expensive mistake—whereas expert wine collectors genuinely enjoy browsing hundreds of bottles.' },
            { id: 'R5_p_s6', text: 'Consequently, successful retailers are not blindly shrinking their catalogues, but instead organising vast inventories into curated filters and clear recommendation tiers.' }
          ]
        }
      ],
      questions: [
        {
          id: 'R5_p1',
          num: 1,
          type: 'radio',
          prompt: 'What was the key finding of the California jam-tasting experiment?',
          options: [
            'A. Fewer shoppers bothered to stop when only six jam flavours were displayed.',
            'B. Shoppers were ten times more likely to purchase when offered a smaller selection.',
            'C. Gourmet jams proved too expensive for ordinary grocery shoppers.',
            'D. Offering twenty-four flavours maximised both foot traffic and total sales.'
          ],
          answer: 'B',
          evidenceSentenceIds: ['R5_p_s3'],
          paraphrasePair: ['30% bought at small table vs only 3% at oversized booth', 'ten times more likely to purchase with a smaller selection'],
          trapType: '数据换算同替 + 排除次要信息',
          hint: '定位 A 段末句，对比 30% 和 3% 这两个购买率数字！',
          explanation: '30% 正好是 3% 的十倍！A 只是吸引驻足的次要背景，并非“核心购买悖论发现”；D 说 24 种最大化销量直接与原文相反；C 未提及。正解 B！'
        },
        {
          id: 'R5_p2',
          num: 2,
          type: 'radio',
          prompt: 'According to Paragraph B, how are leading retailers responding to choice overload?',
          options: [
            'A. By banning time limits inside large supermarkets',
            'B. By cutting the total number of products they stock by half',
            'C. By helping shoppers navigate wide ranges through structured sorting',
            'D. By targeting only expert collectors who understand product differences'
          ],
          answer: 'C',
          evidenceSentenceIds: ['R5_p_s6'],
          paraphrasePair: ['organising vast inventories into curated filters and recommendation tiers', 'navigate wide ranges through structured sorting'],
          trapType: '否定排除（not blindly shrinking）+ 高级抽象同替',
          hint: '直接看 B 段最后一句话（Consequently...），注意 not blindly shrinking！',
          explanation: '原文明确说 not blindly shrinking（排除 B 砍库存），而是用精选筛选与分级推荐帮顾客梳理海量商品（structured sorting = C）！'
        },
        {
          id: 'R5_p3',
          num: 3,
          type: 'checkbox',
          prompt: 'Which TWO conditions make "choice overload" most likely to occur, according to Paragraph B? (Select TWO)',
          options: [
            'A. Buyers already possess expert knowledge of the category.',
            'B. Consumers are unsure what features they actually want beforehand.',
            'C. Customers face pressure to decide quickly.',
            'D. The retail store refuses to provide free samples.',
            'E. The product price is extremely low.'
          ],
          answer: ['B', 'C'],
          evidenceSentenceIds: ['R5_p_s5'],
          paraphrasePair: ['lack clear prior preferences / feel rushed by time limits', 'unsure beforehand / pressure to decide quickly'],
          trapType: '多选并列三条件核对',
          hint: '精读 B 段第 2 句里的三个并列条件（lack clear..., feel rushed..., fear regretting...）。',
          explanation: 'A 是反例（红酒专家反而享受挑）；D 未提；E 与 expensive mistake 相反；B 对应 lack clear prior preferences，C 对应 feel rushed by time limits！'
        }
      ]
    },
    transfer: {
      intro: '学会像考官一样识别「原词拼凑 / 过度推断 / 张冠李戴」三大戏精干扰项，Passage 3 单选也能稳拿高分！',
      mutationLab: {
        baseLabel: '原文母句',
        baseSentence: 'Although early electric trams reduced street manure in 1890s cities, utility companies initially struggled to keep overhead wires intact during heavy ice storms.',
        mutations: [
          {
            verdict: '✅ 正确同替选项',
            badgeClass: 'mut-true',
            statement: 'Severe winter weather created technical maintenance obstacles for early tram operators.',
            changedWords: 'heavy ice storms → Severe winter weather / struggled to keep intact → technical obstacles',
            why: '朴素优雅的同义改写，逻辑严丝合缝！'
          },
          {
            verdict: '❌ 过度推断戏精',
            badgeClass: 'mut-false',
            statement: 'Ice storms forced cities to abandon electric trams completely.',
            changedWords: 'struggled（遇到困难）→ forced to abandon completely（彻底放弃）',
            why: '夸大结果程度，典型过度推断！'
          },
          {
            verdict: '❌ 原词拼凑戏精',
            badgeClass: 'mut-ng',
            statement: 'Street manure damaged the overhead electric wires of 1890s trams.',
            changedWords: '把前半句的 street manure 和后半句的 overhead wires 强行拼接成因果！',
            why: '满眼都是原文原词，却是完全胡扯的拼凑怪！'
          }
        ]
      },
      crossTopicMini: {
        title: 'Why Left-Handedness Survived Human Evolution',
        topic: '跨学科迁移 · 进化生物学',
        instruction: '先读题干进文定位，再排掉 3 个戏精选项选出唯一正解！',
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R5_t_s1', text: 'Across every recorded culture, roughly ten percent of people favour their left hand, a ratio that has remained remarkably constant for at least five millennia.' },
              { id: 'R5_t_s2', text: 'Evolutionary biologists explain this stability through the "fighting hypothesis": in one-on-one combat—and today in interactive sports like fencing or boxing—left-handers enjoy a surprise advantage simply because opponents spend ninety percent of their time practising against right-handers.' },
              { id: 'R5_t_s3', text: 'Yet if left-handers ever became the majority, that element of surprise would vanish, keeping the trait permanently rare.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R5_t1',
            num: 1,
            type: 'radio',
            prompt: 'Why does the writer mention fencing and boxing in Paragraph A?',
            options: [
              'A. To argue that left-handed athletes train harder than right-handed ones',
              'B. To give modern examples of how rarity creates an unexpected tactical edge',
              'C. To show that ancient combat techniques are still taught in sports clubs',
              'D. To prove that ninety percent of professional boxers are right-handed'
            ],
            answer: 'B',
            evidenceSentenceIds: ['R5_t_s2'],
            paraphrasePair: ['enjoy a surprise advantage because opponents practise against right-handers', 'modern examples of how rarity creates a tactical edge'],
            trapType: '例子目的题（找例子服务的上位观点）',
            hint: '看看 fencing and boxing 是为了支撑前面哪个“核心假说”？',
            explanation: '原文用“and today in interactive sports like fencing or boxing”承接 fighting hypothesis，说明左撇子靠稀缺带来的出其不意战术优势（B）。A/C 均未提，D 是偷换 90% 对象（90% 是对手训练时间，不是职业拳手比例）。'
          }
        ]
      },
      paraphraseChain: [
        { coreMeaning: '筛选与分级', expressions: ['curated filters', 'recommendation tiers', 'structured sorting', 'categorised'] },
        { coreMeaning: '出人意料的优势', expressions: ['surprise advantage', 'tactical edge', 'unexpected benefit'] },
        { coreMeaning: '时间紧迫', expressions: ['feel rushed', 'time limits', 'pressure to decide quickly', 'under time constraints'] },
        { coreMeaning: '实验佐证', expressions: ['experimental support', 'empirical evidence', 'study demonstrates'] }
      ],
      examinerChallenge: {
        prompt: '【考官视角反推】在 Passage 3 单选题里，如果两个选项你二选一拿不准：选项 A 用了原文里 4 个原封不动的生僻专业词，选项 B 没用原词但用了温和的 "suggests that... may partly reflect..."，通常该优先重点验哪一个？',
        options: [
          '闭眼选 A，原词越多越保险！',
          '高度警惕 A 是原词拼凑怪，优先把 B 的语义放回原文逐字比对，温和同替选项往往是真答案！',
          '两个都别选，改选 C。'
        ],
        correctIndex: 1,
        explanation: 'Passage 3 单选高分铁律：原词堆砌项 70%+ 是拼凑陷阱，而使用温和学术表达 + 同义改写的选项往往才是考官真正藏起来的满分答案！'
      },
      checklist: [
        '先读题干进文定位，暂时不看 4 个选项，避免被假选项洗脑。',
        '遇到 Why does the writer mention [例子]，先读例子前面那句总观点句！',
        '给每个排除的选项贴错因标签（拼凑 / 过度推断 / 张冠李戴 / 未提及）。',
        '警惕绝对词选项（all / completely / proves），尊重原文的学术温和度！'
      ]
    }
  },

  /* ==================== R6: 人名/年代/特征配对 Matching Features ==================== */
  {
    id: 'R6',
    code: 'R6',
    name: '人名与特征配对',
    enName: 'Matching Features (Researchers / Periods / Theories)',
    orderRule: '完全乱序（靠大写人名全篇圈扫秒定位！）',
    orderType: 'unordered',
    difficulty: '中等难度 · 极易掉“引述嵌套”坑',
    weight: 'Passage 2 & 3 高频出现',
    tagline: '大写人名全篇先圈出 + 从最罕见人名下手 + 防“A引用B观点”',
    eli5: {
      title: '玩“连连看”之前，先拿荧光笔把全篇文章里所有人名全圈出来！',
      analogy: '如果框里有 4 位教授（A 史密斯、B 陈、C 佩雷斯、D 琼斯），别傻傻拿第 1 题满篇找观点！反过来干：先花 20 秒在文章里把这 4 个大写人名全部圈出来！如果发现 D 琼斯全文只露面过 1 次，先读他那 1 句话，瞬间就能把他对应的题秒掉，效率翻倍！',
      miniRule: '一句话口诀：先圈全篇大写名，先做只露一次脸的；盯紧引号谁说话，别把引用当本人！'
    },
    playbook: {
      coreLogic: '人名/年代/机构配对虽然乱序，但它天生自带全雅思最耀眼的视觉路标——**大写字母（人名/地名）和阿拉伯数字（年份）**！用「由人找题（反向扫描法）」替代「由题找人」，并严防学术文章里最阴险的**“A 引用 B 的观点”嵌套陷阱**，正确率可飙到 95%+！',
      steps: [
        {
          num: 1,
          title: '反向战略：先在原文圈出框里所有 A–D 人名/年代！',
          action: '不要拿 5 道长长的观点题干去原文盲找！先拿框里 A–D 四个大写姓氏，20 秒内把它们在全文每一次出现（包括代词 he/she/they 延续的下一句！）全部用荧光笔标出来！',
          tip: '注意同一位学者在文章里可能分散出现在 2 个不同段落（例如第 2 段和第 5 段），一定要扫完最后一页，别漏掉二次出场！'
        },
        {
          num: 2,
          title: '柿子挑软的捏：从“出现次数最少”的人名先做！',
          action: '如果 Dr. Novak 全文只出现 1 次，立刻精读她那 1–2 句话，再回头去 4–6 道题里认领属于她的观点！',
          tip: '记得看指令有没有 NB（人名可复用）——绝大多数人名配对题都允许同一个人名配 2 道题！'
        },
        {
          num: 3,
          title: '抓“直接引语引号”与“观点动词”',
          action: '学者的核心观点通常紧跟在这些动词后：argues / contends / cautions / points out / maintains / doubts，或者直接写在双引号 `"..."` 里！',
          tip: '如果学者说完一句还接着写 "She adds that..."，别漏读紧跟着的下一句！'
        },
        {
          num: 4,
          title: '终极排雷：识破“A 引用/反驳 B”嵌套句！',
          action: '看清主语到底是谁！如："Unlike Patel, who assumed sleep was passive, Gomez demonstrated that brains actively replay memories." 前半句观点归 Patel，后半句才归 Gomez！',
          tip: '遇到 "As Smith cites from Brown\'s 1998 study..."——那是 Brown 的发现，不是 Smith 的！'
        }
      ],
      traps: [
        {
          name: '引述嵌套陷阱（A cites / critiques B）',
          signal: 'Unlike X, Y argues... / X dismisses Y\'s claim that...',
          example: '"Dr. Lee rejects Carter\'s theory that early trade relied solely on silver coins." 问谁认为早期贸易只靠银币？是 Carter，不是 Lee！',
          counter: '看到 reject / challenge / unlike / quote 时立刻用竖线劈开句子，标清左右各自归谁！'
        },
        {
          name: '漏看二次出场陷阱',
          signal: '同一学者在第 2 段和第 6 段各说了一句话',
          example: '第 2 段只介绍了 Prof. Diaz 的身份，真正的重磅观点藏在第 6 段他第二次出场时！',
          counter: '第一步全篇扫人名时必须扫到底，把同一人名的所有落点都点亮！'
        },
        {
          name: '漏读代词延续句',
          signal: 'Dr. Kim says X. He further warns that Y.',
          example: '只读了带 Kim 名字的那一句，漏掉了下一句 He further warns that Y（而题目正好考 Y！）。',
          counter: '锁定人名后，必须顺着 he / she / the researcher / they 往下读到换主语为止！'
        }
      ],
      signals: [
        { group: '本人观点引导词', phrases: ['contends that', 'maintains that', 'warns that', 'demonstrated that'], meaning: '紧跟其后的才是该学者的亲生观点！' },
        { group: '引述反驳劈分词', phrases: ['unlike X, Y...', 'challenges X\'s claim', 'building on X\'s work'], meaning: '立刻区分旧观点（X）vs 新观点（Y）！' },
        { group: '观点延续信号', phrases: ['She adds that', 'He further notes', 'In their view'], meaning: '同一个人还在说话，千万别提前停读！' }
      ],
      quickFormula: '先圈全篇大写名，先做只露一次脸；顺着代词读到底，见到反驳切两半！'
    },
    lesson: {
      title: 'Debating the Purpose of Ancient Cave Art',
      topic: '考古学争鸣 · Archaeological Theories',
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R6_l_s1', text: 'For much of the twentieth century, French prehistorian Henri Breuil popularized the "hunting magic" hypothesis, arguing that Ice Age artists painted bison deep underground to ensure successful hunts.' },
            { id: 'R6_l_s2', text: 'However, later bone excavations undermined Breuil\'s claim: the animals depicted most frequently on cave walls rarely matched the species hunters actually ate at nearby campsites.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R6_l_s3', text: 'Challenging Breuil\'s ritual explanation, archaeologist Steven Mithen proposed that cave paintings functioned as practical field guides, encoding seasonal migration clues and animal tracks to educate young hunters.' },
            { id: 'R6_l_s4', text: 'Meanwhile, acoustic researcher Iegor Reznikoff noticed a striking pattern across French caverns: images tended to cluster precisely at spots where human voices echoed loudest, suggesting chants and music accompanied viewing.' }
          ]
        }
      ],
      walkthrough: [
        {
          step: '反向秒杀 1 · 唯一出场学者 Iegor Reznikoff',
          question: '观点匹配：Paintings were deliberately positioned in locations with strong sound resonance.  [A. Henri Breuil  B. Steven Mithen  C. Iegor Reznikoff]',
          answer: 'C',
          evidenceSentenceIds: ['R6_l_s4'],
          paraphrase: ['cluster precisely at spots where human voices echoed loudest', 'positioned in locations with strong sound resonance'],
          analysis: '全篇圈名后，Reznikoff 只在 B 段末句露脸 1 次，且自带 acoustic（声学）与 echoed loudest（回声最响），一秒匹配 C！',
          whyNotOther: '最罕见人名先做，省去乱猜时间。'
        },
        {
          step: '反驳句劈分 2 · Challenging Breuil, Steven Mithen...',
          question: '观点匹配：Cave images served as instructional material to pass hunting knowledge to youth.',
          answer: 'B',
          evidenceSentenceIds: ['R6_l_s3'],
          paraphrase: ['practical field guides ... educate young hunters', 'instructional material to pass knowledge to youth'],
          analysis: '注意 B 段首句同时出现 Breuil 和 Mithen！用逗号劈开：Challenging Breuil 是反驳旧观点，真正提出 field guides / educate young hunters 的主语是 Steven Mithen（B）！',
          whyNotOther: '千万别看到句首大写 Breuil 就手滑选 A！'
        }
      ]
    },
    practice: {
      title: 'The Future of Four-Day Workweeks',
      topic: '现代职场与管理学 · Organisational Studies',
      timeMinutes: 7,
      instruction: 'Match each statement (1–4) with the correct researcher (A, B, or C). NB: You may use any letter more than once.',
      wordBankTitle: '研究人员名单 List of Researchers',
      wordBank: [
        { key: 'A', text: 'Dr. Tessa Lindqvist' },
        { key: 'B', text: 'Professor Kenji Sato' },
        { key: 'C', text: 'Dr. Amara Osei' }
      ],
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R6_p_s1', text: 'Following large-scale trials in Iceland and the UK, economists are sharply divided over whether a four-day workweek with full pay can succeed across every industry.' },
            { id: 'R6_p_s2', text: 'Dr. Tessa Lindqvist, who tracked sixty-one British companies over twelve months, reports that revenue stayed steady largely because teams cut pointless status meetings and automated repetitive admin.' },
            { id: 'R6_p_s3', text: 'She warns, however, that simply cramming forty hours of tasks into four ten-hour shifts backfires by exhausting staff rather than raising efficiency.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R6_p_s4', text: 'While applauding Lindqvist\'s findings in office firms, Professor Kenji Sato points out that hospitals, emergency services, and retail shops require continuous seven-day coverage, meaning shorter weeks would force them to hire costly extra staff.' },
            { id: 'R6_p_s5', text: 'Offering a different angle, labour historian Dr. Amara Osei reminds critics that identical cost alarms were raised a century ago when factories moved from six-day weeks to the five-day weekend—a shift that eventually boosted consumer spending.' },
            { id: 'R6_p_s6', text: 'Later in her report, Lindqvist also observes that smaller companies adopted flexible schedules much faster than rigid multinational corporations.' }
          ]
        }
      ],
      questions: [
        {
          id: 'R6_p1',
          num: 1,
          type: 'select',
          prompt: 'Certain sectors that must stay open daily would face higher staffing expenses under shorter weeks.',
          options: ['A', 'B', 'C'],
          answer: 'B',
          evidenceSentenceIds: ['R6_p_s4'],
          paraphrasePair: ['require continuous seven-day coverage ... hire costly extra staff', 'stay open daily ... higher staffing expenses'],
          trapType: '引述嵌套（While applauding Lindqvist, Sato points out...）',
          hint: 'B 段首句同时出现了 Lindqvist 和 Sato，看谁提出了医院/零售业要雇更多人的担忧！',
          explanation: 'While applauding Lindqvist 是赞赏前者，真正 points out 需要 7 天运转且要雇额外高成本员工的是 B. Professor Kenji Sato！'
        },
        {
          id: 'R6_p2',
          num: 2,
          type: 'select',
          prompt: 'Historical opposition to shortening the workweek proved overly pessimistic in the long run.',
          options: ['A', 'B', 'C'],
          answer: 'C',
          evidenceSentenceIds: ['R6_p_s5'],
          paraphrasePair: ['identical cost alarms a century ago ... shift eventually boosted spending', 'Historical opposition proved overly pessimistic'],
          trapType: '罕见人名先秒杀（labour historian）',
          hint: '全篇只有一位“劳工历史学家（labour historian）”，秒定 B 段第 2 句！',
          explanation: 'Dr. Amara Osei 以百年前 6 天改 5 天工作制时的同样质疑为例，指出最终反而拉动消费，对应 C！'
        },
        {
          id: 'R6_p3',
          num: 3,
          type: 'select',
          prompt: 'Compressing five days of work into overly long daily shifts harms worker energy.',
          options: ['A', 'B', 'C'],
          answer: 'A',
          evidenceSentenceIds: ['R6_p_s3'],
          paraphrasePair: ['She warns ... cramming 40 hours into four 10-hour shifts backfires by exhausting staff', 'Compressing work into overly long shifts harms energy'],
          trapType: '代词延续句（She warns...）',
          hint: '这句话里没直接写人名，只写了 She warns——往前找上一句主语是谁！',
          explanation: 'A 段第 3 句的 She 指代前一句的 Dr. Tessa Lindqvist（A），警告把 40 小时硬塞进 4 个十小时班只会累垮员工！'
        },
        {
          id: 'R6_p4',
          num: 4,
          type: 'select',
          prompt: 'Smaller businesses found it easier to transition to new schedules than large global firms.',
          options: ['A', 'B', 'C'],
          answer: 'A',
          evidenceSentenceIds: ['R6_p_s6'],
          paraphrasePair: ['Later in her report, Lindqvist observes smaller companies adopted faster than multinationals', 'Smaller businesses ... easier than large global firms'],
          trapType: '同一人名二次出场 + NB 复选！',
          hint: '别以为 Lindqvist 只在 A 段出现！扫到 B 段最后一句看看谁又回来了！',
          explanation: '超经典二次出场！Lindqvist 在 B 段末句再次露面提出小公司比跨国大企业转型更快，且指令带 NB 允许复选，再次选 A！'
        }
      ]
    },
    transfer: {
      intro: '人名配对还有两个常见孪生变式：「年代/时期特征配对」和「物种/地点特征配对」——方法完全一模一样，都是先全篇圈扫锚点再逐一认领！',
      mutationLab: {
        baseLabel: '最阴险的引述嵌套母句（一眼劈两半！）',
        baseSentence: 'Dismissing Morales\'s suggestion that ancient Maya droughts resulted purely from volcanic winters, climate modeller Dr. Chen demonstrated that widespread forest clearance amplified regional drying by up to thirty percent.',
        mutations: [
          {
            verdict: '归属 Morales',
            badgeClass: 'mut-var',
            statement: 'Volcanic activity alone was responsible for the Maya drought.',
            changedWords: 'Dismissing Morales\'s suggestion that...',
            why: '虽然被陈博士驳斥了，但“火山导致干旱”确实是 Morales 的观点！'
          },
          {
            verdict: '归属 Dr. Chen',
            badgeClass: 'mut-true',
            statement: 'Human deforestation significantly worsened dry conditions in the Maya region.',
            changedWords: 'widespread forest clearance amplified regional drying',
            why: '主句主语 Dr. Chen 证明的才是砍伐森林加剧干旱！'
          },
          {
            verdict: '❌ 常见误选坑',
            badgeClass: 'mut-false',
            statement: '看到句首 Morales + 句尾 forest clearance 就把砍树安在 Morales 头上',
            changedWords: '没把 Dismissing 引导的让步/反驳从句劈开！',
            why: '记住：看到 Dismissing / Rejecting / Unlike 立刻拿笔在逗号处切一刀！'
          }
        ]
      },
      crossTopicMini: {
        title: 'Three Eras of European Mapmaking',
        topic: '跨学科迁移 · 制图史（时期特征配对变式）',
        instruction: '把人名换成「历史时期 A / B / C」，用同样的全篇圈扫法完成匹配！',
        wordBankTitle: '历史时期选项 Periods (A–C)',
        wordBank: [
          { key: 'A', text: 'Medieval Mappa Mundi (13th century)' },
          { key: 'B', text: 'Portolan Sea Charts (14th–15th centuries)' },
          { key: 'C', text: 'Mercator Projection (16th century)' }
        ],
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R6_t_s1', text: 'Thirteenth-century medieval Mappa Mundi were never meant to guide travellers down roads; instead, monks placed Jerusalem at the centre to express religious cosmology rather than geographic scale.' },
              { id: 'R6_t_s2', text: 'By contrast, Mediterranean sailors in the 1300s produced Portolan charts crisscrossed with compass lines that recorded actual coastlines with astonishing accuracy, though they covered only coastal ports rather than inland terrain.' },
              { id: 'R6_t_s3', text: 'In 1569, Gerardus Mercator solved open-ocean navigation by drawing constant compass bearings as straight lines, a mathematical triumph that nevertheless grossly inflated the apparent size of polar landmasses like Greenland.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R6_t1',
            num: 1,
            type: 'select',
            prompt: 'Prioritised spiritual symbolism over literal physical measurements.',
            options: ['A', 'B', 'C'],
            answer: 'A',
            evidenceSentenceIds: ['R6_t_s1'],
            paraphrasePair: ['express religious cosmology rather than geographic scale', 'spiritual symbolism over literal measurements'],
            trapType: '时期锚定 + 抽象同替',
            hint: '盯住 religious cosmology（宗教宇宙观）对应哪个时期？',
            explanation: '中世纪 Mappa Mundi 把耶路撒冷放中央表达宗教观而非比例尺，对应 A！'
          },
          {
            id: 'R6_t2',
            num: 2,
            type: 'select',
            prompt: 'Made ocean route plotting simpler at the cost of distorting high-latitude land sizes.',
            options: ['A', 'B', 'C'],
            answer: 'C',
            evidenceSentenceIds: ['R6_t_s3'],
            paraphrasePair: ['bearings as straight lines ... grossly inflated polar landmasses', 'route plotting simpler ... distorting high-latitude sizes'],
            trapType: '利弊同句表达',
            hint: 'polar landmasses（极地陆地如格陵兰）对应 high-latitude land！',
            explanation: '墨卡托投影用直线标定航向却严重夸大了格陵兰等极地面积，对应 C！'
          }
        ]
      },
      paraphraseChain: [
        { coreMeaning: '反驳 / 否定前人', expressions: ['dismissing', 'challenging', 'rejecting', 'undermining', 'unlike X'] },
        { coreMeaning: '提出 / 论证', expressions: ['contends', 'proposes', 'maintains', 'demonstrates', 'observes'] },
        { coreMeaning: '跨国大企业', expressions: ['multinational corporations', 'large global firms', 'international conglomerates'] },
        { coreMeaning: '扭曲 / 夸大面积', expressions: ['grossly inflated', 'distorted', 'exaggerated scale'] }
      ],
      examinerChallenge: {
        prompt: '【考官视角反推】在人名配对题中，如果原文写 "As Dr. Patel notes, citing earlier fieldwork by Dr. Rossi, coastal kelp forests recover fastest after cold winters."，那么“海带林在冷冬后恢复最快”是谁的早期实地发现？',
        options: [
          'Dr. Patel（因为 Patel 出现在句子最前面）',
          'Dr. Rossi（因为 citing earlier fieldwork by Dr. Rossi 明确指明了真正出处！）',
          '两人都反对这个观点。'
        ],
        correctIndex: 1,
        explanation: '极阴险的“借花献佛”引述结构！Patel 只是转述引用了（citing）Rossi 的早期实地调研，因此这项发现的原始归属者是 Dr. Rossi！'
      },
      checklist: [
        '做题第一步先全篇圈出选项框里所有大写人名/年代，别漏掉文章后半段的二次出场！',
        '先做全文只露脸 1 次的“独苗”人名，迅速拿分并缩小剩余范围。',
        '锁定人名后务必顺着代词（he / she / they）往下读完整个观点块。',
        '遇到 Unlike / Rejecting / Citing 立刻一刀劈开句子，分清谁的观点归谁！'
      ]
    }
  },

  /* ==================== R7: 句子首尾配对 & 流程图 ==================== */
  {
    id: 'R7',
    code: 'R7',
    name: '句尾配对与流程图',
    enName: 'Matching Sentence Endings & Flow-chart / Diagram',
    orderRule: '严格顺序出题',
    orderType: 'ordered',
    difficulty: '语法+逻辑双保险 · 掌握套路极易拿满分',
    weight: '占比约 8%–12%',
    tagline: '先用语法衔接缩圈 + 再回原文核逻辑 + 流程图盯工序箭头',
    eli5: {
      title: '句子首尾配对 = “拼乐高积木”，先看接口能不能卡上（语法），再看颜色对不对（原文意思）！',
      analogy: '前半句结尾是 "prevented early farmers from..."，那后半句接口 100% 必须是动词 -ing（比如 expanding...）！8 个尾巴里通常只有 1–2 个能严丝合缝卡进这个语法接口，再回原文看 3 秒逻辑，简直是白捡分！',
      miniRule: '一句话口诀：先查语法卡接口，8 选 1 秒变 2 选 1；回文核对因果转折，绝不凭语感瞎拼！'
    },
    playbook: {
      coreLogic: '句子首尾配对（Matching Sentence Endings）是雅思阅读里「最被低估的送分题」：① 它严格**按原文顺序出题**；② 拼成的完整英文句子必须同时满足**语法无误**（主谓一致、介词搭配、冠词单复数、时态呼应）与**原文逻辑等价**（不是“看着合理就行”，必须原文真的这么说！）。流程图题则抓步骤顺序词与因果箭头，同样顺序集中！',
      steps: [
        {
          num: 1,
          title: '先读前半句（题干），做两件事：定原文位置 + 判结尾语法接口',
          action: '圈出题干关键词去原文定位，同时看前半句最后一个词：是介词（from / by / of）？是单数/复数主语？是 because / although？这决定了后半句必须长什么样！',
          tip: '不要把 A–G 七个后半句全背下来——每做一题先用语法筛掉不搭的尾巴！'
        },
        {
          num: 2,
          title: '进原文读懂逻辑，再回到尾巴池“精准认亲”',
          action: '注意！有时 A 和 D 两个尾巴在语法和常识上都很顺口，但只有其中 1 个跟原文意思吻合——所以**千万别光靠语感不回原文就瞎连！**',
          tip: '前后半句衔接处常考因果、让步（although / despite）或目的，务必核对原文的逻辑方向没反！'
        },
        {
          num: 3,
          title: '每选走一个尾巴立刻划掉（单选不复用）',
          action: '句子首尾配对的 A–G 尾巴每个最多用一次，且尾巴总数比题数多 2–3 个（多余的是干扰项）。越往后候选项越少！',
          tip: '如果发现只剩 1 题却有 2 个语法都通的尾巴，立刻回查两个尾巴里的细节限定词（如时间、对象、否定词）！'
        },
        {
          num: 4,
          title: '流程图/结构图题：先顺箭头找“工序锚点词”',
          action: '先看图表标题和第一个方框里的已知名词，定位到原文集中讲解工艺/过程的那 1–2 段，然后顺着 first → next → once → finally 依次抓原词填空！',
          tip: '流程图特别爱考被动语态（is heated / is crushed / is separated from），核对空格前后的介词和字数限制！'
        }
      ],
      traps: [
        {
          name: '“语感很通顺但原文没说”陷阱',
          signal: '不回原文凭常识直接连线',
          example: '前半句 "Heavy rainfall in 1920..." 尾巴 A 写 "...destroyed coastal farmland"（超级合理！），但原文其实说 1920 年暴雨 "...triggered an unexpected boom in umbrella exports"！',
          counter: '语法只用来“缩圈”，最终拍板必须 100% 回原文验货！'
        },
        {
          name: '逻辑方向反转陷阱',
          signal: 'despite / although / rather than',
          example: '前半句 "Despite high ticket prices,..." 后面必须接“仍然受欢迎/卖得好”这种反差转折，不能接“游客很少”！',
          counter: '圈出句首 Despite / Although / Unless，提前预判后半句感情色彩必须反转！'
        },
        {
          name: '流程图漏看“两步合一”的倒装描述',
          signal: 'Before X happens, Y is done',
          example: '原文说 "Before the pulp is dried, workers bleach it with steam." 注意漂白在前、烘干在后！',
          counter: '遇到 before / prior to / once / after 务必理清真实先后顺序！'
        }
      ],
      signals: [
        { group: '语法强约束接口', phrases: ['prevented ... from + [V-ing]', 'enabled ... to + [V原形]', 'resulted in + [名词]'], meaning: '直接筛掉 70% 语法不兼容的尾巴！' },
        { group: '逻辑方向锁定词', phrases: ['Despite...', 'Because of...', 'Unless...', 'Whereas...'], meaning: '锁定前后半句是顺承因果还是反差转折！' },
        { group: '流程图顺序路标', phrases: ['Initially', 'Prior to', 'Subsequently', 'Once cooled'], meaning: '顺着箭头把原文流程拆成 1-2-3 步！' }
      ],
      quickFormula: '先查语法卡接口，逻辑方向看连词；语法缩圈不瞎蒙，回文验货稳连线！'
    },
    lesson: {
      title: 'How Geothermal District Heating Transformed Reykjavik',
      topic: '可再生能源工程 · Geothermal Engineering',
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R7_l_s1', text: 'In the 1920s, Iceland\'s capital Reykjavik suffered from thick winter coal smog because nearly every home burned imported fuel.' },
            { id: 'R7_l_s2', text: 'Although early engineers knew boiling springs lay beneath the city, high drilling expenses initially discouraged municipal leaders from funding a city-wide pipe network.' },
            { id: 'R7_l_s3', text: 'Once the 1970s oil crisis sent imported fuel prices soaring, however, Iceland invested heavily in insulated pipelines that now heat ninety percent of homes—and even keep downtown pavements snow-free during winter.' }
          ]
        }
      ],
      walkthrough: [
        {
          step: '语法卡接口 + 原文逻辑验货 1',
          question: 'High upfront drilling costs originally prevented Reykjavik officials from...  [尾巴池：A. building a municipal hot-water grid  B. caused thick coal smog across downtown  C. melted winter snow on city pavements]',
          answer: 'A',
          evidenceSentenceIds: ['R7_l_s2'],
          paraphrase: ['discouraged municipal leaders from funding a city-wide pipe network', 'prevented officials from building a municipal hot-water grid'],
          analysis: '① 语法秒杀：from 后面只能接动名词 V-ing！B (caused) 和 C (melted) 都是过去式动词直接语法出局，只剩 A (building)！② 原文核对：discouraged from funding a city-wide network = prevented from building a municipal grid，100% 双锁命中！',
          whyNotOther: '光靠语法接口就已经秒杀 B 和 C，回原文只需 2 秒确认！'
        },
        {
          step: '因果逻辑验货 2',
          question: 'A sudden jump in global oil costs during the 1970s prompted Iceland to...  [尾巴池：D. ban coal imports permanently  E. accelerate large-scale geothermal pipeline construction]',
          answer: 'E',
          evidenceSentenceIds: ['R7_l_s3'],
          paraphrase: ['oil crisis sent prices soaring → invested heavily in insulated pipelines', 'prompted Iceland to accelerate geothermal pipeline construction'],
          analysis: 'D 和 E 语法都符合 to + 动词原形，但回原文第 3 句核对：1970 年代石油危机推动冰岛大举投资绝热管道（E），原文并未提“永久禁止煤炭进口（D）”！',
          whyNotOther: '当两个尾巴语法都通时，绝对靠原文事实一锤定音！'
        }
      ]
    },
    practice: {
      title: 'The Making of Traditional Japanese Washi Paper',
      topic: '传统工艺与流程 · Craft & Process',
      timeMinutes: 7,
      instruction: 'Questions 1–2: Complete each sentence with the correct ending (A–E). Questions 3–4: Complete the flow-chart using ONE WORD ONLY from the passage.',
      wordBankTitle: '第 1–2 题句尾选项池 (A–E)',
      wordBank: [
        { key: 'A', text: 'produces sheets far more durable than wood-pulp paper.' },
        { key: 'B', text: 'preventing freshly dipped fibres from sinking too rapidly in the vat.' },
        { key: 'C', text: 'was banned during the nineteenth century due to timber shortages.' },
        { key: 'D', text: 'allows artisans to separate the pale inner bark cleanly.' },
        { key: 'E', text: 'importing chemical bleaches from European mills.' }
      ],
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R7_p_s1', text: 'Unlike industrial paper made from short, brittle wood fibres, handmade Japanese washi is crafted from the long, interwoven inner bark of the kozo mulberry shrub, yielding sheets strong enough to last over a thousand years.' },
            { id: 'R7_p_s2', text: 'Artisans harvest young kozo branches in midwinter and steam them in huge cauldrons, a step that loosens the dark outer skin so it can be stripped cleanly from the pale inner bark.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R7_p_s3', text: 'Next, the cleaned bark is boiled with wood ash to soften the fibres, then rinsed repeatedly in icy mountain streams where sunlight naturally bleaches the strands white without harsh chemicals.' },
            { id: 'R7_p_s4', text: 'Before dipping their bamboo screens into the pulp vat, papermakers stir in a slippery plant mucilage called neri, which thickens the water and keeps the long fibres suspended evenly instead of sinking to the bottom.' },
            { id: 'R7_p_s5', text: 'Finally, wet sheets are brushed smoothly onto wooden drying boards and left outdoors to dry in the sun.' }
          ]
        }
      ],
      questions: [
        {
          id: 'R7_p1',
          num: 1,
          type: 'select',
          prompt: '[句尾配对] Relying on long inner mulberry fibres rather than short wood pulp...',
          options: ['A', 'B', 'C', 'D', 'E'],
          answer: 'A',
          evidenceSentenceIds: ['R7_p_s1'],
          paraphrasePair: ['yielding sheets strong enough to last over a thousand years', 'produces sheets far more durable than wood-pulp paper'],
          trapType: '语法接口（单数动名词主语 + 三单动词）+ 原文核对',
          hint: '动名词短语作主语，后面必须接三单谓语动词（produces / allows）！',
          explanation: '语法先把 B/C/E 缩圈排除，剩下 A 和 D；回看 A 段第 1 句讲的是长纤维造出极其耐用的纸，秒选 A！'
        },
        {
          id: 'R7_p2',
          num: 2,
          type: 'select',
          prompt: '[句尾配对] Papermakers mix plant mucilage called neri into the water vat, thereby...',
          options: ['A', 'B', 'C', 'D', 'E'],
          answer: 'B',
          evidenceSentenceIds: ['R7_p_s4'],
          paraphrasePair: ['keeps the long fibres suspended evenly instead of sinking', 'preventing freshly dipped fibres from sinking too rapidly'],
          trapType: '语法接口（thereby + V-ing）',
          hint: '盯住题干末尾 thereby——它后面语法上只能接 V-ing 分词（B 或 E）！',
          explanation: 'thereby 后接 V-ing，剩下 B 和 E；B 段第 2 句明确说 neri 让纤维悬浮不下沉，对应 B！'
        },
        {
          id: 'R7_p3',
          num: 3,
          type: 'text',
          maxWords: 1,
          prompt: '[流程图 Step 2 · ONE WORD] Boiled fibres are washed in cold mountain streams and naturally whitened by __________.',
          answer: 'sunlight',
          acceptedAnswers: ['sunlight'],
          evidenceSentenceIds: ['R7_p_s3'],
          paraphrasePair: ['where sunlight naturally bleaches the strands white', 'naturally whitened by ____'],
          trapType: '流程图主被动转换',
          hint: '找 B 段第 1 句里的 icy mountain streams 和 bleaches ... white！',
          explanation: '主动变被动：sunlight bleaches → whitened by sunlight，精准填入 ONE WORD：sunlight。'
        },
        {
          id: 'R7_p4',
          num: 4,
          type: 'text',
          maxWords: 1,
          prompt: '[流程图 Step 4 · ONE WORD] Newly formed wet sheets are brushed flat onto wooden __________ for outdoor sun-drying.',
          answer: 'boards',
          acceptedAnswers: ['boards'],
          evidenceSentenceIds: ['R7_p_s5'],
          paraphrasePair: ['brushed smoothly onto wooden drying boards', 'brushed flat onto wooden ____'],
          trapType: '流程图复数名词（空前已有 wooden）',
          hint: '顺着 Finally 找到 B 段末句，注意空前已有 wooden 且限 ONE WORD！',
          explanation: '原文为 wooden drying boards，限 ONE WORD ONLY 且空前无冠词，取核心复数名词 boards！'
        }
      ]
    },
    transfer: {
      intro: '最后来一关语法+逻辑双保险变式：感受「Before / Once」时间倒装流程图 + 句尾逻辑转折配对！',
      mutationLab: {
        baseLabel: '流程图高频倒装母句',
        baseSentence: 'Before raw cocoa beans can be roasted to release their aroma, farmers must ferment them beneath banana leaves for up to a week and dry them thoroughly in the sun.',
        mutations: [
          {
            verdict: 'Step 1（真正第一步）',
            badgeClass: 'mut-true',
            statement: 'Ferment beans under banana leaves',
            changedWords: '虽然出现在句中，但句首 Before 把 roasting 推到了后面！',
            why: '做流程图见到 Before A, do B → 顺序永远是先 B 后 A！'
          },
          {
            verdict: 'Step 2（中间步骤）',
            badgeClass: 'mut-var',
            statement: 'Dry thoroughly in sunlight',
            changedWords: 'and dry them thoroughly',
            why: '紧跟发酵之后、烘焙之前。'
          },
          {
            verdict: 'Step 3（最后才烘焙）',
            badgeClass: 'mut-false',
            statement: 'Roast beans to develop flavour/aroma',
            changedWords: '句首 Before 引导的其实是最后一步！',
            why: '直接按句子阅读顺序填 roasting 进 Step 1 的同学必中招！'
          }
        ]
      },
      crossTopicMini: {
        title: 'How Desalination Plants Turn Seawater Drinkable',
        topic: '跨学科迁移 · 海水淡化工艺',
        instruction: 'Q1 选择正确句尾（A–C）；Q2 用 ONE WORD ONLY 填流程图空缺。',
        wordBankTitle: 'Q1 句尾池 (A–C)',
        wordBank: [
          { key: 'A', text: 'requires far less electrical energy than boiling seawater.' },
          { key: 'B', text: 'removing tiny grains of sand and algae that would clog delicate membranes.' },
          { key: 'C', text: 'can double the salinity of drinking water.' }
        ],
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R7_t_s1', text: 'Modern reverse-osmosis plants force salty ocean water at high pressure through ultra-fine polymer membranes that let freshwater molecules pass while blocking dissolved salts.' },
              { id: 'R7_t_s2', text: 'Prior to reaching these expensive membranes, however, incoming seawater must pass through coarse sand-and-gravel filters to trap algae and grit that would otherwise ruin the pores.' },
              { id: 'R7_t_s3', text: 'Compared with older thermal plants that boil ocean water into steam, modern reverse osmosis consumes significantly less electricity.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R7_t1',
            num: 1,
            type: 'select',
            prompt: '[句尾配对] Compared with traditional boiling-based desalination, modern reverse osmosis...',
            options: ['A', 'B', 'C'],
            answer: 'A',
            evidenceSentenceIds: ['R7_t_s3'],
            paraphrasePair: ['consumes significantly less electricity', 'requires far less electrical energy'],
            trapType: '语法三单接口 + 对比句同替',
            hint: '主语为单数 modern reverse osmosis，直接锁定谓语动词 requires / can，再回原文核对！',
            explanation: 'B 是分词结构无法作主句谓语，C 与淡化海水事实相反；原文第 3 句明确说能耗远低于煮沸法，秒选 A！'
          },
          {
            id: 'R7_t2',
            num: 2,
            type: 'text',
            maxWords: 1,
            prompt: '[流程图 Step 1 · ONE WORD] Before pressurized desalination begins, coarse filters remove grit and __________ from raw seawater.',
            answer: 'algae',
            acceptedAnswers: ['algae'],
            evidenceSentenceIds: ['R7_t_s2'],
            paraphrasePair: ['Prior to reaching membranes ... trap algae and grit', 'Before desalination ... remove grit and ____'],
            trapType: 'Prior to 倒装提前至第一步！',
            hint: '注意文章第 2 句用 Prior to 把第一步写在了后面！',
            explanation: 'Prior to = Before，trap = remove，原文并列给出 algae and grit，题干已有 grit，精准填 algae！'
          }
        ]
      },
      paraphraseChain: [
        { coreMeaning: '在……之前（倒装信号）', expressions: ['prior to', 'before', 'preceding', 'ahead of'] },
        { coreMeaning: '阻碍 / 堵塞', expressions: ['clog', 'block', 'ruin the pores', 'obstruct'] },
        { coreMeaning: '耐用 / 持久', expressions: ['durable', 'last over a thousand years', 'hard-wearing', 'long-lasting'] },
        { coreMeaning: '促使 / 推动', expressions: ['prompted', 'spurred', 'accelerated', 'motivated'] }
      ],
      examinerChallenge: {
        prompt: '【考官视角反推】句尾配对题前半句是 "Despite investing millions in automated warehouses, the company..."，以下哪个句尾在逻辑方向上完全不可能正确？',
        options: [
          '"...still struggled to meet next-day delivery promises during holidays."',
          '"...failed to lower its overall shipping error rate."',
          '"...achieved record-breaking profits and eliminated all delays immediately."'
        ],
        correctIndex: 2,
        explanation: '句首出现强让步转折词 Despite（尽管投入数百万），后半句在逻辑上必然走向“负面/不如预期”的反差（A 或 B）；C 是顺承的正面结果，与 Despite 语义矛盾！'
      },
      checklist: [
        '句尾配对先看前半句末尾的语法接口，立刻淘汰语法不兼容的尾巴。',
        '圈出 Although / Despite / Unless / Because，锁死前后逻辑方向。',
        '语法缩圈后必须回原文验货，绝不因为“读着很顺口”就盲连。',
        '流程图紧盯 Prior to / Before / Once，排清真实先后步骤再填原词！'
      ]
    }
  }
];
