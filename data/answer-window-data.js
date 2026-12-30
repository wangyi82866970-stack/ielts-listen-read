/* IELTS Decode · L0 出答案雷达与范围框定 + 听音拍灯训练营 (12关) + 实听框句训练营 (12关) */
window.IELTS_ANSWER_WINDOW_DATA = {
  /* ============================================================================
   * 1. L0_type: Complete Listening Studio Module (L0 · 出答案雷达与范围框定)
   * ============================================================================ */
  L0_type: {
    id: 'L0',
    code: 'L0',
    name: '出答案雷达',
    enName: 'Answer-Window Radar & Zone Bracketing',
    parts: 'Part 1–4 通用底层内功',
    difficulty: '提分第一内功 · 必学前置',
    weight: '决定 100% 题目能不能听准时机',
    tagline: '上边界开窗 + 3秒黄金抓词窗 + 下边界止损跳题',
    accent: '英/澳/美全覆盖',
    featuredBadge: '必学',
    eli5: {
      title: '别傻傻 30 分钟全程 100% 紧绷——把听听力当成“在站台等高铁进站拍照”！',
      analogy: '普通人从第 1 秒就神经紧绷，听到第 5 分钟脑子直接过载漏听；高分选手平时开“省电巡航模式”，一听到站台广播（路标词）和“即将进站”（空格前锚点落地），立刻 1 秒切满血专注进入 3–5 秒黄金答案窗抓词，听到下一班车广播（下边界关窗）立刻收手跳题，绝不恋战！',
      miniRule: '一句话口诀：前锚定开窗，转折开二窗，重音慢读给提示，下题路标立刻关窗！'
    },
    playbook: {
      coreLogic: '雅思听力 30 分钟里真正包含 40 个答案的音频总时长不到 4 分钟，其余 85% 都是背景铺垫、寒暄过渡和干扰烟雾弹。高分本质不是“每个单词都听懂”，而是用「上边界开窗词」精准拉响雷达、在 3–5 秒黄金窗口内抓词并悬停等完转折二号窗、再用「下边界关窗词」果断止损跳题。',
      steps: [
        {
          num: 1,
          title: '读题先画「夹心框」：圈出上边界 + 下边界',
          action: '利用每段开听前的 20–30 秒读题时间，给每道题圈出两类词：空格前面的核心定位锚点（上边界开窗触发器）以及下一题小标题或首句关键词（下边界关窗止损线）。',
          tip: '不要只看当前这一题！眼睛永远同时余光扫着“下一题的第一个名词或小标题”，它是防止你漏题雪崩的救命闹钟。'
        },
        {
          num: 2,
          title: '巡航待机省电量：过滤寒暄与背景废话',
          action: '音频开始后，如果对方正在打招呼、介绍讲座背景或寒暄天气，保持 40% 的「省电巡航模式」放松跟听，绝不为了没听懂一句背景词而皱眉卡壳。',
          tip: 'Part 1 前两轮问好、Part 2 欢迎致辞、Part 4 开场引入几乎永远不出题，此时正好用来稳呼吸、瞄准第 1 题的上边界词。'
        },
        {
          num: 3,
          title: '锚点落地秒开窗：3–5 秒抓词 + 多等 2 秒防二号窗',
          action: '一旦耳朵捕捉到上边界词（或其同义替换）、问句抛球或重音放慢信号，立刻切入 100% 满血抓词模式；记下候选词后不要秒切下一题，多悬停 2 秒确认有没有 actually / oh wait / however 开启「转折二号窗」。',
          tip: '考官常把答案词读得比周围略响、略慢，或在答案前留 0.2 秒微停顿——把这种语音变化当成考官帮你画的荧光笔！'
        },
        {
          num: 4,
          title: '下边界响起即关窗：错失立刻止损绝不回味',
          action: '一旦听到下一题小标题、换段路标（Turning to / Next / Now about...）或说话人抛向下一话题的问句，立刻锁死本题并跳去下一题——哪怕刚才那空没听清，也坚决空着继续往下抓！',
          tip: '丢 1 道题还能考 8.5 分；因为纠结 1 道题错失下边界导致连续丢 4 道题，才会直接跌破 6.5。'
        }
      ],
      traps: [
        {
          name: '全程死听疲劳症',
          signal: '前 10 分钟逐字硬译 → Part 3/4 彻底断片',
          example: '在 Part 2 导游介绍“园区 1924 年建园历史与赞助商名单”的 30 秒纯铺垫里死磕生词，结果真正报展厅方位时大脑已经死机。',
          counter: '学会分档用脑：没到上边界就只开 40% 巡航档抓路标，锚点落地瞬间才轰满 100% 油门！'
        },
        {
          name: '把闲聊当答案窗',
          signal: 'well / by the way / funny enough / last year',
          example: 'Part 1 前台寒暄 "We actually had a lovely barbecue last Friday" 只是暖场，真正问句 "So which day would you like to book?" 才算开窗！',
          counter: '只有“题干问句抛球”或“题干锚点词命中”才算开窗，跟题干维度无关的数字/日期一律放走。'
        },
        {
          name: '踩假窗提前关机',
          signal: 'originally / I thought / sounds good, though / oh hang on',
          example: '"Shall we meet in Room 204? Oh hang on, the projector there is broken, so let\'s use the Seminar Lounge instead."',
          counter: '记完第一个候选答案后，耳朵必须再免费附赠 2–3 秒“防反悔监听”，直到对方彻底切入下一话题才算关窗！'
        },
        {
          name: '错失关窗连环雪崩',
          signal: 'Moving on to / Another issue / Now regarding...',
          example: 'Q32 没听出来，大脑还在死回想刚刚那个词怎么拼，结果录音早已念完 Q33 甚至进入 Q34，一错错一串！',
          counter: '下边界路标一响，立刻强制清空上一题缓存，眼睛火速对齐新题号——单题止损是 8.0+ 选手的铁律。'
        }
      ],
      signals: [
        {
          group: '上边界开窗信号（准备抓词！）',
          phrases: ['So how much is...', 'Turning now to', 'The primary reason is', 'In terms of', 'First of all', 'What really caused'],
          meaning: '雷达亮绿灯！题干对应考点正式进站，接下来 3–5 秒内必掉答案词。'
        },
        {
          group: '假窗反转信号（开启二号窗！）',
          phrases: ['actually', 'oh wait / hang on', 'however', 'rather than', 'on second thought', 'we used to... now'],
          meaning: '一号窗刚刚掉下来的多半是诱饵！立刻划掉旧词，盯紧反转后的真正答案。'
        },
        {
          group: '下边界关窗信号（立刻止损跳题！）',
          phrases: ['Now about your...', 'Moving on to', 'Aside from that', 'Before we finish', 'Let\'s look next at', 'Anyway, regarding'],
          meaning: '本题彻底结束！无论有没有写全，立刻关窗并把目光锁到下一题锚点。'
        }
      ],
      quickFormula: '读题先画上下界 → 巡航待机等路标 → 锚点一响满血抓 3 秒 → 悬停防反转 → 下界一响秒止损！'
    },
    deepConcepts: [
      {
        id: 'L0_c1',
        title: '问句抛球窗（Q&A Volley — Part 1 & Part 3）',
        badge: '对话核心雷达',
        explanation: '在 Part 1（生活咨询）和 Part 3（师生/同学讨论）里，对话就像打网球：一方抛出精准问句（上边界开窗），另一方接球吐出答案（黄金答案窗）。很多同学只盯着回答者，却忽略了“提问者其实是在替你报题号”！听到对方把题干改写成口语问句时，就是最清晰的开窗信号。',
        realExamples: [
          {
            audio: 'Caller: "And what\'s the best postcode for the satellite navigation?" / Staff: "Right, pop in B-S-4, 9-T-G."',
            trapOrRule: '提问者抛球即上边界开窗',
            takeAway: '题干写 Postcode: _____，听到 "what\'s the best postcode" 立刻提笔就位，0.5 秒后字母数字精准落袋。'
          },
          {
            audio: 'Tutor: "So which variable gave you the most trouble during the trial?" / Mia: "Honestly, keeping the humidity steady."',
            trapOrRule: 'Part 3 导师发问精准对齐小题',
            takeAway: '听到导师用 which / why / how 切换问题维度，说明上一道单选题已关窗，新题正式开窗！'
          }
        ],
        microDrill: {
          q: 'Part 1 题干为 "Preferred meal option: ________"。对话中客服刚寒暄完天气，紧接着问 "Now, do you have any dietary requirements for the lunch buffet?" 这句话的作用是？',
          options: [
            'A. 纯粹无关寒暄，继续省电巡航',
            'B. 上边界开窗抛球！下一句回答里必出饮食选项答案',
            'C. 下边界关窗信号，说明这题已经考完了'
          ],
          answerIndex: 1,
          why: 'dietary requirements 同义替换了题干的 meal option，客服一发问就是标准 Q&A Volley 开窗，答案就在对方紧接的答句里！'
        }
      },
      {
        id: 'L0_c2',
        title: '夹心范围框定法（Sandwich Bracketing）',
        badge: '填空万能框架',
        explanation: '每一道填空题或定位题都被夹在两块“面包”中间：左边是空格前的修饰词/主语（前锚点 = 上边界），右边是空格后的补语或下一行小标题（后锚点 = 下边界）。听音时不要试图听清整段话的每个词，只要听到前锚点同替就开窗抓词，听到后锚点就立刻收口验证。',
        realExamples: [
          {
            audio: '题干: "Early sailors coated wooden hulls with melted ____ to block leaks." / 录音: "To prevent water seeping in, ancient shipwrights brushed hot tar across every wooden hull."',
            trapOrRule: '夹心词序微调但边界仍在',
            takeAway: '前锚点 wooden hulls（coated 对应 brushed）与后锚点 block leaks（prevent water seeping in）把唯一物质名词 tar 死死夹在中间！'
          },
          {
            audio: '题干: "Visitors receive a complimentary ____ at the exit." / 录音: "Before you head out through the exit turnstile, staff will hand you a free booklet."',
            trapOrRule: 'complimentary → free 前锚点精准夹心',
            takeAway: '听到 free 立刻开窗，booklet 落袋；exit turnstile 验证后边界，100% 确认没抓错词。'
          }
        ],
        microDrill: {
          q: '题干为 "The museum\'s roof panels are tilted south to maximise winter ________." 如果把此题用“夹心法”框定，最可靠的上边界开窗词组是？',
          options: [
            'A. museum\'s（太宽泛，整篇都在说博物馆）',
            'B. roof panels / tilted south / maximise winter（精准锁定局部动作与时间）',
            'C. 只要听到任何名词就随便填一个'
          ],
          answerIndex: 1,
          why: '整段都围绕 museum 展开，只有具体动作 roof panels + tilted + maximise winter 才是真正能帮你在 3 秒内精准开窗的夹心锚点。'
        }
      },
      {
        id: 'L0_c3',
        title: 'Part 4 路标换段雷达（Signpost Transitions）',
        badge: '学术独白救星',
        explanation: 'Part 4 是长达 5 分钟不停顿的学术独白，没有对话停顿也没有中途读题时间，最容易“听着听着不知道讲到第几题了”。其实剑桥真题在每个小标题或项目符号切换处，都必然埋藏显性的「路标过渡句」（Turning to / Another major drawback / In the second phase）。盯紧小标题 + 路标词，就能像坐地铁报站一样站站精准对齐。',
        realExamples: [
          {
            audio: '"Having looked at how bamboo grows so quickly, let\'s now turn to its structural limitations."',
            trapOrRule: 'Having looked at X（旧段关窗）+ turn to Y（新段开窗）',
            takeAway: '一句话同时给出旧小标题关窗信号和新小标题（Limitations）开窗信号，哪怕前一段丢了一空也能瞬间接回轨道！'
          },
          {
            audio: '"Equally significant is the financial barrier facing coastal towns..."',
            trapOrRule: 'Equally significant / Another factor 切换同级条目',
            takeAway: '说明笔记里上一个 bullet point 已经讲完，耳朵马上对齐下一个 bullet point 的空格。'
          }
        ],
        microDrill: {
          q: 'Part 4 笔记有两个小标题：① Early History（Q31–Q33）② Modern Applications（Q34–Q36）。你正在纠结 Q33 没听清，突然听到教授说 "So much for the nineteenth-century pioneers; today, engineers apply the same principle to..." 此时你应该？',
          options: [
            'A. 继续回想 Q33，等想出来再看 Q34',
            'B. 立刻把笔移到 Q34！因为 "So much for..." 已关闭旧段，"today, engineers apply..." 已打开 Modern Applications 新窗',
            'C. 认为教授跑题了，等他讲回历史'
          ],
          answerIndex: 1,
          why: '"So much for..." 是经典下边界关窗句，"today, engineers apply" 同替 Modern Applications，必须秒跳 Q34 防止连环雪崩。'
        }
      },
      {
        id: 'L0_c4',
        title: '转折反悔二号窗（Pivot Re-Open）',
        badge: '考官头号杀招',
        explanation: '雅思听力里超过一半的失分不是“没听到答案窗”，而是“在一号窗听到诱饵就提前关机”。说话人常先抛出一个看似完美的假答案（一号假窗），隔 1–2 秒再用 actually / oh wait / I meant / however / rather than 把窗口重新撬开，吐出真正得分的「二号窗答案」。',
        realExamples: [
          {
            audio: '"We originally planned to hold the charity concert in the Town Hall—actually, the acoustics there are awful, so we\'ve booked the Cathedral instead."',
            trapOrRule: 'originally planned（一号假窗）→ actually... instead（二号真窗）',
            takeAway: 'Town Hall 是考官送来检验你是否过早关机的诱饵；真正窗口在 actually 之后打开，答案是 Cathedral。'
          },
          {
            audio: '"Most textbooks claim salt preserves the leather, yet lab analysis revealed that tree bark actually did the work."',
            trapOrRule: 'Most textbooks claim（大众误区假窗）→ yet lab analysis（学术真窗）',
            takeAway: 'Part 4 极爱用「传统看法 vs 最新实验」设两扇窗，听见 yet / however / in fact 立刻刷新窗口！'
          }
        ],
        microDrill: {
          q: '录音说："I\'ll put you down for the 10:30 ferry—oh hang on, the tide\'s too low then, so the first crossing leaves at 11:15." 哪一刻才是“二号真窗”开启的瞬间？',
          options: [
            'A. 刚说出 "I\'ll put you down" 时',
            'B. 听到 "oh hang on" 瞬间，立刻推翻 10:30 并盯紧后面的 11:15',
            'C. 听到 "ferry" 一词结束时'
          ],
          answerIndex: 1,
          why: '"oh hang on" 是典型的口语自纠重启信号，10:30 是一号假窗诱饵，11:15 才是二号真窗锁定的最终答案。'
        }
      },
      {
        id: 'L0_c5',
        title: '语音重音、慢读与微停顿红笔（Prosodic Spotlight）',
        badge: '高分隐形外挂',
        explanation: '即使没有显性路标词，英澳美朗读者在念到真正考点词时，也会下意识给出三种语音“聚光灯”：① 音高拔高且重读（Answer Stress Peak）；② 语速比周围放慢 15%–25% 吐字清晰；③ 在答案词前面出现约 0.2 秒的吸气或微停顿。训练耳朵对这三种语音高亮产生条件反射，盲听抓词准确率会暴涨。',
        realExamples: [
          {
            audio: '"The entire roof was insulated using... [0.2s pause] ...RECYCLED DENIM rather than fibreglass."',
            trapOrRule: '答案前微停顿 + 音高拔高慢读',
            takeAway: '朗读者把 recycled denim 念得又稳又响，而把对比干扰词 fibreglass 轻快带过——语音强弱直接替你判了正误！'
          },
          {
            audio: '"No, not the Tuesday slot—we need the THURS-day slot."',
            trapOrRule: '对比重音峰（Contrastive Stress）',
            takeAway: '当说话人纠正错误时，新信息（THURSDAY）的音调明显高于旧信息（Tuesday），跟着重音峰就能一眼锁定真答案。'
          }
        ],
        microDrill: {
          q: '当你在 Part 4 学术独白中听到讲师语速突然略微放慢、音调抬高并清晰咬字念出一个名词短语时，这通常意味着？',
          options: [
            'A. 讲师忘词了，这段一定不考',
            'B. 这极大概率是本句核心信息负载点（极高概率对应填空或单选答案窗）',
            'C. 音频播放出错，应该跳过整段'
          ],
          answerIndex: 1,
          why: '自然英语口语中，已知背景信息会弱读加速，而核心新信息（恰好是雅思出题点）必定带有重音与清晰的节奏减速。'
        }
      },
      {
        id: 'L0_c6',
        title: '下边界关窗与防雪崩止损术（Window Closer & Snowball Prevention）',
        badge: '考场保命铁律',
        explanation: '很多 6.0 分烤鸭平时精听单句都能听懂，一上考场却大面积崩盘，核心原因是“不会关窗”：上一空没抓住，心里还盘算着刚才那个词，结果听觉通道被占满，连带漏听下面 3 道题。高分选手的秘密是给每题装一个“熔断开关”——只要听到下一题锚点（下边界），0.5 秒内强制断舍离，哪怕丢 1 分也要保住后面 9 分！',
        realExamples: [
          {
            audio: 'Q34 没听清时，突然听到教授说："Turning now to the third challenge—noise pollution from shipping lanes..."（恰好是 Q35 小标题）',
            trapOrRule: '下边界触发强制熔断',
            takeAway: '立刻把笔尖移到 Q35，Q34 先留白（等最后 10 分钟/2 分钟凭记忆顺手猜一个词性合理的词），绝不让 Q34 毁掉 Q35–Q40！'
          },
          {
            audio: 'Part 1 里没听清街道拼写，但前台紧接着问："And do you have a daytime contact number?"',
            trapOrRule: '新问句关窗立即切换',
            takeAway: '迅速放弃回忆街道名，立刻准备写电话号码——留得青山在，后面全是送分题！'
          }
        ],
        microDrill: {
          q: 'Part 4 做题时，你发现自己完全漏听了 Q36 的答案词，而此刻教授已经念出了 Q37 题干里出现的关键词 "thermal imaging"。最符合 Band 8.5 的反应是？',
          options: [
            'A. 赶紧在草稿纸上拼命回忆刚才过去那句话，晚几秒再看 Q37',
            'B. 0.5 秒内彻底放弃 Q36 留白，立刻把注意力 100% 切入 Q37 的答案窗',
            'C. 随便把 thermal imaging 填进 Q36 凑数'
          ],
          answerIndex: 1,
          why: '把下一题关键词强行填进上一题既错 Q36 又漏 Q37；瞬间止损、对齐 Q37 下边界才是保住高分盘面的唯一正解。'
        }
      }
    ],
    bandClinic: [
      {
        scenario: 'Part 1 酒店前台改期 · 踩中一号假窗后过早关机',
        audioExcerpt: '"We do have a twin room free on 14th August—oh hang on, the wedding party just took the last twin room, so I can put you in a harbour-view double on 16th August instead. Now, would you like breakfast included?"',
        question: 'Confirmed check-in date: ____________ (NO MORE THAN TWO WORDS AND/OR A NUMBER)',
        band55Mistake: '一听到 "14th August" 立刻奋笔疾书，然后低头去看下一题 "Breakfast included"，完全把后面 "oh hang on... 16th August" 当成背景噪音漏掉了。',
        band85Process: '听到 "free on" 开窗先轻写 14th August，保持雷达开启再听 2 秒；捕捉到 "oh hang on" 二号窗启动，顺手划掉 14th 改写 16th August；直到听见 "Now, would you like breakfast"（下边界）才真正关窗切题。',
        keyDiff: '5.5 分听见第一个答案就关窗，8.5 分听见下边界路标才关窗。'
      },
      {
        scenario: 'Part 3 毕业论文讨论 · 没认出问句抛球 + 错过共识拍板',
        audioExcerpt: '"Tutor: Before we check your bibliography, which data source will you cut from Chapter Two? / Ben: I was thinking of dropping the census figures. / Chloe: Wait—the census is our strongest proof! Why not cut the newspaper interviews instead? / Ben: Actually, fair point, let\'s axe the interviews. / Tutor: Good call. Now let\'s look at your reference list."',
        question: 'Which source do the students agree to remove from Chapter Two? A. Census figures  B. Newspaper interviews  C. Reference list',
        band55Mistake: 'Ben 一说 "dropping the census figures" 就立刻勾了 A，既没等 Chloe 的 "Wait" 反驳，也没听 Ben 最后的 "Actually, fair point"，完美掉入一号假窗。',
        band85Process: '导师发问 "which data source will you cut" 开启本题窗口；听到 Ben 提 census 先标待定（?），听到 Chloe "Wait" + "instead" 与 Ben "Actually, fair point, let\'s axe the interviews" 锁定 B；听到 "Now let\'s look at your reference list" 关窗切题！',
        keyDiff: 'Part 3 多人讨论中，第一人提案几乎永远是一号假窗，双方拍板同意才是真正黄金答案窗。'
      },
      {
        scenario: 'Part 4 海洋潮汐能讲座 · 未及时止损导致 Q32–Q35 连环雪崩',
        audioExcerpt: '"Early tidal mills relied on wooden gates to trap high water—[Q32]. Turning now to modern underwater turbines, engineers favour fibreglass blades because saltwater quickly corrodes steel—[Q33]. Moving on to environmental impact..."',
        question: 'Q32: Early mills trapped water using wooden ________. / Q33: Modern turbine blades are made of ________ to resist corrosion.',
        band55Mistake: '在 Q32 听到 gates 时一愣神没拼稳，于是停在 Q32 纠结到底是 gate 还是 gates，结果耳朵直接错过了 "Turning now to modern underwater turbines" 这个黄金上边界，连 Q33 的 fibreglass 也一并报销。',
        band85Process: 'Q32 就算一时卡壳，一听到 "Turning now to modern underwater turbines"（Q33 上边界），0.5 秒内强行跳到 Q33，盯紧 blades 和 saltwater，稳稳拿下 fibreglass，并在 "Moving on to environmental impact" 顺畅关窗进入 Q34！',
        keyDiff: '8.5 分选手把「下边界路标」当成绝对止损线，绝不让 1 个小失误演变成整段雪崩。'
      }
    ],
    phoneticLab: [
      {
        feature: '答案重音峰（Answer Stress Peak）',
        accent: '英/澳/美通用',
        written: 'The workshop has moved from the main hall to the ANNEX.',
        soundsLike: 'from the main hall 语速偏快且音调平降，念到 ANNEX 时音高明显拔高、首音节拉长咬字极清',
        tip: '雅思录音是专业播音员按意群重读录制的：已知/被否定信息音调低平，核心答案词往往站在整句话最高的“音高小山峰”上！'
      },
      {
        feature: '转折二号窗升调预警（Contrastive Pitch Rise）',
        accent: '英音 UK / 澳音 AU',
        written: 'Actually↗, we switched to Thursday. / However↗, recent scans proved otherwise.',
        soundsLike: 'actually / however 尾音微扬并紧跟 0.15 秒停顿，像老师敲黑板喊“注意看这里！”',
        tip: '别把 actually / however 当普通连接词听过去——听到它们带升调微顿的那一拍，立刻把注意力拉回 100%，二号窗马上落答案！'
      },
      {
        feature: '收尾降调 + 新话题高起调（Closing Fall & High Key Reset）',
        accent: '英/澳/美通用',
        written: '...and that covers the entry fees↘. [pause] Now↗, moving on to parking...',
        soundsLike: '前一句末尾音调明显沉底收尾，停顿半秒后，下一句开头 "Now" 突然从高音区重新起调（Paratone 重置）',
        tip: '这种“先沉底、再高起调”的声学断点是天然的「下边界关窗钟声」，即使你没听懂前一句最后一个词，听到高起调也知道必须立刻跳下一题！'
      }
    ],
    lesson: {
      title: 'Part 1+4 双场景示范：一眼看懂「上边界—答案窗—下边界」',
      scenario: '场景：本精讲拼接两段真实英音片段——前 3 句为 Part 1 社区烘焙课电话报名，后 3 句为 Part 4 古丝绸之路驿站学术讲座，直观演示同一套「上边界开窗 → 假窗反转 → 答案抓词 → 下边界关窗」雷达如何通杀对话与独白。',
      accentLabel: '英音双场景示范 · UK',
      audioId: 'L0_lesson',
      lines: [
        {
          id: 'l0l_1',
          speaker: 'Coordinator',
          voice: 'en-GB-SoniaNeural',
          text: 'Good morning, Riverside Adult College, Hannah speaking. Lovely sunny morning, isn\'t it? How can I help you today?',
          zh: '早上好，河滨成人学院，我是 Hannah。今天阳光真好呀，请问有什么可以帮您？',
          tags: [
            { phrase: 'Lovely sunny morning, isn\'t it?', type: 'anchor', note: '省电巡航区：纯寒暄无考点，保持轻松挂耳' }
          ]
        },
        {
          id: 'l0l_2',
          speaker: 'Sam',
          voice: 'en-GB-RyanNeural',
          text: 'Hi Hannah, I\'d like to ask about the sourdough bread workshop—specifically, what day of the week does the evening group run?',
          zh: '你好 Hannah，我想咨询酸面包烘焙工作坊——具体来说，晚班是每周星期几上课？',
          tags: [
            { phrase: 'what day of the week does the evening group run?', type: 'anchor', note: '上边界开窗：问句抛球精准锁定「晚班星期」' }
          ]
        },
        {
          id: 'l0l_3',
          speaker: 'Coordinator',
          voice: 'en-GB-SoniaNeural',
          text: 'We used to hold it on Wednesdays, actually our head baker switched schedules last month, so the evening class now runs on Thursdays. Now, regarding the ingredients fee, everything is included except aprons.',
          zh: '我们以前是每周三上课，不过实际上我们的主烘焙师上个月调了排班，所以晚班现在改在每周四。接下来说到食材费，除了围裙之外所有材料都包含在内。',
          tags: [
            { phrase: 'Wednesdays', type: 'trap', note: '一号假窗：used to 过去的旧时间' },
            { phrase: 'actually', type: 'anchor', note: '转折二号窗开启信号！' },
            { phrase: 'Thursdays', type: 'answer', note: '黄金答案窗：当前确认晚班时间' },
            { phrase: 'Now, regarding the ingredients fee', type: 'anchor', note: '下边界关窗：彻底切入下一题费用维度' }
          ]
        },
        {
          id: 'l0l_4',
          speaker: 'Lecturer',
          voice: 'en-GB-RyanNeural',
          text: 'Now let\'s shift to Part 4 style: when historians study ancient Silk Road inns, known as caravanserais, they often marvel at how safely merchants travelled across harsh deserts.',
          zh: '现在我们切入 Part 4 学术讲座风格：当历史学家研究古丝绸之路上的商队驿站时，常常惊叹商人们如何安全穿越严酷沙漠。',
          tags: [
            { phrase: 'ancient Silk Road inns', type: 'anchor', note: 'Part 4 开篇背景巡航，尚未进入小标题考点' }
          ]
        },
        {
          id: 'l0l_5',
          speaker: 'Lecturer',
          voice: 'en-GB-RyanNeural',
          text: 'Turning now to building design, most tourists assume the thick outer walls were built purely for shade; however, archaeological records confirm their primary role was defence against raiders.',
          zh: '现在转向建筑设计方面，大多数游客以为厚重的外墙纯粹是为了遮阴；然而，考古记录证实它们的主要作用是抵御劫匪袭击。',
          tags: [
            { phrase: 'Turning now to building design', type: 'anchor', note: 'Part 4 上边界开窗路标：对应小标题 Design' },
            { phrase: 'purely for shade', type: 'trap', note: '一号假窗：most tourists assume 大众误区' },
            { phrase: 'however', type: 'anchor', note: '学术转折二号窗重启信号' },
            { phrase: 'defence', type: 'answer', note: '黄金答案窗：外墙首要功能核心词' }
          ]
        },
        {
          id: 'l0l_6',
          speaker: 'Lecturer',
          voice: 'en-GB-RyanNeural',
          text: 'Moving on from architecture to daily trade, each courtyard also hosted translators who helped travelling merchants settle disputes fairly.',
          zh: '从建筑转向日常贸易，每座庭院还驻有翻译人员，帮助往来商队公平解决纠纷。',
          tags: [
            { phrase: 'Moving on from architecture to daily trade', type: 'anchor', note: '下边界关窗句：建筑题彻底结束，秒切“日常贸易”下一题！' }
          ]
        }
      ],
      walkthrough: [
        {
          step: '示范 1 · Part 1 问句抛球开窗',
          focusLineId: 'l0l_2',
          questionSnippet: 'Evening sourdough workshop day: ____________',
          paraphrase: ['what day of the week does the evening group run?', '上边界开窗信号'],
          answer: '看懂开窗时机',
          analysis: '第 1 句纯属天气寒暄，开 40% 巡航即可；第 2 句 Sam 一抛出 "what day of the week..." 就是精准上边界开窗，大脑立刻提速准备接下一句的星期几！'
        },
        {
          step: '示范 2 · Part 1 假窗反转 + 下边界关窗',
          focusLineId: 'l0l_3',
          questionSnippet: 'Evening sourdough workshop day: ____________ (ONE WORD)',
          paraphrase: ['used to Wednesdays (假窗) → actually ... Thursdays (二号真窗)', 'Now, regarding the ingredients fee (下边界关窗)'],
          answer: 'Thursdays',
          analysis: '上边界落地后，前 2 秒先抛出旧时间 Wednesdays（used to 假窗），听到 actually 立刻开启二号窗抓下 Thursdays；随后 "Now, regarding the ingredients fee" 正式拉响下边界关窗，通知你跳去费用题！'
        },
        {
          step: '示范 3 · Part 4 路标开窗 + 误区反转二号窗',
          focusLineId: 'l0l_5',
          questionSnippet: 'Building Design — Main purpose of thick outer walls: ____________ (ONE WORD)',
          paraphrase: ['Turning now to building design (上边界) + however ... primary role was defence (二号真窗)', 'Main purpose of thick outer walls'],
          answer: 'defence',
          analysis: '第 4 句背景铺垫省电巡航；第 5 句 "Turning now to building design" 是小标题上边界开窗！随后先用 most tourists assume 抛出假窗 shade，再借 however 打开二号窗精准吐出答案 defence。'
        },
        {
          step: '示范 4 · Part 4 下边界止损切换',
          focusLineId: 'l0l_6',
          questionSnippet: '下一考点预警：Daily Trade — Staff who resolved disputes: ____________',
          paraphrase: ['Moving on from architecture to daily trade', '下边界关窗 + 新题上边界无缝衔接'],
          answer: 'translators',
          analysis: '听到 "Moving on from architecture to daily trade"，无论上一空 defence 有没有拼稳，都必须在 0.5 秒内关窗并把耳朵切换到“贸易/纠纷”，瞬间抓下新窗答案 translators！'
        }
      ]
    },
    practiceSets: [
      {
        setId: 'L0_A',
        setLabel: 'Set A · 问答与夹心开窗 (Part 1)',
        difficultyBadge: '基础 6.5',
        title: 'Part 1 社区单车俱乐部会员登记（开窗识别 + 窗口抓词混合练）',
        scenario: '场景：新搬来社区的女士致电单车俱乐部秘书询问周末骑行集合地、会员年费、头盔租借与首次试骑日期。本题混合考察“哪个信号打开/关闭了窗口”与“窗口内精准抓词”。',
        accentLabel: '英音双人对话 · UK',
        instruction: 'Radio items: choose A, B, or C. Completion items: write ONE WORD AND/OR A NUMBER.',
        audioId: 'L0_pA',
        optionsBank: null,
        optionsBankTitle: '',
        lines: [
          {
            id: 'l0a_1',
            speaker: 'Secretary',
            voice: 'en-GB-RyanNeural',
            text: 'Hello, Oakwood Cycling Club, Martin speaking. Hope you\'re keeping dry in this drizzle—how can I help?',
            zh: '你好，橡木单车俱乐部，我是 Martin。希望你在毛毛雨里没淋湿——请问有什么可以帮您？',
            tags: [
              { phrase: 'keeping dry in this drizzle', type: 'anchor', note: '纯寒暄巡航区，暂无考点' }
            ]
          },
          {
            id: 'l0a_2',
            speaker: 'Claire',
            voice: 'en-GB-SoniaNeural',
            text: 'Hi Martin, I just moved to the neighbourhood and I\'d love to join your Sunday rides. Where does the beginner group actually set off from?',
            zh: '你好 Martin，我刚搬到这附近，很想加入你们的周日骑行。新手组具体是从哪里出发的？',
            tags: [
              { phrase: 'Where does the beginner group actually set off from?', type: 'anchor', note: 'Q1/Q2 上边界开窗问句：精准锁定集合地点' }
            ]
          },
          {
            id: 'l0a_3',
            speaker: 'Secretary',
            voice: 'en-GB-RyanNeural',
            text: 'We used to gather outside the railway station, though roadworks made parking a nightmare—so nowadays everyone meets beside the bakery on Mill Lane. As for membership, the standard annual fee is £35.',
            zh: '我们以前在火车站外集合，不过修路让停车成了噩梦——所以现在大家都在 Mill Lane 的面包店旁边碰头。至于会费，标准年费是 35 英镑。',
            tags: [
              { phrase: 'railway station', type: 'trap', note: '一号假窗：used to 旧集合地' },
              { phrase: 'so nowadays everyone meets beside', type: 'anchor', note: '二号窗落地信号' },
              { phrase: 'bakery', type: 'answer', note: 'Q2 黄金答案窗：当前集合地标' },
              { phrase: 'As for membership', type: 'anchor', note: '下边界关窗，同时打开会费新窗！' },
              { phrase: '£35', type: 'answer', note: '标准年费 35' }
            ]
          },
          {
            id: 'l0a_4',
            speaker: 'Claire',
            voice: 'en-GB-SoniaNeural',
            text: 'Thirty-five pounds sounds very reasonable. Oh, do I need to buy my own repair kit before my first ride, or does the club lend gear?',
            zh: '35 镑听起来很合理。哦，第一次骑行前我需要自己买修车工具包吗，还是俱乐部会外借装备？',
            tags: [
              { phrase: 'does the club lend gear?', type: 'anchor', note: '上边界开窗：切入装备借用与自带物品' }
            ]
          },
          {
            id: 'l0a_5',
            speaker: 'Secretary',
            voice: 'en-GB-RyanNeural',
            text: 'Our ride leaders carry pumps and spare tubes, so don\'t worry about tools—the only item every newcomer must bring is a helmet. Finally, if you\'d like to book a free taster ride, our next slot is Sunday 9th May.',
            zh: '我们的领队会随身带打气筒和备用内胎，所以不用操心工具——每位新手唯一必须自带的是头盔。最后，如果你想预约免费试骑，我们下一场是 5 月 9 日周日。',
            tags: [
              { phrase: 'pumps and spare tubes', type: 'trap', note: '领队已带，非新手自带项' },
              { phrase: 'the only item every newcomer must bring', type: 'anchor', note: '夹心上边界：精准锁定必带物品' },
              { phrase: 'helmet', type: 'answer', note: 'Q4 黄金答案窗：必带单数名词' },
              { phrase: 'Finally, if you\'d like to book', type: 'anchor', note: 'Q5 下边界关窗 + 开启最后试骑日期窗' },
              { phrase: '9th May', type: 'answer', note: '试骑日期' }
            ]
          }
        ],
        questions: [
          {
            id: 'L0_pA_1',
            num: 1,
            type: 'radio',
            prompt: '【雷达定位题】针对“新手组集合地点”这一考点，音频中哪一句话正式拉响了「上边界开窗」信号？',
            options: [
              { key: 'A', text: 'Hope you\'re keeping dry in this drizzle—how can I help?' },
              { key: 'B', text: 'Where does the beginner group actually set off from?' },
              { key: 'C', text: 'As for membership, the standard annual fee is £35.' }
            ],
            answer: 'B',
            evidenceLineId: 'l0a_2',
            paraphrasePair: ['Where does ... set off from?', '集合地点上边界开窗问句'],
            trapType: '巡航句 vs 上边界 vs 下边界辨识',
            hint: 'A 是天气寒暄，C 已经跳去会费（下边界），找出真正对集合点发问的那句！',
            explanation: 'A 是开场寒暄巡航区；B 通过问句抛球精准开启集合点答案窗；C 的 "As for membership" 则是关闭地点题、开启会费题的下边界路标。'
          },
          {
            id: 'L0_pA_2',
            num: 2,
            type: 'text',
            maxWords: 1,
            prompt: '【窗口抓词】Current meeting point for beginners: next to the __________ on Mill Lane. (ONE WORD)',
            answer: 'bakery',
            acceptedAnswers: ['bakery'],
            evidenceLineId: 'l0a_3',
            paraphrasePair: ['meets beside the bakery', 'next to the ____'],
            trapType: 'used to 旧址假窗 + beside 同替 next to',
            hint: 'railway station 是 used to 过去旧址，听到 so nowadays 后抓 beside 后面的单数地点名词。',
            explanation: 'railway station 被 used to + roadworks 否定；so nowadays 开启二号真窗，beside 同替 next to，精准抓词 bakery。'
          },
          {
            id: 'L0_pA_3',
            num: 3,
            type: 'radio',
            prompt: '【关窗止损题】在秘书报完集合点后，哪个短语立刻作为「下边界关窗」切入了会费题目？',
            options: [
              { key: 'A', text: 'though roadworks made parking a nightmare' },
              { key: 'B', text: 'so nowadays everyone meets beside' },
              { key: 'C', text: 'As for membership' }
            ],
            answer: 'C',
            evidenceLineId: 'l0a_3',
            paraphrasePair: ['As for membership', '话题切换下边界信号'],
            trapType: '句内转折 vs 跨题换段信号区分',
            hint: '找那个明确把话题从“地点”切到“会员费”的过渡短语！',
            explanation: 'A 和 B 仍在集合点题内部做因果转折；只有 "As for membership" 彻底关掉地点题窗口，开启会费新窗。'
          },
          {
            id: 'L0_pA_4',
            num: 4,
            type: 'text',
            maxWords: 1,
            prompt: '【夹心抓词】Mandatory item every new rider must bring: a __________. (ONE WORD)',
            answer: 'helmet',
            acceptedAnswers: ['helmet'],
            evidenceLineId: 'l0a_5',
            paraphrasePair: ['the only item every newcomer must bring', 'Mandatory item every new rider must bring'],
            trapType: '领队提供物干扰（pumps / spare tubes）+ 夹心限定',
            hint: 'pumps 和 tubes 是领队带的，盯紧 "the only item every newcomer must bring" 后面的单数名词。',
            explanation: '空前冠词 a 锁死可数单数；pumps 和 spare tubes 属于领队携带的干扰窗，"the only item every newcomer must bring" 精准开窗吐出 helmet。'
          },
          {
            id: 'L0_pA_5',
            num: 5,
            type: 'text',
            maxWords: 2,
            prompt: '【尾窗抓词】Date of the next free trial ride: Sunday __________. (NO MORE THAN TWO WORDS AND/OR A NUMBER)',
            answer: '9th May',
            acceptedAnswers: ['9th May', '9 May', 'May 9', 'May 9th'],
            evidenceLineId: 'l0a_5',
            paraphrasePair: ['free taster ride', 'free trial ride'],
            trapType: 'Finally 尾段开窗 + taster 同替 trial',
            hint: '听到 Finally 开启最后一题窗口，taster ride 对应 trial ride，写出日期与月份（空前已有 Sunday）。',
            explanation: 'Finally 标志全段最后一扇窗开启，taster 同替 trial，答案窗落点为 9th May（或 9 May / May 9）。'
          }
        ]
      },
      {
        setId: 'L0_B',
        setLabel: 'Set B · 转折二号窗与排除范围 (Part 2 & 3)',
        difficultyBadge: '进阶 7.5',
        title: 'Part 3 校园屋顶绿植科研立项讨论（假窗排雷 + 共识窗口锁定）',
        scenario: '场景：两名澳洲环境工程学生讨论屋顶花园实验方案，涉及土壤厚度改口、植物选种推翻、灌溉传感方案共识与经费审批截止日。',
        accentLabel: '澳音双人学术讨论 · AU',
        instruction: 'Radio items: choose A, B, or C. Completion items: write ONE WORD ONLY.',
        audioId: 'L0_pB',
        optionsBank: null,
        optionsBankTitle: '',
        lines: [
          {
            id: 'l0b_1',
            speaker: 'Ethan',
            voice: 'en-AU-WilliamNeural',
            text: 'Right, Maya, before Professor Grant arrives, let\'s finalise our rooftop garden proposal so we aren\'t scrambling at the last minute.',
            zh: '好了 Maya，在 Grant 教授进来之前，我们把屋顶花园提案敲定一下，免得最后手忙脚乱。',
            tags: [
              { phrase: 'finalise our rooftop garden proposal', type: 'anchor', note: '对话开篇定调巡航句' }
            ]
          },
          {
            id: 'l0b_2',
            speaker: 'Maya',
            voice: 'en-AU-NatashaNeural',
            text: 'Sure. First up, how deep should our growing medium be? The library manual suggests twenty centimetres, though the facilities engineer warned that wet soil that thick would exceed the roof\'s weight limit—so we have to cap it at twelve centimetres.',
            zh: '好呀。首先，我们的栽培基质该铺多厚？图书馆手册建议 20 厘米，但设施工程师警告说这么厚的湿土会超出屋顶承重极限——所以我们必须把上限控制在 12 厘米。',
            tags: [
              { phrase: 'First up, how deep should our growing medium be?', type: 'anchor', note: '上边界开窗：锁定基质深度' },
              { phrase: 'twenty centimetres', type: 'trap', note: '一号假窗：手册原建议超重被否' },
              { phrase: 'so we have to cap it at twelve centimetres', type: 'answer', note: '二号真窗：受限后的真实厚度 12' }
            ]
          },
          {
            id: 'l0b_3',
            speaker: 'Ethan',
            voice: 'en-AU-WilliamNeural',
            text: 'Good catch—safety first. Now, what about the plant species? I initially wanted to test culinary herbs like basil because students love free garnish.',
            zh: '抓得好——安全第一。那植物品种怎么选？我起初想测试罗勒这类烹饪香草，因为学生们都喜欢免费配菜。',
            tags: [
              { phrase: 'Now, what about the plant species?', type: 'anchor', note: '下边界关窗 + 新题上边界：切入植物选种' },
              { phrase: 'culinary herbs like basil', type: 'trap', note: '一号假窗：Ethan 起初个人想法' }
            ]
          },
          {
            id: 'l0b_4',
            speaker: 'Maya',
            voice: 'en-AU-NatashaNeural',
            text: 'I thought of herbs too, but in shallow soil during a Brisbane summer they\'d shrivel within a week. Native succulents survive extreme heat with barely any watering—what do you reckon?',
            zh: '我也想过香草，但在布里斯班夏天的浅土里它们一周就会枯萎。本土多肉植物几乎不用浇水就能扛住极端高温——你觉得呢？',
            tags: [
              { phrase: 'but in shallow soil', type: 'anchor', note: '反驳信号开启二号窗！' },
              { phrase: 'Native succulents', type: 'answer', note: '二号窗核心候选：抗旱本土多肉' }
            ]
          },
          {
            id: 'l0b_5',
            speaker: 'Ethan',
            voice: 'en-AU-WilliamNeural',
            text: 'Fair point, let\'s go with succulents then—far less risky. Moving on to data collection, instead of measuring temperature manually every afternoon, we can install solar sensors to log readings automatically.',
            zh: '有道理，那就选多肉吧——风险小得多。接下来看数据采集，与其每天下午手动测温，我们可以装太阳能传感器自动记录数据。',
            tags: [
              { phrase: 'let\'s go with succulents then', type: 'answer', note: '共识拍板：彻底锁死植物选种答案！' },
              { phrase: 'Moving on to data collection', type: 'anchor', note: '下边界关窗：植物题结束，切入数据采集！' },
              { phrase: 'measuring temperature manually', type: 'trap', note: 'instead of 排除的旧方法' },
              { phrase: 'solar sensors', type: 'answer', note: '自动采集核心设备：sensors' }
            ]
          },
          {
            id: 'l0b_6',
            speaker: 'Maya',
            voice: 'en-AU-NatashaNeural',
            text: 'Brilliant. Oh, and don\'t forget the ethics and budget paperwork—the department office originally set Friday as the deadline, actually they pushed it forward to Wednesday noon because of the faculty conference.',
            zh: '太棒了。哦，别忘了伦理和预算表格——系办公室原本把周五定为截止日，不过实际上因为院系会议，他们提前到了周三中午。',
            tags: [
              { phrase: 'budget paperwork', type: 'anchor', note: '最后一题上边界：预算审批截止时间' },
              { phrase: 'Friday', type: 'trap', note: '一号假窗：原定截止日' },
              { phrase: 'actually they pushed it forward to Wednesday', type: 'answer', note: '二号真窗：提前至周三！' }
            ]
          }
        ],
        questions: [
          {
            id: 'L0_pB_1',
            num: 1,
            type: 'text',
            maxWords: 1,
            prompt: '【二号窗抓数】Maximum approved soil depth due to roof load limits: __________ centimetres. (ONE NUMBER)',
            answer: '12',
            acceptedAnswers: ['12', 'twelve'],
            evidenceLineId: 'l0b_2',
            paraphrasePair: ['cap it at twelve centimetres', 'Maximum approved soil depth'],
            trapType: '手册旧数据（20）被工程师安全限制推翻',
            hint: '20 cm 会超承重，听到 though... so we have to cap it at 后的数字即可（空后已有 centimetres）。',
            explanation: '20 cm 是图书馆手册的假窗诱饵；though 引出承重限制，cap it at 同替 Maximum approved，锁定数字 12。'
          },
          {
            id: 'L0_pB_2',
            num: 2,
            type: 'radio',
            prompt: '【共识拍板识别】在“植物品种”一题里，哪一刻才真正标志着「黄金答案窗拍板定音」？',
            options: [
              { key: 'A', text: 'Ethan 说 "I initially wanted to test culinary herbs like basil"' },
              { key: 'B', text: 'Maya 提出 "Native succulents survive extreme heat" 且 Ethan 回应 "Fair point, let\'s go with succulents then"' },
              { key: 'C', text: 'Ethan 说 "Moving on to data collection"' }
            ],
            answer: 'B',
            evidenceLineId: 'l0b_5',
            paraphrasePair: ['Fair point, let\'s go with succulents then', 'Part 3 双方达成共识信号'],
            trapType: '单方初始提案 vs 双方最终拍板 vs 下边界关窗',
            hint: 'Part 3 的答案窗必须看“双方是否一致同意”，C 则是本题的下边界关窗句。',
            explanation: 'A 只是单方初期想法（假窗）；B 中 Maya 反驳并提出多肉，Ethan 用 "Fair point, let\'s go with..." 拍板确认，构成完整二号真窗；C 则是关窗跳往下一题的信号。'
          },
          {
            id: 'L0_pB_3',
            num: 3,
            type: 'text',
            maxWords: 1,
            prompt: '【同替抓词】Plants selected for the shallow rooftop beds: native __________. (ONE WORD)',
            answer: 'succulents',
            acceptedAnswers: ['succulents'],
            evidenceLineId: 'l0b_4',
            paraphrasePair: ['Native succulents', 'native ____'],
            trapType: '复数词尾 + 排除香草 basil 干扰',
            hint: '空前已有 native 且无冠词，需填复数植物总称。',
            explanation: '香草（herbs / basil）因耐不住布里斯班夏季浅土高温被否，双方敲定 native succulents（注意复数 -s）。'
          },
          {
            id: 'L0_pB_4',
            num: 4,
            type: 'text',
            maxWords: 1,
            prompt: '【排除窗抓词】To record temperatures automatically, the team will install solar __________. (ONE WORD)',
            answer: 'sensors',
            acceptedAnswers: ['sensors'],
            evidenceLineId: 'l0b_5',
            paraphrasePair: ['log readings automatically', 'record temperatures automatically'],
            trapType: 'instead of 排除手动测量 + 复数抓取',
            hint: 'Moving on to data collection 开窗后，跳过 instead of 里的手动方式，抓 solar 后面的复数名词。',
            explanation: 'Moving on to data collection 拉响上边界；instead of 排除手动测量，随后精准吐出 solar sensors（复数必填）。'
          },
          {
            id: 'L0_pB_5',
            num: 5,
            type: 'radio',
            prompt: '【时间反转二号窗】预算表格最新的提交截止日是星期几？哪个词触发了二号窗？',
            options: [
              { key: 'A', text: 'Friday（由 originally set 开启）' },
              { key: 'B', text: 'Wednesday（由 actually they pushed it forward 开启）' },
              { key: 'C', text: 'Monday（因院系会议推迟）' }
            ],
            answer: 'B',
            evidenceLineId: 'l0b_6',
            paraphrasePair: ['pushed it forward to Wednesday', '截止日期提前反转'],
            trapType: 'push forward（提前）语义陷阱 + actually 二号窗',
            hint: '注意 originally set 是旧日期，听到 actually 后看新日期是周几！',
            explanation: 'originally set Friday 是一号假窗；actually they pushed it forward to Wednesday noon 瞬间重启二号窗，正确答案选 B。'
          }
        ]
      },
      {
        setId: 'L0_C',
        setLabel: 'Set C · 学术路标与防雪崩框定 (Part 4)',
        difficultyBadge: '冲刺 8.5',
        title: 'Part 4 深海生物发光机制讲座（长独白分段落点 + 高难同替抓词）',
        scenario: '场景：美音海洋生物学教授讲授深海生物发光的化学原理、主要生态功能、最新深潜观测装备与医学转化应用。训练在 1 分钟以上不间断独白中靠路标精准开窗、关窗与防雪崩。',
        accentLabel: '美音学术独白 · US',
        instruction: 'Radio items: choose A, B, or C. Completion items: write ONE WORD ONLY.',
        audioId: 'L0_pC',
        optionsBank: null,
        optionsBankTitle: '',
        lines: [
          {
            id: 'l0c_1',
            speaker: 'Professor',
            voice: 'en-US-GuyNeural',
            text: 'In today\'s marine biology lecture, we\'re descending into the midnight zone—depths below one thousand meters where sunlight never penetrates, yet over seventy-five percent of creatures generate their own light.',
            zh: '今天的海洋生物学讲座，我们将潜入午夜带——水深超过一千米、阳光永不穿透的区域，但那里超过 75% 的生物都能自己发光。',
            tags: [
              { phrase: 'midnight zone', type: 'anchor', note: '讲座开场引入，省电巡航等待第一个小标题' }
            ]
          },
          {
            id: 'l0c_2',
            speaker: 'Professor',
            voice: 'en-US-GuyNeural',
            text: 'Let\'s begin with the chemistry behind bioluminescence. Unlike household bulbs, which waste most of their energy as heat, deep-sea animals mix a molecule called luciferin with oxygen to create cold light with virtually zero thermal loss.',
            zh: '我们先从生物发光背后的化学原理讲起。与把大部分能量浪费在发热上的家用灯泡不同，深海动物把一种叫荧光素的分子与氧气混合，制造出几乎零热损耗的冷光。',
            tags: [
              { phrase: 'Let\'s begin with the chemistry', type: 'anchor', note: '小标题 1 上边界开窗：化学原理' },
              { phrase: 'household bulbs', type: 'trap', note: 'Unlike 引导的对比背景' },
              { phrase: 'oxygen', type: 'answer', note: 'Q1 黄金答案窗：混合的气体元素' }
            ]
          },
          {
            id: 'l0c_3',
            speaker: 'Professor',
            voice: 'en-US-GuyNeural',
            text: 'Turning now to survival functions, popular documentaries focus heavily on glowing lures used to hunt prey. However, field counts reveal that the most widespread use of bioluminescence is actually camouflage—matching faint light from above so predators underneath cannot spot a dark silhouette.',
            zh: '现在转向生存功能，热门纪录片往往大量聚焦于用来诱捕猎物的发光诱饵。然而，实地统计显示，生物发光最广泛的用途其实是伪装——匹配来自上方的微弱光线，让下方的捕食者看不到深色剪影。',
            tags: [
              { phrase: 'Turning now to survival functions', type: 'anchor', note: '小标题 2 上边界开窗（同时关闭化学原理段）' },
              { phrase: 'glowing lures used to hunt prey', type: 'trap', note: '一号假窗：纪录片常见偏见' },
              { phrase: 'However, field counts reveal', type: 'anchor', note: '二号真窗重启信号' },
              { phrase: 'camouflage', type: 'answer', note: 'Q3 黄金答案窗：最广泛的生存用途' }
            ]
          },
          {
            id: 'l0c_4',
            speaker: 'Professor',
            voice: 'en-US-GuyNeural',
            text: 'Another surprising defensive trick occurs among deep-sea squid: instead of squirting dark ink that would be invisible in pitch blackness, they release a bright cloud of glowing mucus to startle attackers.',
            zh: '另一个令人惊讶的防御绝招出现在深海鱿鱼身上：它们不是喷出在漆黑中根本看不见的黑墨，而是释放一团明亮的发光黏液来惊吓袭击者。',
            tags: [
              { phrase: 'Another surprising defensive trick', type: 'anchor', note: '同段子条目切换路标' },
              { phrase: 'dark ink', type: 'trap', note: 'instead of 排除的浅海鱿鱼做法' },
              { phrase: 'mucus', type: 'answer', note: '发光黏液核心名词' }
            ]
          },
          {
            id: 'l0c_5',
            speaker: 'Professor',
            voice: 'en-US-GuyNeural',
            text: 'Shifting from ecology to research technology, traditional bright floodlights on submarines drove fragile organisms away instantly. Consequently, modern expeditions rely on dim red lamps, since most deep-sea species are completely blind to red wavelengths.',
            zh: '从生态学转向观测技术，潜水器上传统的强探照灯会瞬间吓跑脆弱生物。因此，现代科考队改用微弱的红光灯，因为绝大多数深海物种对红光波长完全视而不见。',
            tags: [
              { phrase: 'Shifting from ecology to research technology', type: 'anchor', note: '小标题 3 上边界开窗（同时关闭生态功能段）' },
              { phrase: 'bright floodlights', type: 'trap', note: '传统失败旧装备干扰' },
              { phrase: 'red', type: 'answer', note: 'Q4 黄金答案窗：现代探灯颜色' }
            ]
          },
          {
            id: 'l0c_6',
            speaker: 'Professor',
            voice: 'en-US-GuyNeural',
            text: 'Finally, regarding medical applications, scientists now insert glowing jellyfish genes into laboratory cells so doctors can track the exact spread of cancer inside living tissue without invasive surgery.',
            zh: '最后，在医学应用方面，科学家现在将发光水母基因植入实验细胞，使医生无需侵入性手术就能追踪癌细胞在活体组织内的精确扩散。',
            tags: [
              { phrase: 'Finally, regarding medical applications', type: 'anchor', note: '小标题 4 终极上边界开窗' },
              { phrase: 'cancer', type: 'answer', note: 'Q5 黄金答案窗：追踪的疾病' }
            ]
          }
        ],
        questions: [
          {
            id: 'L0_pC_1',
            num: 1,
            type: 'text',
            maxWords: 1,
            prompt: '【小标题 1 · Chemistry】Cold light is produced when luciferin reacts with __________. (ONE WORD)',
            answer: 'oxygen',
            acceptedAnswers: ['oxygen'],
            evidenceLineId: 'l0c_2',
            paraphrasePair: ['mix a molecule called luciferin with oxygen', 'luciferin reacts with ____'],
            trapType: '开场背景巡航后首窗切入 + 排除 heat 干扰',
            hint: '听到 "Let\'s begin with the chemistry" 秒开窗，锁定 luciferin 后面与其混合的物质名。',
            explanation: '第 1 句纯背景巡航；第 2 句 "Let\'s begin with the chemistry" 精准开窗，mix A with B 同替 reacts with，答案是 oxygen。'
          },
          {
            id: 'L0_pC_2',
            num: 2,
            type: 'radio',
            prompt: '【防雪崩雷达题】假设你漏听了小标题 2（Survival Functions）里深海鱿鱼的那空，突然听到教授说出哪句话时，你必须 0.5 秒内强行关窗跳去小标题 3（Research Technology）？',
            options: [
              { key: 'A', text: 'Another surprising defensive trick occurs among deep-sea squid' },
              { key: 'B', text: 'Shifting from ecology to research technology' },
              { key: 'C', text: 'Unlike household bulbs, which waste most of their energy as heat' }
            ],
            answer: 'B',
            evidenceLineId: 'l0c_5',
            paraphrasePair: ['Shifting from ecology to research technology', '跨小标题强制止损下边界'],
            trapType: '段内小点路标 vs 跨大段关窗路标辨识',
            hint: '找那个明确告别 ecology、转向 research technology 的大段过渡句！',
            explanation: 'A 仍在生存功能大段内部；B 用 "Shifting from X to Y" 一次性完成旧段关窗 + 新大段开窗，是 Part 4 防雪崩最硬的路标！'
          },
          {
            id: 'L0_pC_3',
            num: 3,
            type: 'text',
            maxWords: 1,
            prompt: '【小标题 2 · Survival Functions】According to field data, the commonest function of bioluminescence is __________. (ONE WORD)',
            answer: 'camouflage',
            acceptedAnswers: ['camouflage'],
            evidenceLineId: 'l0c_3',
            paraphrasePair: ['the most widespread use ... is actually camouflage', 'the commonest function ... is ____'],
            trapType: '纪录片诱捕假窗（hunting lures）→ However 二号真窗',
            hint: '跳过纪录片提到的 hunting prey，听到 However + field counts reveal 后抓核心功能名词！',
            explanation: 'Turning now to survival functions 开窗后，先抛出一号假窗 glowing lures；However + actually 撬开二号真窗，most widespread 同替 commonest，答案 camouflage。'
          },
          {
            id: 'L0_pC_4',
            num: 4,
            type: 'text',
            maxWords: 1,
            prompt: '【小标题 3 · Research Technology】Modern submersibles use dim __________ lighting because deep-sea animals cannot detect it. (ONE WORD)',
            answer: 'red',
            acceptedAnswers: ['red'],
            evidenceLineId: 'l0c_5',
            paraphrasePair: ['rely on dim red lamps', 'use dim ____ lighting'],
            trapType: '传统强灯（floodlights）对比排除 + 夹心形容词',
            hint: '空前有 dim，空后有 lighting（对应 lamps），填被深海生物看不见的那种颜色！',
            explanation: 'bright floodlights 被传统失败经历排除；Consequently 开启现代方案真窗，dim ___ lamps 夹心锁死形容词 red。'
          },
          {
            id: 'L0_pC_5',
            num: 5,
            type: 'text',
            maxWords: 1,
            prompt: '【小标题 4 · Medical Applications】Jellyfish genes help clinicians monitor how __________ spreads in real time. (ONE WORD)',
            answer: 'cancer',
            acceptedAnswers: ['cancer'],
            evidenceLineId: 'l0c_6',
            paraphrasePair: ['track the exact spread of cancer', 'monitor how ____ spreads'],
            trapType: 'Finally 尾段上边界 + 动词同替（track → monitor）',
            hint: '听到 Finally, regarding medical applications 立刻聚焦，抓 doctors 追踪扩散的对象。',
            explanation: 'Finally, regarding medical applications 是最后一个小标题开窗；track = monitor，答案窗直出名词 cancer。'
          }
        ]
      }
    ],
    transfer: {
      intro: '学会“上边界开窗 + 黄金抓词 + 下边界关窗”后，真正决定你能不能考到 8.0+ 的，是在三种不同考官变体（直接开窗 / 假窗反转二号窗 / 答案前置倒装窗）里都能瞬间识别边界！完成下面 5 道跨场景全音频变式实战：',
      mutationCompare: [
        {
          badge: '变体 1 · 直接开窗窗',
          badgeClass: 'mut-var',
          quote: '"Turning to the venue, the talk will take place in the Pavilion."',
          change: '上边界路标紧接答案，无任何反转诱饵',
          why: '最干净的直球窗口：锚点一落地 1 秒内答案直接飞来，千万别因为“等反转”而把真答案放走了！'
        },
        {
          badge: '变体 2 · 假窗反转二号窗',
          badgeClass: 'mut-false',
          quote: '"We planned to charge £20—actually, council funding came through, so entry is now £12."',
          change: '一号窗故意放完美诱饵，1.5 秒后用 actually / however 重启二号窗',
          why: '听到第一个数字先轻写，保持耳朵在线多听 2 秒，直到下边界响起才把答案焊死！'
        },
        {
          badge: '变体 3 · 答案前置倒装窗',
          badgeClass: 'mut-ng',
          quote: '"Heavy silt, rather than chemical runoff, turned out to be the main cause of river blockages."',
          change: '答案词（silt）抢在题干锚点（main cause of river blockages）之前出现！',
          why: 'Band 8.0+ 高难杀招：Part 4 偶见答案在前、题干后半句锚点在后的倒装结构，要求你在上边界大话题落地后就保持 3 秒工作记忆缓存，锚点一补齐立刻回抓前面刚听到的主语！'
        }
      ],
      variants: [
        {
          id: 'L0_t1',
          badge: '变式 1 · Part 1 问句抛球 + 改口二号窗',
          title: '牙科诊所复诊时间更改',
          scenario: '英音前台与患者核对周四下午复诊时间，先报原时段再临时改为更早空档',
          accentLabel: '英音 · UK',
          audioId: 'L0_t1',
          instruction: 'Write A TIME ONLY (e.g. 2:15).',
          lines: [
            {
              id: 'l0t1_1',
              speaker: 'Patient',
              voice: 'en-GB-RyanNeural',
              text: 'Hi, I\'m calling to check my check-up time with Dr Patel this Thursday afternoon.',
              zh: '你好，我打电话核实一下这周四下午在 Patel 医生这里的复诊时间。',
              tags: [
                { phrase: 'check my check-up time', type: 'anchor', note: '上边界开窗：询问复诊时间' }
              ]
            },
            {
              id: 'l0t1_2',
              speaker: 'Receptionist',
              voice: 'en-GB-SoniaNeural',
              text: 'Let me pull up your file... yes, you were booked for 3:45, oh wait—Dr Patel had a cancellation, and since you asked for an earlier slot, I\'ve moved you to 2:15. Now, has your mobile number changed at all?',
              zh: '我调一下你的档案……对，你原本约的是 3:45，哦等等——Patel 医生有个病人取消了，既然你之前想约早一点，我把你调到了 2:15。另外，你的手机号有变动吗？',
              tags: [
                { phrase: '3:45', type: 'trap', note: '一号假窗：原本旧预约时间' },
                { phrase: 'oh wait', type: 'anchor', note: '二号真窗重启信号' },
                { phrase: '2:15', type: 'answer', note: '调整后的最终复诊时间' },
                { phrase: 'Now, has your mobile number changed', type: 'anchor', note: '下边界关窗：切去手机号题' }
              ]
            }
          ],
          type: 'text',
          maxWords: 2,
          prompt: 'Updated appointment time with Dr Patel on Thursday: __________ pm',
          answer: '2:15',
          acceptedAnswers: ['2:15', '2.15', 'two fifteen', 'quarter past two'],
          evidenceLineId: 'l0t1_2',
          paraphrasePair: ['moved you to 2:15', 'Updated appointment time'],
          trapType: 'oh wait 二号窗改期 + 下边界手机号切题',
          hint: '3:45 是原预约（were booked），听 oh wait 后面的新时间！',
          explanation: 'were booked for 3:45 是一号假窗；oh wait 触发二号窗并给出 2:15；随后的 mobile number 问句正式关窗。'
        },
        {
          id: 'L0_t2',
          badge: '变式 2 · Part 2 园区导览空间路标与排除窗',
          title: '海滨水族馆新增互动展区位置',
          scenario: '澳音导览员介绍暑期翻修后免费开放的儿童触摸池与收费影院的区别',
          accentLabel: '澳音 · AU',
          audioId: 'L0_t2',
          instruction: 'Choose the correct letter, A, B, or C.',
          lines: [
            {
              id: 'l0t2_1',
              speaker: 'Guide',
              voice: 'en-AU-NatashaNeural',
              text: 'Welcome to Sydney Harbour Aquarium, everyone! Before you wander off, a quick update on our family attractions for today.',
              zh: '欢迎来到悉尼港水族馆，各位！在大家自由参观之前，快速通报一下今天家庭展区的最新调整。',
              tags: [
                { phrase: 'family attractions', type: 'anchor', note: '上边界开窗预告' }
              ]
            },
            {
              id: 'l0t2_2',
              speaker: 'Guide',
              voice: 'en-AU-NatashaNeural',
              text: 'The 4D Reef Cinema next to the café is still undergoing sound checks until tomorrow, and the Penguin Terrace requires an extra wristband. However, our brand-new Rockpool Discovery Zone right behind the shark tunnel is open and completely free for all visitors. Now, let\'s check feeding times.',
              zh: '咖啡馆旁的 4D 珊瑚影院在明天之前还在做音效调试，企鹅露台需要另买手环。不过，就在鲨鱼隧道正后方的全新潮池探索区今天已开放，而且对所有游客完全免费。接下来看看喂食时间。',
              tags: [
                { phrase: '4D Reef Cinema', type: 'trap', note: '调试关闭干扰项' },
                { phrase: 'Penguin Terrace', type: 'trap', note: '需额外收费手环干扰项' },
                { phrase: 'However', type: 'anchor', note: '排除两个假窗后开启真窗！' },
                { phrase: 'Rockpool Discovery Zone', type: 'answer', note: '唯一免费开放的家庭展区' },
                { phrase: 'Now, let\'s check feeding times', type: 'anchor', note: '下边界关窗：切入喂食时间' }
              ]
            }
          ],
          type: 'radio',
          options: [
            { key: 'A', text: 'The 4D Reef Cinema' },
            { key: 'B', text: 'The Penguin Terrace' },
            { key: 'C', text: 'The Rockpool Discovery Zone' }
          ],
          prompt: 'Which family attraction is both open today and included in the standard ticket?',
          answer: 'C',
          evidenceLineId: 'l0t2_2',
          paraphrasePair: ['open and completely free for all visitors', 'open today and included in the standard ticket'],
          trapType: '双假窗连排（维修/另收费）→ However 开启三号真窗',
          hint: 'A 在调试，B 要额外手环，听 However 后面的展区名称！',
          explanation: '考官连放两个干扰窗（A 未开放、B 需额外付费），直到 However 才打开真窗吐出 Rockpool Discovery Zone，并在 "Now, let\'s check feeding times" 干净关窗。'
        },
        {
          id: 'L0_t3',
          badge: '变式 3 · Part 3 学术讨论共识二号窗',
          title: '城市交通噪音研究方法敲定',
          scenario: '美音两名研究生讨论为何放弃人工蹲点计数，改用现有路灯麦克风数据',
          accentLabel: '美音 · US',
          audioId: 'L0_t3',
          instruction: 'Choose the correct letter, A, B, or C.',
          lines: [
            {
              id: 'l0t3_1',
              speaker: 'Chloe',
              voice: 'en-US-JennyNeural',
              text: 'So for our traffic noise paper, how should we gather weekday decibel figures without blowing our whole budget?',
              zh: '那咱们这篇交通噪音论文，怎么在不爆预算的前提下收集工作日的分贝数据呢？',
              tags: [
                { phrase: 'how should we gather weekday decibel figures', type: 'anchor', note: '上边界开窗问句：数据采集方式' }
              ]
            },
            {
              id: 'l0t3_2',
              speaker: 'Noah',
              voice: 'en-US-GuyNeural',
              text: 'I thought we could hire undergrads to stand at intersections with handheld meters, though paying four people for two weeks would cost a fortune.',
              zh: '我原以为可以雇本科生拿手持分贝仪在路口蹲点，不过给四个人发两周工资太烧钱了。',
              tags: [
                { phrase: 'handheld meters', type: 'trap', note: '一号假窗：超预算被自我否定' }
              ]
            },
            {
              id: 'l0t3_3',
              speaker: 'Chloe',
              voice: 'en-US-JennyNeural',
              text: 'True. Actually, the city council already publishes live audio logs from microphones mounted on streetlights—we can download a full month for zero dollars! Noah? Let\'s definitely do that, then move straight to designing our maps.',
              zh: '确实。其实市政厅已经公开了安装在路灯上的麦克风实时音频日志——我们可以零成本下载整整一个月的数据！Noah 你说呢？那咱们肯定用这个方案，然后直接开始画地图吧。',
              tags: [
                { phrase: 'Actually', type: 'anchor', note: '二号真窗开启！' },
                { phrase: 'microphones mounted on streetlights', type: 'answer', note: '零成本市政公开数据源' },
                { phrase: 'then move straight to designing our maps', type: 'anchor', note: '下边界关窗：数据方式敲定，切往制图阶段' }
              ]
            }
          ],
          type: 'radio',
          options: [
            { key: 'A', text: 'Hiring undergraduates with handheld meters' },
            { key: 'B', text: 'Downloading public council data from streetlight microphones' },
            { key: 'C', text: 'Asking local residents to record sound on their phones' }
          ],
          prompt: 'How do Chloe and Noah decide to obtain weekday traffic noise data?',
          answer: 'B',
          evidenceLineId: 'l0t3_3',
          paraphrasePair: ['city council already publishes live audio logs from microphones mounted on streetlights', 'Downloading public council data from streetlight microphones'],
          trapType: '预算否决一号窗 + Actually 开启免费数据源二号窗',
          hint: 'A 因太贵被否，C 原文未提，聚焦 Actually 后面的市政公开方案！',
          explanation: '问句抛球开窗后，Noah 自己否决了手持分贝仪（A），Chloe 用 Actually 打开二号真窗给出路灯麦克风公开日志（B），并用 designing our maps 关窗。'
        },
        {
          id: 'L0_t4',
          badge: '变式 4 · Part 4 答案前置倒装窗（高难 8.5）',
          title: '沙漠甲虫集水仿生膜研究',
          scenario: '英音材料学讲师倒装陈述纳米比亚沙漠甲虫壳面材质如何捕雾集水',
          accentLabel: '英音 · UK',
          audioId: 'L0_t4',
          instruction: 'Write ONE WORD ONLY.',
          lines: [
            {
              id: 'l0t4_1',
              speaker: 'Lecturer',
              voice: 'en-GB-SoniaNeural',
              text: 'Turning now to the microscopic structure of the Namib beetle\'s wing case, engineers were amazed by how efficiently it harvests drinking water from morning fog.',
              zh: '现在转向纳米比亚甲虫鞘翅的微观结构，工程师们惊叹于它从晨雾中收集饮用水的高效率。',
              tags: [
                { phrase: 'Turning now to the microscopic structure', type: 'anchor', note: '上边界开窗：微观结构小标题' }
              ]
            },
            {
              id: 'l0t4_2',
              speaker: 'Lecturer',
              voice: 'en-GB-SoniaNeural',
              text: 'Microscopic bumps coated in smooth wax—rather than deep grooves, as earlier biologists guessed—actually direct each condensed droplet straight toward the insect\'s mouth. Aside from water harvesting, let\'s examine how the shell reflects heat.',
              zh: '覆盖着光滑蜡质的微小凸起——而非早期生物学家猜测的深沟槽——才是真正把每滴凝结水珠直接引向甲虫口器的结构。除了集水之外，我们来看看外壳如何反射热量。',
              tags: [
                { phrase: 'wax', type: 'answer', note: '答案前置倒装窗：wax 抢在锚点 direct droplet 之前出现！' },
                { phrase: 'deep grooves', type: 'trap', note: 'rather than 后的早期误猜干扰' },
                { phrase: 'direct each condensed droplet', type: 'anchor', note: '后置锚点补齐：确认前面刚听到的 wax 就是答案' },
                { phrase: 'Aside from water harvesting', type: 'anchor', note: '下边界关窗：集水考完，切入热反射下一题！' }
              ]
            }
          ],
          type: 'text',
          maxWords: 1,
          prompt: 'Water droplets are guided toward the beetle\'s mouth by tiny bumps covered with __________. (ONE WORD)',
          answer: 'wax',
          acceptedAnswers: ['wax'],
          evidenceLineId: 'l0t4_2',
          paraphrasePair: ['coated in smooth wax', 'covered with ____'],
          trapType: '答案前置倒装窗（主语先出答案，谓语后补题干锚点）',
          hint: 'coated in 同替 covered with，不要等听到 mouth 才开始竖耳朵，上边界一开就得缓存主语里的物质名词！',
          explanation: '这是典型 Band 8.5 倒装窗：题干把 covered with ____ 放在句末，但音频在句首主语 "bumps coated in smooth wax" 就先抛出了答案 wax，随后才念出 "direct droplet toward the mouth"！靠第 1 句上边界提前开机就能稳稳缓存抓到。'
        },
        {
          id: 'L0_t5',
          badge: '变式 5 · Part 4 下边界止损 + 重音峰抓词',
          title: '古维京船只橡木防腐工艺',
          scenario: '澳音考古学家在两段快速切换中解释维京人如何处理造船木材并转入帆布织造',
          accentLabel: '澳音 · AU',
          audioId: 'L0_t5',
          instruction: 'Write ONE WORD ONLY.',
          lines: [
            {
              id: 'l0t5_1',
              speaker: 'Lecturer',
              voice: 'en-AU-WilliamNeural',
              text: 'Shipbuilders preferred green oak because splitting planks along the grain preserved natural flexibility during Atlantic storms.',
              zh: '造船工偏爱新鲜橡木，因为顺着木纹劈开木板可以在大西洋风暴中保留天然韧性。',
              tags: [
                { phrase: 'natural flexibility', type: 'anchor', note: '上一考点（船体韧性）收尾' }
              ]
            },
            {
              id: 'l0t5_2',
              speaker: 'Lecturer',
              voice: 'en-AU-WilliamNeural',
              text: 'Moving from hull timber to sail production, researchers calculated that weaving a single longship sail required wool from roughly two hundred sheep—a labour-intensive task that took several winters. Next, we\'ll examine their iron anchors.',
              zh: '从船体木材转向风帆制作，研究人员推算织造一张维京长船风帆需要大约两百只羊的羊毛——这项耗费心血的工作要花上好几个冬天。接下来，我们将研究他们的铁锚。',
              tags: [
                { phrase: 'Moving from hull timber to sail production', type: 'anchor', note: '强下边界关窗 + 新题上边界：风帆制作！' },
                { phrase: 'wool', type: 'answer', note: '重音峰落点：风帆核心原料' },
                { phrase: 'Next, we\'ll examine their iron anchors', type: 'anchor', note: '下边界关窗：风帆题结束，切入铁锚！' }
              ]
            }
          ],
          type: 'text',
          maxWords: 1,
          prompt: 'Sail Production — Raw material woven into each Viking longship sail: __________. (ONE WORD)',
          answer: 'wool',
          acceptedAnswers: ['wool'],
          evidenceLineId: 'l0t5_2',
          paraphrasePair: ['weaving a single longship sail required wool', 'Raw material woven into each Viking longship sail'],
          trapType: '跨段路标瞬间开窗 + 排除 oak（上段）与 iron（下段）干扰',
          hint: '听到 Moving from hull timber to sail production 立刻开机，不要把上段的 oak 或下段的 iron 填错行！',
          explanation: '"Moving from hull timber to sail production" 划出清晰上边界，重音清晰落在新原料 wool 上；随后的 "Next, we\'ll examine their iron anchors" 立刻关窗防止把 iron 串题。'
        }
      ],
      paraphraseChain: [
        {
          coreMeaning: '上边界开启新话题 / 换段路标',
          expressions: ['Turning now to', 'Moving on to', 'Let\'s begin with', 'In terms of', 'As for', 'Shifting from X to Y']
        },
        {
          coreMeaning: '假窗反转 / 开启二号窗',
          expressions: ['actually', 'oh wait / hang on', 'however / yet', 'rather than', 'on second thought', 'we used to... now']
        },
        {
          coreMeaning: '聚焦答案核心 / 语音强调提示',
          expressions: ['specifically', 'the primary role was', 'the only item required', 'what really matters is', 'in fact']
        },
        {
          coreMeaning: '下边界结束本段 / 切换下一考点',
          expressions: ['So much for...', 'Aside from that', 'Now regarding...', 'Before we move on', 'Next, we\'ll examine', 'Finally']
        }
      ],
      examinerChallenges: [
        {
          prompt: '【考官视角反推 #1】在 Part 1 中，题干是 "Delivery address: ________ Avenue"。如果你刚听到客户说 "Send it to 18 Park Avenue"，此时最符合 Band 8.5 考官设计逻辑的动作是？',
          options: [
            '立刻写下 18 Park，然后马上低头死盯下一题不再听这句话的尾巴',
            '轻写 18 Park 并保持耳朵悬停 2–3 秒，确认没有 "oh sorry, I moved last week" 或下边界新问题再锁死',
            '故意不写 18 Park，因为第一个说的 100% 一定是错的'
          ],
          correctIndex: 1,
          explanation: '并不是所有第一答案都是陷阱（约 40% 是直接开窗真答案），所以绝不能直接拒写；但也绝不能写完就关机——正确姿势是“先轻写 + 悬停 2 秒防二号窗 + 听见下边界再锁死”！'
        },
        {
          prompt: '【考官视角反推 #2】Part 4 讲座里，Q34 已经过去了 5 秒你仍一片空白，这时教授突然放慢并拔高声调说出了 Q35 的定位词 "coastal erosion"。为什么考官故意在 Part 4 不留停顿？你该如何应对？',
          options: [
            '考官就是在测你的“窗口切换与止损能力”：0.5 秒内把 Q34 留白，全力接住 Q35 黄金答案窗',
            '立刻在脑中倒带重播刚才那 5 秒的话，争取把 Q34 抢救回来再追 Q35',
            '把刚听到的 coastal erosion 填进 Q34，然后盲猜 Q35'
          ],
          correctIndex: 0,
          explanation: '人类短时听觉工作记忆无法同时“回放旧句”和“编码新句”！强行抢救 Q34 只会让 Q35–Q38 一起崩盘；听到下边界路标秒切止损，才是考官真正放过你的绿色通道。'
        }
      ],
      checklist: [
        '开听前 20 秒不仅划当前题空格前锚点（上边界），还用余光瞄准了下一题小标题或首词（下边界）。',
        '遇到寒暄、欢迎词和宏观背景介绍时主动降档至 40% 省电巡航，把满血专注留给 3–5 秒黄金答案窗。',
        '写下第一个候选答案后，固定多听 2 秒防 actually / oh wait / however 开启“转折二号窗”。',
        '一旦下边界路标响起，哪怕上一空漏听也 0.5 秒果断止损跳题，绝不恋战引发雪崩！'
      ]
    }
  },

  /* ============================================================================
   * 2. buzzerLevels: 12 Playable Levels for 「🚨 听音拍灯 · 抓出答案窗口」
   * ============================================================================ */
  buzzerLevels: [
    /* ---------- Part 1 (3 levels: UK / AU / US) ---------- */
    {
      id: 'bw01',
      audioId: 'bw01',
      part: 'Part 1',
      accentLabel: '英音 · UK',
      windowType: '转折二号窗',
      title: '健身房私教预约改期',
      questionStem: 'Confirmed personal training day: ____________',
      targetHint: '盯住「私教确认日期」相关词，警惕先说后改！',
      openerCue: 'oh wait, my knee physio is on Tuesday, so let\'s lock in...',
      closerCue: 'Now about your locker key...',
      lines: [
        {
          id: 'bw01_1',
          speaker: 'Trainer',
          voice: 'en-GB-RyanNeural',
          text: 'Morning Hannah, great to see you back at Meadow Gym after your holiday in Spain—did you manage to get much sunshine?',
          zh: '早安 Hannah，真高兴看到你在西班牙度假后回到草地健身房——那边阳光充足吗？',
          role: 'cruise',
          tags: [
            { phrase: 'after your holiday in Spain', type: 'anchor', note: '巡航寒暄区，还没进入预约正题' }
          ]
        },
        {
          id: 'bw01_2',
          speaker: 'Hannah',
          voice: 'en-GB-SoniaNeural',
          text: 'Loads of sunshine, thanks! Anyway, about our weekly strength session—I was thinking we could meet every Tuesday morning at nine.',
          zh: '阳光超足，谢谢！言归正传，说到我们每周的力量私教课——我在想可以每周二早上九点碰头。',
          role: 'bait',
          tags: [
            { phrase: 'every Tuesday morning', type: 'trap', note: '一号假窗：先提议的周二尚未确认' }
          ]
        },
        {
          id: 'bw01_3',
          speaker: 'Hannah',
          voice: 'en-GB-SoniaNeural',
          text: 'Oh wait, I completely forgot my knee physio is already booked on Tuesday, so let\'s lock in Thursday morning instead for all six sessions.',
          zh: '哦等等，我完全忘了我的膝盖理疗已经约在周二了，所以我们把全部六节课都敲定在周四早上吧。',
          role: 'answer',
          tags: [
            { phrase: 'Oh wait', type: 'anchor', note: '二号真窗重启信号！' },
            { phrase: 'Thursday morning', type: 'answer', note: '黄金答案窗：最终锁定周四' }
          ]
        },
        {
          id: 'bw01_4',
          speaker: 'Trainer',
          voice: 'en-GB-RyanNeural',
          text: 'Thursday at nine works brilliantly. Now about your locker key—do you still have the blue wristband from last term, or need a fresh one?',
          zh: '周四九点非常合适。接下来关于你的储物柜钥匙——你还留着上学期的蓝色手环吗，还是需要换一个新的？',
          role: 'closer',
          tags: [
            { phrase: 'Now about your locker key', type: 'anchor', note: '下边界关窗：彻底切去储物柜钥匙话题' }
          ]
        }
      ],
      followUpQ: {
        prompt: '刚才那个黄金窗口里，最终确定的私教日期是哪天？',
        options: ['A. Tuesday', 'B. Thursday', 'C. Friday'],
        answer: 'B',
        explanation: '第 2 句的 Tuesday 被第 3 句 "Oh wait... knee physio" 彻底推翻，黄金窗口内由 "so let\'s lock in Thursday" 敲定周四！'
      }
    },
    {
      id: 'bw02',
      audioId: 'bw02',
      part: 'Part 1',
      accentLabel: '澳音 · AU',
      windowType: '问句抛球窗',
      title: '租房中介核对宠物押金',
      questionStem: 'Current refundable pet bond: $ ________',
      targetHint: '过滤旧条款报价，等中介回答最新宠物押金数额！',
      openerCue: 'So how much is the refundable pet bond this year?',
      closerCue: 'Moving on to your car space...',
      lines: [
        {
          id: 'bw02_1',
          speaker: 'Agent',
          voice: 'en-AU-NatashaNeural',
          text: 'Thanks for popping into Harbour Rentals, Liam—congratulations on having your application approved for the two-bedroom apartment on Bay Street.',
          zh: '谢谢你顺道来海港租房中介，Liam——恭喜你的湾街两居室租房申请获批啦。',
          role: 'cruise',
          tags: [
            { phrase: 'application approved', type: 'anchor', note: '恭喜寒暄巡航区' }
          ]
        },
        {
          id: 'bw02_2',
          speaker: 'Liam',
          voice: 'en-AU-WilliamNeural',
          text: 'Cheers! Since I\'m bringing my golden retriever, I checked an old brochure that mentioned a pet bond of one hundred and eighty dollars.',
          zh: '多谢！因为我要带我的金毛一起住，我看了一本旧手册上写着宠物押金是 180 澳元。',
          role: 'bait',
          tags: [
            { phrase: 'one hundred and eighty dollars', type: 'trap', note: '一号假窗：旧手册上的过期金额' }
          ]
        },
        {
          id: 'bw02_3',
          speaker: 'Liam',
          voice: 'en-AU-WilliamNeural',
          text: 'So how much is the refundable pet bond this year, just so I can transfer the exact amount before Friday?',
          zh: '那今年可退还的宠物押金具体是多少呢，好让我周五前把准确金额转过去？',
          role: 'opener',
          tags: [
            { phrase: 'how much is the refundable pet bond this year', type: 'anchor', note: '上边界问句抛球：正式开窗！' }
          ]
        },
        {
          id: 'bw02_4',
          speaker: 'Agent',
          voice: 'en-AU-NatashaNeural',
          text: 'That leaflet is two years out of date—under this season\'s updated strata rules, the refundable pet bond is two hundred and forty dollars.',
          zh: '那份传单过期两年了——按本季更新的物业规定，可退还的宠物押金是 240 澳元。',
          role: 'answer',
          tags: [
            { phrase: 'two hundred and forty dollars', type: 'answer', note: '黄金答案窗：当前最新押金 240' }
          ]
        },
        {
          id: 'bw02_5',
          speaker: 'Agent',
          voice: 'en-AU-NatashaNeural',
          text: 'Moving on to your car space, you\'ll receive one underground swipe card when you collect the front door keys on Monday.',
          zh: '接下来说到你的车位，周一你来取大门钥匙时会领到一张地下车库门禁卡。',
          role: 'closer',
          tags: [
            { phrase: 'Moving on to your car space', type: 'anchor', note: '下边界关窗：切入车位门禁卡' }
          ]
        }
      ],
      followUpQ: {
        prompt: '本季最新可退还的宠物押金是多少澳元？',
        options: ['A. $180', 'B. $220', 'C. $240'],
        answer: 'C',
        explanation: '$180 来自过期两年的旧传单（假窗），问句抛球后中介在黄金窗里给出最新金额 $240。'
      }
    },
    {
      id: 'bw03',
      audioId: 'bw03',
      part: 'Part 1',
      accentLabel: '美音 · US',
      windowType: '夹心限定窗',
      title: '社区图书馆陶艺课教室变更',
      questionStem: 'Temporary venue for Saturday pottery class: ____________',
      targetHint: '注意听主厅为何停用，抓下本周临时迁移后的教室名！',
      openerCue: 'so this Saturday\'s pottery group is temporarily moving into...',
      closerCue: 'Lastly, about the clay and glaze materials...',
      lines: [
        {
          id: 'bw03_1',
          speaker: 'Librarian',
          voice: 'en-US-JennyNeural',
          text: 'Good afternoon, Maplewood Public Library! We\'re thrilled to see so many new faces signing up for our autumn community craft series.',
          zh: '下午好，枫林公共图书馆！非常高兴看到这么多新面孔报名我们的秋季社区手作系列课。',
          role: 'cruise',
          tags: [
            { phrase: 'autumn community craft series', type: 'anchor', note: '欢迎寒暄巡航句' }
          ]
        },
        {
          id: 'bw03_2',
          speaker: 'Librarian',
          voice: 'en-US-JennyNeural',
          text: 'Normally our pottery classes take place in the Main Hall on the ground floor, but painters are varnishing the floorboards all weekend.',
          zh: '平时我们的陶艺课都在一楼大厅上课，但油漆工整个周末都要给地板刷清漆。',
          role: 'bait',
          tags: [
            { phrase: 'Main Hall', type: 'trap', note: '一号假窗：平时地点，本周刷漆停用' }
          ]
        },
        {
          id: 'bw03_3',
          speaker: 'Librarian',
          voice: 'en-US-JennyNeural',
          text: 'Because of that, this Saturday\'s pottery group is temporarily moving upstairs into the Annex Room right beside the quiet study corner.',
          zh: '正因如此，本周六的陶艺班临时搬到楼上的附楼活动室，就在安静自习角旁边。',
          role: 'answer',
          tags: [
            { phrase: 'temporarily moving upstairs into', type: 'anchor', note: '夹心开窗词：锁定临时教室' },
            { phrase: 'Annex Room', type: 'answer', note: '黄金答案窗：临时场地 Annex Room' }
          ]
        },
        {
          id: 'bw03_4',
          speaker: 'Librarian',
          voice: 'en-US-JennyNeural',
          text: 'Lastly, about the clay and glaze materials, there is a small twelve-dollar supply charge payable by card when you arrive.',
          zh: '最后说到陶土和釉料，到场时需刷卡支付 12 美元的小额材料费。',
          role: 'closer',
          tags: [
            { phrase: 'Lastly, about the clay and glaze materials', type: 'anchor', note: '下边界关窗：场地讲完，切入材料费' }
          ]
        }
      ],
      followUpQ: {
        prompt: '本周六陶艺课临时搬到了哪个房间？',
        options: ['A. The Main Hall', 'B. The Annex Room', 'C. The Quiet Study Corner'],
        answer: 'B',
        explanation: 'Main Hall 在刷漆（假窗），Quiet Study Corner 只是旁边的方位参照物，真正临时教室是 Annex Room。'
      }
    },

    /* ---------- Part 2 (3 levels: UK / AU / US) ---------- */
    {
      id: 'bw04',
      audioId: 'bw04',
      part: 'Part 2',
      accentLabel: '英音 · UK',
      windowType: '旧址排除二号窗',
      title: '植物园大巴落客新大门',
      questionStem: 'Current coach drop-off entrance: ____________ Gate',
      targetHint: '旧入口因施工关闭，盯紧今年新建好的大巴专用门！',
      openerCue: 'starting this month, every tour bus pulls straight up to...',
      closerCue: 'Before we head inside, a quick word on café hours...',
      lines: [
        {
          id: 'bw04_1',
          speaker: 'Guide',
          voice: 'en-GB-SoniaNeural',
          text: 'Good morning everyone and welcome to Kew Valley Botanic Gardens, which has been welcoming plant enthusiasts for nearly two hundred years.',
          zh: '各位早上好，欢迎来到丘谷植物园，这里迎接植物爱好者已有近两百年历史。',
          role: 'cruise',
          tags: [
            { phrase: 'nearly two hundred years', type: 'anchor', note: '欢迎致辞巡航区' }
          ]
        },
        {
          id: 'bw04_2',
          speaker: 'Guide',
          voice: 'en-GB-SoniaNeural',
          text: 'If you visited us last summer, your coach probably dropped you off at the South Gate, though that roadway is closed for bridge repairs.',
          zh: '如果你去年夏天来过，大巴可能把你放在南门，不过那条车道因桥梁维修现已封闭。',
          role: 'bait',
          tags: [
            { phrase: 'South Gate', type: 'trap', note: '一号假窗：去年旧落客门，已修桥封闭' }
          ]
        },
        {
          id: 'bw04_3',
          speaker: 'Guide',
          voice: 'en-GB-SoniaNeural',
          text: 'Instead, starting this month, every tour bus pulls straight up to our newly widened West Gate, where wheelchair ramps are ready right outside.',
          zh: '取而代之，从本月起，所有旅游大巴都直接停靠在我们新拓宽的西门，门外直接配有无障碍坡道。',
          role: 'answer',
          tags: [
            { phrase: 'Instead, starting this month', type: 'anchor', note: '二号真窗重启！' },
            { phrase: 'West Gate', type: 'answer', note: '黄金答案窗：当前大巴落客门' }
          ]
        },
        {
          id: 'bw04_4',
          speaker: 'Guide',
          voice: 'en-GB-SoniaNeural',
          text: 'Before we head inside, a quick word on café opening hours: hot lunches are served from half past eleven until three o\'clock.',
          zh: '入园前顺便提一下咖啡馆营业时间：热食午餐从十一点半供应到下午三点。',
          role: 'closer',
          tags: [
            { phrase: 'a quick word on café opening hours', type: 'anchor', note: '下边界关窗：切入餐饮时间' }
          ]
        }
      ],
      followUpQ: {
        prompt: '本月起旅游大巴改在植物园哪扇门落客？',
        options: ['A. South Gate', 'B. East Gate', 'C. West Gate'],
        answer: 'C',
        explanation: 'South Gate 因修桥封闭（假窗），Instead + starting this month 开启二号窗锁定 West Gate。'
      }
    },
    {
      id: 'bw05',
      audioId: 'bw05',
      part: 'Part 2',
      accentLabel: '澳音 · AU',
      windowType: '时间轴反转窗',
      title: '海岸徒步团接驳车发车改时',
      questionStem: 'Updated shuttle departure time tomorrow: ____________ am',
      targetHint: '宣传册印的时间作废！盯紧为了避开烈日改后的新发车时间！',
      openerCue: 'to beat the midday heat, our driver will leave promptly at...',
      closerCue: 'Now, regarding what to pack in your daypack...',
      lines: [
        {
          id: 'bw05_1',
          speaker: 'Leader',
          voice: 'en-AU-WilliamNeural',
          text: 'G\'day hikers! Thanks for joining tomorrow\'s Great Ocean Cliff Walk—the weather forecast looks crystal clear with light coastal breezes.',
          zh: '徒步伙伴们好！感谢参加明天的大洋悬崖徒步——天气预报显示晴空万里，还伴着微风。',
          role: 'cruise',
          tags: [
            { phrase: 'weather forecast looks crystal clear', type: 'anchor', note: '天气暖场巡航句' }
          ]
        },
        {
          id: 'bw05_2',
          speaker: 'Leader',
          voice: 'en-AU-WilliamNeural',
          text: 'Please pay close attention to one urgent schedule change: the printed itinerary says our coastal shuttle departs the hotel at eight fifteen.',
          zh: '请务必留意一项紧急行程变动：纸质行程单上写着海岸接驳车 8:15 从酒店发车。',
          role: 'bait',
          tags: [
            { phrase: 'eight fifteen', type: 'trap', note: '一号假窗：纸质行程单上的旧时间' }
          ]
        },
        {
          id: 'bw05_3',
          speaker: 'Leader',
          voice: 'en-AU-WilliamNeural',
          text: 'However, to beat the midday heat on the exposed ridge, our driver will now leave promptly at seven forty-five, so grab breakfast early.',
          zh: '然而，为了避开裸露山脊上的正午酷热，司机明天将准时于 7:45 发车，所以请早点吃早餐。',
          role: 'answer',
          tags: [
            { phrase: 'However', type: 'anchor', note: '转折二号窗开启！' },
            { phrase: 'seven forty-five', type: 'answer', note: '黄金答案窗：提前后的新发车时间 7:45' }
          ]
        },
        {
          id: 'bw05_4',
          speaker: 'Leader',
          voice: 'en-AU-WilliamNeural',
          text: 'Now, regarding what to pack in your daypack, make sure you carry at least two litres of water plus a wide-brimmed hat.',
          zh: '接下来关于随身背包里该带什么，请务必带足至少两升饮用水和一顶宽檐防晒帽。',
          role: 'closer',
          tags: [
            { phrase: 'Now, regarding what to pack', type: 'anchor', note: '下边界关窗：发车时间完毕，切入装备清单' }
          ]
        }
      ],
      followUpQ: {
        prompt: '明天接驳车调整后的准点发车时间是？',
        options: ['A. 7:45 am', 'B. 8:15 am', 'C. 8:45 am'],
        answer: 'A',
        explanation: '8:15 是纸质旧行程（假窗），However 开启二号窗把时间提前到了 7:45 am。'
      }
    },
    {
      id: 'bw06',
      audioId: 'bw06',
      part: 'Part 2',
      accentLabel: '美音 · US',
      windowType: '免费项目筛选窗',
      title: '科学博物馆家庭日免票展厅',
      questionStem: 'Gallery offering free entry this weekend: ____________',
      targetHint: '过滤需要预约或收费的展厅，盯紧“免票开放”的那个展区！',
      openerCue: 'one highlight that won\'t cost you a cent this Saturday and Sunday is...',
      closerCue: 'Before you leave, don\'t miss the museum bookstore...',
      lines: [
        {
          id: 'bw06_1',
          speaker: 'Announcer',
          voice: 'en-US-GuyNeural',
          text: 'Welcome to the Pacific Science Museum\'s annual Discovery Weekend, celebrating interactive learning for curious minds of every age.',
          zh: '欢迎来到太平洋科学博物馆年度探索周末，为各年龄段充满好奇心的观众打造互动学习体验。',
          role: 'cruise',
          tags: [
            { phrase: 'annual Discovery Weekend', type: 'anchor', note: '开场播报巡航区' }
          ]
        },
        {
          id: 'bw06_2',
          speaker: 'Announcer',
          voice: 'en-US-GuyNeural',
          text: 'Please remember that our popular Space Dome laser show and the Robotics Arena both require paid timed tickets at the front desk.',
          zh: '请记住，我们热门的太空穹顶激光秀和机器人竞技场均需在前台购买分时收费门票。',
          role: 'bait',
          tags: [
            { phrase: 'Space Dome', type: 'trap', note: '假窗 1：需购票' },
            { phrase: 'Robotics Arena', type: 'trap', note: '假窗 2：需购票' }
          ]
        },
        {
          id: 'bw06_3',
          speaker: 'Announcer',
          voice: 'en-US-GuyNeural',
          text: 'If you\'re looking for an exhibition that won\'t cost you a single cent, we have special news for families visiting this weekend.',
          zh: '如果你正在寻找一分钱不花的展览，我们本周末为家庭游客准备了特别福利。',
          role: 'opener',
          tags: [
            { phrase: 'won\'t cost you a single cent', type: 'anchor', note: '上边界开窗：同替 free entry！' }
          ]
        },
        {
          id: 'bw06_4',
          speaker: 'Announcer',
          voice: 'en-US-GuyNeural',
          text: 'Thanks to a community grant, admission to our entire Marine Wing—including the kelp forest tank—is completely free all Saturday and Sunday.',
          zh: '得益于社区资助，整个海洋展馆——包括巨藻森林水箱——周六周日两天全程免费入场。',
          role: 'answer',
          tags: [
            { phrase: 'Marine Wing', type: 'answer', note: '黄金答案窗：免费开放展馆 Marine Wing' }
          ]
        },
        {
          id: 'bw06_5',
          speaker: 'Announcer',
          voice: 'en-US-GuyNeural',
          text: 'Before you head home, don\'t miss the museum bookstore near the north exit, where members enjoy fifteen percent off science kits.',
          zh: '离馆前别错过北出口旁的博物馆书店，会员购买科学实验盒可享八五折优惠。',
          role: 'closer',
          tags: [
            { phrase: 'Before you head home, don\'t miss the museum bookstore', type: 'anchor', note: '下边界关窗：切入书店折扣' }
          ]
        }
      ],
      followUpQ: {
        prompt: '本周末全天免费向家庭游客开放的是哪个展厅？',
        options: ['A. Space Dome', 'B. Marine Wing', 'C. Robotics Arena'],
        answer: 'B',
        explanation: 'Space Dome 与 Robotics Arena 都要收费购票（假窗）；won\'t cost you a single cent 开窗后锁定 Marine Wing。'
      }
    },

    /* ---------- Part 3 (3 levels: UK / AU / US) ---------- */
    {
      id: 'bw07',
      audioId: 'bw07',
      part: 'Part 3',
      accentLabel: '英音 · UK',
      windowType: '共识拍板二号窗',
      title: '社会学课题调研方法定案',
      questionStem: 'Research method both students finally agree on: ____________',
      targetHint: '第一个提议会被队友否掉！等到两人达成共识拍板那一刻再拍灯！',
      openerCue: 'Fair enough—let\'s switch to...',
      closerCue: 'Right, next we\'d better fill in the ethics approval form...',
      lines: [
        {
          id: 'bw07_1',
          speaker: 'Oliver',
          voice: 'en-GB-RyanNeural',
          text: 'Thanks for meeting me in the café, Priya—our research design outline is due on Thursday, so we should agree on our fieldwork plan today.',
          zh: '谢谢你在咖啡馆跟我碰头，Priya——我们的研究设计提纲周四就要交，所以今天得把田野调研方案敲定。',
          role: 'cruise',
          tags: [
            { phrase: 'agree on our fieldwork plan today', type: 'anchor', note: '讨论开场巡航句' }
          ]
        },
        {
          id: 'bw07_2',
          speaker: 'Oliver',
          voice: 'en-GB-RyanNeural',
          text: 'My first instinct was to send out an online questionnaire to retired commuters, because we could gather hundreds of replies effortlessly.',
          zh: '我第一直觉是给退休通勤族发在线问卷，因为这样轻轻松松就能收回几百份回复。',
          role: 'bait',
          tags: [
            { phrase: 'online questionnaire', type: 'trap', note: '一号假窗：Oliver 单方初稿提议' }
          ]
        },
        {
          id: 'bw07_3',
          speaker: 'Priya',
          voice: 'en-GB-SoniaNeural',
          text: 'Hmm, the snag is many older residents ignore web links, skewing our sample—what if we ran structured interviews at the local library instead?',
          zh: '嗯，问题在于很多老年居民压根不点网页链接，样本会严重偏斜——不如我们在当地图书馆做结构化访谈？',
          role: 'opener',
          tags: [
            { phrase: 'the snag is', type: 'anchor', note: '反驳开窗：否决问卷，抛新方案' },
            { phrase: 'structured interviews', type: 'anchor', note: '核心候选方案，等搭档表态拍板' }
          ]
        },
        {
          id: 'bw07_4',
          speaker: 'Oliver',
          voice: 'en-GB-RyanNeural',
          text: 'Fair enough, you\'ve convinced me—let\'s scrap the survey and go ahead with structured interviews so we capture genuine detail.',
          zh: '说得在理，你说服我了——咱们取消问卷，就按结构化访谈来推进，这样能抓到真实细节。',
          role: 'answer',
          tags: [
            { phrase: 'you\'ve convinced me', type: 'anchor', note: '双方共识拍板瞬间！' },
            { phrase: 'structured interviews', type: 'answer', note: '黄金答案窗：一致同意的最终方法' }
          ]
        },
        {
          id: 'bw07_5',
          speaker: 'Priya',
          voice: 'en-GB-SoniaNeural',
          text: 'Great! Right, next we\'d better fill in the ethics approval form before the committee stops accepting submissions this Friday.',
          zh: '太好了！那接下来咱们得趁委员会本周五截止前，把伦理审批表填好。',
          role: 'closer',
          tags: [
            { phrase: 'next we\'d better fill in the ethics approval form', type: 'anchor', note: '下边界关窗：切去伦理表事项' }
          ]
        }
      ],
      followUpQ: {
        prompt: '两位同学最终一致同意采用的调研方法是？',
        options: ['A. Online questionnaires', 'B. Structured interviews', 'C. Telephone polls'],
        answer: 'B',
        explanation: 'online questionnaire 因老年样本偏差被 Priya 否决（假窗），Oliver 用 "you\'ve convinced me... go ahead with structured interviews" 拍板锁死 B。'
      }
    },
    {
      id: 'bw08',
      audioId: 'bw08',
      part: 'Part 3',
      accentLabel: '澳音 · AU',
      windowType: '否定排除窗',
      title: '土木工程课模型桥梁选材',
      questionStem: 'Final material chosen for the bridge deck: ____________',
      targetHint: '听清哪种材料刚测试就断了，抓住替代它的高韧性新材料！',
      openerCue: 'so we\'ve switched the entire bridge deck to...',
      closerCue: 'Anyway, moving on to next Tuesday\'s load test...',
      lines: [
        {
          id: 'bw08_1',
          speaker: 'Toby',
          voice: 'en-AU-WilliamNeural',
          text: 'Hey Grace, I just checked the workshop roster and our civil engineering team has the laser cutter booked for two hours tomorrow afternoon.',
          zh: '嘿 Grace，我刚查了车间排期，咱们土木工程小组明天下午约到了两小时激光切割机。',
          role: 'cruise',
          tags: [
            { phrase: 'laser cutter booked', type: 'anchor', note: '车间排期背景巡航' }
          ]
        },
        {
          id: 'bw08_2',
          speaker: 'Grace',
          voice: 'en-AU-NatashaNeural',
          text: 'Awesome, because we definitely need to cut fresh beams—last week\'s balsa wood deck snapped cleanly in half the moment we added four kilos.',
          zh: '太棒了，因为我们肯定得重切横梁——上周那块轻木桥面刚放上四公斤砝码就干脆利落地断成两截了。',
          role: 'bait',
          tags: [
            { phrase: 'balsa wood', type: 'trap', note: '一号假窗：上周承重失败断裂的旧材料' }
          ]
        },
        {
          id: 'bw08_3',
          speaker: 'Toby',
          voice: 'en-AU-WilliamNeural',
          text: 'Yeah, balsa was way too brittle, and acrylic sheets aren\'t allowed under competition rules—so we\'ve switched the entire bridge deck to laminated bamboo.',
          zh: '对，轻木太脆了，而且比赛规则不让用亚克力板——所以我们把整个桥面全部换成了层压竹材。',
          role: 'answer',
          tags: [
            { phrase: 'acrylic sheets aren\'t allowed', type: 'trap', note: '二号规则排除干扰' },
            { phrase: 'switched the entire bridge deck to', type: 'anchor', note: '上边界精准锚点！' },
            { phrase: 'laminated bamboo', type: 'answer', note: '黄金答案窗：最终选材层压竹' }
          ]
        },
        {
          id: 'bw08_4',
          speaker: 'Grace',
          voice: 'en-AU-NatashaNeural',
          text: 'Smart choice, bamboo flexes without cracking. Anyway, moving on to next Tuesday\'s load test, who\'s bringing the high-speed camera to film the bend?',
          zh: '明智的选择，竹材弯曲不易断裂。言归正传，说到下周二的承重测试，谁带高速摄像机来拍形变画面？',
          role: 'closer',
          tags: [
            { phrase: 'Anyway, moving on to next Tuesday\'s load test', type: 'anchor', note: '下边界关窗：切去测试拍摄分工' }
          ]
        }
      ],
      followUpQ: {
        prompt: '小组最终决定用什么材料制作模型桥面？',
        options: ['A. Balsa wood', 'B. Acrylic sheets', 'C. Laminated bamboo'],
        answer: 'C',
        explanation: 'balsa wood 承重断裂（假窗 1），acrylic sheets 违反比赛规则（假窗 2），最终由 switched ... to 锁定 laminated bamboo。'
      }
    },
    {
      id: 'bw09',
      audioId: 'bw09',
      part: 'Part 3',
      accentLabel: '美音 · US',
      windowType: '教授截胡定调窗',
      title: '历史研讨课展示题目缩窄',
      questionStem: 'Narrowed focus for the 10-minute presentation: ____________',
      targetHint: '学生报的题目太大被教授否决，等教授一锤定音给出缩窄方向！',
      openerCue: 'Instead, zero in purely on...',
      closerCue: 'Now, before you head off, keep your slide deck under...',
      lines: [
        {
          id: 'bw09_1',
          speaker: 'Professor',
          voice: 'en-US-JennyNeural',
          text: 'Come on in, Leo! I enjoyed reading your midterm essay on nineteenth-century Britain—you clearly spent quality time in the archive.',
          zh: '请进，Leo！我很喜欢你写的十九世纪英国期中论文——看得出来你在档案馆下了真功夫。',
          role: 'cruise',
          tags: [
            { phrase: 'enjoyed reading your midterm essay', type: 'anchor', note: '表扬暖场巡航区' }
          ]
        },
        {
          id: 'bw09_2',
          speaker: 'Leo',
          voice: 'en-US-GuyNeural',
          text: 'Thank you! For Friday\'s ten-minute seminar presentation, I planned to cover Victorian factory wages across northern textile mills.',
          zh: '谢谢教授！周五十分钟的研讨课展示，我原计划讲英格兰北部纺织厂的维多利亚时代工人工资。',
          role: 'bait',
          tags: [
            { phrase: 'Victorian factory wages', type: 'trap', note: '一号假窗：学生原始宽泛选题' }
          ]
        },
        {
          id: 'bw09_3',
          speaker: 'Professor',
          voice: 'en-US-JennyNeural',
          text: 'Hold on, factory wages could fill a whole semester! With only ten minutes, we need one sharp case study that really hooks the class.',
          zh: '打住，工厂工资够讲一整学期了！你只有十分钟，所以我们得挑一个能立刻抓住全班注意力的犀利切口。',
          role: 'opener',
          tags: [
            { phrase: 'Hold on', type: 'anchor', note: '教授截胡开窗！否决旧题，准备给新焦点' }
          ]
        },
        {
          id: 'bw09_4',
          speaker: 'Professor',
          voice: 'en-US-JennyNeural',
          text: 'Instead, zero in purely on early railway timetables—how train schedules forced British towns to abandon local sun time and adopt a single national clock.',
          zh: '相反，纯粹聚焦在早期铁路时刻表上——看火车时刻如何迫使英国城镇放弃地方太阳时，改用统一全国标准时间。',
          role: 'answer',
          tags: [
            { phrase: 'Instead, zero in purely on', type: 'anchor', note: '同替 narrowed focus！' },
            { phrase: 'railway timetables', type: 'answer', note: '黄金答案窗：缩窄后的核心展示主题' }
          ]
        },
        {
          id: 'bw09_5',
          speaker: 'Professor',
          voice: 'en-US-JennyNeural',
          text: 'Now, before you head off, remember to keep your slide deck under eight slides and leave two minutes at the end for peer questions.',
          zh: '好了，临走前记住幻灯片控制在八页以内，并在最后留两分钟给同学提问。',
          role: 'closer',
          tags: [
            { phrase: 'before you head off, remember to keep your slide deck', type: 'anchor', note: '下边界关窗：主题完毕，切入 PPT 页数要求' }
          ]
        }
      ],
      followUpQ: {
        prompt: '教授建议 Leo 把 10 分钟展示缩窄到哪个具体主题？',
        options: ['A. Victorian factory wages', 'B. Early railway timetables', 'C. Northern textile exports'],
        answer: 'B',
        explanation: 'factory wages 被教授用 "Hold on... fill an entire semester" 截胡否决，随后由 "zero in purely on early railway timetables" 锁定最终焦点。'
      }
    },

    /* ---------- Part 4 (3 levels: UK / AU / US) ---------- */
    {
      id: 'bw10',
      audioId: 'bw10',
      part: 'Part 4',
      accentLabel: '英音 · UK',
      windowType: '学术路标开窗',
      title: '城市夜光污染对候鸟迁徙的干扰',
      questionStem: 'Biological system in migrating songbirds most disrupted by urban skyglow: ____________',
      targetHint: '听清“路标转入生物学机制”，警惕“睡眠不足”干扰，抓被光污染扰乱的核心导航机制！',
      openerCue: 'Turning to the biological mechanism, laboratory tracking shows...',
      closerCue: 'Shifting now from ecological harm to city policy...',
      lines: [
        {
          id: 'bw10_1',
          speaker: 'Lecturer',
          voice: 'en-GB-SoniaNeural',
          text: 'Every autumn, millions of nocturnal songbirds fly over brightly lit European cities, and ornithologists have long worried about fatal collisions with glass skyscrapers.',
          zh: '每年秋天，数百万只夜间迁徙的鸣禽飞越灯火通明的欧洲城市，鸟类学家长期担忧它们撞上玻璃摩天大楼致死。',
          role: 'cruise',
          tags: [
            { phrase: 'nocturnal songbirds', type: 'anchor', note: 'Part 4 引入巡航段' }
          ]
        },
        {
          id: 'bw10_2',
          speaker: 'Lecturer',
          voice: 'en-GB-SoniaNeural',
          text: 'For years, commentators assumed artificial glow simply deprived the birds of sleep, leaving them too exhausted to sustain long-distance flight.',
          zh: '多年来，评论界以为人工强光只是剥夺了鸟类睡眠，让它们精疲力竭无法维持长途飞行。',
          role: 'bait',
          tags: [
            { phrase: 'deprived the birds of sleep', type: 'trap', note: '一号假窗：多年旧假设' }
          ]
        },
        {
          id: 'bw10_3',
          speaker: 'Lecturer',
          voice: 'en-GB-SoniaNeural',
          text: 'Turning to the actual biological mechanism, recent tracking reveals that intense urban skyglow scrambles their internal magnetic compass, trapping flocks circling downtown towers.',
          zh: '转向真正的生物学机制，最新追踪显示强烈的城市夜光污染会扰乱它们体内的地磁罗盘，使鸟群困在市中心高楼周围打转。',
          role: 'answer',
          tags: [
            { phrase: 'Turning to the actual biological mechanism', type: 'anchor', note: '上边界学术路标开窗！' },
            { phrase: 'magnetic compass', type: 'answer', note: '黄金答案窗：被扰乱的生物导航系统' }
          ]
        },
        {
          id: 'bw10_4',
          speaker: 'Lecturer',
          voice: 'en-GB-SoniaNeural',
          text: 'Shifting now from ecological harm to city policy, several municipalities have launched "Lights Out" pledges asking office towers to dim facades after midnight.',
          zh: '现在从生态危害转向城市政策，多个市政当局已发起“熄灯行动”，呼吁写字楼午夜后调暗外立面灯光。',
          role: 'closer',
          tags: [
            { phrase: 'Shifting now from ecological harm to city policy', type: 'anchor', note: '下边界关窗：机制结束，切入市政政策！' }
          ]
        }
      ],
      followUpQ: {
        prompt: '最新追踪表明城市夜光污染主要扰乱了夜间迁徙鸣禽的哪项系统？',
        options: ['A. Sleep rhythm', 'B. Magnetic compass', 'C. Digestive metabolism'],
        answer: 'B',
        explanation: 'sleep 只是旧假设（假窗）；第 3 句 "Turning to the actual biological mechanism" 开窗后由 scrambles their internal magnetic compass 精准锁定 B。'
      }
    },
    {
      id: 'bw11',
      audioId: 'bw11',
      part: 'Part 4',
      accentLabel: '澳音 · AU',
      windowType: '误区推翻二号窗',
      title: '大堡礁声学修复吸引幼鱼回游',
      questionStem: 'Key acoustic trigger drawing juvenile fish back to degraded coral patches: ____________',
      targetHint: '先排除水下补光实验的失败方案，抓住真正把幼鱼引回白化珊瑚礁的声音来源！',
      openerCue: 'However, marine acoustic trials off Queensland uncovered a breakthrough...',
      closerCue: 'Looking ahead to large-scale deployment, engineers must now cut...',
      lines: [
        {
          id: 'bw11_1',
          speaker: 'Lecturer',
          voice: 'en-AU-NatashaNeural',
          text: 'Once a coral reef bleaches and falls eerily silent, young fish drifting in the open ocean rarely settle there, stalling natural recovery for decades.',
          zh: '一旦珊瑚礁白化并陷入诡异死寂，在大洋中漂流的幼鱼就很少在那里定居，导致自然恢复停滞数十年。',
          role: 'cruise',
          tags: [
            { phrase: 'coral reef bleaches and falls eerily silent', type: 'anchor', note: '背景现状巡航' }
          ]
        },
        {
          id: 'bw11_2',
          speaker: 'Lecturer',
          voice: 'en-AU-NatashaNeural',
          text: 'Early conservationists tried installing underwater LED lamps to guide larvae home at night, yet bright lights mainly attracted hungry nocturnal predators instead.',
          zh: '早期环保人员曾尝试安装水下 LED 灯在夜间引导幼鱼归巢，但强光反而主要引来了饥饿的夜行捕食者。',
          role: 'bait',
          tags: [
            { phrase: 'underwater LED lamps', type: 'trap', note: '一号假窗：早期失败尝试' }
          ]
        },
        {
          id: 'bw11_3',
          speaker: 'Lecturer',
          voice: 'en-AU-NatashaNeural',
          text: 'However, marine acoustic trials off Queensland uncovered a breakthrough: playing loudspeaker recordings of snapping shrimp doubled the number of juvenile fish settling on dead coral.',
          zh: '然而，昆士兰近海的海洋声学试验取得了突破：通过水下扬声器播放鼓虾的噼啪声录音，使定居在死珊瑚上的幼鱼数量翻了一倍。',
          role: 'answer',
          tags: [
            { phrase: 'However, marine acoustic trials', type: 'anchor', note: '学术转折 + 声学关键词开窗！' },
            { phrase: 'snapping shrimp', type: 'answer', note: '黄金答案窗：引回幼鱼的核心声音主角' }
          ]
        },
        {
          id: 'bw11_4',
          speaker: 'Lecturer',
          voice: 'en-AU-NatashaNeural',
          text: 'Looking ahead to large-scale deployment, engineers must now cut the cost of waterproof batteries so remote reefs can broadcast audio all summer.',
          zh: '展望大规模部署，工程师现在必须降低防水电池成本，好让偏远珊瑚礁能整个夏天持续播放声音。',
          role: 'closer',
          tags: [
            { phrase: 'Looking ahead to large-scale deployment', type: 'anchor', note: '下边界关窗：切入工程成本挑战' }
          ]
        }
      ],
      followUpQ: {
        prompt: '昆士兰试验中，播放哪种生物的声音录音让幼鱼定居数量翻倍？',
        options: ['A. Humpback whales', 'B. Snapping shrimp', 'C. Sea turtles'],
        answer: 'B',
        explanation: 'LED lamps 是早期引来捕食者的失败假窗；However + acoustic trials 开窗后锁定 snapping shrimp 录音。'
      }
    },
    {
      id: 'bw12',
      audioId: 'bw12',
      part: 'Part 4',
      accentLabel: '美音 · US',
      windowType: '倒装因果开窗',
      title: '中亚古代绿洲城镇废弃真相',
      questionStem: 'Primary cause behind the abandonment of Silk Road oasis towns: ____________',
      targetHint: '警惕“战乱入侵”的传统课本说法！盯紧卫星地质测绘揭开的真正自然原因！',
      openerCue: 'In reality, satellite elevation mapping points to...',
      closerCue: 'Finally, turning to modern heritage preservation...',
      lines: [
        {
          id: 'bw12_1',
          speaker: 'Professor',
          voice: 'en-US-GuyNeural',
          text: 'Across the arid basins of Central Asia, archaeologists have uncovered dozens of ruined mud-brick towns that once thrived along ancient caravan trade routes.',
          zh: '在中亚干旱盆地，考古学家发掘出数十座土坯古城遗址，它们曾沿古代商队贸易路线繁荣一时。',
          role: 'cruise',
          tags: [
            { phrase: 'ruined mud-brick towns', type: 'anchor', note: '考古背景巡航' }
          ]
        },
        {
          id: 'bw12_2',
          speaker: 'Professor',
          voice: 'en-US-GuyNeural',
          text: 'Generations of history textbooks blamed sudden military invasions for emptying these settlements, picturing panicked merchants fleeing burning marketplaces.',
          zh: '几代历史课本都将这些定居点的空置归咎于突然的军事入侵，描绘出惊慌商人逃离燃烧集市的画面。',
          role: 'bait',
          tags: [
            { phrase: 'military invasions', type: 'trap', note: '一号假窗：传统课本误区' }
          ]
        },
        {
          id: 'bw12_3',
          speaker: 'Professor',
          voice: 'en-US-GuyNeural',
          text: 'In reality, satellite elevation mapping proves that shifting river channels starved their irrigation canals of glacial meltwater, forcing orderly migration over decades.',
          zh: '事实上，卫星高程测绘证实，真正原因是河道改道断绝了灌溉渠的冰川融水供应，迫使居民在几十年间有序迁离。',
          role: 'answer',
          tags: [
            { phrase: 'In reality, satellite elevation mapping proves', type: 'anchor', note: '科学证据反转开启二号真窗！' },
            { phrase: 'shifting river channels', type: 'answer', note: '黄金答案窗：真正致弃主因' }
          ]
        },
        {
          id: 'bw12_4',
          speaker: 'Professor',
          voice: 'en-US-GuyNeural',
          text: 'Finally, turning to modern heritage preservation, wind-blown desert sand is now eroding exposed walls far faster than local teams can stabilize them.',
          zh: '最后转向现代遗产保护，风沙如今正以远超当地团队加固的速度侵蚀着裸露城墙。',
          role: 'closer',
          tags: [
            { phrase: 'Finally, turning to modern heritage preservation', type: 'anchor', note: '下边界关窗：废弃原因完毕，切入遗产保护' }
          ]
        }
      ],
      followUpQ: {
        prompt: '卫星高程测绘证明古代绿洲城镇被废弃的真正主因是？',
        options: ['A. Military invasions', 'B. Shifting river channels', 'C. Severe earthquakes'],
        answer: 'B',
        explanation: 'military invasions 是旧课本假窗；"In reality, satellite elevation mapping proves" 开启二号窗，锁定 shifting river channels。'
      }
    }
  ],

  /* ============================================================================
   * 3. bracketLevels: 12 Playable Levels for 「🖍️ 划出答案范围 · 实听框句训练营」
   * ============================================================================ */
  bracketLevels: [
    /* ---------- br01: Part 4 · AU (2, 3, 4) ---------- */
    {
      id: 'br01',
      audioId: 'br01',
      part: 'Part 4 · 学术讲座',
      accentLabel: '澳音 · AU',
      strategyTag: '夹心定位 + 路标切段',
      title: '北极狐冬季毛色变化机制',
      questionStem: 'Arctic foxes change fur colour in autumn primarily triggered by shrinking __________. (ONE WORD)',
      lines: [
        {
          id: 'br01_1',
          speaker: 'Lecturer',
          voice: 'en-AU-WilliamNeural',
          text: 'Few mammals adapt to polar extremes as dramatically as the Arctic fox, which swaps its earthy brown summer coat for pure white every autumn.',
          zh: '很少有哺乳动物像北极狐那样戏剧性地适应极地极端环境，它每年秋天都会把土褐色夏毛换成纯白冬毛。',
          tags: [
            { phrase: 'pure white every autumn', type: 'anchor', note: '背景引入，尚未进入触发机制考点' }
          ]
        },
        {
          id: 'br01_2',
          speaker: 'Lecturer',
          voice: 'en-AU-WilliamNeural',
          text: 'Turning to what triggers this seasonal transformation, many students naturally assume that the first sharp drop in air temperature flips the biological switch.',
          zh: '转向是什么触发了这种季节性变色，许多学生很自然地以为是气温首次骤降按下了生物开关。',
          tags: [
            { phrase: 'Turning to what triggers', type: 'anchor', note: '上边界开窗：触发机制正式登场' },
            { phrase: 'air temperature', type: 'trap', note: '大众误区假窗诱饵' }
          ]
        },
        {
          id: 'br01_3',
          speaker: 'Lecturer',
          voice: 'en-AU-WilliamNeural',
          text: 'However, captive trials proved temperature barely matters; instead, receptors inside the fox\'s eyes detect shrinking hours of daylight, prompting hormones to halt dark pigment.',
          zh: '然而，圈养实验证明温度几乎无关紧要；相反，狐狸眼中的感受器探测到日照时数缩短，从而促使激素停止生成深色色素。',
          tags: [
            { phrase: 'However', type: 'anchor', note: '否定温度开启二号真窗' },
            { phrase: 'shrinking hours of daylight', type: 'answer', note: '黄金答案窗：核心词 daylight' }
          ]
        },
        {
          id: 'br01_4',
          speaker: 'Lecturer',
          voice: 'en-AU-WilliamNeural',
          text: 'Aside from coat colour, their paws also grow dense fur pads that act like built-in snowshoes across frozen tundra.',
          zh: '除了毛色之外，它们的爪子还会长出浓密毛垫，在冰冻苔原上宛如自带雪鞋。',
          tags: [
            { phrase: 'Aside from coat colour', type: 'anchor', note: '下边界关窗：毛色彻底结束，切入爪部结构' }
          ]
        },
        {
          id: 'br01_5',
          speaker: 'Lecturer',
          voice: 'en-AU-WilliamNeural',
          text: 'This combination allows foxes to hunt lemmings beneath thick snow crusts without losing precious body heat.',
          zh: '这种组合使北极狐能够在厚雪壳下捕猎旅鼠，同时不流失宝贵体温。',
          tags: []
        }
      ],
      openerLineId: 'br01_2',
      answerLineId: 'br01_3',
      closerLineId: 'br01_4',
      answerWord: 'daylight',
      acceptedAnswers: ['daylight'],
      boundaryExplain: '上边界在第 2 句听到 "Turning to what triggers..." 瞬间开机；黄金答案在第 3 句否定温度干扰后由 shrinking hours of daylight 给出；第 4 句 "Aside from coat colour, their paws..." 立刻关窗切入下一题！'
    },

    /* ---------- br02: Part 1 · UK (2, 3, 4) ---------- */
    {
      id: 'br02',
      audioId: 'br02',
      part: 'Part 1 · 日常对话',
      accentLabel: '英音 · UK',
      strategyTag: '问句抛球 + 改口二号窗',
      title: '社区泳池储物柜解锁方式更新',
      questionStem: 'Swimmers now unlock changing-room lockers using an electronic __________. (ONE WORD)',
      lines: [
        {
          id: 'br02_1',
          speaker: 'Receptionist',
          voice: 'en-GB-SoniaNeural',
          text: 'Welcome back to Brookside Leisure Pool, Marcus—I see you\'ve just renewed your monthly lane-swimming pass online.',
          zh: '欢迎回到溪畔休闲泳池，Marcus——我看你刚在网上续了月度泳道通卡。',
          tags: [
            { phrase: 'renewed your monthly lane-swimming pass', type: 'anchor', note: '开场确认巡航句' }
          ]
        },
        {
          id: 'br02_2',
          speaker: 'Marcus',
          voice: 'en-GB-RyanNeural',
          text: 'Yes, thanks! Quick question before I get changed: do the lockers downstairs still take a one-pound coin to lock?',
          zh: '对的，谢谢！换衣服前快问一句：楼下的储物柜现在还是投一英镑硬币上锁吗？',
          tags: [
            { phrase: 'do the lockers downstairs still take', type: 'anchor', note: '上边界问句抛球：锁死储物柜解锁方式' },
            { phrase: 'one-pound coin', type: 'trap', note: '旧方式假窗：待确认是否仍有效' }
          ]
        },
        {
          id: 'br02_3',
          speaker: 'Receptionist',
          voice: 'en-GB-SoniaNeural',
          text: 'Actually, we phased out coin slots last month after people kept running out of change—you just tap this electronic wristband against any green door.',
          zh: '实际上，因为大家总缺零钱，我们上个月已经淘汰了投币口——你只要把这只电子手环往任意绿色柜门上一碰就行。',
          tags: [
            { phrase: 'Actually, we phased out coin slots', type: 'anchor', note: '转折二号窗排除硬币' },
            { phrase: 'wristband', type: 'answer', note: '黄金答案窗：新式解锁工具 wristband' }
          ]
        },
        {
          id: 'br02_4',
          speaker: 'Receptionist',
          voice: 'en-GB-SoniaNeural',
          text: 'Now, regarding towel hire, we no longer supply free towels at reception, so please bring your own next visit.',
          zh: '另外说到毛巾租借，前台现在不再免费提供毛巾了，所以下次来请自带。',
          tags: [
            { phrase: 'Now, regarding towel hire', type: 'anchor', note: '下边界关窗：储物柜结束，切去毛巾规则' }
          ]
        },
        {
          id: 'br02_5',
          speaker: 'Marcus',
          voice: 'en-GB-RyanNeural',
          text: 'Good to know—luckily I packed mine today! Thanks for the help.',
          zh: '知道啦——幸好我今天带了自己的毛巾！谢谢帮忙。',
          tags: []
        }
      ],
      openerLineId: 'br02_2',
      answerLineId: 'br02_3',
      closerLineId: 'br02_4',
      answerWord: 'wristband',
      acceptedAnswers: ['wristband'],
      boundaryExplain: '上边界由第 2 句 Marcus 的问句抛球 "do the lockers..." 打开；第 3 句前台用 Actually 淘汰 coin slots 后在黄金窗口吐出 electronic wristband；第 4 句 "Now, regarding towel hire" 立即关窗！'
    },

    /* ---------- br03: Part 2 · US (2, 2, 3) — opener & answer in same line! ---------- */
    {
      id: 'br03',
      audioId: 'br03',
      part: 'Part 2 · 园区导览',
      accentLabel: '美音 · US',
      strategyTag: '直接开窗 + 同句速抓',
      title: '湿地公园观鸟栈道免费借用设备',
      questionStem: 'Visitors can borrow free __________ from the new boardwalk shelter. (ONE WORD)',
      lines: [
        {
          id: 'br03_1',
          speaker: 'Ranger',
          voice: 'en-US-JennyNeural',
          text: 'Thanks for joining this morning\'s Cedar Marsh tour! Autumn is peak migration season, with over ninety species resting along our reeds.',
          zh: '感谢参加今早的雪松湿地导览！秋天是候鸟迁徙旺季，有九十多种鸟类在芦苇荡休憩。',
          tags: [
            { phrase: 'peak migration season', type: 'anchor', note: '导览开篇巡航' }
          ]
        },
        {
          id: 'br03_2',
          speaker: 'Ranger',
          voice: 'en-US-JennyNeural',
          text: 'Right at the entrance to our brand-new timber boardwalk shelter, rangers lend out complimentary binoculars—just leave your photo ID until you return.',
          zh: '就在我们全新木栈道观鸟亭的入口处，护林员免费外借双筒望远镜——只需暂押您的带照片证件直到归还即可。',
          tags: [
            { phrase: 'brand-new timber boardwalk shelter', type: 'anchor', note: '上边界直接开窗！' },
            { phrase: 'complimentary', type: 'anchor', note: '同替题干 free' },
            { phrase: 'binoculars', type: 'answer', note: '同句紧贴吐出黄金答案 binoculars！' }
          ]
        },
        {
          id: 'br03_3',
          speaker: 'Ranger',
          voice: 'en-US-JennyNeural',
          text: 'Moving past the shelter onto the trail itself, please stay strictly on the wooden planks so we don\'t disturb nesting herons below.',
          zh: '走过观鸟亭踏上步道后，请严格走在木板上，以免打扰下方筑巢的鹭鸟。',
          tags: [
            { phrase: 'Moving past the shelter onto the trail', type: 'anchor', note: '下边界关窗：离开观鸟亭切往步道规则' }
          ]
        },
        {
          id: 'br03_4',
          speaker: 'Ranger',
          voice: 'en-US-JennyNeural',
          text: 'Our guided walk finishes around noon at the lakeside picnic lawn, where hot apple cider is available from the volunteer cart.',
          zh: '我们的导览大约中午在湖畔野餐草坪结束，志愿者推车那里有热苹果酒供应。',
          tags: []
        },
        {
          id: 'br03_5',
          speaker: 'Ranger',
          voice: 'en-US-JennyNeural',
          text: 'If anyone needs a trail map with accessibility ratings, grab a laminated copy from the rack beside me before we set off.',
          zh: '如果有人需要带无障碍评级的步道地图，出发前从我旁边架子上拿一份塑封版就行。',
          tags: []
        }
      ],
      openerLineId: 'br03_2',
      answerLineId: 'br03_2',
      closerLineId: 'br03_3',
      answerWord: 'binoculars',
      acceptedAnswers: ['binoculars'],
      boundaryExplain: '这是一道经典的“直接开窗同句速抓”题：上边界（brand-new timber boardwalk shelter）和黄金答案（complimentary binoculars）紧挨在第 2 句内一口气给出；第 3 句 "Moving past the shelter..." 立刻关窗！'
    },

    /* ---------- br04: Part 3 · UK (2, 4, 5) — 2-turn debate before answer ---------- */
    {
      id: 'br04',
      audioId: 'br04',
      part: 'Part 3 · 学术讨论',
      accentLabel: '英音 · UK',
      strategyTag: '多轮拉锯 + 终局拍板',
      title: '心理学睡眠实验受试者限制条件',
      questionStem: 'Participants must avoid consuming __________ for six hours before the sleep test. (ONE WORD)',
      lines: [
        {
          id: 'br04_1',
          speaker: 'Tutor',
          voice: 'en-GB-RyanNeural',
          text: 'Your pilot data on daytime napping looks promising, Sophie and Jake, though your participant screening sheet still needs tightening.',
          zh: '你们关于日间小睡的试测数据很有前景，Sophie 和 Jake，不过受试者筛选表还得收紧一点。',
          tags: [
            { phrase: 'participant screening sheet', type: 'anchor', note: '大背景定调巡航' }
          ]
        },
        {
          id: 'br04_2',
          speaker: 'Tutor',
          voice: 'en-GB-RyanNeural',
          text: 'Specifically, what pre-test restriction will you put in place during the six hours immediately before volunteers enter the sleep lab?',
          zh: '具体来说，在志愿者进入睡眠实验室前的整整六小时里，你们打算设什么测前限制？',
          tags: [
            { phrase: 'restriction will you put in place during the six hours', type: 'anchor', note: '上边界开窗：精准锚定六小时测前禁忌！' }
          ]
        },
        {
          id: 'br04_3',
          speaker: 'Jake',
          voice: 'en-GB-RyanNeural',
          text: 'I suggested banning all sugary snacks, though Sophie pointed out that skipping food altogether might give people headaches and ruin the readings.',
          zh: '我原建议禁掉所有含糖零食，不过 Sophie 指出完全不吃东西可能让人头疼，反而毁掉读数。',
          tags: [
            { phrase: 'sugary snacks', type: 'trap', note: '一号假窗：已因头疼隐患被搭档否决' }
          ]
        },
        {
          id: 'br04_4',
          speaker: 'Sophie',
          voice: 'en-GB-SoniaNeural',
          text: 'Exactly—so we agreed to keep meals normal and simply instruct every volunteer to cut out caffeine completely for six hours beforehand.',
          zh: '没错——所以我们商定正常饮食，只要求每位志愿者在实验前六小时彻底戒除咖啡因。',
          tags: [
            { phrase: 'so we agreed', type: 'anchor', note: '双方共识拍板信号！' },
            { phrase: 'caffeine', type: 'answer', note: '黄金答案窗：六小时禁用物质 caffeine' }
          ]
        },
        {
          id: 'br04_5',
          speaker: 'Tutor',
          voice: 'en-GB-RyanNeural',
          text: 'Very sensible. Now let\'s move on to how you\'ll anonymise the heart-rate files once testing wraps up.',
          zh: '很明智。接下来我们看看测试结束后，你们怎么给心率数据做匿名化处理。',
          tags: [
            { phrase: 'Now let\'s move on to how you\'ll anonymise', type: 'anchor', note: '下边界关窗：切入数据匿名化' }
          ]
        }
      ],
      openerLineId: 'br04_2',
      answerLineId: 'br04_4',
      closerLineId: 'br04_5',
      answerWord: 'caffeine',
      acceptedAnswers: ['caffeine'],
      boundaryExplain: '注意本题窗口跨度更长！第 2 句导师发问打开上边界；第 3 句 Jake 抛出被否的 sugary snacks 假窗；直到第 4 句 Sophie 说 "so we agreed... cut out caffeine" 才真正落答案；第 5 句 "Now let\'s move on" 关窗！'
    },

    /* ---------- br05: Part 4 · UK (3, 4, 5) — longer cruise before opener! ---------- */
    {
      id: 'br05',
      audioId: 'br05',
      part: 'Part 4 · 学术讲座',
      accentLabel: '英音 · UK',
      strategyTag: '长巡航待机 + 中心词提取',
      title: '中世纪手稿黑色墨水秘方',
      questionStem: 'Scribes darkened oak-gall ink permanently by adding dissolved __________. (ONE WORD)',
      lines: [
        {
          id: 'br05_1',
          speaker: 'Lecturer',
          voice: 'en-GB-SoniaNeural',
          text: 'Walk into any rare-book vault today and you\'ll be struck by how jet-black medieval manuscripts remain even eight centuries after monks wrote them.',
          zh: '今天走进任何一座古籍珍本室，你都会惊叹于中世纪手稿在修士抄写八百年后依然乌黑如新。',
          tags: [
            { phrase: 'eight centuries after', type: 'anchor', note: '开篇引入巡航 1' }
          ]
        },
        {
          id: 'br05_2',
          speaker: 'Lecturer',
          voice: 'en-GB-SoniaNeural',
          text: 'Part of that longevity owed to tough animal parchment, which resisted tearing far better than fragile early paper imports.',
          zh: '这种长久保存部分归功于坚韧的羊皮纸，它比脆弱的早期进口纸张耐撕得多。',
          tags: [
            { phrase: 'animal parchment', type: 'anchor', note: '上一考点巡航 2：还在讲羊皮纸，墨水未开窗！' }
          ]
        },
        {
          id: 'br05_3',
          speaker: 'Lecturer',
          voice: 'en-GB-SoniaNeural',
          text: 'Turning now to the ink recipe itself, scribes crushed bitter oak galls in rainwater, though on its own that liquid looked pale grey rather than black.',
          zh: '现在转向墨水配方本身，抄写员把苦涩的橡树瘿泡在雨水里捣碎，但单靠这种液体呈现的只是浅灰色而非纯黑。',
          tags: [
            { phrase: 'Turning now to the ink recipe itself', type: 'anchor', note: '上边界开窗！羊皮纸讲完，墨水配方正式进站！' },
            { phrase: 'rainwater', type: 'trap', note: '基础溶剂，未能永久变黑' }
          ]
        },
        {
          id: 'br05_4',
          speaker: 'Lecturer',
          voice: 'en-GB-SoniaNeural',
          text: 'The chemical magic happened when they stirred in dissolved iron—not charcoal dust as outsiders assumed—triggering a deep black bond that literally bit into the page.',
          zh: '化学奇迹发生在他们搅入溶解铁之时——并非外行人以为的木炭粉——从而引发深黑化学键，简直像咬进纸页里一样永不褪色。',
          tags: [
            { phrase: 'dissolved iron', type: 'answer', note: '黄金答案窗：永久致黑关键元素 iron' },
            { phrase: 'charcoal dust', type: 'trap', note: 'not ... as outsiders assumed 后置排除干扰' }
          ]
        },
        {
          id: 'br05_5',
          speaker: 'Lecturer',
          voice: 'en-GB-SoniaNeural',
          text: 'Shifting from dark lettering to decorative gold borders, illuminators used beaten leaf thinner than a human hair to catch candlelight.',
          zh: '从深色文字转向装饰性金边，彩饰画师使用比发丝还薄的金箔来折射烛光。',
          tags: [
            { phrase: 'Shifting from dark lettering to decorative gold borders', type: 'anchor', note: '下边界关窗：墨水彻底结束，切入彩饰金边' }
          ]
        }
      ],
      openerLineId: 'br05_3',
      answerLineId: 'br05_4',
      closerLineId: 'br05_5',
      answerWord: 'iron',
      acceptedAnswers: ['iron'],
      boundaryExplain: '前两句都在讲手稿和羊皮纸，属于省电巡航区！第 3 句 "Turning now to the ink recipe itself" 才真正打开上边界；第 4 句由 dissolved iron 给出黄金答案并顺手排除 charcoal；第 5 句 "Shifting from dark lettering..." 关窗！'
    },

    /* ---------- br06: Part 1 · AU (2, 3, 4) ---------- */
    {
      id: 'br06',
      audioId: 'br06',
      part: 'Part 1 · 日常对话',
      accentLabel: '澳音 · AU',
      strategyTag: '夹心限定 + 排除旧规',
      title: '国家公园露营地生火规定',
      questionStem: 'Campers are only permitted to cook using portable __________ stoves during summer. (ONE WORD)',
      lines: [
        {
          id: 'br06_1',
          speaker: 'Ranger',
          voice: 'en-AU-NatashaNeural',
          text: 'Blue Mountains Campsite office, Tessa speaking. Lovely to have your family booking with us for three nights in January!',
          zh: '蓝山露营地办公室，我是 Tessa。非常欢迎你们一家一月份来预订住三晚！',
          tags: [
            { phrase: 'three nights in January', type: 'anchor', note: '欢迎寒暄巡航句' }
          ]
        },
        {
          id: 'br06_2',
          speaker: 'Mark',
          voice: 'en-AU-WilliamNeural',
          text: 'Thanks Tessa! Before we pack the car, what are the current summer rules for cooking dinner around the tent pitches?',
          zh: '谢谢 Tessa！装车之前想问下，今年夏天在帐篷区做晚饭有什么具体规定？',
          tags: [
            { phrase: 'current summer rules for cooking dinner', type: 'anchor', note: '上边界问句开窗：精准锁定夏季做饭规定' }
          ]
        },
        {
          id: 'br06_3',
          speaker: 'Ranger',
          voice: 'en-AU-NatashaNeural',
          text: 'Because of bushfire danger, open wood fires and charcoal barbecues are totally banned; campers may only cook on portable gas stoves with an off switch.',
          zh: '由于山火风险，露天柴火和木炭烧烤一律严禁；露营者只能使用带熄火开关的便携燃气炉做饭。',
          tags: [
            { phrase: 'wood fires and charcoal barbecues', type: 'trap', note: '被严禁的干扰项' },
            { phrase: 'portable gas stoves', type: 'answer', note: '黄金答案窗：唯一允许的燃料类型 gas' }
          ]
        },
        {
          id: 'br06_4',
          speaker: 'Ranger',
          voice: 'en-AU-NatashaNeural',
          text: 'Also, moving on to quiet hours, we ask everyone to switch off generators and keep music low after ten o\'clock at night.',
          zh: '另外说到安静时段，我们要求大家晚上十点后关闭发电机并调低音乐声。',
          tags: [
            { phrase: 'moving on to quiet hours', type: 'anchor', note: '下边界关窗：切去夜间静音规定' }
          ]
        },
        {
          id: 'br06_5',
          speaker: 'Mark',
          voice: 'en-AU-WilliamNeural',
          text: 'No problem at all—our kids are usually asleep by nine anyway!',
          zh: '完全没问题——我们家孩子通常九点就睡着啦！',
          tags: []
        }
      ],
      openerLineId: 'br06_2',
      answerLineId: 'br06_3',
      closerLineId: 'br06_4',
      answerWord: 'gas',
      acceptedAnswers: ['gas'],
      boundaryExplain: '第 2 句问句 "summer rules for cooking" 拉开上边界；第 3 句先用 totally banned 排除 wood 和 charcoal，再用 portable ___ stoves 夹心锁死 gas；第 4 句 "moving on to quiet hours" 立刻关窗！'
    },

    /* ---------- br07: Part 2 · UK (2, 3, 4) ---------- */
    {
      id: 'br07',
      audioId: 'br07',
      part: 'Part 2 · 广播通知',
      accentLabel: '英音 · UK',
      strategyTag: '空间定位 + 假窗排除',
      title: '火车站夏季施工期间接驳巴士候车点',
      questionStem: 'Replacement buses depart from the stop directly under the __________. (ONE WORD)',
      lines: [
        {
          id: 'br07_1',
          speaker: 'Announcer',
          voice: 'en-GB-RyanNeural',
          text: 'Attention all rail passengers travelling between York and Leeds this weekend: track upgrade works will affect Sunday services until five pm.',
          zh: '各位本周末往返约克与利兹的铁路乘客请注意：轨道升级工程将影响周日下午五点前的列车班次。',
          tags: [
            { phrase: 'track upgrade works', type: 'anchor', note: '广播开篇背景巡航' }
          ]
        },
        {
          id: 'br07_2',
          speaker: 'Announcer',
          voice: 'en-GB-RyanNeural',
          text: 'For those transferring onto our free replacement buses, please note that the usual forecourt outside the ticket hall is fenced off for crane deliveries.',
          zh: '对于需要换乘免费接驳巴士的乘客，请注意售票大厅外平时的前广场因吊车进场已围蔽。',
          tags: [
            { phrase: 'free replacement buses', type: 'anchor', note: '上边界开窗：接驳巴士定位登场！' },
            { phrase: 'ticket hall', type: 'trap', note: '一号假窗：平时候车区已围蔽' }
          ]
        },
        {
          id: 'br07_3',
          speaker: 'Announcer',
          voice: 'en-GB-RyanNeural',
          text: 'Instead, follow the yellow floor arrows around the side alley—all coaches are picking up passengers directly under the bridge every fifteen minutes.',
          zh: '请改道沿着侧巷的黄色地面箭头前行——所有接驳大巴每十五分钟在桥正下方站点接载乘客。',
          tags: [
            { phrase: 'Instead', type: 'anchor', note: '二号真窗重启信号' },
            { phrase: 'directly under the bridge', type: 'answer', note: '黄金答案窗：夹心定位词 bridge' }
          ]
        },
        {
          id: 'br07_4',
          speaker: 'Announcer',
          voice: 'en-GB-RyanNeural',
          text: 'Regarding bicycle transport, only folding bikes stored inside carry bags can be loaded onto replacement coaches today.',
          zh: '关于自行车携带，今日接驳大巴仅允许装在便携袋内的折叠自行车上车。',
          tags: [
            { phrase: 'Regarding bicycle transport', type: 'anchor', note: '下边界关窗：上车点讲完，切入单车规定' }
          ]
        },
        {
          id: 'br07_5',
          speaker: 'Announcer',
          voice: 'en-GB-RyanNeural',
          text: 'We apologise for the inconvenience and thank you for your patience while we modernise the northern line.',
          zh: '对于造成的不便我们深表歉意，感谢您在北方线现代化改造期间的耐心配合。',
          tags: []
        }
      ],
      openerLineId: 'br07_2',
      answerLineId: 'br07_3',
      closerLineId: 'br07_4',
      answerWord: 'bridge',
      acceptedAnswers: ['bridge'],
      boundaryExplain: '第 2 句 "free replacement buses" 打开上边界并排除围蔽的 ticket hall；第 3 句由 Instead 开启二号真窗，directly under the ___ 原样夹出 bridge；第 4 句 "Regarding bicycle transport" 关窗！'
    },

    /* ---------- br08: Part 3 · US (1, 3, 4) — early opener! ---------- */
    {
      id: 'br08',
      audioId: 'br08',
      part: 'Part 3 · 学术讨论',
      accentLabel: '美音 · US',
      strategyTag: '前置开窗 + 误差修正',
      title: '农业无人机土壤湿度监测失准原因',
      questionStem: 'Drone moisture readings were distorted mainly in fields with high __________ content. (ONE WORD)',
      lines: [
        {
          id: 'br08_1',
          speaker: 'Advisor',
          voice: 'en-US-GuyNeural',
          text: 'Let\'s start right away with the odd moisture errors your agricultural drone logged across those test plots in Iowa.',
          zh: '我们直接从你们的农用无人机在爱荷华试验田里记录到的奇怪湿度误差说起吧。',
          tags: [
            { phrase: 'odd moisture errors your agricultural drone logged', type: 'anchor', note: '开门见山上边界开窗！第 1 句就进考点！' }
          ]
        },
        {
          id: 'br08_2',
          speaker: 'Elena',
          voice: 'en-US-JennyNeural',
          text: 'At first we blamed afternoon cloud shadows for throwing off the infrared camera, so we re-flew every strip under bright midday sun.',
          zh: '起初我们怪午后云影干扰了红外相机，所以我们在晴朗正午烈日下把每块地重飞了一遍。',
          tags: [
            { phrase: 'cloud shadows', type: 'trap', note: '一号假窗：重飞后排除的旧猜想' }
          ]
        },
        {
          id: 'br08_3',
          speaker: 'Elena',
          voice: 'en-US-JennyNeural',
          text: 'Yet the exact same bias popped up again—and soil lab tests showed the sensor only drifted in patches packed with dense clay, which traps water differently from sandy loam.',
          zh: '但一模一样的偏差又出现了——土壤化验显示传感器只在富含致密黏土的地块发生漂移，因为黏土锁水方式跟沙壤土不同。',
          tags: [
            { phrase: 'soil lab tests showed', type: 'anchor', note: '化验实锤开启二号真窗！' },
            { phrase: 'clay', type: 'answer', note: '黄金答案窗：导致漂移的土壤成分 clay' },
            { phrase: 'sandy loam', type: 'trap', note: '对照参照土壤，非漂移元凶' }
          ]
        },
        {
          id: 'br08_4',
          speaker: 'Advisor',
          voice: 'en-US-GuyNeural',
          text: 'Aha, brilliant detective work! Now let\'s switch gears to battery endurance—how many acres did you cover per charge?',
          zh: '啊哈，漂亮的侦探式排查！现在咱们换个话题聊电池续航——充一次电你们飞了多少英亩？',
          tags: [
            { phrase: 'Now let\'s switch gears to battery endurance', type: 'anchor', note: '下边界关窗：切入电池续航题！' }
          ]
        },
        {
          id: 'br08_5',
          speaker: 'Elena',
          voice: 'en-US-JennyNeural',
          text: 'Around forty-five acres in light wind, though gusty weather cut that down by almost a third.',
          zh: '微风下大约 45 英亩，不过大风天会缩水近三分之一。',
          tags: []
        }
      ],
      openerLineId: 'br08_1',
      answerLineId: 'br08_3',
      closerLineId: 'br08_4',
      answerWord: 'clay',
      acceptedAnswers: ['clay'],
      boundaryExplain: '别以为第 1 句永远是寒暄！导师开门见山在第 1 句 "Let\'s start right away with the odd moisture errors..." 直接拉响上边界；第 2 句排除 cloud shadows；第 3 句化验锁定 dense clay；第 4 句 "switch gears to battery endurance" 干脆关窗！'
    },

    /* ---------- br09: Part 4 · US (2, 3, 4) ---------- */
    {
      id: 'br09',
      audioId: 'br09',
      part: 'Part 4 · 学术讲座',
      accentLabel: '美音 · US',
      strategyTag: '阶段路标 + 科学同替',
      title: '深海“鲸落”生态系统第三阶段分解者',
      questionStem: 'During the final stage of a whale fall, specialised __________ convert bone oils into chemical energy. (ONE WORD)',
      lines: [
        {
          id: 'br09_1',
          speaker: 'Professor',
          voice: 'en-US-JennyNeural',
          text: 'When a great whale dies and sinks to the barren abyssal plain, its carcass creates a bustling deep-sea oasis called a whale fall.',
          zh: '当一头巨鲸死去并沉到荒芜的深海平原时，它的遗体会造就一座生机勃勃的深海绿洲，称为“鲸落”。',
          tags: [
            { phrase: 'whale fall', type: 'anchor', note: '定义巡航句' }
          ]
        },
        {
          id: 'br09_2',
          speaker: 'Professor',
          voice: 'en-US-JennyNeural',
          text: 'Scavengers like sleeper sharks strip away soft flesh within months, followed by crabs and worms—but it is the third and final stage that can sustain life for over fifty years.',
          zh: '睡鲨等食腐动物会在几个月内啃光软肉，随后是螃蟹和蠕虫——但真正能维系生命超过五十年的，是第三也是最后阶段。',
          tags: [
            { phrase: 'sleeper sharks', type: 'trap', note: '第一阶段食腐动物干扰' },
            { phrase: 'third and final stage', type: 'anchor', note: '上边界开窗：精准命中 final stage！' }
          ]
        },
        {
          id: 'br09_3',
          speaker: 'Professor',
          voice: 'en-US-JennyNeural',
          text: 'At this point, thick colonies of specialised bacteria break down rich oils locked inside the skeleton, turning them into sulphur compounds that fuel an entire food web.',
          zh: '到了这个节点，成群的特殊细菌会分解锁在骨骼内部的丰富油脂，将其转化为硫化物，为整个食物网提供能量。',
          tags: [
            { phrase: 'specialised bacteria', type: 'answer', note: '黄金答案窗：特殊分解者 bacteria' },
            { phrase: 'break down rich oils', type: 'anchor', note: '同替 convert bone oils' }
          ]
        },
        {
          id: 'br09_4',
          speaker: 'Professor',
          voice: 'en-US-JennyNeural',
          text: 'Turning now to how climate historians study whale falls, sediment cores around ancient skeletons reveal shifts in prehistoric ocean currents.',
          zh: '现在转向气候历史学家如何研究鲸落，古代骸骨周围的沉积岩芯揭示了史前洋流的变化。',
          tags: [
            { phrase: 'Turning now to how climate historians', type: 'anchor', note: '下边界关窗：生态阶段结束，切入古气候研究' }
          ]
        },
        {
          id: 'br09_5',
          speaker: 'Professor',
          voice: 'en-US-JennyNeural',
          text: 'Even after every scrap of bone dissolves, chemical traces linger in seabed mud for millennia.',
          zh: '即便每一块骨头都完全溶解，化学痕迹仍会在海底淤泥中留存数千年。',
          tags: []
        }
      ],
      openerLineId: 'br09_2',
      answerLineId: 'br09_3',
      closerLineId: 'br09_4',
      answerWord: 'bacteria',
      acceptedAnswers: ['bacteria'],
      boundaryExplain: '第 2 句末尾 "third and final stage" 准确打开上边界（跳过前面的 sharks/crabs）；第 3 句 "specialised bacteria break down rich oils" 完美对应题干抓出 bacteria；第 4 句 "Turning now to how climate historians..." 瞬间关窗！'
    },

    /* ---------- br10: Part 1 · US (2, 3, 4) ---------- */
    {
      id: 'br10',
      audioId: 'br10',
      part: 'Part 1 · 日常对话',
      accentLabel: '美音 · US',
      strategyTag: '问句抛球 + 地点排除',
      title: '社区菜园公用工具存放处',
      questionStem: 'Shared wheelbarrows and rakes are stored inside the wooden __________. (ONE WORD)',
      lines: [
        {
          id: 'br10_1',
          speaker: 'Coordinator',
          voice: 'en-US-GuyNeural',
          text: 'Welcome to Oakridge Community Garden, Maya! Plot number fourteen gets plenty of morning sun, so your tomatoes should do wonderfully.',
          zh: '欢迎来到橡岭社区菜园，Maya！14 号菜地晨光很足，你种的番茄一定长得特别好。',
          tags: [
            { phrase: 'Plot number fourteen', type: 'anchor', note: '领地块寒暄巡航' }
          ]
        },
        {
          id: 'br10_2',
          speaker: 'Maya',
          voice: 'en-US-JennyNeural',
          text: 'I can\'t wait to start digging! By the way, where do members keep the shared wheelbarrows and rakes when we\'re done for the day?',
          zh: '我迫不及待想动土啦！顺便问一句，咱们每天收工后，公用的独轮手推车和耙子都放哪儿？',
          tags: [
            { phrase: 'where do members keep the shared wheelbarrows and rakes', type: 'anchor', note: '上边界问句开窗：精准锁定工具存放地！' }
          ]
        },
        {
          id: 'br10_3',
          speaker: 'Coordinator',
          voice: 'en-US-GuyNeural',
          text: 'Don\'t leave them in the glass greenhouse—that space is strictly for seedlings; everything heavy goes inside the wooden shed right next to the compost bins.',
          zh: '千万别放在玻璃温室里——那儿专门留给育苗用的；所有重型工具都收在堆肥箱正旁边的木头工具棚里。',
          tags: [
            { phrase: 'glass greenhouse', type: 'trap', note: 'Don\'t leave 排除的育苗温室' },
            { phrase: 'wooden shed', type: 'answer', note: '黄金答案窗：夹心名词 shed' }
          ]
        },
        {
          id: 'br10_4',
          speaker: 'Coordinator',
          voice: 'en-US-GuyNeural',
          text: 'Now about watering schedules, the main tap by the gate stays turned on daily from six in the morning until eight at night.',
          zh: '接下来说说浇水时间，大门旁的主水龙头每天早上六点到晚上八点持续供水。',
          tags: [
            { phrase: 'Now about watering schedules', type: 'anchor', note: '下边界关窗：切去供水时间' }
          ]
        },
        {
          id: 'br10_5',
          speaker: 'Maya',
          voice: 'en-US-JennyNeural',
          text: 'That gives me plenty of time to pop over after work. Thanks for showing me around!',
          zh: '那我下班后完全来得及顺路过来浇水。谢谢你带我参观！',
          tags: []
        }
      ],
      openerLineId: 'br10_2',
      answerLineId: 'br10_3',
      closerLineId: 'br10_4',
      answerWord: 'shed',
      acceptedAnswers: ['shed'],
      boundaryExplain: '第 2 句 Maya 的问句精准打开工具存放上边界；第 3 句先用 Don\'t leave 排除 glass greenhouse，再由 wooden shed 命中空格；第 4 句 "Now about watering schedules" 干净关窗！'
    },

    /* ---------- br11: Part 2 · AU (3, 3, 4) — late single-line window! ---------- */
    {
      id: 'br11',
      audioId: 'br11',
      part: 'Part 2 · 场馆介绍',
      accentLabel: '澳音 · AU',
      strategyTag: '长巡航 + 禁带物重音窗',
      title: '历史灯塔登顶安全须知',
      questionStem: 'Visitors climbing the spiral staircase are not allowed to carry __________. (ONE WORD)',
      lines: [
        {
          id: 'br11_1',
          speaker: 'Guide',
          voice: 'en-AU-WilliamNeural',
          text: 'Built from local sandstone back in 1858, Cape Byron Lighthouse still flashes the brightest beam along the entire Australian coastline.',
          zh: '建于 1858 年的拜伦角灯塔由当地砂岩砌成，至今仍闪耀着整个澳大利亚海岸线最明亮的灯束。',
          tags: [
            { phrase: '1858', type: 'anchor', note: '历史背景巡航 1' }
          ]
        },
        {
          id: 'br11_2',
          speaker: 'Guide',
          voice: 'en-AU-WilliamNeural',
          text: 'Our twenty-minute guided climb takes you up ninety-two cast-iron steps to the balcony, where migrating humpback whales are often spotted below.',
          zh: '我们二十分钟的导览登塔将带你攀登 92 级铸铁台阶到达观景台，在那里常常能看到下方迁徙的座头鲸。',
          tags: [
            { phrase: 'ninety-two cast-iron steps', type: 'anchor', note: '行程概况巡航 2，安全禁带未开窗' }
          ]
        },
        {
          id: 'br11_3',
          speaker: 'Guide',
          voice: 'en-AU-WilliamNeural',
          text: 'Now for one strict safety rule on the narrow spiral staircase: small cameras with wrist straps are fine, but bulky backpacks are strictly prohibited and must stay in our downstairs lockers.',
          zh: '现在宣布狭窄螺旋楼梯的一项严格安全规定：带腕带的小相机没问题，但严禁携带大号双肩包，必须寄存在楼下储物柜里。',
          tags: [
            { phrase: 'strict safety rule on the narrow spiral staircase', type: 'anchor', note: '上边界开窗！同句直通禁带物！' },
            { phrase: 'small cameras', type: 'trap', note: 'are fine 允许携带干扰项' },
            { phrase: 'backpacks', type: 'answer', note: '黄金答案窗：严禁携带复数名词 backpacks' }
          ]
        },
        {
          id: 'br11_4',
          speaker: 'Guide',
          voice: 'en-AU-WilliamNeural',
          text: 'Once we finish the climb, feel free to explore the maritime museum cottage next door, which displays original brass lenses.',
          zh: '登塔结束后，欢迎自由参观隔壁的海事博物馆小屋，里面陈列着原装黄铜透镜。',
          tags: [
            { phrase: 'Once we finish the climb', type: 'anchor', note: '下边界关窗：切去登塔后博物馆安排' }
          ]
        },
        {
          id: 'br11_5',
          speaker: 'Guide',
          voice: 'en-AU-WilliamNeural',
          text: 'Tours run on the hour every day except Christmas Day, rain or shine.',
          zh: '除圣诞节外，导览每天整点发团，风雨无阻。',
          tags: []
        }
      ],
      openerLineId: 'br11_3',
      answerLineId: 'br11_3',
      closerLineId: 'br11_4',
      answerWord: 'backpacks',
      acceptedAnswers: ['backpacks'],
      boundaryExplain: '前两句都在铺垫建塔历史和台阶数量，开省电巡航即可；第 3 句 "strict safety rule on the narrow spiral staircase" 一句内直接开窗，跳过允许携带的 cameras，重音锁定复数 backpacks；第 4 句 "Once we finish the climb" 迅速关窗！'
    },

    /* ---------- br12: Part 4 · UK (2, 3, 5) — extended zone before closer! ---------- */
    {
      id: 'br12',
      audioId: 'br12',
      part: 'Part 4 · 学术讲座',
      accentLabel: '英音 · UK',
      strategyTag: '高难同替 + 延展关窗',
      title: '城市地下暗河“揭盖复明”生态工程',
      questionStem: 'Uncovering buried urban streams helps cities reduce the risk of severe __________. (ONE WORD)',
      lines: [
        {
          id: 'br12_1',
          speaker: 'Lecturer',
          voice: 'en-GB-SoniaNeural',
          text: 'During the nineteenth-century industrial boom, booming cities like London and Seoul buried dozens of small tributaries inside concrete tunnels beneath paved roads.',
          zh: '在十九世纪工业繁荣期，伦敦和首尔等高速扩张的城市把几十条小支流埋进了铺装道路下方的混凝土管道里。',
          tags: [
            { phrase: 'concrete tunnels beneath paved roads', type: 'anchor', note: '历史背景巡航' }
          ]
        },
        {
          id: 'br12_2',
          speaker: 'Lecturer',
          voice: 'en-GB-SoniaNeural',
          text: 'Turning now to why urban planners are reversing course and "daylighting" these hidden rivers, aesthetics are actually only a minor bonus.',
          zh: '现在转向为什么城市规划师正在逆转思路、给这些地下暗河“揭盖复明”，其实美观只是次要附带好处。',
          tags: [
            { phrase: 'Turning now to why urban planners are reversing course', type: 'anchor', note: '上边界开窗：揭盖复明的真正动因！' },
            { phrase: 'aesthetics', type: 'trap', note: 'minor bonus 次要收益干扰' }
          ]
        },
        {
          id: 'br12_3',
          speaker: 'Lecturer',
          voice: 'en-GB-SoniaNeural',
          text: 'Above all, restoring open, vegetated riverbanks gives sudden cloudbursts room to soak into natural soil, dramatically lowering the threat of severe flooding across downtown districts.',
          zh: '最重要的是，恢复露天覆绿河岸能给突如其来的暴雨留出渗入自然土壤的空间，大幅降低市中心区域的严重洪涝威胁。',
          tags: [
            { phrase: 'Above all', type: 'anchor', note: '最高级聚焦信号！' },
            { phrase: 'flooding', type: 'answer', note: '黄金答案窗：降低的灾害风险 flooding' }
          ]
        },
        {
          id: 'br12_4',
          speaker: 'Lecturer',
          voice: 'en-GB-SoniaNeural',
          text: 'By contrast, narrow underground pipes choke rapidly whenever extreme downpours exceed Victorian drainage capacities.',
          zh: '相比之下，只要极端强降雨超出维多利亚时代排水上限，狭窄的地下管道就会迅速堵死。',
          tags: [
            { phrase: 'By contrast', type: 'anchor', note: '仍属同一防洪论点的反面补充，尚未切下一题' }
          ]
        },
        {
          id: 'br12_5',
          speaker: 'Lecturer',
          voice: 'en-GB-SoniaNeural',
          text: 'Moving on from hydrology to local commerce, shops overlooking Seoul\'s restored Cheonggyecheon stream reported a sharp jump in foot traffic and weekend sales.',
          zh: '从水文转向本地商业，俯瞰首尔复明后的清溪川的商铺纷纷报告客流量与周末销售额大幅攀升。',
          tags: [
            { phrase: 'Moving on from hydrology to local commerce', type: 'anchor', note: '下边界关窗：水文防洪讲完，切入商业效益！' }
          ]
        }
      ],
      openerLineId: 'br12_2',
      answerLineId: 'br12_3',
      closerLineId: 'br12_5',
      answerWord: 'flooding',
      acceptedAnswers: ['flooding'],
      boundaryExplain: '注意第 4 句还在反面补充管道防洪（不算关窗）！第 2 句 "Turning now to..." 拉开上边界并排除 aesthetics；第 3 句 "Above all... lowering the threat of severe flooding" 锁定答案；直到第 5 句 "Moving on from hydrology to local commerce" 才真正关窗跳题！'
    }
  ]
};
