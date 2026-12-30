/* IELTS Decode · 雅思阅读 7 大题型深度扩充包（深层原理 / 5.5 vs 8.5 诊所 / 长难句解剖 / 进阶与高难实战 / 二次跨学科迁移 / 考官反推） */
window.IELTS_READING_EXPANSION = {
  /* ============================================================================
   * R1 · 判断题（True / False / Not Given & Yes / No / Not Given）
   * ========================================================================== */
  R1: {
    deepConcepts: [
      {
        id: 'R1_c1',
        title: '考点词 7 大类别精准定位术',
        badge: '核心基本功',
        explanation: '判断题每道题干其实都能劈成两半：前半截是帮你找位置的“定位词”（人名、地名、年份、专业名词），后半截才是考官真正下刀的“考点词”。高频考点词集中在 7 大类：比较级最高级、极端绝对词、数字与时间、因果逻辑、情态动词、显/隐性否定词、动词限定范围——抓不到考点词，就算定位到正确句子也会判错。',
        realExamples: [
          {
            passage: 'Archaeologists discovered that Bronze Age traders transported tin primarily by river barges rather than coastal ships.',
            question: 'Bronze Age merchants relied exclusively on river barges to move tin.',
            verdict: 'FALSE — 定位词 Bronze Age / tin / river barges 完美对应，但考点词 exclusively（唯一）被原文 primarily（主要）直接打脸。'
          },
          {
            passage: 'The municipal tram network carried 14 million passengers in 1928, making it the city’s busiest public service.',
            question: 'More commuters used the tram network in 1928 than any other public transport service in the city.',
            verdict: 'TRUE — 考点词在最高级比较：busiest public service 与 more ... than any other public transport 严丝合缝。'
          }
        ],
        microDrill: {
          q: '题干："Early astronomers believed that comets always appeared before political disasters." 定位句找到后，最该死盯的“考点词”是哪一个？',
          options: [
            'A. Early astronomers（时间与人物主体）',
            'B. always（极端频率副词，极易与原文 often/sometimes 冲突）',
            'C. comets（专有话题名词）'
          ],
          answerIndex: 1,
          why: 'Early astronomers 和 comets 是帮你快速找句子的定位词；真正决定 TRUE/FALSE 的是极端频率词 always，原文只要写成 frequently 或 occasionally 就立刻判 FALSE。'
        }
      },
      {
        id: 'R1_c2',
        title: 'FALSE 的 5 种铁证打脸模型',
        badge: '破错必杀技',
        explanation: '想选 FALSE，必须在原文找到能“当场戳穿题干”的铁证，绝不能靠感觉。剑雅真题里 FALSE 几乎逃不出 5 种套路：反义词正面冲突、绝对词撞上部分词（all vs some）、数字/时间/顺序矛盾、因果倒置或明确无因果、范围偷换（局部说成整体）。',
        realExamples: [
          {
            passage: 'While the new floodgate reduced winter damage in eastern districts, residents in southern parishes saw no measurable decline in water levels.',
            question: 'The new floodgate lowered flood levels across all parts of the region.',
            verdict: 'FALSE（范围偷换 + 绝对词冲突）— 原文明确说南部区域没有可测量的下降，直接打脸题干 across all parts。'
          },
          {
            passage: 'Contrary to popular accounts, rising grain prices were a consequence of the 1783 volcanic haze rather than the trigger for rural migration.',
            question: 'High grain prices caused widespread migration from the countryside in 1783.',
            verdict: 'FALSE（明确否定因果）— 原文用 rather than the trigger 明确否认高粮价引发了人口迁徙。'
          }
        ],
        microDrill: {
          q: '原文："Only three of the twelve test bridges met the upgraded seismic standard." 题干："Most of the tested bridges satisfied the new earthquake requirements." 应判什么？为什么？',
          options: [
            'A. FALSE — 数量铁证冲突（3/12 仅为四分之一，直接打脸 Most）',
            'B. NOT GIVEN — 原文没提到其余九座桥的具体表现',
            'C. TRUE — 确实有一部分桥梁达标了'
          ],
          answerIndex: 0,
          why: '12 座里只有 3 座达标（25%），数学上与 Most（>50%）形成绝对逻辑冲突，这是最典型的数字/比例铁证 FALSE。'
        }
      },
      {
        id: 'R1_c3',
        title: 'NOT GIVEN 的 5 种铁证模型',
        badge: '戒脑补专线',
        explanation: '中国考生最爱把 NOT GIVEN 误判成 FALSE，本质是“拿常识替作者补剧情”。剑雅最经典的 5 类 NG 陷阱是：① 原文分别提了 A 和 B 但没作比较；② 题干夹带原文压根没提的新维度（成本、时长、大众态度）；③ 原文只讲意图/计划，题干问是否已经成功；④ 原文只给单边样本，推不出另一边；⑤ 现实合理但原文只字未提。',
        realExamples: [
          {
            passage: 'In 2019, the council planted 8,000 native oaks along highway verges to absorb traffic particulates.',
            question: 'The newly planted oaks succeeded in significantly lowering air pollution along the highway.',
            verdict: 'NOT GIVEN（目的 vs 结果陷阱）— 原文只说了种树的目的是 to absorb particulates，有没有“成功显著降污”全文未交代。'
          },
          {
            passage: 'Both glass wool and sheep’s wool are used to insulate loft spaces in northern Europe.',
            question: 'Sheep’s wool is more expensive to install than glass wool in northern Europe.',
            verdict: 'NOT GIVEN（无中生有比较）— 两者都提了，但根本没比谁的安装费更贵。'
          }
        ],
        microDrill: {
          q: '原文："Dr. Patel’s team aims to complete clinical trials of the heat-stable vaccine by 2027." 题干："Dr. Patel’s vaccine is expected to be cheaper than existing cold-chain vaccines." 怎么判？',
          options: [
            'A. FALSE — 研发还在临床阶段，不可能更便宜',
            'B. NOT GIVEN — 原文完全未提价格或与现有疫苗的成本对比',
            'C. TRUE — 免冷链按常识一定更省钱'
          ],
          answerIndex: 1,
          why: '“免冷链更省钱”是典型的现实常识脑补！只要原文没出现价格/成本对比，一律果断选 NOT GIVEN。'
        }
      },
      {
        id: 'R1_c4',
        title: 'Y/N/NG 作者立场与转述观点剥离术',
        badge: 'Passage 3 核心',
        explanation: 'T/F/NG 核对“客观事实”，而 Y/N/NG 核对的是“作者本人的观点（claims/views of the writer）”。高难题里作者极爱先引用反方或学界观点（Critics claim / Economists long assumed），下一句再亮出自己态度（Yet this overlooks / In reality）。把别人说的话当成作者的观点，就会整题反选。',
        realExamples: [
          {
            passage: 'Many urban planners insist that wider motorways ease congestion, yet decades of traffic data reveal that extra lanes merely invite more drivers onto the road.',
            question: 'The writer believes that expanding motorways is an effective solution to traffic congestion.',
            verdict: 'NO — “扩宽高速治堵”是 many urban planners 的观点，作者用 yet + merely 明确反驳，因此与作者观点相反！'
          },
          {
            passage: 'According to heritage consultants, restoring the Victorian pier would attract weekend tourists, though the author of this review remains unconvinced that ticket sales alone could offset upkeep costs.',
            question: 'The writer doubts whether visitor tickets will cover the pier’s maintenance expenses.',
            verdict: 'YES — remains unconvinced that ... offset upkeep costs 与 doubts whether ... cover maintenance expenses 完全一致。'
          }
        ],
        microDrill: {
          q: '原文："Traditionalists argue that remote work erodes mentorship, a concern that deserves careful attention even if its severity is often overstated." 题干："The writer dismisses the idea that remote work affects mentorship." 应选？',
          options: [
            'A. YES — 作者说这个问题被夸大了，所以完全不认同',
            'B. NO — 作者说 deserves careful attention（值得认真对待），并没有完全否定（dismiss）',
            'C. NOT GIVEN — 作者只转述了传统派观点，没表态'
          ],
          answerIndex: 1,
          why: 'dismiss 意为“不屑一顾地完全否定”。作者态度非常细腻：认为程度常被夸大，但明确承认“值得认真关注”，因此与 dismiss 直接冲突，选 NO！'
        }
      },
      {
        id: 'R1_c5',
        title: '双重否定与隐性反义计算法',
        badge: '高分避坑',
        explanation: '7.5–9.0 分段最爱考“看不见 not 的否定”。像 far from、anything but、little evidence、hardly、seldom、fail to、fall short of、scarcely 都是实打实的否定号；而 not uncommon、rarely without 则是“负负得正”。遇到它们千万别顺着字面猜，拿笔标正负号（− × − = +）最稳。',
        realExamples: [
          {
            passage: 'The treaty was far from unanimous, with four coastal nations refusing to ratify the fishing quotas.',
            question: 'All participating nations agreed to sign the fishing treaty.',
            verdict: 'FALSE — far from unanimous = 远非一致同意（隐性否定），且四国拒签，直接推翻 All agreed。'
          },
          {
            passage: 'It is not uncommon for migratory swallows to return to the exact same barn roof for five consecutive summers.',
            question: 'Migratory swallows quite frequently revisit the same nesting site year after year.',
            verdict: 'TRUE — not uncommon 双重否定 = fairly common（相当常见），与 quite frequently 精准同替。'
          }
        ],
        microDrill: {
          q: '原文："There is little evidence that bilingual toddlers suffer lasting speech delays." 题干："Research strongly confirms that bilingual toddlers experience permanent language delays." 应判？',
          options: [
            'A. TRUE — 句子里有 little 和 evidence，说明存在研究证据',
            'B. FALSE — little evidence 是几乎没有证据（否定），与 strongly confirms 直接相反',
            'C. NOT GIVEN — 原文没说研究是否“强烈证实”'
          ],
          answerIndex: 1,
          why: '注意英文铁律：a little = 有一点（肯定），little = 几乎没有（否定）！“几乎没有证据证明存在延迟”直接打脸“研究强烈证实存在延迟”，选 FALSE。'
        }
      }
    ],

    bandClinic: [
      {
        scenario: '无中生有强行比较（最易把 NG 误选成 FALSE）',
        passageExcerpt: 'In 2018, Iceland generated nearly 100% of its electricity from hydropower and geothermal plants, while Denmark supplied almost half of its grid using offshore wind turbines.',
        question: 'Iceland invested more public funding in renewable energy than Denmark did in 2018.',
        band55Mistake: '看到冰岛接近 100%、丹麦才一半，直接脑补“冰岛肯定投钱更多”选 TRUE；或者觉得“丹麦搞海上风电也很烧钱，冰岛未必花得多”选 FALSE。',
        band85Process: '先拆考点词：more public funding ... than（公共资金投入对比）。回文扫读：只提了发电占比（100% vs half）和能源类型，压根没出现 funding/cost/investment，也没有任何金钱对比 → 果断选 NOT GIVEN。',
        keyDiff: '5.5 分拿发电比例脑补投资额；8.5 分只核对“原文是否真比了 funding 这个维度”。'
      },
      {
        scenario: 'Y/N/NG 中把“引用他人的话”误当成“作者观点”',
        passageExcerpt: 'Some museum directors contend that free admission cheapens the perceived value of art; however, attendance records from London suggest that removing entry fees widens cultural participation without lowering visitor respect.',
        question: 'The writer agrees that charging admission fees makes visitors value artworks more highly.',
        band55Mistake: '在原文扫到 free admission cheapens the perceived value of art，以为意思完全对应，开心秒选 YES，完全漏看了主语 Some museum directors contend 和后半句的 however！',
        band85Process: '立刻标出观点归属：前句是 Some museum directors（别人）；however 之后才是作者拿伦敦数据亮出的真实立场（取消门票扩大参与且不降低尊重）→ 作者明显反对前者 → 选 NO。',
        keyDiff: '5.5 分只匹配短语字面；8.5 分先判“谁说的”，再看转折词后的作者立场。'
      },
      {
        scenario: '隐性否定 + 范围限定词叠加打脸',
        passageExcerpt: 'Despite high hopes among early robotics pioneers, domestic helper robots have fallen well short of replacing human caregivers in eldercare homes.',
        question: 'Domestic robots have largely taken over the role of human caregivers in retirement facilities.',
        band55Mistake: '看到 replacing human caregivers 和 eldercare homes 字面全对得上，却把 fallen well short of 看成“稍微少一点/差不多”，误判成 TRUE 或 NOT GIVEN。',
        band85Process: '精准翻译考点短语 fallen well short of = 远未达到（强烈否定），直接打脸题干 largely taken over（大幅取代）→ 妥妥的 FALSE。',
        keyDiff: '5.5 分被高频原词麻痹；8.5 分死盯修饰动词的否定/程度短语。'
      }
    ],

    sentenceDissector: [
      {
        fullSentence: 'Although early historians attributed the abrupt collapse of the Bronze Age tin trade solely to maritime piracy, recent isotopic analyses of shipwreck ingots suggest that protracted droughts and fractured inland alliances played an equally decisive role.',
        chunks: [
          { text: 'Although early historians attributed the abrupt collapse of the Bronze Age tin trade solely to maritime piracy,', role: 'pivot', label: '让步旧观点（非作者立场）' },
          { text: 'recent isotopic analyses of shipwreck ingots', role: 'subject', label: '主句核心主语' },
          { text: 'suggest that', role: 'verb', label: '学术温和谓语' },
          { text: 'protracted droughts and fractured inland alliances', role: 'modifier', label: '新增并列成因' },
          { text: 'played an equally decisive role.', role: 'target', label: '考点落点（打破 solely 绝对化）' }
        ],
        plainChinese: '虽然早期历史学家把青铜时代锡贸易的突然崩盘全怪在海上劫掠头上，但最新沉船锡锭同位素分析表明，长期干旱和内陆联盟破裂起到了同样关键的作用。',
        examPoint: '判断题高频双杀句：若题干说“最新研究认为海盗是唯一原因”→ 错在 solely，判 FALSE；若题干说“海盗完全没有影响”→ 也错！因为 equally decisive 意味着海盗依然有作用，只是不是唯一原因。'
      },
      {
        fullSentence: 'What renders self-reported dietary surveys notoriously unreliable is not merely participants’ tendency to underestimate snack consumption, but rather the subtle ways in which memory reshapes past habits to align with current health ideals.',
        chunks: [
          { text: 'What renders self-reported dietary surveys notoriously unreliable', role: 'subject', label: '主语从句（核心现象）' },
          { text: 'is', role: 'verb', label: '核心系动词' },
          { text: 'not merely participants’ tendency to underestimate snack consumption,', role: 'pivot', label: '部分否定递进（不是仅仅因为 A）' },
          { text: 'but rather the subtle ways in which memory reshapes past habits', role: 'target', label: '考点落点（真正深层主因 B）' },
          { text: 'to align with current health ideals.', role: 'modifier', label: '目的状语补充' }
        ],
        plainChinese: '让自我汇报的饮食调查臭名昭著地不靠谱的原因，不光是受访者爱少报零食摄入量，更在于记忆会悄悄篡改过去的习惯，好让它贴合当下的健康观念。',
        examPoint: '遇到 not merely A, but rather B 结构务必清醒：A 也是原因之一（所以“低估零食摄入毫无影响”= FALSE），但不能说“低估零食是唯一原因”（sole cause = FALSE），作者重心落在 B。'
      }
    ],

    extraPracticeSets: [
      {
        setId: 'R1_B',
        setLabel: 'Set B · 进阶实战',
        difficultyBadge: '进阶 7.0',
        title: 'The Rise and Reinvention of Cork Forests',
        topic: '生态与材料科学 · Sustainable Forestry',
        timeMinutes: 8,
        instruction: 'Do the following statements agree with the information given in the passage? Choose TRUE, FALSE, or NOT GIVEN.',
        wordBank: null,
        wordBankTitle: '',
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R1_pB_s1', text: 'Across southern Portugal and western Spain, millions of cork oak trees form sparse woodland pastures known locally as montados.' },
              { id: 'R1_pB_s2', text: 'Unlike almost every other timber crop, cork is harvested without felling a single tree: skilled strippers carefully peel away the thick outer bark with hand axes once every nine years.' },
              { id: 'R1_pB_s3', text: 'Rather than harming the oak, this periodic stripping stimulates the tree to regenerate fresh bark, during which it absorbs significantly more carbon dioxide than an unharvested oak.' },
              { id: 'R1_pB_s4', text: 'A single healthy cork oak can live for more than two centuries and undergo over fifteen harvests in its lifetime.' }
            ]
          },
          {
            label: 'B',
            sentences: [
              { id: 'R1_pB_s5', text: 'For generations, the financial viability of montados rested overwhelmingly on wine bottle stoppers, which accounted for roughly seventy percent of cork industry revenue.' },
              { id: 'R1_pB_s6', text: 'During the late 1990s, however, synthetic plastic plugs and aluminium screw caps captured a sharp share of the global wine market after winemakers grew frustrated with a musty taint known as corked wine.' },
              { id: 'R1_pB_s7', text: 'Conservation biologists warned that if cork forests ceased to be profitable, landowners might clear the ancient oaks for fast-growing eucalyptus plantations or intensive livestock farming.' },
              { id: 'R1_pB_s8', text: 'Such land conversion would threaten endangered species such as the Iberian lynx and imperial eagle, both of which depend on montado habitats.' }
            ]
          },
          {
            label: 'C',
            sentences: [
              { id: 'R1_pB_s9', text: 'In response, major Portuguese cork processors invested heavily in automated gas-screening machines capable of detecting the taint-causing compound TCA in individual stoppers before shipment.' },
              { id: 'R1_pB_s10', text: 'Although this quality-control breakthrough helped natural cork reclaim ground among premium vintners, the industry simultaneously sought markets far beyond vineyards.' },
              { id: 'R1_pB_s11', text: 'Because cork’s honeycomb cellular structure traps microscopic pockets of air, it is naturally buoyant, fire-retardant, and exceptionally effective at dampening vibration and heat.' }
            ]
          },
          {
            label: 'D',
            sentences: [
              { id: 'R1_pB_s12', text: 'Engineers have consequently adopted granulated cork composites as lightweight heat shields on space launch vehicles and acoustic insulation panels inside high-speed trains.' },
              { id: 'R1_pB_s13', text: 'Fashion brands have also begun experimenting with thin cork fabrics for handbags and footwear, though these accessories still represent only a modest fraction of total cork output.' },
              { id: 'R1_pB_s14', text: 'Even with diversified demand, rural labour shortages remain an obstacle, as mastering the delicate axe technique takes several seasons of apprenticeship and attracts fewer young workers than urban jobs.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R1_pB_1',
            num: 1,
            type: 'tfng',
            prompt: 'Removing the outer bark of a cork oak reduces its capacity to absorb carbon dioxide.',
            answer: 'FALSE',
            evidenceSentenceIds: ['R1_pB_s3'],
            paraphrasePair: ['absorbs significantly more carbon dioxide than an unharvested oak', 'reduces its capacity to absorb carbon dioxide（方向完全相反）'],
            trapType: '反义方向打脸（more vs reduces）',
            hint: '定位到 A 段第 3 句，核对剥皮后树木吸收二氧化碳是变多还是变少。',
            explanation: 'A 段第 3 句明确写剥皮反而刺激树木长出新树皮，在此期间它比未采收的橡树吸收“显著更多”的二氧化碳，直接推翻题干 reduces，选 FALSE。'
          },
          {
            id: 'R1_pB_2',
            num: 2,
            type: 'tfng',
            prompt: 'In the late 1990s, aluminium screw caps proved more popular with wine buyers than synthetic plastic plugs.',
            answer: 'NOT GIVEN',
            evidenceSentenceIds: ['R1_pB_s6'],
            paraphrasePair: ['synthetic plastic plugs and aluminium screw caps captured a sharp share', 'more popular ... than（两者并未对比）'],
            trapType: '无中生有强行比较（A and B ≠ A more than B）',
            hint: '定位到 B 段第 2 句，检查原文有没有比较塑料塞和铝制旋盖谁更受欢迎。',
            explanation: 'B 段第 2 句只是并列提到塑料塞和铝制旋盖都抢占了市场份额，压根没有把两者拉在一起比较谁更受消费者欢迎，典型 NOT GIVEN！'
          },
          {
            id: 'R1_pB_3',
            num: 3,
            type: 'tfng',
            prompt: 'Ecologists feared that declining cork profits could indirectly endanger rare wildlife species.',
            answer: 'TRUE',
            evidenceSentenceIds: ['R1_pB_s7', 'R1_pB_s8'],
            paraphrasePair: ['if cork forests ceased to be profitable ... land conversion would threaten endangered species', 'declining cork profits could indirectly endanger rare wildlife'],
            trapType: '跨两句因果链归纳',
            hint: '把 B 段第 3 句和第 4 句连起来读，看利润下降→改种桉树→威胁珍稀物种的逻辑链。',
            explanation: 'B 段第 3–4 句指出：若软木林不再盈利，地主会改种桉树或发展集约畜牧，从而威胁依赖该栖息地的伊比利亚猞猁和帝雕等濒危物种。逻辑严丝合缝，选 TRUE。'
          },
          {
            id: 'R1_pB_4',
            num: 4,
            type: 'tfng',
            prompt: 'Cork-based fashion items currently account for the majority of non-wine cork production.',
            answer: 'FALSE',
            evidenceSentenceIds: ['R1_pB_s13'],
            paraphrasePair: ['still represent only a modest fraction of total cork output', 'account for the majority（比例铁证冲突）'],
            trapType: '比例/程度词打脸（modest fraction vs majority）',
            hint: '扫读 D 段里的 fashion / handbags，看它占总产量的比例词。',
            explanation: 'D 段第 2 句明确说时尚配饰目前仍只占软木总产量的“很小一部分（a modest fraction）”，直接打脸题干的 the majority（大多数），选 FALSE。'
          },
          {
            id: 'R1_pB_5',
            num: 5,
            type: 'tfng',
            prompt: 'Young workers are reluctant to train as cork strippers partly because the craft requires years of practice.',
            answer: 'TRUE',
            evidenceSentenceIds: ['R1_pB_s14'],
            paraphrasePair: ['mastering the delicate axe technique takes several seasons of apprenticeship and attracts fewer young workers', 'requires years of practice ... reluctant to train'],
            trapType: '精准同义替换（several seasons of apprenticeship = years of practice）',
            hint: '定位到 D 段末句，看 rural labour shortages 后面的原因解释。',
            explanation: 'D 段末句说明：掌握精细剥皮斧法需要数个采收季的学徒期，且相比城市工作对年轻人吸引力更小。与题干意思完全契合，选 TRUE。'
          }
        ]
      },
      {
        setId: 'R1_C',
        setLabel: 'Set C · Passage 3 高难冲刺',
        difficultyBadge: '高难 8.0',
        title: 'Should Cities Measure Progress Beyond GDP?',
        topic: '城市经济学与公共政策 · Urban Economics',
        timeMinutes: 9,
        instruction: 'Do the following statements agree with the views of the writer in the passage? Choose YES, NO, or NOT GIVEN.',
        wordBank: null,
        wordBankTitle: '',
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R1_pC_s1', text: 'For nearly eighty years, gross domestic product has served as the undisputed scoreboard of municipal and national vitality, condensing millions of commercial exchanges into one alluring figure.' },
              { id: 'R1_pC_s2', text: 'Defenders of GDP rightly note that rising economic output frequently correlates with improved hospital infrastructure, wider literacy, and longer life expectancy.' },
              { id: 'R1_pC_s3', text: 'Yet treating an accounting tally of market transactions as a synonym for civic flourishing is an intellectual shortcut that modern cities can no longer afford.' },
              { id: 'R1_pC_s4', text: 'When a city suffers severe flooding and spends billions repairing ruined homes, GDP dutifully registers a boom, exposing the metric’s blindness to ecological loss and human distress.' }
            ]
          },
          {
            label: 'B',
            sentences: [
              { id: 'R1_pC_s5', text: 'Over the past decade, metropolitan governments from Amsterdam to Wellington have piloted broader dashboards that track housing affordability, commute times, green-space access, and carbon budgets alongside financial growth.' },
              { id: 'R1_pC_s6', text: 'Sceptical economists warn that multi-indicator scorecards invite political manipulation, arguing that mayors can simply cherry-pick whichever metric happens to look flattering before an election.' },
              { id: 'R1_pC_s7', text: 'While that risk is genuine, it scarcely justifies clinging to a single flawed number; transparent independent auditing can curb selective reporting far more effectively than wilful ignorance can.' }
            ]
          },
          {
            label: 'C',
            sentences: [
              { id: 'R1_pC_s8', text: 'A subtler weakness of alternative wellbeing frameworks lies not in their ambition, but in the uneven quality of local data.' },
              { id: 'R1_pC_s9', text: 'Whereas tax offices record monetary transactions with near-realtime precision, indicators such as neighbourhood trust or mental wellbeing rely on costly surveys that cash-strapped districts struggle to repeat annually.' },
              { id: 'R1_pC_s10', text: 'Consequently, smaller towns often lag behind wealthy capitals in adopting comprehensive wellbeing budgets, even when their residents face acute social pressures.' }
            ]
          },
          {
            label: 'D',
            sentences: [
              { id: 'R1_pC_s11', text: 'Some radical advocates urge municipalities to abolish GDP figures altogether, insisting that monetary growth and ecological stability are permanently irreconcilable.' },
              { id: 'R1_pC_s12', text: 'Such an all-or-nothing stance misses the practical reality of urban governance: cities still need reliable fiscal output measures to fund transit lines, pensions, and climate adaptation.' },
              { id: 'R1_pC_s13', text: 'The wiser path is not to discard GDP, but to demote it from supreme arbiter to one instrument on a richer civic cockpit.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R1_pC_1',
            num: 1,
            type: 'ynng',
            prompt: 'The writer acknowledges that economic growth measured by GDP can bring genuine social improvements.',
            answer: 'YES',
            evidenceSentenceIds: ['R1_pC_s2'],
            paraphrasePair: ['rightly note that rising economic output frequently correlates with improved hospital infrastructure, wider literacy', 'acknowledges that economic growth ... can bring genuine social improvements'],
            trapType: '作者态度词精判（rightly note = 明确认可）',
            hint: '定位到 A 段第 2 句，留意作者评价 Defenders of GDP 时用的副词 rightly。',
            explanation: 'A 段第 2 句作者用 rightly note（有道理地指出）明确承认经济增长常伴随医疗、识字率与预期寿命提升，虽然后文批评 GDP 有局限，但并未全盘否定其积极面。选 YES。'
          },
          {
            id: 'R1_pC_2',
            num: 2,
            type: 'ynng',
            prompt: 'The writer believes that the risk of political cherry-picking makes multi-indicator dashboards unusable.',
            answer: 'NO',
            evidenceSentenceIds: ['R1_pC_s6', 'R1_pC_s7'],
            paraphrasePair: ['scarcely justifies clinging to a single flawed number; transparent independent auditing can curb selective reporting', 'makes multi-indicator dashboards unusable（作者直接反驳）'],
            trapType: '转述观点 vs 作者反击（scarcely justifies = 隐性否定）',
            hint: '别被 B 段第 2 句“怀疑派经济学家”带偏，紧跟读第 3 句作者自己的判断！',
            explanation: '“政治挑拣数据”是 sceptical economists 的担忧；作者在第 3 句明确表示这一风险绝不足以成为死守单一缺陷指标的理由，且独立审计能有效遏制这种现象。与题干 unusable 相反，选 NO。'
          },
          {
            id: 'R1_pC_3',
            num: 3,
            type: 'ynng',
            prompt: 'Amsterdam has achieved faster progress in reducing urban carbon emissions than Wellington.',
            answer: 'NOT GIVEN',
            evidenceSentenceIds: ['R1_pC_s5'],
            paraphrasePair: ['from Amsterdam to Wellington have piloted broader dashboards', 'faster progress ... than（未做两城对比）'],
            trapType: '无中生有跨城比较',
            hint: '定位到 B 段第 1 句，看看阿姆斯特丹和惠灵顿有没有被拿来比减碳速度。',
            explanation: 'B 段第 1 句仅仅拿阿姆斯特丹到惠灵顿举例说明多地政府在试点综合仪表盘，根本没比较两座城市的减碳进度快慢，选 NOT GIVEN。'
          },
          {
            id: 'R1_pC_4',
            num: 4,
            type: 'ynng',
            prompt: 'Gathering reliable data on social wellbeing is currently more challenging for poorer municipalities than tracking tax revenue.',
            answer: 'YES',
            evidenceSentenceIds: ['R1_pC_s9', 'R1_pC_s10'],
            paraphrasePair: ['tax offices record monetary transactions with near-realtime precision ... rely on costly surveys that cash-strapped districts struggle to repeat', 'more challenging for poorer municipalities than tracking tax revenue'],
            trapType: 'Whereas 精准对照同义替换',
            hint: '精读 C 段第 2 句的 Whereas 对比句，核对税务数据与民生调研的采集难度。',
            explanation: 'C 段第 2–3 句对比指出：税务部门几乎可实时精准记录资金交易，而社区信任度、心理健康依赖昂贵调研，资金吃紧的地区（cash-strapped districts）难以每年重复，导致小城镇落后。选 YES。'
          },
          {
            id: 'R1_pC_5',
            num: 5,
            type: 'ynng',
            prompt: 'The writer supports the complete abolition of GDP statistics in city planning.',
            answer: 'NO',
            evidenceSentenceIds: ['R1_pC_s11', 'R1_pC_s13'],
            paraphrasePair: ['Some radical advocates urge municipalities to abolish GDP ... The wiser path is not to discard GDP, but to demote it', 'supports the complete abolition（张冠李戴，作者明确反对）'],
            trapType: '激进派观点 vs 作者温和立场（demote ≠ abolish）',
            hint: '定位到 D 段，区分 Some radical advocates 的主张与作者最后一句 The wiser path。',
            explanation: '主张彻底废除 GDP 的是“部分激进倡导者”；作者明确批评这种非黑即白的立场，主张“不是抛弃 GDP，而是将其降级为综合仪表盘上的仪表之一”。选 NO！'
          }
        ]
      }
    ],

    extraTransferMini: {
      title: 'The Myth of the Digital Native',
      topic: '跨学科迁移 · 教育心理学（Y/N/NG 专项）',
      instruction: '在全新教育心理学短文中演练“剥离他人观点与作者立场”：选出 YES / NO / NOT GIVEN。',
      wordBank: null,
      wordBankTitle: '',
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R1_t2_s1', text: 'For two decades, commentators have labelled teenagers raised alongside smartphones as “digital natives”, assuming that constant screen exposure automatically breeds sophisticated technological fluency.' },
            { id: 'R1_t2_s2', text: 'Classroom observations tell a far less reassuring story: while adolescents navigate social apps effortlessly, many struggle to verify online sources or troubleshoot basic spreadsheet errors.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R1_t2_s3', text: 'Some school boards have reacted by banning personal devices from classrooms altogether, hoping to restore deep concentration.' },
            { id: 'R1_t2_s4', text: 'Yet simply removing screens sidesteps the real challenge—explicitly teaching students how algorithms curate newsfeeds and how to evaluate conflicting evidence.' }
          ]
        },
        {
          label: 'C',
          sentences: [
            { id: 'R1_t2_s5', text: 'Unless educators abandon the comforting fiction that young people learn critical digital skills by osmosis, schools will continue graduating fluent consumers who remain vulnerable to misinformation.' }
          ]
        }
      ],
      questions: [
        {
          id: 'R1_t2_1',
          num: 1,
          type: 'ynng',
          prompt: 'The writer agrees that growing up with smartphones naturally equips teenagers with strong information-verification skills.',
          answer: 'NO',
          evidenceSentenceIds: ['R1_t2_s1', 'R1_t2_s2'],
          paraphrasePair: ['assuming that constant screen exposure automatically breeds ... Classroom observations tell a far less reassuring story', 'agrees that ... naturally equips（作者直接推翻）'],
          trapType: '剥离大众假设与作者观点',
          hint: 'A 段第 1 句是 commentators 的假设，看第 2 句作者亮出的课堂实证。',
          explanation: '“自动具备高阶科技素养”是评论员的假设；作者在 A 段第 2 句直接反驳，指出很多青少年虽然刷社交软件很溜，却难以核查网络信源。选 NO。'
        },
        {
          id: 'R1_t2_2',
          num: 2,
          type: 'ynng',
          prompt: 'The writer views classroom bans on smartphones as an insufficient response to poor digital literacy.',
          answer: 'YES',
          evidenceSentenceIds: ['R1_t2_s4'],
          paraphrasePair: ['simply removing screens sidesteps the real challenge', 'views classroom bans ... as an insufficient response'],
          trapType: '隐喻动词态度识别（sidesteps = 回避核心）',
          hint: '看 B 段第 2 句 Yet 之后作者对“单纯没收屏幕”的评价。',
          explanation: '作者用 sidesteps the real challenge（回避了真正挑战）说明仅靠禁用手机治标不治本，必须显性教授信息评估能力，因此认同“禁令远远不够”，选 YES。'
        },
        {
          id: 'R1_t2_3',
          num: 3,
          type: 'ynng',
          prompt: 'Older teachers generally find it harder to detect online misinformation than university students do.',
          answer: 'NOT GIVEN',
          evidenceSentenceIds: ['R1_t2_s5'],
          paraphrasePair: ['educators ... young people', 'Older teachers ... harder than university students（原文未比较）'],
          trapType: '无中生有群体对比',
          hint: '通扫三段，检查原文是否比较过年长教师与大学生的辟谣能力。',
          explanation: '全文只提了教育者应主动教授媒介素养，压根没有把“年长教师”和“大学生”识别虚假信息的能力拿来对比，选 NOT GIVEN。'
        }
      ]
    },

    extraExaminerChallenge: {
      prompt: '【考官出题反推 · Y/N/NG】原文写："While critics dismiss urban vertical farms as energy-hungry novelties, the author argues that pairing LED greenhouses with waste heat from data centres could make leafy-green production viable in northern cities." 如果考官想命一道高难度 NO 题，最精准的题干是哪句？',
      options: [
        '"The writer contends that vertical farms currently consume less electricity than open-field agriculture."',
        '"The writer shares critics’ view that vertical farming has no realistic prospect in northern cities."',
        '"Data centres in northern Europe have already supplied heat to commercial lettuce farms."'
      ],
      correctIndex: 1,
      explanation: '选项 A 和 C 在原文都找不到直接正反证据（属于 NOT GIVEN 方向）；选项 B 故意把反方 critics 的否定观点扣在作者头上，而作者明明说结合数据中心余热可让北欧城市种叶菜变得可行（viable），直接与作者立场正面冲突，是最地道的 Passage 3 NO 命题！'
    }
  },

  /* ============================================================================
   * R2 · 段落标题配对（List of Headings）
   * ========================================================================== */
  R2: {
    deepConcepts: [
      {
        id: 'R2_c1',
        title: '英文学术段落 6 大高频结构地图',
        badge: '核心基本功',
        explanation: '英文学术文章不是散文，每段几乎都按 6 种固定模具搭建：① 总—分演绎（首句亮主题，后文举例）；② 驳斥—转折（先抛旧观念，Yet/However 翻盘）；③ 问题—解决（前痛点、后方案）；④ 现象—成因（先描述怪象，后列原因）；⑤ 对比—对照（A 与 B 优劣分明）；⑥ 时间演进（Early → Later → Today）。3 秒认出模具，主题句位置立刻锁定。',
        realExamples: [
          {
            passage: 'Visitors often assume that desert dunes remain frozen in place once formed. In reality, wind-driven sand grains migrate steadily across kilometres, burying roads and reshaping valleys within a single decade.',
            question: '段落属于哪种结构？主旨落在哪？',
            verdict: '驳斥—转折型 — 首句“游客以为沙丘不动”只是引子，In reality 后“沙丘持续迁移重塑地貌”才是主旨！'
          },
          {
            passage: 'Three distinct constraints delayed commercial tidal turbines: corrosive saltwater damaged bearings, seabed cables proved costly to anchor, and regulators demanded multi-year wildlife audits.',
            question: '段落属于哪种结构？对应哪类标题？',
            verdict: '总—分列举型 — 首句直接亮出 Three distinct constraints，对应标题如 Obstacles holding back tidal power。'
          }
        ],
        microDrill: {
          q: '一段话结构是：“19 世纪用铅管 → 20 世纪换铜管 → 如今改用柔性聚合物管道”。这属于哪种结构，最可能对应哪个标题开头？',
          options: [
            'A. 历史演进结构 — 对应 The evolution of ... / Changes in ... over time',
            'B. 问题解决结构 — 对应 A single technical failure',
            'C. 驳斥转折结构 — 对应 Why copper pipes are superior to plastic'
          ],
          answerIndex: 0,
          why: '跨三个历史阶段的线性演进，标题一定带有宏观动态词（evolution / development / historical shifts），而不是只抓某一种材料。'
        }
      },
      {
        id: 'R2_c2',
        title: '首句假靶子 + 转折真主旨破局法',
        badge: '防骗必杀技',
        explanation: '很多同学迷信“标题题只看首尾句”，结果被考官精准狙击！Passage 2/3 最爱用“首句假靶子”：第一句先夸传统做法或复述大众共识，第 2 或第 3 句突然甩出 However / Yet / Nevertheless / In fact / This view was overturned 来彻底掀桌。只要段中出现强转折，全段主旨 90% 都在转折之后！',
        realExamples: [
          {
            passage: 'For decades, forestry agencies treated every wildfire as an unqualified disaster to be extinguished immediately. However, ecological surveys revealed that periodic low-intensity burns clear dead brush and trigger pine seed germination.',
            question: '干扰标题 i: Historical firefighting equipment vs 正确标题 iv: The ecological benefits of controlled burning',
            verdict: '选 iv — 首句是“传统灭火观”假靶子，However 后整段都在讲低强度火的生态益处。'
          },
          {
            passage: 'At first glance, open-plan offices appear to encourage spontaneous collaboration across departments. Yet acoustic measurements and worker diaries consistently show that constant background chatter erodes focus and cuts face-to-face dialogue.',
            question: '干扰标题 ii: How open layouts boost teamwork vs 正确标题 v: Unintended drawbacks of removing office walls',
            verdict: '选 v — At first glance（乍一看）是经典“打靶信号”，后面 Yet 翻转出负面代价才是全段重心。'
          }
        ],
        microDrill: {
          q: '看到段落首句出现 "It is widely believed that..."、"Traditionally, ..." 或 "Superficially, ..." 时，8.5 分考生的第一反应是？',
          options: [
            'A. 太好了，首句就是主题句，直接拿它去配标题',
            'B. 立刻拉响警报，往下急扫 However / Yet / In practice 找真正翻盘的主旨',
            'C. 跳过本段，先猜一个含 traditional 的标题'
          ],
          answerIndex: 1,
          why: 'widely believed / traditionally / superficially 都是学术写作里标准的“竖靶子”起手式，考官下一句八成就要推翻它！'
        }
      },
      {
        id: 'R2_c3',
        title: '细节干扰项 vs 大帽子主旨区分术',
        badge: '二选一终结者',
        explanation: '做标题配对卡在“二选一”时，99% 是一个选项是“单句细节（Tree）”，另一个是“整段大帽子（Forest）”。检验铁律很简单：把候选标题盖在段落上，如果它只能解释其中 1 句话（比如一个具体城市例子、一个人名或一个数字），立刻淘汰；真正的主旨标题能统领全段 70% 以上的内容。',
        realExamples: [
          {
            passage: 'Urban planners have tested several cooling strategies for overheated squares. Lisbon painted rooftops white to reflect sunlight, Melbourne expanded street-tree canopies, and Seville revived canvas shade sails over pedestrian alleys.',
            question: '选项 A: The success of white rooftops in Lisbon vs 选项 B: Diverse urban approaches to reducing street heat',
            verdict: '选 B — Lisbon 的白屋顶只是 3 个并列例子之一（细节陷阱），B 的 Diverse approaches 才能兜住全部三座城市！'
          },
          {
            passage: 'Translating medieval medical treatises poses formidable hurdles. Scribes abbreviated plant names inconsistently, regional dialects shifted between monasteries, and ink corrosion often obscures dosage numbers.',
            question: '选项 A: Why ink faded on ancient parchment vs 选项 B: Practical difficulties in interpreting historical medical texts',
            verdict: '选 B — 墨水腐蚀只是 3 大障碍里的 1 条细枝，B 才是覆盖整段的“大帽子”。'
          }
        ],
        microDrill: {
          q: '某段一共 4 句话：第 1 句总说“塑料回收率低有三大瓶颈”，第 2 句讲分拣成本高，第 3 句举德国瓶子押金制的例子，第 4 句讲多层复合包装难分离。以下哪个标题是经典“细节干扰项”？',
          options: [
            'A. Key barriers limiting plastic recycling rates',
            'B. Germany’s deposit system for beverage bottles',
            'C. Technical and economic hurdles in reusing plastics'
          ],
          answerIndex: 1,
          why: '德国押金制只占第 3 句的局部举例，根本盖不住分拣成本和多层包装，属于最典型的以偏概全细节干扰项！'
        }
      },
      {
        id: 'R2_c4',
        title: '过渡段“承上启下”重心判别法',
        badge: '高阶辨识',
        explanation: '很多段落第一句长得像主题句，其实是“承上句”（用来回扣上一段内容，如 "Beyond these financial savings, the project also reshaped local politics"）。如果你只盯前半截 financial savings，就会把上一段的标题张冠李戴到这一段！遇到承上启下句，主旨永远落在“新引入并展开的那一半”（reshaped local politics）。',
        realExamples: [
          {
            passage: 'While the new ferry cut commuting times across the bay, its quieter electric motors brought an unexpected bonus for marine biologists. Underwater microphones recorded a sharp drop in propeller noise, allowing bottlenose dolphins to return to the harbour.',
            question: '前句提 commuting times，后两句讲静音马达让海豚回归。重心在哪？',
            verdict: '重心在后半段 — While 从句是承接上段的“通勤变快”，本段真正展开的是“减噪带来的海洋生态红利”。'
          },
          {
            passage: 'Not only did medieval guilds regulate apprenticeship length, they also functioned as mutual-aid insurance networks. Members contributed weekly dues that funded funeral costs, medical care, and stipends for widows.',
            question: '标题应围绕“学徒时长规定”还是“行会的社会互助保障功能”？',
            verdict: '围绕社会互助保障 — Not only ... 回扣上段，but also 之后的 mutual-aid insurance networks 才是整段展开的实体内容。'
          }
        ],
        microDrill: {
          q: '某段首句："In addition to lowering heating bills, green roofs perform a crucial stormwater role." 后面 3 句全在讲屋顶土壤怎么蓄水、减轻下水道洪峰。本段标题绝对不该选含哪个关键词的选项？',
          options: [
            'A. Managing heavy rainfall through vegetated roofs',
            'B. Reducing household energy expenses（这是 In addition to 承上的旧信息！）',
            'C. How rooftop soil relieves urban drainage systems'
          ],
          answerIndex: 1,
          why: 'In addition to / Besides / While 引导的前半句专门用来勾连上一段，绝不是本段重点；本段 3 句话都在讲 stormwater / drainage！'
        }
      },
      {
        id: 'R2_c5',
        title: '复数抽象词（factors / obstacles / benefits）核验术',
        badge: '秒杀排雷',
        explanation: '雅思标题池里满屏都是复数抽象词：reasons, causes, factors, advantages, drawbacks, methods, applications, criticisms。它们是极好的“试金石”：标题只要用了复数，对应段落里就必须明确列出**至少 2 个**并列理由/好处/障碍；如果原文只讲了单一事件或单一原因，含复数抽象词的标题通常直接淘汰！',
        realExamples: [
          {
            passage: 'Several factors explain why wooden skyscrapers are gaining approval: cross-laminated timber resists charring better than expected, prefabricated panels speed up assembly, and builders can slash embodied carbon.',
            question: '核对标题：Multiple arguments supporting timber high-rises',
            verdict: '高度吻合 — 原文清楚给出 3 个并列优势（抗炭化 + 装配快 + 降碳），完美撑起 Multiple arguments。'
          },
          {
            passage: 'The canal’s closure in 1964 stemmed from a single catastrophic landslide that blocked the limestone gorge for four kilometres.',
            question: '核对标题：A range of economic and environmental causes behind the closure',
            verdict: '果断淘汰 — 原文明确强调 a single catastrophic landslide（单一山体滑坡），绝不是 a range of causes！'
          }
        ],
        microDrill: {
          q: '备选标题为 "Two contrasting explanations for the disappearance of island megafauna"。回原文扫读时，该段必须同时满足什么条件才能选它？',
          options: [
            'A. 只要出现 island megafauna 和 disappearance 这两个词就行',
            'B. 段内必须至少呈现两种相互对立/不同的灭绝假说（如气候变化 vs 人类过度捕猎）',
            'C. 段内必须证明其中一种解释完全正确'
          ],
          answerIndex: 1,
          why: '核验复数抽象词的核心是“数个数 + 查关系”：Two contrasting explanations 要求原文必有至少两组彼此不同的解释（如 Some argue X ... Others attribute it to Y）。'
        }
      }
    ],

    bandClinic: [
      {
        scenario: '掉进“单句原词复现”陷阱（把局部细节当成整段标题）',
        passageExcerpt: 'Paragraph C: Although early critics worried that congestion charges would drive shoppers away from central Stockholm, retail revenues remained steady. More importantly, ambulance response times improved dramatically, asthma hospitalisations among children fell, and bus operators saved millions on fuel.',
        question: 'Choose the best heading: (ii) Concerns about falling retail sales in Stockholm vs (v) Wide-ranging civic benefits following the traffic fee',
        band55Mistake: '第一眼扫到首句原词 worried / shoppers / retail，和选项 (ii) Concerns about falling retail sales 几乎逐字一样，毫不犹豫秒选 (ii)！',
        band85Process: '发现首句是 Although 让步假靶子，真正重心在 More importantly 之后的并列三件好事（救护车提速、儿童哮喘减少、公交省油）→ 用“大帽子检测”：只有 (v) Wide-ranging civic benefits 盖住了整段！',
        keyDiff: '5.5 分看见原词匹配就上头；8.5 分用结构词（Although ... More importantly）定重心，拒绝单句细节帽。'
      },
      {
        scenario: '被过渡段首句“承上信息”误导',
        passageExcerpt: 'Paragraph B: While the discovery of the Rosetta Stone finally unlocked Egyptian hieroglyphs, linguists still face dozens of ancient scripts that refuse to yield their secrets. Without a bilingual key or a known descendant language, even supercomputers struggle to distinguish grammatical markers from personal names.',
        question: 'Choose the best heading: (i) How the Rosetta Stone decoded ancient Egyptian vs (iv) Why certain historical writing systems remain unreadable',
        band55Mistake: '抓着首句大写的 Rosetta Stone 和 unlocked hieroglyphs，直接配给 (i)，忽略了整段 80% 的篇幅都在讲“至今解不开的古文字”。',
        band85Process: '识别 While 引导的是承上让步背景，主句 linguists still face dozens of ancient scripts that refuse to yield their secrets 才是核心主题，后句继续解释解不开的技术难题 → 果断选 (iv)。',
        keyDiff: '5.5 分把从句背景当主旨；8.5 分剥离 While 从句，锁定主句与后文展开方向。'
      },
      {
        scenario: '遇到“抽象名词高度同义替换”找不到对应段',
        passageExcerpt: 'Paragraph D: Because producing synthetic vanilla from wood pulp costs a fraction of hand-pollinating orchid pods in Madagascar, industrial confectioners switched almost overnight, leaving thousands of smallholder farmers exposed to brutal price swings.',
        question: 'Heading (vi): The commercial impact of a cheaper laboratory substitute',
        band55Mistake: '在原文拼命找 commercial / laboratory / substitute 三个原词，一个没看见就以为不对，错选了带 Madagascar 的干扰项。',
        band85Process: '启动抽象→具体解码：cheaper laboratory substitute = synthetic vanilla costs a fraction of hand-pollinating；commercial impact = confectioners switched + farmers exposed to price swings → 100% 精准命中 (vi)！',
        keyDiff: '5.5 分逐词对照字面；8.5 分把标题里的抽象词“翻译成具体场景”去段落里认领。'
      }
    ],

    sentenceDissector: [
      {
        fullSentence: 'While early preservationists viewed historic masonry walls largely as static monuments to be sealed against moisture, contemporary conservation engineers increasingly treat lime-mortar structures as breathable systems whose longevity depends on allowing trapped vapour to escape.',
        chunks: [
          { text: 'While early preservationists viewed historic masonry walls largely as static monuments to be sealed against moisture,', role: 'pivot', label: '让步旧观念（承上或竖靶子）' },
          { text: 'contemporary conservation engineers', role: 'subject', label: '主句核心主语' },
          { text: 'increasingly treat', role: 'verb', label: '核心谓语（观念演变）' },
          { text: 'lime-mortar structures as breathable systems', role: 'target', label: '考点落点（新认知主旨）' },
          { text: 'whose longevity depends on allowing trapped vapour to escape.', role: 'modifier', label: '定语从句解释原理' }
        ],
        plainChinese: '早期文物保护者把古代砖石墙当成必须隔绝水汽的静态古迹，而当代修复工程师越来越把石灰砂浆建筑看作“会呼吸的系统”，它的长寿全靠让内部积聚的水蒸气透出来。',
        examPoint: 'List of Headings 经典首句！整句用 While 对比“过去静态密封 vs 现在透气系统”，直接对应含 A shift in conservation philosophy / A new understanding of how historic walls endure 类标题。'
      },
      {
        fullSentence: 'Far from representing a nostalgic retreat from technological progress, the revival of sail-assisted cargo vessels reflects a pragmatic effort by shipping lines to meet tightening maritime emissions rules without sacrificing intercontinental payload capacity.',
        chunks: [
          { text: 'Far from representing a nostalgic retreat from technological progress,', role: 'pivot', label: '否定误解（排掉“复古/怀旧”干扰标题）' },
          { text: 'the revival of sail-assisted cargo vessels', role: 'subject', label: '主句核心主语' },
          { text: 'reflects', role: 'verb', label: '核心谓语' },
          { text: 'a pragmatic effort by shipping lines to meet tightening maritime emissions rules', role: 'target', label: '考点落点（务实减排驱动力）' },
          { text: 'without sacrificing intercontinental payload capacity.', role: 'modifier', label: '附加条件补充' }
        ],
        plainChinese: '风帆辅助货船的复兴绝非对科技进步的怀旧倒退，而是航运公司在不牺牲跨洲载货量的前提下，为满足日趋严格的海上排放法规而采取的务实之举。',
        examPoint: '考官极爱在标题池里放一个诱饵“A romantic return to outdated shipping”，正是用来坑没看懂 Far from（绝非）的考生；真标题一定紧扣 pragmatic / emissions / practical reasons。'
      }
    ],

    extraPracticeSets: [
      {
        setId: 'R2_B',
        setLabel: 'Set B · 进阶实战',
        difficultyBadge: '进阶 7.0',
        title: 'How Roman Concrete Outlasts Modern Steel',
        topic: '古代工程与材料化学 · Ancient Engineering',
        timeMinutes: 8,
        instruction: 'Choose the correct heading for Paragraphs A–D from the list of headings (i–vii). There are more headings than paragraphs.',
        wordBankTitle: '备选标题池 List of Headings (i–vii)',
        wordBank: [
          { key: 'i', text: 'Obstacles delaying widespread adoption of Roman-inspired mixes today' },
          { key: 'ii', text: 'Why ancient Roman builders stopped constructing sea harbours' },
          { key: 'iii', text: 'A chemical self-repair mechanism hidden inside microscopic specks' },
          { key: 'iv', text: 'An enduring architectural puzzle that outshines contemporary materials' },
          { key: 'v', text: 'How a fiery mixing technique overturned assumptions about poor craftsmanship' },
          { key: 'vi', text: 'The exact cost of importing volcanic ash across the Mediterranean' },
          { key: 'vii', text: 'Government regulations banning steel reinforcement in coastal bridges' }
        ],
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R2_pB_s1', text: 'Modern reinforced concrete piers pounded by ocean waves typically begin crumbling within fifty to eighty years as saltwater corrodes their internal steel bars.' },
              { id: 'R2_pB_s2', text: 'By contrast, massive concrete breakwaters and seawalls built by Roman engineers two millennia ago still stand virtually intact along the Italian coast.' },
              { id: 'R2_pB_s3', text: 'For generations, materials scientists struggled to explain why an empire lacking modern chemistry produced marine structures far tougher than today’s industrial Portland cement.' }
            ]
          },
          {
            label: 'B',
            sentences: [
              { id: 'R2_pB_s4', text: 'Microscopic samples of ancient Roman walls consistently revealed tiny white mineral lumps known as lime clasts scattered throughout the grey mortar.' },
              { id: 'R2_pB_s5', text: 'Earlier researchers dismissed these chalky flecks as signs of sloppy mixing or low-grade raw ingredients.' },
              { id: 'R2_pB_s6', text: 'However, recent laboratory reconstructions demonstrated that the lumps resulted from “hot mixing”—blending quicklime directly with volcanic ash at extreme temperatures—a deliberate method that altered the concrete’s internal chemistry.' }
            ]
          },
          {
            label: 'C',
            sentences: [
              { id: 'R2_pB_s7', text: 'Crucially, those quicklime clasts served as an inbuilt emergency repair kit long after the mortar hardened.' },
              { id: 'R2_pB_s8', text: 'Whenever seismic tremors or winter storms opened hairline fractures in a Roman wall, rainwater seeping into the crack dissolved the surrounding lime fragments into a calcium-rich solution.' },
              { id: 'R2_pB_s9', text: 'This liquid quickly recrystallised inside the gap, sealing fissures up to half a millimetre wide within weeks before structural collapse could spread.' }
            ]
          },
          {
            label: 'D',
            sentences: [
              { id: 'R2_pB_s10', text: 'Because conventional cement manufacturing accounts for roughly eight percent of global carbon emissions, startups are eager to commercialise longer-lasting Roman-style formulations.' },
              { id: 'R2_pB_s11', text: 'Yet translating archaeological discoveries into modern construction codes has proved far from straightforward.' },
              { id: 'R2_pB_s12', text: 'Volcanic ash deposits are geographically scarce, ancient recipes cure far more slowly than builders on tight deadlines tolerate, and strict engineering standards require decades of durability certification before approving unfamiliar binders.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R2_pB_1',
            num: 1,
            type: 'select',
            prompt: 'Paragraph A',
            options: ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii'],
            answer: 'iv',
            evidenceSentenceIds: ['R2_pB_s2', 'R2_pB_s3'],
            paraphrasePair: ['two millennia ago still stand virtually intact ... struggled to explain why ... far tougher than today’s Portland cement', 'An enduring architectural puzzle that outshines contemporary materials'],
            trapType: '总起对比段主旨提炼',
            hint: '对比现代混凝土 50–80 年就坏 vs 罗马防波堤两千年不倒，科学家长期百思不得其解。',
            explanation: 'A 段开篇对比现代钢筋混凝土与古罗马海工混凝土的寿命差距，最后一句亮出核心“持久谜题（struggled to explain why ... far tougher）”，精准对应 iv。'
          },
          {
            id: 'R2_pB_2',
            num: 2,
            type: 'select',
            prompt: 'Paragraph B',
            options: ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii'],
            answer: 'v',
            evidenceSentenceIds: ['R2_pB_s5', 'R2_pB_s6'],
            paraphrasePair: ['dismissed ... as signs of sloppy mixing ... However ... “hot mixing” ... at extreme temperatures—a deliberate method', 'How a fiery mixing technique overturned assumptions about poor craftsmanship'],
            trapType: '驳斥—转折段（Earlier researchers dismissed ... However）',
            hint: '注意 B 段第 2 句的旧误解（sloppy mixing）与第 3 句 However 后的翻转（hot mixing）。',
            explanation: 'B 段先抛出早期学者以为白点是工艺粗糙（poor craftsmanship），再用 However 翻转指出是高温热拌法（fiery mixing technique）的刻意之举，与 v 丝丝入扣。'
          },
          {
            id: 'R2_pB_3',
            num: 3,
            type: 'select',
            prompt: 'Paragraph C',
            options: ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii'],
            answer: 'iii',
            evidenceSentenceIds: ['R2_pB_s7', 'R2_pB_s8', 'R2_pB_s9'],
            paraphrasePair: ['inbuilt emergency repair kit ... dissolved the surrounding lime fragments ... recrystallised inside the gap, sealing fissures', 'A chemical self-repair mechanism hidden inside microscopic specks'],
            trapType: '机制过程段抽象归纳',
            hint: '抓 C 段首句 inbuilt emergency repair kit 和后两句的“溶解→再结晶→封住裂缝”。',
            explanation: 'C 段完整揭示石灰颗粒遇水溶解并再结晶封堵微裂缝的化学自愈机制，精准对应 iii（microscopic specks = lime clasts/fragments）。'
          },
          {
            id: 'R2_pB_4',
            num: 4,
            type: 'select',
            prompt: 'Paragraph D',
            options: ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii'],
            answer: 'i',
            evidenceSentenceIds: ['R2_pB_s11', 'R2_pB_s12'],
            paraphrasePair: ['Yet translating ... proved far from straightforward. Volcanic ash ... scarce, cure far more slowly ... strict engineering standards', 'Obstacles delaying widespread adoption of Roman-inspired mixes today'],
            trapType: '复数抽象词核验（Obstacles = 三大现实瓶颈）',
            hint: '跳过首句背景，盯住 Yet 之后列出的三个并列现实阻力！',
            explanation: 'D 段 Yet 之后一口气列出三大落地障碍：火山灰产地稀缺、凝固太慢拖工期、建筑规范认证周期长，完美撑起复数词 Obstacles，选 i。'
          }
        ]
      },
      {
        setId: 'R2_C',
        setLabel: 'Set C · Passage 3 高难冲刺',
        difficultyBadge: '高难 8.0',
        title: 'The Hidden Economics of Attention in Museums',
        topic: '艺术管理与认知心理 · Museum Studies',
        timeMinutes: 9,
        instruction: 'Choose the correct heading for Paragraphs A–D from the list of headings (i–viii). There are more headings than paragraphs.',
        wordBankTitle: '备选标题池 List of Headings (i–viii)',
        wordBank: [
          { key: 'i', text: 'Competing viewpoints on whether handheld screens enrich or distract visitors' },
          { key: 'ii', text: 'Why ticket prices have risen sharply across European art institutions' },
          { key: 'iii', text: 'Spatial design choices that pace concentration and counter exhaustion' },
          { key: 'iv', text: 'The surprising brevity of typical artwork viewing and its psychological toll' },
          { key: 'v', text: 'Evidence that museum gift shops generate more revenue than exhibitions' },
          { key: 'vi', text: 'Reconsidering the assumption that denser wall texts educate audiences better' },
          { key: 'vii', text: 'Historical origins of royal portrait collections in nineteenth-century London' },
          { key: 'viii', text: 'Why children spend longer reading labels than adult visitors' }
        ],
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R2_pC_s1', text: 'Curators often invest years assembling landmark exhibitions, yet eye-tracking studies reveal that the average visitor pauses in front of a major painting for fewer than twenty-seven seconds—including the time spent reading its plaque.' },
              { id: 'R2_pC_s2', text: 'Within forty minutes of entering a sprawling gallery, most guests enter a well-documented cognitive slump known as “museum fatigue”, gliding past masterpieces with glassy detachment.' },
              { id: 'R2_pC_s3', text: 'Psychologists compare this rapid depletion to decision overload: confronted by hundreds of visually dense rooms, the brain rations attention by skimming surfaces rather than absorbing nuance.' }
            ]
          },
          {
            label: 'B',
            sentences: [
              { id: 'R2_pC_s4', text: 'A traditional curatorial instinct has been to supply exhaustive wall essays alongside every artefact on the premise that richer scholarship deepens public appreciation.' },
              { id: 'R2_pC_s5', text: 'Audience observations, however, indicate that blocks of text exceeding seventy words are routinely abandoned halfway, leaving visitors feeling mildly inadequate rather than enlightened.' },
              { id: 'R2_pC_s6', text: 'When several Dutch museums replaced encyclopaedic captions with concise, question-led labels tied directly to visible brush details, sustained looking time nearly doubled without lowering comprehension scores.' }
            ]
          },
          {
            label: 'C',
            sentences: [
              { id: 'R2_pC_s7', text: 'Beyond editing wall text, architects are rethinking the physical choreography of galleries to restore mental stamina.' },
              { id: 'R2_pC_s8', text: 'Instead of unbroken corridors lined wall-to-wall with paintings, newer wings alternate dense display rooms with quiet sunlit courtyards, cushioned benches, and uncluttered sightlines onto trees.' },
              { id: 'R2_pC_s9', text: 'Field trials suggest that these deliberate “decompression zones” reset visual focus, allowing returning visitors to engage with later galleries almost as freshly as they did the opening room.' }
            ]
          },
          {
            label: 'D',
            sentences: [
              { id: 'R2_pC_s10', text: 'Whether digital audio guides and augmented-reality apps cure or worsen distraction remains fiercely contested inside museum boardrooms.' },
              { id: 'R2_pC_s11', text: 'Enthusiasts argue that layered smartphone commentary tailors context to novices and specialists alike while eliminating cluttered wall panels.' },
              { id: 'R2_pC_s12', text: 'Critics counter that glowing screens pull gazes downward into a solitary bubble, severing both direct visual contact with the artwork and the spontaneous conversations that make museum visits social.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R2_pC_1',
            num: 1,
            type: 'select',
            prompt: 'Paragraph A',
            options: ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii'],
            answer: 'iv',
            evidenceSentenceIds: ['R2_pC_s1', 'R2_pC_s2', 'R2_pC_s3'],
            paraphrasePair: ['fewer than twenty-seven seconds ... cognitive slump known as “museum fatigue”', 'The surprising brevity of typical artwork viewing and its psychological toll'],
            trapType: '双核标题完整覆盖（时间极短 + 认知疲劳）',
            hint: '抓住 A 段两个核心数据/概念：27 seconds（极短停留）+ museum fatigue / cognitive slump（心理疲劳）。',
            explanation: 'A 段先用“不到 27 秒”揭示看画极短（surprising brevity），再用“40 分钟后博物馆疲劳与决策过载”阐述心理消耗（psychological toll），完全命中 iv。'
          },
          {
            id: 'R2_pC_2',
            num: 2,
            type: 'select',
            prompt: 'Paragraph B',
            options: ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii'],
            answer: 'vi',
            evidenceSentenceIds: ['R2_pC_s4', 'R2_pC_s5', 'R2_pC_s6'],
            paraphrasePair: ['supply exhaustive wall essays ... however ... routinely abandoned halfway ... concise, question-led labels ... nearly doubled', 'Reconsidering the assumption that denser wall texts educate audiences better'],
            trapType: '驳斥旧假设型（traditional instinct ... however）',
            hint: '不要被 Dutch museums 细节带偏，看 B 段是在质疑哪种“传统策展假设”。',
            explanation: 'B 段首句竖靶子（以为冗长详尽的墙面展签更有教育意义），紧接着 however 反驳并用荷兰博物馆改用精简展签效果翻倍来佐证，精准对应 vi。'
          },
          {
            id: 'R2_pC_3',
            num: 3,
            type: 'select',
            prompt: 'Paragraph C',
            options: ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii'],
            answer: 'iii',
            evidenceSentenceIds: ['R2_pC_s7', 'R2_pC_s8', 'R2_pC_s9'],
            paraphrasePair: ['rethinking the physical choreography of galleries to restore mental stamina ... decompression zones reset visual focus', 'Spatial design choices that pace concentration and counter exhaustion'],
            trapType: '承上启下首句剥离（Beyond editing wall text）',
            hint: '首句 Beyond editing wall text 是承上，看主句 architects are rethinking the physical choreography。',
            explanation: 'C 段绕开墙面文字，整段围绕建筑师如何通过中庭、长椅、缓冲空间（spatial design choices）调节专注力、缓解视觉疲劳（counter exhaustion），选 iii。'
          },
          {
            id: 'R2_pC_4',
            num: 4,
            type: 'select',
            prompt: 'Paragraph D',
            options: ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii'],
            answer: 'i',
            evidenceSentenceIds: ['R2_pC_s10', 'R2_pC_s11', 'R2_pC_s12'],
            paraphrasePair: ['digital audio guides and augmented-reality apps ... fiercely contested ... Enthusiasts argue ... Critics counter', 'Competing viewpoints on whether handheld screens enrich or distract visitors'],
            trapType: '正反争议结构（Enthusiasts argue vs Critics counter）',
            hint: 'D 段出现 fiercely contested + Enthusiasts vs Critics，立刻锁定表示“争论/对立观点”的标题！',
            explanation: 'D 段结构一目了然：先点出数字导览与 AR 应用争议激烈，再分别陈述支持者与批评者的对立观点，与 i 的 Competing viewpoints 完全一致。'
          }
        ]
      }
    ],

    extraTransferMini: {
      title: 'Rewilding Kelp Forests Along Warming Coasts',
      topic: '跨学科迁移 · 海洋恢复生态学（List of Headings）',
      instruction: '用“结构判别 + 排除细节帽”策略，为以下 3 段海洋生态学短文匹配最贴切的标题（i–v）。',
      wordBankTitle: '备选标题池 List of Headings (i–v)',
      wordBank: [
        { key: 'i', text: 'Two human interventions helping underwater forests recover' },
        { key: 'ii', text: 'Why warming oceans have triggered a chain reaction destroying kelp' },
        { key: 'iii', text: 'Commercial profits from harvesting giant kelp for cosmetics' },
        { key: 'iv', text: 'Unexpected ecological value of thriving underwater kelp beds' },
        { key: 'v', text: 'A total ban on coastal fishing across Tasmania' }
      ],
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R2_t2_s1', text: 'Towering up to thirty metres beneath cool coastal waves, giant kelp forests act as underwater skyscrapers that shelter lobsters, abalone, and juvenile reef fish.' },
            { id: 'R2_t2_s2', text: 'Beyond harbouring biodiversity, dense fronds dampen incoming storm surges before they erode sandy beaches and absorb carbon at rates rivalling tropical rainforests.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R2_t2_s3', text: 'Over the past two decades, however, marine heatwaves off Tasmania and northern California have devastated up to ninety percent of local kelp canopies.' },
            { id: 'R2_t2_s4', text: 'Warmer currents weaken kelp growth directly while enabling hungry purple sea urchins—normally kept in check by cold-water predators—to multiply into carpets that strip rocky reefs bare.' }
          ]
        },
        {
          label: 'C',
          sentences: [
            { id: 'R2_t2_s5', text: 'To break this barren stalemate, restoration teams are combining selective urchin harvesting by volunteer divers with “green gravel”—small pebbles seeded with heat-tolerant kelp spores in hatcheries and scattered from boats.' },
            { id: 'R2_t2_s6', text: 'Early plots off Australia and Norway show that pairing predator management with resilient seedlings can re-establish living fronds within eighteen months.' }
          ]
        }
      ],
      questions: [
        {
          id: 'R2_t2_1',
          num: 1,
          type: 'select',
          prompt: 'Paragraph A',
          options: ['i', 'ii', 'iii', 'iv', 'v'],
          answer: 'iv',
          evidenceSentenceIds: ['R2_t2_s1', 'R2_t2_s2'],
          paraphrasePair: ['shelter lobsters ... dampen incoming storm surges ... absorb carbon', 'Unexpected ecological value of thriving underwater kelp beds'],
          trapType: '并列功能打包归纳',
          hint: 'A 段列举了海带林的三大生态功能：栖息地 + 削弱风暴潮 + 固碳。',
          explanation: 'A 段从生物庇护、防海岸侵蚀到高效固碳三方面展示海带林的生态价值，对应 iv。'
        },
        {
          id: 'R2_t2_2',
          num: 2,
          type: 'select',
          prompt: 'Paragraph B',
          options: ['i', 'ii', 'iii', 'iv', 'v'],
          answer: 'ii',
          evidenceSentenceIds: ['R2_t2_s3', 'R2_t2_s4'],
          paraphrasePair: ['marine heatwaves ... Warmer currents weaken kelp ... enabling purple sea urchins ... strip rocky reefs bare', 'Why warming oceans have triggered a chain reaction destroying kelp'],
          trapType: '因果链段识别（升温→海带变弱+海胆爆发→啃光礁石）',
          hint: '注意 B 段不是讲“禁止捕鱼”，而是解释变暖如何引发海胆泛滥摧毁海带林的连锁反应。',
          explanation: 'B 段阐述海洋热浪既直接削弱海带，又让海胆摆脱捕食者控制成片啃秃礁石，完美对应 ii 的 chain reaction。'
        },
        {
          id: 'R2_t2_3',
          num: 3,
          type: 'select',
          prompt: 'Paragraph C',
          options: ['i', 'ii', 'iii', 'iv', 'v'],
          answer: 'i',
          evidenceSentenceIds: ['R2_t2_s5', 'R2_t2_s6'],
          paraphrasePair: ['combining selective urchin harvesting ... with “green gravel”', 'Two human interventions helping underwater forests recover'],
          trapType: '复数词精确数个数（Two interventions）',
          hint: '数一数 C 段提出了几项人类修复措施（combining A with B）。',
          explanation: 'C 段清晰给出两项协同干预：志愿者潜水清理海胆 + 播撒耐热海带孢子“绿砾石”，精准撑起 i 的 Two human interventions。'
        }
      ]
    },

    extraExaminerChallenge: {
      prompt: '【考官出题反推 · List of Headings】某段原文讲：“传统上学校认为下午体育课会消耗精力影响数学成绩。但芬兰一所中学在午饭后增设 20 分钟户外快走，学生的下午专注力反而提升了，缺勤率也降了。”如果考官想设计一个最能坑倒 5.5 分考生的**干扰标题**，他会怎么写？',
      options: [
        '"Evidence challenging a common assumption about afternoon exercise"',
        '"Why physical education lowers teenagers’ maths performance"',
        '"Positive classroom outcomes of brief midday outdoor activity"'
      ],
      correctIndex: 1,
      explanation: 'A 和 C 都是合理的主旨大帽子；B 则是考官最爱的“首句假靶子干扰项”——把原文第一句用来被推翻的旧偏见（“以为会影响数学成绩”）直接包装成标题，专坑只扫首句原词不看转折的考生！'
    }
  },

  /* ============================================================================
   * R3 · 段落信息匹配（Matching Information）
   * ========================================================================== */
  R3: {
    deepConcepts: [
      {
        id: 'R3_c1',
        title: '战略排序：先做细节题，最后回杀信息匹配',
        badge: '救命做题法',
        explanation: '段落信息匹配（Which paragraph contains the following information?）是全卷最乱序、最烧时间的“时间黑洞”。绝对不要傻傻放在第一题去通读全文！正确策略是：先快速扫一眼信息匹配题干、圈出脑海关键词，然后立刻去做同篇里的判断题、填空题或人名题；等你把细节题做完，对每段讲啥已经胸有成竹，回杀信息匹配速度直接快一倍！',
        realExamples: [
          {
            passage: 'Passage 2 结构：Q14–18 段落信息匹配 + Q19–22 人名配对 + Q23–26 摘要填空。',
            question: '如果按 Q14 → Q26 顺着做 vs 先做 Q19–26 再做 Q14–18，差在哪？',
            verdict: '先做细节题赢麻了 — 做 Q19–26 时你被迫精读了大部分段落，每段顺手标 3 个中文词“笔记签”，回做 Q14–18 时 3 题直接秒认段落！'
          },
          {
            passage: '信息匹配题干："a mention of the financial penalty imposed on airlines for delayed luggage"',
            question: '何时最容易瞬间定位？',
            verdict: '做完其他题后再回看 — 你早已在刚才做填空题时扫到过 D 段的 "$1,500 fine / compensation"，无需从 A 段重头盲找。'
          }
        ],
        microDrill: {
          q: '考场上打开 Passage 2，前 5 道题是段落信息匹配，后 8 道题是填空+人名配对。8.5 分考生的标准动作是？',
          options: [
            'A. 死磕前 5 题，一道找不出来就反复从 A 段读到 G 段',
            'B. 花 30 秒先看一眼信息匹配题干留印象，立刻转战填空和人名题，边做边给各段贴极简标签，最后统一收割信息匹配',
            'C. 干脆放弃信息匹配，全部盲猜 B 段'
          ],
          answerIndex: 1,
          why: '信息匹配全乱序且考局部细节；先留个印象再做有序/易定位题型，能实现“一鱼两吃”，顺手就把大半段落信息带出来了！'
        }
      },
      {
        id: 'R3_c2',
        title: '18 个高频抽象暗号词 → 原文实体对照表',
        badge: '解码字典',
        explanation: '信息匹配题干从来不直接照抄原文，而是把具体信息“加密”成抽象暗号词！牢记这 18 个高频暗号的实战译码：a reference to（提到/举例）、a comparison / contrast（两者对比）、an explanation of / the reason why（因果解释）、a financial impact / cost（金钱数字）、a prediction（未来展望 will/likely）、a criticism / objection（批评质疑）、a description of how...（运作步骤）、evidence that（研究数据/实证）、a definition（下定义）、a limitation / drawback（缺陷局限）、a misconception（大众误解）、a method / technique（具体做法）、an unexpected result（意外结果）、a chronological account（时间演进）、a statistical figure（比例/数字）、an analogy / metaphor（修辞类比）、a parallel between...（跨领域相似点）、a dispute / debate（学界争论）。',
        realExamples: [
          {
            passage: 'Architects often liken a busy hub terminal to a living circulatory system, where wide concourses act as arteries guiding passengers smoothly toward boarding gates.',
            question: '题干暗号：a metaphor used to illustrate airport passenger flow',
            verdict: '命中！liken ... to（把……比作）和 act as arteries（充当动脉）就是 a metaphor / analogy 的实锤暗号。'
          },
          {
            passage: 'Until the 1970s, historians presumed that Polynesian migrations were purely accidental drifts caused by storms.',
            question: '题干暗号：a reference to a formerly held misconception about ancient voyages',
            verdict: '命中！Until the 1970s, historians presumed... 就是 formerly held misconception 的标准皮肤。'
          }
        ],
        microDrill: {
          q: '题干写："an account of a practical drawback experienced by early users"。你在段落里应该敏锐捕捉哪类具体表达？',
          options: [
            'A. 表达未来愿景的句子（e.g. "By 2040, developers expect..."）',
            'B. 描述早期使用者遇到的具体不便/毛病（e.g. "Pioneering owners complained that the heavy batteries overheated within ten minutes"）',
            'C. 描述发明人出生地点的传记信息'
          ],
          answerIndex: 1,
          why: 'practical drawback（实际弊端）对应原文具体故障/抱怨，early users 对应 pioneering owners，抽象暗号精准落地为具体细节！'
        }
      },
      {
        id: 'R3_c3',
        title: 'NB 复选提示的心理博弈与精准核验',
        badge: '考官暗语',
        explanation: '只要题目指示下面多了一行小字 "NB You may use any letter more than once"，千万别当废话跳过！在剑雅真题统计中，凡出现 NB，几乎 100% 至少有一个段落字母会被用两次（极少三次），同时必有 1–2 个段落根本不选。别犯“每个字母必须雨露均沾”的强迫症！',
        realExamples: [
          {
            passage: '文章共 A–E 五段，共 5 道信息匹配题，附带 NB 提示。你已确定 Q1=B, Q2=D, Q3=A, Q4=D。',
            question: '做 Q5 时，你觉得 B 段很像，但犹豫“D 已经用了两次，B 不会也用两次吧？”该怎么办？',
            verdict: '一切以双核铁证为准！C 段和 E 段完全可以全程轮空，一个字母重复两次在 NB 题里完全正常。'
          },
          {
            passage: '某题没有 NB 提示，5 段配 5 题。',
            question: '若无 NB 提示，能否重复选同一个字母？',
            verdict: '绝对不能！没有 NB 意味着一萝卜一坑，选定一段就能放心排除该段，大大加速剩余题。'
          }
        ],
        microDrill: {
          q: '看到段落信息匹配题干下方写着 "NB You may use any letter more than once"，以下哪种心态最危险？',
          options: [
            'A. 做好某一段同时包含两道题考点的心理准备',
            'B. 因为 F 段还没被选过，硬把最后一道不确定的题凑给 F 段以求“每段都用上”',
            'C. 每道题独立做双核证据检验，不在乎某段是否已经选过一次'
          ],
          answerIndex: 1,
          why: '“凑齐所有字母”是 5.5 分考生丢分重灾区！有 NB 就一定会有轮空段和复选段，必须靠文本证据定案。'
        }
      },
      {
        id: 'R3_c4',
        title: '双核信息齐聚检验法（专治半真半假陷阱段）',
        badge: '防错核心',
        explanation: '信息匹配题干几乎全由“核心 A + 核心 B”拼接而成（例如：an example of [A: how noise levels] affect [B: consumer spending]）。考官最毒的坑是在 C 段只写 noise levels，在 E 段只写 consumer spending，而只有 D 段把“噪音如何影响消费”拧在一起！只见一半原词就下单，必中圈套。',
        realExamples: [
          {
            passage: 'Para B 提到了古代黏土板上的贸易账目；Para D 提到了现代计算机算法如何通过字频统计破译黏土板上的语法词尾。',
            question: '题干：a description of how digital tools analyse repeating symbols on ancient tablets',
            verdict: '选 D — B 段只有核心 B（黏土板），缺核心 A（数字工具分析重复符号）；只有 D 段双核齐聚！'
          },
          {
            passage: 'Para A 写了机场免税店的位置布局；Para C 写了乘客在安检处感到焦虑后会减少进店消费。',
            question: '题干：an explanation of how passenger stress influences retail purchases',
            verdict: '选 C — A 段只有 retail，没有 stress；C 段同时涵盖 stress 与 retail purchases 的因果关系。'
          }
        ],
        microDrill: {
          q: '题干："a reference to a government subsidy that accidentally harmed small local producers"。B 段写了政府补贴但没提对小作坊的伤害；E 段写了“一项旨在扶持出口的财政返还，结果压垮了依赖本地原料的家庭工坊”。选哪段？',
          options: [
            'A. B 段 — 因为 B 段直接出现了原词 government subsidy',
            'B. E 段 — financial rebate = government subsidy，crushed family workshops = harmed small local producers，双核齐全！',
            'C. 两段都行，随便选一个'
          ],
          answerIndex: 1,
          why: '信息匹配永远是“双核齐聚 + 同义改写”赢过“单核原词复现”！B 段缺了后半核心，纯属半真半假陷阱段。'
        }
      },
      {
        id: 'R3_c5',
        title: '视觉锚点（数字 / 大写 / 类比 / 引号）速杀法',
        badge: '极速定位',
        explanation: '虽然信息匹配号称“不好定位”，但只要题干含特定暗号，依然可以靠“视觉锚点”3 秒闪现！见到 financial/cost/percentage → 扫 `$`、`%`、million；见到 historical period / date → 扫年份数字与世纪词；见到 comparison / metaphor / term → 扫引号 `“...”`、like、resemble、as ... as；见到 specific region / institution → 扫大写专有名词。',
        realExamples: [
          {
            passage: 'Para C 中赫然出现 "$2.4 billion annually" 与 "a 14% drop in baggage misrouting"。',
            question: '题干：a statistical estimate of the economic cost of handling errors',
            verdict: '3 秒锁定 C 段 — 视觉扫读 `$` 与 `%`，一眼定位后精读验证是否对应 handling errors。'
          },
          {
            passage: 'Para B 中出现引号词汇 “acoustic zoning” 并解释如何用天花板吸音板分区降噪。',
            question: '题干：a definition of a specialist term relating to sound management',
            verdict: '3 秒锁定 B 段 — 凡问 specialist term / definition，优先扫全文带引号、斜体或破折号解释的术语！'
          }
        ],
        microDrill: {
          q: '信息匹配里有一道题干是 "a comparison between the size of an ancient script’s vocabulary and modern alphabets"。最快定位的视觉锚点应该先扫什么？',
          options: [
            'A. 先扫全文里的数字（如 80 symbols vs 26 letters）和比较标志词（whereas / compared with / unlike）',
            'B. 从第一段第一字开始逐字精读翻译',
            'C. 只扫每一段的最后一句'
          ],
          answerIndex: 0,
          why: '涉及数量规模对比（size of vocabulary vs modern alphabets），原文极高概率直接出现具体符号数目与字母表数字对比，先扫数字和比较连词效率最高！'
        }
      }
    ],

    bandClinic: [
      {
        scenario: '被“单核原词复现”骗进陷阱段',
        passageExcerpt: 'Para A: Heathrow and Changi handle tens of millions of passengers annually using sprawling concrete runways. Para D: When travellers step off high-stress security queues onto soft carpeted concourses with warm lighting, heart rates drop and dwell time in surrounding cafés rises by nearly a fifth.',
        question: 'Which paragraph contains: evidence that physical floor materials and lighting can alter passenger spending behaviour?',
        band55Mistake: '看到题干里的 passenger，直接冲进 A 段扫到 tens of millions of passengers，或者没认出 carpeted concourses = floor materials，卡壳乱选。',
        band85Process: '拆双核：核 1 = floor materials + lighting；核 2 = alter passenger spending/behaviour。扫到 D 段 soft carpeted concourses（地面材质）+ warm lighting（灯光）+ dwell time in cafés rises by nearly a fifth（实证改变行为/停留消费）→ 双核完胜，锁定 D！',
        keyDiff: '5.5 分只认大话题词（passenger）；8.5 分用双核具体化（floor → carpet, evidence → rises by a fifth）秒锁真段。'
      },
      {
        scenario: '死守顺序从第一题硬刚，耗光 12 分钟',
        passageExcerpt: '一整篇 6 段（A–F）Passage 2，题型为 Q14–18 段落信息匹配 + Q19–22 句尾配对 + Q23–26 摘要填空。',
        question: '考生在 Q14 卡了 4 分钟，越找越慌，后面好拿分的填空题被迫瞎填。',
        band55Mistake: '按题号 14 → 15 → 16 强迫症式做题，每道信息匹配都把 6 段重读一遍，等于把整篇文章读了 5 遍！',
        band85Process: '30 秒速览 Q14–18 划出 5 个暗号词，直接跳去做有序的 Q23–26 填空和 Q19–22 句尾配对，每读完一段在旁写 4 字标签（如“C段: 噪音与消费”），最后 2 分钟把 Q14–18 全部秒杀。',
        keyDiff: '5.5 分用蛮力硬读 5 遍；8.5 分用战略排序“读 1.5 遍拿下全部 13 题”。'
      },
      {
        scenario: '没读懂抽象暗号词（an analogy / a reason for caution）导致看懂原文也配不对',
        passageExcerpt: 'Para C: Because the Indus script survives only on tiny stamp seals averaging five signs each, epigraphers warn that claiming a full translation without longer texts risks projecting modern guesses onto ancient marks.',
        question: 'Which paragraph contains: a reason why scholars remain wary of accepting claimed translations of a brief writing system?',
        band55Mistake: '看不出 wary of accepting = warn that ... risks projecting modern guesses，也把 brief writing system 误解为“现代简写”，完美错过 C 段。',
        band85Process: '解码暗号：wary of accepting claimed translations（对宣称的破译保持警惕）= warn that claiming a full translation ... risks projecting guesses；brief writing system = tiny stamp seals averaging five signs each → 瞬间锁定 C 段！',
        keyDiff: '5.5 分等原文出现 wary / brief 原词；8.5 分把抽象词直接意译成场景逻辑匹配。'
      }
    ],

    sentenceDissector: [
      {
        fullSentence: 'By positioning curving walkways that reveal duty-free boutiques gradually rather than exposing a cavernous hall all at once, terminal architects exploit subtle spatial cues to slow hurried footsteps and lengthen commercial browsing time.',
        chunks: [
          { text: 'By positioning curving walkways that reveal duty-free boutiques gradually', role: 'modifier', label: '手段方式状语（具体建筑手法）' },
          { text: 'rather than exposing a cavernous hall all at once,', role: 'pivot', label: '对比反衬（非一览无余的大厅）' },
          { text: 'terminal architects', role: 'subject', label: '核心主语' },
          { text: 'exploit subtle spatial cues', role: 'verb', label: '核心谓语' },
          { text: 'to slow hurried footsteps and lengthen commercial browsing time.', role: 'target', label: '考点落点（商业目的：放慢脚步、延长逛店）' }
        ],
        plainChinese: '航站楼建筑师用弯曲走道让免税店逐步映入眼帘，而不是让人一眼望穿空旷大厅，以此利用微妙的空间暗示放慢匆忙脚步、拉长商业浏览时间。',
        examPoint: '段落信息匹配必考双核句：把 curving walkways（建筑几何设计）和 lengthen commercial browsing time（商业逛店时长）牢牢绑定，对应题干暗号常写成 "how architectural layout is used to encourage retail engagement"。'
      },
      {
        fullSentence: 'Whenever a statistical model claims to decode an extinct language without corroborating bilingual inscriptions, veteran linguists insist on testing whether the same algorithm accidentally produces equally plausible meanings from random strings of symbols.',
        chunks: [
          { text: 'Whenever a statistical model claims to decode an extinct language', role: 'modifier', label: '条件场景（算法宣称破译古文字）' },
          { text: 'without corroborating bilingual inscriptions,', role: 'pivot', label: '缺失条件（缺少双语碑文佐证）' },
          { text: 'veteran linguists', role: 'subject', label: '核心主语' },
          { text: 'insist on testing', role: 'verb', label: '核心动作（核验方法）' },
          { text: 'whether the same algorithm accidentally produces equally plausible meanings from random strings of symbols.', role: 'target', label: '考点落点（用随机符号串做对照排假）' }
        ],
        plainChinese: '每当统计模型在没有双语碑文佐证的情况下宣称破译了死语言，资深语言学家都会坚持检验：同一个算法面对随机符号串时，会不会也碰巧“编出”同样像模像样的含义。',
        examPoint: '在信息匹配中常被加密为 "a method used to verify whether computational decipherments are genuine"，关键锚点是 testing + random strings of symbols（对照验证法）。'
      }
    ],

    extraPracticeSets: [
      {
        setId: 'R3_B',
        setLabel: 'Set B · 进阶实战',
        difficultyBadge: '进阶 7.0',
        title: 'Why Airports Are Designed Like Small Cities',
        topic: '建筑与人流工程 · Aviation Architecture',
        timeMinutes: 8,
        instruction: 'Reading Passage has four paragraphs, A–D. Which paragraph contains the following information? Choose A, B, C, or D. NB: You may use any letter more than once.',
        wordBank: null,
        wordBankTitle: '',
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R3_pB_s1', text: 'To first-time travellers, an international airport resembles a maze of security lanes and departure screens, yet architects plan major hubs much like self-contained municipalities.' },
              { id: 'R3_pB_s2', text: 'Every square metre must reconcile two conflicting demands: moving tens of thousands of anxious passengers swiftly from kerb to aircraft while persuading those same people to linger inside retail zones.' },
              { id: 'R3_pB_s3', text: 'In many flagship hubs, airport operators earn nearly forty-five percent of total revenue from parking fees, restaurants, and duty-free concessions rather than landing charges paid by airlines.' }
            ]
          },
          {
            label: 'B',
            sentences: [
              { id: 'R3_pB_s4', text: 'Spatial psychologists have discovered that a passenger’s willingness to shop plunges sharply whenever wayfinding feels ambiguous.' },
              { id: 'R3_pB_s5', text: 'Consequently, designers rely on “intuitive circulation”—soaring glazed roofs that let daylight mark the direction of gates, combined with subtle colour-coded flooring that guides crowds without visual clutter.' },
              { id: 'R3_pB_s6', text: 'Even the choice between polished stone and low-pile carpet is deliberate: rolling suitcases rattle loudly across hard tiles, heightening stress, whereas softer acoustic surfaces encourage a slower walking pace once security checks are cleared.' }
            ]
          },
          {
            label: 'C',
            sentences: [
              { id: 'R3_pB_s7', text: 'Far beneath the sunlit departure lounges lies an invisible industrial underworld that determines whether a hub actually works on schedule.' },
              { id: 'R3_pB_s8', text: 'Kilometres of automated conveyor belts, optical barcode scanners, and high-speed tilt trays sort up to twelve thousand bags an hour across crisscrossing tunnels.' },
              { id: 'R3_pB_s9', text: 'A single jammed diverter arm during peak evening transfers can cascade into missed connections across three continents, costing carriers millions in rerouting and passenger compensation.' }
            ]
          },
          {
            label: 'D',
            sentences: [
              { id: 'R3_pB_s10', text: 'As aviation expands, airport planners increasingly model terminal layouts using agent-based computer simulations originally developed to forecast crowd evacuations from sports stadiums.' },
              { id: 'R3_pB_s11', text: 'These digital twins reveal unexpected bottlenecks—such as clusters of families pausing right after passport booths to repack coats—long before concrete is poured.' },
              { id: 'R3_pB_s12', text: 'However, planners acknowledge that algorithms cannot predict every quirk of human behaviour, especially during severe weather disruptions when stranded crowds improvise sleeping quarters in corridors never meant for overnight stays.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R3_pB_1',
            num: 1,
            type: 'select',
            prompt: 'a reference to a software technique borrowed from another type of large public venue',
            options: ['A', 'B', 'C', 'D'],
            answer: 'D',
            evidenceSentenceIds: ['R3_pB_s10'],
            paraphrasePair: ['agent-based computer simulations originally developed to forecast crowd evacuations from sports stadiums', 'a software technique borrowed from another type of large public venue'],
            trapType: '跨领域借用暗号（borrowed from another venue）',
            hint: '扫读哪一段提到了另一种大型公共场所（体育场 sports stadiums）的模拟技术？',
            explanation: 'D 段第 1 句指出机场规划师使用原本为预测体育场馆（sports stadiums）人群疏散而开发的计算机模拟软件，精准对应 borrowed from another type of large public venue。'
          },
          {
            id: 'R3_pB_2',
            num: 2,
            type: 'select',
            prompt: 'a statistical figure showing how heavily major hubs depend on non-aviation income',
            options: ['A', 'B', 'C', 'D'],
            answer: 'A',
            evidenceSentenceIds: ['R3_pB_s3'],
            paraphrasePair: ['nearly forty-five percent of total revenue from parking fees, restaurants, and duty-free concessions rather than landing charges', 'a statistical figure showing ... non-aviation income'],
            trapType: '视觉锚点速杀（统计比例 + 非航空收入）',
            hint: '用数字视觉锚点扫读全文，看哪一段给出了停车/餐饮/免税店占总收入的百分比。',
            explanation: 'A 段第 3 句给出具体比例“近 45% 总收入来自停车费、餐饮与免税特许经营而非起降费”，双核（统计数字 + 非航空收入）完美齐聚于 A 段。'
          },
          {
            id: 'R3_pB_3',
            num: 3,
            type: 'select',
            prompt: 'an explanation of how a minor mechanical fault underground can create international knock-on costs',
            options: ['A', 'B', 'C', 'D'],
            answer: 'C',
            evidenceSentenceIds: ['R3_pB_s7', 'R3_pB_s9'],
            paraphrasePair: ['Far beneath ... A single jammed diverter arm ... missed connections across three continents, costing carriers millions', 'a minor mechanical fault underground ... international knock-on costs'],
            trapType: '双核验证（地下机械小故障 + 跨洲连锁成本）',
            hint: '定位地下行李系统段落，看单个故障部件引发的跨三大洲连锁反应。',
            explanation: 'C 段写地下行李隧道里哪怕一个分拣臂卡住（minor mechanical fault），就会引发横跨三大洲的转机延误和数百万美元赔偿成本，选 C。'
          },
          {
            id: 'R3_pB_4',
            num: 4,
            type: 'select',
            prompt: 'a comparison of how two different floor surfaces influence passenger noise and walking speed',
            options: ['A', 'B', 'C', 'D'],
            answer: 'B',
            evidenceSentenceIds: ['R3_pB_s6'],
            paraphrasePair: ['polished stone and low-pile carpet ... rattle loudly ... softer acoustic surfaces encourage a slower walking pace', 'two different floor surfaces influence passenger noise and walking speed'],
            trapType: '对比暗号（polished stone vs low-pile carpet）',
            hint: '扫读涉及地面材质与行李箱轮子噪音对比的段落。',
            explanation: 'B 段末句明确对比抛光石材（滚轮巨响、增加焦虑）与短绒地毯（吸音、放慢步速），精准命中 B 段。'
          },
          {
            id: 'R3_pB_5',
            num: 5,
            type: 'select',
            prompt: 'an admission of a limitation in using predictive models during extreme travel disruptions',
            options: ['A', 'B', 'C', 'D'],
            answer: 'D',
            evidenceSentenceIds: ['R3_pB_s12'],
            paraphrasePair: ['planners acknowledge that algorithms cannot predict every quirk ... during severe weather disruptions', 'an admission of a limitation in using predictive models during extreme travel disruptions'],
            trapType: 'NB 复选段验证（D 段二次命中！）',
            hint: '别怕重复选 D！看哪一段末尾出现了 acknowledge that algorithms cannot predict...',
            explanation: 'D 段末句规划师坦承（acknowledge = admission）算法无法预测极端天气滞留时人类的各种即兴举动（如走廊打地铺），验证 NB 复选 D 段！'
          }
        ]
      },
      {
        setId: 'R3_C',
        setLabel: 'Set C · Passage 3 高难冲刺',
        difficultyBadge: '高难 8.0',
        title: 'The Science of Forgotten Languages and Scripts',
        topic: '历史语言学与解码 · Historical Linguistics',
        timeMinutes: 9,
        instruction: 'Reading Passage has four paragraphs, A–D. Which paragraph contains the following information? Choose A, B, C, or D. NB: You may use any letter more than once.',
        wordBank: null,
        wordBankTitle: '',
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R3_pC_s1', text: 'Cracking an ancient writing system is often romanticised as a flash of solitary genius, yet successful decipherments almost always rest on two unglamorous ingredients: an abundant body of inscriptions and an anchor to a known tongue.' },
              { id: 'R3_pC_s2', text: 'When amateur architect Michael Ventris unlocked Bronze Age Linear B in 1952 without any bilingual stone, he succeeded only because thousands of clay accounting tablets from Knossos and Pylos supplied enough recurring endings to reveal grammatical inflections.' },
              { id: 'R3_pC_s3', text: 'Once Ventris mapped those grids onto an archaic form of Greek, everyday palace inventories of chariot wheels, bronze tripods, and sheep flocks abruptly stepped out of four thousand years of silence.' }
            ]
          },
          {
            label: 'B',
            sentences: [
              { id: 'R3_pC_s4', text: 'By stark contrast, the four-thousand-year-old Indus Valley script of South Asia has resisted more than a hundred published decipherment attempts.' },
              { id: 'R3_pC_s5', text: 'The obstacle is brutally practical: most surviving examples are carved onto postage-stamp-sized stone seals averaging fewer than five symbols apiece, while the longest known inscription runs to just thirty-four signs.' },
              { id: 'R3_pC_s6', text: 'Some scholars have gone so far as to question whether Indus signs encoded spoken language at all, proposing instead that they functioned as non-linguistic clan emblems or trade badges akin to modern highway icons.' }
            ]
          },
          {
            label: 'C',
            sentences: [
              { id: 'R3_pC_s7', text: 'To settle such deadlocks, computational linguists apply information-theory metrics such as conditional entropy—measuring how rigidly one symbol predicts the next.' },
              { id: 'R3_pC_s8', text: 'Natural spoken languages sit in a narrow statistical band: far less rigid than computer code, yet far more structured than decorative motifs or heraldic emblems.' },
              { id: 'R3_pC_s9', text: 'Applying this test to Indus seals showed a level of ordering closely matching known early scripts like Sumerian cuneiform, strengthening the case that the marks did capture grammar even if their sounds remain mute.' }
            ]
          },
          {
            label: 'D',
            sentences: [
              { id: 'R3_pC_s10', text: 'Even machine-learning models capable of aligning ancient cognates across language families carry a subtle methodological hazard known as overfitting.' },
              { id: 'R3_pC_s11', text: 'Because short inscriptions allow thousands of mathematically neat mappings, an overeager algorithm—or an enthusiast eager to link a prestige civilisation to a modern nationalist identity—can cherry-pick phonetic values that appear convincing until tested on unseen fragments.' },
              { id: 'R3_pC_s12', text: 'For this reason, epigraphers treat true decipherment like an experimental prediction: unless proposed sound values independently unlock newly excavated texts nobody has trained on, the claim stays firmly in the realm of speculation.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R3_pC_1',
            num: 1,
            type: 'select',
            prompt: 'a hypothesis that a set of ancient marks may have operated like visual logos rather than recorded speech',
            options: ['A', 'B', 'C', 'D'],
            answer: 'B',
            evidenceSentenceIds: ['R3_pC_s6'],
            paraphrasePair: ['question whether Indus signs encoded spoken language at all ... non-linguistic clan emblems or trade badges akin to modern highway icons', 'operated like visual logos rather than recorded speech'],
            trapType: '修辞类比暗号（visual logos = clan emblems / highway icons）',
            hint: '找哪一段提出“古符号可能根本不是口语文字，而像徽章或路标”。',
            explanation: 'B 段末句指出有学者怀疑印度河符号根本没记录口语，而是充当类似现代公路图标的宗族徽章或贸易标志，精准对应 B 段。'
          },
          {
            id: 'R3_pC_2',
            num: 2,
            type: 'select',
            prompt: 'an example of an outsider solving an ancient script without the help of a dual-language text',
            options: ['A', 'B', 'C', 'D'],
            answer: 'A',
            evidenceSentenceIds: ['R3_pC_s2'],
            paraphrasePair: ['amateur architect Michael Ventris unlocked Bronze Age Linear B ... without any bilingual stone', 'an outsider solving an ancient script without the help of a dual-language text'],
            trapType: '双核高度同义改写（outsider = amateur architect; dual-language = bilingual）',
            hint: '扫读哪一段出现了非专业出身的人（建筑师）在没有双语碑的情况下破译成功。',
            explanation: 'A 段第 2 句写业余出身的建筑师文特里斯在没有任何双语石碑（bilingual stone）的情况下破译了线形文字 B，双核精准对应 A 段。'
          },
          {
            id: 'R3_pC_3',
            num: 3,
            type: 'select',
            prompt: 'a mathematical benchmark showing that an undeciphered script shares structural traits with a known ancient writing system',
            options: ['A', 'B', 'C', 'D'],
            answer: 'C',
            evidenceSentenceIds: ['R3_pC_s7', 'R3_pC_s9'],
            paraphrasePair: ['conditional entropy ... level of ordering closely matching known early scripts like Sumerian cuneiform', 'a mathematical benchmark ... shares structural traits with a known ancient writing system'],
            trapType: '暗号解码（mathematical benchmark = information-theory metrics / conditional entropy）',
            hint: '找哪一段把印度河印章与苏美尔楔形文字（known ancient writing system）做了统计比对。',
            explanation: 'C 段用信息论“条件熵”测量符号排列规律，发现印度河印章的有序程度与已知的苏美尔楔形文字高度吻合，选 C。'
          },
          {
            id: 'R3_pC_4',
            num: 4,
            type: 'select',
            prompt: 'a mention of political motives that can distort attempts to interpret extinct scripts',
            options: ['A', 'B', 'C', 'D'],
            answer: 'D',
            evidenceSentenceIds: ['R3_pC_s11'],
            paraphrasePair: ['an enthusiast eager to link a prestige civilisation to a modern nationalist identity—can cherry-pick phonetic values', 'political motives that can distort attempts to interpret extinct scripts'],
            trapType: '局部插叙细节捕捉（破折号里的隐藏考点）',
            hint: '注意 D 段第 2 句破折号中间藏着的一个“现代民族主义身份”动机！',
            explanation: 'D 段第 2 句破折号内指出，急于把古老辉煌文明挂钩现代民族主义身份的热心者会挑拣附会音值，精准对应 political motives，选 D。'
          },
          {
            id: 'R3_pC_5',
            num: 5,
            type: 'select',
            prompt: 'the strict validation standard epigraphers require before accepting a proposed decipherment as proven',
            options: ['A', 'B', 'C', 'D'],
            answer: 'D',
            evidenceSentenceIds: ['R3_pC_s12'],
            paraphrasePair: ['unless proposed sound values independently unlock newly excavated texts nobody has trained on, the claim stays firmly in the realm of speculation', 'the strict validation standard epigraphers require before accepting'],
            trapType: 'NB 复选段验证（D 段再次命中）',
            hint: '看全文最后一句 epigraphers 对“真破译”定下的铁门槛。',
            explanation: 'D 段末句指出碑铭学家的严格验证标准：除非拟定音值能独立读通未经训练的新出土文本，否则一律算猜测。复选 D 段无误！'
          }
        ]
      }
    ],

    extraTransferMini: {
      title: 'How Desert Beetles Harvest Morning Fog',
      topic: '跨学科迁移 · 仿生学与表界面物理（Matching Information）',
      instruction: '用“暗号词解码 + 双核检验”快速定位每条信息所在段落（A–C）。NB: You may use any letter more than once.',
      wordBank: null,
      wordBankTitle: '',
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R3_t2_s1', text: 'In the coastal dunes of the Namib Desert, where annual rainfall rarely exceeds two centimetres, darkling beetles survive by performing an unusual dawn ritual.' },
            { id: 'R3_t2_s2', text: 'Climbing to the crests of wind-swept ridges, the insects tilt their bodies forward at a steep forty-five-degree angle directly into drifting ocean mist.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R3_t2_s3', text: 'Electron microscopes revealed that the beetle’s wing cases are covered with microscopic bumps whose tips are smooth and water-attracting, surrounded by waxy troughs that repel moisture.' },
            { id: 'R3_t2_s4', text: 'Tiny airborne droplets merge on each bump until gravity overcomes surface tension, sending beads of drinking water rolling cleanly down the waxy channels straight into the insect’s mouth.' }
          ]
        },
        {
          label: 'C',
          sentences: [
            { id: 'R3_t2_s5', text: 'Inspired by this dual-texture shell, materials engineers have coated vertical mesh nets with alternating hydrophilic dots and water-repellent strips for arid villages in Chile and Morocco.' },
            { id: 'R3_t2_s6', text: 'Although early field prototypes captured up to three times more water than plain nylon meshes, fine desert dust gradually clogged the coated surfaces, forcing teams to develop self-rinsing textures.' }
          ]
        }
      ],
      questions: [
        {
          id: 'R3_t2_1',
          num: 1,
          type: 'select',
          prompt: 'a practical environmental problem that reduced the efficiency of an artificial fog-catching device',
          options: ['A', 'B', 'C'],
          answer: 'C',
          evidenceSentenceIds: ['R3_t2_s6'],
          paraphrasePair: ['fine desert dust gradually clogged the coated surfaces', 'a practical environmental problem that reduced the efficiency of an artificial fog-catching device'],
          trapType: '暗号解码（practical environmental problem = desert dust clogged）',
          hint: '找哪一段讲了人工捕雾网在户外遇到的具体麻烦。',
          explanation: 'C 段末句讲沙漠细尘逐渐堵塞涂层表面，迫使团队研发自清洁纹理，完美匹配 practical environmental problem，选 C。'
        },
        {
          id: 'R3_t2_2',
          num: 2,
          type: 'select',
          prompt: 'the exact body posture an insect adopts to intercept moist coastal air',
          options: ['A', 'B', 'C'],
          answer: 'A',
          evidenceSentenceIds: ['R3_t2_s2'],
          paraphrasePair: ['tilt their bodies forward at a steep forty-five-degree angle directly into drifting ocean mist', 'the exact body posture ... to intercept moist coastal air'],
          trapType: '数字角度视觉锚点（forty-five-degree angle）',
          hint: '扫读具体倾斜角度的描述在哪一段。',
          explanation: 'A 段第 2 句写甲虫将身体前倾 45 度角迎向海雾，直接对应 exact body posture，选 A。'
        },
        {
          id: 'R3_t2_3',
          num: 3,
          type: 'select',
          prompt: 'a comparative figure showing how much better a biomimetic collector performed than standard netting',
          options: ['A', 'B', 'C'],
          answer: 'C',
          evidenceSentenceIds: ['R3_t2_s6'],
          paraphrasePair: ['captured up to three times more water than plain nylon meshes', 'a comparative figure showing how much better ... than standard netting'],
          trapType: 'NB 复选段 + 倍数比较锚点',
          hint: '扫读“几倍于普通尼龙网”的比较数字，别怕复选 C！',
          explanation: 'C 段第 2 句给出“比普通尼龙网多捕集高达三倍的水量（three times more）”，验证 NB 复选 C 段！'
        }
      ]
    },

    extraExaminerChallenge: {
      prompt: '【考官出题反推 · Matching Information】原文 D 段写着："When archaeologists scanned the buried Roman road with ground-penetrating radar, they unexpectedly spotted the rectangular outline of a sunken bathhouse previously absent from all nineteenth-century maps." 如果考官把这句话改写成信息匹配题干，最地道的剑雅暗号写法是？',
      options: [
        '"an explanation of why nineteenth-century surveyors drew inaccurate roads"',
        '"an account of an unplanned archaeological discovery made using non-invasive scanning technology"',
        '"a comparison between Roman bathhouses and modern subterranean drainage"'
      ],
      correctIndex: 1,
      explanation: '考官最擅长把具体动作抽象加密：unexpectedly spotted → unplanned discovery；ground-penetrating radar → non-invasive scanning technology。A 无中生有（原文没解释为何测绘不准），C 更是凭空捏造对比，只有 B 做到双核精准同义抽象！'
    }
  },

  /* ============================================================================
   * R4 · 摘要与表格填空（Summary & Table Completion）
   * ========================================================================== */
  R4: {
    deepConcepts: [
      {
        id: 'R4_c1',
        title: '局部段落区间锁定术（先划作案范围再精读）',
        badge: '提速核心',
        explanation: '很多考生一见摘要填空就从文章第 1 段重头找，其实带有小标题的 Summary 或 Table 通常只浓缩原文中连续的 **1 到 3 个段落**！动手前先抓摘要**小标题**和**第一句/最后一句里的冷门定位词**（专有名词、年代、罕见名词），在原文框出起点与终点段落，接下来的 4–5 个空几乎都按顺序整齐排在那个小框里。',
        realExamples: [
          {
            passage: '整篇文章 8 段讲咖啡史，摘要小标题是 "Processing defects in wet fermentation"。',
            question: '第 1 空和第 5 空分别该去哪找？',
            verdict: '直接扫读出现 wet fermentation 的第 4–5 段！把搜索范围从 8 段压缩到 2 段，精准且省下 3 分钟。'
          },
          {
            passage: '摘要第一句出现 "During the 1960s, engineers installed..."，末句出现 "subsequent trials in Norway"。',
            question: '如何框定区间？',
            verdict: '扫出 1960s（C 段首）和 Norway（D 段尾）→ 所有 5 个空 95% 锁死在 C–D 两段之内！'
          }
        ],
        microDrill: {
          q: '面对一道没有小标题的 5 空 Summary Completion，最稳妥的第一步定位策略是？',
          options: [
            'A. 死盯第 1 空前后的高频大词（如 research / people / system）从第一段硬找',
            'B. 先抓摘要首句和尾句中最难被同替的专有名词、数字或具体实体词，在原文圈出段落区间后再按顺序逐空精读',
            'C. 先把整篇文章 800 字全翻译一遍再回头做题'
          ],
          answerIndex: 1,
          why: '高辨识度实体词（年代、地名、具体器械/物质名）能帮你在 10 秒内钉死摘要在原文的“上下边界”，省去大量无效阅读！'
        }
      },
      {
        id: 'R4_c2',
        title: '语法词性“身份证”分组缩圈法',
        badge: '准确率核心',
        explanation: '还没回原文找答案之前，先给每个空格办张“语法身份证”：看空格前后的冠词（a/an/the）、介词（by/with/from）、情态动词（can/to）、并列词（and/or）和主谓单复数，就能精准锁定它必须是单数名词、复数名词、形容词、及物动词还是过去分词。遇到有词库（Word Bank）摘要题，立刻把 A–H 八个选项按词性分堆，每空候选瞬间从 8 个砍成 2–3 个！',
        realExamples: [
          {
            passage: '空格所在句："This protective coating stops rainwater from entering tiny ______ inside the brickwork."',
            question: '空格的语法身份证是什么？',
            verdict: '复数可数名词（因为前面是形容词 tiny 且无冠词 a/an）→ 若原文有 fissure / cracks，立刻锁复数名词 cracks！'
          },
          {
            passage: '有词库选项 A. gradually (adv) / B. fragility (n) / C. stabilise (v) / D. porous (adj) / E. erosion (n)。空格句："A layer of clay was added to ______ the loose tunnel ceiling."',
            question: '看都不看原文，词库里只剩哪个词能进这个空？',
            verdict: 'to 后接动词原形且带宾语 the loose tunnel ceiling → 整个词库只有 C. stabilise 是及物动词，1 秒锁死！'
          }
        ],
        microDrill: {
          q: '摘要空格句："The newly discovered pigment remained remarkably ______ even after centuries of exposure to sunlight." 空格最需要什么词性？',
          options: [
            'A. 形容词（如 vibrant / stable / intact）——紧跟系动词 remained + 程度副词 remarkably 之后',
            'B. 动词过去式（如 faded / survived）',
            'C. 复数名词（如 colours / layers）'
          ],
          answerIndex: 0,
          why: 'remain 在此处作系动词（保持某种状态），remarkably 是修饰形容词的副词，所以空格必为形容词（如 stable / vivid）！'
        }
      },
      {
        id: 'R4_c3',
        title: '有词库“二级同义替换”与“原词钓鱼”排雷术',
        badge: 'Passage 3 必考',
        explanation: '有词库摘要题（Summary with a Word Bank）和无词库填空最大的区别是：**正确答案绝大多数是原文词的同义替换（二级改写），而不是原文原词！**更阴险的是，考官经常把原文相邻句里的某个原词塞进词库当“钓鱼诱饵”——考生一看原文有这个词就激动手滑选了，结果意思或词性完全错位。',
        realExamples: [
          {
            passage: '原文："Overnight sleep strips away the intense emotional sting of distressing events while preserving factual recall." 词库：A. distress / B. intensity / C. anxiety / D. moderation / E. accuracy',
            question: '摘要句："Sleep reduces the emotional ______ of upsetting experiences." 选 A 还是 B？',
            verdict: '选 B (intensity)！A. distress 是原文 distressing 的原词钓鱼诱饵，放进 emotional distress of upsetting experiences 语义重复且漏掉了 intense 的核心；intensity 才是 intense sting 的精准二级同替。'
          },
          {
            passage: '原文："Because deep aquifers refill extremely slowly, over-pumping leads to permanent ground sinking." 词库：A. replenishment / B. subsidence / C. rainfall',
            question: '摘要句："Excessive extraction triggers irreversible ______ of the land surface."',
            verdict: '选 B (subsidence) — ground sinking（地面下沉）的学术级二级同义替换就是 subsidence！'
          }
        ],
        microDrill: {
          q: '做有词库摘要题时，某选项和原文定位句附近一个词长得一模一样（原词复现），8.5 分考生的正确态度是？',
          options: [
            'A. 原词复现必对，立刻秒选',
            'B. 高度警觉！先按“语境逻辑 + 词性”独立翻译空格意思，检查该原词是不是偷换了搭配对象或语义重复的钓鱼项',
            'C. 只要是原文原词就绝对不可能对，直接划掉'
          ],
          answerIndex: 1,
          why: '虽然极少数情况原词也能对，但在高难 Word Bank 题里，80% 的正确答案是同义词改写，原词复现常是偷换概念的钓鱼诱饵，必须把选项放回原句双核通读检验！'
        }
      },
      {
        id: 'R4_c4',
        title: '无词库填空的字数红线、连字符规则与单复数铁律',
        badge: '防冤枉丢分',
        explanation: '无词库填空（ONE WORD ONLY / NO MORE THAN TWO WORDS）每年不知冤死多少高分考生！死守三条铁律：① 答案必须 100% 照抄原文原词，**严禁自行改词性或编同义词**；② 雅思官方规则下，连字符复合词（如 `long-term`、`low-cost`、`self-healing`）算 **1 个词**；③ 盯死空格前的 `a/an` 与谓语 `is/are`，绝不丢 `s` 或多写 `a`（若空前已有 `a`，千万别再把 `a` 抄进去！）。',
        realExamples: [
          {
            passage: '原文："Builders lined the subterranean channel with crushed limestone to prevent water seepage." 题目限 ONE WORD ONLY。',
            question: '摘要："Channels were coated using ______ to stop leaks." 填 crushed limestone 还是 limestone？',
            verdict: '只能填 limestone！限 ONE WORD ONLY，写两个词直接 0 分；crushed 是修饰词，中心材料名词 limestone 才是唯一得分点。'
          },
          {
            passage: '原文："Farmers relied on gravity-fed canals to irrigate terraced orchards." 题目限 ONE WORD ONLY。',
            question: '摘要："Orchards received water through ______ channels."',
            verdict: '填 gravity-fed — 带连字符的复合形容词在雅思评分标准中按 1 个词计分，精准修饰 channels！'
          }
        ],
        microDrill: {
          q: '题目要求 "Choose ONE WORD ONLY from the passage"，空格句为 "A specialised ______ monitors pressure changes inside the pipe." 原文写 "Pressure fluctuations are tracked by delicate optical sensors." 为什么这里极易丢分？',
          options: [
            'A. 原文是复数 sensors，但空格前有冠词 A 且谓语是单数 monitors，必须回查附近是否有单数形式，或确认原文用词是否匹配主谓单复数',
            'B. 可以自己把原文 sensors 改成 detector 填进去',
            'C. 可以直接填 optical sensor 两个词'
          ],
          answerIndex: 0,
          why: '雅思无词库填空严禁自造词，也严禁超字数；同时单复数必须与空格前后语法（A + monitors）严丝合缝，若对不上号说明找错句或漏看了原文里另一个单数名词（如 gauge / valve / device）！'
        }
      },
      {
        id: 'R4_c5',
        title: '长定语“剥洋葱”提取唯一中心词',
        badge: 'ONE WORD 秘籍',
        explanation: '限填 ONE WORD ONLY 时，原文定位处经常甩出一串 4–5 个词的豪华名词短语（如 `highly corrosive subterranean salt deposits`），该留哪一个词？用“剥洋葱法”：先划掉摘要句里**已经用同义词交代过**的定语（比如摘要已经写了 `underground` 替掉了 `subterranean`、`damaging` 替掉了 `corrosive`），剩下的那个不可替代的核心名词（`salt` 或 `deposits`）就是答案！',
        realExamples: [
          {
            passage: '原文："Excavators dig deep vertical ventilation shafts every thirty metres along the tunnel." 题目限 ONE WORD ONLY。',
            question: '摘要："Builders sink upright air ______ at regular intervals along the channel."',
            verdict: '剥洋葱：upright 替掉了 vertical，air 替掉了 ventilation → 剩下的中心词 shafts 直接落袋！'
          },
          {
            passage: '原文："The fungus releases bitter chemical compounds that deter grazing deer." 题目限 ONE WORD ONLY。',
            question: '摘要："The organism produces unpleasant-tasting ______ to keep herbivores away."',
            verdict: '剥洋葱：unpleasant-tasting 替掉了 bitter，keep herbivores away 替掉了 deter grazing deer → 中心词 compounds（或看语义若摘要已写 substances 则填 chemical；此处缺少名词主干故填 compounds）！'
          }
        ],
        microDrill: {
          q: '限填 ONE WORD ONLY。原文："Artisans mixed finely ground volcanic dust with fresh rain water." 摘要："Craftspeople combined powdered ______ with rainwater." 剥完洋葱应填哪个词？',
          options: [
            'A. volcanic（形容词不能单独作 combined 的宾语）',
            'B. dust（finely ground 被 powdered 替掉，剩下的核心名词是 dust；但要注意若摘要写 powdered volcanic ______ 也是 dust！）',
            'C. volcanic dust（超字数 2 个词直接 0 分）'
          ],
          answerIndex: 1,
          why: 'combined powdered ______ 需要一个名词作宾语；volcanic 是形容词放进去句子不完整，volcanic dust 超字数，剥洋葱剩下的核心名词 dust 才是唯一满分答案！'
        }
      }
    ],

    bandClinic: [
      {
        scenario: '无词库填空超字数或漏改掉摘要里已存在的同义修饰词',
        passageExcerpt: 'To prevent dry winds from carrying away surface moisture, Persian builders routed water along gently sloping subterranean tunnels lined with clay rings.',
        question: 'Complete using ONE WORD ONLY: Water travelled through underground ______ reinforced with clay hoops.',
        band55Mistake: '看到 subterranean tunnels，生怕意思不全直接填了 subterranean tunnels（2 个词超限 0 分），或者没注意 underground 已经替掉了 subterranean。',
        band85Process: '先查字数限制（ONE WORD ONLY）+ 剥洋葱对齐：through underground ______ 里的 underground 已经完美替换 subterranean，所以空格只需核心复数名词 tunnels！',
        keyDiff: '5.5 分怕漏信息贪心多写词；8.5 分逐词对照“已替换掉的定语”，精准提取唯一中心词。'
      },
      {
        scenario: '有词库题中了“原词钓鱼”陷阱，忽略了二级同义替换',
        passageExcerpt: 'During deep slow-wave sleep, the brain replays daytime firing sequences up to twenty times faster, shifting fragile traces from the hippocampus into long-term neocortical archives.',
        question: 'Word Bank: A. speed / B. fragility / C. relocation / D. replay. Summary: "Slow-wave sleep accelerates the ______ of vulnerable memories into permanent storage."',
        band55Mistake: '一眼扫到原文有 fragile 和 replays，在词库里看见 B. fragility 和 D. replay 立刻二选一瞎蒙 D，导致“加速脆弱记忆的 replay 进入永久储存”语义别扭。',
        band85Process: '看空格前后结构：the ______ of vulnerable memories into permanent storage（注意介词 into！表示空间/位置转移！）。原文对应 shifting ... from the hippocampus into long-term archives → 精准二级同替 C. relocation（迁移/转移）！',
        keyDiff: '5.5 分凭原词眼熟盲选；8.5 分死盯介词搭配（into）+ 动作逻辑（shifting → relocation）。'
      },
      {
        scenario: '被表格题的“横向/纵向列标题”带晕，找错维度',
        passageExcerpt: 'Unlike shallow oasis wells that dry up during summer droughts, qanats tap upland alluvial aquifers and deliver a steady flow year-round without requiring mechanical pumps or animal labour.',
        question: 'Table column "Main operational advantage": Supplies continuous water without needing ______ or livestock.',
        band55Mistake: '没看清空格后面已经写了 or livestock（替掉了 animal labour），顺手把 animal 或 labour 填进去了，或者把 droughts 填进去导致句意荒唐。',
        band85Process: '先做并行结构对齐：without needing [A] or [B: livestock] 对应原文 without requiring [mechanical pumps] or [animal labour]。限 ONE WORD ONLY，剥掉修饰词 mechanical，锁定复数名词 pumps！',
        keyDiff: '5.5 分忽略 or 后面的镜像对照；8.5 分利用并列结构（A or B）一秒锁死对应词！'
      }
    ],

    sentenceDissector: [
      {
        fullSentence: 'Because excavating a gently inclined underground aqueduct across kilometres of arid foothill gravel demanded extraordinary surveying accuracy, master diggers known as muqannis commanded both high wages and lasting communal prestige throughout ancient Persia.',
        chunks: [
          { text: 'Because excavating a gently inclined underground aqueduct across kilometres of arid foothill gravel', role: 'modifier', label: '原因状语（动名词长主语：修建微倾地下暗渠）' },
          { text: 'demanded extraordinary surveying accuracy,', role: 'pivot', label: '核心难点（要求极高测绘精度）' },
          { text: 'master diggers known as muqannis', role: 'subject', label: '主句主语（含专有名词定位锚）' },
          { text: 'commanded', role: 'verb', label: '核心谓语（赢得/享有）' },
          { text: 'both high wages and lasting communal prestige throughout ancient Persia.', role: 'target', label: '考点落点（并列高回报：高薪 + 社会声望）' }
        ],
        plainChinese: '由于要在数公里干旱山麓砾石层中挖出坡度平缓的地下暗渠需要极高的测绘精度，被称为 muqannis 的掘渠大师在古波斯既拿高薪又享有持久的社会声望。',
        examPoint: '表格/摘要填空极爱考 both A and B 并列结构：若摘要写成 "Skilled specialists earned generous pay as well as high social ______"，通过 generous pay = high wages 镜像对齐，立刻锁死 prestige！'
      },
      {
        fullSentence: 'Rather than passively archiving every fleeting impression encountered during waking hours, the sleeping brain selectively prunes redundant synaptic connections while reinforcing neural pathways tagged with emotional significance or future relevance.',
        chunks: [
          { text: 'Rather than passively archiving every fleeting impression encountered during waking hours,', role: 'pivot', label: '否定对比（并非被动全盘存档）' },
          { text: 'the sleeping brain', role: 'subject', label: '核心主语' },
          { text: 'selectively prunes', role: 'verb', label: '核心谓语 1（选择性修剪）' },
          { text: 'redundant synaptic connections', role: 'target', label: '考点落点 1（删减多余突触连接）' },
          { text: 'while reinforcing neural pathways tagged with emotional significance or future relevance.', role: 'modifier', label: '对照动作 2（强化重要记忆通路）' }
        ],
        plainChinese: '睡眠中的大脑并不会把清醒时遇到的每个短暂印象被动存档，而是选择性地修剪多余的突触连接，同时巩固带有情绪重要性或未来价值的神经通路。',
        examPoint: '有词库摘要题最爱把 selectively prunes redundant connections 改写成 "eliminates unnecessary ______"，把 reinforcing 改写成 strengthening，务必识别 prune（修剪）= trim / eliminate 的二级同替。'
      }
    ],

    extraPracticeSets: [
      {
        setId: 'R4_B',
        setLabel: 'Set B · 进阶实战',
        difficultyBadge: '进阶 7.0',
        title: 'The Ingenious Engineering of Ancient Qanats',
        topic: '古代水利工程 · Hydraulic History',
        timeMinutes: 8,
        instruction: 'Complete the summary and technical notes below. Choose ONE WORD ONLY from the passage for each answer.',
        wordBank: null,
        wordBankTitle: '',
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R4_pB_s1', text: 'Long before electric turbines or diesel engines existed, communities across arid Iran sustained lush orchards and bustling towns through subterranean aqueducts called qanats.' },
              { id: 'R4_pB_s2', text: 'First engineered around three thousand years ago, a qanat taps groundwater stored inside coarse gravel beds along mountain foothills and channels it solely by gravity to parched plains tens of kilometres away.' },
              { id: 'R4_pB_s3', text: 'Because the water flows entirely underground rather than in sunlit open ditches, losses from desert evaporation are reduced to almost zero.' }
            ]
          },
          {
            label: 'B',
            sentences: [
              { id: 'R4_pB_s4', text: 'Constructing a qanat began uphill, where specialist surveyors sank a deep trial shaft called the mother well until they struck a reliable permanent aquifer.' },
              { id: 'R4_pB_s5', text: 'Once the water table was confirmed, crews excavated a gently sloping horizontal tunnel starting from the village outlet and working backward toward the mountain source.' },
              { id: 'R4_pB_s6', text: 'Every twenty to fifty metres along this route, labourers dug vertical shafts up to the surface to haul out excavated soil, supply fresh oxygen, and provide future access for routine maintenance.' }
            ]
          },
          {
            label: 'C',
            sentences: [
              { id: 'R4_pB_s7', text: 'Calculating the tunnel gradient demanded extraordinary precision: if the incline was too steep, fast-moving currents would erode the soft earthen floor and trigger collapses.' },
              { id: 'R4_pB_s8', text: 'Conversely, a slope that was too flat caused silt to accumulate and choke the passage; where tunnels cut through loose sand, builders inserted baked clay rings to reinforce the walls.' },
              { id: 'R4_pB_s9', text: 'Remarkably, qanats are inherently sustainable because water flows only at the natural recharge rate of the upland aquifer, preventing farmers from draining subterranean reserves dry.' }
            ]
          },
          {
            label: 'D',
            sentences: [
              { id: 'R4_pB_s10', text: 'From Persia, the technology spread westward along Silk Road trade routes to North Africa and Spain, and eastward into western China’s Turpan oasis.' },
              { id: 'R4_pB_s11', text: 'During the late twentieth century, however, mechanised deep-bore pumps lowered regional water tables so drastically that thousands of historic qanats dried up.' },
              { id: 'R4_pB_s12', text: 'Today, hydrologists are rehabilitating surviving channels as climate-resilient models that deliver steady irrigation without burning fossil fuels.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R4_pB_1',
            num: 1,
            type: 'text',
            maxWords: 1,
            prompt: 'Qanats draw water from foothill aquifers and transport it to dry lowlands using only ______ (no pumps required).',
            answer: 'gravity',
            acceptedAnswers: ['gravity'],
            evidenceSentenceIds: ['R4_pB_s2'],
            paraphrasePair: ['channels it solely by gravity to parched plains', 'transport it to dry lowlands using only ______'],
            trapType: '核心动力原词提取（solely by = using only）',
            hint: '定位 A 段第 2 句，看 solely by 后面那个决定水流动力的单数名词。',
            explanation: 'A 段第 2 句写“仅靠重力（solely by gravity）将水输送到数十公里外干涸的平原”，对应 using only ______，填 gravity。'
          },
          {
            id: 'R4_pB_2',
            num: 2,
            type: 'text',
            maxWords: 1,
            prompt: 'Keeping the flowing water underground almost completely eliminates losses caused by ______ in hot climates.',
            answer: 'evaporation',
            acceptedAnswers: ['evaporation'],
            evidenceSentenceIds: ['R4_pB_s3'],
            paraphrasePair: ['losses from desert evaporation are reduced to almost zero', 'almost completely eliminates losses caused by ______'],
            trapType: '剥洋葱提取中心词（desert 已被 in hot climates 对应）',
            hint: '看 A 段末句 losses from 后面的核心不可数名词，限填 1 词！',
            explanation: 'A 段第 3 句指出地下暗渠使沙漠蒸发（desert evaporation）造成的水损几乎降为零；限 ONE WORD ONLY，填入中心名词 evaporation。'
          },
          {
            id: 'R4_pB_3',
            num: 3,
            type: 'text',
            maxWords: 1,
            prompt: 'Vertical shafts spaced along the route removed dug earth, delivered ______ to workers, and allowed ongoing upkeep.',
            answer: 'oxygen',
            acceptedAnswers: ['oxygen'],
            evidenceSentenceIds: ['R4_pB_s6'],
            paraphrasePair: ['haul out excavated soil, supply fresh oxygen, and provide future access for routine maintenance', 'removed dug earth, delivered ______ to workers, and allowed ongoing upkeep'],
            trapType: '三并列镜像对齐（A, B, and C）',
            hint: '定位 B 段末句竖井的 3 个并列功能，中间那项 supply fresh ______ 就是答案（限 1 词）。',
            explanation: 'B 段第 3 句三个并列动作一一对应：haul out excavated soil（运土）、supply fresh oxygen（供氧）、routine maintenance（维护），限 1 词填中心名词 oxygen。'
          },
          {
            id: 'R4_pB_4',
            num: 4,
            type: 'text',
            maxWords: 1,
            prompt: 'If a tunnel’s slope is insufficiently steep, the waterway can become blocked by built-up ______.',
            answer: 'silt',
            acceptedAnswers: ['silt'],
            evidenceSentenceIds: ['R4_pB_s8'],
            paraphrasePair: ['a slope that was too flat caused silt to accumulate and choke the passage', 'insufficiently steep ... blocked by built-up ______'],
            trapType: '主被动转化 + 同替定位（choke = blocked; accumulate = built-up）',
            hint: '定位 C 段第 2 句，找太缓的坡度会导致什么物质堆积堵塞通道。',
            explanation: 'C 段第 2 句指出坡度太缓（too flat）会导致淤泥（silt）堆积并堵塞暗渠，主被动转化后填 silt。'
          },
          {
            id: 'R4_pB_5',
            num: 5,
            type: 'text',
            maxWords: 1,
            prompt: 'In unstable sandy ground, sections of tunnel wall were strengthened using kiln-fired ______ made of clay.',
            answer: 'rings',
            acceptedAnswers: ['rings'],
            evidenceSentenceIds: ['R4_pB_s8'],
            paraphrasePair: ['inserted baked clay rings to reinforce the walls', 'strengthened using kiln-fired ______ made of clay'],
            trapType: '剥洋葱提取复数名词（baked = kiln-fired; clay 已出现）',
            hint: '注意 C 段第 2 句后半句：baked 已被 kiln-fired 替掉，clay 也在句尾出现了，只剩哪个复数名词？',
            explanation: 'C 段第 2 句写“插入烧制黏土环（baked clay rings）加固渠壁”；空格前后已把 baked 和 clay 全部消化，剥洋葱后唯一中心词是复数 rings！'
          }
        ]
      },
      {
        setId: 'R4_C',
        setLabel: 'Set C · Passage 3 高难冲刺',
        difficultyBadge: '高难 8.0',
        title: 'How Sleep Consolidates Fragile Memories',
        topic: '认知神经科学 · Cognitive Neuroscience',
        timeMinutes: 9,
        instruction: 'Complete the summary using the list of words, A–H, below. Choose the correct letter, A–H, for each gap.',
        wordBankTitle: '摘要词库 Word Bank (A–H)',
        wordBank: [
          { key: 'A', text: 'relocation' },
          { key: 'B', text: 'distortion' },
          { key: 'C', text: 'elimination' },
          { key: 'D', text: 'intensity' },
          { key: 'E', text: 'creativity' },
          { key: 'F', text: 'exhaustion' },
          { key: 'G', text: 'fragility' },
          { key: 'H', text: 'replay' }
        ],
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R4_pC_s1', text: 'For much of the twentieth century, sleep was regarded as a passive power-saving shutdown during which the brain merely rested from waking labour.' },
              { id: 'R4_pC_s2', text: 'High-density brain recordings have overturned that metaphor, showing that slumber orchestrates a tightly choreographed night shift essential for transforming fleeting experiences into durable knowledge.' },
              { id: 'R4_pC_s3', text: 'Crucially, different sleep stages perform complementary editorial tasks rather than simply repeating identical work all night.' }
            ]
          },
          {
            label: 'B',
            sentences: [
              { id: 'R4_pC_s4', text: 'During early-night deep slow-wave sleep, neurons in the hippocampus rapidly reactivate daytime firing patterns at up to twenty times normal speed.' },
              { id: 'R4_pC_s5', text: 'This compressed neural rehearsal synchronises with slow electrical waves across the outer cortex, steadily migrating vulnerable short-term traces out of temporary hippocampal buffers and into stable long-term neocortical archives.' },
              { id: 'R4_pC_s6', text: 'At the same time, because maintaining every minor sensory detail would quickly saturate brain circuitry, sleep selectively trims redundant synaptic links, freeing capacity for the next morning’s learning.' }
            ]
          },
          {
            label: 'C',
            sentences: [
              { id: 'R4_pC_s7', text: 'Later in the night, rapid eye movement (REM) sleep becomes dominant, bathed in an unusual neurochemical environment almost completely devoid of the stress hormone noradrenaline.' },
              { id: 'R4_pC_s8', text: 'Neuroscientists propose that reactivating distressing memories in this stress-free chemical bath acts like overnight therapy: it preserves the factual narrative of what happened while gradually stripping away its raw emotional sting.' },
              { id: 'R4_pC_s9', text: 'REM sleep also weaves newly stabilised facts into older associative webs, explaining why people often awaken with unexpected solutions to puzzles that had baffled them the previous evening.' }
            ]
          },
          {
            label: 'D',
            sentences: [
              { id: 'R4_pC_s10', text: 'Yet memory consolidation is never a verbatim photocopy; integrating new events with existing schemas inevitably alters peripheral details over successive nights.' },
              { id: 'R4_pC_s11', text: 'Chronic sleep restriction—especially trimming the final two hours rich in REM—not only impairs recall accuracy but leaves emotional circuits hyper-reactive to minor daytime frustrations.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R4_pC_1',
            num: 1,
            type: 'select',
            prompt: 'In early slow-wave sleep, high-speed neural rehearsal enables the gradual ______ of short-term memories from the hippocampus to permanent cortical storage.',
            options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
            answer: 'A',
            evidenceSentenceIds: ['R4_pC_s5'],
            paraphrasePair: ['steadily migrating vulnerable short-term traces out of temporary hippocampal buffers and into stable long-term neocortical archives', 'gradual relocation ... from the hippocampus to permanent cortical storage'],
            trapType: '二级同义替换 + 排雷原词钓鱼（避开 G. fragility / H. replay）',
            hint: '紧盯空格后的介词结构 from ... to ...！原文对应 steadily migrating ... out of ... into ...，哪个词表示“迁移/转移”？',
            explanation: 'B 段第 2 句写“将脆弱短期痕迹从海马体缓冲区稳步迁移（migrating）到新皮层长期档案”，搭配 from ... to ... 精准锁定 A (relocation)。H (replay) 是前文已说过的 rehearsal 的重复诱饵！'
          },
          {
            id: 'R4_pC_2',
            num: 2,
            type: 'select',
            prompt: 'To stop neural networks from becoming overloaded, the brain simultaneously carries out the selective ______ of unnecessary synaptic connections.',
            options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
            answer: 'C',
            evidenceSentenceIds: ['R4_pC_s6'],
            paraphrasePair: ['selectively trims redundant synaptic links', 'selective elimination of unnecessary synaptic connections'],
            trapType: '动名转换二级同替（trims → elimination）',
            hint: '定位 B 段末句，找 selectively trims redundant synaptic links 对应的名词。',
            explanation: 'B 段第 3 句写睡眠会选择性修剪（trims）多余突触连接以防回路饱和，名词化二级同义替换为 C (elimination)。'
          },
          {
            id: 'R4_pC_3',
            num: 3,
            type: 'select',
            prompt: 'Later REM phases revisit painful experiences without stress hormones, reducing their emotional ______ while leaving factual details intact.',
            options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
            answer: 'D',
            evidenceSentenceIds: ['R4_pC_s8'],
            paraphrasePair: ['gradually stripping away its raw emotional sting', 'reducing their emotional intensity'],
            trapType: '隐喻抽象化同替（raw emotional sting → emotional intensity）',
            hint: '定位 C 段第 2 句，REM 睡眠削弱痛苦记忆的“原始情绪刺痛感”，词库哪个词最贴合？',
            explanation: 'C 段第 2 句用 raw emotional sting（生猛的情绪刺痛）比喻情绪烈度，在摘要里精准抽象为 reducing their emotional intensity，选 D。'
          },
          {
            id: 'R4_pC_4',
            num: 4,
            type: 'select',
            prompt: 'By linking fresh facts to established knowledge networks, REM sleep also appears to foster problem-solving ______.',
            options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
            answer: 'E',
            evidenceSentenceIds: ['R4_pC_s9'],
            paraphrasePair: ['weaves newly stabilised facts into older associative webs ... awaken with unexpected solutions to puzzles', 'foster problem-solving creativity'],
            trapType: '现象归纳为抽象概念（unexpected solutions → creativity）',
            hint: '看 C 段末句：把新事实编织进旧联想网络，睡醒突然想通昨天解不出的难题，这对应哪种能力？',
            explanation: 'C 段第 3 句解释 REM 睡眠通过跨联想网络整合，让人睡醒涌现意想不到的破题灵感，高度归纳为 E (creativity)。'
          },
          {
            id: 'R4_pC_5',
            num: 5,
            type: 'select',
            prompt: 'However, weaving new memories into older frameworks means that a degree of ______ in minor details is unavoidable.',
            options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
            answer: 'B',
            evidenceSentenceIds: ['R4_pC_s10'],
            paraphrasePair: ['never a verbatim photocopy ... inevitably alters peripheral details', 'a degree of distortion in minor details is unavoidable'],
            trapType: '动词改写为评价性名词（alters peripheral details → distortion）',
            hint: '定位 D 段第 1 句：记忆巩固绝不是逐字复印，不可避免会改变外围细节，对应哪个名词？',
            explanation: 'D 段第 1 句写整合新旧图式“绝非逐字复印，不可避免会改动边缘细节（inevitably alters peripheral details）”，精准对应 B (distortion，失真/变形)。'
          }
        ]
      }
    ],

    extraTransferMini: {
      title: 'Vertical Farming Inside Abandoned Underground Bunkers',
      topic: '跨学科迁移 · 城市农业工程（ONE WORD ONLY 专项）',
      instruction: '用“词性身份证 + 剥洋葱法”完成以下地下农场笔记填空。Choose ONE WORD ONLY from the passage for each answer.',
      wordBank: null,
      wordBankTitle: '',
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R4_t2_s1', text: 'Thirty metres beneath busy London streets, wartime air-raid shelters built in the 1940s have been converted into high-tech hydroponic farms producing salad greens year-round.' },
            { id: 'R4_t2_s2', text: 'Because deep tunnels maintain a naturally constant ambient temperature, growers save heavily on winter heating while protecting crops from sudden frosts and airborne pests.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R4_t2_s3', text: 'Instead of heavy soil beds, seedlings sprout on recycled carpet mats fed by circulating water enriched with precise mineral nutrients.' },
            { id: 'R4_t2_s4', text: 'Rows of tuned red-and-blue LED panels replace natural sunlight, and excess heat emitted by those lamps is captured to warm the next harvest cycle.' }
          ]
        },
        {
          label: 'C',
          sentences: [
            { id: 'R4_t2_s5', text: 'Despite slashing transport distances to local restaurants, underground farming remains economically practical mainly for fast-growing herbs rather than staple grains, whose high electricity demand still makes field cultivation far cheaper.' }
          ]
        }
      ],
      questions: [
        {
          id: 'R4_t2_1',
          num: 1,
          type: 'text',
          maxWords: 1,
          prompt: 'The stable underground ______ cuts winter energy costs and shields plants from outdoor weather.',
          answer: 'temperature',
          acceptedAnswers: ['temperature'],
          evidenceSentenceIds: ['R4_t2_s2'],
          paraphrasePair: ['maintain a naturally constant ambient temperature', 'stable underground temperature'],
          trapType: '剥洋葱提取单数中心名词',
          hint: '定位 A 段第 2 句，constant 已被 stable 替掉，空格需要单数名词作主语（配合动词 cuts）。',
          explanation: 'A 段第 2 句写深层隧道维持自然恒定的环境温度（constant ambient temperature），剥掉定语后填入单数名词 temperature。'
        },
        {
          id: 'R4_t2_2',
          num: 2,
          type: 'text',
          maxWords: 1,
          prompt: 'Rather than soil, young plants grow on mats manufactured from repurposed ______.',
          answer: 'carpet',
          acceptedAnswers: ['carpet'],
          evidenceSentenceIds: ['R4_t2_s3'],
          paraphrasePair: ['on recycled carpet mats', 'on mats manufactured from repurposed ______'],
          trapType: '前置定语转化为介词短语（recycled carpet mats → mats from repurposed carpet）',
          hint: '定位 B 段第 1 句，recycled = repurposed，mats 已经在空格前面出现了，还缺哪个原料词？',
          explanation: 'B 段第 1 句写幼苗长在回收地毯垫（recycled carpet mats）上，题干将定语拆到介词 from 后，填入原料名词 carpet！'
        },
        {
          id: 'R4_t2_3',
          num: 3,
          type: 'text',
          maxWords: 1,
          prompt: 'High ______ requirements currently prevent underground farms from competing with open fields for staple grain crops.',
          answer: 'electricity',
          acceptedAnswers: ['electricity'],
          evidenceSentenceIds: ['R4_t2_s5'],
          paraphrasePair: ['whose high electricity demand still makes field cultivation far cheaper', 'High ______ requirements'],
          trapType: '名词修饰语精准对齐（demand = requirements）',
          hint: '定位 C 段，找主食谷物（staple grains）之所以不划算的高昂消耗项。',
          explanation: 'C 段指出主食谷物的高电力需求（high electricity demand）使露天种植便宜得多，requirements 替掉 demand，填入 electricity。'
        }
      ]
    },

    extraExaminerChallenge: {
      prompt: '【考官出题反推 · Word Bank Summary】原文写："Before glass windows became affordable, northern European peasants stretched oiled animal parchment across wooden frames to let dim daylight inside while blocking icy drafts." 如果考官做有词库摘要题："Oiled parchment allowed faint light to enter while acting as a barrier against cold ______." 词库里哪一项是考官最标准的高分二级同替？',
      options: [
        'A. frames（原文原词钓鱼，语义错位）',
        'B. currents（用 air/cold currents 精准二级同义替换 icy drafts！）',
        'C. brightness（与 cold 搭配矛盾，且原文是挡冷风不是挡亮光）'
      ],
      correctIndex: 1,
      explanation: '原文 icy drafts 指“刺骨的穿堂冷风”，词库用 cold currents（冷气流）进行高阶二级同义替换；A. frames 则是典型的原文原词钓鱼干扰项！'
    }
  },

  /* ============================================================================
   * R5 · 单选与多选题（Multiple Choice — Single & Choose TWO）
   * ========================================================================== */
  R5: {
    deepConcepts: [
      {
        id: 'R5_c1',
        title: '先题干后原文“防洗脑”黄金铁律',
        badge: '核心基本功',
        explanation: '做 Passage 3 单选题最惨的死法就是“先把 A/B/C/D 四个长选项全精读一遍再回原文”——不仅浪费 40 秒，还会把 3 个错误选项的关键词深深印进脑海，回原文一看见干扰项原词就立刻被“洗脑”带跑！8.5 分考生的黄金流程是：**只读题干定位置 → 精读原文用中文自己总结一句核心意思 → 带着自己的答案回选项里做同义配对**。',
        realExamples: [
          {
            passage: '原文："While the museum’s glass atrium won architectural prizes, curators soon discovered that harsh summer glare faded delicate watercolour manuscripts within months."',
            question: '题干：What problem did curators encounter with the new glass atrium?',
            verdict: '先不看选项直接从原文提炼：“夏天强光把水彩手稿晒褪色了”。再看选项，哪怕干扰项把 architectural prizes 抄得天花乱坠，你一眼就能锁死 "Natural light damaged fragile artworks on display"！'
          },
          {
            passage: '原文："Rather than eliminating human editors, automated translation tools shifted their daily workload from drafting sentences to auditing subtle cultural idioms."',
            question: '题干：How have automated tools affected human translators?',
            verdict: '先自己总结：“没淘汰他们，而是把工作重心从起草转向审核文化习语”。立刻免疫“caused mass layoffs”等原词干扰项！'
          }
        ],
        microDrill: {
          q: '为什么雅思阅读高分老师强烈建议“做单选题前先遮住/不精读 A–D 选项，只读题干去原文找答案”？',
          options: [
            'A. 因为正确选项通常最长，不用读直接蒙最长就行',
            'B. 因为 4 个选项里有 3 个是精心伪装的干扰项（常夹带原文原词），提前精读会制造“确认偏误”，让你在原文里专盯错词被洗脑',
            'C. 因为单选题是乱序出题，读选项会打乱段落顺序'
          ],
          answerIndex: 1,
          why: '单选题在雅思里是严格顺序出题！不提前细读选项，就能避免 3 个伪装成“原文拼贴画”的干扰项先入为主污染判断。'
        }
      },
      {
        id: 'R5_c2',
        title: '例子目的题（Why mention X?）“前退一句”破案法',
        badge: '高频送分套路',
        explanation: '凡看到题干问 "Why does the writer mention [具体事物/案例 X] in paragraph C?"，记住铁律：**X 本身永远不是重点，X 只是用来给作者论点作证的“工具人”！**定位到 X 后，立刻**向前退 1–2 句**找作者刚刚抛出的抽象论点（或紧跟例子后的总结句），把那个论点同义替换到选项里，准确率高达 95%！',
        realExamples: [
          {
            passage: '原文："Small design tweaks can alter commuter behaviour far more cheaply than building new rail lines. In Tokyo, for example, installing blue LED lights on station platforms coincided with a marked drop in trespass incidents."',
            question: 'Why does the writer mention blue LED lights in Tokyo?',
            verdict: '前退一句锁定论点："Small design tweaks can alter behaviour cheaply" → 正确答案必为 "to illustrate how low-cost environmental changes can influence public conduct"（绝不是讲灯具技术参数）！'
          },
          {
            passage: '原文："Algorithmic scoring often reproduces hidden historical biases through seemingly neutral proxies. One recruitment tool downgraded applicants who graduated from women’s colleges even after gender labels were erased."',
            question: 'Why does the writer cite the example of women’s colleges?',
            verdict: '前退一句锁定论点：看似中立的代理变量仍会复制历史偏见 → 对应 "to demonstrate how indirect data markers can preserve discrimination despite removing explicit categories"。'
          }
        ],
        microDrill: {
          q: '原文："Public trust in weather forecasts hinges less on raw accuracy than on transparent uncertainty. When meteorologists began stating a ‘30% chance of rain’ instead of flatly promising dry skies, farmers reported far greater confidence in seasonal advisories." 问：Why does the writer mention "a 30% chance of rain"?',
          options: [
            'A. To complain that modern rainfall predictions remain inaccurate',
            'B. To show an instance where openly communicating probability boosted audience trust',
            'C. To argue that farmers rely more heavily on rain forecasts than urban commuters'
          ],
          answerIndex: 1,
          why: '前退一句看主论点：“公众信任更取决于透明的不确定性沟通（transparent uncertainty）”，紧跟其后用“30% 降雨概率让农民更信任”做例证，完美命中 B！'
        }
      },
      {
        id: 'R5_c3',
        title: 'Passage 3 干扰项四大“病理切片”解剖',
        badge: '排错手术刀',
        explanation: '当你卡在两个选项间左右为难时，立刻拿“四大病理切片”给每个选项做体检：① **原词拼凑（Frankenstein）**：把原文 A 句主语和 B 句宾语乱缝在一起，满眼熟词但意思完全歪曲；② **极端绝对化**：原文写 may / some / partly，选项偷偷塞进 only / always / proves beyond doubt；③ **答非所问（True but irrelevant）**：选项本身符合原文事实，但回答的不是题干问的那个问题（如题干问“原因”，选项说“结果”）；④ **常识脑补延伸**：听起来很有道理，但原文根本没提。',
        realExamples: [
          {
            passage: '原文："Although early acoustic traps captured urban sparrows effectively, the bulky batteries restricted recordings to forty-eight hours."',
            question: '题干：What limited the early acoustic recordings? 干扰项 A: Urban sparrows avoided bulky recording traps. 正确项 C: Power supply constraints shortened recording duration.',
            verdict: '干扰项 A 是典型“原词拼凑”：把 urban sparrows 和 bulky traps 强行凑成“麻雀躲开设备”，彻底违背原文！C 用 power supply = batteries 完美同替。'
          },
          {
            passage: '原文："Handwriting engages motor circuits that appear to support conceptual synthesis in lecture settings."',
            question: '干扰项 B: Taking notes by hand guarantees higher exam grades for every university student.',
            verdict: '典型“极端绝对化 + 无中生有”：appear to support（温和学术推测）被夸大成 guarantees for every student，立刻毙掉！'
          }
        ],
        microDrill: {
          q: '题干问："According to paragraph B, what caused urban blackbirds to shift their dawn song earlier?" 选项 A 写的是 "Urban blackbirds attract fewer mates when singing loudly."（原文 C 段确实提过这事）。为什么 A 必须淘汰？',
          options: [
            'A. 因为 A 属于“极端绝对化”病理',
            'B. 因为 A 属于“答非所问 + 跨段错位”（True but irrelevant：题干问 B 段里的原因，A 讲的是 C 段里的后果）',
            'C. 因为 A 没有任何原文词汇'
          ],
          answerIndex: 1,
          why: '这是 Passage 3 最阴险的干扰项：句子本身在文章别处确实是对的，但它根本不回答题干指定段落问的问题！务必严查“题干设问焦点 + 指定段落”。'
        }
      },
      {
        id: 'R5_c4',
        title: '学术温和词（Hedging）vs 极端词识别雷达',
        badge: '8.5 分语感',
        explanation: '剑雅 Passage 3 节选自《Nature》《The Economist》《New Scientist》等严谨刊物，学术作者天性谨慎，极少把话说死，常用 `suggest / appear to / may partly / tend to / remain inconclusive` 等“温和缓冲词（hedging）”。因此正确答案通常也带着温和克制的腔调（e.g. `is likely to`, `may explain`, `is partially linked to`），而塞满 `completely / proves / impossible / solely` 的选项 85% 是炮灰！',
        realExamples: [
          {
            passage: '原文："While preliminary brain scans point to heightened hippocampal activity during cursive writing, larger longitudinal cohorts are needed before firm classroom policies can be drawn."',
            question: '选项 A: Brain scans conclusively prove schools should ban laptops. vs 选项 D: Early neuroimaging findings are promising but insufficient for sweeping educational mandates.',
            verdict: '选 D — 原文满屏温和克制词（preliminary / point to / larger cohorts needed），D 精准保留了作者的分寸感！'
          },
          {
            passage: '原文："Algorithmic audits can expose glaring disparities, yet they rarely reveal subtle intersectional biases embedded in informal workplace norms."',
            question: '选项 B: Audits are useful for flagging obvious inequities though they have blind spots. vs 选项 C: Audits are completely ineffective at identifying hiring bias.',
            verdict: '选 B — 原文说 can expose glaring disparities（能揭露明显不公）yet rarely reveal subtle...（难查细微偏见），完美对应有价值但有盲区，C 的 completely ineffective 过度极端！'
          }
        ],
        microDrill: {
          q: '如果一道 Passage 3 单选题问 "What is the writer’s overall attitude toward automated resume screening?"，原文既肯定了它省时初筛海量简历，又警示了隐藏偏见。最符合剑雅高分答案腔调的是？',
          options: [
            'A. Enthusiastic optimism that algorithms will soon eliminate all human prejudice',
            'B. Cautious scepticism about claims that automated tools deliver unbiased fairness',
            'C. Total hostility demanding an immediate worldwide ban on recruitment software'
          ],
          answerIndex: 1,
          why: '学术作者极少走 A（狂热乐观）或 C（彻底敌对）两个极端；B（cautious scepticism 谨慎怀疑）精准拿捏了学术文章“认可效率但警惕神话”的经典姿态！'
        }
      },
      {
        id: 'R5_c5',
        title: '主旨标题题（Best Title / Main Purpose）首尾锁定法',
        badge: '压轴稳拿',
        explanation: 'Passage 3 最后一道压轴单选常考 "Which of the following is the most suitable title?" 或 "What is the writer’s main purpose?"。千万别凭最后一段的残余印象乱选！主旨答案必须像一把大伞撑起全文：核对**首段引出的核心争议 + 各段推进的共同主线 + 尾段作者最终结论**；凡是只概括了 1–2 段的局部细节，或者与作者最终态度（赞成/质疑/探讨）拧巴的选项，一律剔除！',
        realExamples: [
          {
            passage: 'A 段引入城市鸟类嗓门变高 → B 段讲交通低频噪音掩蔽原理 → C 段讲清晨提前鸣叫与能量消耗 → D 段讲鸣声变高反而削弱配偶吸引力的演化权衡。',
            question: 'Best title: A. Why traffic engineers should ban diesel trucks vs C. Adapting to noise: how city soundscapes reshape avian song and its hidden trade-offs',
            verdict: '选 C — A 只是无端政策建议，C 同时兜住了“城市噪音适配（A–C 段）”和“隐性代价权衡（D 段）”全篇弧线！'
          },
          {
            passage: '全文先批传统 GDP 缺陷，再辩多维指标争议，最后主张“不废除 GDP 而是降级并用”。',
            question: 'Main purpose: 选 "to argue for supplementing rather than replacing a conventional economic measure"',
            verdict: '精准契合全文起承转合与尾段核心定调！'
          }
        ],
        microDrill: {
          q: '做压轴 Best Title 题时，某个选项写得超级专业动听，但它只涵盖文章 B 段里提到的一个著名实验（且 A/C/D 段讲的是更广的机制与未来应用）。应如何处置？',
          options: [
            'A. 选它，因为越具体的实验标题越准确',
            'B. 果断淘汰——它犯了“以偏概全（Too narrow）”的致命错，好标题必须能覆盖全文主线与作者核心议题',
            'C. 只要标题里出现了文章第一句话的词就选它'
          ],
          answerIndex: 1,
          why: '主旨题两大杀手就是 Too narrow（只盖一两段细节）和 Too broad / Off-tone（超出文章边界或扭曲作者态度）。必须挑既不漏主线又不超纲的“严丝合缝大伞”！'
        }
      }
    ],

    bandClinic: [
      {
        scenario: '提前读完 4 个选项被“原词拼凑干扰项”彻底洗脑',
        passageExcerpt: 'To avoid having their low notes drowned out by the constant rumble of buses and trucks, urban great tits raise the minimum pitch of their songs, even though higher frequencies fade more quickly through dense foliage.',
        question: 'Why do city great tits sing at higher frequencies than woodland birds?',
        band55Mistake: '先扫了 4 个选项，看见选项 D 写着 "because higher frequencies travel further through dense city foliage"，眼熟原词 higher frequencies + dense foliage 齐聚，直接掉坑！',
        band85Process: '不看选项先读原文总结原因：“为了不被公交卡车的低频轰鸣声淹没”（后半句 even though 说高频在树叶里衰减更快，反而是坏处！）。回选项立刻排掉 D，锁死 "to prevent their calls from being masked by low-pitched traffic noise"！',
        keyDiff: '5.5 分拼原词撞枪口；8.5 分先抓因果逻辑（To avoid ...），一眼识破 even though 里的反向原词拼凑。'
      },
      {
        scenario: '多选题（Choose TWO）漏核细节，把“半对半错选项”当真',
        passageExcerpt: 'Research into hiring algorithms shows that removing names and genders from CVs rarely eliminates bias, because models quickly latch onto proxy clues such as employment gaps or postcode wealth. Meanwhile, many applicants feel alienated when rejected by an opaque score without human explanation.',
        question: 'Choose TWO letters, A–E: Which TWO criticisms of automated hiring systems are mentioned in the passage?',
        band55Mistake: '看到选项 C "They have lowered the total number of people applying for tech jobs"（脑补 alienated → 申请人数下降），随手勾选，漏掉了对应 proxy clues 的正确项。',
        band85Process: '逐项做原文证据定位：选项 B（难以通过删除明显身份标签消除偏见 → 对应 removing names rarely eliminates bias via proxy clues ✅）；选项 E（缺乏人工解释让求职者疏离不适 → 对应 alienated without human explanation ✅）；选项 C 原文压根没提“申请总人数下降”，果断划掉！',
        keyDiff: '5.5 分把“感到疏离”脑补成“申请人数减少”；8.5 分对多选题 5 个选项逐一做 T/F/NG 式铁证核对。'
      },
      {
        scenario: '例子目的题（Why mention...）选了“复述例子本身”的陷阱项',
        passageExcerpt: 'Deep conceptual learning requires effortful mental compression rather than verbatim transcription. Students who type lectures word-for-word on laptops resemble court stenographers: their fingers capture every phrase while their minds barely process the argument.',
        question: 'Why does the writer compare laptop note-takers to court stenographers?',
        band55Mistake: '看到选项 A "to highlight the impressive typing speed achieved by modern university students"，顺着字面“打字飞快逐字记录”选了 A，完全忘了作者是在批评“没过脑子”！',
        band85Process: '前退一句找主论点（深度理解需要主动压缩，而非逐字抄写）+ 读冒号后评价（fingers capture every phrase while minds barely process）→ 明确锁定贬义/警示类选项 "to illustrate how verbatim recording can occur without genuine mental engagement"！',
        keyDiff: '5.5 分把比喻当赞美字面读；8.5 分先抓作者感情色彩与前一句主论点。'
      }
    ],

    sentenceDissector: [
      {
        fullSentence: 'Although shifting songs into higher frequency bands helps urban songbirds cut through the relentless low-pitched roar of commuter traffic, acoustic experiments indicate that females often judge higher-pitched rivals as physically smaller and less compelling mates.',
        chunks: [
          { text: 'Although shifting songs into higher frequency bands helps urban songbirds cut through the relentless low-pitched roar of commuter traffic,', role: 'pivot', label: '让步正面益处（避开交通低频噪声）' },
          { text: 'acoustic experiments', role: 'subject', label: '主句主语（实证来源）' },
          { text: 'indicate that', role: 'verb', label: '温和学术谓语' },
          { text: 'females often judge higher-pitched rivals', role: 'modifier', label: '受影响对象（雌鸟评估）' },
          { text: 'as physically smaller and less compelling mates.', role: 'target', label: '考点落点（演化代价：求偶吸引力下降）' }
        ],
        plainChinese: '尽管把歌声调到更高频段能帮城市鸣禽穿透川流不息的低频交通轰鸣，但声学实验显示，雌鸟常常把嗓音偏高的求偶者判断为体型更小、吸引力更弱的伴侣。',
        examPoint: '单选题经典“权衡（trade-off）”考点句：既解释了升高音调的好处（避交通噪声），又用 Although 转出隐藏代价（求偶吃亏），常考 "What unintended drawback of higher-pitched singing is identified?"。'
      },
      {
        fullSentence: 'Because historical personnel files encode decades of uneven promotions and informal patronage, an algorithm trained solely to predict who resembled past “top performers” inevitably mistakes entrenched workplace privilege for objective competence.',
        chunks: [
          { text: 'Because historical personnel files encode decades of uneven promotions and informal patronage,', role: 'modifier', label: '根源前提（历史档案暗藏不公晋升与人情关系）' },
          { text: 'an algorithm trained solely to predict who resembled past “top performers”', role: 'subject', label: '核心主语（含后置分词定语）' },
          { text: 'inevitably mistakes', role: 'verb', label: '核心谓语（必然错把 A 当 B）' },
          { text: 'entrenched workplace privilege', role: 'target', label: '考点落点 A（根深蒂固的职场特权）' },
          { text: 'for objective competence.', role: 'pivot', label: '考点落点 B（误认为客观能力）' }
        ],
        plainChinese: '由于历史人事档案里早已写满了几十年不公平晋升与非正式人脉照顾，只被训练去寻找像过去“高绩效员工”的算法，必然会把根深蒂固的职场特权错当成客观能力。',
        examPoint: 'Passage 3 高难单选核心推理句！动词短语 mistake A for B（误将 A 当 B）精准点出算法“客观性幻觉”的机理，选项中常同替为 "equates past institutional advantages with genuine merit"。'
      }
    ],

    extraPracticeSets: [
      {
        setId: 'R5_B',
        setLabel: 'Set B · 进阶实战',
        difficultyBadge: '进阶 7.0',
        title: 'Why Urban Birds Sing at Different Pitches',
        topic: '动物行为与城市声学 · Bioacoustics',
        timeMinutes: 8,
        instruction: 'Read the passage and answer Questions 1–4. Questions 1–3 are single choice (A–D); Question 4 asks you to choose TWO letters (A–E).',
        wordBank: null,
        wordBankTitle: '',
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R5_pB_s1', text: 'To human commuters hurrying past bus stops, city parks may seem quiet refuges, yet for songbirds trying to defend territories and attract mates, metropolitan soundscapes present an exhausting acoustic barrier.' },
              { id: 'R5_pB_s2', text: 'Heavy engines, tyres on wet tarmac, and ventilation ducts generate a continuous blanket of low-frequency noise below two kilohertz—precisely the pitch range occupied by the lower notes of many woodland species.' },
              { id: 'R5_pB_s3', text: 'When biologists compared recordings of European great tits living in dense city centres with forest populations just thirty kilometres away, urban birds consistently sang at higher minimum frequencies and used shorter, faster phrases.' }
            ]
          },
          {
            label: 'B',
            sentences: [
              { id: 'R5_pB_s4', text: 'Initially, researchers debated whether this vocal shift reflected long-term genetic evolution or rapid real-time flexibility.' },
              { id: 'R5_pB_s5', text: 'Controlled aviary trials soon offered a decisive clue: when forest-born birds were exposed to recorded motorway traffic through loudspeakers, many immediately raised their vocal pitch and volume—a reflex known in human speech science as the Lombard effect.' },
              { id: 'R5_pB_s6', text: 'Over longer periods, however, chicks raised in noisy neighbourhoods also learn tweaked melodies from adult tutors, meaning individual plasticity and cultural transmission reinforce one another across urban generations.' }
            ]
          },
          {
            label: 'C',
            sentences: [
              { id: 'R5_pB_s7', text: 'Altering pitch is not the only tactic city birds deploy to stay audible.' },
              { id: 'R5_pB_s8', text: 'Field loggers in Berlin and Sheffield revealed that urban European robins increasingly shift their main singing bursts into the quieter hours of the night, exploiting streetlamp illumination to broadcast unobstructed calls before morning rush hour begins.' },
              { id: 'R5_pB_s9', text: 'During the sudden traffic shutdowns of early 2020, acoustic monitors in San Francisco recorded white-crowned sparrows dropping back down to softer, lower-pitched songs within weeks, proving how closely avian melodies track ambient noise levels.' }
            ]
          },
          {
            label: 'D',
            sentences: [
              { id: 'R5_pB_s10', text: 'Yet singing above the urban roar carries subtle biological trade-offs that conservationists are only beginning to measure.' },
              { id: 'R5_pB_s11', text: 'Higher-frequency notes scatter more readily against concrete walls and tree canopies, shrinking the maximum distance over which a male’s warning reaches rival birds.' },
              { id: 'R5_pB_s12', text: 'Worse still, in several songbird species, low resonant notes signal robust body size and stamina; when noise forces males to abandon those deep syllables, females may perceive their songs as less attractive, potentially lowering breeding success in the loudest corridors.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R5_pB_1',
            num: 1,
            type: 'radio',
            prompt: 'According to Paragraph A, why does urban traffic pose a specific problem for woodland songbirds?',
            options: [
              'A. City parks lack the dense trees needed to echo bird calls properly.',
              'B. Traffic produces continuous low-pitched sounds that overlap with the birds’ normal vocal range.',
              'C. Commuters frighten away urban great tits before they can finish long song phrases.',
              'D. Metropolitan engines generate ultrasonic waves that damage avian hearing.'
            ],
            answer: 'B',
            evidenceSentenceIds: ['R5_pB_s2'],
            paraphrasePair: ['continuous blanket of low-frequency noise ... precisely the pitch range occupied by the lower notes of many woodland species', 'continuous low-pitched sounds that overlap with the birds’ normal vocal range'],
            trapType: '精准因果同替 + 排除无中生有项（ultrasonic / frighten commuters）',
            hint: '先遮住选项读 A 段第 2 句：交通噪音的频段（below 2 kHz）和森林鸟类的低音音域发生了什么关系？',
            explanation: 'A 段第 2 句明确指出发动机、轮胎和通风道制造的持续低频噪音，正好与许多林栖鸟类的低音音域重合，造成声学遮蔽，选 B。'
          },
          {
            id: 'R5_pB_2',
            num: 2,
            type: 'radio',
            prompt: 'What did the controlled aviary trials in Paragraph B demonstrate?',
            options: [
              'A. Only birds hatched inside cities possess the genetic traits needed to sing louder.',
              'B. Forest-born birds stopped singing altogether when traffic noise was played.',
              'C. Individual birds can adjust their vocal pitch and loudness on the spot without waiting for evolutionary change.',
              'D. Young chicks ignore adult bird tutors if motorway noise exceeds two kilohertz.'
            ],
            answer: 'C',
            evidenceSentenceIds: ['R5_pB_s4', 'R5_pB_s5'],
            paraphrasePair: ['forest-born birds ... immediately raised their vocal pitch and volume', 'adjust their vocal pitch and loudness on the spot without waiting for evolutionary change'],
            trapType: '实验结论提炼（回应前句“基因演化 vs 实时灵活调整”之争）',
            hint: '把 B 段第 1 句的争论和第 2 句的森林鸟即时反应连起来读。',
            explanation: 'B 段第 2 句显示，在森林出生的鸟一听到扬声器播放的高速噪音，立刻当场提高音调与音量（隆巴德效应），证明个体具备实时发声可塑性，选 C。'
          },
          {
            id: 'R5_pB_3',
            num: 3,
            type: 'radio',
            prompt: 'Why does the writer mention the 2020 traffic shutdowns in San Francisco in Paragraph C?',
            options: [
              'A. To provide evidence that bird populations doubled when cars disappeared.',
              'B. To illustrate how rapidly urban birds modify their songs in direct response to quieter surroundings.',
              'C. To argue that white-crowned sparrows prefer singing at night under streetlamps.',
              'D. To show that urban birds permanently lose their ability to produce low-pitched notes.'
            ],
            answer: 'B',
            evidenceSentenceIds: ['R5_pB_s9'],
            paraphrasePair: ['dropping back down to softer, lower-pitched songs within weeks, proving how closely avian melodies track ambient noise levels', 'illustrate how rapidly urban birds modify their songs in direct response to quieter surroundings'],
            trapType: '例子目的题（紧盯句末 proving how closely...）',
            hint: '定位 C 段末句，看旧金山白冠带鹀例子的后半句 proving... 给出了什么结论！',
            explanation: 'C 段末句用旧金山停摆数周内麻雀歌声迅速降回轻柔低音的实例，直接证明鸟类旋律与环境噪音水平紧密实时联动，选 B。'
          },
          {
            id: 'R5_pB_4',
            num: 4,
            type: 'checkbox',
            prompt: 'Choose TWO letters, A–E. Which TWO disadvantages of singing at higher frequencies are mentioned in Paragraph D?',
            options: [
              'A. Higher notes attract urban predators such as domestic cats more easily.',
              'B. High-pitched calls disperse faster against obstacles, reducing how far a territorial signal carries.',
              'C. Singing loudly at high pitches damages the birds’ vocal organs within a single season.',
              'D. Dropping low-pitched notes may make male birds seem less impressive to potential mates.',
              'E. City birds expend twice as much energy foraging for insects at night.'
            ],
            answer: ['B', 'D'],
            evidenceSentenceIds: ['R5_pB_s11', 'R5_pB_s12'],
            paraphrasePair: ['scatter more readily ... shrinking the maximum distance; abandon those deep syllables, females may perceive their songs as less attractive', 'disperse faster ... reducing how far; seem less impressive to potential mates'],
            trapType: '多选题逐项核验（排掉未提及的 predators / organ damage / foraging）',
            hint: '精读 D 段第 2 句和第 3 句，分别找两个具体生物学代价：传播距离 + 雌鸟评价。',
            explanation: 'D 段列出两大隐性代价：① 高频音遇到混凝土墙和树冠更易散射，缩短领地警告传播距离（对应 B）；② 放弃深沉低音会削弱雄鸟对雌鸟的吸引力、影响繁殖（对应 D）。A/C/E 原文未提。'
          }
        ]
      },
      {
        setId: 'R5_C',
        setLabel: 'Set C · Passage 3 高难冲刺',
        difficultyBadge: '高难 8.0',
        title: 'The Illusion of Objectivity in Algorithmic Hiring',
        topic: '人工智能伦理与社会学 · Algorithmic Ethics',
        timeMinutes: 10,
        instruction: 'Read this Passage 3-level text and answer Questions 1–5. Questions 1–4 are single choice (A–D); Question 5 asks you to choose TWO letters (A–E).',
        wordBank: null,
        wordBankTitle: '',
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R5_pC_s1', text: 'Faced with thousands of online applications for every corporate vacancy, major employers have embraced automated screening software promising faster shortlists freed from human whim.' },
              { id: 'R5_pC_s2', text: 'Vendors market these tools as neutral arbiters: unlike tired recruiters who unconsciously favour familiar accents or prestigious alma maters, code supposedly weighs only measurable job-relevant signals.' },
              { id: 'R5_pC_s3', text: 'Yet sociological audits increasingly suggest that mathematical scoring does not erase workplace bias so much as disguise it beneath an authoritative veneer of neutrality.' }
            ]
          },
          {
            label: 'B',
            sentences: [
              { id: 'R5_pC_s4', text: 'The core flaw originates in how supervised hiring models learn what “talent” looks like.' },
              { id: 'R5_pC_s5', text: 'Because algorithms are typically trained on a company’s own past decade of hiring and promotion files, they absorb historical imbalances as statistical ground truth.' },
              { id: 'R5_pC_s6', text: 'Even when engineers strip explicit demographic fields such as gender or ethnicity from training data, sophisticated models reconstruct them through seemingly innocent proxies—downgrading candidates who attended women’s colleges, took caregiving breaks, or lived in lower-income postcodes.' }
            ]
          },
          {
            label: 'C',
            sentences: [
              { id: 'R5_pC_s7', text: 'Proponents counter that proprietary video-interview analytics—which score facial micro-expressions, vocal cadence, and keyword density—measure raw interpersonal traits independent of past company records.' },
              { id: 'R5_pC_s8', text: 'Computer scientists, however, point out that such systems frequently reward superficial artefacts that have nothing to do with job competence: in one widely cited audit, wearing spectacles or sitting in front of a bookshelf measurably lifted personality scores.' },
              { id: 'R5_pC_s9', text: 'Moreover, because commercial vendors guard their scoring weights as trade secrets, rejected applicants—and even the employers purchasing the software—can seldom inspect why a promising candidate was filtered out.' }
            ]
          },
          {
            label: 'D',
            sentences: [
              { id: 'R5_pC_s10', text: 'One popular remedy is keeping a “human in the loop” to review algorithmic rankings before final interviews are offered.' },
              { id: 'R5_pC_s11', text: 'Workplace studies reveal a stubborn irony, however: overwhelmed hiring managers routinely defer to numerical rankings out of automation bias, overriding the machine mainly when its recommendation contradicts their own entrenched gut instincts.' },
              { id: 'R5_pC_s12', text: 'Meaningful reform therefore requires more than adding a human rubber stamp; it demands external bias audits, transparent evaluation criteria, and a candid recognition that defining merit is always a social value judgement rather than a purely technical calculation.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R5_pC_1',
            num: 1,
            type: 'radio',
            prompt: 'In Paragraph A, what is the writer’s main claim about automated recruitment software?',
            options: [
              'A. It processes job applications far more slowly than vendors originally advertised.',
              'B. It tends to mask existing prejudices behind an appearance of scientific impartiality.',
              'C. It has completely eliminated recruiters’ preference for prestigious universities.',
              'D. It is rejected by most large corporations due to high licensing fees.'
            ],
            answer: 'B',
            evidenceSentenceIds: ['R5_pC_s3'],
            paraphrasePair: ['does not erase workplace bias so much as disguise it beneath an authoritative veneer of neutrality', 'mask existing prejudices behind an appearance of scientific impartiality'],
            trapType: 'not A so much as B 高级比较结构 + 温和学术主张',
            hint: '先区分 A 段第 2 句 Vendors 的营销话术和第 3 句 Yet 之后作者亮出的主论点！',
            explanation: 'A 段第 3 句用 does not erase ... so much as disguise it beneath a veneer of neutrality 指出：算法与其说消除了偏见，不如说把偏见伪装在看似权威中立的外壳下。选 B。'
          },
          {
            id: 'R5_pC_2',
            num: 2,
            type: 'radio',
            prompt: 'Why does the writer mention spectacles and bookshelves in Paragraph C?',
            options: [
              'A. To advise applicants on simple ways to prepare a professional home office.',
              'B. To prove that video interviews are more accurate than written CV screening.',
              'C. To illustrate that video-analysis algorithms can latch onto irrelevant visual cues rather than true job ability.',
              'D. To argue that software vendors intentionally favour candidates who enjoy reading.'
            ],
            answer: 'C',
            evidenceSentenceIds: ['R5_pC_s8'],
            paraphrasePair: ['frequently reward superficial artefacts that have nothing to do with job competence: in one widely cited audit, wearing spectacles or sitting in front of a bookshelf', 'latch onto irrelevant visual cues rather than true job ability'],
            trapType: '例子目的题（冒号前直接给出主论点）',
            hint: '定位到 C 段第 2 句冒号前面那半句：wearing spectacles / bookshelf 是用来佐证什么现象的？',
            explanation: '冒号前直接亮明论点：这类视频评分系统经常奖励与工作能力毫无关系的肤浅表面因素（superficial artefacts），戴眼镜和书架背景正是该论点的荒诞实证，选 C。'
          },
          {
            id: 'R5_pC_3',
            num: 3,
            type: 'radio',
            prompt: 'What irony regarding the “human in the loop” safeguard is highlighted in Paragraph D?',
            options: [
              'A. Human managers refuse to use any ranking generated by software.',
              'B. Managers often blindly trust machine scores yet override them selectively in ways that preserve their own biases.',
              'C. Reviewing algorithmic shortlists doubles the time required to fill entry-level vacancies.',
              'D. Applicants prefer being judged solely by algorithms rather than human panels.'
            ],
            answer: 'B',
            evidenceSentenceIds: ['R5_pC_s11'],
            paraphrasePair: ['routinely defer to numerical rankings out of automation bias, overriding the machine mainly when its recommendation contradicts their own entrenched gut instincts', 'blindly trust machine scores yet override them selectively in ways that preserve their own biases'],
            trapType: '双重行为逻辑完整覆盖（defer to + override selectively）',
            hint: '精读 D 段第 2 句 stubborn irony 冒号后的两层行为：平时盲从分数，推翻机器时又偏偏为了迎合自己固有直觉。',
            explanation: 'D 段第 2 句点明讽刺之处：忙碌的经理因“自动化偏见”常顺从数字排名，唯独在算法结论违背自己根深蒂固的直觉偏见时才推翻它——结果两头不讨好，选 B！'
          },
          {
            id: 'R5_pC_4',
            num: 4,
            type: 'radio',
            prompt: 'Which of the following best summarises the writer’s overall conclusion in the final paragraph?',
            options: [
              'A. Companies should abandon digital hiring tools and return permanently to paper CVs.',
              'B. Improving algorithmic fairness requires independent oversight and acknowledging that defining merit involves social choices.',
              'C. Better training datasets alone will soon turn recruitment into a purely objective science.',
              'D. Governments should force software vendors to give all applicants identical interview scores.'
            ],
            answer: 'B',
            evidenceSentenceIds: ['R5_pC_s12'],
            paraphrasePair: ['demands external bias audits, transparent evaluation criteria, and a candid recognition that defining merit is always a social value judgement', 'requires independent oversight and acknowledging that defining merit involves social choices'],
            trapType: '尾段主旨总结 + 排除极端政策项（A/C/D）',
            hint: '精读最后一句 Meaningful reform therefore requires... 核对温和、精准的总结项。',
            explanation: '尾段末句指出：真正改革需要外部偏见审计（independent oversight）、透明标准，以及坦承“定义优秀”本质上是社会价值判断而非纯技术计算，与 B 严丝合缝。'
          },
          {
            id: 'R5_pC_5',
            num: 5,
            type: 'checkbox',
            prompt: 'Choose TWO letters, A–E. According to Paragraphs B and C, which TWO factors prevent automated hiring systems from being genuinely fair and accountable?',
            options: [
              'A. Removing explicit gender or race labels fails to stop models inferring them from indirect life clues.',
              'B. Past employees frequently falsified their own promotion records to trick company databases.',
              'C. Commercial secrecy makes it difficult for employers and candidates to inspect how scoring decisions were made.',
              'D. Most hiring algorithms cannot read resumes submitted in standard PDF formats.',
              'E. Recruiters are legally forbidden from conducting face-to-face follow-up interviews.'
            ],
            answer: ['A', 'C'],
            evidenceSentenceIds: ['R5_pC_s6', 'R5_pC_s9'],
            paraphrasePair: ['strip explicit demographic fields ... reconstruct them through seemingly innocent proxies; guard their scoring weights as trade secrets ... seldom inspect why', 'fails to stop models inferring them from indirect life clues; Commercial secrecy makes it difficult ... to inspect'],
            trapType: '跨段多选铁证核对（B 段代理变量 + C 段商业机密黑箱）',
            hint: '分别去 B 段末句（proxies）和 C 段末句（trade secrets）核对两个真实障碍！',
            explanation: 'B 段第 3 句指出删除显性性别种族字段后模型仍靠间接代理变量重构（对应 A）；C 段第 3 句指出商业机密让雇主和求职者几乎无法审查评分权重（对应 C）。B/D/E 均未提及。'
          }
        ]
      }
    ],

    extraTransferMini: {
      title: 'Why Handwritten Notes Still Aid Deep Comprehension',
      topic: '跨学科迁移 · 认知教育学（单选 + 多选综合）',
      instruction: '运用“先题干后原文 + 例子前退一句 + 排错切片”完成以下 3 题（第 1–2 题单选，第 3 题选出两项）。',
      wordBank: null,
      wordBankTitle: '',
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R5_t2_s1', text: 'When laptops became standard fixtures in university lecture halls, educators initially celebrated the sheer volume of information students could capture.' },
            { id: 'R5_t2_s2', text: 'Yet memory experiments comparing laptop typists with pen-and-paper note-takers revealed a counterintuitive gap: although both groups answered factual recall questions equally well, handwritten note-takers consistently outperformed typists on conceptual application tasks.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R5_t2_s3', text: 'Cognitive psychologists trace this advantage to what they call “desirable friction”.' },
            { id: 'R5_t2_s4', text: 'Because handwriting is too slow to keep pace with spoken lectures, students are forced to listen selectively, distil core relationships, and reframe complex arguments in their own words.' },
            { id: 'R5_t2_s5', text: 'By contrast, fast typists easily slip into shallow verbatim transcription—resembling courtroom stenographers whose fingers capture every syllable while their minds barely evaluate the underlying logic.' }
          ]
        },
        {
          label: 'C',
          sentences: [
            { id: 'R5_t2_s6', text: 'Importantly, researchers caution against romanticising paper itself: students using digital styluses on tablets show comparable gains when they summarise rather than copy, whereas handwriting loses much of its edge if learners merely transcribe slides word for word.' }
          ]
        }
      ],
      questions: [
        {
          id: 'R5_t2_1',
          num: 1,
          type: 'radio',
          prompt: 'What unexpected finding emerged from the memory experiments in Paragraph A?',
          options: [
            'A. Laptop users recorded far fewer factual details than pen-and-paper users.',
            'B. Pen-and-paper note-takers scored higher specifically on tasks requiring conceptual understanding.',
            'C. Both groups performed poorly whenever lectures lasted longer than an hour.',
            'D. Handwriting improved simple fact recall but harmed abstract reasoning.'
          ],
          answer: 'B',
          evidenceSentenceIds: ['R5_t2_s2'],
          paraphrasePair: ['both groups answered factual recall questions equally well, handwritten note-takers consistently outperformed typists on conceptual application tasks', 'scored higher specifically on tasks requiring conceptual understanding'],
          trapType: '精准细节对比（事实回忆打平，概念应用手写胜出）',
          hint: '精读 A 段第 2 句冒号后的对比：哪类题打平，哪类题手写胜出？',
          explanation: 'A 段第 2 句显示两组在事实回忆上打成平手，但手写者在概念应用题上稳定领先，选 B。'
        },
        {
          id: 'R5_t2_2',
          num: 2,
          type: 'radio',
          prompt: 'Why does the writer mention courtroom stenographers in Paragraph B?',
          options: [
            'A. To praise the accuracy of fast keyboard typing during dense university lectures.',
            'B. To suggest that legal professionals rely heavily on handwritten shorthand.',
            'C. To illustrate how rapid verbatim typing can happen with minimal deep mental processing.',
            'D. To argue that university exams should test typing speed.'
          ],
          answer: 'C',
          evidenceSentenceIds: ['R5_t2_s5'],
          paraphrasePair: ['slip into shallow verbatim transcription—resembling courtroom stenographers whose fingers capture every syllable while their minds barely evaluate', 'illustrate how rapid verbatim typing can happen with minimal deep mental processing'],
          trapType: '例子/比喻目的题',
          hint: '看破折号前后作者对 courtroom stenographers 做的功能说明（fingers capture vs minds barely evaluate）。',
          explanation: '作者用速记员打比方，正是为了说明逐字盲打虽然字字不漏，大脑却几乎没有深度评估逻辑，选 C。'
        },
        {
          id: 'R5_t2_3',
          num: 3,
          type: 'checkbox',
          prompt: 'Choose TWO letters, A–E. Which TWO conclusions are supported by Paragraphs B and C?',
          options: [
            'A. The slower pace of handwriting encourages active summarising and mental rephrasing.',
            'B. Digital tablets automatically block deep comprehension regardless of how they are used.',
            'C. It is the cognitive act of summarising—not paper material itself—that drives better learning.',
            'D. Copying lecture slides word for word by hand produces the strongest memory gains.',
            'E. Universities have begun banning laptops from all undergraduate classes.'
          ],
          answer: ['A', 'C'],
          evidenceSentenceIds: ['R5_t2_s4', 'R5_t2_s6'],
          paraphrasePair: ['too slow to keep pace ... forced to listen selectively, distil ... reframe in their own words; caution against romanticising paper itself ... comparable gains when they summarise', 'slower pace encourages active summarising; cognitive act of summarising—not paper material itself'],
          trapType: '多选反极端化排雷（排掉 B 的 automatically 和 D 的反向抄写）',
          hint: 'B 段讲“写得慢逼你提炼改写”，C 段提醒“功臣不是纸张本身，而是主动总结”！',
          explanation: 'B 段第 2 句对应 A（手写速度慢迫使主动提炼改写）；C 段指出用平板手写笔做总结同样有效、手写照抄则失效，说明关键在总结这一认知动作而非纸张本身（对应 C）。'
        }
      ]
    },

    extraExaminerChallenge: {
      prompt: '【考官出题反推 · Passage 3 单选】原文写："While carbon-offset markets have funded some genuinely valuable peatland restoration projects, inconsistent accounting rules mean that buyers frequently pay for forest protection that would have occurred anyway." 如果考官出单选题 "What is the writer’s view of carbon-offset markets?"，最地道的高分正确选项一定是哪一个？',
      options: [
        'A. They have completely failed to support any worthwhile environmental initiatives.',
        'B. They have produced some real ecological gains, yet weak oversight often leads to questionable spending.',
        'C. They should immediately replace all direct industrial emission cuts.'
      ],
      correctIndex: 1,
      explanation: 'A 犯了“极端全盘否定”病理（漏了原文 While funded some genuinely valuable projects）；C 是原文未提的极端政策脑补；只有 B 完整保留了学术文章“既承认局部真实成效，又指出监管漏洞导致无效支出”的温和平衡立场！'
    }
  },

  /* ============================================================================
   * R6 · 人名与特征配对（Matching Features）
   * ========================================================================== */
  R6: {
    deepConcepts: [
      {
        id: 'R6_c1',
        title: '全篇大写人名 / 年代“反向圈扫法”',
        badge: '提速 200%',
        explanation: '人名/理论/时期配对题是**乱序出题**，千万别拿着题干 1 去通读全文、再拿题干 2 从头读一遍！反过来做才是最快的：**先看选项池里的 4–5 个人名（或朝代/地点），用肉眼扫读全篇大写首字母，一次性把所有人名在文章中出现的所有位置标上 A / B / C / D**。圈完你会发现，整篇文章瞬间被切成了几块小豆腐，定位时间直接归零！',
        realExamples: [
          {
            passage: '名单：A. Elena Morales / B. David Okafor / C. Mei-Ling Zhou / D. Henrik Lind。用 25 秒纯视觉扫大写姓氏。',
            question: '扫读后在草稿或页边记下：A(段A+段D)、B(段B)、C(段C)、D(段C+段D)。',
            verdict: '接下来直接按人名逐个“点名清账”，读完 B 在段 B 的 2 句话，扫一眼 5 个题干就能瞬间领走属于 B 的题目！'
          },
          {
            passage: '注意姓氏缩略规则：原文第一次写 "Professor David Okafor"，后文二次出场通常只写姓氏 "Okafor" 或 "Okafor’s team"！',
            question: '只扫 David 会漏掉什么？',
            verdict: '扫人名必须永远扫**姓氏（Last Name）**！因为后文 90% 只出现姓氏，扫名（First Name）会直接漏掉后半篇的二次出场！'
          }
        ],
        microDrill: {
          q: '做人名观点配对题时，最高效的读题与定位顺序是？',
          options: [
            'A. 读第 1 题题干 → 全文找一遍；读第 2 题题干 → 全文再找一遍',
            'B. 先用选项里的“姓氏”扫读全文标出每个人的所有出场点 → 逐人精读其观点 → 反向去题干列表里认领对应句子',
            'C. 凭人名国籍猜测谁可能讲哪个观点'
          ],
          answerIndex: 1,
          why: '“以人找题”而非“以题找人”，能让你只把全文关键句读一遍就彻底清空 5 道配对题，同时大幅减少遗漏！'
        }
      },
      {
        id: 'R6_c2',
        title: '“先杀独苗学者”极速缩圈术',
        badge: '实战奇招',
        explanation: '圈完所有人名出场次数后，你会发现通常有 1–2 个学者全文**只出现 1 次**（“独苗学者”），而另有 1 个主角学者出现了 3–4 次。**永远先读只出现 1 次的独苗学者！**因为他的全部观点都集中在短短 1–2 句话里，信息最纯粹、零干扰，配完直接划掉已确定的题目（若无 NB 还能顺手排除该人），给后面复杂学者极大减负！',
        realExamples: [
          {
            passage: '圈扫统计：A 出现 3 次，B 出现 1 次（仅 C 段第 2 句），C 出现 2 次，D 出现 1 次（仅 B 段第 3 句）。',
            question: '最聪明的解题先后顺序是？',
            verdict: '先杀 B 和 D（各只需读 2 句，30 秒稳拿 2 题）→ 再读 C → 最后集中火力啃主角 A！'
          },
          {
            passage: '独苗学者 Dr. Rao 仅在段 C 说了一句："Rao doubts that satellite imaging can replace on-the-ground soil sampling."',
            question: '扫一眼题干：Q4 "expresses scepticism that remote technology will make fieldwork obsolete"。',
            verdict: '10 秒稳准狠秒杀 Q4 = Rao！根本不用在 4 个学者里纠结徘徊。'
          }
        ],
        microDrill: {
          q: '为什么“先做只出场一次的独苗学者”比“先做全文出场四次的核心学者”正确率高得多？',
          options: [
            'A. 因为独苗学者永远不会是正确答案',
            'B. 因为独苗学者的观点高度集中在 1–2 句里，无需跨段拼接、极易一眼锁死对应题干，并顺带缩小剩余题目的范围',
            'C. 因为考官总把独苗学者放在第 1 题'
          ],
          answerIndex: 1,
          why: '先易后难、由点破面！把信息最集中的独苗学者先收割掉，剩余高难题目池立刻变小一半，心态和速度双赢。'
        }
      },
      {
        id: 'R6_c3',
        title: '引述嵌套 8 大句式“劈分法”（绝不张冠李戴）',
        badge: '高难核心',
        explanation: 'Passage 3 人名题最阴险的杀招就是“一句话里塞进两个人名（张三评李四）”！只要没劈清主语归属，就会把 A 的观点硬安在 B 头上。牢记这 8 大嵌套句式劈分规则：① `Unlike A, who argued X, B contends Y`（X 归 A，Y 归 B）；② `Challenging / Refuting A’s claim that X, B notes Y`（X 是 A 的旧说，B 反对 X 并提出 Y）；③ `Citing / Drawing on A’s finding of X, B warns Y`（X 源自 A，警告 Y 归 B）；④ `B echoes / corroborates A’s view that X`（两人共享 X，但若题干问“谁率先/赞同”要看动词）；⑤ `While A focuses on X, B emphasises Y`；⑥ `As B observed in a review of A’s work, ...`（评论归 B）；⑦ `Contrary to A’s assumption, ...`（assumption 归 A）；⑧ `A’s model was later revised by B to include Y`（原模型归 A，新增 Y 归 B）。',
        realExamples: [
          {
            passage: '原文："Dismissing Alvarez’s hypothesis that volcanic ash triggered the famine, Nakamura points to tax ledgers showing grain exports doubled that winter."',
            question: '题干：attributes the food shortage to volcanic eruptions rather than trade policy → 归 Alvarez 还是 Nakamura？',
            verdict: '归 Alvarez！虽然句子主语是 Nakamura，但 volcanic ash triggered the famine 是被 Nakamura 驳斥（Dismissing）的 Alvarez 的假说！'
          },
          {
            passage: '原文："Building on Chen’s discovery of micro-fractures in ancient bronze, Kovacs argues that workshops deliberately recycled scrap metal during wartime."',
            question: '题干：suggests wartime supply pressures led metalworkers to reuse old alloys → 归谁？',
            verdict: '归 Kovacs！Chen 发现的是 micro-fractures（微裂纹），而“战时刻意回收废金属”的推论（argues that）属于主句主语 Kovacs！'
          }
        ],
        microDrill: {
          q: '原文："Unlike Morales, who views prolonged drought as the primary trigger of urban abandonment, Okafor contends that fractured river-trade networks crippled inland cities even before rainfall declined." 问："believes disruptions to commerce damaged cities prior to severe dry spells" 属于谁？',
          options: [
            'A. Morales（因为他在句首出现）',
            'B. Okafor（劈分 Unlike 从句后，主句 Okafor contends 才是“贸易中断早于干旱摧毁城市”的主张者）',
            'C. 两人共同主张'
          ],
          answerIndex: 1,
          why: 'Unlike A, who..., B contends... 是最经典的“劈分双人句”：从句属于 Morales（干旱主因），主句属于 Okafor（贸易网络断裂早于降水减少），精准锁定 Okafor！'
        }
      },
      {
        id: 'R6_c4',
        title: '代词延续句（He / She adds / They note）防漏读警报',
        badge: '救命细节',
        explanation: '很多考生圈到人名后，只把**包含人名的那 1 句话**读完就走了，结果惨丢一半分数！在学术新闻体里，学者名字所在的第一句往往只交代身份背景（"Dr. Lin, an anthropologist at Zurich, studied twelve villages."），真正出题的核心观点藏在紧跟其后的 **第 2 句甚至第 3 句**里，以 `She adds that...`、`He cautions that...`、`Her team further found...`、`They argue...` 或直接引号 `"..."` 延续！',
        realExamples: [
          {
            passage: '原文："Historian Clara Novak spent six years cataloguing Venetian ship logs. She concludes that timber shortages—not Ottoman naval raids—forced shipyards to shrink vessel sizes."',
            question: '只读含 Clara Novak 的第一句能做出题吗？',
            verdict: '完全做不出！第一句只是背景介绍，真正的核心观点藏在下一句 She concludes that... 里！'
          },
          {
            passage: '原文："Economist Tarek Mansour analysed payroll data from forty Nordic firms. ‘Without transparent promotion benchmarks,’ he warns, ‘shorter workweeks simply push unpaid overtime onto junior staff.’"',
            question: '考点落点在哪？',
            verdict: '藏在后一句引号 + he warns 里！只要后面句子主语仍是 he/she/they 或同一引号延续，必须一字不漏读到换话题为止！'
          }
        ],
        microDrill: {
          q: '圈扫到人名 "Professor Kenji Sato" 出现在 C 段第 1 句。读完后应该停在什么位置才安全？',
          options: [
            'A. 读完第 1 句的句号就立刻停下',
            'B. 一直顺读下去，包括紧跟其后的 "He notes..."、"His findings suggest..."、"‘...’ he adds" 等所有代词/引号延续句，直到换下一个研究主体或段落结束',
            'C. 只读引号里的单词，跳过引号外的转述句'
          ],
          answerIndex: 1,
          why: '英语讲究避免重复人名，所以学者真正值钱的观点经常由紧跟的代词句（He/She/They/His team）承载，停在第一句句号等于主动放弃真考点！'
        }
      },
      {
        id: 'R6_c5',
        title: '“二次出场人名”全篇拉网防漏术',
        badge: '高分防翻车',
        explanation: '人名配对最高频的翻车事故是：**某学者在 B 段刚露过一次脸，你在 B 段没匹配上题干，以为他结束了；殊不知他在 E 段结尾突然又冒出来发表了关键反驳！**尤其当题干带 `NB You may use any letter more than once` 时，被复选两次的学者有极大概率分别在文章前半段和后半段“梅开二度”。所以第一步圈扫大写姓氏时，**必须从第一行一直扫到文章最后一个句号**！',
        realExamples: [
          {
            passage: 'B 段："Dr. Ingrid Solberg first measured cave stalagmites in Yucatan." ... D 段末尾："Solberg nevertheless cautions that rainfall averages hide extreme multi-year dry spells."',
            question: '若考生只在 B 段圈了 Solberg 就收手，会错过什么？',
            verdict: '彻底错过 D 段末尾的“均值掩盖极端多年干旱”考点！拉网扫到底才能把 B 段和 D 段的 Solberg 拼成完整档案。'
          },
          {
            passage: '历史时期配对中："Renaissance cartographers" 在 A 段提了一次，又在 C 段末尾拿来与现代 GPS 对比了一次。',
            question: '如何避免漏掉 C 段的二次出场？',
            verdict: '凡选项池里的目标（人名/年代/流派），全部通篇拉网标字母，把散落各段的同一字母合并成一张“人物档案卡片”！'
          }
        ],
        microDrill: {
          q: '你在做一道带 NB 提示的人名配对题，已经在 A 段找到学者 A 并成功配出了第 2 题。做到第 5 题时发现 B、C、D 三个学者都不对。此时你最应该做什么？',
          options: [
            'A. 随便在 B、C、D 里蒙一个，因为 A 已经选过了',
            'B. 立刻重新全篇快速扫读学者 A 的姓氏（以及文章后半段），检查 A 是否在后文有“二次出场”或被遗漏的延续句！',
            'C. 怀疑题目印错了'
          ],
          answerIndex: 1,
          why: '有 NB 提示意味着必然有人选两次，而考官最喜欢把同一学者的两道题分别藏在文章前段和后段的两次出场里！'
        }
      }
    ],

    bandClinic: [
      {
        scenario: '掉进“张三评李四”嵌套引述陷阱，把观点安错人头',
        passageExcerpt: 'While archaeologist Mateo Silva famously blamed Maya urban decline on soil exhaustion from intensive maize farming, geochemist Nadia Vance argues that sediment cores point instead to a cascade of severe droughts.',
        question: 'Match statement: "proposes that repeated agricultural cultivation depleted local farmland."',
        band55Mistake: '匆忙扫到 soil exhaustion + Nadia Vance 同在一个长句里，没分清 While 从句主语和主句主语，直接把这题错配给了 Nadia Vance！',
        band85Process: '一刀劈开 While 从句：[Mateo Silva → blamed decline on soil exhaustion from maize farming] vs [Nadia Vance → sediment cores point to severe droughts] → 农耕耗尽地力 100% 归属 Mateo Silva！',
        keyDiff: '5.5 分看见同一句里有人名就乱连线；8.5 分遇双人同句先拿笔劈分从句与主句归属。'
      },
      {
        scenario: '漏读人名后的代词延续句（He/She adds...）导致无解',
        passageExcerpt: 'Behavioural economist Jonah Becker conducted trust games across fifteen rural cooperatives. He observed that small public fines worked only when villagers already viewed local leaders as impartial; otherwise, penalties sparked resentment and lowered cooperation.',
        question: 'Match statement: "found that official punishments can backfire if authorities lack community trust."',
        band55Mistake: '看到 Jonah Becker 只读了第一句（在 15 个合作社做信任博弈），心想“根本没提惩罚适得其反啊”，转身去别的学者那里死找无果。',
        band85Process: '自动延续阅读紧跟的 He observed that... 句：penalties sparked resentment and lowered cooperation（惩罚适得其反）+ only when leaders viewed as impartial（前提是当局受信任）→ 瞬间锁定 Jonah Becker！',
        keyDiff: '5.5 分遇句号就刹车；8.5 分默认学者名后紧跟的 He/She/They 句才是真正考场！'
      },
      {
        scenario: '漏扫后文“二次出场人名”，错过 NB 复选得分点',
        passageExcerpt: 'Para A: Historian Clara Novak initially documented how maritime chronometers cut Pacific voyage times. ... Para D: Yet Novak reminds modern readers that mechanical clocks remained so costly that smaller merchant fleets still navigated largely by lunar tables until the 1840s.',
        question: 'Match statement: "points out that high prices delayed widespread adoption of accurate sea clocks among smaller ships."',
        band55Mistake: '只在 A 段圈到了 Clara Novak（写缩短航程），没往后扫 D 段里的孤立姓氏 Novak，导致找不到“高价阻碍普及”是谁说的。',
        band85Process: '第一步拉网扫**姓氏 Novak**，同时标出 A 段和 D 段两处出场 → 读 D 段 Yet Novak reminds... 发现 costly + smaller merchant fleets still used lunar tables → 稳稳双杀！',
        keyDiff: '5.5 分扫全名且见一次就停；8.5 分只扫姓氏、通篇拉网不留死角。'
      }
    ],

    sentenceDissector: [
      {
        fullSentence: 'Unlike earlier Mayanists who treated the ninth-century abandonment of southern lowland cities as a sudden ecological apocalypse, epigrapher Tomas Herrera argues that carved royal monuments record decades of escalating dynastic warfare that gradually starved regional trade.',
        chunks: [
          { text: 'Unlike earlier Mayanists who treated the ninth-century abandonment of southern lowland cities as a sudden ecological apocalypse,', role: 'pivot', label: '劈分旧派观点（生态剧变论，非 Herrera 主张）' },
          { text: 'epigrapher Tomas Herrera', role: 'subject', label: '主句核心学者主语' },
          { text: 'argues that', role: 'verb', label: '观点引导动词' },
          { text: 'carved royal monuments record decades of escalating dynastic warfare', role: 'target', label: '考点落点（石碑铭文记载数十年王朝混战）' },
          { text: 'that gradually starved regional trade.', role: 'modifier', label: '结果定语（逐步窒息区域贸易）' }
        ],
        plainChinese: '与早期把九世纪南部低地城市废弃看作突发生态灾难的玛雅学者不同，碑铭学家托马斯·埃雷拉主张，雕刻的王室石碑记录了数十年不断升级的王朝混战，正是战争逐步窒息了区域贸易。',
        examPoint: '人名配对顶级双人/流派劈分句：若题干写 "views political conflict documented in stone inscriptions as a slow drain on commerce" 必选 Herrera；若写 "sudden ecological catastrophe" 则是被 Unlike 剥离的旧派观点！'
      },
      {
        fullSentence: 'Building on Henrich’s cross-cultural bargaining experiments while questioning his reliance on formal legal institutions, anthropologist Amara Mensah contends that everyday gossip and informal reputation networks sustain fairness just as powerfully in stateless societies.',
        chunks: [
          { text: 'Building on Henrich’s cross-cultural bargaining experiments', role: 'modifier', label: '承接前人成果（跨文化议价实验归 Henrich）' },
          { text: 'while questioning his reliance on formal legal institutions,', role: 'pivot', label: '批评分歧点（Henrich 强调正式法律机制）' },
          { text: 'anthropologist Amara Mensah', role: 'subject', label: '主句核心学者主语' },
          { text: 'contends that', role: 'verb', label: '主张谓语' },
          { text: 'everyday gossip and informal reputation networks sustain fairness just as powerfully in stateless societies.', role: 'target', label: '考点落点（日常八卦与非正式声誉网络归 Mensah）' }
        ],
        plainChinese: '人类学家阿玛拉·门萨在亨里奇跨文化议价实验的基础上，质疑他对正式法律制度的依赖，主张在无国家形态社会中，日常八卦与非正式声誉网络同样强有力地维系着公平。',
        examPoint: '一句话同时考两名学者的终极嵌套句！劈清三个归属：① 跨文化议价实验 + 侧重正式法律制度 = Henrich；② 质疑正式制度依赖 + 推崇日常流言/声誉网络维系公平 = Mensah。'
      }
    ],

    extraPracticeSets: [
      {
        setId: 'R6_B',
        setLabel: 'Set B · 进阶实战',
        difficultyBadge: '进阶 7.0',
        title: 'Rethinking the Decline of the Classic Maya',
        topic: '考古与古气候学 · Archaeology & Palaeoclimatology',
        timeMinutes: 8,
        instruction: 'Look at the following statements (Questions 1–5) and the list of researchers below (A–D). Match each statement with the correct researcher. NB: You may use any letter more than once.',
        wordBankTitle: '研究人员名单 List of Researchers (A–D)',
        wordBank: [
          { key: 'A', text: 'Dr. Nadia Vance' },
          { key: 'B', text: 'Professor Mateo Silva' },
          { key: 'C', text: 'Dr. Tomas Herrera' },
          { key: 'D', text: 'Dr. Linnea Holm' }
        ],
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R6_pB_s1', text: 'Between roughly 800 and 950 CE, dozens of monumental Maya city-states across the southern lowlands of Guatemala and Belize fell silent, their limestone temples swallowed by rainforest.' },
              { id: 'R6_pB_s2', text: 'For decades, textbooks framed this episode as a mysterious overnight disappearance, yet modern multidisciplinary teams emphasise that the Maya people never vanished—only a specific political system of divine kingship collapsed.' },
              { id: 'R6_pB_s3', text: 'Geochemist Dr. Nadia Vance sparked renewed debate after drilling mineral layers from stalagmites in Belizean caves, uncovering chemical signatures of multiple multi-year droughts coinciding closely with the final dated palace monuments.' }
            ]
          },
          {
            label: 'B',
            sentences: [
              { id: 'R6_pB_s4', text: 'While acknowledging Vance’s climate record, soil scientist Professor Mateo Silva warns against treating rainfall deficits as a standalone explanation.' },
              { id: 'R6_pB_s5', text: 'Analysing pollen trapped in ancient lake beds, he found that centuries of clearing hillside forests for intensive maize fields had stripped away thin tropical topsoil and lowered local humidity long before the driest decades arrived.' },
              { id: 'R6_pB_s6', text: 'In his view, deforestation left urban food supplies so brittle that even moderate dry spells could trigger famine.' }
            ]
          },
          {
            label: 'C',
            sentences: [
              { id: 'R6_pB_s7', text: 'Epigrapher Dr. Tomas Herrera approaches the puzzle through hieroglyphic stone stelae rather than mud cores.' },
              { id: 'R6_pB_s8', text: 'Unlike earlier scholars who imagined Classic Maya rulers as peaceful stargazers, Herrera documents an accelerating spiral of rival royal raids, captive-taking, and broken alliances across the eighth century.' },
              { id: 'R6_pB_s9', text: 'He notes that as kings diverted scarce labour from canal repair into defensive fortresses and status monuments, commoner families quietly voted with their feet, migrating north toward coastal trading hubs.' }
            ]
          },
          {
            label: 'D',
            sentences: [
              { id: 'R6_pB_s10', text: 'Remote-sensing specialist Dr. Linnea Holm has added another twist by flying airborne lasers over dense canopy in northern Yucatan.' },
              { id: 'R6_pB_s11', text: 'Her maps reveal thriving coastal salt-works and maritime canoe ports that expanded precisely as inland southern kingdoms fractured, proving that commerce shifted from river routes to open-sea networks.' },
              { id: 'R6_pB_s12', text: 'Reassessing her own cave samples alongside these archaeological surveys, Vance now argues that cities with diversified reservoirs and sea-trade ties weathered the dry periods far better than rigid inland courts that depended solely on rain-fed farming.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R6_pB_1',
            num: 1,
            type: 'select',
            prompt: 'discovered laser-mapped evidence that coastal economic centres prospered during the very period when inland kingdoms declined',
            options: ['A', 'B', 'C', 'D'],
            answer: 'D',
            evidenceSentenceIds: ['R6_pB_s10', 'R6_pB_s11'],
            paraphrasePair: ['flying airborne lasers ... Her maps reveal thriving coastal salt-works and maritime canoe ports that expanded precisely as inland southern kingdoms fractured', 'laser-mapped evidence that coastal economic centres prospered ... when inland kingdoms declined'],
            trapType: '独苗学者速杀（Dr. Linnea Holm 全文仅在 D 段出场 1 次 + Her maps 延续句）',
            hint: '先杀独苗学者！找全文只出现 1 次的遥感专家，别忘了顺读紧跟的 Her maps reveal... 句。',
            explanation: 'D 段独苗学者 Dr. Linnea Holm 用机载激光测绘发现，就在南部内陆王国瓦解之际，沿海盐场和独木舟贸易港反而蓬勃扩张，直接锁定 D。'
          },
          {
            id: 'R6_pB_2',
            num: 2,
            type: 'select',
            prompt: 'used cave mineral formations to link several extended dry spells to the end of monumental building',
            options: ['A', 'B', 'C', 'D'],
            answer: 'A',
            evidenceSentenceIds: ['R6_pB_s3'],
            paraphrasePair: ['drilling mineral layers from stalagmites in Belizean caves, uncovering chemical signatures of multiple multi-year droughts coinciding closely with the final dated palace monuments', 'cave mineral formations to link several extended dry spells to the end of monumental building'],
            trapType: '具体器物同替（stalagmites in caves = cave mineral formations）',
            hint: '定位 A 段末句，谁钻取了伯利兹洞穴石笋矿物层？',
            explanation: 'A 段第 3 句写地球化学家 Dr. Nadia Vance 钻取洞穴石笋矿物层，发现多次跨年干旱与最后一批纪年宫殿纪念碑时间吻合，选 A。'
          },
          {
            id: 'R6_pB_3',
            num: 3,
            type: 'select',
            prompt: 'suggests that long-term forest clearance had already weakened regional agriculture before peak droughts struck',
            options: ['A', 'B', 'C', 'D'],
            answer: 'B',
            evidenceSentenceIds: ['R6_pB_s5', 'R6_pB_s6'],
            paraphrasePair: ['centuries of clearing hillside forests ... stripped away thin tropical topsoil ... long before the driest decades arrived ... left urban food supplies so brittle', 'long-term forest clearance had already weakened regional agriculture before peak droughts struck'],
            trapType: '代词延续句定位（B 段第 2–3 句 he found / In his view）',
            hint: '看 B 段 Mateo Silva 名字后紧跟的 he found 和 In his view 两句！',
            explanation: 'B 段土壤学家 Professor Mateo Silva 通过湖底花粉证实，数百年砍伐坡地森林种植玉米早已耗损表土、让粮食供应极其脆弱，早于最干旱几十年到来。选 B。'
          },
          {
            id: 'R6_pB_4',
            num: 4,
            type: 'select',
            prompt: 'points out that ordinary residents abandoned inland states after rulers prioritised warfare and prestige projects over infrastructure',
            options: ['A', 'B', 'C', 'D'],
            answer: 'C',
            evidenceSentenceIds: ['R6_pB_s8', 'R6_pB_s9'],
            paraphrasePair: ['diverted scarce labour from canal repair into defensive fortresses and status monuments, commoner families quietly voted with their feet', 'ordinary residents abandoned ... prioritised warfare and prestige projects over infrastructure'],
            trapType: '代词延续句 + 习语解码（voted with their feet = 用脚投票/举家迁离）',
            hint: '精读 C 段 Dr. Tomas Herrera 之后的 He notes that... 句。',
            explanation: 'C 段末句 He notes that... 指出国王把劳动力从运河修缮挪去建防御工事和面子工程，导致平民家庭纷纷“用脚投票”北迁，归属 Dr. Tomas Herrera，选 C。'
          },
          {
            id: 'R6_pB_5',
            num: 5,
            type: 'select',
            prompt: 'concludes that communities combining varied water storage with maritime trade coped better with climate stress than isolated farming courts',
            options: ['A', 'B', 'C', 'D'],
            answer: 'A',
            evidenceSentenceIds: ['R6_pB_s12'],
            paraphrasePair: ['Vance now argues that cities with diversified reservoirs and sea-trade ties weathered the dry periods far better than rigid inland courts', 'combining varied water storage with maritime trade coped better with climate stress'],
            trapType: '二次出场人名定位 + NB 复选（Vance 在 D 段尾梅开二度！）',
            hint: '拉网扫到全文最后一句！谁在 D 段结尾重新评估洞穴样本并给出综合结论？',
            explanation: 'D 段末句 Vance 二次出场（仅写姓氏 Vance），指出拥有多元化蓄水池与海贸联系的城市比单纯靠天吃饭的僵化内陆王庭更能扛过干旱。NB 复选 A！'
          }
        ]
      },
      {
        setId: 'R6_C',
        setLabel: 'Set C · Passage 3 高难冲刺',
        difficultyBadge: '高难 8.0',
        title: 'What Really Drives Human Cooperation?',
        topic: '演化心理学与行为经济学 · Evolutionary Sociology',
        timeMinutes: 9,
        instruction: 'Look at the following statements (Questions 1–5) and the list of theorists below (A–D). Match each statement with the correct theorist. NB: You may use any letter more than once.',
        wordBankTitle: '学者名单 List of Theorists (A–D)',
        wordBank: [
          { key: 'A', text: 'Professor Samuel Osei' },
          { key: 'B', text: 'Dr. Clara Lindberg' },
          { key: 'C', text: 'Professor Kenji Takahashi' },
          { key: 'D', text: 'Dr. Amara Mensah' }
        ],
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R6_pC_s1', text: 'Unlike social insects that cooperate almost exclusively with close genetic relatives, humans routinely share meals, pay taxes, and rescue total strangers across vast anonymous cities.' },
              { id: 'R6_pC_s2', text: 'Evolutionary biologist Professor Samuel Osei explains that our earliest altruistic impulses did grow out of small kin bands, yet human language transformed cooperation by turning private actions into public reputation.' },
              { id: 'R6_pC_s3', text: 'Once group members could gossip about who shirked hunting duties or hoarded meat, helping an unrelated neighbour became a shrewd long-term investment in one’s own social standing.' }
            ]
          },
          {
            label: 'B',
            sentences: [
              { id: 'R6_pC_s4', text: 'Behavioural economist Dr. Clara Lindberg tests this logic in laboratory public-goods games where anonymous players decide how much money to contribute to a shared pool.' },
              { id: 'R6_pC_s5', text: 'Challenging Osei’s confidence that reputation alone keeps free-riders in check, she found that contributions steadily collapse over repeated rounds unless participants are allowed to spend their own tokens to penalise selfish teammates.' },
              { id: 'R6_pC_s6', text: 'Remarkably, players willingly sacrifice personal payoffs to punish cheats even when they know they will never meet those individuals again—a phenomenon Lindberg terms “altruistic punishment”.' }
            ]
          },
          {
            label: 'C',
            sentences: [
              { id: 'R6_pC_s7', text: 'Cross-cultural researcher Professor Kenji Takahashi replicated Lindberg’s punishment games across sixteen societies ranging from Swiss towns to pastoralist villages, uncovering a striking complication.' },
              { id: 'R6_pC_s8', text: 'In communities with weak courts or widespread corruption, selfish players did not reform after being fined; instead, they launched retaliatory “antisocial punishment” against the most generous contributors, dragging group cooperation even lower.' },
              { id: 'R6_pC_s9', text: 'He therefore contends that peer punishment works constructively only where citizens already share trust in impartial civic institutions.' }
            ]
          },
          {
            label: 'D',
            sentences: [
              { id: 'R6_pC_s10', text: 'Anthropologist Dr. Amara Mensah cautions that artificial lab games stripped of kinship and ritual paint an overly bleak portrait of communities lacking formal states.' },
              { id: 'R6_pC_s11', text: 'Drawing on twenty years of fieldwork among West African fishing cooperatives, she demonstrates that shared seasonal festivals, overlapping marriage ties, and collective oath-taking deter cheating without relying on cash fines or written law.' },
              { id: 'R6_pC_s12', text: 'In a recent joint commentary, Osei acknowledged Mensah’s critique, conceding that laboratory models often underestimate how cultural storytelling binds large groups together when economic incentives weaken.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R6_pC_1',
            num: 1,
            type: 'select',
            prompt: 'observed that people will accept personal financial losses to sanction uncooperative strangers even in one-off encounters',
            options: ['A', 'B', 'C', 'D'],
            answer: 'B',
            evidenceSentenceIds: ['R6_pC_s6'],
            paraphrasePair: ['willingly sacrifice personal payoffs to punish cheats even when they know they will never meet those individuals again', 'accept personal financial losses to sanction uncooperative strangers even in one-off encounters'],
            trapType: '跨句嵌套劈分（B 段虽提 Osei，但 altruistic punishment 归属 Lindberg）',
            hint: '定位 B 段末句，看谁命名并发现了玩家宁愿自损筹码也要惩罚一次性陌生作弊者。',
            explanation: 'B 段第 3 句指出参与者宁可牺牲个人收益也要惩罚永不再见的作弊者，Lindberg 将其命名为“利他惩罚”，选 B。'
          },
          {
            id: 'R6_pC_2',
            num: 2,
            type: 'select',
            prompt: 'argues that spoken language enabled non-relatives to cooperate by making individual generosity visible to the wider group',
            options: ['A', 'B', 'C', 'D'],
            answer: 'A',
            evidenceSentenceIds: ['R6_pC_s2', 'R6_pC_s3'],
            paraphrasePair: ['human language transformed cooperation by turning private actions into public reputation ... gossip ... helping an unrelated neighbour', 'spoken language enabled non-relatives to cooperate by making individual generosity visible'],
            trapType: 'A 段核心论点 + 延续句整合',
            hint: '定位 A 段第 2–3 句，看谁把人类语言/议论与公共声誉、非亲属互助挂钩。',
            explanation: 'A 段 Professor Samuel Osei 提出，人类语言把私下举动转化为公共声誉，使帮助陌生邻居成为对社会声望的明智投资，选 A。'
          },
          {
            id: 'R6_pC_3',
            num: 3,
            type: 'select',
            prompt: 'found that allowing peers to fine one another can actually worsen group selfishness in places where public institutions are distrusted',
            options: ['A', 'B', 'C', 'D'],
            answer: 'C',
            evidenceSentenceIds: ['R6_pC_s7', 'R6_pC_s8', 'R6_pC_s9'],
            paraphrasePair: ['In communities with weak courts ... retaliatory “antisocial punishment” ... dragging group cooperation even lower', 'allowing peers to fine one another can actually worsen group selfishness where public institutions are distrusted'],
            trapType: '嵌套劈分（虽复制 Lindberg 实验，但反社会报复惩罚的发现归 Takahashi）',
            hint: '注意 C 段开头虽然出现了 Lindberg’s punishment games，但发现报复性惩罚的是谁？别忘了读 He therefore contends 句！',
            explanation: 'C 段 Professor Kenji Takahashi 跨 16 个社会复制实验后发现，在司法薄弱或腐败社区，罚款反引发自私者报复慷慨者（反社会惩罚），拉低合作水平。选 C。'
          },
          {
            id: 'R6_pC_4',
            num: 4,
            type: 'select',
            prompt: 'maintains that shared ceremonies and social bonds can uphold group honesty effectively without formal legal penalties',
            options: ['A', 'B', 'C', 'D'],
            answer: 'D',
            evidenceSentenceIds: ['R6_pC_s10', 'R6_pC_s11'],
            paraphrasePair: ['shared seasonal festivals, overlapping marriage ties, and collective oath-taking deter cheating without relying on cash fines or written law', 'shared ceremonies and social bonds can uphold group honesty without formal legal penalties'],
            trapType: '独苗学者 + she demonstrates 延续句',
            hint: '定位 D 段西非渔民合作社的田野调查学者，读完她的 she demonstrates 句。',
            explanation: 'D 段人类学家 Dr. Amara Mensah 用 20 年西非田野证据表明，季节性节庆、联姻纽带与集体宣誓无需现金罚款或成文法就能震慑作弊，选 D。'
          },
          {
            id: 'R6_pC_5',
            num: 5,
            type: 'select',
            prompt: 'admitted that controlled experimental studies often overlook the unifying power of shared narratives during hard economic times',
            options: ['A', 'B', 'C', 'D'],
            answer: 'A',
            evidenceSentenceIds: ['R6_pC_s12'],
            paraphrasePair: ['Osei acknowledged Mensah’s critique, conceding that laboratory models often underestimate how cultural storytelling binds large groups together when economic incentives weaken', 'admitted that controlled experimental studies often overlook the unifying power of shared narratives'],
            trapType: '二次出场 + 双人嵌套劈分（Osei acknowledged Mensah’s critique → 承认者是 Osei！）',
            hint: '高难绝杀！盯死 D 段最后一句的主语和动词：谁 acknowledged 并 conceding 了实验室模型的不足？',
            explanation: 'D 段末句 Osei 二次出场，明确用 Osei acknowledged ... conceding that（承认）实验室模型低估了文化叙事（shared narratives = cultural storytelling）在经济激励减弱时的凝聚力！虽然句中提到 Mensah，但“做出承认（admitted）”的主体是 Osei，NB 复选 A！'
          }
        ]
      }
    ],

    extraTransferMini: {
      title: 'From Sundials to Atomic Clocks: Three Revolutions in Timekeeping',
      topic: '跨学科迁移 · 科技计量史（历史时期配对）',
      instruction: '人名配对方法 100% 迁移到“历史时期/技术流派配对”！将以下 3 条特征匹配到对应的计时阶段（A–C）。',
      wordBankTitle: '计时发展阶段 List of Timekeeping Eras (A–C)',
      wordBank: [
        { key: 'A', text: 'Ancient Water Clocks' },
        { key: 'B', text: 'Eighteenth-Century Marine Chronometers' },
        { key: 'C', text: 'Modern Atomic Oscillators' }
      ],
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R6_t2_s1', text: 'Long before mechanical gears appeared, Egyptian and Greek engineers measured night-time hours using clepsydras—stone vessels that tracked time by letting water drip steadily through a narrow outlet.' },
            { id: 'R6_t2_s2', text: 'Although clepsydras solved the sundial’s dependence on daylight, winter cold thickened the flowing water and altered its rate, forcing artisans to invent conical basins and floating gauges to compensate.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R6_t2_s3', text: 'For centuries, oceanic ships could judge latitude from the sun yet risked wrecking on uncharted reefs because pendulum clocks went wildly erratic on pitching decks.' },
            { id: 'R6_t2_s4', text: 'Self-taught English carpenter John Harrison broke this deadlock in the 1760s with a compact marine chronometer employing bimetallic springs that resisted temperature swings and ocean motion, finally enabling navigators to calculate east–west longitude reliably.' }
          ]
        },
        {
          label: 'C',
          sentences: [
            { id: 'R6_t2_s5', text: 'Today, global navigation satellites and financial clearinghouses depend on atomic oscillators that count billions of microwave vibrations per second inside caesium or strontium atoms.' },
            { id: 'R6_t2_s6', text: 'So staggering is their stability that the latest optical lattice clocks would lose barely a single second over the entire age of the universe—a precision essential for synchronising GPS signals down to a few centimetres.' }
          ]
        }
      ],
      questions: [
        {
          id: 'R6_t2_1',
          num: 1,
          type: 'select',
          prompt: 'resolved a life-threatening navigational hazard by maintaining accuracy despite rocking vessels and changing climates',
          options: ['A', 'B', 'C'],
          answer: 'B',
          evidenceSentenceIds: ['R6_t2_s3', 'R6_t2_s4'],
          paraphrasePair: ['risked wrecking on uncharted reefs ... resisted temperature swings and ocean motion, finally enabling navigators to calculate east–west longitude', 'resolved a life-threatening navigational hazard ... despite rocking vessels and changing climates'],
          trapType: '跨两句整合（问题句 + 解决方案句）',
          hint: '找哪一阶段克服了船体颠簸与温差、解决了海上测经度防触礁的生死难题。',
          explanation: 'B 段写 18 世纪航海天文钟用双金属游丝抵抗温差与海浪颠簸，攻克经度测算避免触礁沉船，选 B。'
        },
        {
          id: 'R6_t2_2',
          num: 2,
          type: 'select',
          prompt: 'could operate after sunset unlike earlier shadow-based devices, though chilly weather disrupted its flow speed',
          options: ['A', 'B', 'C'],
          answer: 'A',
          evidenceSentenceIds: ['R6_t2_s1', 'R6_t2_s2'],
          paraphrasePair: ['measured night-time hours ... solved the sundial’s dependence on daylight, winter cold thickened the flowing water and altered its rate', 'operate after sunset ... though chilly weather disrupted its flow speed'],
          trapType: '双核对应（夜间可用 + 寒冷减速）',
          hint: '定位 A 段古代滴漏（clepsydras）相比日晷的优势与冬季低温缺陷。',
          explanation: 'A 段指出水钟突破日晷依赖日照的局限、可在夜间计时，但冬季严寒使水流变稠变慢，精准对应 A。'
        },
        {
          id: 'R6_t2_3',
          num: 3,
          type: 'select',
          prompt: 'underpins modern banking transactions and satellite positioning by tracking subatomic frequencies',
          options: ['A', 'B', 'C'],
          answer: 'C',
          evidenceSentenceIds: ['R6_t2_s5', 'R6_t2_s6'],
          paraphrasePair: ['global navigation satellites and financial clearinghouses ... microwave vibrations ... inside caesium or strontium atoms', 'modern banking transactions and satellite positioning by tracking subatomic frequencies'],
          trapType: '高度专业同替（financial clearinghouses = banking transactions）',
          hint: '扫读 C 段现代原子振荡器的两大民用基础设施应用。',
          explanation: 'C 段写现代原子钟通过计数铯/锶原子微波振动，支撑全球导航卫星定位与金融清算所运作，选 C。'
        }
      ]
    },

    extraExaminerChallenge: {
      prompt: '【考官出题反推 · 人名嵌套陷阱】原文写："While echoing Patel’s finding that urban foxes hunt earlier in winter, ecologist Maya Chen disputes his conclusion that street lighting is the main trigger, pointing instead to shifts in rubbish-collection schedules." 如果题干问："believes streetlamps are the primary factor altering winter hunting times of urban foxes"，应该选谁？',
      options: [
        'A. Maya Chen（因为她是整句话的主语，而且和 street lighting 离得近）',
        'B. Patel（Maya Chen 明确 disputes his conclusion，所以“路灯是主因”是 Patel 的结论！）',
        'C. 两个人都认同路灯是主因'
      ],
      correctIndex: 1,
      explanation: '经典“反驳嵌套句”！劈开结构：两者共同认同“冬季提前觅食”（echoing Patel’s finding），但“路灯是主因”是 Patel 的结论（his conclusion），Maya Chen 明确反驳它（disputes）并提出垃圾清运时间才是主因。所以 100% 归属 Patel！'
    }
  },

  /* ============================================================================
   * R7 · 句尾配对与流程图（Matching Sentence Endings & Flow-chart Completion）
   * ========================================================================== */
  R7: {
    deepConcepts: [
      {
        id: 'R7_c1',
        title: '句尾配对“语法 10 大强约束接口”极速筛网',
        badge: '一秒砍半',
        explanation: '句尾配对（Matching Sentence Endings）是全雅思唯一能用“纯语法接口”瞬间淘汰一半错误选项的题型！动笔回原文前，先死盯题干末尾的语法接榫口：① `prevent/stop X from` + **V-ing/名词**；② `enable/allow/fail` + **to do**；③ **单复数主谓一致**（单数主语只配动词三单/was/has）；④ **逗号后 `thereby` / `resulting in` + V-ing**；⑤ **介词 `by / of / with / for`** + 名词/动名词；⑥ **`that` / `whether`** + 完整从句；⑦ **缺主语的完整谓语** vs **已有谓语缺宾语**；⑧ **过去/现在时态一致**；⑨ **分词逻辑主语一致**；⑩ **固定动词搭配**（contribute to / rely on / result from）。先筛语法再查原文，又快又稳！',
        realExamples: [
          {
            passage: '题干末尾："Fermenting freshly harvested cacao pulp prevents the raw seeds from..."',
            question: '选项 A: germinating prematurely inside the wooden box. vs 选项 B: are heated in rotating steel drums.',
            verdict: 'from 后面强制接 V-ing / 名词！选项 B 以 are heated 开头直接语法爆裂秒删，选项 A 语法严丝合缝，再回原文验证即锁定！'
          },
          {
            passage: '题干末尾："High-temperature brine reinjection maintains subterranean reservoir pressure, thereby..."',
            question: '选项 C: reducing the risk of ground subsidence. vs 选项 D: to extract pure lithium crystals.',
            verdict: 'thereby 后强制接现在分词（V-ing）表顺承结果，直接排掉不定式 D，秒锁语法合法的 C 并回文核实！'
          }
        ],
        microDrill: {
          q: '句尾配对题干："Unlike open-air evaporation ponds, direct lithium adsorption enables engineers..." 还没看原文，仅凭语法强约束接口可以直接留下哪类开头的句尾选项？',
          options: [
            'A. 以动词原形不定式 "to + V" 开头的选项（enable sb to do sth）',
            'B. 以连词 "because + 完整句" 开头的选项',
            'C. 以介词短语 "from + V-ing" 开头的选项'
          ],
          answerIndex: 0,
          why: '英语铁律 enable somebody to do something！凡是不以 to + 动词原形开头的句尾，看都不用看就能一刀砍掉！'
        }
      },
      {
        id: 'R7_c2',
        title: '让步与因果“逻辑方向锁”',
        badge: '方向判官',
        explanation: '除了语法接口，题干开头的逻辑连词还给句尾加了一把“方向锁”：若题干以 `Although / Despite / Even though / Whereas` 开头，前半句夸优势，句尾**必须发生方向反转（说局限/代价/例外）**；若题干以 `Because / Since / Given that` 开头，句尾**必须是顺着原因推出来的必然结果**。逻辑方向拧反的选项，就算语法再通顺也必错！',
        realExamples: [
          {
            passage: '题干："Although roasting cacao nibs unlocks deep aromatic flavours, ... "',
            question: '选项 A: overheating them even slightly can introduce harsh burnt bitterness. vs 选项 B: chocolate makers value its rich aroma highly.',
            verdict: '选 A！Although 锁死了转折方向：前半句说好处（释放香气），后半句必须反转出风险/缺点（过烤发苦），B 同向顺承直接违背逻辑锁！'
          },
          {
            passage: '题干："Because recycled glass melts at a lower temperature than raw silica sand, ..."',
            question: '选项 C: adding crushed cullet cuts furnace energy consumption substantially. vs 选项 D: glassmakers refuse to mix recycled shards into green bottles.',
            verdict: '选 C！Because 锁死顺承因果：熔点更低 → 自然推导出“大幅降低熔炉能耗”。'
          }
        ],
        microDrill: {
          q: '题干："Despite its reputation as an environmentally clean extraction method, geothermal lithium recovery..." 按逻辑方向锁，正确句尾最可能表达什么方向？',
          options: [
            'A. 顺着夸它完全零污染、成本极低',
            'B. 反转指出它依然面临现实约束或生态隐忧（如耗用淡水、高腐蚀维护成本或仅限特定地质带）',
            'C. 介绍某位科学家出生在哪一年'
          ],
          answerIndex: 1,
          why: 'Despite（尽管有环保美誉）强制锁定后半句必须“泼冷水”或点出局限性，同向夸奖直接淘汰！'
        }
      },
      {
        id: 'R7_c3',
        title: '警惕“语感丝滑但原文未提”的致命诱饵',
        badge: '高难排雷',
        explanation: '句尾配对题是顺序出题，但考官放的 2–3 个多余干扰句尾绝不是胡编乱造的病句！相反，它们被精心打磨得**语法 100% 合法、逻辑听起来极其符合生活常识**——唯独原文根本没说过，或者把原文另一段的因果张冠李戴过来。铁律：**语法和逻辑只是初筛工具，最终定案必须回到原文定位句核对同义替换！**',
        realExamples: [
          {
            passage: '题干："During extended conching, warm steel rollers knead molten chocolate for up to three days..."',
            question: '干扰句尾 E: so that manufacturers can lower retail prices for supermarkets. vs 正确句尾 B: to drive off volatile acids and coat cocoa particles smoothly in butter.',
            verdict: '选 B！选项 E 语法完美、听起来也像商业常识，但原文写的是“挥发刺激性酸味、让可可脂均匀包裹微粒”，根本没提压低超市售价！'
          },
          {
            passage: '题干："Before brine enters the selective adsorption columns, filters remove suspended silica..."',
            question: '干扰句尾 F: because silica fetches a higher market price than lithium. vs 正确句尾 A: to stop mineral scales from fouling delicate extraction beads.',
            verdict: '选 A！F 语法顺滑却是凭空捏造商业动机；原文明确交代除硅是为了防止结垢堵塞吸附微球！'
          }
        ],
        microDrill: {
          q: '做句尾配对时，你发现选项 D 接在题干后读起来特别顺口、语法零瑕疵，也符合现实常识。你应该怎么做？',
          options: [
            'A. 省时间直接选 D，不用回原文核对了',
            'B. 必须用题干定位词回到原文对应句，确认原文明确表达了选项 D 的含义（哪怕换了同义词），防备“常识丝滑诱饵”',
            'C. 只要读起来顺口就一定是陷阱，立刻排除 D'
          ],
          answerIndex: 1,
          why: '句尾配对最毒的陷阱就是“语法顺 + 常识顺 + 原文压根没写”；只有“语法合法 + 逻辑同向 + 原文同替铁证”三证齐全才能拍板！'
        }
      },
      {
        id: 'R7_c4',
        title: '流程图“时间倒装陷阱”（Prior to / Before / Once）破解术',
        badge: '流程图核心',
        explanation: '做流程图（Flow-chart）或工序图填空时，很多考生以为原文写字顺序就等于流程箭头顺序——大错特错！英文科普文极其喜欢用倒叙句炫技：`Before being roasted, the fermented beans are spread on bamboo mats to dry` 或 `Prior to milling, husks must be blown away`。记住铁律：**流程图箭头永远按“真实物理时间先后”排列，绝不是原文从左到右的字面顺序！**',
        realExamples: [
          {
            passage: '原文："Prior to being crushed inside the furnace hopper, collected glass bottles are sorted optically by colour and stripped of metal caps."',
            question: '流程图：[Step 1: Removed ______ and sorted by colour] → [Step 2: Crushed in hopper]。Step 1 填什么？',
            verdict: 'Prior to A, B happens = 先做 B，再做 A！所以先去金属瓶盖（caps）并按颜色分拣，后粉碎！千万别被句首的 crushed 骗走顺序！'
          },
          {
            passage: '原文："Only after the lithium-depleted brine has cooled inside heat exchangers is it pumped back down deep injection wells."',
            question: '先后顺序是“先回注再冷却”还是“先冷却再回注”？',
            verdict: '先在热交换器冷却（cooled inside heat exchangers），再泵回地下回注井（pumped back）！紧盯 Only after / Once / Having been！'
          }
        ],
        microDrill: {
          q: '原文："Before entering the winnowing machine that blows away papery shells, dried beans pass through a brief high-heat roaster." 按物理时间先后，正确的流程图顺序是？',
          options: [
            'A. 风选去壳（winnowing） → 高温烘烤（roasting）',
            'B. 高温烘烤（roasting） → 风选去壳（winnowing）',
            'C. 两者同时在同一个滚筒里进行'
          ],
          answerIndex: 1,
          why: 'Before entering A, beans pass through B = 在进入风选机之前先过烘烤机 → 所以物理顺序是先烘烤（roasting），再风选去壳（winnowing）！'
        }
      },
      {
        id: 'R7_c5',
        title: '主被动工序转化与“工具 / 材料 / 副产物”填词法',
        badge: '填空稳准狠',
        explanation: '流程图为了简短紧凑，90% 使用**被动语态或省略 be 动词的过去分词短语**（如 `Beans dried on ______`、`Silica removed using ______`），而原文往往用**主动语态**来写（如 `Workers spread beans on wooden trays`、`Chemists employ ceramic filters to trap silica`）。迅速在脑中做“主被动翻面”，并盯紧介词：`by / using / with` 后多填**工具/介质**，`into` 后多填**产物/形态**，`on / inside` 后多填**容器/场所**！',
        realExamples: [
          {
            passage: '原文："Technicians pump hot geothermal fluid through porous beads that capture dissolved lithium ions."',
            question: '流程图（ONE WORD ONLY）："Hot brine passes through porous ______ to trap lithium."',
            verdict: '主动 Technicians pump ... through 转为被动/不及物 passes through → 锁定容器/介质复数名词 beads！'
          },
          {
            passage: '原文："Powerful magnets pull out steel bottle lids before optical sensors separate green, amber, and clear shards."',
            question: '流程图（ONE WORD ONLY）："Steel lids are extracted by ______."',
            verdict: '主动 Powerful magnets pull out lids → 被动 lids are extracted by ______ → 锁定工具复数名词 magnets！'
          }
        ],
        microDrill: {
          q: '原文："Heavy granite rollers grind the roasted nibs into a glossy paste called cocoa liquor." 流程图限填 ONE WORD ONLY："Roasted nibs are ground into a smooth ______." 应填什么？',
          options: [
            'A. rollers（那是研磨工具，应该接在 by 后面而不是 into 后面！）',
            'B. paste（into 后接研磨后的形态产物，glossy 已被 smooth 对应，填单数名词 paste！）',
            'C. cocoa liquor（两个词超过 ONE WORD ONLY 限制，0 分！）'
          ],
          answerIndex: 1,
          why: '盯死介词 into（磨成某种形态产物）+ 冠词 a + 限 1 词：granite rollers 是工具（by），cocoa liquor 超字数，只有单数名词 paste 语法语义字数全满分！'
        }
      }
    ],

    bandClinic: [
      {
        scenario: '无视语法强约束接口，凭关键词眼熟乱搭句尾',
        passageExcerpt: 'To prevent microscopic iron fragments from discolouring clear glass containers, recycling plants pass crushed cullet beneath overhead electromagnetic belts.',
        question: 'Sentence beginning: "Recycling facilities run crushed glass beneath electromagnets to stop tiny metal pieces..." Options: A. from staining transparent new bottles. / B. are separated into green and brown piles.',
        band55Mistake: '看见原文有 crushed cullet 和 separate，没看题干末尾动词 stop ... pieces 需要接 from + V-ing，错看成别的带 separated 的句尾，拼出双谓语病句！',
        band85Process: '先锁语法接口：stop + 宾语 + from + V-ing → 只有 A（from staining transparent new bottles）语法合法；再回原文核对 staining transparent = discolouring clear → 3 秒秒杀 A！',
        keyDiff: '5.5 分忽视动词搭配盲凑原词；8.5 分先卡语法接榫口（stop X from doing），把病句选项提前清场。'
      },
      {
        scenario: '被流程图“Before / Prior to”时间倒装带偏，填错上下步',
        passageExcerpt: 'Before the fermented cacao beans are roasted to release deep chocolate aromas, farmers spread them across raised wooden decks for a week so tropical sunlight can lower their moisture content.',
        question: 'Flow-chart (ONE WORD ONLY): [Step 1: Fermented beans are dried on wooden decks using ______] → [Step 2: Beans are roasted].',
        band55Mistake: '按字面从左到右看到 roasted 在最前面，误以为 Step 1 考烘烤、Step 2 才考晒干，结果乱填 aromas 或 heat！',
        band85Process: '一秒破解倒装句型 Before A happens, B happens = 先 B（在木架上借阳光晒干降水分）→ 再 A（烘烤释放香气）！Step 1 锁定 using ______ = sunlight！',
        keyDiff: '5.5 分按英文从左到右字面顺序对应流程图；8.5 分优先识别时间倒装词重构真实工序轴。'
      },
      {
        scenario: '句尾配对掉进“语感通顺但原文未提”的伪常识坑',
        passageExcerpt: 'Although direct lithium extraction from geothermal brines takes hours rather than the eighteen months needed by open desert evaporation ponds, scaling the technology remains constrained by high maintenance costs caused by corrosive mineral-rich fluids.',
        question: 'Sentence beginning: "Although geothermal lithium extraction operates far faster than desert evaporation ponds, ..." Options: C. it requires far larger tracts of arid farmland to install. / D. harsh corrosive brines still drive up equipment upkeep expenses.',
        band55Mistake: '没仔细核对后半句原文，觉得 C 也有转折意味且提到了 desert / arid，顺手选了 C（其实占地更大的是传统蒸发池，不是地热法！）。',
        band85Process: '先用 Although 锁定转折方向（找地热法的现实局限）→ 回定位句 constrained by 之后：high maintenance costs caused by corrosive fluids → 完美对应 D（harsh corrosive brines drive up upkeep expenses），排掉张冠李戴的 C！',
        keyDiff: '5.5 分只看转折方向不回文核对对象；8.5 分用“方向锁 + 原文同替核验”双重确认。'
      }
    ],

    sentenceDissector: [
      {
        fullSentence: 'Prior to undergoing several days of slow warm agitation in heavy conching troughs, finely milled cocoa liquor retains sharp volatile acids that would render finished dark chocolate unpleasantly sour unless driven off by continuous friction and airflow.',
        chunks: [
          { text: 'Prior to undergoing several days of slow warm agitation in heavy conching troughs,', role: 'pivot', label: '时间倒装前置（在精炼搅拌之前）' },
          { text: 'finely milled cocoa liquor', role: 'subject', label: '核心主语（细磨可可液块）' },
          { text: 'retains', role: 'verb', label: '核心谓语' },
          { text: 'sharp volatile acids that would render finished dark chocolate unpleasantly sour', role: 'target', label: '考点落点（若不挥发会导致发酸的刺激性酸）' },
          { text: 'unless driven off by continuous friction and airflow.', role: 'modifier', label: '条件状语（精炼搅拌的化学作用：摩擦与气流驱酸）' }
        ],
        plainChinese: '在精炼槽中经历数天缓慢温热搅拌之前，细磨后的可可液块仍含有刺鼻的挥发性酸；如果不靠持续摩擦和气流将其驱散，成品黑巧克力就会令人不快地发酸。',
        examPoint: '同时覆盖句尾配对与流程图双考点：① Prior to 提示“先研磨得可可液块，后精炼驱酸”；② 句尾配对常考 "Extended conching is necessary in order to..." → 精准对应 "eliminate harsh acidic compounds through friction and air circulation"。'
      },
      {
        fullSentence: 'Because pumping lithium-depleted geothermal fluid back into deep underground strata preserves natural reservoir pressure while avoiding open surface waste lagoons, direct extraction significantly reduces the freshwater footprint compared with conventional Andean salt-flat mining.',
        chunks: [
          { text: 'Because pumping lithium-depleted geothermal fluid back into deep underground strata', role: 'modifier', label: '原因动名词主语（脱锂卤水回注深层地层）' },
          { text: 'preserves natural reservoir pressure while avoiding open surface waste lagoons,', role: 'pivot', label: '双重技术机制（维持地层压力 + 免建露天废液池）' },
          { text: 'direct extraction', role: 'subject', label: '主句核心主语' },
          { text: 'significantly reduces', role: 'verb', label: '核心谓语' },
          { text: 'the freshwater footprint compared with conventional Andean salt-flat mining.', role: 'target', label: '考点落点（相比传统盐湖法大幅节水）' }
        ],
        plainChinese: '由于将提取完锂的地热卤水回注地下深层既能维持天然储层压力，又能避免建造露天废液池，直接提锂法相比传统安第斯盐湖开采大幅降低了淡水消耗足迹。',
        examPoint: '句尾配对“因果方向锁”范本：题干若以 "Reinjecting processed geothermal brine underground helps direct-extraction plants..." 开头，可直接对接 "maintain subterranean pressure and cut freshwater use compared with salt-flat ponds"！'
      }
    ],

    extraPracticeSets: [
      {
        setId: 'R7_B',
        setLabel: 'Set B · 进阶实战',
        difficultyBadge: '进阶 7.0',
        title: 'How Cacao Beans Become Artisanal Dark Chocolate',
        topic: '食品化学与工艺 · Food Science',
        timeMinutes: 8,
        instruction: 'Questions 1–3: Complete each sentence with the correct ending, A–F, below. Questions 4–5: Complete the flow-chart notes using ONE WORD ONLY from the passage.',
        wordBankTitle: '第 1–3 题句尾选项池 List of Endings (A–F)',
        wordBank: [
          { key: 'A', text: 'preventing raw seeds from sprouting while generating aromatic flavour precursors.' },
          { key: 'B', text: 'because dark chocolate contains fewer milk solids than white chocolate.' },
          { key: 'C', text: 'to shatter the crisp shells so gentle air currents can blow them away.' },
          { key: 'D', text: 'overheating them even briefly can destroy delicate floral notes and cause bitterness.' },
          { key: 'E', text: 'to blend cocoa solids evenly with butter and expel harsh volatile acids.' },
          { key: 'F', text: 'allowing tropical farmers to double annual cacao pod yields per tree.' }
        ],
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R7_pB_s1', text: 'Raw cacao seeds scooped straight from a freshly split tropical pod taste fiercely astringent and bear almost no resemblance to finished chocolate.' },
              { id: 'R7_pB_s2', text: 'To begin the transformation, growers pile the wet pulp-coated seeds into slotted cedar boxes covered with banana leaves for five to seven days of natural microbial fermentation.' },
              { id: 'R7_pB_s3', text: 'As wild yeasts and lactic bacteria digest the sweet pulp, temperatures inside the pile climb above forty-five degrees Celsius, killing the seed embryo so it cannot germinate while triggering chemical reactions that form essential flavour precursors.' }
            ]
          },
          {
            label: 'B',
            sentences: [
              { id: 'R7_pB_s4', text: 'Before beans can be shipped to chocolate workshops without developing mould, workers rake them across sunny wooden patios for roughly a week until moisture falls below seven percent.' },
              { id: 'R7_pB_s5', text: 'Once inside the roastery, craft makers carefully calibrate drum temperatures according to each harvest’s bean size and origin.' },
              { id: 'R7_pB_s6', text: 'Although roasting unlocks deep toasted chocolate aromas through Maillard browning, leaving beans in the drum just a few minutes too long scorches subtle fruity notes and imparts an acrid burnt taste.' }
            ]
          },
          {
            label: 'C',
            sentences: [
              { id: 'R7_pB_s7', text: 'Immediately after cooling, the brittle roasted beans enter a mechanical crusher and winnowing machine.' },
              { id: 'R7_pB_s8', text: 'Crackers break each bean into dense dark fragments called nibs and papery outer husks, after which calibrated fans lift away the lighter shells while heavy nibs drop cleanly into collection bins.' },
              { id: 'R7_pB_s9', text: 'Heavy stone wheels then grind those pure nibs for hours; frictional heat melts the natural fat inside the cellular walls, turning the dry pieces into a glossy fluid paste known as cocoa liquor.' }
            ]
          },
          {
            label: 'D',
            sentences: [
              { id: 'R7_pB_s10', text: 'In the decisive refining step called conching, sugar and extra cocoa butter are stirred into the liquor inside heated metal troughs for up to seventy-two hours.' },
              { id: 'R7_pB_s11', text: 'This prolonged warm kneading serves a dual chemical and physical purpose: constant airflow evaporates sharp vinegar-like acids while shearing forces coat microscopic cocoa particles smoothly in liquid butter.' },
              { id: 'R7_pB_s12', text: 'Finally, chocolatiers temper the molten batch through strict cooling and gentle reheating cycles so cocoa butter locks into uniform crystal structures that give finished bars a glossy snap.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R7_pB_1',
            num: 1,
            type: 'select',
            prompt: 'Microbial fermentation heats the piled cacao seeds above 45°C, thereby ...',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            answer: 'A',
            evidenceSentenceIds: ['R7_pB_s3'],
            paraphrasePair: ['killing the seed embryo so it cannot germinate while triggering chemical reactions that form essential flavour precursors', 'preventing raw seeds from sprouting while generating aromatic flavour precursors'],
            trapType: '语法强约束接口（thereby + V-ing：选项中仅 A/F 符合）+ 原文验证',
            hint: '先用语法锁：thereby 后必须接 V-ing！在 A 和 F 里回 A 段末句核对“防发芽 + 产生风味前体”。',
            explanation: 'thereby 后强制接 V-ing，一步砍到只剩 A 和 F；A 段第 3 句明确说高温杀死胚芽防止发芽（germinate = sprouting）同时生成风味前体，F 属原文未提，选 A！'
          },
          {
            id: 'R7_pB_2',
            num: 2,
            type: 'select',
            prompt: 'Although roasting develops signature chocolate aromas, ...',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            answer: 'D',
            evidenceSentenceIds: ['R7_pB_s6'],
            paraphrasePair: ['leaving beans in the drum just a few minutes too long scorches subtle fruity notes and imparts an acrid burnt taste', 'overheating them even briefly can destroy delicate floral notes and cause bitterness'],
            trapType: '让步逻辑方向锁（Although 后必须接完整主句且方向反转！）',
            hint: '语法上 Although 从句后面必须跟一个**完整主谓句**（主语+谓语）！词库里唯一完整主句且表达反转风险的是哪个？',
            explanation: '语法上 Although 从句后需要完整主句，整个选项池只有 D 是完整主句；逻辑上也与 B 段末句“多烤几分钟就会焦糊发苦”完美对应，选 D！'
          },
          {
            id: 'R7_pB_3',
            num: 3,
            type: 'select',
            prompt: 'Chocolate makers subject cocoa liquor and sugar to extended warm conching ...',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            answer: 'E',
            evidenceSentenceIds: ['R7_pB_s10', 'R7_pB_s11'],
            paraphrasePair: ['constant airflow evaporates sharp vinegar-like acids while shearing forces coat microscopic cocoa particles smoothly in liquid butter', 'to blend cocoa solids evenly with butter and expel harsh volatile acids'],
            trapType: '目的不定式接口（to + V）+ 排雷混段 C 选项',
            hint: '在 to + V 开头的 C 和 E 里二选一：看 D 段 conching 的双重化学与物理目的。',
            explanation: 'D 段第 2 句指出精炼搅拌（conching）有双重作用：气流挥发刺鼻酸味 + 剪切力让可可微粒均匀包裹可可脂，精准对应 E（C 讲的是 C 段的 winnowing 吹壳）。'
          },
          {
            id: 'R7_pB_4',
            num: 4,
            type: 'text',
            maxWords: 1,
            prompt: 'Flow-chart Step 2 (Prior to shipping & roasting): Fermented beans are spread on open wooden patios to prevent ______ from growing.',
            answer: 'mould',
            acceptedAnswers: ['mould', 'mold'],
            evidenceSentenceIds: ['R7_pB_s4'],
            paraphrasePair: ['Before beans can be shipped ... without developing mould, workers rake them across sunny wooden patios', 'spread on open wooden patios to prevent ______ from growing'],
            trapType: '时间倒装句（Before beans can be shipped ...）+ ONE WORD ONLY',
            hint: '定位 B 段第 1 句 Before 倒装句：运送前先在阳光木台摊晒是为了防止长出什么（限 1 词）？',
            explanation: 'B 段第 1 句写运送前需摊晒降水分以防发霉（without developing mould），对应 prevent ______ from growing，填入 mould（美拼 mold 也兼容）。'
          },
          {
            id: 'R7_pB_5',
            num: 5,
            type: 'text',
            maxWords: 1,
            prompt: 'Flow-chart Step 4 (Winnowing & Grinding): Lighter husks are removed by ______, and heavy stone wheels grind the remaining nibs into liquid cocoa liquor.',
            answer: 'fans',
            acceptedAnswers: ['fans'],
            evidenceSentenceIds: ['R7_pB_s8'],
            paraphrasePair: ['calibrated fans lift away the lighter shells', 'Lighter husks are removed by ______'],
            trapType: '主被动工序转化（fans lift away shells → husks are removed by fans）',
            hint: '定位 C 段第 2 句，做主被动转换：是谁（calibrated ______）把轻壳吹走的？限填 1 词！',
            explanation: 'C 段第 2 句主动语态写 calibrated fans lift away the lighter shells，流程图转为被动 are removed by ______，限 1 词填工具复数名词 fans！'
          }
        ]
      },
      {
        setId: 'R7_C',
        setLabel: 'Set C · Passage 3 高难冲刺',
        difficultyBadge: '高难 8.0',
        title: 'Extracting Lithium from Geothermal Brines',
        topic: '新能源化学工程 · Clean-Tech Engineering',
        timeMinutes: 10,
        instruction: 'Questions 1–3: Complete each sentence with the correct ending, A–G, below. Questions 4–5: Complete the process flow-chart using ONE WORD ONLY from the passage.',
        wordBankTitle: '第 1–3 题句尾选项池 List of Endings (A–G)',
        wordBank: [
          { key: 'A', text: 'to strip out lithium ions selectively while letting other dissolved minerals pass straight through.' },
          { key: 'B', text: 'from clogging delicate extraction vessels with hardened mineral scale.' },
          { key: 'C', text: 'corrosive brines and narrow geological requirements still inflate upkeep costs and restrict site choices.' },
          { key: 'D', text: 'has already forced traditional Australian hard-rock mines to shut down permanently.' },
          { key: 'E', text: 'maintaining deep underground pressure while sharply reducing surface freshwater consumption.' },
          { key: 'F', text: 'because geothermal turbines generate more carbon emissions than coal stations.' },
          { key: 'G', text: 'to increase the total area of open evaporation ponds across southern California.' }
        ],
        paragraphs: [
          {
            label: 'A',
            sentences: [
              { id: 'R7_pC_s1', text: 'Surging demand for electric-vehicle batteries has intensified scrutiny of conventional lithium mining, which either blasts hard-rock ore in energy-intensive quarries or pumps salty groundwater into vast desert evaporation ponds in South America.' },
              { id: 'R7_pC_s2', text: 'Traditional solar ponds require up to eighteen months to concentrate lithium salts and lose enormous volumes of brackish water to arid air, sparking fierce disputes with indigenous farming communities.' },
              { id: 'R7_pC_s3', text: 'Engineers are therefore racing to commercialise Direct Lithium Extraction (DLE) at existing geothermal power hubs such as California’s Salton Sea and Germany’s Upper Rhine Valley.' }
            ]
          },
          {
            label: 'B',
            sentences: [
              { id: 'R7_pC_s4', text: 'Deep beneath these volcanic basins, superheated saline brines naturally circulate through fractured rock at temperatures exceeding two hundred degrees Celsius, dissolving trace metals alongside lithium.' },
              { id: 'R7_pC_s5', text: 'After rising to the surface through production wells to spin electricity-generating turbines, the hot fluid is diverted into a chemical pre-treatment unit.' },
              { id: 'R7_pC_s6', text: 'Prior to reaching the lithium-recovery tanks, operators add chemical reagents and pass the fluid through ceramic membranes to filter out suspended silica and iron, stopping sticky mineral crusts from fouling sensitive equipment downstream.' }
            ]
          },
          {
            label: 'C',
            sentences: [
              { id: 'R7_pC_s7', text: 'Once purified, the brine flows through packed columns filled with engineered ceramic beads designed to trap lithium ions selectively while allowing far more abundant sodium and potassium salts to flow straight past.' },
              { id: 'R7_pC_s8', text: 'A mild acidic wash then rinses the captured lithium off the beads into a concentrated solution that is refined into battery-grade lithium carbonate within hours rather than seasons.' },
              { id: 'R7_pC_s9', text: 'Crucially, once cooled inside heat exchangers, the lithium-depleted brine is pumped straight back down reinjection wells into the deep aquifer, preserving natural reservoir pressure and avoiding open surface waste pools or heavy freshwater loss.' }
            ]
          },
          {
            label: 'D',
            sentences: [
              { id: 'R7_pC_s10', text: 'Despite its dual promise of zero-carbon electricity and low-footprint battery metal, geothermal DLE has yet to achieve full industrial dominance.' },
              { id: 'R7_pC_s11', text: 'Scalding brines laden with dissolved salts attack steel pipes and pumps relentlessly, driving up replacement bills, while only a handful of geothermal basins worldwide hold high enough lithium concentrations to justify the capital investment.' }
            ]
          }
        ],
        questions: [
          {
            id: 'R7_pC_1',
            num: 1,
            type: 'select',
            prompt: 'Pre-treating hot geothermal brine with ceramic membranes prevents suspended silica and iron ...',
            options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
            answer: 'B',
            evidenceSentenceIds: ['R7_pC_s6'],
            paraphrasePair: ['stopping sticky mineral crusts from fouling sensitive equipment downstream', 'from clogging delicate extraction vessels with hardened mineral scale'],
            trapType: '语法接口绝杀（prevents X from + V-ing：全池唯一 from + V-ing！）',
            hint: '盯住题干动词 prevents ...，立刻在词库找 from + V-ing 结构，再去 B 段末句核对 fouling = clogging！',
            explanation: 'prevents + 宾语 + from + V-ing 唯一锁定选项 B；B 段第 3 句明确写阻止黏性矿垢堵塞下游敏感设备（fouling sensitive equipment），语法与语义双重铁证！'
          },
          {
            id: 'R7_pC_2',
            num: 2,
            type: 'select',
            prompt: 'Pumping the cooled, lithium-depleted fluid straight back into deep rock strata achieves two environmental goals, thereby ...',
            options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
            answer: 'E',
            evidenceSentenceIds: ['R7_pC_s9'],
            paraphrasePair: ['preserving natural reservoir pressure and avoiding open surface waste pools or heavy freshwater loss', 'maintaining deep underground pressure while sharply reducing surface freshwater consumption'],
            trapType: 'thereby + V-ing 强约束接口 + 双目标核对',
            hint: 'thereby 后强制接 V-ing（选项中仅 E 是 V-ing 开头），去 C 段末句验证两个环保好处！',
            explanation: 'thereby 后接现在分词，唯一语法匹配项 E 与 C 段第 3 句“维持天然储层压力 + 避免露天废液池与大量淡水消耗”丝丝入扣，选 E！'
          },
          {
            id: 'R7_pC_3',
            num: 3,
            type: 'select',
            prompt: 'Although geothermal DLE offers cleaner electricity and far quicker extraction than traditional salt-flat ponds, ...',
            options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
            answer: 'C',
            evidenceSentenceIds: ['R7_pC_s10', 'R7_pC_s11'],
            paraphrasePair: ['attack steel pipes and pumps relentlessly, driving up replacement bills, while only a handful of geothermal basins worldwide hold high enough lithium concentrations', 'corrosive brines and narrow geological requirements still inflate upkeep costs and restrict site choices'],
            trapType: 'Although 逻辑方向锁 + 完整主句语法筛网',
            hint: 'Although 后需要完整主句且方向反转出地热法的两大现实瓶颈（D 段）！',
            explanation: 'D 段第 2 句指出两大瓶颈：高盐烫卤水严重腐蚀管道泵体推高维修更换成本（inflate upkeep costs），且全球仅少数地热盆地含锂量达标（restrict site choices）。完整主句且方向反转，选 C！'
          },
          {
            id: 'R7_pC_4',
            num: 4,
            type: 'text',
            maxWords: 1,
            prompt: 'Process Step 1 (Power & Pre-treatment): Superheated subterranean brine rises up wells to drive power-generating ______ before entering pre-treatment filters.',
            answer: 'turbines',
            acceptedAnswers: ['turbines'],
            evidenceSentenceIds: ['R7_pC_s5'],
            paraphrasePair: ['rising to the surface through production wells to spin electricity-generating turbines', 'rises up wells to drive power-generating ______'],
            trapType: '精准同义对齐（spin electricity-generating = drive power-generating）',
            hint: '定位 B 段第 2 句，在进入预处理之前，高温卤水先上升驱动发电的什么设备（复数，限 1 词）？',
            explanation: 'B 段第 2 句写高温卤水经生产井升至地表先驱动发电涡轮机（electricity-generating turbines），然后才转入化学预处理单元，填 turbines。'
          },
          {
            id: 'R7_pC_5',
            num: 5,
            type: 'text',
            maxWords: 1,
            prompt: 'Process Step 3 (Capture & Release): Packed ceramic ______ trap lithium selectively, after which a mild acid rinse flushes lithium out for rapid refining.',
            answer: 'beads',
            acceptedAnswers: ['beads'],
            evidenceSentenceIds: ['R7_pC_s7', 'R7_pC_s8'],
            paraphrasePair: ['packed columns filled with engineered ceramic beads designed to trap lithium ions selectively', 'Packed ceramic ______ trap lithium selectively'],
            trapType: '复数主谓一致 + 介质名词提取（trap 为复数谓语）',
            hint: '定位 C 段第 1 句，看 ceramic 后面那个负责选择性捕获锂离子的复数名词（限 1 词）！',
            explanation: 'C 段第 1 句写柱内填充了专门用于选择性捕获锂离子的工程陶瓷微珠（ceramic beads），且空格后动词 trap 为复数形式，锁定 beads。'
          }
        ]
      }
    ],

    extraTransferMini: {
      title: 'How Recycled Glass Bottles Are Remade into New Containers',
      topic: '跨学科迁移 · 循环材料工程（句尾配对 + 流程图）',
      instruction: '综合运用“语法接口 + 时间倒装 + 主被动转化”完成以下 3 题（第 1 题句尾配对，第 2–3 题流程图限填 ONE WORD ONLY）。',
      wordBankTitle: '第 1 题句尾选项池 (A–D)',
      wordBank: [
        { key: 'A', text: 'because recycled glass requires higher furnace temperatures than raw sand.' },
        { key: 'B', text: 'to remove metallic lids and ceramics that could weaken freshly blown bottles.' },
        { key: 'C', text: 'are crushed into pea-sized fragments known as cullet.' },
        { key: 'D', text: 'thereby preventing clear bottles from being recycled more than once.' }
      ],
      paragraphs: [
        {
          label: 'A',
          sentences: [
            { id: 'R7_t2_s1', text: 'Unlike paper fibres that shorten each time they are pulped, glass can be remelted endlessly without losing structural strength or purity.' },
            { id: 'R7_t2_s2', text: 'When collected bottles arrive at a sorting depot, conveyor belts carry them past powerful overhead magnets and optical scanners designed to pull out steel caps and ceramic shards whose higher melting points would leave fatal flaws in new containers.' }
          ]
        },
        {
          label: 'B',
          sentences: [
            { id: 'R7_t2_s3', text: 'Prior to being fed into blazing gas furnaces alongside virgin silica sand and limestone, the cleaned glass is crushed into pea-sized pieces called cullet and sorted by colour.' },
            { id: 'R7_t2_s4', text: 'Because cullet melts at a significantly lower temperature than raw mineral ingredients, every ten percent increase in recycled content reduces furnace energy use by roughly three percent.' }
          ]
        },
        {
          label: 'C',
          sentences: [
            { id: 'R7_t2_s5', text: 'Once liquefied at around 1,500 degrees Celsius, glowing gobs of molten glass drop into steel moulds where blasts of compressed air shape them into hollow jars and bottles ready for slow cooling inside an annealing tunnel.' }
          ]
        }
      ],
      questions: [
        {
          id: 'R7_t2_1',
          num: 1,
          type: 'select',
          prompt: 'Sorting depots run collected glass bottles past magnets and optical scanners ...',
          options: ['A', 'B', 'C', 'D'],
          answer: 'B',
          evidenceSentenceIds: ['R7_t2_s2'],
          paraphrasePair: ['designed to pull out steel caps and ceramic shards whose higher melting points would leave fatal flaws in new containers', 'to remove metallic lids and ceramics that could weaken freshly blown bottles'],
          trapType: '目的不定式接口 + 排雷反义项 A/D 与病句 C',
          hint: 'C 放进句子会双谓语，A 与 B 段第 2 句相反，D 与 A 段第 1 句 endlessly 相反！看 A 段末句核实 B！',
          explanation: 'A 段第 2 句说明磁铁和光学扫描仪用于剔除金属盖和陶瓷碎片以防新瓶出现致命缺陷，精准对应目的句尾 B。'
        },
        {
          id: 'R7_t2_2',
          num: 2,
          type: 'text',
          maxWords: 1,
          prompt: 'Flow-chart Step 2 (Before furnace melting): Cleaned bottles are smashed into small pieces known as ______ and separated by colour.',
          answer: 'cullet',
          acceptedAnswers: ['cullet'],
          evidenceSentenceIds: ['R7_t2_s3'],
          paraphrasePair: ['Prior to being fed into blazing gas furnaces ... crushed into pea-sized pieces called cullet', 'Before furnace melting ... smashed into small pieces known as ______'],
          trapType: '时间倒装句（Prior to being fed...）+ 术语原词提取',
          hint: '定位 B 段第 1 句 Prior to 倒装句：碎玻璃小块的专业单数术语是什么？',
          explanation: 'B 段第 1 句写送入熔炉前，洁净玻璃先被粉碎成豌豆大小的碎玻璃（called cullet）并分色，填 cullet。'
        },
        {
          id: 'R7_t2_3',
          num: 3,
          type: 'text',
          maxWords: 1,
          prompt: 'Flow-chart Step 4 (Shaping): Molten glass droplets fall into metal ______ and are inflated by compressed air.',
          answer: 'moulds',
          acceptedAnswers: ['moulds', 'molds'],
          evidenceSentenceIds: ['R7_t2_s5'],
          paraphrasePair: ['glowing gobs of molten glass drop into steel moulds where blasts of compressed air shape them', 'Molten glass droplets fall into metal ______'],
          trapType: '同义定语剥离（steel = metal）+ 复数名词提取',
          hint: '定位 C 段，steel 已被 metal 替掉，空格需填入盛放玻璃熔滴的复数容器词（限 1 词）。',
          explanation: 'C 段写灼热的玻璃液滴落入钢制模具（steel moulds）再经压缩空气吹塑成型，填入 moulds（兼容美拼 molds）。'
        }
      ]
    },

    extraExaminerChallenge: {
      prompt: '【考官出题反推 · 流程倒装 + 句尾配对】原文写："Prior to entering the solar drying shed, freshly harvested vanilla pods are plunged briefly into hot water to halt natural ripening and prevent them from splitting open." 考官命了一道句尾配对题："Farmers dip newly picked vanilla pods into hot water before drying them ..." 哪一个句尾才是考官真正藏起来的 8.5 分答案？',
      options: [
        'A. so that the pods split open faster inside the drying shed.（与原文 prevent splitting 完全反向）',
        'B. in order to stop further maturation and keep the pods intact.（精准同替 halt ripening + prevent splitting！）',
        'C. after leaving them under solar glass panels for three weeks.（把 Prior to 时间顺序彻底颠倒！）'
      ],
      correctIndex: 1,
      explanation: 'A 把 prevent 反说成“加快裂开”；C 专坑看不懂 Prior to 时间倒装的考生（原文是先烫热水再进阳光房晒干，不是晒完三周再烫）；只有 B 精准同义替换了 halt natural ripening（stop further maturation）与 prevent splitting（keep intact）！'
    }
  }
};
