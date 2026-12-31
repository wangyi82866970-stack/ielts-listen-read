/* IELTS Decode v2.5 · 词汇关联与同替脑 (Lexical Association & Paraphrase Radar)
 * 包含三大核心交互训练题库（共 50 关实战训练）：
 * 1. radarLevels (18 关 · 3秒词汇关联极速发散训练：ar01–ar18，全题型覆盖)
 * 2. earDrills (16 关 · 听觉同替耳朵雷达：ael01–ael16，英/澳/美三口音真实语境)
 * 3. readingHunters (16 关 · 阅读语境同替破译舱：aer01–aer16，16 大学术题材)
 */
window.IELTS_ASSOC_DRILLS = {
  /* ============================================================================
   * 1. radarLevels — 18 Rapid Lexical Association & Paraphrase Levels (ar01–ar18)
   * ============================================================================ */
  radarLevels: [
    {
      id: 'ar01',
      skill: '听力高频',
      questionType: 'L1 填空',
      stemBefore: 'Parking is ',
      targetPhrase: 'free of charge',
      stemAfter: ' for registered visitors.',
      zhMeaning: '免费 / 不收取任何费用',
      timeSec: 12,
      candidates: [
        {
          id: 'c1',
          text: 'complimentary',
          isMatch: true,
          dim: '直替近义',
          reason: '雅思 Part 1/2 最高频“免费”正式同替词，常用于停车、茶点与门票。'
        },
        {
          id: 'c2',
          text: 'available at a reduced rate',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '仅表示“打折优惠价”，仍然需要付费，与完全免费存在程度偏差。'
        },
        {
          id: 'c3',
          text: 'no fee applies',
          isMatch: true,
          dim: '正话反说',
          reason: '用“不适用任何费用”的否定结构表达免费，是客服口语高频句式。'
        },
        {
          id: 'c4',
          text: 'included in the booking at zero extra cost',
          isMatch: true,
          dim: '绕口定义',
          reason: '把“免费”拆解成“包含在预约中且零额外开销”，专考快速释义还原。'
        },
        {
          id: 'c5',
          text: 'payable on arrival',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '意思是“抵达时现场付费”，属于只延迟缴费而非免除费用的典型干扰项。'
        },
        {
          id: 'c6',
          text: 'you will not have to pay a penny',
          isMatch: true,
          dim: '上下义具象',
          reason: '将抽象“免费”具象为“一分钱都不用掏”，在英澳口语中极为常见。'
        }
      ],
      realExamVerify: {
        sentence: 'As long as you register your number plate at reception, overnight parking is completely complimentary.',
        zh: '只要你在前台登记车牌号，过夜停车就是完全免费的。',
        takeaway: '看到 free / no charge 立刻在脑中同步激活 complimentary 与 won\'t cost a penny，防止被 discounted / payable 干扰。'
      }
    },
    {
      id: 'ar02',
      skill: '听力&阅读通用',
      questionType: 'L1 填空',
      stemBefore: 'The species relies on ',
      targetPhrase: 'a variety of habitats',
      stemAfter: ' during seasonal migration.',
      zhMeaning: '多种多样的栖息地',
      timeSec: 15,
      candidates: [
        {
          id: 'c1',
          text: 'a single protected reserve',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '强调“单一保护区”，与题干的“多样性”正好相反。'
        },
        {
          id: 'c2',
          text: 'diverse ecological environments',
          isMatch: true,
          dim: '直替近义',
          reason: 'a variety of → diverse，habitats → ecological environments，经典学术双词直替。'
        },
        {
          id: 'c3',
          text: 'wetlands, estuaries, and coastal grasslands',
          isMatch: true,
          dim: '上下义具象',
          reason: '听力 Part 4 最爱用三个具体生态类型并列来替代抽象上位词 a variety of habitats。'
        },
        {
          id: 'c4',
          text: 'artificial breeding enclosures',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '指“人工圈养繁殖设施”，属于概念偷换，并非迁徙途中的自然栖息地。'
        },
        {
          id: 'c5',
          text: 'a wide range of natural settings',
          isMatch: true,
          dim: '绕口定义',
          reason: '用 wide range of 替换 variety of，以 natural settings 解释栖息环境。'
        },
        {
          id: 'c6',
          text: 'several distinct terrains',
          isMatch: true,
          dim: '词性变形',
          reason: '将名词 variety 转化为形容词 several distinct，并搭配地形词 terrains。'
        }
      ],
      realExamVerify: {
        sentence: 'On their southward journey, the birds stop across wetlands, estuaries, and coastal grasslands to replenish energy.',
        zh: '在向南迁徙的途中，这些鸟类会在湿地、河口和沿海草地停留以补充能量。',
        takeaway: '题干出现抽象复数名词（habitats / facilities / materials）时，音频大概率直接列举 2–3 个具体下义实例。'
      }
    },
    {
      id: 'ar03',
      skill: '听力高频',
      questionType: 'L2 单选',
      stemBefore: 'Mia thinks the survey sample was ',
      targetPhrase: 'too small',
      stemAfter: ' to draw reliable conclusions.',
      zhMeaning: '样本量过小 / 数量不足',
      timeSec: 12,
      candidates: [
        {
          id: 'c1',
          text: 'insufficient in scale',
          isMatch: true,
          dim: '直替近义',
          reason: 'too small 的正式学术近义表达，直接对应规模不足。'
        },
        {
          id: 'c2',
          text: 'only a handful of respondents took part',
          isMatch: true,
          dim: '上下义具象',
          reason: '用“仅仅一小撮受访者参与”具象化地呈现样本量过小。'
        },
        {
          id: 'c3',
          text: 'poorly worded and confusing',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '批评的是问卷措辞不清，而非样本数量太少，属于批判维度偏移。'
        },
        {
          id: 'c4',
          text: 'nowhere near enough participants',
          isMatch: true,
          dim: '正话反说',
          reason: '借助否定短语 nowhere near enough 传达“远远不够”，语气精准对应 too small。'
        },
        {
          id: 'c5',
          text: 'fewer than fifteen people completed it',
          isMatch: true,
          dim: '绕口定义',
          reason: '用具体极小数字“不到 15 人”来间接定义样本量不足，是 Part 3 常见数量换算。'
        },
        {
          id: 'c6',
          text: 'unrepresentative of older age groups',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '指样本年龄结构偏差（缺少老年人），不等于总人数过少。'
        }
      ],
      realExamVerify: {
        sentence: 'Honestly, fewer than fifteen people completed it, so I do not think we can generalise from those percentages.',
        zh: '说实话，完成问卷的还不到十五个人，所以我认为我们没法根据这些百分比得出普遍结论。',
        takeaway: 'Part 3 评价研究方法时，too small 往往不直接念 small，而是换算成 a handful of 或具体极低数字。'
      }
    },
    {
      id: 'ar04',
      skill: '听力高频',
      questionType: 'L2 单选',
      stemBefore: 'The old mill was closed mainly because of ',
      targetPhrase: 'financial difficulties',
      stemAfter: ' in the 1970s.',
      zhMeaning: '财务困难 / 资金短缺',
      timeSec: 12,
      candidates: [
        {
          id: 'c1',
          text: 'running out of funding',
          isMatch: true,
          dim: '词性变形',
          reason: '将名词短语 financial difficulties 转化为动名词短语“资金耗尽”。'
        },
        {
          id: 'c2',
          text: 'a strict new safety inspection',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '指向安全合规问题，常在 Part 2 历史建筑介绍中作为并列干扰原因出现。'
        },
        {
          id: 'c3',
          text: 'could no longer cover its operating costs',
          isMatch: true,
          dim: '正话反说',
          reason: '用“再也无力支付运营成本”的否定表达还原财务危机。'
        },
        {
          id: 'c4',
          text: 'a sharp drop in local population',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '人口下降只是周边背景信息，并未直接等价于工厂自身资金链断裂。'
        },
        {
          id: 'c5',
          text: 'mounting debts and falling revenue',
          isMatch: true,
          dim: '上下义具象',
          reason: '将抽象“财务困难”拆成“债务攀升”与“营收下滑”两项具体财务指标。'
        },
        {
          id: 'c6',
          text: 'severe economic strain',
          isMatch: true,
          dim: '直替近义',
          reason: 'financial → economic，difficulties → severe strain，标准书面近义替换。'
        }
      ],
      realExamVerify: {
        sentence: 'By 1976, the owners could no longer cover its operating costs, leaving them no choice but to lock the gates.',
        zh: '到 1976 年，厂主再也无力承担运营开支，只能无奈关门停业。',
        takeaway: '经济/资金类词汇在听力中常脱下 financial 外衣，改说 cover costs、debts、cash flow 或 funding。'
      }
    },
    {
      id: 'ar05',
      skill: '听力高频',
      questionType: 'L3 多选',
      stemBefore: 'Which TWO reasons are given for ',
      targetPhrase: 'delaying the launch',
      stemAfter: ' of the community bike scheme?',
      zhMeaning: '推迟启动 / 延期发布',
      timeSec: 15,
      candidates: [
        {
          id: 'c1',
          text: 'cancelling the project permanently',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '永久取消与暂时推迟性质完全不同，是雅思多选题最致命的绝对化偷换。'
        },
        {
          id: 'c2',
          text: 'postponing the opening date',
          isMatch: true,
          dim: '直替近义',
          reason: 'delay → postpone，launch → opening date，高频直替组合。'
        },
        {
          id: 'c3',
          text: 'pushing the rollout back by six weeks',
          isMatch: true,
          dim: '上下义具象',
          reason: '用口语动词短语 push back 加具体顺延周数来呈现延期上线。'
        },
        {
          id: 'c4',
          text: 'unable to go live on schedule',
          isMatch: true,
          dim: '正话反说',
          reason: '“无法按原计划上线”从反面完整表达了延期启动。'
        },
        {
          id: 'c5',
          text: 'the scheme had to be put on hold temporarily',
          isMatch: true,
          dim: '绕口定义',
          reason: '用“不得不暂时搁置”绕口表达推迟，注意 temporarily 守住了非永久边界。'
        },
        {
          id: 'c6',
          text: 'cutting the initial fleet in half',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '指缩减投放车辆规模，属于体量调整而非时间延后。'
        }
      ],
      realExamVerify: {
        sentence: 'Because the docking sensors arrived late from the supplier, we ended up pushing the rollout back by six weeks.',
        zh: '由于供应商的车桩传感器到货太晚，我们最终把上线时间向后推迟了六周。',
        takeaway: '区分“延期（postpone / push back / put on hold）”与“取消（scrap / cancel）”是听力多选保分红线。'
      }
    },
    {
      id: 'ar06',
      skill: '听力&阅读通用',
      questionType: 'L3 多选',
      stemBefore: 'Both speakers agree that open-plan offices ',
      targetPhrase: 'harm concentration',
      stemAfter: ' among technical staff.',
      zhMeaning: '损害专注力 / 干扰注意力',
      timeSec: 15,
      candidates: [
        {
          id: 'c1',
          text: 'disrupt focused work',
          isMatch: true,
          dim: '直替近义',
          reason: 'harm → disrupt，concentration → focused work，词义精准对等。'
        },
        {
          id: 'c2',
          text: 'encourage spontaneous teamwork',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '属于开放式办公的正面优势，与题干询问的负面干扰方向相反。'
        },
        {
          id: 'c3',
          text: 'make it harder to stay on task',
          isMatch: true,
          dim: '绕口定义',
          reason: '把“损害专注”改写为“更难保持在当前任务上”，是日常讨论高频句型。'
        },
        {
          id: 'c4',
          text: 'constant chatter pulls engineers away from coding',
          isMatch: true,
          dim: '上下义具象',
          reason: '用“持续闲聊把工程师从写代码中拽走”具象刻画注意力受损。'
        },
        {
          id: 'c5',
          text: 'raise heating and lighting bills',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '讨论的是办公能耗开支，与员工认知专注力毫无关联。'
        },
        {
          id: 'c6',
          text: 'undermine sustained attention',
          isMatch: true,
          dim: '词性变形',
          reason: '使用动词 undermine 配合名词短语 sustained attention，体现学术书面改写。'
        }
      ],
      realExamVerify: {
        sentence: 'Even with noise-cancelling headphones, constant chatter pulls engineers away from coding every ten minutes.',
        zh: '哪怕戴上降噪耳机，四周不断的交谈声还是会每隔十分钟就把工程师从写代码中打断。',
        takeaway: '遇到抽象心理动词短语（harm concentration），随时准备捕捉具体职场分心场景（chatter / interruptions / lose focus）。'
      }
    },
    {
      id: 'ar07',
      skill: '听力高频',
      questionType: 'L5 匹配',
      stemBefore: 'This sculpture is notable for being ',
      targetPhrase: 'surprisingly lightweight',
      stemAfter: ' despite its massive frame.',
      zhMeaning: '出乎意料地轻巧',
      timeSec: 12,
      candidates: [
        {
          id: 'c1',
          text: 'carved from a single block of dense granite',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '致密花岗岩意味着极度沉重，与轻巧完全背道而驰。'
        },
        {
          id: 'c2',
          text: 'weighs far less than visitors expect',
          isMatch: true,
          dim: '绕口定义',
          reason: '把 surprisingly lightweight 完整拆解为“重量远低于观众预期”。'
        },
        {
          id: 'c3',
          text: 'too fragile to be moved outdoors',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '混淆了“轻”与“易碎”，重量轻不等于结构脆弱，属于典型概念滑坡。'
        },
        {
          id: 'c4',
          text: 'unexpectedly light in weight',
          isMatch: true,
          dim: '直替近义',
          reason: 'surprisingly → unexpectedly，lightweight → light in weight，精准同义转换。'
        },
        {
          id: 'c5',
          text: 'two volunteers can lift it with ease',
          isMatch: true,
          dim: '上下义具象',
          reason: '用“两名志愿者就能轻松抬起”的动作细节暗示其重量惊人地轻。'
        },
        {
          id: 'c6',
          text: 'lacks the bulkiness its size suggests',
          isMatch: true,
          dim: '正话反说',
          reason: '通过“并没有它体型所暗示的那种笨重感”反面凸显出人意料的轻盈。'
        }
      ],
      realExamVerify: {
        sentence: 'Although the arch stands four metres high, it is hollow aluminium inside, so it weighs far less than visitors expect.',
        zh: '尽管这座拱形雕塑高达四米，但内部是中空铝材，因此重量远比参观者想象得轻得多。',
        takeaway: '匹配题中形容词带程度副词（surprisingly / unexpectedly）时，音频常用“反常识对比句”来兑现。'
      }
    },
    {
      id: 'ar08',
      skill: '听力高频',
      questionType: 'L5 匹配',
      stemBefore: 'The fieldwork module is ',
      targetPhrase: 'optional',
      stemAfter: ' for second-year geography undergraduates.',
      zhMeaning: '选修的 / 非强制性的',
      timeSec: 12,
      candidates: [
        {
          id: 'c1',
          text: 'not compulsory',
          isMatch: true,
          dim: '正话反说',
          reason: '否定“必修/强制（compulsory）”即等价于选修，是校园场景高频反说。'
        },
        {
          id: 'c2',
          text: 'students can choose whether to enrol',
          isMatch: true,
          dim: '绕口定义',
          reason: '用“学生可自行决定是否选报”直白释义 optional。'
        },
        {
          id: 'c3',
          text: 'offered as an elective unit',
          isMatch: true,
          dim: '直替近义',
          reason: '高校课程体系里 elective 与 optional 为一对一标准同替。'
        },
        {
          id: 'c4',
          text: 'only open to postgraduate researchers',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '限制的是面向对象（仅限研究生），并未说明该课程是否必选。'
        },
        {
          id: 'c5',
          text: 'entirely up to the individual student',
          isMatch: true,
          dim: '词性变形',
          reason: '用口语表语短语 up to the individual 表达“全凭个人自愿”。'
        },
        {
          id: 'c6',
          text: 'a mandatory prerequisite for graduation',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: 'mandatory 表示“强制必修”，与 optional 构成彻底反义陷阱。'
        }
      ],
      realExamVerify: {
        sentence: 'Unlike the statistics seminar, the coastal fieldwork unit is not compulsory, so you can swap it for lab analysis.',
        zh: '和统计学研讨课不同，海岸野外考察模块并非必修，你可以把它换成实验室分析课。',
        takeaway: '记住大学课程“必选 vs 选修”两阵营：compulsory / mandatory / core 对应反义 optional / elective / up to you。'
      }
    },
    {
      id: 'ar09',
      skill: '阅读高频',
      questionType: 'R1 判断',
      stemBefore: 'Cycling rates ',
      targetPhrase: 'rose sharply',
      stemAfter: ' after protected lanes were installed.',
      zhMeaning: '急剧上升 / 大幅增长',
      timeSec: 12,
      candidates: [
        {
          id: 'c1',
          text: 'surged dramatically',
          isMatch: true,
          dim: '直替近义',
          reason: 'rose sharply 的经典学术高频直替，常见于数据趋势描述。'
        },
        {
          id: 'c2',
          text: 'edged upward marginally',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '方向虽为上升，但程度仅为“微弱爬升”，在 R1 判断题中会直接导致 FALSE。'
        },
        {
          id: 'c3',
          text: 'more than doubled within twelve months',
          isMatch: true,
          dim: '上下义具象',
          reason: '用具体数量换算“一年内翻倍不止”客观兑现“急剧上升”。'
        },
        {
          id: 'c4',
          text: 'experienced a steep climb',
          isMatch: true,
          dim: '词性变形',
          reason: '将“动词+副词（rose sharply）”变形为“动词+形容词+名词（experienced a steep climb）”。'
        },
        {
          id: 'c5',
          text: 'saw a dramatic jump in daily journeys',
          isMatch: true,
          dim: '绕口定义',
          reason: '用“每日骑行量出现剧烈跃升”展开改写，同时保留幅度与方向。'
        },
        {
          id: 'c6',
          text: 'fluctuated unpredictably throughout the year',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '表示“全年不可预测地上下波动”，既不持续也不单边大涨。'
        }
      ],
      realExamVerify: {
        sentence: 'Once kerb-separated bike lanes opened along the ring road, commuter cycling more than doubled within twelve months.',
        zh: '环形路沿线启用带路缘隔离的自行车道后，通勤骑行人数在十二个月内翻了一倍多。',
        takeaway: 'R1 判断题遇到程度副词（sharply / dramatically / slightly），必须同时核对“变化方向”与“变化幅度”两把锁。'
      }
    },
    {
      id: 'ar10',
      skill: '听力&阅读通用',
      questionType: 'R1 判断',
      stemBefore: 'The discovery ',
      targetPhrase: 'challenged existing theories',
      stemAfter: ' about early maritime trade.',
      zhMeaning: '挑战/质疑了现有理论',
      timeSec: 15,
      candidates: [
        {
          id: 'c1',
          text: 'confirmed what historians had long assumed',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: 'confirm 表示“印证/支持既有观点”，与 challenge 立场完全相反。'
        },
        {
          id: 'c2',
          text: 'called conventional wisdom into question',
          isMatch: true,
          dim: '绕口定义',
          reason: '雅思阅读 7.5+ 高频习语，精准等价于质疑既有共识与理论。'
        },
        {
          id: 'c3',
          text: 'forced scholars to rethink accepted models',
          isMatch: true,
          dim: '上下义具象',
          reason: '把抽象“挑战理论”具象为“迫使学者重新审视公认模型”。'
        },
        {
          id: 'c4',
          text: 'contradicted prevailing assumptions',
          isMatch: true,
          dim: '直替近义',
          reason: 'challenge → contradict，existing theories → prevailing assumptions，学术直替范本。'
        },
        {
          id: 'c5',
          text: 'left current textbooks completely intact',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '意为“令现有教科书结论毫发无损”，属于反义干扰表达。'
        },
        {
          id: 'c6',
          text: 'did not fit with established orthodoxy',
          isMatch: true,
          dim: '正话反说',
          reason: '以“与既有正统观点不相吻合”的否定结构表达理论冲突。'
        }
      ],
      realExamVerify: {
        sentence: 'Obsidian blades recovered from the island wreck called conventional wisdom into question regarding Bronze Age sailing ranges.',
        zh: '从该岛沉船中打捞出的黑曜石刃片，让学界对青铜时代航海半径的传统认知产生了质疑。',
        takeaway: '剑桥学术文章极爱用“新发现推翻旧共识”推进段落，务必秒认 rethink / overturn / cast doubt on / contradict。'
      }
    },
    {
      id: 'ar11',
      skill: '阅读高频',
      questionType: 'R2 标题',
      stemBefore: 'Paragraph C: ',
      targetPhrase: 'unintended consequences',
      stemAfter: ' of chronic blue-light exposure.',
      zhMeaning: '意料之外的后果 / 非预期副作用',
      timeSec: 15,
      candidates: [
        {
          id: 'c1',
          text: 'unforeseen side effects',
          isMatch: true,
          dim: '直替近义',
          reason: 'unintended → unforeseen，consequences → side effects，段落标题题王牌对应。'
        },
        {
          id: 'c2',
          text: 'outcomes that designers had never anticipated',
          isMatch: true,
          dim: '正话反说',
          reason: '用定语从句“设计者从未预料到的结果”完整还原 unintended。'
        },
        {
          id: 'c3',
          text: 'deliberately engineered health benefits',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: 'deliberately 表示“有意设计”，且指向正面益处，双重偏离题干。'
        },
        {
          id: 'c4',
          text: 'unexpected knock-on effects on sleep hormones',
          isMatch: true,
          dim: '上下义具象',
          reason: '通过“对睡眠激素产生意外连锁反应”将抽象后果落到具体生理机制上。'
        },
        {
          id: 'c5',
          text: 'the primary commercial purpose of LED screens',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '讨论的是产品的既定商业目的，而非意外衍生的后果。'
        },
        {
          id: 'c6',
          text: 'inadvertent fallout',
          isMatch: true,
          dim: '词性变形',
          reason: '高阶阅读词 inadvertent（无意的）与 fallout（余波后果）的精准匹配。'
        }
      ],
      realExamVerify: {
        sentence: 'Energy-saving LEDs slashed electricity bills, yet triggered unexpected knock-on effects on sleep hormones in shift workers.',
        zh: '节能 LED 大幅降低了电费，却在轮班工人身上引发了意想不到的睡眠激素连锁反应。',
        takeaway: 'R2 段落标题的抽象名词（consequences / drawbacks / origins）几乎从不在正文照抄，而是靠段落主干因果句汇总出来。'
      }
    },
    {
      id: 'ar12',
      skill: '阅读高频',
      questionType: 'R2 标题',
      stemBefore: 'Paragraph E: ',
      targetPhrase: 'a revival of traditional methods',
      stemAfter: ' in arid-zone water storage.',
      zhMeaning: '传统方法的复兴与回归',
      timeSec: 15,
      candidates: [
        {
          id: 'c1',
          text: 'ancient techniques are making a comeback',
          isMatch: true,
          dim: '词性变形',
          reason: '将名词 revival 转化为动态短语 making a comeback，traditional methods 换为 ancient techniques。'
        },
        {
          id: 'c2',
          text: 'the final abandonment of ancestral practices',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: 'abandonment 意为“彻底抛弃”，与“复兴”正好南辕北辙。'
        },
        {
          id: 'c3',
          text: 'engineers are restoring centuries-old underground cisterns',
          isMatch: true,
          dim: '上下义具象',
          reason: '用“修复数百年历史的地下蓄水池”这一具体动作体现传统储水法复兴。'
        },
        {
          id: 'c4',
          text: 'cutting-edge desalination plants powered by solar panels',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '属于前沿现代科技方案，而非古老传统技术的回归。'
        },
        {
          id: 'c5',
          text: 'renewed interest in time-honoured approaches',
          isMatch: true,
          dim: '直替近义',
          reason: 'revival → renewed interest，traditional methods → time-honoured approaches。'
        },
        {
          id: 'c6',
          text: 'bringing long-neglected local practices back into use',
          isMatch: true,
          dim: '绕口定义',
          reason: '将“复兴”拆解成“让长期被冷落的本土做法重新投入使用”。'
        }
      ],
      realExamVerify: {
        sentence: 'Faced with recurring droughts, municipal engineers are restoring centuries-old underground cisterns across the plateau.',
        zh: '面对反复出现的干旱，市政工程师正在整个高原地区修复数百年历史的地下蓄水池。',
        takeaway: '看到标题含 revival / resurgence / return 时，去正文扫读 restore、bring back、once again、rediscover 等重启动词。'
      }
    },
    {
      id: 'ar13',
      skill: '阅读高频',
      questionType: 'R3 匹配',
      stemBefore: 'A claim that vocal mimicry ',
      targetPhrase: 'is not unique to humans',
      stemAfter: ' or great apes.',
      zhMeaning: '并非人类独有 / 其他物种也具备',
      timeSec: 12,
      candidates: [
        {
          id: 'c1',
          text: 'remains an exclusively human achievement',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: 'exclusively human 表示“唯有人类拥有”，丢掉了题干关键的否定词 not。'
        },
        {
          id: 'c2',
          text: 'is shared across several distant animal lineages',
          isMatch: true,
          dim: '正话反说',
          reason: '将题干否定表达“不唯一”翻转为正面表达“被多个远缘动物谱系共享”。'
        },
        {
          id: 'c3',
          text: 'parrots, dolphins, and harbour seals all reproduce novel sounds',
          isMatch: true,
          dim: '上下义具象',
          reason: '直接列举鹦鹉、海豚与斑海豹等非人动物实例，有力证明并非人类专利。'
        },
        {
          id: 'c4',
          text: 'emerged only after written alphabets were invented',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '将声音模仿错误绑定到人类文字发明之后，属于时间线与物种双重误导。'
        },
        {
          id: 'c5',
          text: 'is by no means confined to our own species',
          isMatch: true,
          dim: '直替近义',
          reason: 'not unique to → by no means confined to，humans → our own species，剑桥经典表达。'
        },
        {
          id: 'c6',
          text: 'occurs far beyond the primate family',
          isMatch: true,
          dim: '绕口定义',
          reason: '用“远远超出灵长类家族范围”解释“不只限于人类和类人猿”。'
        }
      ],
      realExamVerify: {
        sentence: 'Acoustic tracking shows that vocal learning is by no means confined to our own species, appearing independently in cetaceans and songbirds.',
        zh: '声学追踪表明，发声学习绝非我们这一物种所独有，它在鲸豚类和鸣禽中都独立演化了出来。',
        takeaway: '“not unique to X”是雅思阅读最高频句式之一，正文必对应 shared with / also found in / not confined to 或具体跨物种举例。'
      }
    },
    {
      id: 'ar14',
      skill: '听力&阅读通用',
      questionType: 'R3 匹配',
      stemBefore: 'Evidence that rural weavers ',
      targetPhrase: 'were largely self-sufficient',
      stemAfter: ' before rail networks arrived.',
      zhMeaning: '基本自给自足',
      timeSec: 15,
      candidates: [
        {
          id: 'c1',
          text: 'produced almost all of their own food and clothing',
          isMatch: true,
          dim: '上下义具象',
          reason: '用具体生活物资“几乎全部口粮和衣物都自己生产”拆解自给自足。'
        },
        {
          id: 'c2',
          text: 'relied very little on outside suppliers',
          isMatch: true,
          dim: '正话反说',
          reason: '把“自给自足”反说为“极少依赖外部供应商”，语义精准契合 largely。'
        },
        {
          id: 'c3',
          text: 'exported luxury silks to overseas capitals',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '强调面向海外的长途商业出口，反而指向高度卷入外部贸易体系。'
        },
        {
          id: 'c4',
          text: 'met nearly ninety percent of household needs internally',
          isMatch: true,
          dim: '绕口定义',
          reason: '用比例数字“近九成家庭需求内部满足”精准换算 largely self-sufficient。'
        },
        {
          id: 'c5',
          text: 'maintained high economic independence',
          isMatch: true,
          dim: '词性变形',
          reason: '形容词 self-sufficient 转化为名词短语 economic independence。'
        },
        {
          id: 'c6',
          text: 'depended heavily on weekly urban grain deliveries',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '重度依赖城市每周运粮，与自给自足直接矛盾。'
        }
      ],
      realExamVerify: {
        sentence: 'Parish account books reveal that cottage households relied very little on outside suppliers apart from salt and iron tools.',
        zh: '教区账簿显示，除了盐和铁器之外，乡村农舍极少依赖外部供应商。',
        takeaway: '复合形容词（self-sufficient / cost-effective / labour-intensive）在原文极易被拆解成动宾长句或反面否定句。'
      }
    },
    {
      id: 'ar15',
      skill: '阅读高频',
      questionType: 'R4 摘要',
      stemBefore: 'Seaweed film breaks down ',
      targetPhrase: 'without leaving toxic residue',
      stemAfter: ' in coastal soil.',
      zhMeaning: '分解时不残留有毒物质',
      timeSec: 15,
      candidates: [
        {
          id: 'c1',
          text: 'decomposes cleanly into harmless organic matter',
          isMatch: true,
          dim: '正话反说',
          reason: '把否定表达“无有毒残留”翻转为正面结果“洁净分解为无害有机物”。'
        },
        {
          id: 'c2',
          text: 'releases microplastics into groundwater over time',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '释放微塑料正是典型的有害残留，与题干完全相反。'
        },
        {
          id: 'c3',
          text: 'leaves no poisonous chemical traces behind',
          isMatch: true,
          dim: '直替近义',
          reason: 'toxic → poisonous chemical，residue → traces，结构与含义一一对应。'
        },
        {
          id: 'c4',
          text: 'avoids contaminating surrounding earth with heavy metals',
          isMatch: true,
          dim: '上下义具象',
          reason: '将泛指毒素具象为重金属污染，并用 avoid contaminating 对应 without leaving。'
        },
        {
          id: 'c5',
          text: 'requires industrial furnaces operating above 400 degrees',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '描述的是苛刻的工业焚烧条件，并非自然土壤中的无毒降解特性。'
        },
        {
          id: 'c6',
          text: 'non-toxic degradation',
          isMatch: true,
          dim: '词性变形',
          reason: '将介词短语浓缩为名词短语 non-toxic degradation，常在摘要定位句前后出现。'
        }
      ],
      realExamVerify: {
        sentence: 'Unlike petroleum wrap, the brown-algae sheet decomposes cleanly into harmless organic matter within six weeks of burial.',
        zh: '与石油基保鲜膜不同，这种褐藻薄膜掩埋六周内即可洁净分解为无害有机物。',
        takeaway: '摘要填空前的介词短语（without X / in spite of Y）是极佳定位锚，常在原文通过正反切换伪装出现。'
      }
    },
    {
      id: 'ar16',
      skill: '阅读高频',
      questionType: 'R4 摘要',
      stemBefore: 'Older adults often suffer from ',
      targetPhrase: 'a shortage of vitamin D',
      stemAfter: ' during winter months.',
      zhMeaning: '维生素 D 缺乏 / 不足',
      timeSec: 12,
      candidates: [
        {
          id: 'c1',
          text: 'an excessive intake of dietary supplements',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: 'excessive 表示“过量摄入”，与“缺乏”方向截然相反。'
        },
        {
          id: 'c2',
          text: 'vitamin D deficiency',
          isMatch: true,
          dim: '直替近义',
          reason: '医学语境中 shortage of 的最高频专业直替词就是 deficiency。'
        },
        {
          id: 'c3',
          text: 'insufficient blood concentrations of vitamin D',
          isMatch: true,
          dim: '绕口定义',
          reason: '用临床指标“血液浓度不足”专业转述“缺乏某种营养素”。'
        },
        {
          id: 'c4',
          text: 'fail to synthesise adequate amounts of the nutrient',
          isMatch: true,
          dim: '正话反说',
          reason: '通过“未能合成足量该营养素”的动词否定句替代名词短语 shortage。'
        },
        {
          id: 'c5',
          text: 'depleted vitamin D reserves',
          isMatch: true,
          dim: '词性变形',
          reason: '用过去分词形容词 depleted（耗竭的）搭配储备词 reserves。'
        },
        {
          id: 'c6',
          text: 'an allergic reaction to dairy products',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '谈论乳制品过敏反应，偷换了维生素缺乏的医学概念。'
        }
      ],
      realExamVerify: {
        sentence: 'Because ageing skin absorbs less ultraviolet light, senior citizens frequently fail to synthesise adequate amounts of the nutrient.',
        zh: '由于衰老皮肤吸收的紫外线减少，老年人常常无法合成足量的这种营养素。',
        takeaway: '缺/少类词汇（shortage / lack / scarcity）在阅读中高频对应 deficiency、inadequate、depleted 与 fail to produce enough。'
      }
    },
    {
      id: 'ar17',
      skill: '阅读高频',
      questionType: 'R6 单选',
      stemBefore: 'The architect modified the ceiling to ',
      targetPhrase: 'cut down background noise',
      stemAfter: ' in the reading hall.',
      zhMeaning: '降低背景噪音',
      timeSec: 12,
      candidates: [
        {
          id: 'c1',
          text: 'dampen ambient sound levels',
          isMatch: true,
          dim: '直替近义',
          reason: 'cut down → dampen（减弱），background noise → ambient sound levels，声学标准同替。'
        },
        {
          id: 'c2',
          text: 'absorb echoes from footsteps and whispered conversations',
          isMatch: true,
          dim: '上下义具象',
          reason: '将背景噪音拆解为脚步声和低声交谈回声，并用 absorb 表示降噪作用。'
        },
        {
          id: 'c3',
          text: 'amplify speakers\' voices during public lectures',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: 'amplify 表示“放大音量”，且对象是讲者主声而非环境杂音。'
        },
        {
          id: 'c4',
          text: 'maximise natural daylight from overhead skylights',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '天花板改造的另一常见目的（采光），在单选题中常做张冠李戴干扰项。'
        },
        {
          id: 'c5',
          text: 'keep acoustic disturbance to a minimum',
          isMatch: true,
          dim: '绕口定义',
          reason: '用“将声学干扰压至最低”的长短语精准等价降低噪音。'
        },
        {
          id: 'c6',
          text: 'noise reduction across the interior',
          isMatch: true,
          dim: '词性变形',
          reason: '把动词短语 cut down noise 转化为名词短语 noise reduction。'
        }
      ],
      realExamVerify: {
        sentence: 'Perforated timber panels were suspended overhead specifically to dampen ambient sound levels throughout the study area.',
        zh: '上方专门悬挂了穿孔木质面板，以降低整个学习区域的环境音量水平。',
        takeaway: 'R6 目的题中，动作短语（cut down / prevent / boost）在正文常换成更专业的动词（dampen / curb / foster）。'
      }
    },
    {
      id: 'ar18',
      skill: '听力&阅读通用',
      questionType: 'R6 单选',
      stemBefore: 'The author argues that excessive product choice ',
      targetPhrase: 'leads to hesitation',
      stemAfter: ' at the point of purchase.',
      zhMeaning: '导致犹豫不决 / 难以拍板',
      timeSec: 15,
      candidates: [
        {
          id: 'c1',
          text: 'triggers decision paralysis among shoppers',
          isMatch: true,
          dim: '直替近义',
          reason: '行为经济学高频词 decision paralysis（决策瘫痪）直接对应犹豫不决。'
        },
        {
          id: 'c2',
          text: 'encourages impulsive bulk buying',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '冲动大宗购买恰恰是“毫不犹豫”的反面行为。'
        },
        {
          id: 'c3',
          text: 'leaves buyers uncertain about which item to pick',
          isMatch: true,
          dim: '绕口定义',
          reason: '把名词 hesitation 还原为完整状态描写“让买家拿不准该挑哪一件”。'
        },
        {
          id: 'c4',
          text: 'causes customers to walk away empty-handed after prolonged dithering',
          isMatch: true,
          dim: '上下义具象',
          reason: '用具体消费行为“反复犹豫后空手离开”立体展现购买犹豫。'
        },
        {
          id: 'c5',
          text: 'makes consumers reluctant to commit to a purchase',
          isMatch: true,
          dim: '词性变形',
          reason: '名词 hesitation 转化为形容词结构 reluctant to commit（不愿拍板）。'
        },
        {
          id: 'c6',
          text: 'strengthens long-term brand loyalty',
          isMatch: false,
          dim: '伪关联陷阱',
          reason: '讨论购后品牌忠诚度，与结账瞬间的决策迟疑无关。'
        }
      ],
      realExamVerify: {
        sentence: 'When supermarket displays offer twenty-four jam flavours instead of six, the overload triggers decision paralysis among shoppers.',
        zh: '当超市货架陈列二十四种而非六种果酱口味时，过载选择会引发顾客的决策瘫痪。',
        takeaway: '心理学与商业类文章中，因果短语（leads to / results in）后接的抽象情绪词，常被具体行为后果替换。'
      }
    }
  ],

  /* ============================================================================
   * 2. earDrills — 16 Real-Audio Paraphrase Radar Drills (ael01–ael16)
   * ============================================================================ */
  earDrills: [
    {
      id: 'ael01',
      audioId: 'assoc_l01',
      part: 'Part 1',
      accentLabel: '英音 · UK',
      scenario: '健身房新会员权益咨询',
      eyeStem: 'All new members receive a 【complimentary】 fitness assessment.',
      eyeKeyword: 'complimentary',
      dimensionTag: '正话反说',
      lines: [
        {
          id: 'ael01_1',
          speaker: 'Caller',
          voice: 'en-GB-RyanNeural',
          text: 'Hello, I saw your advert online and wondered whether the thirty-pound joining fee covers an initial consultation with a trainer.',
          zh: '你好，我在网上看到你们的广告，想问一下三十英镑的入会费包不包含首次教练体能评估。',
          tags: [
            { phrase: 'thirty-pound joining fee', type: 'trap', note: '干扰费用项：这是入会费，不是评估费' },
            { phrase: 'initial consultation', type: 'anchor', note: '开窗锚点：对应题干 fitness assessment' }
          ]
        },
        {
          id: 'ael01_2',
          speaker: 'Receptionist',
          voice: 'en-GB-SoniaNeural',
          text: 'Actually, that assessment is separate from the joining fee, and for every new member it won\'t cost you a penny.',
          zh: '其实体能评估和入会费是分开的，而且对每一位新会员来说，这项评估一分钱都不会收。',
          tags: [
            { phrase: 'every new member', type: 'anchor', note: '限定词对齐 All new members' },
            { phrase: 'won\'t cost you a penny', type: 'answer', note: '正话反说兑现 complimentary（免费）' }
          ]
        }
      ],
      question: '音频中哪一句口语表达精准对应题干中的【complimentary】？',
      options: [
        'A. the thirty-pound joining fee（三十英镑入会费）',
        'B. won\'t cost you a penny（一分钱都不会花）',
        'C. separate from the joining fee（与入会费分开计算）'
      ],
      answer: 'B',
      paraphraseBridge: ['complimentary', 'won\'t cost you a penny'],
      explanation: '题干用正式形容词 complimentary 表示“免费”，英音前台在 Part 1 对话中则使用极其地道的否定口语 won\'t cost you a penny（不花一分钱）进行正话反说；三十英镑只是入会费干扰炮灰。'
    },
    {
      id: 'ael02',
      audioId: 'assoc_l02',
      part: 'Part 1',
      accentLabel: '澳音 · AU',
      scenario: '社区图书馆借阅证办理',
      eyeStem: 'Patrons are required to bring 【proof of residence】.',
      eyeKeyword: 'proof of residence',
      dimensionTag: '上下义具象发射',
      lines: [
        {
          id: 'ael02_1',
          speaker: 'Librarian',
          voice: 'en-AU-NatashaNeural',
          text: 'To activate your borrowing card today, your student photo card alone is not enough, since it does not show where you live.',
          zh: '今天要激活借书证，光凭你的学生照片卡还不够，因为上面没有显示你的住址。',
          tags: [
            { phrase: 'student photo card', type: 'trap', note: '被否定的身份证明，并非住址证明' },
            { phrase: 'where you live', type: 'anchor', note: '语义预告：马上引出住址证明材料' }
          ]
        },
        {
          id: 'ael02_2',
          speaker: 'Applicant',
          voice: 'en-AU-WilliamNeural',
          text: 'No worries at all—I actually brought a recent electricity bill showing my street address right here in my folder.',
          zh: '完全没问题，我文件夹里正好带了一张近期电费单，上面清楚写着我的街道住址。',
          tags: [
            { phrase: 'a recent electricity bill showing my street address', type: 'answer', note: '上下义具象：用具体电费单替代 proof of residence' }
          ]
        },
        {
          id: 'ael02_3',
          speaker: 'Librarian',
          voice: 'en-AU-NatashaNeural',
          text: 'Brilliant, that utility statement is all we need to verify your suburb and print your new library card straight away.',
          zh: '太好了，有这张水电账单就足够核实你所在的社区，我现在就能立刻为你打印新的借书证。',
          tags: [
            { phrase: 'utility statement', type: 'anchor', note: '二次确认上位同义词（公用事业账单）' }
          ]
        }
      ],
      question: '音频中哪一具象物品对应题干的抽象上位词【proof of residence】？',
      options: [
        'A. a recent electricity bill showing my street address（印有街道住址的近期电费单）',
        'B. your student photo card（带照片的学生证）',
        'C. your borrowing card（图书馆借阅卡）'
      ],
      answer: 'A',
      paraphraseBridge: ['proof of residence', 'a recent electricity bill showing my street address'],
      explanation: '看到题干抽象词 proof of residence（住址证明），大脑必须立刻预判下义具象词（utility bill / bank statement / tenancy agreement）。对话中先否定学生证，再用 recent electricity bill 精准落地。'
    },
    {
      id: 'ael03',
      audioId: 'assoc_l03',
      part: 'Part 1',
      accentLabel: '美音 · US',
      scenario: '短租公寓设施核对电话',
      eyeStem: 'The studio flat comes with 【kitchen appliances】 included.',
      eyeKeyword: 'kitchen appliances',
      dimensionTag: '上下义具象发射',
      lines: [
        {
          id: 'ael03_1',
          speaker: 'Tenant',
          voice: 'en-US-GuyNeural',
          text: 'Before I sign the six-month lease, could you clarify whether the studio already has plates and cutlery ready to use?',
          zh: '在我签六个月租约之前，您能确认一下这间单身公寓里是不是已经配齐了盘子和刀叉餐具吗？',
          tags: [
            { phrase: 'plates and cutlery', type: 'trap', note: '干扰物：餐具属于器皿，不是厨房电器' },
            { phrase: 'studio', type: 'anchor', note: '场景锚点对齐 studio flat' }
          ]
        },
        {
          id: 'ael03_2',
          speaker: 'Agent',
          voice: 'en-US-JennyNeural',
          text: 'You will need to supply your own dishes, I am afraid, though we do fit a fridge, a microwave, and a two-burner stove.',
          zh: '恐怕碗碟需要您自备，不过我们确实配好了冰箱、微波炉和双头炉灶。',
          tags: [
            { phrase: 'supply your own dishes', type: 'trap', note: '明确排除餐具' },
            { phrase: 'a fridge, a microwave, and a two-burner stove', type: 'answer', note: '三个具体厨电并列替换 kitchen appliances' }
          ]
        }
      ],
      question: '音频中哪一组具体事物兑现了题干中的【kitchen appliances】？',
      options: [
        'A. plates and cutlery（盘子与刀叉餐具）',
        'B. your own dishes（租客自备的碗碟）',
        'C. a fridge, a microwave, and a two-burner stove（冰箱、微波炉和双头炉灶）'
      ],
      answer: 'C',
      paraphraseBridge: ['kitchen appliances', 'a fridge, a microwave, and a two-burner stove'],
      explanation: '雅思租房场景极爱把上位词 appliances（电器）拆成三件具体设备并列报出；同时用同属厨房但非电器的 plates and cutlery 制造混淆，抓住“电/炉设备”边界即可秒选 C。'
    },
    {
      id: 'ael04',
      audioId: 'assoc_l04',
      part: 'Part 1',
      accentLabel: '英音 · UK',
      scenario: '周末海岸观光巴士查询',
      eyeStem: 'The coastal bus runs at 【thirty-minute intervals】 on Sundays.',
      eyeKeyword: 'thirty-minute intervals',
      dimensionTag: '数字比例换算',
      lines: [
        {
          id: 'ael04_1',
          speaker: 'Tourist',
          voice: 'en-GB-SoniaNeural',
          text: 'Excuse me, I heard the coastal shuttle departs every quarter of an hour during the week—does that same timetable apply on Sundays?',
          zh: '打扰一下，我听说海岸接驳车工作日每刻钟发一班，星期天也是同一个时刻表吗？',
          tags: [
            { phrase: 'every quarter of an hour', type: 'trap', note: '工作日频率干扰项（15 分钟一班）' },
            { phrase: 'on Sundays', type: 'anchor', note: '关键限定时间锚点' }
          ]
        },
        {
          id: 'ael04_2',
          speaker: 'Clerk',
          voice: 'en-GB-RyanNeural',
          text: 'Not on Sundays, no—demand is lighter then, so the service drops down to twice an hour from nine until six.',
          zh: '周日不是那样——周日客流少一些，所以从早上九点到晚上六点班次会减到每小时两趟。',
          tags: [
            { phrase: 'Not on Sundays', type: 'anchor', note: '否定工作日频率，开启真正答案窗' },
            { phrase: 'twice an hour', type: 'answer', note: '数字换算：每小时两趟 = 30 分钟一班' }
          ]
        }
      ],
      question: '音频中的哪一频率表达与题干中的【thirty-minute intervals】完全等价？',
      options: [
        'A. every quarter of an hour（每刻钟一次）',
        'B. twice an hour（每小时两趟）',
        'C. from nine until six（从九点运营到六点）'
      ],
      answer: 'B',
      paraphraseBridge: ['thirty-minute intervals', 'twice an hour'],
      explanation: '考官用“每小时 2 次（twice an hour）”对“每 30 分钟间隔（thirty-minute intervals）”做除法换算，同时先抛工作日“every quarter of an hour（15 分钟）”当炮灰。听到时间频率题务必自动心算 60 分钟换算表。'
    },
    {
      id: 'ael05',
      audioId: 'assoc_l05',
      part: 'Part 2',
      accentLabel: '澳音 · AU',
      scenario: '皇家植物园参观安全导览',
      eyeStem: 'The glasshouse is currently 【inaccessible to visitors】.',
      eyeKeyword: 'inaccessible to visitors',
      dimensionTag: '正话反说',
      lines: [
        {
          id: 'ael05_1',
          speaker: 'Guide',
          voice: 'en-AU-WilliamNeural',
          text: 'Welcome to the Botanic Gardens—normally our Victorian glasshouse is open every morning until noon for self-guided walks.',
          zh: '欢迎来到植物园——通常我们的维多利亚温室每天上午到中午都会开放，供游客自助漫步。',
          tags: [
            { phrase: 'Victorian glasshouse', type: 'anchor', note: '地点锚点落地' },
            { phrase: 'open every morning until noon', type: 'trap', note: '常态干扰信息（normally 提示即将反转）' }
          ]
        },
        {
          id: 'ael05_2',
          speaker: 'Guide',
          voice: 'en-AU-WilliamNeural',
          text: 'However, contractors are replacing cracked roof panes this month, so the entire building is off-limits to the public until further notice.',
          zh: '不过，施工队本月正在更换破裂的玻璃屋顶，因此整座建筑在另行通知前对公众禁止入内。',
          tags: [
            { phrase: 'However', type: 'anchor', note: '强转折信号，切换至当前真实状态' },
            { phrase: 'off-limits to the public', type: 'answer', note: '精准同替 inaccessible to visitors' }
          ]
        }
      ],
      question: '导游在转折后用哪一地道短语替换了题干中的【inaccessible to visitors】？',
      options: [
        'A. off-limits to the public（对公众禁止入内）',
        'B. open every morning until noon（每天上午至中午开放）',
        'C. self-guided walks（自助步行游览）'
      ],
      answer: 'A',
      paraphraseBridge: ['inaccessible to visitors', 'off-limits to the public'],
      explanation: '题干用否定前缀词 inaccessible（无法进入的），音频先用 normally 放烟雾弹，再用 However 引出惯用短语 off-limits to the public（禁止公众进入），同时把 visitors 换成 the public。'
    },
    {
      id: 'ael06',
      audioId: 'assoc_l06',
      part: 'Part 2',
      accentLabel: '英音 · UK',
      scenario: '社区零废弃回收中心开放日',
      eyeStem: 'The centre aims to 【minimise landfill waste】 across the borough.',
      eyeKeyword: 'minimise landfill waste',
      dimensionTag: '绕口定义',
      lines: [
        {
          id: 'ael06_1',
          speaker: 'Coordinator',
          voice: 'en-GB-SoniaNeural',
          text: 'Many residents assume we only exist to collect green bins on Tuesdays and sort cardboard from glass bottles.',
          zh: '许多居民以为我们成立只是为了周二收绿色垃圾桶，再把纸板和玻璃瓶分拣开来。',
          tags: [
            { phrase: 'collect green bins on Tuesdays', type: 'trap', note: '民众误解（Many residents assume 预示非核心目标）' }
          ]
        },
        {
          id: 'ael06_2',
          speaker: 'Coordinator',
          voice: 'en-GB-SoniaNeural',
          text: 'In reality, our core mission is to keep as much household rubbish out of the dump as possible through repair workshops.',
          zh: '实际上，我们的核心使命是通过维修工坊，尽可能让更多家庭垃圾远离垃圾填埋场。',
          tags: [
            { phrase: 'our core mission', type: 'anchor', note: '目标锚点，对应题干 aims to' },
            { phrase: 'keep as much household rubbish out of the dump as possible', type: 'answer', note: '绕口定义展开 minimise landfill waste' }
          ]
        },
        {
          id: 'ael06_3',
          speaker: 'Coordinator',
          voice: 'en-GB-SoniaNeural',
          text: 'Every broken toaster or torn coat mended in our Saturday cafe saves another bag from being buried outside town.',
          zh: '每周六维修咖啡馆修好的每一台烤面包机或破损大衣，都能让镇外少填埋一袋垃圾。',
          tags: [
            { phrase: 'being buried outside town', type: 'anchor', note: '呼应填埋场语义（buried = landfill）' }
          ]
        }
      ],
      question: '演讲者用哪一句口语化释义解释了题干中的【minimise landfill waste】？',
      options: [
        'A. collect green bins on Tuesdays（每周二收集绿色垃圾桶）',
        'B. sort cardboard from glass bottles（将纸板与玻璃瓶分类）',
        'C. keep as much household rubbish out of the dump as possible（尽可能让家庭垃圾远离填埋场）'
      ],
      answer: 'C',
      paraphraseBridge: ['minimise landfill waste', 'keep as much household rubbish out of the dump as possible'],
      explanation: '书面高频词 minimise（最小化）和 landfill（填埋场）在口语独白中很少原词照念，而是拆解成“keep ... out of the dump as much as possible”这一生活化绕口释义。'
    },
    {
      id: 'ael07',
      audioId: 'assoc_l07',
      part: 'Part 2',
      accentLabel: '美音 · US',
      scenario: '百年火车站修复工程市民通报会',
      eyeStem: 'Original stonework was 【damaged by extreme weather】.',
      eyeKeyword: 'damaged by extreme weather',
      dimensionTag: '主被动因果倒装',
      lines: [
        {
          id: 'ael07_1',
          speaker: 'Project Lead',
          voice: 'en-US-GuyNeural',
          text: 'When people see the scaffolding outside the station, they often blame modern commuters who brushed against the pillars.',
          zh: '当大家看到车站外架起脚手架时，往往会怪罪于现代通勤者蹭损了立柱。',
          tags: [
            { phrase: 'modern commuters who brushed against the pillars', type: 'trap', note: '被排除的错误归因' }
          ]
        },
        {
          id: 'ael07_2',
          speaker: 'Project Lead',
          voice: 'en-US-GuyNeural',
          text: 'Structural surveys told a different story: decades of fierce winter storms cracked the sandstone walls right along the eastern archway.',
          zh: '结构勘测揭示了截然不同的真相：数十年猛烈的冬季暴风雪把东侧拱门沿线的砂岩墙体震裂了。',
          tags: [
            { phrase: 'Structural surveys told a different story', type: 'anchor', note: '反转锚点：引出真正致损原因' },
            { phrase: 'decades of fierce winter storms cracked the sandstone walls', type: 'answer', note: '主被动倒装+具象：极端天气→冬季暴风雪，石工→砂岩墙' }
          ]
        }
      ],
      question: '音频如何通过主动语态改写题干中的被动结构【damaged by extreme weather】？',
      options: [
        'A. modern commuters who brushed against the pillars（现代通勤者擦碰立柱）',
        'B. decades of fierce winter storms cracked the sandstone walls（数十年猛烈冬季暴风雪震裂砂岩墙体）',
        'C. scaffolding outside the station（车站外部搭起的脚手架）'
      ],
      answer: 'B',
      paraphraseBridge: ['damaged by extreme weather', 'decades of fierce winter storms cracked the sandstone walls'],
      explanation: '题干用被动语态（stonework was damaged by extreme weather），音频倒装成主动施事句（fierce winter storms cracked the sandstone walls），同时把抽象“极端天气”具象成“冬季暴风雪”，把 damaged 具象成 cracked。'
    },
    {
      id: 'ael08',
      audioId: 'assoc_l08',
      part: 'Part 2',
      accentLabel: '澳音 · AU',
      scenario: '城市慈善马拉松志愿者行前会',
      eyeStem: 'Volunteers must arrive 【well ahead of schedule】 on race day.',
      eyeKeyword: 'well ahead of schedule',
      dimensionTag: '数字比例换算',
      lines: [
        {
          id: 'ael08_1',
          speaker: 'Organiser',
          voice: 'en-AU-NatashaNeural',
          text: 'Please remember that runners do not cross the line until eight o\'clock sharp, so do not get confused by the public brochure.',
          zh: '请记住，参赛跑者要到八点整才起跑，所以别被面向公众的宣传册搞混了。',
          tags: [
            { phrase: 'eight o\'clock sharp', type: 'trap', note: '公众起跑时间干扰炮灰' },
            { phrase: 'public brochure', type: 'trap', note: '非志愿者报到口径' }
          ]
        },
        {
          id: 'ael08_2',
          speaker: 'Organiser',
          voice: 'en-AU-NatashaNeural',
          text: 'All marshals need to check in at least forty-five minutes before the starting gun so we can hand out high-visibility vests.',
          zh: '所有赛道引导员必须在发令枪响前至少提前四十五分钟签到，好让我们分发反光背心。',
          tags: [
            { phrase: 'All marshals', type: 'anchor', note: '人物替换 Volunteers' },
            { phrase: 'at least forty-five minutes before the starting gun', type: 'answer', note: '将抽象“大幅提前”换算成“至少提前 45 分钟”' }
          ]
        }
      ],
      question: '音频中哪一时间表达具体兑现了题干中的【well ahead of schedule】？',
      options: [
        'A. at least forty-five minutes before the starting gun（至少在发令枪响前 45 分钟）',
        'B. eight o\'clock sharp（八点整准时）',
        'C. hand out high-visibility vests（分发高可见度反光背心）'
      ],
      answer: 'A',
      paraphraseBridge: ['well ahead of schedule', 'at least forty-five minutes before the starting gun'],
      explanation: '题干用定性短语 well ahead of schedule（大幅提前），音频用定量时长 at least forty-five minutes before the starting gun 精准落地，同时以“跑者八点整起跑”作前置干扰。'
    },
    {
      id: 'ael09',
      audioId: 'assoc_l09',
      part: 'Part 3',
      accentLabel: '英音 · UK',
      scenario: '心理学问卷设计课后讨论',
      eyeStem: 'Both students question the 【reliability】 of the questionnaire results.',
      eyeKeyword: 'reliability',
      dimensionTag: '词性变形',
      lines: [
        {
          id: 'ael09_1',
          speaker: 'Hannah',
          voice: 'en-GB-SoniaNeural',
          text: 'I was impressed by how quickly people ticked the boxes, yet half the volunteers admitted they guessed the last section.',
          zh: '大家勾选选项的速度确实让我意外，但有一半志愿者承认最后一部分是蒙的。',
          tags: [
            { phrase: 'how quickly people ticked the boxes', type: 'trap', note: '正面副信息：填写速度快' },
            { phrase: 'guessed the last section', type: 'anchor', note: '暴露数据可信度危机' }
          ]
        },
        {
          id: 'ael09_2',
          speaker: 'Ben',
          voice: 'en-GB-RyanNeural',
          text: 'Exactly my worry—that makes me seriously doubt whether we can really trust those figures when writing our final report.',
          zh: '我也正担心这个——这让我严重怀疑写结课报告时到底能不能真正相信这组数据。',
          tags: [
            { phrase: 'Exactly my worry', type: 'anchor', note: '双方达成一致（对应 Both students）' },
            { phrase: 'whether we can really trust those figures', type: 'answer', note: '名词 reliability 变形为动词短语 trust those figures' }
          ]
        }
      ],
      question: '音频中哪一表达通过词性转换对应题干名词【reliability】？',
      options: [
        'A. how quickly people ticked the boxes（受试者勾选有多快）',
        'B. writing our final report（撰写结课报告）',
        'C. whether we can really trust those figures（我们是否真的能信赖这些数据）'
      ],
      answer: 'C',
      paraphraseBridge: ['reliability', 'whether we can really trust those figures'],
      explanation: 'Part 3 题干偏好用抽象学术名词（reliability / validity / relevance），学生口语对话却会把它降维成动词短语（can really trust those figures）。抓住“doubt + trust”即秒配 question the reliability。'
    },
    {
      id: 'ael10',
      audioId: 'assoc_l10',
      part: 'Part 3',
      accentLabel: '美音 · US',
      scenario: '城市屋顶农业文献综述指导',
      eyeStem: 'The tutor advises them to 【narrow the scope】 of their literature review.',
      eyeKeyword: 'narrow the scope',
      dimensionTag: '绕口定义',
      lines: [
        {
          id: 'ael10_1',
          speaker: 'Student',
          voice: 'en-US-JennyNeural',
          text: 'Should we add another chapter on soil chemistry so that our literature review covers rooftop farming across the whole of North America?',
          zh: '我们是不是该再加一章土壤化学，让这篇文献综述覆盖整个北美的屋顶农业？',
          tags: [
            { phrase: 'add another chapter on soil chemistry', type: 'trap', note: '学生提出的扩张方案，将被导师否决' },
            { phrase: 'literature review', type: 'anchor', note: '直接对齐题干锚点 literature review' }
          ]
        },
        {
          id: 'ael10_2',
          speaker: 'Tutor',
          voice: 'en-US-GuyNeural',
          text: 'I would resist adding more topics; instead, focus exclusively on two mid-sized cities instead of the whole continent to keep it manageable.',
          zh: '我建议别再塞新主题了；相反，只聚焦两座中等城市而不是整个大洲，这样研究体量才可控。',
          tags: [
            { phrase: 'resist adding more topics', type: 'anchor', note: '明确否决扩张想法' },
            { phrase: 'focus exclusively on two mid-sized cities instead of the whole continent', type: 'answer', note: '用具体“大洲→两城”缩圈动作兑现 narrow the scope' }
          ]
        },
        {
          id: 'ael10_3',
          speaker: 'Student',
          voice: 'en-US-JennyNeural',
          text: 'That makes a lot of sense—comparing Toronto and Chicago in real depth will definitely give us sharper data by Friday.',
          zh: '这非常有道理——深入对比多伦多和芝加哥肯定能让我们在周五前拿到更扎实的数据。',
          tags: [
            { phrase: 'comparing Toronto and Chicago in real depth', type: 'anchor', note: '进一步落地两座中等城市聚焦方案' }
          ]
        }
      ],
      question: '导师的哪一句具体建议精准对应题干中的【narrow the scope】？',
      options: [
        'A. add another chapter on soil chemistry（增补一章土壤化学）',
        'B. focus exclusively on two mid-sized cities instead of the whole continent（只聚焦两座中等城市而非整个大洲）',
        'C. covers rooftop farming across the whole of North America（覆盖整个北美的屋顶农业）'
      ],
      answer: 'B',
      paraphraseBridge: ['narrow the scope', 'focus exclusively on two mid-sized cities instead of the whole continent'],
      explanation: '学术指导高频词 narrow the scope（缩小研究范围）在音频中被具体化为“放弃整个大洲，只看两座中等城市”。听清 instead of 前后的范围收缩对比即可一秒锁定。'
    },
    {
      id: 'ael11',
      audioId: 'assoc_l11',
      part: 'Part 3',
      accentLabel: '澳音 · AU',
      scenario: '电影配乐史料调研中期汇报',
      eyeStem: 'Liam was 【disappointed by the lack of archival footage】.',
      eyeKeyword: 'disappointed by the lack of archival footage',
      dimensionTag: '主被动因果倒装',
      lines: [
        {
          id: 'ael11_1',
          speaker: 'Chloe',
          voice: 'en-AU-NatashaNeural',
          text: 'How did your trip to the national film vault go, Liam? I bet the restored digital soundtrack sounded crisp on their studio monitors.',
          zh: '利亚姆，你去国家电影档案库那趟怎么样？我敢说修复后的数字配乐在他们监听音箱里一定特别清晰。',
          tags: [
            { phrase: 'digital soundtrack sounded crisp', type: 'trap', note: '正面猜测干扰项' }
          ]
        },
        {
          id: 'ael11_2',
          speaker: 'Liam',
          voice: 'en-AU-WilliamNeural',
          text: 'The audio clips were fine, honestly, but so few original reels survived, which really let me down because I needed visual scenes.',
          zh: '说实话音频片段还不错，但保存下来的原始胶片实在太少了，这真让我很失望，因为我急需画面素材。',
          tags: [
            { phrase: 'audio clips were fine', type: 'trap', note: '让步肯定音频，非失望原因' },
            { phrase: 'so few original reels survived, which really let me down', type: 'answer', note: '因果倒装：原始胶片留存极少→令我失望' }
          ]
        }
      ],
      question: '音频中哪一句通过“原因前置+情绪后置”精准对应【disappointed by the lack of archival footage】？',
      options: [
        'A. so few original reels survived, which really let me down（留存的原始胶片太少，真让我很失望）',
        'B. the restored digital soundtrack sounded crisp（修复版数字配乐听起来很清晰）',
        'C. The audio clips were fine（音频片段还不错）'
      ],
      answer: 'A',
      paraphraseBridge: ['disappointed by the lack of archival footage', 'so few original reels survived, which really let me down'],
      explanation: '题干先写情绪（disappointed）再写原因（lack of archival footage）；口语回答则倒过来先说“so few original reels survived（原始胶片存世寥寥）”，再用非限制性定语从句“which really let me down”收尾。'
    },
    {
      id: 'ael12',
      audioId: 'assoc_l12',
      part: 'Part 3',
      accentLabel: '英音 · UK',
      scenario: '工业设计原型作品导师面谈',
      eyeStem: 'The prototype proved 【impractical to manufacture】 at scale.',
      eyeKeyword: 'impractical to manufacture',
      dimensionTag: '正话反说',
      lines: [
        {
          id: 'ael12_1',
          speaker: 'Student',
          voice: 'en-GB-SoniaNeural',
          text: 'Everyone said our folding bamboo chair looked visually striking in the exhibition hall, so we hoped local workshops would license it.',
          zh: '大家都说我们那把折叠竹椅在展厅里视觉效果非常惊艳，所以我们原本指望本地工坊会买下授权。',
          tags: [
            { phrase: 'visually striking in the exhibition hall', type: 'trap', note: '外观好评干扰项' }
          ]
        },
        {
          id: 'ael12_2',
          speaker: 'Tutor',
          voice: 'en-GB-RyanNeural',
          text: 'It photographs beautifully, yet those curved joints are far too fiddly and expensive for any factory to mass-produce profitably.',
          zh: '它拍出来确实好看，但那些弧形榫接结构实在太繁琐昂贵，任何工厂都无法实现盈利性量产。',
          tags: [
            { phrase: 'yet', type: 'anchor', note: '转折开窗词' },
            { phrase: 'far too fiddly and expensive for any factory to mass-produce', type: 'answer', note: '用 too...to... 否定结构具象拆解 impractical to manufacture' }
          ]
        }
      ],
      question: '导师用哪一句评价精准替换了题干中的【impractical to manufacture】？',
      options: [
        'A. visually striking in the exhibition hall（在展厅里非常吸睛）',
        'B. photographs beautifully（拍照效果极佳）',
        'C. far too fiddly and expensive for any factory to mass-produce（太繁琐昂贵，工厂根本无法量产）'
      ],
      answer: 'C',
      paraphraseBridge: ['impractical to manufacture', 'far too fiddly and expensive for any factory to mass-produce'],
      explanation: 'impractical（不切实际）在口语评论中常拆为“too + 缺点形容词 + to do”结构；同时 manufacture at scale 被完美改写为 for any factory to mass-produce。'
    },
    {
      id: 'ael13',
      audioId: 'assoc_l13',
      part: 'Part 4',
      accentLabel: '美音 · US',
      scenario: '古代波利尼西亚航海术学术讲座',
      eyeStem: 'Polynesian navigators relied on 【natural indicators】 rather than compasses.',
      eyeKeyword: 'natural indicators',
      dimensionTag: '上下义具象发射',
      lines: [
        {
          id: 'ael13_1',
          speaker: 'Lecturer',
          voice: 'en-US-JennyNeural',
          text: 'Long before European sailors carried magnetic compasses or hand-drawn parchment maps, Pacific islanders crossed thousands of kilometres of open sea.',
          zh: '早在欧洲水手携带磁罗盘或手绘羊皮纸海图之前，太平洋岛民就已经横渡了数千公里的茫茫大海。',
          tags: [
            { phrase: 'magnetic compasses', type: 'anchor', note: '对齐题干 rather than compasses' },
            { phrase: 'hand-drawn parchment maps', type: 'trap', note: '欧洲航海工具干扰项' }
          ]
        },
        {
          id: 'ael13_2',
          speaker: 'Lecturer',
          voice: 'en-US-JennyNeural',
          text: 'Master wayfinders steered accurately by reading ocean swell patterns, seabird flight paths, and rising stars along the horizon.',
          zh: '资深领航员通过解读海浪涌动规律、海鸟飞行路线以及地平线上升起的星辰，实现了精准定向。',
          tags: [
            { phrase: 'steered accurately by reading', type: 'anchor', note: '动作同替 relied on' },
            { phrase: 'ocean swell patterns, seabird flight paths, and rising stars', type: 'answer', note: '三大自然现象并列替换抽象上位词 natural indicators' }
          ]
        }
      ],
      question: '讲座中哪一组具体线索对应题干中的抽象词【natural indicators】？',
      options: [
        'A. hand-drawn parchment maps（手绘羊皮纸海图）',
        'B. ocean swell patterns, seabird flight paths, and rising stars（涌浪规律、海鸟航迹与升起星辰）',
        'C. magnetic compasses（磁罗盘）'
      ],
      answer: 'B',
      paraphraseBridge: ['natural indicators', 'ocean swell patterns, seabird flight paths, and rising stars'],
      explanation: 'Part 4 学术讲座极擅长“题干给高度概括上位词（natural indicators），音频给三连自然具象实例（swell patterns / seabird flight paths / rising stars）”。考前看到 indicators / clues / factors 立刻准备接收列举。'
    },
    {
      id: 'ael14',
      audioId: 'assoc_l14',
      part: 'Part 4',
      accentLabel: '英音 · UK',
      scenario: '城市湿地两栖动物生态讲座',
      eyeStem: 'Urban runoff caused a 【rapid decline】 in amphibian populations.',
      eyeKeyword: 'rapid decline',
      dimensionTag: '词性变形',
      lines: [
        {
          id: 'ael14_1',
          speaker: 'Lecturer',
          voice: 'en-GB-RyanNeural',
          text: 'When stormwater washed road salt and fertiliser straight into suburban ponds, frog and newt numbers plummeted within a single decade.',
          zh: '当暴雨径流将道路融雪盐和化肥直接冲入郊区池塘后，青蛙和蝾螈的数量在短短十年内断崖式暴跌。',
          tags: [
            { phrase: 'stormwater washed road salt and fertiliser', type: 'anchor', note: '具象化对应 Urban runoff' },
            { phrase: 'frog and newt numbers plummeted within a single decade', type: 'answer', note: '名词短语 rapid decline 转化为强动词 plummeted + 短周期' }
          ]
        },
        {
          id: 'ael14_2',
          speaker: 'Lecturer',
          voice: 'en-GB-RyanNeural',
          text: 'Although colonies gradually recovered after drainage reforms in 2015, several sensitive species never returned to their former range.',
          zh: '尽管 2015 年排水系统改造后种群逐渐有所恢复，但好几种敏感物种再也没能回到从前的栖息范围。',
          tags: [
            { phrase: 'gradually recovered after drainage reforms', type: 'trap', note: '后期时间线反转趋势干扰项' }
          ]
        },
        {
          id: 'ael14_3',
          speaker: 'Lecturer',
          voice: 'en-GB-RyanNeural',
          text: 'This steep drop illustrates why ecologists treat amphibians as early-warning indicators of deteriorating freshwater quality around expanding cities.',
          zh: '这一急剧下滑正说明了为何生态学家把两栖动物视为扩张城市周边淡水水质恶化的预警指标。',
          tags: [
            { phrase: 'steep drop', type: 'anchor', note: '二次呼应 rapid decline（急剧下降）' }
          ]
        }
      ],
      question: '讲师用哪一句动态描写对应了题干的名词短语【rapid decline】？',
      options: [
        'A. frog and newt numbers plummeted within a single decade（蛙类与蝾螈数量在短短十年内暴跌）',
        'B. gradually recovered after drainage reforms（在排水改造后逐渐恢复）',
        'C. road salt and fertiliser（道路融雪盐与化肥）'
      ],
      answer: 'A',
      paraphraseBridge: ['rapid decline', 'frog and newt numbers plummeted within a single decade'],
      explanation: '这里同时叠加两层同替：① 词性变形，把形容词+名词（rapid decline）升级为自带高速含义的强动词 plummeted（暴跌）并配 within a single decade；② 上下义具象，把 amphibians（两栖动物）具体化为 frog and newt。'
    },
    {
      id: 'ael15',
      audioId: 'assoc_l15',
      part: 'Part 4',
      accentLabel: '澳音 · AU',
      scenario: '十九世纪工业纺织史讲座',
      eyeStem: 'Nearly 【three-quarters】 of nineteenth-century mill workers were women and children.',
      eyeKeyword: 'three-quarters',
      dimensionTag: '数字比例换算',
      lines: [
        {
          id: 'ael15_1',
          speaker: 'Lecturer',
          voice: 'en-AU-WilliamNeural',
          text: 'Popular paintings often depict cotton mills staffed mostly by adult men, yet census ledgers from 1841 overturn that assumption.',
          zh: '通俗画作常把棉纺厂描绘成主要由成年男性劳作的场所，但 1841 年的人口普查账册推翻了这种印象。',
          tags: [
            { phrase: 'adult men', type: 'trap', note: '传统误解群体' },
            { phrase: 'census ledgers from 1841', type: 'anchor', note: '历史时间锚点对齐 nineteenth-century' }
          ]
        },
        {
          id: 'ael15_2',
          speaker: 'Lecturer',
          voice: 'en-AU-WilliamNeural',
          text: 'While roughly a third of the workforce were male mechanics, close to seventy-five percent of mill hands were women and juveniles.',
          zh: '虽然大约三分之一的员工是男性机修工，但将近百分之七十五的纺织厂工人都是妇女和未成年人。',
          tags: [
            { phrase: 'roughly a third', type: 'trap', note: '男性机修工占比干扰数字' },
            { phrase: 'close to seventy-five percent', type: 'answer', note: '分数与百分比瞬时换算：three-quarters = 75%' }
          ]
        }
      ],
      question: '音频中的哪一比例数字与题干中的【three-quarters】完全对应？',
      options: [
        'A. roughly a third（大约三分之一）',
        'B. eighteen forty-one（1841 年）',
        'C. close to seventy-five percent（接近百分之七十五）'
      ],
      answer: 'C',
      paraphraseBridge: ['three-quarters', 'close to seventy-five percent'],
      explanation: '雅思听力高频“分数 ↔ 百分比”强制互换：three-quarters = 75%，nearly = close to，children = juveniles。提前建立 1/4(25%)、1/3(33%)、1/2(50%)、3/4(75%) 秒级条件反射，绝不被前置 roughly a third 带偏。'
    },
    {
      id: 'ael16',
      audioId: 'assoc_l16',
      part: 'Part 4',
      accentLabel: '美音 · US',
      scenario: '仿生壁虎粘合材料工程讲座',
      eyeStem: 'The gecko-inspired adhesive 【leaves no residue】 when peeled off glass.',
      eyeKeyword: 'leaves no residue',
      dimensionTag: '正话反说',
      lines: [
        {
          id: 'ael16_1',
          speaker: 'Lecturer',
          voice: 'en-US-GuyNeural',
          text: 'Conventional industrial glues rely on wet chemical solvents that bond permanently under high heat and ruin delicate optical surfaces.',
          zh: '传统工业胶水依赖液态化学溶剂，在高温下会永久粘死，并毁坏精密光学表面。',
          tags: [
            { phrase: 'bond permanently under high heat', type: 'trap', note: '传统胶水的对比缺点' }
          ]
        },
        {
          id: 'ael16_2',
          speaker: 'Lecturer',
          voice: 'en-US-GuyNeural',
          text: 'By contrast, our microscopic silicone pad grips glass through dry physical forces and comes away completely clean without any sticky marks behind.',
          zh: '相比之下，我们的微观硅胶贴片依靠干燥物理吸附力紧贴玻璃，揭下来时干干净净，不留任何发粘的痕迹。',
          tags: [
            { phrase: 'By contrast', type: 'anchor', note: '对比切入主角：仿生贴片' },
            { phrase: 'comes away completely clean without any sticky marks behind', type: 'answer', note: '正话+口语具象双解 leaves no residue' }
          ]
        }
      ],
      question: '讲师用哪一表达具体诠释了题干中的【leaves no residue】？',
      options: [
        'A. bond permanently under high heat（在高温下永久粘合）',
        'B. comes away completely clean without any sticky marks behind（揭下时完全洁净，不留任何粘腻痕迹）',
        'C. rely on wet chemical solvents（依赖液态化学溶剂）'
      ],
      answer: 'B',
      paraphraseBridge: ['leaves no residue', 'comes away completely clean without any sticky marks behind'],
      explanation: '科技类讲座中 residue（残留物）被生动改写为 sticky marks（粘痕），并叠加上正面描写 comes away completely clean（揭下后彻底干净），搭配 By contrast 与传统胶水形成清晰对照。'
    }
  ],

  /* ============================================================================
   * 3. readingHunters — 16 Academic Reading Context Drills (aer01–aer16)
   * ============================================================================ */
  readingHunters: [
    {
      id: 'aer01',
      topic: '生态学 · Ecology',
      questionType: 'R1 判断 / R4 摘要通用',
      difficulty: '基础 6.5',
      title: 'Mycorrhizal Networks Beneath Temperate Forests',
      stemQuestion: 'The relationship between forest trees and underground fungi is 【mutually beneficial】.',
      targetKeyword: 'mutually beneficial',
      dimensionTag: '绕口定义',
      sentences: [
        {
          id: 'aer01_s1',
          text: 'For much of the twentieth century, foresters viewed woodland soils primarily as inert reservoirs of water and mineral salts.'
        },
        {
          id: 'aer01_s2',
          text: 'Isotope tracing has since revealed an intricate fungal web linking tree roots in which both organisms derive essential nutrients from the exchange.'
        },
        {
          id: 'aer01_s3',
          text: 'When severe drought strikes a hillside, shaded saplings connected to older canopy trees often display higher survival rates than isolated seedlings.'
        },
        {
          id: 'aer01_s4',
          text: 'Nevertheless, ecologists caution against describing these subterranean pathways as conscious acts of parental altruism.'
        }
      ],
      targetSentenceId: 'aer01_s2',
      bridgeOptions: [
        'A. inert reservoirs of water and mineral salts',
        'B. both organisms derive essential nutrients from the exchange',
        'C. conscious acts of parental altruism'
      ],
      bridgeAnswer: 'B',
      paraphraseBridge: ['mutually beneficial', 'both organisms derive essential nutrients from the exchange'],
      transferChain: [
        'a symbiotic partnership',
        'reciprocal advantage for both parties',
        'each partner gains vital resources'
      ],
      explanation: '题干用高度浓缩的复合形容词短语 mutually beneficial（互利的）；原文第 2 句并未照搬该词，而是用“both organisms derive essential nutrients from the exchange（双方生物都从交换中获得必需营养）”将其核心定义铺开。'
    },
    {
      id: 'aer02',
      topic: '语言学 · Linguistics',
      questionType: 'R3 匹配 / R1 判断通用',
      difficulty: '进阶 7.0',
      title: 'The Survival of Endangered Island Dialects',
      stemQuestion: 'Improved ferry links to the mainland 【accelerated the loss】 of the island\'s indigenous speech.',
      targetKeyword: 'accelerated the loss',
      dimensionTag: '词性变形',
      sentences: [
        {
          id: 'aer02_s1',
          text: 'Until the late 1960s, winter storms isolated the archipelago for months at a time, shielding its spoken idioms from outside influence.'
        },
        {
          id: 'aer02_s2',
          text: 'Local fishing cooperatives initially welcomed year-round passenger ferries because perishable catches could finally reach regional markets overnight.'
        },
        {
          id: 'aer02_s3',
          text: 'Yet daily commuting to mainland secondary schools and broadcast television quickly hastened the disappearance of the native vernacular among teenagers.'
        },
        {
          id: 'aer02_s4',
          text: 'Recent archive recordings made with elderly residents now form the backbone of an evening revitalisation class.'
        }
      ],
      targetSentenceId: 'aer02_s3',
      bridgeOptions: [
        'A. hastened the disappearance',
        'B. shielding its spoken idioms from outside influence',
        'C. form the backbone of an evening revitalisation class'
      ],
      bridgeAnswer: 'A',
      paraphraseBridge: ['accelerated the loss', 'hastened the disappearance'],
      transferChain: [
        'sped up the erosion of',
        'precipitated a rapid decline in',
        'drove the language more swiftly toward extinction'
      ],
      explanation: '原文第 3 句使用高阶同义动词 hastened 对应 accelerated，并将抽象名词 loss 升级为 disappearance；同时 indigenous speech 被替换为 native vernacular，构成一整条连环同替链。'
    },
    {
      id: 'aer03',
      topic: '建筑学 · Architecture',
      questionType: 'R2 标题 / R4 摘要通用',
      difficulty: '基础 6.5',
      title: 'Passive Cooling in Vernacular Desert Architecture',
      stemQuestion: 'Traditional Persian windcatchers lower indoor temperatures 【without mechanical assistance】.',
      targetKeyword: 'without mechanical assistance',
      dimensionTag: '正话反说',
      sentences: [
        {
          id: 'aer03_s1',
          text: 'Rising like rectangular chimneys above mud-brick courtyards, Yazd\'s historic badgirs chill living quarters by relying solely on airflow rather than powered air-conditioning units.'
        },
        {
          id: 'aer03_s2',
          text: 'Thick earthen walls store daytime heat slowly and radiate it back into the cold night sky long after sunset.'
        },
        {
          id: 'aer03_s3',
          text: 'When paired with an underground water channel, the descending breeze can drop room temperatures by more than ten degrees Celsius.'
        },
        {
          id: 'aer03_s4',
          text: 'Contemporary urban architects are now adapting these aerodynamic shafts to cut peak electricity loads in glass-clad office towers.'
        }
      ],
      targetSentenceId: 'aer03_s1',
      bridgeOptions: [
        'A. store daytime heat slowly',
        'B. adapting these aerodynamic shafts',
        'C. relying solely on airflow rather than powered air-conditioning units'
      ],
      bridgeAnswer: 'C',
      paraphraseBridge: ['without mechanical assistance', 'relying solely on airflow rather than powered air-conditioning units'],
      transferChain: [
        'operating with zero electrical input',
        'free of motorised cooling hardware',
        'achieved purely through natural ventilation'
      ],
      explanation: '题干简短的否定短语 without mechanical assistance 在第 1 句被展开成“正面限定（relying solely on airflow）+ 反面排除（rather than powered air-conditioning units）”的双向结构，精准锁定无机械辅助降温。'
    },
    {
      id: 'aer04',
      topic: '医学 · Medicine',
      questionType: 'R6 单选 / R1 判断通用',
      difficulty: '进阶 7.0',
      title: 'Circadian Timing in Targeted Drug Delivery',
      stemQuestion: 'Administering chemotherapy at specific hours can reduce 【side effects】 in patients.',
      targetKeyword: 'side effects',
      dimensionTag: '绕口定义',
      sentences: [
        {
          id: 'aer04_s1',
          text: 'Almost every organ in the human body follows a twenty-four-hour molecular clock governing enzyme production and cell division.'
        },
        {
          id: 'aer04_s2',
          text: 'Historically, oncology clinics scheduled infusions purely around hospital staffing shifts rather than biological rhythms.'
        },
        {
          id: 'aer04_s3',
          text: 'Chronopharmacologists discovered that healthy bone marrow cells divide least rapidly during certain overnight windows.'
        },
        {
          id: 'aer04_s4',
          text: 'Matching drug infusions to those quiet cellular phases has allowed clinicians to curb unwanted physiological reactions without weakening anti-tumour potency.'
        }
      ],
      targetSentenceId: 'aer04_s4',
      bridgeOptions: [
        'A. hospital staffing shifts',
        'B. unwanted physiological reactions',
        'C. weakening anti-tumour potency'
      ],
      bridgeAnswer: 'B',
      paraphraseBridge: ['side effects', 'unwanted physiological reactions'],
      transferChain: [
        'adverse clinical outcomes',
        'unintended toxicity in healthy tissue',
        'harmful secondary symptoms'
      ],
      explanation: '常见医学词 side effects（副作用）在学术阅读第 4 句被学术化转写为 unwanted physiological reactions（非预期生理反应），且动词 reduce 同步被替换为 curb（抑制）。'
    },
    {
      id: 'aer05',
      topic: '天文学 · Astronomy',
      questionType: 'R1 判断 / R3 匹配通用',
      difficulty: '高难 8.0',
      title: 'Detecting Exoplanet Atmospheres Through Transit Spectroscopy',
      stemQuestion: 'Most distant exoplanets are 【too faint to observe directly】 with conventional optical telescopes.',
      targetKeyword: 'too faint to observe directly',
      dimensionTag: '主被动因果倒装',
      sentences: [
        {
          id: 'aer05_s1',
          text: 'Over the past three decades, space observatories have catalogued more than five thousand worlds orbiting stars beyond our Solar System.'
        },
        {
          id: 'aer05_s2',
          text: 'Because these distant planets emit negligible visible light, they are outshone by their host stars, rendering direct imaging impossible.'
        },
        {
          id: 'aer05_s3',
          text: 'Astronomers therefore wait for a planet to cross in front of its sun, measuring tiny dips in starlight filtered through the planetary atmosphere.'
        },
        {
          id: 'aer05_s4',
          text: 'Distinct absorption bands in that spectrum act like chemical fingerprints revealing water vapour, methane, or carbon dioxide.'
        }
      ],
      targetSentenceId: 'aer05_s2',
      bridgeOptions: [
        'A. outshone by their host stars, rendering direct imaging impossible',
        'B. measuring tiny dips in starlight',
        'C. act like chemical fingerprints'
      ],
      bridgeAnswer: 'A',
      paraphraseBridge: ['too faint to observe directly', 'outshone by their host stars, rendering direct imaging impossible'],
      transferChain: [
        'obscured by stellar glare and beyond direct sight',
        'too dim to resolve visually',
        'cannot be photographed directly due to low luminosity'
      ],
      explanation: '高难 8.0 句子用被动因果结构“被宿主恒星光芒压过（outshone by their host stars）”加上结果分词“使得直接成像成为不可能（rendering direct imaging impossible）”，精准对应题干的 too faint to observe directly。'
    },
    {
      id: 'aer06',
      topic: '心理学 · Psychology',
      questionType: 'R6 单选 / R5 匹配通用',
      difficulty: '进阶 7.0',
      title: 'The Paradox of Digital Multitasking',
      stemQuestion: 'Heavy media switchers tend to 【overestimate their own accuracy】 when juggling tasks.',
      targetKeyword: 'overestimate their own accuracy',
      dimensionTag: '绕口定义',
      sentences: [
        {
          id: 'aer06_s1',
          text: 'Office workers routinely toggle between messaging apps, spreadsheets, and email alerts dozens of times an hour.'
        },
        {
          id: 'aer06_s2',
          text: 'Neuroimaging experiments demonstrate that the prefrontal cortex does not execute complex tasks simultaneously; instead, it pays a brief cognitive toll during every switch.'
        },
        {
          id: 'aer06_s3',
          text: 'Strikingly, participants who pride themselves on constant task-juggling rate their performance far higher than objective test scores justify.'
        },
        {
          id: 'aer06_s4',
          text: 'Training programmes that batch notifications into fixed thirty-minute intervals have consistently cut error rates without lengthening the workday.'
        }
      ],
      targetSentenceId: 'aer06_s3',
      bridgeOptions: [
        'A. pays a brief cognitive toll during every switch',
        'B. batch notifications into fixed thirty-minute intervals',
        'C. rate their performance far higher than objective test scores justify'
      ],
      bridgeAnswer: 'C',
      paraphraseBridge: ['overestimate their own accuracy', 'rate their performance far higher than objective test scores justify'],
      transferChain: [
        'harbour an inflated view of their precision',
        'misjudge how error-free their work actually is',
        'exaggerate their personal competence'
      ],
      explanation: '单个动词 overestimate（高估）在原文第 3 句被完整拆解为比较级长句“主观自评远高于客观测试分数所能证明的水平（rate their performance far higher than objective test scores justify）”。'
    },
    {
      id: 'aer07',
      topic: '海洋科学 · Marine Science',
      questionType: 'R4 摘要 / R1 判断通用',
      difficulty: '基础 6.5',
      title: 'Deep-Sea Hydrothermal Vents and Chemosynthesis',
      stemQuestion: 'Vent ecosystems thrive despite the 【complete absence of sunlight】 on the ocean floor.',
      targetKeyword: 'complete absence of sunlight',
      dimensionTag: '正话反说',
      sentences: [
        {
          id: 'aer07_s1',
          text: 'Two thousand metres below the Pacific surface, clusters of giant tube worms flourish in perpetual darkness where solar radiation never penetrates.'
        },
        {
          id: 'aer07_s2',
          text: 'Instead of relying on green plants, specialised bacteria harvest chemical energy from hydrogen sulphide gushing out of volcanic fissures.'
        },
        {
          id: 'aer07_s3',
          text: 'Prior to the 1977 Alvin submersible expedition, marine biologists had assumed that deep-ocean trenches hosted only sparse scavengers feeding on sinking debris.'
        },
        {
          id: 'aer07_s4',
          text: 'The finding reshaped astrobiology by suggesting that subsurface oceans on icy moons might likewise sustain microbial life.'
        }
      ],
      targetSentenceId: 'aer07_s1',
      bridgeOptions: [
        'A. harvest chemical energy from hydrogen sulphide',
        'B. perpetual darkness where solar radiation never penetrates',
        'C. sparse scavengers feeding on sinking debris'
      ],
      bridgeAnswer: 'B',
      paraphraseBridge: ['complete absence of sunlight', 'perpetual darkness where solar radiation never penetrates'],
      transferChain: [
        'total deprivation of natural light',
        'an environment completely cut off from the sun',
        'pitch-black abyssal conditions'
      ],
      explanation: '原文第 1 句把“完全缺乏阳光”翻转为正面状态名词 perpetual darkness（永恒黑暗），并补充定语从句 where solar radiation never penetrates（太阳辐射永不穿透）双重坐实。'
    },
    {
      id: 'aer08',
      topic: '经济史 · Economic History',
      questionType: 'R2 标题 / R3 匹配通用',
      difficulty: '高难 8.0',
      title: 'Guild Monopolies and Early Modern Artisanship',
      stemQuestion: 'Craft guilds preserved high incomes partly because they 【restricted competition】 from outside tradesmen.',
      targetKeyword: 'restricted competition',
      dimensionTag: '上下义具象发射',
      sentences: [
        {
          id: 'aer08_s1',
          text: 'In Renaissance Europe, urban craft guilds functioned simultaneously as vocational academies, quality inspectors, and mutual insurance societies.'
        },
        {
          id: 'aer08_s2',
          text: 'Apprentices routinely spent up to seven years mastering metalworking or weaving before submitting a masterwork for formal inspection.'
        },
        {
          id: 'aer08_s3',
          text: 'While defenders argue that strict standards protected buyers from shoddy merchandise, economic historians point to less altruistic motives.'
        },
        {
          id: 'aer08_s4',
          text: 'By securing municipal charters that barred non-members from setting up workshops within city walls, established masters protected their profit margins for generations.'
        }
      ],
      targetSentenceId: 'aer08_s4',
      bridgeOptions: [
        'A. barred non-members from setting up workshops within city walls',
        'B. submitting a masterwork for formal inspection',
        'C. protected buyers from shoddy merchandise'
      ],
      bridgeAnswer: 'A',
      paraphraseBridge: ['restricted competition', 'barred non-members from setting up workshops within city walls'],
      transferChain: [
        'curbed rival entry into the market',
        'maintained exclusive barriers against outsiders',
        'prevented competing artisans from trading locally'
      ],
      explanation: '抽象经济学动词短语 restricted competition（限制竞争）在第 4 句通过具体历史制度落地：通过市政特许状“禁止非行会成员在城墙内开设作坊（barred non-members from setting up workshops within city walls）”。'
    },
    {
      id: 'aer09',
      topic: '机器人工程 · Robotics',
      questionType: 'R6 单选 / R4 摘要通用',
      difficulty: '进阶 7.0',
      title: 'Soft Robotics Inspired by Cephalopod Tentacles',
      stemQuestion: 'Silicone pneumatic grippers excel at handling 【fragile objects】 without causing bruises or cracks.',
      targetKeyword: 'fragile objects',
      dimensionTag: '上下义具象发射',
      sentences: [
        {
          id: 'aer09_s1',
          text: 'Conventional factory arms built from rigid steel alloys deliver millimetre precision on car assembly lines yet struggle with irregular shapes.'
        },
        {
          id: 'aer09_s2',
          text: 'Modelled on octopus arms, soft silicone actuators inflate gently around ripe berries, glass vials, and delicate marine specimens without crushing them.'
        },
        {
          id: 'aer09_s3',
          text: 'Because these compliant fingers distribute pressure evenly across an entire surface, engineers need far fewer expensive force sensors.'
        },
        {
          id: 'aer09_s4',
          text: 'Their main drawback remains limited payload capacity when heavy industrial crates must be lifted repeatedly.'
        }
      ],
      targetSentenceId: 'aer09_s2',
      bridgeOptions: [
        'A. rigid steel alloys',
        'B. heavy industrial crates',
        'C. ripe berries, glass vials, and delicate marine specimens'
      ],
      bridgeAnswer: 'C',
      paraphraseBridge: ['fragile objects', 'ripe berries, glass vials, and delicate marine specimens'],
      transferChain: [
        'easily damaged items',
        'brittle or soft-skinned materials',
        'vulnerable artefacts prone to breakage'
      ],
      explanation: '典型的阅读上下义具象替换：题干抽象词 fragile objects（易碎/脆弱物品）在第 2 句化作三个具体易损对象“熟浆果、玻璃小瓶与娇嫩海洋标本”并列出现。'
    },
    {
      id: 'aer10',
      topic: '农业科学 · Agriculture',
      questionType: 'R1 判断 / R2 标题通用',
      difficulty: '基础 6.5',
      title: 'Perennial Grains and Soil Carbon Retention',
      stemQuestion: 'Perennial wheat varieties eliminate the need for 【annual replanting】 across fragile prairie soils.',
      targetKeyword: 'annual replanting',
      dimensionTag: '绕口定义',
      sentences: [
        {
          id: 'aer10_s1',
          text: 'Modern grain agriculture relies almost entirely on domesticated crops whose life cycle finishes after a single harvest.'
        },
        {
          id: 'aer10_s2',
          text: 'Repeated ploughing exposes topsoil to wind erosion and releases stored organic carbon back into the atmosphere.'
        },
        {
          id: 'aer10_s3',
          text: 'By crossbreeding wheat with wild deep-rooted grasses, agronomists hope to spare farmers the expense of sowing fresh seed every single spring.'
        },
        {
          id: 'aer10_s4',
          text: 'Although perennial yields still trail elite commercial cultivars, multi-year root mats dramatically cut fertiliser runoff into rivers.'
        }
      ],
      targetSentenceId: 'aer10_s3',
      bridgeOptions: [
        'A. releases stored organic carbon',
        'B. sowing fresh seed every single spring',
        'C. trail elite commercial cultivars'
      ],
      bridgeAnswer: 'B',
      paraphraseBridge: ['annual replanting', 'sowing fresh seed every single spring'],
      transferChain: [
        're-seeding fields each year',
        'yearly crop re-establishment',
        'planting new grain stock every twelve months'
      ],
      explanation: '题干用简练名词短语 annual replanting（每年重种），第 3 句把它具象展开为农作动作“每个春天重新撒播新种子（sowing fresh seed every single spring）”，同时 spare farmers 对应 eliminate the need for。'
    },
    {
      id: 'aer11',
      topic: '考古学 · Archaeology',
      questionType: 'R3 匹配 / R5 匹配通用',
      difficulty: '高难 8.0',
      title: 'Reassessing Prehistoric Stone Quarry Logistics',
      stemQuestion: 'Chemical analysis of the monument stones confirmed 【long-distance transport】 from a remote quarry.',
      targetKeyword: 'long-distance transport',
      dimensionTag: '上下义具象发射',
      sentences: [
        {
          id: 'aer11_s1',
          text: 'Petrographic matching of trace minerals now leaves little doubt that Neolithic builders organised the hauling of multi-tonne blocks across more than two hundred kilometres.'
        },
        {
          id: 'aer11_s2',
          text: 'Earlier geologists had proposed that Pleistocene glaciers carried the boulders southward thousands of years before human settlement.'
        },
        {
          id: 'aer11_s3',
          text: 'Excavations at the upland quarry face, however, uncovered stone wedges and charred hazelnut shells radiocarbon-dated to the exact era of construction.'
        },
        {
          id: 'aer11_s4',
          text: 'Experimental archaeologists demonstrated that timber sledges lubricated with animal fat dramatically lowered the manpower required on gentle slopes.'
        }
      ],
      targetSentenceId: 'aer11_s1',
      bridgeOptions: [
        'A. hauling of multi-tonne blocks across more than two hundred kilometres',
        'B. stone wedges and charred hazelnut shells',
        'C. timber sledges lubricated with animal fat'
      ],
      bridgeAnswer: 'A',
      paraphraseBridge: ['long-distance transport', 'hauling of multi-tonne blocks across more than two hundred kilometres'],
      transferChain: [
        'overland haulage across vast stretches',
        'moving heavy materials far from their source',
        'cross-regional conveyance of quarried rock'
      ],
      explanation: '原文第 1 句把抽象的 long-distance transport 具象换算成具体重量与里程：“把数吨重的石块搬运超过两百公里”，并用 Petrographic matching of trace minerals 替换 Chemical analysis。'
    },
    {
      id: 'aer12',
      topic: '城市规划 · Urban Planning',
      questionType: 'R2 标题 / R6 单选通用',
      difficulty: '进阶 7.0',
      title: 'Sponge Cities and Permeable Streetscapes',
      stemQuestion: 'Porous pavements and sunken rain gardens are designed to 【alleviate urban flooding】.',
      targetKeyword: 'alleviate urban flooding',
      dimensionTag: '正话反说',
      sentences: [
        {
          id: 'aer12_s1',
          text: 'Traditional twentieth-century drainage engineering treated heavy rain as a nuisance to be channelled off asphalt streets as swiftly as possible.'
        },
        {
          id: 'aer12_s2',
          text: 'As dense metropolitan districts paved over marshes and floodplains, concrete culverts proved unable to cope with increasingly intense downpours.'
        },
        {
          id: 'aer12_s3',
          text: 'Under the sponge-city model, municipal planners replace sealed car parks with interlocking porous tiles and vegetated retention basins.'
        },
        {
          id: 'aer12_s4',
          text: 'By absorbing stormwater right where it falls, these green corridors prevent rainwater from overwhelming street drains during cloudbursts.'
        }
      ],
      targetSentenceId: 'aer12_s4',
      bridgeOptions: [
        'A. channelled off asphalt streets as swiftly as possible',
        'B. replace sealed car parks',
        'C. prevent rainwater from overwhelming street drains during cloudbursts'
      ],
      bridgeAnswer: 'C',
      paraphraseBridge: ['alleviate urban flooding', 'prevent rainwater from overwhelming street drains during cloudbursts'],
      transferChain: [
        'mitigate flash-flood risks in built-up zones',
        'curb surface-water inundation',
        'keep city avenues from submerging during storms'
      ],
      explanation: '题干用正式动词短语 alleviate urban flooding（缓解城市内涝），原文第 4 句通过“prevent + 致涝机制（雨水在暴雨中压垮街道排水口）”这一具体因果否定句实现完美转述。'
    },
    {
      id: 'aer13',
      topic: '材料科学 · Materials',
      questionType: 'R4 摘要 / R1 判断通用',
      difficulty: '高难 8.0',
      title: 'Self-Healing Concrete Using Dormant Bacteria',
      stemQuestion: 'Embedding limestone-producing microbes in cement can 【extend structural lifespan】.',
      targetKeyword: 'extend structural lifespan',
      dimensionTag: '抽象概括升维',
      sentences: [
        {
          id: 'aer13_s1',
          text: 'Hairline fissures inevitably form in reinforced concrete, letting moisture corrode internal steel bars long before visible collapse occurs.'
        },
        {
          id: 'aer13_s2',
          text: 'When water seeps into microscopic cracks, dormant spores awaken and secrete calcite that seals the gap, which can add decades of usable service to bridges and tunnels.'
        },
        {
          id: 'aer13_s3',
          text: 'Although the bio-concrete initially costs roughly twice as much per cubic metre, transport agencies project steep savings on emergency repairs.'
        },
        {
          id: 'aer13_s4',
          text: 'Field trials along coastal motorways are currently tracking whether the bacteria remain viable after twenty freeze-thaw winters.'
        }
      ],
      targetSentenceId: 'aer13_s2',
      bridgeOptions: [
        'A. corrode internal steel bars',
        'B. add decades of usable service to bridges and tunnels',
        'C. steep savings on emergency repairs'
      ],
      bridgeAnswer: 'B',
      paraphraseBridge: ['extend structural lifespan', 'add decades of usable service to bridges and tunnels'],
      transferChain: [
        'prolong the durability of infrastructure',
        'significantly lengthen operational longevity',
        'keep concrete assets functional for far longer'
      ],
      explanation: '原文第 2 句把抽象概念 structural lifespan（结构寿命）降维具象成“为桥梁和隧道增加数十年的可用服役期（add decades of usable service to bridges and tunnels）”，同时将 extend 换作 add decades。'
    },
    {
      id: 'aer14',
      topic: '声学研究 · Acoustics',
      questionType: 'R5 匹配 / R3 匹配通用',
      difficulty: '进阶 7.0',
      title: 'Noise Pollution and Avian Song Adaptation',
      stemQuestion: 'Urban songbirds 【alter their vocal pitch】 to be heard above traffic rumble.',
      targetKeyword: 'alter their vocal pitch',
      dimensionTag: '上下义具象发射',
      sentences: [
        {
          id: 'aer14_s1',
          text: 'Dawn choruses serve critical evolutionary functions, enabling male birds to defend nesting territories and attract potential mates.'
        },
        {
          id: 'aer14_s2',
          text: 'Heavy lorries and diesel buses generate a relentless blanket of low-frequency sound that overlaps directly with traditional forest melodies.'
        },
        {
          id: 'aer14_s3',
          text: 'Bioacoustic comparisons across twelve European capitals show that city great tits consistently shift their calls into higher frequency bands than rural cousins.'
        },
        {
          id: 'aer14_s4',
          text: 'Whether these acoustic adjustments represent learned behavioural flexibility or rapid genetic selection remains actively debated.'
        }
      ],
      targetSentenceId: 'aer14_s3',
      bridgeOptions: [
        'A. shift their calls into higher frequency bands',
        'B. defend nesting territories and attract potential mates',
        'C. relentless blanket of low-frequency sound'
      ],
      bridgeAnswer: 'A',
      paraphraseBridge: ['alter their vocal pitch', 'shift their calls into higher frequency bands'],
      transferChain: [
        'adjust the acoustic frequency of their singing',
        'modify the tonal register of bird calls',
        'raise the pitch of territorial vocalisations'
      ],
      explanation: '题干用中性概括短语 alter their vocal pitch（改变发声音高）；原文第 3 句给出具体声学方向“把鸣叫转移到更高频段（shift their calls into higher frequency bands）”，alter → shift，vocal pitch → frequency bands。'
    },
    {
      id: 'aer15',
      topic: '气候科学 · Climate',
      questionType: 'R1 判断 / R6 单选通用',
      difficulty: '高难 8.0',
      title: 'Albedo Feedback Loops in Polar Sea Ice',
      stemQuestion: 'Some polar ice-sheet tipping points may prove 【irreversible within human timescales】.',
      targetKeyword: 'irreversible within human timescales',
      dimensionTag: '正话反说',
      sentences: [
        {
          id: 'aer15_s1',
          text: 'Palaeoclimate models warn that large-scale collapse of marine-terminating glaciers is unlikely to reverse for centuries once critical thresholds are crossed.'
        },
        {
          id: 'aer15_s2',
          text: 'Bright white snowpacks reflect up to eighty-five percent of incoming sunlight back into space, acting as a planetary thermal shield.'
        },
        {
          id: 'aer15_s3',
          text: 'When summer warming exposes dark open seawater beneath, the ocean absorbs far more heat and accelerates further melting.'
        },
        {
          id: 'aer15_s4',
          text: 'Satellite altimetry now tracks seasonal thinning across both hemispheres with centimetre-level accuracy.'
        }
      ],
      targetSentenceId: 'aer15_s1',
      bridgeOptions: [
        'A. acting as a planetary thermal shield',
        'B. accelerates further melting',
        'C. unlikely to reverse for centuries once critical thresholds are crossed'
      ],
      bridgeAnswer: 'C',
      paraphraseBridge: ['irreversible within human timescales', 'unlikely to reverse for centuries once critical thresholds are crossed'],
      transferChain: [
        'cannot be undone within multiple generations',
        'effectively permanent over coming hundreds of years',
        'locked into a long-term trajectory beyond human lifetimes'
      ],
      explanation: '高难句把单一形容词 irreversible 拆解为“unlikely to reverse（不太可能逆转）”，再把 within human timescales 具体换算为 for centuries（长达数百年），同时 tipping points 完美对应 critical thresholds。'
    },
    {
      id: 'aer16',
      topic: '交通运输 · Transport',
      questionType: 'R2 标题 / R4 摘要通用',
      difficulty: '基础 6.5',
      title: 'Dynamic Toll Pricing and Peak-Hour Congestion',
      stemQuestion: 'After variable road tolls were introduced, many 【commuters changed their travel times】.',
      targetKeyword: 'commuters changed their travel times',
      dimensionTag: '主被动因果倒装',
      sentences: [
        {
          id: 'aer16_s1',
          text: 'Expanding motorway lanes rarely cures rush-hour gridlock for long because extra road capacity quickly invites additional car trips.'
        },
        {
          id: 'aer16_s2',
          text: 'In 2006, Stockholm trialled automated cameras that charged higher entry fees between seven-thirty and eight-thirty in the morning.'
        },
        {
          id: 'aer16_s3',
          text: 'Public opinion polls initially registered sharp hostility toward paying for roads previously perceived as free.'
        },
        {
          id: 'aer16_s4',
          text: 'Within months, however, motorists shifted departures earlier or later to avoid peak surcharges, cutting central-city delays by nearly a fifth.'
        }
      ],
      targetSentenceId: 'aer16_s4',
      bridgeOptions: [
        'A. invites additional car trips',
        'B. motorists shifted departures earlier or later to avoid peak surcharges',
        'C. cutting central-city delays by nearly a fifth'
      ],
      bridgeAnswer: 'B',
      paraphraseBridge: ['commuters changed their travel times', 'motorists shifted departures earlier or later to avoid peak surcharges'],
      transferChain: [
        'drivers rescheduled their daily journeys',
        'travellers staggered their arrival hours',
        'road users moved trips outside rush hour'
      ],
      explanation: '原文第 4 句把 commuters 换为 motorists，把 changed their travel times 具象化为“把出发时间往前或往后挪动以避开高峰附加费（shifted departures earlier or later to avoid peak surcharges）”，逻辑清晰直白。'
    }
  ]
};
