/* IELTS Decode · 剑桥考官命题内幕与反杀手册 (Examiner Playbook v2.2)
 * 包含四大模块：
 * 1. goldenHabits (12 条考官底层命题铁律：6 听力 + 6 阅读)
 * 2. trapFactory (10 座考官陷阱制造流水线解剖：5 听力 + 5 阅读)
 * 3. preflightPredictors (16 关「未听/未读先预判」考场预判实战：8 听力 + 8 阅读)
 * 4. beTheExaminer (12 关「化身剑桥考官出题」逆向命题挑战：6 听力 + 6 阅读)
 */
window.IELTS_EXAMINER_PLAYBOOK = {
  /* ============================================================================
   * 1. goldenHabits — 12 Insider IELTS Examiner Habits (gh01–gh12)
   * ============================================================================ */
  goldenHabits: [
    {
      id: 'gh01',
      skill: '听力命题规律',
      num: 1,
      title: '第一信息炮灰定律',
      tag: '反转炮灰',
      plainRule: '在 Part 1–3 中，考官最爱先把旧价格、旧时间、初始计划或错误猜测抛在最前面当“炮灰”，过 1–3 秒再用转折词或自我纠正给出真正答案。',
      examinerMindset: '剑桥听力要测的是“持续追踪语义修正”的能力，而不是“一听见数字就条件反射写下来”的机械抄录；如果没有前置炮灰，低分与高分考生就拉不开区分度。',
      realCase: {
        context: '[Question] Student fee for the ceramics workshop: £______\n[Audio] "The standard course used to be £45 per term, or £40 with a student card—oh, hang on, we revised our fees this month, so the regular rate is now £52, though full-time students only pay £38."',
        decode: '看到题干问费用并带限定词 Student，考前 3 秒就锁定“至少有两个数字会作废”：先放走旧价 £45 / £40，再剔除普通价 £52，悬停到 `though full-time students only pay` 稳稳拿下 38！'
      },
      predictFormula: '听见第一个时间/价格先打问号，多悬停两秒等 actually / sorry / though 二次拍板！'
    },
    {
      id: 'gh02',
      skill: '听力命题规律',
      num: 2,
      title: '答案间距节拍定律',
      tag: '节奏预判',
      plainRule: '整套听力两道相邻答案的平均间隔在 25–45 秒左右，极少出现 3 秒内连续掉出两空的“偷袭”，中间大片空白都是给考官铺垫背景和制造干扰的缓冲区。',
      examinerMindset: '考官必须保证考生有物理时间把上一题写完、把视线移到下一题并定位关键词；如果两题挤在同一口呼吸里，测的就是手速而不是英语理解，会直接被剑桥审题组打回重写。',
      realCase: {
        context: '[Q31] Kelp forests shelter juvenile fish from strong ______.\n(≈ 35 seconds of background on ocean temperature & diving expeditions)\n[Q32] Rising sea levels have reduced coastal kelp coverage by ______ percent since 1980.',
        decode: '填完 Q31 的 `currents` 后，接下来半分钟里出现再多陌生海洋学术词也别慌——那只是节拍缓冲带！眼睛稳稳盯住 Q32 的锚点 `since 1980` 和 `reduced`，等它一落地立刻开窗抓数字。'
      },
      predictFormula: '一题落笔后有 25 秒呼吸窗，稳住心态盯下题锚点，绝不被中间背景词吓崩！'
    },
    {
      id: 'gh03',
      skill: '听力命题规律',
      num: 3,
      title: '原词搬运与名词霸权定律',
      tag: '名词霸权',
      plainRule: '听力填空题超过 85% 都在考具体实词名词（单数或复数），而且剑桥铁律要求答案 100% 是录音原词，绝不会逼你把听到的动词或形容词自己改成派生词。',
      examinerMindset: '听力是实时线性考试，要求考生一边听一边做词性转换（如把 `polluted` 改写为 `pollution`）会引入不必要的语法构词干扰，导致评分信度受损；因此答案词在音频里一定以原貌现身。',
      realCase: {
        context: '[Question] Main factor accelerating coastal dune collapse: uncontrolled ______ (ONE WORD ONLY)\n[Audio] "People often blame winter storms for eroding these sand dunes, yet our five-year survey points squarely to uncontrolled tourism as the primary culprit."',
        decode: '空前是形容词 `uncontrolled` 且前面没有 `a/an`，3 秒预判填“不可数名词或复数名词”；录音直接原词送出 `tourism`，不用瞎猜改成 `tourists`，听清原貌直接搬运！'
      },
      predictFormula: '空前无冠词防复数与不可数，听清原词照抄，绝不自作聪明替考官改词性！'
    },
    {
      id: 'gh04',
      skill: '听力命题规律',
      num: 4,
      title: 'Part 3 捧哏/逗哏话语权定律',
      tag: '角色拍板',
      plainRule: 'Part 3 双人讨论最常采用“一人先抛看似合理的错误方案 → 另一人先礼貌肯定半句再转折否决并给出真方案 → 第一人点头认可”的捧逗接力结构。',
      examinerMindset: '大学研讨会的真实沟通礼仪从来不是粗暴打断说“你错了”，而是先肯定合理性再给出学术质疑；考官借此专门筛掉只听懂前半句夸奖、没听见 `though / but` 否决的考生。',
      realCase: {
        context: '[Question] What research method do the students agree to use?\n[Audio] Mia: "We could distribute a questionnaire to 200 commuters—that would look really thorough." / Leo: "I can see why you’d want a big sample, though with only two weeks left we’d never analyse it all. Wouldn’t interviewing twelve regular cyclists give us richer insight?" / Mia: "Fair point, let’s go with that."',
        decode: '只要听见一方先夸一句 `I can see why...` 或 `That sounds appealing`，耳朵立刻拉响警报等下一秒的 `though / however`——真正拍板的是后面那位提出替代方案且对方回了一句 `Fair point` 的选项！'
      },
      predictFormula: 'Part 3 听夸奖别急选，紧盯转折后的替代方案，谁赢得对方点头谁才是真答案！'
    },
    {
      id: 'gh05',
      skill: '听力命题规律',
      num: 5,
      title: 'Part 4 路标词对齐题号定律',
      tag: '路标卡位',
      plainRule: 'Part 4 独白讲座看似语速快、信息密，但题干的每个小标题与圆点都会严格对齐讲者的逻辑路标词（Turning to / Another / Unlike / However），每响一次路标就等于敲响下一题的起跑枪。',
      examinerMindset: '独白没有问答换人提示，若不给清晰的话语标记，哪怕母语者也容易跟丢结构；因此剑桥审稿人会刻意在每道题对应段落的入口埋设显性衔接词，确保结构追踪公平可测。',
      realCase: {
        context: '[Notes]\nBenefits of vertical farms:\n• uses 90% less water than open fields\nMain obstacle:\n• steep cost of ______ (Q36)\n[Audio] "Turning now to the major hurdle preventing wider adoption: while water bills shrink dramatically, operators still struggle with the steep expense of lighting inside windowless towers."',
        decode: '题干从 Benefits 切到 Main obstacle，考前就预判会出现转折/切换路标；一听到 `Turning now to the major hurdle`，瞬间对齐 Q36 入口，紧接 `steep expense of` 原词拿下 `lighting`！'
      },
      predictFormula: '眼睛横跨两行盯下个小标题，Turning to / However 一响立刻切题锁空！'
    },
    {
      id: 'gh06',
      skill: '听力命题规律',
      num: 6,
      title: '选择题原词反杀定律',
      tag: '同义真命',
      plainRule: '听力单选题和配对题里，选项里的核心词在录音中被一字不差念出来时，约 75% 都是用来诱捕关键词党的干扰项；真正正确选项几乎总是穿上了“同义改写”的外衣。',
      examinerMindset: '选择题如果把答案原词照读，考生根本不用听懂句子逻辑，靠声音匹配就能蒙对；剑桥出题指南明确要求正确答案必须做语义转述（paraphrase），反倒把原词留给被否定的干扰项。',
      realCase: {
        context: '[Question] Why did the museum relocate its textile collection?\nA. It suffered moisture damage.\nB. Visitor numbers became too high.\nC. The old gallery needed structural repairs.\n[Audio] "Contrary to local rumours, there was no moisture damage, and visitor numbers had actually plateaued. What forced the move was a routine survey revealing hairline cracks in the ceiling beams, meaning the historic wing had to be reinforced."',
        decode: 'A 的 `moisture damage` 和 B 的 `visitor numbers` 全被原词点名并顺手辟谣；唯有 C 的 `structural repairs` 隐身成了 `hairline cracks in the ceiling beams ... had to be reinforced`，典型同义真命天子！'
      },
      predictFormula: '选择题听见原词先防否定和辟谣，听懂整句大意去找改头换面的同义选项！'
    },
    {
      id: 'gh07',
      skill: '阅读命题规律',
      num: 7,
      title: '顺序题珠串夹逼定律',
      tag: '区间夹逼',
      plainRule: '判断题（T/F/NG）、填空题、单选题和句尾配对题高度遵循“题目顺序 = 原文先后顺序”，只要你先定位到第 N−1 题和第 N+1 题，第 N 题就被死死夹在中间那三五句话里。',
      examinerMindset: '顺序原则保证考生在 60 分钟内能完成 40 题的有效阅读测评，而不是把时间耗在全篇大海捞针上；一旦某道判断题在夹逼区间里彻底查无此信息，反过来恰恰印证了它高概率是 NOT GIVEN。',
      realCase: {
        context: '[Q4] Found in Paragraph B, line 2 ("first commercial telegraph cable in 1858")\n[Q5] "The 1858 cable was more expensive to insure than earlier overland lines." (Not found at first glance)\n[Q6] Found in Paragraph B, line 7 ("subsequent copper-insulated design in 1866")',
        decode: 'Q5 卡壳别去全篇乱翻！先秒定 Q6 在第 7 行，立刻把 Q5 死锁在第 2–7 行之间；精读这 5 行发现只提了电缆故障、压根没提 `insure` 或费用比较，3 秒自信选 NOT GIVEN！'
      },
      predictFormula: '单题卡壳立刻先找下一题，用上下两题画牢笼，笼里找不到就是 NOT GIVEN！'
    },
    {
      id: 'gh08',
      skill: '阅读命题规律',
      num: 8,
      title: '特殊标点高能吸答案定律',
      tag: '标点红利',
      plainRule: '阅读原文中的破折号（—）、冒号（:）、括号（...）、引号、斜体以及 `however / yet / unlike` 转折句，是考官最爱塞入解释、定义和核心考点的“高能藏宝点”。',
      examinerMindset: '学术文章常用破折号、冒号和括号对专有名词做同位语解释或精确限定，这里信息密度高、边界清晰无歧义，最适合被考官改写成填空题、判断题或词义推断题。',
      realCase: {
        context: '[Passage] "Unlike earlier craft guilds—which safeguarded trade secrets strictly through hereditary apprenticeships—Venetian glassmakers operated under state supervision on the island of Murano."\n[Summary] Earlier craft guilds protected their techniques by relying on ______ apprenticeships. (ONE WORD ONLY)',
        decode: '扫读定位到 `craft guilds` 后，目光自动优先锁定一对破折号 `—...—` 里面的补充定语：`safeguarded trade secrets` 对应 `protected their techniques`，瞬间锁死答案 `hereditary`！'
      },
      predictFormula: '扫读定位遇破折号、冒号、括号先减速，解释说明句里藏着半数填空与判断答案！'
    },
    {
      id: 'gh09',
      skill: '阅读命题规律',
      num: 9,
      title: 'T/F/NG 比例守恒验算法',
      tag: '比例验算',
      plainRule: '凡是 5 题以上的 TRUE/FALSE/NOT GIVEN（或 YES/NO/NOT GIVEN）题组，剑桥几乎必然保证三种答案全部出现且分布相对均衡，绝不会出现全 TRUE 或 6 题里连出 5 个 NG 的极端情况。',
      examinerMindset: '心理测量学要求客观题选项分布均匀，以防考生靠“全选 TRUE”或盲蒙某一项捞分；剑桥审题组在定稿前会专门校验答案分布表，砍掉失衡题组。',
      realCase: {
        context: '[6-Question Block Check]\nYour first draft answers for Q1–Q6: TRUE, TRUE, TRUE, FALSE, TRUE, TRUE (Zero NOT GIVEN!)\nRe-inspecting Q3: "Early mapmakers preferred parchment over paper because it lasted longer." → Passage only mentions they used parchment, with zero mention of paper or durability comparison.',
        decode: '注意：比例验算绝不是用来盲猜的，而是你交卷前 30 秒的“报警雷达”！发现某一组 6 题里少了 NG，立刻回头复核最勉强、最靠自己脑补才选出来的那道 TRUE，往往一抓一个准！'
      },
      predictFormula: '五题以上三态齐全，若某一项挂零立刻回头排查最靠“脑补”的那道题！'
    },
    {
      id: 'gh10',
      skill: '阅读命题规律',
      num: 10,
      title: '考官造假选项四大流水线',
      tag: '造假公式',
      plainRule: '阅读里 90% 的错误选项与 FALSE/NG 题干都不是考官凭空瞎编的，而是用原文零件按四大固定模具加工出来的：原词乱拼、绝对词偷换、强造比较、并列改因果。',
      examinerMindset: '如果错误选项长得和原文毫无关系，连 5.5 分考生都能一眼排除；只有复用原文高频词、仅悄悄篡改逻辑关系或程度限定词，才能精准检验 7.5+ 的精细阅读能力。',
      realCase: {
        context: '[Passage] "As maritime trade expanded in the sixteenth century, Antwerp’s printing houses flourished alongside its bustling spice warehouses."\n[Statement] "Profits from the spice trade directly financed the expansion of Antwerp’s printing industry."',
        decode: '一眼识破第四号模具“并列改因果”！原文只是 `alongside`（同时并存繁荣），考官偷偷把“并肩发生”升级成了 `directly financed`（直接资助），原文从未证实因果关系 → 秒判 NOT GIVEN！'
      },
      predictFormula: '盯紧选项里的关系词与绝对词：乱拼主谓、变绝对、强比较、硬造因果，四大模具一验就现形！'
    },
    {
      id: 'gh11',
      skill: '阅读命题规律',
      num: 11,
      title: '例子题永远考“上一句”定律',
      tag: '上位观点',
      plainRule: '只要阅读单选题出现 `Why does the writer mention X?` 或 `The example of X is used to show...`，真正答案几乎永远不在例子内部，而在例子前面那一句（或该段主题句）的抽象观点里。',
      examinerMindset: '在学术写作中，例子永远是论点的仆人；考官出例子题正是为了检测你是否读懂“论据如何服务论点”，同时故意把例子里的具体数字、人名做成诱人的局部干扰项。',
      realCase: {
        context: '[Passage] "Promising inventions often stall not because the engineering is flawed, but because entrenched infrastructure resists rapid replacement. Take, for instance, London’s 1890s electric taxi fleet, which vanished despite silent motors and zero exhaust."\n[Question] Why does the writer refer to London’s 1890s electric taxis?',
        decode: '别沉迷于 `silent motors` 或 `1890s` 这些例子细节！直接退回 `Take, for instance` 的上一句，把 `entrenched infrastructure resists rapid replacement` 翻译成选项的同义改写，3 秒锁死正解！'
      },
      predictFormula: '看见 Why mention 例子，跳过例子退一步，死磕上一句的上位总观点！'
    },
    {
      id: 'gh12',
      skill: '阅读命题规律',
      num: 12,
      title: 'Passage 1–2–3 梯度命题风格',
      tag: '三篇梯度',
      plainRule: '雅思阅读三篇文章不是同难度复制，而是逐级换挡：P1 考具体事实与快速定位，P2 考段落结构与信息归纳，P3 考学术温和词（hedging）、学者观点对撞与作者隐含态度。',
      examinerMindset: '雅思阅读必须同时精准测量从 4.5 分到 9.0 分的所有考生，因此刻意用 P1 稳住基础事实检索、用 P2 拉开段落主旨整合、用 P3 的学术审慎措辞筛选真正的 8.0–9.0 高阶读者。',
      realCase: {
        context: '[Passage 3 Excerpt] "While Henderson’s longitudinal study lends tentative support to the bilingual advantage hypothesis, subsequent meta-analyses suggest that publication bias may have inflated earlier effect sizes."\n[Question] What is the writer’s attitude toward Henderson’s findings? (A. Complete dismissal / B. Cautious scepticism / C. Enthusiastic endorsement)',
        decode: '在 P3 看到 `tentative support`、`suggest`、`may have` 这类学术温和词，立刻排除 A（彻底否定）和 C（热烈赞同）两个极端词，精准锁定审慎怀疑 B！'
      },
      predictFormula: 'P1 拼定位手速，P2 抓段落主干，P3 死盯温和词与学者态度绝不选极端！'
    }
  ],

  /* ============================================================================
   * 2. trapFactory — 10 Side-by-Side Examiner Trap Blueprints (tf01–tf10)
   * ============================================================================ */
  trapFactory: [
    {
      id: 'tf01',
      skill: '听力陷阱厂',
      name: '时间轴暗度陈仓（过去 / 计划 / 未来混剪）',
      frequency: '考场出现率 ★★★★★',
      rawMaterial: '原始素材：植物园的冬季温室（Winter Conservatory）去年翻修过、目前正常开放，而隔壁的蝴蝶馆要到下个月才对外开放。',
      examinerTwist: '考官在题干只轻描淡写加了 1 个时间限定词 `currently open`（或 `this weekend`），却在录音里把去年和下个月的项目讲得声情并茂、篇幅更长，把“目前开放”轻巧压在从句里。',
      victimTrap: '普通考生只听见熟悉的名词 `butterfly house` 就兴奋画勾，完全忽略前面的时态信号 `won’t open until next month` 或 `used to be housed in`。',
      xrayCounter: '读题圈出一切时间词（currently / now / originally / next year / this Saturday），进耳后对所有 `used to / previously / was planning to / will eventually` 一律开启自动静音屏蔽！'
    },
    {
      id: 'tf02',
      skill: '听力陷阱厂',
      name: '数字拼写双杀：重音吞音 + 半路改口',
      frequency: '考场出现率 ★★★★★',
      rawMaterial: '原始素材：订单编号 `GJ4815`，联系电话尾号 `double seven`，月租 `£50`。',
      examinerTwist: '考官专挑易混淆对子下刀：`15`（重音在后、长音 /iː/）vs `50`（重音在前、短音 /ɪ/），`G` vs `J`、`A` vs `8`、`M` vs `N`，再加料一句 `"Oh sorry, that’s my office line—my mobile ends in double nine."`',
      victimTrap: '考生刚写完第一串数字就以为大功告成，低头美化字体或直接看下一题，压根没听见半秒后那句致命的 `"Sorry, I misread that"`，白白丢掉 Part 1 送分题。',
      xrayCounter: 'Part 1 写完号码/邮编后笔尖悬停 2 秒不离纸面，随时准备划掉重写；同时提前把 `13–19` 记成“后重长音”、`30–90` 记成“前重短音”，一听节奏立判生死！'
    },
    {
      id: 'tf03',
      skill: '听力陷阱厂',
      name: '地图题“反向参照 + 借地标绕弯”陷阱',
      frequency: '考场出现率 ★★★★☆',
      rawMaterial: '原始素材：沿着主路向北走，左手边是玻璃花房，右手边正对花房的木亭子才是目标地点（展厅 B）。',
      examinerTwist: '考官故意先提一个你眼睛立刻锁定的显眼地标（`the glasshouse on your left`），甚至故意说 `"You might expect the gallery to be inside the glasshouse, but we actually moved it directly opposite across the lawn"`。',
      victimTrap: '考生一听见 `glasshouse` 并且刚好看到地图上它旁边的空格，立刻条件反射填错；没跟着讲者的“虚拟脚步”继续往前或转向对侧。',
      xrayCounter: '听地图题必须用笔尖在纸上实时当“小人”同步走路！听到 `you might think / used to be / ignore the building on your left` 坚决不停笔，一直走到最终落脚动词 `lies / sits / you’ll find it` 才落字母！'
    },
    {
      id: 'tf04',
      skill: '听力陷阱厂',
      name: '多选题“先夸后毙”礼貌拒绝陷阱',
      frequency: '考场出现率 ★★★★★',
      rawMaterial: '原始素材：五选二讨论课题亮点——两位学生决定保留“历史档案对比”与“社区访谈”，放弃“无人机航拍”（太贵且审批太慢）。',
      examinerTwist: '考官让第一位学生花整整 8 秒盛赞无人机航拍 `"Drone footage would look super cinematic and hook the audience immediately"`，最后才让导师或同伴用短短 4 秒软刀子毙掉 `"True, though getting campus flight clearance takes months, so let’s leave that out"`。',
      victimTrap: '考生听懂了前面长达 8 秒的正面形容词，顺手把无人机勾成了答案之一，后面否定句又用委婉词 `leave that out / give it a miss / not really feasible` 替代了直白的 `No`，直接中招。',
      xrayCounter: '五选二/七选三绝不在第一个说话人说完就定案！养成给每个被提及选项画临时符号的习惯：先标 `?`，确认没人补刀否决才改成 `✓`，一旦听见 `though / pity / over budget / leave it` 立刻打 `✕` 彻底出局！'
    },
    {
      id: 'tf05',
      skill: '听力陷阱厂',
      name: 'Part 4 倒装前置 + 辅音连读吞复数 `-s`',
      frequency: '考场出现率 ★★★★★',
      rawMaterial: '原始素材：题干写 `Early Roman traders stored olive oil in sealed ______`，而讲座原句说 `"Clay amphorae were used by early Roman traders to seal and store olive oil."`',
      examinerTwist: '两重暗刀齐发：第一刀把答案词 `amphorae` 倒装提前到定位词 `olive oil` 之前，第二刀故意把复数词尾 `-s` 接在以 `s/t/d` 开头的词前（如 `ancient coins stored` 听起来像 `coin stored`）。',
      victimTrap: '死等定位词 `olive oil` 出现后才竖耳朵的考生，早就把提前 3 秒读过去的主语答案漏得一干二净；或者没结合语境检查语法单复数，少写一个 `s` 整题归零。',
      xrayCounter: '读题先用语法判单复数（无 `a/an` 且非不可数词 → 90% 带 `-s`）；听 Part 4 时把“整句”当成一个整体缓存 5 秒，锚点落地瞬间不仅往后听，更要立刻回放 2 秒前刚掠过的核心名词！'
    },
    {
      id: 'tf06',
      skill: '阅读陷阱厂',
      name: 'FALSE vs. NOT GIVEN 终极分界模具',
      frequency: '考场出现率 ★★★★★',
      rawMaterial: '原始素材：`"Archaeologists uncovered bronze sewing needles at the coastal site, suggesting garments were mended locally."`',
      examinerTwist: '考官只需改 1 处就能切换真假模具：把 `locally` 改成 `imported from inland workshops` 变成直接矛盾的 **FALSE**；如果改成 `more durable than bone needles used inland`，原文压根没做材质耐用性比较，立刻变成 **NOT GIVEN**！',
      victimTrap: '普通考生总把“原文没说”和“感觉不太对”混为一谈，用生活常识替作者脑补（“青铜当然比骨头结实呀！”），结果把标准的 NOT GIVEN 错判成了 TRUE 或 FALSE。',
      xrayCounter: '开启二元铁律检验：把题干取绝对反义词，如果“反义命题”能在原文里找到铁证支持，那就是 **FALSE**；如果正话和反话在原文里都找不到依据（尤其是凭空冒出的比较级 `more/less/earlier than`），闭眼判 **NOT GIVEN**！'
    },
    {
      id: 'tf07',
      skill: '阅读陷阱厂',
      name: '范围词与程度词“悄悄偷梁换柱”',
      frequency: '考场出现率 ★★★★★',
      rawMaterial: '原始素材：`"Many early Neolithic communities supplemented their foraging diet with wild barley during dry winters."`',
      examinerTwist: '考官保留 90% 原文词壳，只悄悄把温和限定词 `many` + `supplemented` 偷换成极端绝对词：`Early Neolithic communities relied exclusively on cultivated barley throughout the year.`',
      victimTrap: '考生扫读命中 `Neolithic`、`communities`、`barley`，一看“全对上了！”就直接秒选 TRUE，完全没盯住被偷偷调包的三个词：`exclusively`、`cultivated`、`throughout the year`。',
      xrayCounter: '做判断题养成“先划限定词，再找定位词”的肌肉记忆！凡题干出现 `all / only / exclusively / always / never / sole / completely / impossible`，红笔先画重圈——十有八九考官的刀就架在这个词上！'
    },
    {
      id: 'tf08',
      skill: '阅读陷阱厂',
      name: '“弗兰肯斯坦拼接”干扰项（词全对、关系全错）',
      frequency: '考场出现率 ★★★★★',
      rawMaterial: '原始素材：`"Botanist Clara Vance collected alpine moss samples in 1924, while her colleague Dr. Reid later isolated an antifungal compound from coastal seaweed."`',
      examinerTwist: '考官把前半句的主语 `Clara Vance` 和 `alpine moss` 与后半句的动作 `isolated an antifungal compound` 强行缝合，造出干扰项：`"Clara Vance extracted an antifungal agent from alpine moss in 1924."`',
      victimTrap: '靠“关键词计数法”做单选题的考生一看：名字在、时间在、苔藓在、抗真菌在，四个词全命中，开心选下最毒的假选项！',
      xrayCounter: '永远不要只核对“词有没有出现”，必须做**主谓宾连线验尸**：谁（Subject）+ 做了什么（Verb）+ 对谁做（Object）？把三人/两物拆开一一对号，拼接怪兽 1 秒散架！'
    },
    {
      id: 'tf09',
      skill: '阅读陷阱厂',
      name: '双重否定与让步从句藏真态度',
      frequency: '考场出现率 ★★★★☆',
      rawMaterial: '原始素材：`"Although the 2019 trial was not without sampling limitations, its findings cast serious doubt on the assumption that sleep deprivation impairs all forms of creative thinking equally."`',
      examinerTwist: '考官在让步前半句里塞进 `not without sampling limitations`，诱骗考生误以为作者在抨击该研究不可信；实际上主句 `cast serious doubt on the assumption` 才是作者真正肯定该研究价值的核心观点。',
      victimTrap: '英语长难句里一旦叠加 `Although` + `not without` + `cast doubt on`，急着赶时间的考生极易把否定号数错，正反意思整个翻车。',
      xrayCounter: '看见 `Although / While / Granted that`，立刻用斜杠划掉逗号前的让步铺垫，直扑主句看核心立场；遇双重否定（`not without` = `has some`；`rarely fails to` = `almost always`）直接在草稿纸上负负得正翻译成肯定句！'
    },
    {
      id: 'tf10',
      skill: '阅读陷阱厂',
      name: 'Heading Matching“首句奇闻抢主旨”陷阱',
      frequency: '考场出现率 ★★★★☆',
      rawMaterial: '原始素材：某段第一句写 `"In 1798, a Parisian baker noticed his bread rose faster near a brewery wall"`，接下来五句全部在系统分析工业化酵母培养如何标准化现代食品供应链。',
      examinerTwist: '考官故意在 List of Headings 里放入一个闪闪发光的诱饵标题 `"iii. An unusual discovery made by a French baker"`，同时把真正主旨写成低调抽象的 `"vii. How standardised fermentation reshaped food production"`。',
      victimTrap: '死背“只读每段第一句就能做主旨题”的考生看到 `Parisian baker` 直接秒选 iii，殊不知那只是作者用来引出话题的 1 句话开胃小菜。',
      xrayCounter: '做段意标题题绝不能只看首句就下锤！必须采用**“首句 + 转折句 + 尾句”三点透视法**：如果首句是具体年代/人名/轶事，立刻往下多扫两行找 `Yet / This illustrates / Today` 后的抽象升华句，那才是真正标题！'
    }
  ],

  /* ============================================================================
   * 3. preflightPredictors — 16 Interactive Pre-Flight Prediction Challenges (pp01–pp16)
   * Balanced correctIndex: 0 (5x), 1 (6x), 2 (5x)
   * ============================================================================ */
  preflightPredictors: [
    {
      id: 'pp01',
      skill: '听力预判',
      questionType: 'L1 填空',
      stemOnly: 'Visitors must store large backpacks in the ______ before entering the exhibition. (ONE WORD ONLY)',
      predictPrompt: '还没听录音！仅凭题干语法与考官习惯，你最精准的考前预判是什么？',
      options: [
        'A. 填存放物品的设施/场所名词（极可能为复数如 lockers 或单数如 cloakroom），并警惕音频先提“小手提包可带入”或“某处衣帽间正在维修”的干扰！',
        'B. 填一个动词原形（如 leave 或 deposit），因为前面出现了情态动词 must。',
        'C. 填一个时间词，因为后面紧跟着 before entering the exhibition。'
      ],
      correctIndex: 0,
      actualExcerpt: '"Small handbags are fine to carry inside, and our old cloakroom near the café is currently closed for repainting, so please place any bulky rucksacks in the lockers opposite the ticket desk before heading into the galleries."',
      actualAnswer: 'lockers',
      whyPredictionWins: '提前 3 秒锁死“存包设施名词”+ 预判 `cloakroom` 可能是炮灰干扰，听到 `bulky rucksacks`（对应 `large backpacks`）瞬间就能跳过关闭的衣帽间，精准捕获复数 `lockers`！'
    },
    {
      id: 'pp02',
      skill: '听力预判',
      questionType: 'L1 填空',
      stemOnly: 'Weekend kayaking pass (including wetsuit hire): £______',
      predictPrompt: '还没听录音！看到括号里的 `(including wetsuit hire)`，考官最可能在这里埋什么坑？',
      options: [
        'A. 录音里只会报一个数字，直接写下来绝对不会错。',
        'B. 音频极可能先报“不含潜水服的基础价”或“旧价格”，甚至让你分辨加完潜水服租借费后的总价，必须听完含 wetsuit 的最终价格才落笔！',
        'C. 括号内容纯属废话，考官只是为了凑字数，听见第一个 £ 就写。'
      ],
      correctIndex: 1,
      actualExcerpt: '"The weekend pass on its own is £55—wait, that’s if you bring your own gear. Most beginners need a wetsuit as well, which brings the all-inclusive weekend package to £68."',
      actualAnswer: '68',
      whyPredictionWins: '雅思听力题干里从来没有多余的括号！括号内容就是考官用来淘汰第一个炮灰数字（£55）的唯一过滤器，提前划出 `including wetsuit` 直接避免掉进基础价坑！'
    },
    {
      id: 'pp03',
      skill: '听力预判',
      questionType: 'L2 单选',
      stemOnly: 'Why did the council postpone the bridge restoration?\nA. Local businesses objected to the road closure.\nB. A rare species of bat was discovered under the arches.\nC. Initial budget estimates proved insufficient.',
      predictPrompt: '还没听录音！根据剑桥单选题命题习性，开听前应如何给这三个选项贴雷达标签？',
      options: [
        'A. 选项 B 里的 bat 最具体稀有，只要录音提到 bat 就直接选 B。',
        'B. 三个选项在录音里只会提到正确的那个，另外两个绝不会出现。',
        'C. 三个选项的关键词极可能全部在录音中被点名！重点紧盯哪个理由真正“导致延期”（尤其警惕原词重现的 A/B 只是谣言或已解决的小插曲，而真答案多以同义改写呈现）。'
      ],
      correctIndex: 2,
      actualExcerpt: '"Shopkeepers were surprisingly supportive of the temporary detour, and although ecologists did spot a few rare bats last autumn, the colony migrated safely by spring. What actually pushed the start date back to next year was that raw steel prices jumped, leaving the original funding far short of what contractors quoted."',
      actualAnswer: 'C',
      whyPredictionWins: '预判到“三项都会出场 + 原词反杀”，听到 `shopkeepers`（支持而非反对）和 `rare bats`（早已迁走）立刻果断打叉，把注意力全留给 `original funding far short` = C！'
    },
    {
      id: 'pp04',
      skill: '听力预判',
      questionType: 'L3 多选',
      stemOnly: 'Which TWO changes do both students agree to make to their geography presentation?',
      predictPrompt: '还没听录音！看到题干里加粗高频考点 `both students agree`，你的听音防坑策略是什么？',
      options: [
        'A. 警惕“单人提议却被另一人礼貌否决”的炮灰项！每个方案被提出后必须多听一轮对话，确认第二个人也点头同意才算数。',
        'B. 只要男生或女生里声音更大的那位提出了建议，就立刻选上。',
        'C. 两个正确答案一定会紧挨着在同一句话里同时说出来。'
      ],
      correctIndex: 0,
      actualExcerpt: '"Maybe we should hand out printed maps?" — "Lovely idea, though the library printer’s jammed and we’ve no budget left. How about trimming that ten-minute historical overview instead?" — "Definitely, it drags on. And let’s add a colour chart of local rainfall data too." — "Agreed, that’ll make the trend crystal clear."',
      actualAnswer: '缩短历史概述 + 增加本地降雨量图表（对应两人双双拍板的两项）',
      whyPredictionWins: '多选题丢分头号杀手就是选了“单相思方案”！提前锁定 `both agree` 规则，看到印刷地图被礼貌毙掉毫不留恋，稳稳抓牢两处 `Definitely` 和 `Agreed`！'
    },
    {
      id: 'pp05',
      skill: '听力预判',
      questionType: 'L4 地图',
      stemOnly: 'Label the Nature Reserve Map: Q17 Bird Hide [Map has Main Entrance at bottom, Central Trail running north, Pond on the west, Footbridge at top, letters A–H around trails]',
      predictPrompt: '开听前只有 15 秒扫图！你最先要完成哪一步高回报预判？',
      options: [
        'A. 把字母 A 到 H 按字母表顺序背下来，等音频按 A→B→C 顺序念。',
        'B. 先找到起点 `Main Entrance` 和显眼已标地标（Pond / Footbridge），预判导游将从入口出发按空间路线移动，绝不会按 A–H 顺序报点，且空位相邻的字母往往靠左右/对面区分！',
        'C. 只看选项里的 Bird Hide 两个词，不用看地图上其他已经写好的建筑名字。'
      ],
      correctIndex: 1,
      actualExcerpt: '"Starting from the Main Entrance, follow the Central Trail northward until you see the Pond stretching out on your left. Keep going just past the northern edge of the Pond—not across the Footbridge yet—and tucked into the reeds right on the western bank is our new Bird Hide."',
      actualAnswer: 'F（池塘北侧边缘、木桥之前、主路西侧紧邻水岸的方框）',
      whyPredictionWins: '地图题真正考的是“用已知地标夹出未知方框”！开听前摸清 Main Entrance、Pond、Footbridge 三个锚点的相对方位，听到 `just past the northern edge` 和 `not across the Footbridge yet` 就能瞬间锁死唯一坐标！'
    },
    {
      id: 'pp06',
      skill: '听力预判',
      questionType: 'L5 匹配',
      stemOnly: 'What feature does the tutor highlight for each documentary?\nQ26: "Silent Reefs"\n[Options A–F: A. innovative underwater lighting / B. unusual narrative structure / C. biased expert interviews / D. overly technical narration / E. striking soundtrack / F. outdated archive clips]',
      predictPrompt: '还没听录音！面对 Part 3 匹配题，最能让你 3 秒抢占先机的考前预判是什么？',
      options: [
        'A. 先背熟片名 "Silent Reefs"，不用看 A–F，边听边临时逐个读选项。',
        'B. 音频可能把 Q26–Q30 打乱顺序讲，所以五个片名要一起同时听。',
        'C. 音频严格按 Q26→Q30 顺序点名片名！开听前必须把 A–F 压缩成 2 词核心意象（如 B=反常规叙事、C=访谈偏颇、E=配乐出彩），并预判录音会用具体例子同义改写该特征！'
      ],
      correctIndex: 2,
      actualExcerpt: '"Moving on to Silent Reefs—visually it’s fairly standard, and the music didn’t really grab me, but what makes it memorable is how the director tells the entire story backwards, opening with a bleached reef and rewinding forty years to its peak."',
      actualAnswer: 'B (unusual narrative structure)',
      whyPredictionWins: '把选项提前翻译成“叙事方式特别”，耳朵一撞见 `tells the entire story backwards`（倒叙）就 0.5 秒触发秒匹配，同时轻松过滤掉被否定的 `music didn’t really grab me`！'
    },
    {
      id: 'pp07',
      skill: '听力预判',
      questionType: 'L1 填空',
      stemOnly: 'In early Roman towns, rainwater was collected from tiled roofs and channelled into underground ______. (ONE WORD ONLY)',
      predictPrompt: '还没听录音！这句 Part 4 填空题干藏着哪两条关键预判信号？',
      options: [
        'A. 一定填形容词，用来修饰前面的 underground。',
        'B. 前面没有 `a/an`，且 `underground` 修饰具体储水设施，高度预判填复数可数名词（警惕尾音 `-s` 连读！），并盯紧 `tiled roofs` 作为开窗信号词。',
        'C. 一定填人名或古罗马城市地名，因为开头出现了 early Roman towns。'
      ],
      correctIndex: 1,
      actualExcerpt: '"Rather than letting seasonal downpours wash away, urban planners designed sloping terracotta roofs that directed rainwater smoothly down stone pipes into vast underground cisterns beneath every courtyard."',
      actualAnswer: 'cisterns',
      whyPredictionWins: '预判出 `underground` 后大概率是复数容器名词，即使录音把 `cisterns beneath` 读得很快，大脑也会自动激活复数检测雷达，绝不漏掉价值 0.5 分的 `-s`！'
    },
    {
      id: 'pp08',
      skill: '听力预判',
      questionType: 'L1 填空',
      stemOnly: 'Participants who complete the 8-week sleep trial receive a free ______ voucher. (ONE WORD ONLY)',
      predictPrompt: '还没听录音！观察 `a free ______ voucher`，你能提前锁定什么信息？',
      options: [
        'A. 答案是修饰 voucher 的单数名词（如 bookshop / cinema / supermarket 等商家或商品类别词），且要防备音频先提“半途退出没有”或“往期实验发过其他代金券”的干扰！',
        'B. 答案一定是金额数字（比如 £20），因为代金券都有面值。',
        'C. 答案必须是复数名词，因为主语 Participants 是复数。'
      ],
      correctIndex: 0,
      actualExcerpt: '"In last year’s pilot we handed out cinema tickets, which were popular, though for this upcoming eight-week study everyone who finishes the final diary gets a complimentary bookshop voucher worth thirty pounds."',
      actualAnswer: 'bookshop',
      whyPredictionWins: '如果没做语法预判，很多人会把后面的 `thirty` 或前面的 `cinema` 填进去；一旦提前锁定“单数定语名词 + 过滤往期奖励”，`last year’s pilot ... cinema` 自动被秒杀，直取 `bookshop`！'
    },
    {
      id: 'pp09',
      skill: '阅读预判',
      questionType: 'R1 判断',
      stemOnly: 'TRUE / FALSE / NOT GIVEN:\n"The restoration of the 17th-century observatory cost more than local officials had originally anticipated."',
      predictPrompt: '还没看原文！仅凭这道判断题的句式结构，你进原文核对时最核心的“考点开关”在哪里？',
      options: [
        'A. 只要原文提到这座 17 世纪天文台修复“花了很多钱”，就能直接选 TRUE。',
        'B. 只要原文出现 `17th-century observatory` 就直接选 TRUE，没出现才选 FALSE。',
        'C. 考点核心在“实际花费 vs 官员原先预期”的比较关系（`cost more than ... originally anticipated`）！若原文只报了实际总造价、压根没提官员最初预算预期，立刻警惕 NOT GIVEN！'
      ],
      correctIndex: 2,
      actualExcerpt: '"Completed in 2018 at a total cost of £4.2 million funded by municipal grants and private donors, the restoration returned the 1675 observatory dome to working order."',
      actualAnswer: 'NOT GIVEN',
      whyPredictionWins: '剑桥阅读最经典的 NOT GIVEN 模具就是“实数偷换比较”！提前把检验镜头对准 `originally anticipated`，看到原文只有 £4.2 million 却零预算对比，3 秒锁死 NOT GIVEN 毫不纠结！'
    },
    {
      id: 'pp10',
      skill: '阅读预判',
      questionType: 'R1 判断',
      stemOnly: 'YES / NO / NOT GIVEN (Passage 3):\n"The author believes that autonomous delivery drones will completely eliminate the need for human couriers within a decade."',
      predictPrompt: '还没看原文！在 Passage 3 学术评论文章中，撞见这种句式应立刻触发什么考官预警？',
      options: [
        'A. 学术文章最爱下绝对断语，看到 `completely eliminate` 大概率选 YES。',
        'B. 高度警惕极端绝对词 `completely eliminate` 与精准时限 `within a decade`！Passage 3 作者普遍使用温和措辞（如“补充而非彻底取代”），进原文优先核查作者是否做了限制或反驳（高概率 NO）。',
        'C. 看到 `within a decade` 说明这是对未来的预测，凡是预测题一律自动判 NOT GIVEN。'
      ],
      correctIndex: 1,
      actualExcerpt: '"While autonomous aerial vehicles will undoubtedly take over routine parcel drops in suburban zones over the next ten years, complex urban logistics mean they are far more likely to supplement human drivers than render them obsolete."',
      actualAnswer: 'NO',
      whyPredictionWins: '记住：Passage 3 里的未来观点依然可以是 YES 或 NO，绝非一律 NG！提前盯住极端词 `completely eliminate`，原文一句 `supplement ... rather than render them obsolete` 直接精准坐实 NO！'
    },
    {
      id: 'pp11',
      skill: '阅读预判',
      questionType: 'R2 无词库摘要',
      stemOnly: 'Complete the summary below (ONE WORD ONLY):\n"Unlike coastal kelp forests, deep-sea hydrothermal vents sustain ecosystems without relying on ______."',
      predictPrompt: '还没看原文！仅看这句摘要，你的词性 + 语义双重预判应该是什么？',
      options: [
        'A. 靠 `hydrothermal vents` 与对比词 `Unlike` 速定原文，且空格位于 `relying on` 之后无冠词，预判为不可数名词（极可能是海藻需要、深海热泉不需要的能量来源，如 sunlight / photosynthesis），并准备原词照抄！',
        'B. 空格前面有 `relying on`，所以必须自己把原文里的动词改成动名词 `-ing` 形式。',
        'C. 空格一定填一种深海鱼类的英文拉丁学名。'
      ],
      correctIndex: 0,
      actualExcerpt: '"Whereas shallow marine habitats such as kelp beds depend on sunlight to drive food webs, organisms clustered around deep-sea hydrothermal vents draw chemical energy from mineral-rich plumes in total darkness."',
      actualAnswer: 'sunlight',
      whyPredictionWins: '没读文章前大脑就已经猜出八九不离十（“深海热泉不需要阳光”），进原文一扫 `Whereas ... kelp beds depend on sunlight`，0.5 秒原词验证直接抄走！'
    },
    {
      id: 'pp12',
      skill: '阅读预判',
      questionType: 'R3 段落匹配',
      stemOnly: 'Which paragraph contains the following information?\n"a reference to an unexpected commercial byproduct of space-suit insulation research"',
      predictPrompt: '还没看原文！做“段落信息匹配”最忌讳拿原词硬扫，考前 3 秒应该把这句抽象题干翻译成什么具体雷达？',
      options: [
        'A. 全文瞪大眼睛只找 `unexpected` 和 `byproduct` 这两个单词，找不到就重读。',
        'B. 只看每段第一句话，因为段落信息匹配考的都是段落中心思想。',
        'C. 把抽象词具象化：进文章找航天服隔热技术“意外衍生卖向普通消费者的具体商品或品牌案例”（例如保暖毯、床垫、户外服等 + accidental / spin-off / retail 线索）！'
      ],
      correctIndex: 2,
      actualExcerpt: '[Paragraph E] "Engineers developing aluminised foil layers to shield astronauts from lunar temperature swings never imagined their formula would end up folded inside millions of hikers’ emergency blankets and marathon runners’ wraps sold in high-street sports shops."',
      actualAnswer: 'Paragraph E',
      whyPredictionWins: '原文根本没出现 `unexpected`、`commercial`、`byproduct` 任何一个词，而是全换成了 `never imagined` + `hikers’ emergency blankets` + `sold in high-street sports shops`！提前“具象化翻译”让你一眼认出伪装！'
    },
    {
      id: 'pp13',
      skill: '阅读预判',
      questionType: 'R4 有词库摘要',
      stemOnly: 'Complete the summary using the list of words A–F:\n"Critics argue that large-scale monoculture farming sacrifices genetic ______ in exchange for short-term yield stability."\n[Box: A. diversity / B. uniformity / C. scarcity / D. fragility / E. fertility / F. precision]',
      predictPrompt: '还没看原文！利用语法搭配 + 动词逻辑 `sacrifices ... in exchange for`，你能先把词库压缩到什么程度？',
      options: [
        'A. monoculture 是“单一栽培”，所以选 B (uniformity) 意思最贴近！',
        'B. 动词 `sacrifices`（牺牲/放弃）意味着空格必须是单一栽培“丢掉的好东西”，再配 `genetic`（基因的），开读前就能瞬间淘汰反义陷阱 B (uniformity) 与负面词 C/D，优先锁定 A (diversity) 再进原文印证！',
        'C. 词库题不能做任何预判，必须把 A–F 六个词逐个去原文里做原词匹配。'
      ],
      correctIndex: 1,
      actualExcerpt: '"By planting identical high-yield strains across thousands of hectares, industrial agriculture gains predictable harvests at the steep expense of a varied gene pool, leaving crops vulnerable to novel blights."',
      actualAnswer: 'A (diversity)',
      whyPredictionWins: '有词库摘要题 80% 都在考反义词双胞胎（`diversity` vs `uniformity`）！看懂 `sacrifices`（= `at the steep expense of`）的反向逻辑，还没读完原文就已经拆除了 B 项炸弹，原文 `varied gene pool` 1 秒印证 A！'
    },
    {
      id: 'pp14',
      skill: '阅读预判',
      questionType: 'R5 标题匹配',
      stemOnly: 'List of Headings — You glance at the first sentence of Paragraph D:\n"In 1842, a modest watchmaker in Geneva noticed that his apprentices wasted hours filing brass gears by hand."\n[Candidate Headings include: iv. The biography of a 19th-century Swiss watchmaker / vii. How standardised components transformed manufacturing]',
      predictPrompt: '刚扫完首句，你最明智的考场决策是什么？',
      options: [
        'A. 首句是典型“具体年份 + 小人物轶事”开场白，极可能是 Heading iv 的局部细节钓鱼坑！必须继续读完第 2–3 句和段尾句，确认这位表匠是不是用来引出更大工业规律（如 vii）的引子！',
        'B. 雅思段落主旨永远在第一句，看到 watchmaker 和 1842 直接秒选 iv 省时间。',
        'C. 只要选项里出现 `19th-century` 替换了 `1842`，就说明考官在做高级同义改写，一定是正确答案。'
      ],
      correctIndex: 0,
      actualExcerpt: '[Rest of Paragraph D] "Rather than training craftsmen to custom-fit every wheel, he built metal jigs to stamp identical parts—an approach soon adopted by sewing-machine makers and bicycle factories across Europe, ushering in the era of mass-produced interchangeable components."',
      actualAnswer: 'vii (How standardised components transformed manufacturing)',
      whyPredictionWins: '高阶考生懂得识别“同义改写的假饵”：`1842 → 19th-century`、`Geneva → Swiss` 只是考官给你做的精装修细节陷阱，读完后半段才知道整段都在讲“标准化零件重塑制造业”！'
    },
    {
      id: 'pp15',
      skill: '阅读预判',
      questionType: 'R6 单选',
      stemOnly: 'What is the writer’s main purpose in mentioning the collapse of the Newfoundland cod fishery in Paragraph 5?',
      predictPrompt: '还没读第 5 段！看到 `main purpose in mentioning ...`，进段落后你的目光应该先落哪里？',
      options: [
        'A. 死盯 `Newfoundland cod` 后面列举的捕捞吨数、年份和渔船数量，选包含这些数字的选项。',
        'B. 直接看文章最后一段的结论，跳过第 5 段。',
        'C. 先定位 `Newfoundland cod` 的位置，然后立刻往回看紧挨它前面的主题句或观点句（以及例子收尾的总结句），把抽象论点对应到选项中！'
      ],
      correctIndex: 2,
      actualExcerpt: '[Paragraph 5] "Resource managers frequently mistake stable short-term output for long-term ecological health, allowing commercial quotas to stay high right up to the brink of irreversible collapse. The sudden disappearance of Newfoundland’s Atlantic cod in 1992 remains the starkest illustration of this blind spot."',
      actualAnswer: 'C (To illustrate how short-term economic quotas can conceal ecological tipping points)',
      whyPredictionWins: '牢记“例子题考上一句定律”！原文 `illustration of this blind spot` 直接把箭头指回上一句，避开所有拿 1992 年细节做文章的干扰选项，直击作者写作意图！'
    },
    {
      id: 'pp16',
      skill: '阅读预判',
      questionType: 'R7 句尾配对',
      stemOnly: 'Complete the sentence with the correct ending A–F:\n"Although early medieval maps lacked modern geometric accuracy, they..."',
      predictPrompt: '还没看选项列表和原文！仅凭半句题干 `Although ... lacked ..., they ...`，你能提前完成哪两重筛选？',
      options: [
        'A. 句尾必须解释为什么中世纪没有发明现代测绘仪器。',
        'B. 逻辑上受 `Although` 约束，句尾必须转向表达中世纪地图的“正面价值或实际功能”；语法上主语是复数 `they` 且前半句是过去时，句尾需接一般过去时动词短语——进选项先秒删负向评价和语法不配项！',
        'C. 句尾必须以名词开头，不需要动词。'
      ],
      correctIndex: 1,
      actualExcerpt: '"Judged by satellite trigonometry, medieval mappae mundi look hopelessly distorted; yet for their intended audiences, these richly illustrated parchments functioned as vital political charters and moral guides to the known world."',
      actualAnswer: 'D (still conveyed vital political and symbolic narratives for contemporary travellers)',
      whyPredictionWins: '句尾配对题最省时的王牌就是“逻辑反差 + 语法接口”双重预筛：一秒钟砍掉一半不可能匹配的句尾，再去原文找 `yet ... functioned as vital political` 精准核验，又快又稳！'
    }
  ],

  /* ============================================================================
   * 4. beTheExaminer — 12 Roleplay as Cambridge IELTS Examiner Challenges (be01–be12)
   * Balanced correctIndex: 0 (4x), 1 (4x), 2 (4x)
   * ============================================================================ */
  beTheExaminer: [
    {
      id: 'be01',
      skill: '担任听力考官',
      mission: '命题任务：把下面这条 Part 1 酒店预订信息，写成最地道、最符合剑桥测量标准的「自然反转干扰脚本」（既能让走神考生落坑，又保证专注考生 100% 拿分）',
      sourceText: 'Target answer for Q3 (Check-in date): Thursday 14th November.',
      options: [
        'A. "I might arrive on Wednesday the thirteenth or possibly Thursday the fourteenth—actually both dates work fine for me, so whichever you prefer."',
        'B. "I’d originally pencilled in Wednesday the thirteenth since my flight gets in Tuesday night—oh, hang on, my colleague just texted to say the seminar shifted back a day, so let’s make check-in Thursday the fourteenth instead."',
        'C. "My check-in date is Thursday the fourteenth of November. Let me repeat: Thursday the fourteenth of November."'
      ],
      correctIndex: 1,
      examinerNote: '考官评审点评：B 是教科书级剑桥 Part 1 脚本——先给出合情合理的旧日期（13 日）作炮灰，再用 `oh, hang on` + 真实生活理由（会议推迟一天）明确推翻旧值、唯一锁定 14 日！A 的致命硬伤是“未明确否决旧日期”，导致两个日期都说得通，属于事故废题；C 毫无干扰且机械重复，完全无法区分 5 分与 7 分考生。'
    },
    {
      id: 'be02',
      skill: '担任听力考官',
      mission: '命题任务：根据下面这句 Part 4 讲座原文，设计 1 道完全合格的「ONE WORD ONLY 填空题」（必须严守剑桥“原词搬运、零词性改造”铁律）',
      sourceText: '"Recent acoustic surveys reveal that commercial shipping noise disrupts whale migration routes far more severely than offshore wind turbines."',
      options: [
        'A. "Acoustic research indicates that the ______ routes of whales are heavily affected by noise from commercial vessels." (Answer: migration)',
        'B. "Commercial vessels cause severe ______ to whale routes compared with wind turbines." (Answer: disruption)',
        'C. "Whales suffer more from shipping noise than from ______." (Answer: wind turbines)'
      ],
      correctIndex: 0,
      examinerNote: '考官评审点评：A 满分通过审题！它把题干做了干净的同义改写（`surveys reveal` → `research indicates`、`shipping` → `commercial vessels`），同时保证空格答案 `migration` 与录音一字不差且严守单字限制。B 严重违规：音频只说了动词 `disrupts`，逼考生自己变形写名词 `disruption`，剑桥审核会直接枪毙；C 的答案 `wind turbines` 超过 ONE WORD ONLY 限制，属于低级字数事故！'
    },
    {
      id: 'be03',
      skill: '担任听力考官',
      mission: '命题任务：针对这段 Part 2 博物馆导览原文，编写 1 个最高水准的「单选正确答案选项」（要求真正检验语义理解，绝不沦为廉价原词照抄）',
      sourceText: '"While visitors often expect our textile wing to showcase royal robes, the gallery’s centerpiece is actually a collection of everyday aprons and work shirts donated by nineteenth-century factory hands."',
      options: [
        'A. "It primarily displays ceremonial garments once worn by the monarchy."',
        'B. "Its centerpiece is a collection of everyday aprons and work shirts donated by factory hands."',
        'C. "Its main attraction consists of ordinary clothing formerly owned by working-class residents."'
      ],
      correctIndex: 2,
      examinerNote: '考官评审点评：C 完美体现了剑桥 Band 8 级同义改写功力：`centerpiece` → `main attraction`、`everyday aprons and work shirts` → `ordinary clothing`、`factory hands` → `working-class residents`，听懂意思才能选对！A 属于典型的“预期反杀干扰项”（原文说的是 visitors expect，并非实际展品）；B 直接全文复制原词，毫无命题技术含量，会被审稿组退回重写。'
    },
    {
      id: 'be04',
      skill: '担任听力考官',
      mission: '命题任务：在 Part 3 学术讨论中，把“两人最终放弃问卷调查、统一采纳半结构访谈”写成最地道的剑桥「礼貌肯定 + 转折拍板」对话',
      sourceText: 'Outcome: Reject online questionnaire (too shallow); agree on semi-structured interviews with 15 local shop owners.',
      options: [
        'A. "An online questionnaire would certainly gather replies fast, I’ll give you that—though the answers can feel a bit surface-level. Wouldn’t semi-structured interviews with fifteen local shopkeepers give us deeper insights?" / "Good point, let’s go with the interviews then."',
        'B. "No, an online questionnaire is a terrible idea. We are definitely doing interviews with fifteen shopkeepers." / "Okay."',
        'C. "I’m really keen on running an online questionnaire." / "Well, I still think interviews with shopkeepers are better. Anyway, let’s talk about the slides next."'
      ],
      correctIndex: 0,
      examinerNote: '考官评审点评：A 是标准英澳高校研讨会腔调——先礼貌肯定问卷的速度优势（`I’ll give you that`），再用 `though` 柔和指出短板，反问式提出访谈方案并拿到对方明确确认（`Good point, let’s go with...`），既自然又有极强辨识度！B 态度生硬且毫无诱惑力，不像真实学术交流；C 两人各执一词却直接切话题，没有达成共识，会导致题目没有唯一正解！'
    },
    {
      id: 'be05',
      skill: '担任听力考官',
      mission: '命题任务：给 Part 4 讲座写一句衔接过渡句，用最规范的「路标词对齐 + 合理节拍」把考生从第 33 题平稳带入第 34 题',
      sourceText: 'Q33 (already answered): Biochar lowers soil acidity. → Q34 (next bullet): Main barrier to wide adoption: high cost of ______. (ONE WORD ONLY; target answer: transport)',
      options: [
        'A. "Biochar lowers soil acidity and also has expensive transport."',
        'B. "Now, despite these soil benefits, another concern is how much it costs to deliver the material across rural areas."',
        'C. "Turning now to the main obstacle slowing down widespread use: despite those clear soil gains, farmers still face the prohibitive expense of transport from rural kilns to distant farmland."'
      ],
      correctIndex: 2,
      examinerNote: '考官评审点评：C 是标准 Part 4 讲稿范本——用 `Turning now to the main obstacle` 精准敲响第 34 题入场铃，留出足够的语义缓冲距离，再用 `prohibitive expense of`（对应 `high cost of`）稳稳托出原词 `transport`！A 把两道题塞进 3 秒的同一短句里，严重违反答案节拍原则；B 把原词换成了动词 `deliver`，导致考生根本听不到可填的名词 `transport`！'
    },
    {
      id: 'be06',
      skill: '担任听力考官',
      mission: '命题任务：为 Part 2 园区地图题写一句「路径无歧义、但带一个柔和诱饵」的导览指令，让答案唯一指向字母 F（雕塑园）',
      sourceText: 'Map facts: Main Gate is at the South end. Central Path goes straight north. On the left is the Pond. Directly across the path on the right is Box F (Sculpture Garden). Just north of Box F on the same side is Box G (Gift Shop).',
      options: [
        'A. "Walk up from the Main Gate and somewhere near the Pond and the Gift Shop you’ll notice our Sculpture Garden."',
        'B. "Head straight north from the Main Gate along the Central Path. You’ll pass the Pond on your left; directly opposite it on the right—just before you reach the Gift Shop—lies our new Sculpture Garden."',
        'C. "From the Gift Shop, look vaguely southward towards the far corner of the reserve where the Sculpture Garden sits."'
      ],
      correctIndex: 1,
      examinerNote: '考官评审点评：B 做到地图题最高境界：起点明确（`Main Gate`）、方向清晰（`straight north`）、双锚夹逼（左侧 `Pond` 正对面 + 还没到 `Gift Shop` 之前），既用 `Gift Shop` 制造了轻度干扰测试注意力，又保证空间坐标 100% 唯一指向 F！A 和 C 方位十分模糊（`somewhere near`、`vaguely southward`），会让 F 和 G 产生歧义，属于不合格考题。'
    },
    {
      id: 'be07',
      skill: '担任阅读考官',
      mission: '命题任务：把下面这句原文改造成 1 道最标准的 NOT GIVEN 判断题（严防错写成直接矛盾的 FALSE，也不能写成同义 TRUE！）',
      sourceText: '"Between 1910 and 1930, municipal libraries in Manchester expanded their evening opening hours and introduced dedicated reading rooms for industrial apprentices."',
      options: [
        'A. "Manchester’s municipal libraries attracted more industrial apprentices than libraries in neighbouring northern cities."',
        'B. "Municipal libraries in Manchester shortened their evening opening hours between 1910 and 1930."',
        'C. "Young industrial trainees in Manchester were provided with separate study spaces inside public libraries in the early twentieth century."'
      ],
      correctIndex: 0,
      examinerNote: '考官评审点评：A 堪称剑桥 NOT GIVEN 教科书范本——全句复用原文真实元素（Manchester、libraries、industrial apprentices），唯独悄悄塞进一个“与周边北方城市相比人数更多”的未提及比较！原文既没证成也没证伪，百分百 NOT GIVEN。B 把 `expanded` 改成了反义词 `shortened`，属于直接矛盾的 FALSE；C 则是精准同义替换，属于 TRUE，二者均偏离本次命题任务。'
    },
    {
      id: 'be08',
      skill: '担任阅读考官',
      mission: '命题任务：把下面这句包含学术让步的 Passage 3 原文，改造成 1 道高区分度的 NO（与作者观点矛盾）判断题',
      sourceText: '"While algorithmic grading tools can flag surface-level grammatical slips with impressive speed, they remain poorly equipped to evaluate originality or subtle irony in student essays."',
      options: [
        'A. "Automated grading software spots spelling errors faster than experienced university lecturers."',
        'B. "Algorithmic marking tools cannot detect basic punctuation mistakes at all."',
        'C. "Automated assessment systems are fully capable of judging creative originality and ironic nuance in student writing."'
      ],
      correctIndex: 2,
      examinerNote: '考官评审点评：C 是高分区分度 NO 题典范！它避开了简单的 `not` 硬改，而是精准瞄准作者主句核心立场，把 `remain poorly equipped to evaluate` 反转为 `are fully capable of judging`，并用 `Automated assessment systems`、`ironic nuance` 做好同义包装，干净利落与原文观点正面冲突！A 引入原文未提的“与大学讲师对比”，跑偏成了 NOT GIVEN；B 则强行把 `grammatical slips` 偷换成 `punctuation` 去硬杠让步从句，命题生硬拙劣。'
    },
    {
      id: 'be09',
      skill: '担任阅读考官',
      mission: '命题任务：针对下面这句原文，设计 1 道最标准的「有词库摘要题（Summary with Word Box）」（剑桥要求词库答案体现概念归纳与同义替换，而非机械照搬生僻原词）',
      sourceText: '"Rather than relying on chemical repellents, the orchardists introduced predatory lacewings, which kept aphid populations in check throughout the summer."',
      options: [
        'A. "The orchardists introduced predatory ______ to keep aphid populations in check." [Box includes: lacewings / spiders / beetles / bees]',
        'B. "Instead of spraying synthetic chemicals, the fruit growers controlled insect pests by introducing natural ______." [Box: A. predators / B. fertilisers / C. barriers / D. droughts]',
        'C. "The fruit growers relied on chemical ______ to eliminate predatory lacewings." [Box: A. repellents / B. harvests / C. subsidies / D. predators]'
      ],
      correctIndex: 1,
      examinerNote: '考官评审点评：B 完全契合剑桥 Word-Box 摘要命题规范——把具体昆虫 `predatory lacewings` 归纳抽象为词库选项 `predators`，并把 `orchardists` 改写成 `fruit growers`、`chemical repellents` 改写成 `synthetic chemicals`、`aphid` 改写成 `insect pests`，考的是真正理解力！A 只是把生僻原词 `lacewings` 原封不动丢进词库，退化成了“无词库填空”；C 扭曲原文事实（原文是用草蛉治蚜虫，不是用化学剂灭草蛉），属于命题事故。'
    },
    {
      id: 'be10',
      skill: '担任阅读考官',
      mission: '命题任务：为下面这段以历史人物开头的段落，拟定 1 个最符合剑桥标准的「真正主旨标题（Heading Matching 正解）」，淘汰首句细节诱饵',
      sourceText: '"When chemist Clara Immerwahr protested the weaponisation of chlorine gas in 1915, few peers listened. Yet her lonely stand sparked a century-long debate inside scientific academies: should researchers bear moral liability for the military applications of purely theoretical discoveries?"',
      options: [
        'A. "An enduring ethical dilemma over scientists’ responsibility for their discoveries"',
        'B. "A biographical sketch of chemist Clara Immerwahr"',
        'C. "How chlorine gas was manufactured during the First World War"'
      ],
      correctIndex: 0,
      examinerNote: '考官评审点评：A 完美命中全段核心主旨！`century-long debate` → `enduring ethical dilemma`、`moral liability` → `responsibility`，且用高度概括的学术名词短语覆盖了 `Yet` 之后的真正中心句。B 是典型的“首句人名钓鱼标题”（整段只用 1 句话引出人物，绝非传记）；C 更是无中生有，原文根本没讲氯气的制造工艺。'
    },
    {
      id: 'be11',
      skill: '担任阅读考官',
      mission: '命题任务：把下面这句原文加工成 1 个最具迷惑性的「弗兰肯斯坦拼接型」单选错误选项（让只扫关键词、不看主谓关系的考生 100% 中招！）',
      sourceText: '"Medieval mapmakers relied on travellers’ diaries to sketch distant coastlines, whereas astronomers calculated latitude using brass astrolabes."',
      options: [
        'A. "Medieval cartographers used satellite telemetry to measure deep ocean trenches."',
        'B. "Early mapmakers drew remote shores based on written accounts left by voyagers."',
        'C. "Medieval travellers relied on brass astrolabes to compile diaries of distant coastlines."'
      ],
      correctIndex: 2,
      examinerNote: '考官评审点评：C 是大师级“弗兰肯斯坦拼接干扰项”——`Medieval travellers`、`relied on`、`brass astrolabes`、`diaries`、`distant coastlines` 五大高频零件全部取自原文原词，却把天文学家的工具硬安给了旅行者，把制图师的参考材料改成了旅行者的动作！A 夹带明显现代词 `satellite`，连新手都能秒排除；B 则是正确的同义改写，当不成干扰项。'
    },
    {
      id: 'be12',
      skill: '担任阅读考官',
      mission: '命题任务：针对下面这段带例子的 Passage 3 原文，命制 1 道最标准的「作者意图题（Why does the writer mention...?）」及唯一正确解析',
      sourceText: '"Consumer habits often persist long after their original economic rationale has disappeared. Consider the enduring popularity of mechanical wristwatches, which thrive as luxury heirlooms decades after inexpensive quartz movements made them obsolete for mere timekeeping."',
      options: [
        'A. Q: Why does the writer mention mechanical wristwatches? → Correct Answer: To explain why quartz movements keep time more accurately than spring gears.',
        'B. Q: Why does the writer mention mechanical wristwatches? → Correct Answer: To offer a concrete example of purchasing behaviour outliving its initial practical purpose.',
        'C. Q: Why does the writer mention mechanical wristwatches? → Correct Answer: To criticise modern shoppers for wasting money on outdated luxury items.'
      ],
      correctIndex: 1,
      examinerNote: '考官评审点评：B 完美踩中剑桥修辞目的题命脉——把机械表的例子精准映射回 `Consider` 上一句的上位主题句（`Consumer habits often persist` → `purchasing behaviour outliving`、`original economic rationale` → `initial practical purpose`）！A 跑偏去考例子里都没细讲的石英表走时原理；C 强行给客观陈述加上 `criticise ... wasting money` 的负面道德审判，属于典型过度推断陷阱。'
    }
  ]
};
