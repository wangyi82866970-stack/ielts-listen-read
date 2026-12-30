/* IELTS Decode · 精度与提速专项训练库：听力精度36题 + 阅读20秒极速扫读15题 + 阅读显微辨析18题 + 考场配速策略6关 */
window.IELTS_ACCURACY_PACING_DATA = {
  /* ============================================================================
   * 1. listeningPrecision — 36 Real-Audio High-Precision Drills (12 + 12 + 12)
   * ============================================================================ */
  listeningPrecision: {
    /* -------------------- 1A. 数字 / 拼写 / 代码精度排雷 (12题) -------------------- */
    numbersSpelling: [
      {
        id: 'lp_n01',
        audioId: 'lp_n01',
        category: '数字/拼写',
        accentLabel: '英音双人对话 · UK',
        trapTag: '15 vs 50 重音陷阱',
        prompt: 'Confirmed number of conference delegates: ________',
        lines: [
          {
            id: 'lpn01_1',
            speaker: 'Coordinator',
            voice: 'en-GB-SoniaNeural',
            text: 'Right, looking at the catering form for the regional transport conference, you originally requested lunch boxes for fifteen delegates, didn\'t you?',
            zh: '好的，看下区域交通峰会的餐饮单，你最初申请的是 15 位代表的午餐盒，对吧？',
            tags: [
              { phrase: 'originally requested', type: 'anchor', note: '过去原计划信号，警惕马上被推翻' },
              { phrase: 'fifteen', type: 'trap', note: '重音在后 fif-TEEN，旧数字干扰项' }
            ]
          },
          {
            id: 'lpn01_2',
            speaker: 'Organiser',
            voice: 'en-GB-RyanNeural',
            text: 'Yes, that was before two partner councils joined us—we\'ve just finalised the guest list and we now need seats and lunches for fifty delegates in total.',
            zh: '对，那是两家合作市政厅加入前的数字——我们刚敲定最终名单，现在总共需要 50 位代表的座位和午餐。',
            tags: [
              { phrase: 'just finalised', type: 'anchor', note: '最终确认信号，黄金答案窗开启' },
              { phrase: 'fifty', type: 'answer', note: '重音在前 FIF-ty 且短促，最终人数 50' }
            ]
          }
        ],
        answer: '50',
        acceptedAnswers: ['50', 'fifty'],
        memoryTip: '区分重音：fifTEEN 重音在后且元音拉长，FIFty 重音在前且短促！另外听到 originally 立刻预判后面会改数！',
        explanation: '先用 originally requested 抛出旧人数 fifteen（15），随后用 just finalised 引出最终确认人数 fifty（50）。听辨核心是抓重音：fifteen 重音落第二音节且拖长，fifty 重音落首音节、收尾轻快。'
      },
      {
        id: 'lp_n02',
        audioId: 'lp_n02',
        category: '数字/拼写',
        accentLabel: '澳音双人对话 · AU',
        trapTag: '40 vs 14 缩容反转',
        prompt: 'Maximum participants for the indoor pottery workshop: ________',
        lines: [
          {
            id: 'lpn02_1',
            speaker: 'Caller',
            voice: 'en-AU-NatashaNeural',
            text: 'Hi there, I read on your summer flyer that the Saturday pottery workshop takes up to forty people, so I was hoping to book a group table.',
            zh: '你好，我在你们夏季传单上看到周六陶艺课最多能报 40 人，所以想订个团体桌。',
            tags: [
              { phrase: 'summer flyer', type: 'anchor', note: '旧传单/户外夏季场背景' },
              { phrase: 'forty', type: 'trap', note: '重音在前 FOR-ty，属于户外旧上限干扰' }
            ]
          },
          {
            id: 'lpn02_2',
            speaker: 'Receptionist',
            voice: 'en-AU-WilliamNeural',
            text: 'Ah, forty was for the outdoor courtyard in January—because we\'ve moved indoors for the rainy season, our kiln room can only fit fourteen participants safely.',
            zh: '啊，40 人是一月户外庭院场的容量——因为雨季搬进室内了，窑炉教室最多只能安全容纳 14 位学员。',
            tags: [
              { phrase: 'moved indoors', type: 'anchor', note: '精准命中题干 indoor pottery workshop' },
              { phrase: 'fourteen', type: 'answer', note: '重音在后 four-TEEN，室内真正上限 14' }
            ]
          }
        ],
        answer: '14',
        acceptedAnswers: ['14', 'fourteen'],
        memoryTip: '别以为反转后一定变大！fourTEEN 尾音长且有清晰鼻音 /n/，FORty 尾音短促发 /ti/（澳音里常闪音化成轻 /di/）。',
        explanation: 'forty（40）对应夏季户外庭院，题干问的是 indoor（室内）人数；录音里 moved indoors 落地后，can only fit fourteen 给出真正答案 14。澳音中 forty 听起来偏像 "for-dy"，而 fourteen 的 -teen 依然响亮拉长。'
      },
      {
        id: 'lp_n03',
        audioId: 'lp_n03',
        category: '数字/拼写',
        accentLabel: '英音双人对话 · UK',
        trapTag: '13 vs 30 + 楼层房号双干扰',
        prompt: 'New room number for the evening seminar: Room ________',
        lines: [
          {
            id: 'lpn03_1',
            speaker: 'Student',
            voice: 'en-GB-RyanNeural',
            text: 'Excuse me, the timetable says the evening film seminar is in Room thirty on the third floor, is that still right?',
            zh: '打扰一下，课表上写晚间电影研讨会在三楼 30 号教室，还是那里吗？',
            tags: [
              { phrase: 'Room thirty', type: 'trap', note: '旧课表房号 30，马上要被更换' },
              { phrase: 'third floor', type: 'trap', note: '楼层数字干扰，题干问的是 Room 房号' }
            ]
          },
          {
            id: 'lpn03_2',
            speaker: 'Admin',
            voice: 'en-GB-SoniaNeural',
            text: 'Good thing you checked—the projector up there broke this morning, so we\'ve shifted the whole class downstairs to Room thirteen on the first floor.',
            zh: '幸好你来问了——上面投影仪今早坏了，所以我们把整个班挪到楼下一楼的 13 号教室了。',
            tags: [
              { phrase: 'shifted the whole class', type: 'anchor', note: '场地变更开窗信号' },
              { phrase: 'Room thirteen', type: 'answer', note: '重音在后 thir-TEEN，最终房号 13' }
            ]
          }
        ],
        answer: '13',
        acceptedAnswers: ['13', 'thirteen'],
        memoryTip: '房号与楼层混报时先盯紧空格前的词（Room ____）！THIRty 短促干脆，thirTEEN 第二音节拖长收鼻音！',
        explanation: '原课表的 Room 30 因投影仪故障作废，shifted downstairs 引出新房号 Room 13；注意题干前面已印好 Room，且问的是房号不是楼层 first floor，直接填 13 最稳。'
      },
      {
        id: 'lp_n04',
        audioId: 'lp_n04',
        category: '数字/拼写',
        accentLabel: '美音双人对话 · US',
        trapTag: '19 vs 90 自我修正陷阱',
        prompt: 'Full warranty period on refurbished laptops: ________ days',
        lines: [
          {
            id: 'lpn04_1',
            speaker: 'Customer',
            voice: 'en-US-JennyNeural',
            text: 'Before I pay for this refurbished laptop, could you confirm how long the warranty covers repairs? Someone on the phone mentioned nineteen days, which sounds awfully short.',
            zh: '在我付这台翻新笔记本的款之前，能确认一下保修期多久吗？电话里有人提到 19 天，听着实在太短了。',
            tags: [
              { phrase: 'how long the warranty covers', type: 'anchor', note: '问句抛球开窗：锁定保修天数' },
              { phrase: 'nineteen days', type: 'trap', note: '重音在后 nine-TEEN，误听干扰项' }
            ]
          },
          {
            id: 'lpn04_2',
            speaker: 'Technician',
            voice: 'en-US-GuyNeural',
            text: 'Oh, sorry about the confusion—nineteen is just our store code, and you actually get a full ninety days of hardware warranty from the purchase date.',
            zh: '哦，抱歉造成误会了——19 只是我们门店编号，从购买日起您实际享有整整 90 天硬件保修。',
            tags: [
              { phrase: 'sorry about the confusion', type: 'anchor', note: '澄清反转信号，立刻划掉 19' },
              { phrase: 'ninety days', type: 'answer', note: '美音常把 t 闪音化成 nine-dy，重音在前，答案 90' }
            ]
          }
        ],
        answer: '90',
        acceptedAnswers: ['90', 'ninety'],
        memoryTip: '美音读 ninety 时中间的 t 常轻化成接近 ninedy，语速快又短；nineteen 的 -teen 永远重读且拉长，一听节奏就能秒分！',
        explanation: '顾客误把门店号 nineteen（19）听成保修期，技师用 sorry about the confusion 纠正并确认完整保修期为 ninety（90）天。空格后已有 days，只填 90 即可。'
      },
      {
        id: 'lp_n05',
        audioId: 'lp_n05',
        category: '数字/拼写',
        accentLabel: '英音双人对话 · UK',
        trapTag: '英国邮编双地切换 + G/J 听辨',
        prompt: 'Current London delivery postcode: ________',
        lines: [
          {
            id: 'lpn05_1',
            speaker: 'Clerk',
            voice: 'en-GB-SoniaNeural',
            text: 'I still have your old Edinburgh address on file under E-H-3, 9-D-R. Should we courier the replacement card there?',
            zh: '系统里还存着你之前的爱丁堡旧地址，邮编 E-H-3, 9-D-R。需要把补办卡寄到那儿吗？',
            tags: [
              { phrase: 'old Edinburgh address', type: 'anchor', note: '旧地址预警信号' },
              { phrase: 'E-H-3, 9-D-R', type: 'trap', note: '爱丁堡旧邮编干扰，切勿抄进新地址栏' }
            ]
          },
          {
            id: 'lpn05_2',
            speaker: 'Caller',
            voice: 'en-GB-RyanNeural',
            text: 'No, please update that—I moved down to London last month, so my current postcode is S-W-1-4, 8-Q-J. That\'s J for Juliet at the end, not G.',
            zh: '不，麻烦更新一下——我上个月搬到伦敦了，现在邮编是 S-W-1-4, 8-Q-J。最后是 Juliet 的 J，不是 G。',
            tags: [
              { phrase: 'my current postcode is', type: 'anchor', note: '上边界开窗：新邮编正式报读' },
              { phrase: 'S-W-1-4, 8-Q-J', type: 'answer', note: '标准英国邮编格式：SW14 8QJ' }
            ]
          }
        ],
        answer: 'SW14 8QJ',
        acceptedAnswers: ['SW14 8QJ', 'SW148QJ'],
        memoryTip: '英国邮编黄金结构：前半 2–4 位（字母+数字）+ 空格 + 后半固定 3 位（1数字+2字母）！重点盯紧 G/J、B/D/P、M/N！',
        explanation: '前半句的 EH3 9DR 是旧爱丁堡邮编干扰，moved down to London 引出当前伦敦邮编 SW14 8QJ，且说话人专门点明结尾是 J for Juliet，避开 G/J 听混坑。'
      },
      {
        id: 'lp_n06',
        audioId: 'lp_n06',
        category: '数字/拼写',
        accentLabel: '英音双人对话 · UK',
        trapTag: '苏格兰姓氏 Mac/Mc + 双 L 拼写',
        prompt: 'Guest surname on booking form: ________',
        lines: [
          {
            id: 'lpn06_1',
            speaker: 'Receptionist',
            voice: 'en-GB-SoniaNeural',
            text: 'Certainly, Dr MacAllister. Let me double-check the spelling so your conference badge prints properly—is that M-C with one L?',
            zh: '好的，MacAllister 博士。我再核对一下拼写免得参会胸牌印错——是 M-C 开头、单个 L 吗？',
            tags: [
              { phrase: 'double-check the spelling', type: 'anchor', note: '专有名词拼写开窗预警' },
              { phrase: 'M-C with one L', type: 'trap', note: '前台猜错的常见拼法干扰' }
            ]
          },
          {
            id: 'lpn06_2',
            speaker: 'Guest',
            voice: 'en-GB-RyanNeural',
            text: 'Nearly everyone guesses that! It actually has an A after the M, and two L\'s—so it\'s M-A-C-A-double L-I-S-T-E-R.',
            zh: '几乎所有人都这么猜！其实 M 后面有个 A，还有两个 L——拼作 M-A-C-A-双 L-I-S-T-E-R。',
            tags: [
              { phrase: 'actually has an A after the M', type: 'anchor', note: '纠正前台猜测，锁定正确前缀 Mac' },
              { phrase: 'M-A-C-A-double L-I-S-T-E-R', type: 'answer', note: '逐字母跟写：MacAllister' }
            ]
          }
        ],
        answer: 'MacAllister',
        acceptedAnswers: ['MacAllister', 'Macallister'],
        memoryTip: '凡是说话人逐字拼读的姓氏，千万别凭脑子里的“印象拼法”抢写！听到 double + 字母立刻手写两个相同字母，绝不漏掉 Mac 里的 A！',
        explanation: '前台先用常见错拼 M-C + 单 L 设陷，客人纠正为 Mac + A + double L + I-S-T-E-R，完整拼写 MacAllister。雅思机考与纸考对大小写不扣分，但每个字母必须 100% 准确。'
      },
      {
        id: 'lp_n07',
        audioId: 'lp_n07',
        category: '数字/拼写',
        accentLabel: '英音双人对话 · UK',
        trapTag: '威尔士姓氏双组 double L + Y',
        prompt: 'Contact landlord\'s surname: ________',
        lines: [
          {
            id: 'lpn07_1',
            speaker: 'Tenant',
            voice: 'en-GB-RyanNeural',
            text: 'Sorry, I didn\'t quite catch the landlord\'s last name—could you spell that slowly for me?',
            zh: '抱歉，我没太听清房东的姓氏——能慢点替我拼一下吗？',
            tags: [
              { phrase: 'could you spell that slowly', type: 'anchor', note: '拼写请求问句，立刻提笔就位' }
            ]
          },
          {
            id: 'lpn07_2',
            speaker: 'Agent',
            voice: 'en-GB-SoniaNeural',
            text: 'Of course, it\'s a Welsh surname: Llewellyn. That\'s double L, E-W-E, double L, Y-N. Don\'t forget the first two L\'s at the very beginning.',
            zh: '当然，是个威尔士姓氏：Llewellyn。拼作双 L，E-W-E，双 L，Y-N。千万别漏掉最开头的两个 L。',
            tags: [
              { phrase: 'double L, E-W-E, double L, Y-N', type: 'answer', note: '分块跟写：LL + EWE + LL + YN = Llewellyn' },
              { phrase: 'first two L\'s', type: 'anchor', note: '二次确认开头双 L，防止手滑只写一个 L' }
            ]
          }
        ],
        answer: 'Llewellyn',
        acceptedAnswers: ['Llewellyn'],
        memoryTip: '遇到超长怪姓氏别慌，按说话人的停顿分块落笔：`LL` + `EWE` + `LL` + `YN`！尤其听到 double L 放句首时别犹豫，真有词用两个 L 开头！',
        explanation: 'Llewellyn 是剑桥听力高频“魔鬼威尔士姓氏”代表：两处 double L 且尾音为 YN（容易误写成 IN）。跟紧停顿分四段写下即可零失误。'
      },
      {
        id: 'lp_n08',
        audioId: 'lp_n08',
        category: '数字/拼写',
        accentLabel: '英音双人对话 · UK',
        trapTag: 'double / oh 连报 + 末位自我修正',
        prompt: 'Emergency mobile number: ________',
        lines: [
          {
            id: 'lpn08_1',
            speaker: 'Officer',
            voice: 'en-GB-SoniaNeural',
            text: 'Finally, what\'s the best mobile number to reach you on if the delivery van arrives early?',
            zh: '最后，如果送货车提前到了，打哪个手机号码最容易联系到您？',
            tags: [
              { phrase: 'best mobile number', type: 'anchor', note: '手机号码上边界开窗' }
            ]
          },
          {
            id: 'lpn08_2',
            speaker: 'Caller',
            voice: 'en-GB-RyanNeural',
            text: 'Right, that\'s oh double seven, double eight, double three nine, four oh eight—oh hang on, that was my work handset! My personal mobile ends in four oh two.',
            zh: '好，是 0-7-7-8-8-3-3-9-4-0-8——哦等等，那是我工作手机！我私人手机尾号是 4-0-2。',
            tags: [
              { phrase: 'oh double seven, double eight, double three nine', type: 'answer', note: '前 8 位：07788 339（oh = 0，连读三个 double）' },
              { phrase: 'four oh eight', type: 'trap', note: '工作手机错误尾号，马上被推翻' },
              { phrase: 'oh hang on', type: 'anchor', note: '尾号修正信号！' },
              { phrase: 'four oh two', type: 'answer', note: '最终正确尾号：402，合起来 07788 339 402' }
            ]
          }
        ],
        answer: '07788 339 402',
        acceptedAnswers: ['07788 339 402', '07788339402', '07788 339402'],
        memoryTip: '英国手机号固定 11 位且 07 开头！听到 oh 直接写 0，听到 double 紧盯后面数字连写两遍；写完末三位后多停 2 秒防 tail-end 改号！',
        explanation: '整段连续叠加了 3 处 double（77、88、33）与 2 处 oh（0），还在最后三位用 oh hang on 把 408 改成 402。全部拼合即 07788 339 402（共 11 位）。'
      },
      {
        id: 'lp_n09',
        audioId: 'lp_n09',
        category: '数字/拼写',
        accentLabel: '英音双人对话 · UK',
        trapTag: '小数价格 £18.40 vs £80.14',
        prompt: 'Single off-peak return train ticket: £________',
        lines: [
          {
            id: 'lpn09_1',
            speaker: 'Passenger',
            voice: 'en-GB-RyanNeural',
            text: 'Morning! The website quoted me eighty pounds fourteen for the train to Bath, which seemed huge for just one person.',
            zh: '早安！网站给我报去巴斯的火车票是 80.14 英镑，一个人坐感觉也太贵了。',
            tags: [
              { phrase: 'eighty pounds fourteen', type: 'trap', note: '£80.14 为多人套票高价干扰，与 £18.40 形成镜像数字陷阱' }
            ]
          },
          {
            id: 'lpn09_2',
            speaker: 'Clerk',
            voice: 'en-GB-SoniaNeural',
            text: 'Aha, you accidentally clicked the four-person family bundle! A single off-peak return ticket is only eighteen pounds forty.',
            zh: '啊哈，您不小心点到四人家庭套票啦！单人非高峰往返票只要 18.40 英镑。',
            tags: [
              { phrase: 'single off-peak return ticket', type: 'anchor', note: '精准命中题干单人非高峰往返票' },
              { phrase: 'eighteen pounds forty', type: 'answer', note: '重音 eigh-TEEN + FOR-ty = 18.40' }
            ]
          }
        ],
        answer: '18.40',
        acceptedAnswers: ['18.40', '£18.40'],
        memoryTip: '英式报价常省掉 pence：eighteen pounds forty = £18.40，千万别写成 18.4（价格保留两位小数最规范），更别和 80.14 搞反前后重音！',
        explanation: '£80.14（eighty pounds fourteen）是误选的四人家庭套票，单人非高峰往返票为 eighteen pounds forty（18.40）。题干空格前已有 £，直接填 18.40。'
      },
      {
        id: 'lp_n10',
        audioId: 'lp_n10',
        category: '数字/拼写',
        accentLabel: '澳音双人对话 · AU',
        trapTag: '序数日期改期 2nd → 22nd',
        prompt: 'Confirmed dental check-up date: ________',
        lines: [
          {
            id: 'lpn10_1',
            speaker: 'Receptionist',
            voice: 'en-AU-NatashaNeural',
            text: 'We have a morning gap with Dr Patel on the second of November at nine thirty—would that suit your schedule?',
            zh: '帕特尔医生 11 月 2 日早上九点半有个空档——这个时间合您安排吗？',
            tags: [
              { phrase: 'second of November', type: 'trap', note: '初拟日期 2nd November，听听对方答不答应' }
            ]
          },
          {
            id: 'lpn10_2',
            speaker: 'Patient',
            voice: 'en-AU-WilliamNeural',
            text: 'Oh, I\'ll be flying back from Melbourne on the second. Could you push it back to the twenty-second of November instead? Same morning slot is ideal.',
            zh: '哦，2 号我刚好从墨尔本飞回来。能顺延到 11 月 22 日吗？同样早上时段就很完美。',
            tags: [
              { phrase: 'push it back to', type: 'anchor', note: '改期推迟信号，正式开启二号窗' },
              { phrase: 'twenty-second of November', type: 'answer', note: '听清前面的 twenty，锁定 22nd November' }
            ]
          }
        ],
        answer: '22nd November',
        acceptedAnswers: ['22nd November', '22 November', 'November 22', 'November 22nd'],
        memoryTip: '2nd / 22nd 与 3rd / 23rd 尾音几乎完全一样，耳朵必须紧抓前面的 twenty！另外日期填 22 November 或 22nd November 均得满分，绝不要漏写月份！',
        explanation: '前台先提议 2nd November，病人因出差返程用 push it back to 改约到 22nd November。雅思日期写法只要日+月完整无误（22nd November / 22 November / November 22）均可接受。'
      },
      {
        id: 'lp_n11',
        audioId: 'lp_n11',
        category: '数字/拼写',
        accentLabel: '英音双人对话 · UK',
        trapTag: 'quarter to / half past 时间换算',
        prompt: 'Confirmed ferry departure time: ________ a.m.',
        lines: [
          {
            id: 'lpn11_1',
            speaker: 'Clerk',
            voice: 'en-GB-SoniaNeural',
            text: 'Let\'s see—our mid-morning crossing at half past ten is completely sold out for vehicles, I\'m afraid.',
            zh: '我看看——上午十点半那班渡轮的车位恐怕已经全部售罄了。',
            tags: [
              { phrase: 'half past ten', type: 'trap', note: '10:30 班次已满（sold out）干扰项' }
            ]
          },
          {
            id: 'lpn11_2',
            speaker: 'Clerk',
            voice: 'en-GB-SoniaNeural',
            text: 'However, we still have three car spaces left on the early ferry leaving at quarter to eight, so I\'ve reserved that one for you.',
            zh: '不过，早班差一刻八点出发的渡轮还剩三个车位，所以我已经帮您把那班订下来了。',
            tags: [
              { phrase: 'reserved that one for you', type: 'anchor', note: '确认订票落地信号' },
              { phrase: 'quarter to eight', type: 'answer', note: '差 15 分到 8 点 = 7:45，绝不是 8:15 或 8:45！' }
            ]
          }
        ],
        answer: '7:45',
        acceptedAnswers: ['7:45', '7.45', '07:45', 'quarter to eight'],
        memoryTip: '铁律口诀：quarter TO X = 小时减 1 写 :45（quarter to eight = 7:45）；quarter PAST X = 小时不变写 :15；half PAST X = :30！',
        explanation: 'half past ten（10:30）已售罄，最终预订的是早班 quarter to eight。很多考生大脑一急直接写成 8:45 或 8:15 痛失 1 分，牢记 to = 还没到 8 点，即 7:45！'
      },
      {
        id: 'lp_n12',
        audioId: 'lp_n12',
        category: '数字/拼写',
        accentLabel: '美音双人对话 · US',
        trapTag: '字母数字混合参考号 + 0/O 区分',
        prompt: 'Booking reference code: ________',
        lines: [
          {
            id: 'lpn12_1',
            speaker: 'Agent',
            voice: 'en-US-JennyNeural',
            text: 'Your hotel reservation is confirmed—please jot down your reference code before you head to the check-in desk on Floor four.',
            zh: '您的酒店预订已确认——去四楼办理入住前台前，请记一下您的预订参考码。',
            tags: [
              { phrase: 'jot down your reference code', type: 'anchor', note: '参考码上边界开窗！' },
              { phrase: 'Floor four', type: 'trap', note: '楼层数字干扰，非参考码组成部分' }
            ]
          },
          {
            id: 'lpn12_2',
            speaker: 'Agent',
            voice: 'en-US-JennyNeural',
            text: 'It\'s B-T-R, hyphen, six-zero-nine-K. Let me repeat that slowly: B for Bravo, T for Tango, R for Romeo, then six, zero, nine, K.',
            zh: '是 B-T-R，连字符，6-0-9-K。我慢点重复一遍：Bravo 的 B，Tango 的 T，Romeo 的 R，然后 6、0、9、K。',
            tags: [
              { phrase: 'B-T-R, hyphen, six-zero-nine-K', type: 'answer', note: '完整参考码 BTR-609K（连字符可写可省，字母数字零误差）' }
            ]
          }
        ],
        answer: 'BTR-609K',
        acceptedAnswers: ['BTR-609K', 'BTR609K', 'BTR 609K'],
        memoryTip: '混合代码三大易混组合：B/P/D/T、A/H/K、0/O！听到 hyphen/dash 就画短横线，听到 repeat 时趁机逐位核对，尤其盯紧末尾单字母 K！',
        explanation: '先排除干扰楼层 Floor 4，紧接着按字母组（B-T-R）+ 数字组（6-0-9）+ 尾字母（K）三段落笔，准确写出 BTR-609K。'
      }
    ],

    /* -------------------- 1B. Part 4 高频失分学术词拼写 (12题) -------------------- */
    academicSpelling: [
      {
        id: 'lp_s01',
        audioId: 'lp_s01',
        category: '高频难拼词',
        accentLabel: '英音独白 · UK',
        trapTag: '双 c 双 m 漏写重灾区',
        prompt: 'High rent forced many seasonal workers to live in shared ________ far from the harbour.',
        lines: [
          {
            id: 'lps01_1',
            speaker: 'Lecturer',
            voice: 'en-GB-SoniaNeural',
            text: 'Turning now to the social impact of rapid port expansion in the 1880s, wages rose slightly, yet housing lagged far behind.',
            zh: '现在转向 1880 年代港口快速扩张的社会影响：工资略有上涨，但住房建设远远滞后。',
            tags: [
              { phrase: 'Turning now to', type: 'anchor', note: 'Part 4 路标换段，引出住房话题' },
              { phrase: 'housing lagged far behind', type: 'anchor', note: '上边界语义铺垫：马上掉出住宿核心词' }
            ]
          },
          {
            id: 'lps01_2',
            speaker: 'Lecturer',
            voice: 'en-GB-SoniaNeural',
            text: 'Because dockside rents tripled within five years, many seasonal labourers had no choice but to squeeze into shared accommodation miles from the harbour.',
            zh: '由于码头租金五年内翻了三倍，许多季节工别无选择，只能挤进离海港数英里远的合租住宿里。',
            tags: [
              { phrase: 'shared', type: 'anchor', note: '空前原词锚点落地！' },
              { phrase: 'accommodation', type: 'answer', note: '剑雅拼写第一杀手：双 c 双 m + 不可数不加 s！' }
            ]
          }
        ],
        answer: 'accommodation',
        acceptedAnswers: ['accommodation'],
        memoryTip: 'ac-com-mo-da-tion：双 c 双 m，“双人间配双床”，而且雅思里它是不可数名词，千万别画蛇添足加 s！',
        explanation: '高频词 accommodation 每年坑掉无数 7 分考生，最常见错拼是少写一个 c（acommodation）或少写一个 m（accomodation），且在英式英语中不加复数 s。'
      },
      {
        id: 'lp_s02',
        audioId: 'lp_s02',
        category: '高频难拼词',
        accentLabel: '澳音独白 · AU',
        trapTag: '不发音字母 n 吞音陷阱',
        prompt: 'The coral reef needs a stable marine ________ to recover after bleaching.',
        lines: [
          {
            id: 'lps02_1',
            speaker: 'Lecturer',
            voice: 'en-AU-WilliamNeural',
            text: 'Marine biologists have tracked dozens of bleached reefs across northern Queensland over the past two decades.',
            zh: '海洋生物学家在过去二十年里追踪了昆士兰北部数十处白化珊瑚礁。',
            tags: [
              { phrase: 'bleached reefs', type: 'anchor', note: '背景巡航，锁定珊瑚白化恢复话题' }
            ]
          },
          {
            id: 'lps02_2',
            speaker: 'Lecturer',
            voice: 'en-AU-WilliamNeural',
            text: 'Their findings show that regrowth depends less on artificial seeding and far more on maintaining a stable marine environment free from agricultural runoff.',
            zh: '他们的研究表明，珊瑚再生与其靠人工播种，不如维持一个不受农业径流污染的稳定海洋环境。',
            tags: [
              { phrase: 'artificial seeding', type: 'trap', note: 'depends less on 次要对比干扰' },
              { phrase: 'stable marine', type: 'anchor', note: '空前双词原词夹心锚点！' },
              { phrase: 'environment', type: 'answer', note: '别漏写中间的 n：en-vi-ron-ment！' }
            ]
          }
        ],
        answer: 'environment',
        acceptedAnswers: ['environment'],
        memoryTip: 'en-vi-ron-ment：口语里 r 后面的 n 几乎不发音，记“环境中间有钢铁 iron”→ env + iron + ment，一辈子不会再写成 enviroment！',
        explanation: '快读语流中 environment 听起来极像 en-vi-ro-ment，导致考生漏掉 n 直接丢分。拆成 env + iron + ment 检查一遍就能 100% 避坑。'
      },
      {
        id: 'lp_s03',
        audioId: 'lp_s03',
        category: '高频难拼词',
        accentLabel: '英音独白 · UK',
        trapTag: '动词变名词元音缩变（maintain → maintenance）',
        prompt: 'Several historic bridges closed due to rising costs of routine ________.',
        lines: [
          {
            id: 'lps03_1',
            speaker: 'Lecturer',
            voice: 'en-GB-RyanNeural',
            text: 'Building a cast-iron suspension bridge was only the first financial hurdle for Victorian town councils.',
            zh: '建造一座铸铁悬索桥只是维多利亚时代市政厅面临的第一道资金门槛。',
            tags: [
              { phrase: 'only the first financial hurdle', type: 'anchor', note: '引出更花钱的后续运营成本' }
            ]
          },
          {
            id: 'lps03_2',
            speaker: 'Lecturer',
            voice: 'en-GB-RyanNeural',
            text: 'Within twenty years, several historic crossings had to shut because towns could no longer afford the mounting bill for routine maintenance.',
            zh: '不到二十年，好几座历史桥梁被迫关闭，因为城镇再也承担不起不断攀升的日常维护账单。',
            tags: [
              { phrase: 'routine', type: 'anchor', note: '空前形容词原词落地！' },
              { phrase: 'maintenance', type: 'answer', note: '中间是 ten 不是 tain：main-ten-ance！' }
            ]
          }
        ],
        answer: 'maintenance',
        acceptedAnswers: ['maintenance'],
        memoryTip: '千万别照着动词 maintain 硬拼成 maintainance！记住口诀：“主要靠十块钱来维护”→ main + ten + ance！',
        explanation: '80% 拼错 maintenance 的同学都是因为顺手写成了 maintainance。把中间音节死锁成数字 ten（main-ten-ance），考场秒查零出错。'
      },
      {
        id: 'lp_s04',
        audioId: 'lp_s04',
        category: '高频难拼词',
        accentLabel: '澳音独白 · AU',
        trapTag: '法语借词双 n + -aire 结尾',
        prompt: 'Before the interviews began, every commuter completed a brief online ________.',
        lines: [
          {
            id: 'lps04_1',
            speaker: 'Lecturer',
            voice: 'en-AU-NatashaNeural',
            text: 'Moving on to research methodology, our transport team wanted both quantitative figures and personal stories from daily train users.',
            zh: '接下来谈研究方法，我们交通团队希望同时收集日常火车通勤者的量化数据与亲身经历。',
            tags: [
              { phrase: 'Moving on to research methodology', type: 'anchor', note: 'Part 4 研究方法小标题开窗路标' }
            ]
          },
          {
            id: 'lps04_2',
            speaker: 'Lecturer',
            voice: 'en-AU-NatashaNeural',
            text: 'Before any face-to-face interviews took place, each commuter filled in a brief online questionnaire covering ticket habits and punctuality.',
            zh: '在开展面对面访谈之前，每位通勤者先填写了一份简短的线上调查问卷，涵盖购票习惯与准点率。',
            tags: [
              { phrase: 'brief online', type: 'anchor', note: '空前双词原词精准开窗！' },
              { phrase: 'questionnaire', type: 'answer', note: 'question + n + aire，双 n 结尾 e 不可省！' }
            ]
          }
        ],
        answer: 'questionnaire',
        acceptedAnswers: ['questionnaire'],
        memoryTip: 'question + n + air + e：记住“问卷要问两遍，所以双 n，再配个带 e 的空气 aire”！绝对别写成 questionaire！',
        explanation: 'questionnaire 是 Part 3/4 调研类话题常客，漏写第二个 n 或结尾 e 是最高频扣分点。按 question + n + aire 三段拼读即刻牢记。'
      },
      {
        id: 'lp_s05',
        audioId: 'lp_s05',
        category: '高频难拼词',
        accentLabel: '英音独白 · UK',
        trapTag: '古希腊词根 arch-ae-ology 难拼组合',
        prompt: 'Satellite infrared scans have transformed the modern field of ________.',
        lines: [
          {
            id: 'lps05_1',
            speaker: 'Lecturer',
            voice: 'en-GB-SoniaNeural',
            text: 'For over a century, finding buried settlements meant digging test trenches by hand across vast river valleys.',
            zh: '一个多世纪以来，寻找埋藏聚落意味着必须在广阔河谷里手工挖掘探沟。',
            tags: [
              { phrase: 'finding buried settlements', type: 'anchor', note: '考古背景铺垫，等待现代技术转折' }
            ]
          },
          {
            id: 'lps05_2',
            speaker: 'Lecturer',
            voice: 'en-GB-SoniaNeural',
            text: 'Over the past decade, however, high-resolution satellite infrared imagery has completely reshaped the modern discipline of archaeology.',
            zh: '然而在过去十年里，高分辨率卫星红外影像彻底重塑了现代考古学这一学科。',
            tags: [
              { phrase: 'modern discipline of', type: 'anchor', note: 'discipline 同义替换题干 field' },
              { phrase: 'archaeology', type: 'answer', note: 'arch + ae + ology（英式标准，美式 archeology 亦接受）' }
            ]
          }
        ],
        answer: 'archaeology',
        acceptedAnswers: ['archaeology', 'archeology'],
        memoryTip: '分三段背：arch（拱门）+ ae（英式古词标配，像 encyclopaedia）+ ology（学科）！别把 ch 漏掉 h 或把 ae 颠倒成 ea！',
        explanation: '题干用 field 替换录音中的 discipline，答案 archaeology 中间的 ch 和 ae 最易拼错；雅思官方对英式 archaeology 与美式 archeology 均判正确，但牢记 arch-ae-ology 最保险。'
      },
      {
        id: 'lp_s06',
        audioId: 'lp_s06',
        category: '高频难拼词',
        accentLabel: '美音独白 · US',
        trapTag: '三组双写字母（mm / tt / ee）',
        prompt: 'All proposals for park sculptures must be reviewed by a local ________.',
        lines: [
          {
            id: 'lps06_1',
            speaker: 'Lecturer',
            voice: 'en-US-GuyNeural',
            text: 'Public art installations often spark lively debates over taste, safety, and long-term upkeep.',
            zh: '公共艺术装置往往会引发关于审美、安全与长期维护的热烈讨论。',
            tags: [
              { phrase: 'Public art installations', type: 'anchor', note: '对应题干 park sculptures 背景' }
            ]
          },
          {
            id: 'lps06_2',
            speaker: 'Lecturer',
            voice: 'en-US-GuyNeural',
            text: 'To keep the selection fair, every sculpture proposal must first be approved by an independent local committee made up of residents and artists.',
            zh: '为了保证遴选公平，每份雕塑方案都必须先经由居民与艺术家组成的本地独立委员会审批。',
            tags: [
              { phrase: 'must first be approved by', type: 'anchor', note: '被动语态对应题干 must be reviewed by' },
              { phrase: 'committee', type: 'answer', note: '三组双胞胎：mm + tt + ee！' }
            ]
          }
        ],
        answer: 'committee',
        acceptedAnswers: ['committee'],
        memoryTip: 'com-mit-tee：三组双字母一个不能少！记顺口溜：“委员会开会人人成双——双 m、双 t、双 e！”',
        explanation: 'committee 是公认的拼写雷区，写漏任意一对双字母（如 commitee / comittee）都会被判 0 分。交卷前默数“三对双字母”即可瞬间验真。'
      },
      {
        id: 'lp_s07',
        audioId: 'lp_s07',
        category: '高频难拼词',
        accentLabel: '英音独白 · UK',
        trapTag: '英音吞音陷阱 /ləˈbɒrətri/',
        prompt: 'Water samples were immediately sealed and sent to a university ________.',
        lines: [
          {
            id: 'lps07_1',
            speaker: 'Lecturer',
            voice: 'en-GB-RyanNeural',
            text: 'Field testing with handheld strips can detect acidity on the riverbank, yet microplastics require far more sensitive optical tools.',
            zh: '在河岸用手持试纸现场检测可以测出酸碱度，但微塑料需要灵敏得多的光学仪器。',
            tags: [
              { phrase: 'handheld strips', type: 'trap', note: '现场简易检测干扰，真正考点在送检地点' }
            ]
          },
          {
            id: 'lps07_2',
            speaker: 'Lecturer',
            voice: 'en-GB-RyanNeural',
            text: 'Consequently, each water sample was sealed in sterile glass and dispatched straight to a university laboratory for spectral analysis.',
            zh: '因此，每份水样都密封在无菌玻璃瓶里，直接送往大学实验室进行光谱分析。',
            tags: [
              { phrase: 'dispatched straight to a university', type: 'anchor', note: 'dispatched 替换题干 sent，university 落地开窗！' },
              { phrase: 'laboratory', type: 'answer', note: '英音读 la-BOR-uh-tree，绝不可漏拼 -ora-！' }
            ]
          }
        ],
        answer: 'laboratory',
        acceptedAnswers: ['laboratory'],
        memoryTip: '英音重音在第二音节且吞掉第二个 o，听起来像 la-BOR-tree！千万别按耳朵听到的写成 labratory，先写“劳动 labor”再加 atory！',
        explanation: '这是最典型的英音发声陷阱：美音读 LAB-ruh-tor-ee 五音节较清晰，英音读 /ləˈbɒrətri/ 缩成四音节极易漏掉第一个 o 或第二个 o。拆成 labor + atory 稳拿满分。'
      },
      {
        id: 'lp_s08',
        audioId: 'lp_s08',
        category: '高频难拼词',
        accentLabel: '澳音独白 · AU',
        trapTag: '漏写中间字母 n（govern+ment）',
        prompt: 'The pilot solar microgrid received half its funding from the national ________.',
        lines: [
          {
            id: 'lps08_1',
            speaker: 'Lecturer',
            voice: 'en-AU-WilliamNeural',
            text: 'Remote outback towns once relied almost entirely on noisy diesel generators shipped hundreds of kilometres by road.',
            zh: '偏远内陆小镇过去几乎完全依赖经公路运来数百公里的吵闹柴油发电机。',
            tags: [
              { phrase: 'noisy diesel generators', type: 'anchor', note: '历史背景巡航，等待试点微电网开窗' }
            ]
          },
          {
            id: 'lps08_2',
            speaker: 'Lecturer',
            voice: 'en-AU-WilliamNeural',
            text: 'When engineers launched the pilot solar microgrid, private investors covered fifty percent while the remaining half came directly from the national government.',
            zh: '当工程师启动太阳能微电网试点时，私人投资者承担了 50%，其余一半资金直接来自国家政府。',
            tags: [
              { phrase: 'private investors', type: 'trap', note: '另一半出资方干扰，题干空格前有 national' },
              { phrase: 'the national', type: 'anchor', note: '空前定冠词+形容词精准开窗！' },
              { phrase: 'government', type: 'answer', note: '先写 govern 再接 ment，切勿漏掉中间 n！' }
            ]
          }
        ],
        answer: 'government',
        acceptedAnswers: ['government'],
        memoryTip: '快读时第一个 n 几乎完全被吞掉听成 “gover-ment”！永远先拼动词 govern（统治），再加后缀 ment！',
        explanation: '录音里先提 private investors 设陷，再由 the national 引出 government。哪怕是最熟的词，紧张时手滑写成 goverment 也是全考场最冤的失分。'
      },
      {
        id: 'lp_s09',
        audioId: 'lp_s09',
        category: '高频难拼词',
        accentLabel: '美音独白 · US',
        trapTag: '双 r 单 c 拼写雷区',
        prompt: 'Several Nordic countries added media literacy to the primary school ________.',
        lines: [
          {
            id: 'lps09_1',
            speaker: 'Lecturer',
            voice: 'en-US-JennyNeural',
            text: 'Educators across northern Europe noticed that teenagers struggled to distinguish sponsored posts from verified journalism.',
            zh: '北欧各地教育者发现，青少年很难区分广告软文与经过核实的新闻报道。',
            tags: [
              { phrase: 'distinguish sponsored posts from verified journalism', type: 'anchor', note: '引出媒介素养教育背景' }
            ]
          },
          {
            id: 'lps09_2',
            speaker: 'Lecturer',
            voice: 'en-US-JennyNeural',
            text: 'In response, education ministries embedded practical media literacy exercises directly into the national primary school curriculum.',
            zh: '作为回应，各国教育部将实用的媒介素养训练直接纳入了全国小学课程体系。',
            tags: [
              { phrase: 'primary school', type: 'anchor', note: '空前双词原词精准落地！' },
              { phrase: 'curriculum', type: 'answer', note: '双 r 单 c：cur-ric-u-lum！' }
            ]
          }
        ],
        answer: 'curriculum',
        acceptedAnswers: ['curriculum'],
        memoryTip: 'cur-ric-u-lum：双 r 单 c，别写成 curicculum！口诀：“课程表跑得快两条腿双 r，后面一个杯子单 c 加 ulum！”',
        explanation: '教育类 Part 3/4 必考词 curriculum 极易把双写放错位置（写成 curicculum 或 curiculum）。记牢前双 r、后单 c 即可稳稳落袋。'
      },
      {
        id: 'lp_s10',
        audioId: 'lp_s10',
        category: '高频难拼词',
        accentLabel: '英音独白 · UK',
        trapTag: '英音发音巨坑 /ˈʃedjuːl/',
        prompt: 'Unexpected winter storms forced harbour engineers to revise their construction ________.',
        lines: [
          {
            id: 'lps10_1',
            speaker: 'Lecturer',
            voice: 'en-GB-SoniaNeural',
            text: 'Building offshore wind foundations in the North Sea demands precise coordination between crane vessels and calm tide windows.',
            zh: '在北海建造海上风电地基，需要起重船与平静潮汐窗口之间的精密协同。',
            tags: [
              { phrase: 'precise coordination', type: 'anchor', note: '工程进度背景巡航' }
            ]
          },
          {
            id: 'lps10_2',
            speaker: 'Lecturer',
            voice: 'en-GB-SoniaNeural',
            text: 'When three severe Atlantic gales struck in January, harbour engineers had no option but to revise their entire construction schedule.',
            zh: '当一月连遭三场猛烈大西洋风暴袭击时，海港工程师别无选择，只能修订整套施工进度表。',
            tags: [
              { phrase: 'revise their entire construction', type: 'anchor', note: 'revise + construction 双锚点落地开窗！' },
              { phrase: 'schedule', type: 'answer', note: '英音发 SHED-yool，不是美音 SKED-jool！' }
            ]
          }
        ],
        answer: 'schedule',
        acceptedAnswers: ['schedule'],
        memoryTip: '英音把 schedule 念成 “SHED-yool”（带“嘘”音 /ʃ/），习惯美音的考生经常以为听到了棚屋 shed！记拼写：s-c-h + ed + ule！',
        explanation: 'schedule 是雅思听力英美发音差异最致命的单词之一：英式 /ˈʃedjuːl/ 听着像 shed-yule，必须结合 construction 语境秒反应出它是“施工时间表 schedule”！'
      },
      {
        id: 'lp_s11',
        audioId: 'lp_s11',
        category: '高频难拼词',
        accentLabel: '澳音独白 · AU',
        trapTag: '别受 fridge 误导多写 d！',
        prompt: 'Long-distance meat exports became profitable only after the arrival of mechanical ________.',
        lines: [
          {
            id: 'lps11_1',
            speaker: 'Lecturer',
            voice: 'en-AU-NatashaNeural',
            text: 'In the mid-nineteenth century, Australian sheep farms produced huge surpluses of meat that spoiled long before ships could reach London.',
            zh: '十九世纪中叶，澳大利亚牧羊场产出大量过剩肉类，但在货船抵达伦敦前早就腐败变质了。',
            tags: [
              { phrase: 'spoiled long before ships could reach London', type: 'anchor', note: '引出保鲜冷冻技术变革' }
            ]
          },
          {
            id: 'lps11_2',
            speaker: 'Lecturer',
            voice: 'en-AU-NatashaNeural',
            text: 'Transoceanic meat exports finally turned profitable in the 1880s once steamships were fitted with reliable mechanical refrigeration.',
            zh: '直到 1880 年代蒸汽船装上可靠的机械制冷设备后，跨洋肉类出口才终于实现盈利。',
            tags: [
              { phrase: 'reliable mechanical', type: 'anchor', note: '空前修饰词 mechanical 原词落地！' },
              { phrase: 'refrigeration', type: 'answer', note: '绝没有 d！re-frig-er-a-tion！' }
            ]
          }
        ],
        answer: 'refrigeration',
        acceptedAnswers: ['refrigeration'],
        memoryTip: '全拼 refrigerator / refrigeration 里根本没有字母 d！只有简称 fridge 为了保持短元音才塞了 d。记法：re + frig + er + ation！',
        explanation: '无数考生因为日常太熟悉 fridge，考场上顺手把 refrigeration 拼成 refridgeration 白白扣分！牢记正式长词绝不带 d。'
      },
      {
        id: 'lp_s12',
        audioId: 'lp_s12',
        category: '高频难拼词',
        accentLabel: '英音独白 · UK',
        trapTag: '单 t 双 r 地名拼写王',
        prompt: 'Ancient amphora jars carried olive oil across the entire ________.',
        lines: [
          {
            id: 'lps12_1',
            speaker: 'Lecturer',
            voice: 'en-GB-RyanNeural',
            text: 'Pointed clay jars called amphorae stacked tightly inside wooden cargo holds like giant honeycomb cells.',
            zh: '名为双耳尖底瓮的陶罐像巨大蜂巢一样紧紧码放在木质货舱里。',
            tags: [
              { phrase: 'Pointed clay jars called amphorae', type: 'anchor', note: '对应题干 Ancient amphora jars' }
            ]
          },
          {
            id: 'lps12_2',
            speaker: 'Lecturer',
            voice: 'en-GB-RyanNeural',
            text: 'Shipwreck surveys confirm that merchants shipped millions of litres of Spanish olive oil right across the Mediterranean.',
            zh: '沉船调查证实，商人们曾将数百万升西班牙橄榄油运往整个地中海沿岸。',
            tags: [
              { phrase: 'olive oil right across the', type: 'anchor', note: '空前介词短语 across the 精准落地！' },
              { phrase: 'Mediterranean', type: 'answer', note: '单 t 双 r + 结尾 -ean：Med-i-ter-ra-ne-an！' }
            ]
          }
        ],
        answer: 'Mediterranean',
        acceptedAnswers: ['Mediterranean', 'mediterranean'],
        memoryTip: '拆词根秒记：medi（中间）+ terra（土地，双 r！）+ nean（结尾 -ean 像 ocean）！口诀：“地中海一艘船单 t，两道浪双 r，结尾 -ean 像大海 ocean！”',
        explanation: 'Mediterranean 是剑雅历史/生态/地理高频地名，极易错写成 Mediteranean（漏 r）或 Meditteranean（多 t）。按拉丁词根 medi + terra（双 r）+ nean 拆分一击必中。'
      }
    ],

    /* -------------------- 1C. 连读吞音复数 -s 急救营 (12题) -------------------- */
    pluralRescue: [
      {
        id: 'lp_p01',
        audioId: 'lp_p01',
        category: '连读吞音复数急救',
        accentLabel: '英音独白 · UK',
        trapTag: 'insects in 尾音 /s/ 连读弱化',
        prompt: 'Canopy nets revealed that several rare ________ are thriving high above the forest floor.',
        grammarClue: '空前 several + 空后复数动词 are 双重锁定！就算 insects in 连读听轻了 /s/，语法 100% 强制加 -s！',
        lines: [
          {
            id: 'lpp01_1',
            speaker: 'Lecturer',
            voice: 'en-GB-SoniaNeural',
            text: 'For decades, rainforest surveys focused only on ground traps, overlooking life thirty metres overhead.',
            zh: '几十年来，雨林调查只盯着地面陷阱，忽略了三十米高空树冠里的生命。',
            tags: [
              { phrase: 'ground traps', type: 'trap', note: '过去旧调查方式背景巡航' }
            ]
          },
          {
            id: 'lpp01_2',
            speaker: 'Lecturer',
            voice: 'en-GB-SoniaNeural',
            text: 'When our team hoisted fine canopy nets, we discovered several rare insects in the upper branches that had never been catalogued before.',
            zh: '当我们团队升起细密树冠网时，在上层枝干里发现了好几种从未被编目过的稀有昆虫。',
            tags: [
              { phrase: 'several rare', type: 'anchor', note: '复数量词 several + rare 原词开窗！' },
              { phrase: 'insects in', type: 'answer', note: '尾音 /s/ 连读滑入 in，靠 several + are 语法铁律救回 insects！' }
            ]
          }
        ],
        answer: 'insects',
        acceptedAnswers: ['insects'],
        memoryTip: '连读急救法：听到 insect-sin 别急着写单数！回头扫一眼题干：several ____ are → 语法 100% 锁死复数 insects！',
        explanation: '快读语流中 insects in 里的 /ts/ 极易融进后面的元音 in，导致听起来像单数 insect；利用空前 several 与空后 are 双重语法线索，能零风险救回 -s。'
      },
      {
        id: 'lp_p02',
        audioId: 'lp_p02',
        category: '连读吞音复数急救',
        accentLabel: '英音独白 · UK',
        trapTag: 'statues stood 双 /s/ 叠音融合',
        prompt: 'Excavations showed that various ancient ________ were arranged along the temple entrance.',
        grammarClue: '空前 various + 空后复数过去式 were → 语法铁证必填复数！彻底粉碎 statues stood 的双 s 吞音！',
        lines: [
          {
            id: 'lpp02_1',
            speaker: 'Lecturer',
            voice: 'en-GB-RyanNeural',
            text: 'Visitors approaching the classical temple would first walk down a paved ceremonial avenue.',
            zh: '走近这座古典神庙的访客首先会踏上一条石砌仪式大道。',
            tags: [
              { phrase: 'ceremonial avenue', type: 'anchor', note: '神庙入口背景引入' }
            ]
          },
          {
            id: 'lpp02_2',
            speaker: 'Lecturer',
            voice: 'en-GB-RyanNeural',
            text: 'Recent excavations confirmed that various ancient statues stood along the entrance steps, each carved from pale limestone.',
            zh: '近期发掘证实，入口台阶两侧曾矗立着多尊古雕像，每一尊都由浅色石灰岩雕成。',
            tags: [
              { phrase: 'various ancient', type: 'anchor', note: '复数信号词 various + ancient 开窗！' },
              { phrase: 'statues stood', type: 'answer', note: 'statues 的 /z/ 直接并入 stood 的 /s/，靠 various + were 锁定复数 statues！' }
            ]
          }
        ],
        answer: 'statues',
        acceptedAnswers: ['statues'],
        memoryTip: '复数词尾 /s/ 或 /z/ 紧挨着 s 开头的词（statues stood）时，母语者几乎只发一次嘶音！不要赌耳朵，直接看题干 various ____ were 加 -s！',
        explanation: '同位叠音（statues stood）是剑桥 Part 4 最隐蔽的复数杀手；养成“写完名词扫一眼前后 various/were”的条件反射，立刻避坑。'
      },
      {
        id: 'lp_p03',
        audioId: 'lp_p03',
        category: '连读吞音复数急救',
        accentLabel: '澳音双人对话 · AU',
        trapTag: 'facilities are 浊音 /z/ 轻化连读',
        prompt: 'Parents noted that these local ________ are often locked during school holidays.',
        grammarClue: '空前复数指示代词 these + 空后复数动词 are → 单数 facility 直接语法报错，必填 facilities！',
        lines: [
          {
            id: 'lpp03_1',
            speaker: 'Interviewer',
            voice: 'en-AU-WilliamNeural',
            text: 'What was the main complaint raised in your community survey about youth recreation?',
            zh: '你们社区关于青少年休闲的调查里，大家反映最多的问题是什么？',
            tags: [
              { phrase: 'main complaint', type: 'anchor', note: '问答抛球开窗' }
            ]
          },
          {
            id: 'lpp03_2',
            speaker: 'Researcher',
            voice: 'en-AU-NatashaNeural',
            text: 'Nearly every parent pointed out that these local facilities are locked up throughout the school holidays, leaving teenagers nowhere to play.',
            zh: '几乎每位家长都指出，这些本地设施在学校假期期间全被锁起来，弄得青少年没地方玩。',
            tags: [
              { phrase: 'these local', type: 'anchor', note: 'these 直接预示后面必填复数名词！' },
              { phrase: 'facilities are', type: 'answer', note: '尾音 /z/ 滑入 are 极轻，靠 these + are 救回 facilities（去 y 变 ies）！' }
            ]
          }
        ],
        answer: 'facilities',
        acceptedAnswers: ['facilities'],
        memoryTip: '双重核验：先靠 these ____ are 锁定复数，再把以“辅音+y”结尾的 facility 正确变形成 facilities（千万别写成 facilitys）！',
        explanation: '录音里 facilities are 连读成 facility-zar，极易听丢复数；且 facility 变复数需去 y 改 ies，拼写与语法双管齐下才算真稳。'
      },
      {
        id: 'lp_p04',
        audioId: 'lp_p04',
        category: '连读吞音复数急救',
        accentLabel: '澳音独白 · AU',
        trapTag: 'drawbacks of 连读滑音',
        prompt: 'The engineer highlights two major ________ of installing coastal tidal turbines.',
        grammarClue: '空前明晃晃的数字 two + 形容词 major → 复数 100% 逃不掉！哪怕 drawbacks of 连读极快也绝不能漏 s！',
        lines: [
          {
            id: 'lpp04_1',
            speaker: 'Lecturer',
            voice: 'en-AU-WilliamNeural',
            text: 'Unlike wind or sunshine, ocean tides follow lunar cycles that engineers can forecast years ahead with remarkable accuracy.',
            zh: '与风力或光照不同，海洋潮汐遵循月球周期，工程师可以提前数年极其精准地预测。',
            tags: [
              { phrase: 'forecast years ahead', type: 'anchor', note: '优势铺垫，等待转折讲缺点' }
            ]
          },
          {
            id: 'lpp04_2',
            speaker: 'Lecturer',
            voice: 'en-AU-WilliamNeural',
            text: 'Nevertheless, we must weigh two major drawbacks of coastal tidal turbines: saltwater corrosion and interference with migrating fish.',
            zh: '然而，我们必须权衡近海潮汐涡轮机的两大主要缺点：海水腐蚀以及对洄游鱼类的干扰。',
            tags: [
              { phrase: 'Nevertheless', type: 'anchor', note: '转折路标，引出缺点考点' },
              { phrase: 'two major', type: 'anchor', note: '数字 two 死锁复数名词！' },
              { phrase: 'drawbacks of', type: 'answer', note: '连读成 drawback-sof，靠 two major 稳救 drawbacks！' }
            ]
          }
        ],
        answer: 'drawbacks',
        acceptedAnswers: ['drawbacks'],
        memoryTip: '数字 ≥ 2（two / three / dozens of / numerous）站在空格前，就像亮起大红灯：不加 -s 语法必死！',
        explanation: '快语速里 drawbacks of 会连读成 drawback-sof，让人误以为听到了单数 drawback + of；扫一眼空前的 two major，果断补齐复数 drawbacks。'
      },
      {
        id: 'lp_p05',
        audioId: 'lp_p05',
        category: '连读吞音复数急救',
        accentLabel: '美音独白 · US',
        trapTag: 'researchers arrived 连读轻音 /z/',
        prompt: 'Each summer, many volunteer ________ were recruited to monitor seabird nests.',
        grammarClue: '空前 many + 空后复数动词 were → 100% 复数名词 researchers，彻底免疫连读弱化！',
        lines: [
          {
            id: 'lpp05_1',
            speaker: 'Lecturer',
            voice: 'en-US-JennyNeural',
            text: 'Tracking cliff-nesting puffins across forty remote islets requires far more eyes than our small university department can spare.',
            zh: '在四十座偏远小岛上追踪崖栖海鹦，所需人手远超我们小院系能抽调的规模。',
            tags: [
              { phrase: 'far more eyes', type: 'anchor', note: '铺垫需要大量人手帮忙' }
            ]
          },
          {
            id: 'lpp05_2',
            speaker: 'Lecturer',
            voice: 'en-US-JennyNeural',
            text: 'Fortunately, every July many volunteer researchers arrived on the ferry to log chick weights and count returning nests.',
            zh: '幸运的是，每年七月都有许多志愿者研究员乘渡轮上岛，记录雏鸟体重并清点归巢数量。',
            tags: [
              { phrase: 'many volunteer', type: 'anchor', note: '复数量词 many + volunteer 原词落地！' },
              { phrase: 'researchers arrived', type: 'answer', note: '尾音 /z/ 融进 arrived 开头元音，靠 many + were 锁死 researchers！' }
            ]
          }
        ],
        answer: 'researchers',
        acceptedAnswers: ['researchers'],
        memoryTip: '复数词 + 元音开头动词（researchers arrived）会产生“跨词连读”：听感像 researcher-zarrived，千万别被拆错音节漏了 s！',
        explanation: '录音里 researchers arrived 尾音 /z/ 黏附到下一词开头，听感非常弱；但题干既有 many 又有 were，双重锁死复数 researchers。'
      },
      {
        id: 'lp_p06',
        audioId: 'lp_p06',
        category: '连读吞音复数急救',
        accentLabel: '美音独白 · US',
        trapTag: 'bottles sank 叠音吞噬',
        prompt: 'Divers salvaged numerous glass ________ from the nineteenth-century shipwreck.',
        grammarClue: '空前 numerous（大量的，只接可数名词复数！）→ 哪怕 bottles sank 吞掉 /z/，语法直接锁死 bottles！',
        lines: [
          {
            id: 'lpp06_1',
            speaker: 'Lecturer',
            voice: 'en-US-GuyNeural',
            text: 'Most wooden crates rot away within a decade on the ocean floor, leaving few clues about everyday shipboard diets.',
            zh: '大多数木箱在海底十年内就会腐烂殆尽，几乎留不下船上日常饮食的线索。',
            tags: [
              { phrase: 'wooden crates', type: 'trap', note: '已腐烂消失的木箱干扰项' }
            ]
          },
          {
            id: 'lpp06_2',
            speaker: 'Lecturer',
            voice: 'en-US-GuyNeural',
            text: 'In this wreck, however, numerous glass bottles sank straight into thick silt, preserving original ginger beer labels intact.',
            zh: '然而在这艘沉船里，大量玻璃瓶直接沉进了厚淤泥中，连原本的姜汁啤酒标签都完好保存了下来。',
            tags: [
              { phrase: 'numerous glass', type: 'anchor', note: 'numerous = 必接复数铁证！' },
              { phrase: 'bottles sank', type: 'answer', note: '/z/ + /s/ 同位融合，靠 numerous 秒救复数 bottles！' }
            ]
          }
        ],
        answer: 'bottles',
        acceptedAnswers: ['bottles'],
        memoryTip: '记住雅思 4 个“必接复数”高频修饰词：several / various / numerous / countless——见一个就立刻给名词穿好 -s 铠甲！',
        explanation: 'bottles sank 的词尾 /z/ 被紧随其后的清辅音 /s/ 完全同化吞掉；但空前 numerous 只修饰可数名词复数，零犹豫写 bottles。'
      },
      {
        id: 'lp_p07',
        audioId: 'lp_p07',
        category: '连读吞音复数急救',
        accentLabel: '英音独白 · UK',
        trapTag: 'vitamins and 连读 + 零冠词判断',
        prompt: 'Gentle cold pressing preserves essential ________ that are destroyed by boiling.',
        grammarClue: '空前无冠词 a/an，空后定语从句用复数谓语 are → 可数名词绝不能裸奔单数，必填 vitamins！',
        lines: [
          {
            id: 'lpp07_1',
            speaker: 'Lecturer',
            voice: 'en-GB-SoniaNeural',
            text: 'Traditional pasteurisation heats fruit juice rapidly to kill microbes and extend shelf life across warm climates.',
            zh: '传统巴氏杀菌法通过快速加热果汁来杀灭微生物并延长在炎热气候下的保质期。',
            tags: [
              { phrase: 'Traditional pasteurisation', type: 'anchor', note: '传统高温杀菌背景对比' }
            ]
          },
          {
            id: 'lpp07_2',
            speaker: 'Lecturer',
            voice: 'en-GB-SoniaNeural',
            text: 'By contrast, gentle cold pressing preserves essential vitamins and enzymes that are quickly broken down during boiling.',
            zh: '相比之下，温和冷压工艺能保留那些在煮沸过程中会迅速分解的必需维生素与酶类。',
            tags: [
              { phrase: 'preserves essential', type: 'anchor', note: '空前双词原词落地！' },
              { phrase: 'vitamins and', type: 'answer', note: '连读成 vitamin-zand，靠零冠词 + that are 锁死复数 vitamins！' }
            ]
          }
        ],
        answer: 'vitamins',
        acceptedAnswers: ['vitamins'],
        memoryTip: '黄金语法盾：英文里可数名词单数不能“裸奔”（前面必须有 a/an/the/my）！看到 `essential ____ that are` 既无冠词又配 are，100% 是复数！',
        explanation: 'vitamins and 在快读中听像 vitamin-zan，且英音里 vitamin 首音节读短 /ɪ/（不同于美音长 /aɪ/）；同时结合无冠词与 that are 双重语法确认复数 vitamins。'
      },
      {
        id: 'lp_p08',
        audioId: 'lp_p08',
        category: '连读吞音复数急救',
        accentLabel: '英音双人对话 · UK',
        trapTag: 'instruments on 辅音簇 -ts 吞音',
        prompt: 'Library members may borrow different musical ________ for up to two weeks.',
        grammarClue: '空前 different（多种不同的，无冠词 a！）→ 可数名词必用复数 instruments！',
        lines: [
          {
            id: 'lpp08_1',
            speaker: 'Visitor',
            voice: 'en-GB-SoniaNeural',
            text: 'I heard your public library isn\'t just lending novels anymore—what else can cardholders take home?',
            zh: '听说你们公共图书馆现在不只外借小说了——持卡人还能借什么回家？',
            tags: [
              { phrase: 'what else can cardholders take home?', type: 'anchor', note: '问句抛球开窗：切入外借物品' }
            ]
          },
          {
            id: 'lpp08_2',
            speaker: 'Librarian',
            voice: 'en-GB-RyanNeural',
            text: 'Quite a lot actually! Members can try out different musical instruments on a fortnightly loan, from ukuleles to digital keyboards.',
            zh: '可借的东西真不少！会员可以每两周一次借用不同的乐器体验，从尤克里里到电子琴都有。',
            tags: [
              { phrase: 'different musical', type: 'anchor', note: '空前原词锚点 + different 复数提示！' },
              { phrase: 'instruments on', type: 'answer', note: '-nts 辅音群接元音 on 尾音极轻，靠 different（无冠词）救回 instruments！' }
            ]
          }
        ],
        answer: 'instruments',
        acceptedAnswers: ['instruments'],
        memoryTip: '以 -nt 结尾的名词加 s（instruments / experiments / students / elements）遇到元音连读最爱吞 t 或 s！看到空前无 a 的 different，果断补 -s！',
        explanation: 'different + 可数名词前若没有 a，必然要求复数；此外录音里 fortnightly loan 同义替换题干的 two weeks，进一步确认锁定 instruments。'
      },
      {
        id: 'lp_p09',
        audioId: 'lp_p09',
        category: '连读吞音复数急救',
        accentLabel: '澳音独白 · AU',
        trapTag: 'bridges span 叠音 -es 模糊',
        prompt: 'Walkers cross three wooden ________ along the wetland boardwalk.',
        grammarClue: '空前明写数字 three + 形容词 wooden → 必加复数 -s，写成 bridge 直接 0 分！',
        lines: [
          {
            id: 'lpp09_1',
            speaker: 'Guide',
            voice: 'en-AU-NatashaNeural',
            text: 'Welcome to the Estuary Nature Loop—the full trail takes around forty minutes at an easy pace and stays completely flat.',
            zh: '欢迎来到河口自然环道——全程轻松步行约 40 分钟，路面完全平坦。',
            tags: [
              { phrase: 'Estuary Nature Loop', type: 'anchor', note: 'Part 2 导览开场巡航' }
            ]
          },
          {
            id: 'lpp09_2',
            speaker: 'Guide',
            voice: 'en-AU-NatashaNeural',
            text: 'Along the wetland boardwalk, three wooden bridges span the shallow creeks, giving you a clear view of nesting herons.',
            zh: '沿着湿地木栈道，有三座木桥跨越浅溪，让您可以清楚地看到筑巢的苍鹭。',
            tags: [
              { phrase: 'three wooden', type: 'anchor', note: '数字 three 死锁复数！' },
              { phrase: 'bridges span', type: 'answer', note: 'bridges 尾音 /ɪz/ 撞上 span 的 /s/ 糊在一起，靠 three 稳保 bridges！' }
            ]
          }
        ],
        answer: 'bridges',
        acceptedAnswers: ['bridges'],
        memoryTip: '以 -ge / -ce / -se 结尾的名词加 s 读 /ɪz/，后面再跟 s 开头动词（bridges span / stages start）会听着像桥面粘一起！有 three 在前，绝不漏 s！',
        explanation: 'Part 2 导览语速偏轻快，bridges span 的 /z/ 与 /s/ 几乎合并；提前圈好空前的 three 就能在听音瞬间自动补全复数 bridges。'
      },
      {
        id: 'lp_p10',
        audioId: 'lp_p10',
        category: '连读吞音复数急救',
        accentLabel: '澳音独白 · AU',
        trapTag: 'cyclists often 魔鬼辅音簇 -sts',
        prompt: 'Smart junction sensors detect when urban ________ are approaching in heavy rain.',
        grammarClue: '空前无冠词，空后复数进行时 are approaching → 100% 锁死复数 cyclists！',
        lines: [
          {
            id: 'lpp10_1',
            speaker: 'Lecturer',
            voice: 'en-AU-WilliamNeural',
            text: 'Traditional traffic lights rely on metal wire loops buried under tarmac that rarely register lightweight aluminium frames.',
            zh: '传统红绿灯依赖埋在柏油下的金属感应线圈，但它们很少能识别轻质铝合金车架。',
            tags: [
              { phrase: 'metal wire loops', type: 'anchor', note: '旧传感器缺陷背景铺垫' }
            ]
          },
          {
            id: 'lpp10_2',
            speaker: 'Lecturer',
            voice: 'en-AU-WilliamNeural',
            text: 'By upgrading to thermal radar, smart junctions can spot when urban cyclists often slow down in heavy rain and hold the green light longer.',
            zh: '升级为热成像雷达后，智能路口能识别城市骑行者在大雨中减速的时刻，并延长绿灯时间。',
            tags: [
              { phrase: 'urban', type: 'anchor', note: '空前形容词原词落地！' },
              { phrase: 'cyclists often', type: 'answer', note: '-sts 辅音连缀在自然语流里常简化，靠空后 are 死守复数 cyclists！' }
            ]
          }
        ],
        answer: 'cyclists',
        acceptedAnswers: ['cyclists'],
        memoryTip: '凡是以 -st 结尾的人/物复数（cyclists / tourists / scientists / forests），母语者口语常把 -sts 简读成拉长 /s/！必须靠题干动词 are/were 语法校验！',
        explanation: '-sts 是全英语最难听清复数的尾音组合之一，cyclists often 极易被写成单数 cyclist；看清题干 urban ____ are approaching，语法铁律稳救 1 分。'
      },
      {
        id: 'lp_p11',
        audioId: 'lp_p11',
        category: '连读吞音复数急救',
        accentLabel: '美音独白 · US',
        trapTag: 'wetlands act 浊辅音连读',
        prompt: 'Research confirms that most coastal ________ act as natural storm buffers.',
        grammarClue: '空前 most + 空后动词原形 act（不是 acts！）→ 主谓一致 100% 锁定复数 wetlands！',
        lines: [
          {
            id: 'lpp11_1',
            speaker: 'Lecturer',
            voice: 'en-US-JennyNeural',
            text: 'Building taller concrete seawalls often pushes wave energy sideways toward neighbouring beaches.',
            zh: '加高混凝土海堤往往会把海浪能量横向推向邻近海滩。',
            tags: [
              { phrase: 'concrete seawalls', type: 'trap', note: '人工海堤对比干扰项' }
            ]
          },
          {
            id: 'lpp11_2',
            speaker: 'Lecturer',
            voice: 'en-US-JennyNeural',
            text: 'Long-term satellite measurements show that most coastal wetlands act like giant sponges, soaking up storm surges before water reaches housing.',
            zh: '长期卫星监测表明，大多数滨海湿地就像巨大海绵，在海水涌入住宅前吸收风暴潮。',
            tags: [
              { phrase: 'most coastal', type: 'anchor', note: '空前双词原词落地！' },
              { phrase: 'wetlands act', type: 'answer', note: '连读成 wetland-zact，靠动词原形 act（非 acts）锁定复数 wetlands！' }
            ]
          }
        ],
        answer: 'wetlands',
        acceptedAnswers: ['wetlands'],
        memoryTip: '别只盯着 is/are！普通实义动词的第三人称单数同样能救命：看到后面是动词原形 act（而非 acts），主语绝不可能是单数 wetland！',
        explanation: 'wetlands act 连读极快，但题干 most coastal ____ act 的动词用的是复数原形 act，直接宣告主语必须是复数 wetlands。'
      },
      {
        id: 'lp_p12',
        audioId: 'lp_p12',
        category: '连读吞音复数急救',
        accentLabel: '美音独白 · US',
        trapTag: 'pillars support 同位 /z/+/s/ 融合',
        prompt: 'Laser scans confirmed that both stone ________ remain structurally sound.',
        grammarClue: '空前 both（两者都）+ 空后复数动词 remain（非 remains）→ 双重语法锁死复数 pillars！',
        lines: [
          {
            id: 'lpp12_1',
            speaker: 'Lecturer',
            voice: 'en-US-GuyNeural',
            text: 'After minor tremors shook the cathedral archway last autumn, conservation engineers feared hidden cracks deep inside the masonry.',
            zh: '去年秋天轻微地震摇晃大教堂拱门后，保护工程师担心石砌体深处出现了隐蔽裂缝。',
            tags: [
              { phrase: 'hidden cracks', type: 'anchor', note: '检测背景铺垫' }
            ]
          },
          {
            id: 'lpp12_2',
            speaker: 'Lecturer',
            voice: 'en-US-GuyNeural',
            text: 'Happily, three-dimensional laser scans proved that both stone pillars support the vault cleanly and remain completely sound.',
            zh: '值得庆幸的是，三维激光扫描证实两根石柱都能稳健承托拱顶，结构完全完好。',
            tags: [
              { phrase: 'both stone', type: 'anchor', note: 'both = 明确双数，必跟复数名词！' },
              { phrase: 'pillars support', type: 'answer', note: 'pillars 尾音 /z/ 撞上 support 首音 /s/ 完全融合，靠 both + remain 锁死 pillars！' }
            ]
          }
        ],
        answer: 'pillars',
        acceptedAnswers: ['pillars'],
        memoryTip: '记住“both = 2”，只要空格前出现 both，后面无论录音听起来多像单数，都必须毫不手软地加上 -s！',
        explanation: 'pillars support 发生标准同位叠音吞噬，极易漏写 s；题干里 both 与 remain 双重兜底，轻松救回复数 pillars。'
      }
    ]
  },

  /* ============================================================================
   * 2. readingScanner — 15 Timed 20-Second Rapid Scanning & Location Drills
   * ============================================================================ */
  readingScanner: [
    {
      id: 'rs01',
      topic: '海洋生物学 · Marine Biology',
      difficulty: '基础 6.5',
      targetSec: 13,
      title: 'How Deep-Sea Squid Produce Invisible Camouflage',
      questionStem: 'Which sentence explains WHY transparent deep-sea squid turn opaque red when spotlighted by predators?',
      scanAnchors: ['red / opaque（颜色词极难同替）', 'predators / spotlighted', 'WHY（因果结构 because / so that / absorbs）'],
      sentences: [
        { id: 'rs01_s1', text: 'In the ocean\'s twilight zone, between 200 and 1,000 metres beneath the surface, open water offers marine animals nowhere to hide.' },
        { id: 'rs01_s2', text: 'To escape detection against the faint blue glow filtering down from above, glass squid evolved tissues that are almost completely transparent.' },
        { id: 'rs01_s3', text: 'Only their tiny eyes and digestive glands remain visible, angled vertically to cast the smallest possible shadow.' },
        { id: 'rs01_s4', text: 'Yet transparency has a fatal weakness: when certain deep-sea dragonfish sweep the dark with bioluminescent searchlights, clear tissue scatters light and flashes like a mirror.' },
        { id: 'rs01_s5', text: 'The moment a glass squid is swept by a predator\'s blue bioluminescent beam, it rapidly expands red pigment cells so its skin turns opaque red, because red pigment absorbs blue light rather than reflecting it back.' },
        { id: 'rs01_s6', text: 'Once the threat drifts away, the squid contracts those pigment sacs within seconds and vanishes into clear glass again.' }
      ],
      targetSentenceId: 'rs01_s5',
      eyeScanPath: '先用眼睛 2 秒扫出视觉显眼词 red / opaque（颜色词几乎无法被替换！），直接跳过前 4 句背景，直锁第 5 句的 because red pigment absorbs blue light！',
      paraphraseBridge: ['spotlighted by predators', 'swept by a predator\'s blue bioluminescent beam'],
      verifyQ: {
        prompt: '精准度二级核验：根据你刚定位到的句子，玻璃乌贼变红的真正光学原理是什么？',
        options: [
          'A. 红色能反弹捕食者的蓝光让对方暂时失明',
          'B. 红色色素能吸收深海捕食者的蓝光，避免光线反射暴露位置',
          'C. 红色色素层能让乌贼在深海低温中保持体温'
        ],
        answer: 'B',
        explanation: '第 5 句明写 "because red pigment absorbs blue light rather than reflecting it back"——变红不是为了反光致盲，而是吸收蓝光避免反光！'
      }
    },
    {
      id: 'rs02',
      topic: '城市史 · Urban History',
      difficulty: '基础 6.5',
      targetSec: 12,
      title: 'Why Medieval European Streets Were Curved Rather Than Straight',
      questionStem: 'Which sentence explains a practical military or climatic advantage of winding medieval streets over straight boulevards?',
      scanAnchors: ['winding / curved', 'advantage / benefit', 'military / climatic（风/防卫等具体词）'],
      sentences: [
        { id: 'rs02_s1', text: 'Modern tourists strolling through York, Siena, or Prague often assume that medieval towns grew chaotically without any planning at all.' },
        { id: 'rs02_s2', text: 'While some alleys indeed followed ancient footpaths or property boundaries, town charters show that councils actively regulated street width and drainage.' },
        { id: 'rs02_s3', text: 'Crucially, curving lanes acted as natural windbreaks against freezing winter gales and deprived invading cavalry of clear lines of sight and charging momentum.' },
        { id: 'rs02_s4', text: 'Straight ceremonial avenues only returned to fashion during the Renaissance, when rulers sought dramatic vistas leading toward palaces and cathedrals.' },
        { id: 'rs02_s5', text: 'In the nineteenth century, Paris prefect Georges-Eugène Haussmann famously demolished hundreds of crooked quarters to carve wide boulevards.' },
        { id: 'rs02_s6', text: 'Today, urban designers ironically reintroduce gentle curves into residential roads to slow down speeding cars.' }
      ],
      targetSentenceId: 'rs02_s3',
      eyeScanPath: '眼睛忽略人名 Haussmann 和文艺复兴，直接向下扫“风/气候/军事”实体词：3 秒内在第 3 句撞见 windbreaks（防风林/挡风）和 invading cavalry（入侵骑兵），瞬间锁定！',
      paraphraseBridge: ['climatic and military advantage', 'windbreaks against freezing winter gales and deprived invading cavalry'],
      verifyQ: {
        prompt: '精准度二级核验：弯曲街道在军事上具体如何克制入侵骑兵？',
        options: [
          'A. 阻断清晰视野并削弱骑兵冲锋势头',
          'B. 让骑兵马匹在光滑石板上彻底打滑摔倒',
          'C. 利用城墙大门将骑兵直接困在广场中央'
        ],
        answer: 'A',
        explanation: '第 3 句明写 "deprived invading cavalry of clear lines of sight and charging momentum"，精准对应 A！'
      }
    },
    {
      id: 'rs03',
      topic: '神经科学 · Neuroscience',
      difficulty: '进阶 7.5',
      targetSec: 15,
      title: 'How the Brain Cleans Metabolic Waste During Deep Sleep',
      questionStem: 'Which sentence describes the physical change inside brain tissue that speeds up waste removal during deep sleep?',
      scanAnchors: ['physical change / tissue', 'deep sleep', 'speeds up / waste removal'],
      sentences: [
        { id: 'rs03_s1', text: 'For more than a century, physiologists struggled to explain how the human brain clears toxic metabolic byproducts without possessing conventional lymphatic vessels.' },
        { id: 'rs03_s2', text: 'Every other major organ relies on lymphatic drainage to sweep cellular debris into the bloodstream for disposal by the liver.' },
        { id: 'rs03_s3', text: 'Because the skull is tightly sealed and crowded with metabolically demanding neurons, waste accumulation was long linked to neurodegenerative decline.' },
        { id: 'rs03_s4', text: 'In 2012, neuroscientist Maiken Nedergaard\'s team used two-photon imaging in mice to reveal a specialised plumbing network they named the glymphatic system.' },
        { id: 'rs03_s5', text: 'During waking hours, this fluid network operates at barely a trickle because neural circuits are busy processing sensory inputs.' },
        { id: 'rs03_s6', text: 'Once slow-wave deep sleep begins, however, glial cells temporarily shrink by up to sixty percent, widening the microscopic channels between cells so cerebrospinal fluid can flush out waste proteins rapidly.' },
        { id: 'rs03_s7', text: 'Researchers are now investigating whether fragmented sleep in middle age weakens this nightly rinsing cycle.' }
      ],
      targetSentenceId: 'rs03_s6',
      eyeScanPath: '直奔 deep sleep（同替 slow-wave sleep）和物理变形词！前 4 句都在铺垫历史和命名，扫到第 6 句的 shrink by up to sixty percent + widening 立刻拍板！',
      paraphraseBridge: ['physical change inside brain tissue', 'glial cells temporarily shrink by up to sixty percent, widening the microscopic channels'],
      verifyQ: {
        prompt: '精准度二级核验：深度睡眠时，大脑内部到底发生了什么物理变化来加速排污？',
        options: [
          'A. 脑血管剧烈扩张，直接把废物泵入肝脏',
          'B. 颅骨缝隙夜间微微张开以降低脑内液压',
          'C. 神经胶质细胞暂时缩小最多 60%，拓宽细胞间隙供脑脊液冲刷废物'
        ],
        answer: 'C',
        explanation: '第 6 句明确写着胶质细胞暂时收缩（shrink by up to sixty percent），把微观通道拓宽，让脑脊液迅速冲走废弃蛋白。'
      }
    },
    {
      id: 'rs04',
      topic: '可再生能源 · Renewable Energy',
      difficulty: '基础 6.5',
      targetSec: 13,
      title: 'Why Gravity Batteries Repurpose Abandoned Mine Shafts',
      questionStem: 'Which sentence explains the main financial reason engineers favour disused mine shafts over building brand-new storage towers?',
      scanAnchors: ['financial / cost / cheap', 'disused mine shafts', 'building brand-new towers'],
      sentences: [
        { id: 'rs04_s1', text: 'As wind farms and solar arrays generate a larger share of national electricity, grid operators urgently need affordable ways to store surplus power for calm nights.' },
        { id: 'rs04_s2', text: 'Rather than spending tens of millions erecting tall steel towers from scratch, gravity-storage startups lease disused mine shafts because the deep vertical drop and grid connections are already excavated and paid for.' },
        { id: 'rs04_s3', text: 'When renewable electricity is cheap and abundant, electric winches hoist concrete blocks weighing hundreds of tonnes up to the top of the shaft.' },
        { id: 'rs04_s4', text: 'During evening demand spikes, controlled braking lowers those blocks back down, spinning generators that return over eighty percent of the stored energy.' },
        { id: 'rs04_s5', text: 'Unlike lithium-ion batteries, steel cables and stone weights suffer virtually no chemical degradation over thirty years of daily cycling.' },
        { id: 'rs04_s6', text: 'Pilot projects in former coal regions of Scotland and Finland also offer local mechanical technicians steady post-mining employment.' }
      ],
      targetSentenceId: 'rs04_s2',
      eyeScanPath: '直扫钱与建造成本词（millions / paid for / towers）！眼睛刚扫到第 2 句的 Rather than spending tens of millions erecting tall steel towers，3 秒直接命中！',
      paraphraseBridge: ['main financial reason ... over building brand-new towers', 'Rather than spending tens of millions erecting tall steel towers ... already excavated and paid for'],
      verifyQ: {
        prompt: '精准度二级核验：废弃矿井相比新建储能塔最核心的省钱原因是什么？',
        options: [
          'A. 政府对所有废弃矿井免除全部电费税款',
          'B. 矿井地下的混凝土块本来就能直接免费开采使用',
          'C. 垂直深井与电网接入设施早已挖好并付过钱，省去数千万建塔开销'
        ],
        answer: 'C',
        explanation: '第 2 句直白点出省钱原因：the deep vertical drop and grid connections are already excavated and paid for。'
      }
    },
    {
      id: 'rs05',
      topic: '语言学 · Linguistics',
      difficulty: '进阶 7.5',
      targetSec: 15,
      title: 'Silbo Gomero: The Whistled Language of the Canary Islands',
      questionStem: 'Which sentence explains HOW whistlers manage to communicate full sentences using only a small set of whistle pitches?',
      scanAnchors: ['HOW（运作机制）', 'pitches / tones / vowels', 'full sentences'],
      sentences: [
        { id: 'rs05_s1', text: 'On the mountainous island of La Gomera, steep volcanic ravines once made walking from one village to the next a gruelling half-day trek.' },
        { id: 'rs05_s2', text: 'Over centuries, shepherds developed Silbo Gomero, a whistled communication system audible up to five kilometres across open valleys.' },
        { id: 'rs05_s3', text: 'Contrary to popular tourist myths, Silbo is not a separate vocabulary of secret codes or simple herding signals.' },
        { id: 'rs05_s4', text: 'Instead, whistlers map every spoken Spanish syllable onto two distinct whistle vowels and four whistle consonants, relying on pitch contour and sharp breaks to reproduce entire spoken sentences.' },
        { id: 'rs05_s5', text: 'Listeners effortlessly disambiguate overlapping sounds by drawing on everyday conversational context, much like reading handwriting with missing dots.' },
        { id: 'rs05_s6', text: 'After road building and mobile phones nearly drove the tradition to extinction in the 1970s, regional authorities made Silbo a compulsory school subject in 1999.' },
        { id: 'rs05_s7', text: 'Neuroimaging studies later revealed that fluent whistlers process Silbo in the exact same left-hemisphere language regions used for spoken speech.' }
      ],
      targetSentenceId: 'rs05_s4',
      eyeScanPath: '题干问 HOW + 少数音高（small set of pitches）→ 扫数字和声学词！第 4 句出现 two distinct whistle vowels and four whistle consonants + pitch contour，瞬间锁死！',
      paraphraseBridge: ['communicate full sentences using only a small set of whistle pitches', 'map every spoken Spanish syllable onto two distinct whistle vowels and four whistle consonants ... reproduce entire spoken sentences'],
      verifyQ: {
        prompt: '精准度二级核验：Silbo 口哨语到底是用什么机制传递完整句子的？',
        options: [
          'A. 把西班牙语每个口语音节映射到 2 个口哨元音和 4 个口哨辅音上，借助音高走势与停顿还原整句',
          'B. 靠背诵两千个独立的牧羊人密码短语逐一对应',
          'C. 通过改变吹哨者的手指数量代表 26 个拉丁字母'
        ],
        answer: 'A',
        explanation: '第 3 句先否定了密码假说，第 4 句精准交代机制：map every spoken Spanish syllable onto two distinct whistle vowels and four whistle consonants。'
      }
    },
    {
      id: 'rs06',
      topic: '建筑学 · Architecture',
      difficulty: '高难 8.0',
      targetSec: 17,
      title: 'Why Ancient Roman Marine Concrete Grows Stronger in Seawater',
      questionStem: 'Which sentence identifies the unexpected environmental consequence of copying ancient Roman volcanic-ash formulas today?',
      scanAnchors: ['environmental consequence', 'copying ... today（现代/当今线索在段尾！）', 'volcanic-ash / emissions / carbon'],
      sentences: [
        { id: 'rs06_s1', text: 'Modern Portland cement sea walls typically begin corroding and cracking within fifty years of constant exposure to salty ocean waves.' },
        { id: 'rs06_s2', text: 'By contrast, concrete piers built by Roman engineers two millennia ago still stand intact along the Italian coast despite relentless storms.' },
        { id: 'rs06_s3', text: 'Using X-ray micro-diffraction, materials scientist Marie Jackson discovered that seawater filtering through tiny cracks actually reacts with volcanic ash and lime in Roman mortar.' },
        { id: 'rs06_s4', text: 'That chemical reaction grows interlocking microscopic crystals of aluminium tobermorite, reinforcing the pier from within rather than eroding it.' },
        { id: 'rs06_s5', text: 'Equally remarkable, Roman kilns baked limestone at roughly 900 degrees Celsius—far cooler than the 1,450 degrees required by modern cement plants.' },
        { id: 'rs06_s6', text: 'Engineers eager to build durable tidal barriers have already begun mixing synthetic volcanic powders with seawater to mimic this self-healing chemistry.' },
        { id: 'rs06_s7', text: 'Scaling up such low-temperature volcanic recipes today could slash the cement industry\'s massive carbon emissions, which currently account for nearly eight percent of global greenhouse gases.' }
      ],
      targetSentenceId: 'rs06_s7',
      eyeScanPath: '盯住两个超级路标词：today + environmental（同替 carbon emissions / greenhouse gases）！直接拉到段尾扫读，第 7 句 carbon emissions / greenhouse gases 一秒抓获！',
      paraphraseBridge: ['environmental consequence of copying ... today', 'Scaling up such low-temperature volcanic recipes today could slash ... massive carbon emissions'],
      verifyQ: {
        prompt: '精准度二级核验：当今推广古罗马低温火山灰配方，将带来什么环境影响？',
        options: [
          'A. 会加剧近海火山灰沉积并酸化海水',
          'B. 有望大幅削减目前占全球温室气体近 8% 的水泥行业碳排放',
          'C. 会因为缺少天然火山灰而消耗更多钢铁资源'
        ],
        answer: 'B',
        explanation: '第 7 句明写 "could slash the cement industry\'s massive carbon emissions, which currently account for nearly eight percent of global greenhouse gases"。'
      }
    },
    {
      id: 'rs07',
      topic: '经济学 · Economics',
      difficulty: '基础 6.5',
      targetSec: 14,
      title: 'The Jevons Paradox: Why Efficiency Can Increase Consumption',
      questionStem: 'Which sentence gives the original nineteenth-century historical example that inspired economist William Jevons\'s theory?',
      scanAnchors: ['nineteenth-century / historical example', 'William Jevons（大写人名！）', 'coal / steam / Watt'],
      sentences: [
        { id: 'rs07_s1', text: 'Common sense suggests that making engines or appliances more energy-efficient should automatically reduce a country\'s total fuel demand.' },
        { id: 'rs07_s2', text: 'Yet in 1865, English economist William Stanley Jevons startled policymakers by arguing that efficiency gains often drive resource consumption sharply upward.' },
        { id: 'rs07_s3', text: 'He pointed to James Watt\'s improved coal-fired steam engine, which used far less coal per unit of power yet made steam power so affordable that British factories installed thousands more engines, multiplying national coal use.' },
        { id: 'rs07_s4', text: 'Economists call this counter-intuitive surge the rebound effect: when energy becomes cheaper per task, businesses and households invent brand-new uses for it.' },
        { id: 'rs07_s5', text: 'Modern parallels abound—brighter, ultra-cheap LED bulbs prompted cities to illuminate bridges, parks, and billboards all night long.' },
        { id: 'rs07_s6', text: 'Consequently, climate economists advise pairing technological efficiency standards with carbon pricing so savings are not wiped out by soaring usage.' }
      ],
      targetSentenceId: 'rs07_s3',
      eyeScanPath: '先用大写词 Jevons 落脚第 2 句，注意第 2 句只提了“提出论点”，往后顺眼一扫第 3 句出现 James Watt\'s improved coal-fired steam engine，这才是真正历史例证！',
      paraphraseBridge: ['original nineteenth-century historical example', 'pointed to James Watt\'s improved coal-fired steam engine ... multiplying national coal use'],
      verifyQ: {
        prompt: '精准度二级核验：瓦特改良蒸汽机明明更省煤，为什么反而导致英国全国用煤量暴涨？',
        options: [
          'A. 因为更省煤降低了蒸汽动力的使用成本，促使工厂大量加装数千台新蒸汽机',
          'B. 因为改良后的蒸汽机只能烧更低质的褐煤，燃烧效率变差',
          'C. 因为政府立法禁止工厂使用水车，强制全面改烧煤炭'
        ],
        answer: 'A',
        explanation: '第 3 句清晰写出逻辑链：made steam power so affordable → installed thousands more engines → multiplying national coal use！'
      }
    },
    {
      id: 'rs08',
      topic: '天文学 · Astronomy',
      difficulty: '进阶 7.5',
      targetSec: 16,
      title: 'How Radio Telescopes Separate Cosmic Signals from Earthly Noise',
      questionStem: 'Which sentence reveals the surprising everyday household device that once misled Australian astronomers for over a decade?',
      scanAnchors: ['Australian（大写地名！）', 'everyday household device', 'misled / decade（时间词）'],
      sentences: [
        { id: 'rs08_s1', text: 'Signals arriving at radio observatories from distant pulsars are billions of times weaker than the transmission from a smartphone held on the Moon.' },
        { id: 'rs08_s2', text: 'To prevent local chatter from drowning out deep-space whispers, governments establish strict radio-quiet zones around major dishes where Wi-Fi routers and petrol cars are restricted.' },
        { id: 'rs08_s3', text: 'Even so, unexplained bursts of radio static periodically baffle telescope crews and spark excitement over possible new astronomical phenomena.' },
        { id: 'rs08_s4', text: 'Between 1998 and 2015, staff at Australia\'s Parkes Observatory logged mysterious millisecond pulses they nicknamed "perytons", noticing that the signals clustered strangely around lunchtime.' },
        { id: 'rs08_s5', text: 'After installing real-time interference monitors, researchers finally traced the enigmatic signals to a staff kitchen microwave oven whose door was occasionally opened a split second before the timer reached zero.' },
        { id: 'rs08_s6', text: 'Laughing at their own discovery, the team tightened kitchen etiquette and confirmed that genuine fast radio bursts still originate far beyond our galaxy.' }
      ],
      targetSentenceId: 'rs08_s5',
      eyeScanPath: '先用大写词 Australia\'s Parkes 瞬间锚定第 4 句，但第 4 句只说到现象（perytons），紧盯下一句——第 5 句蹦出 kitchen microwave oven（家用电器），直接秒杀！',
      paraphraseBridge: ['everyday household device that once misled', 'traced the enigmatic signals to a staff kitchen microwave oven'],
      verifyQ: {
        prompt: '精准度二级核验：究竟是什么具体动作导致那台家电发出干扰信号骗了天文学家十几年？',
        options: [
          'A. 员工每次同时开启两台微波炉加热金属餐盒',
          'B. 员工偶尔在倒计时归零前一瞬间提前拉开了微波炉门',
          'C. 微波炉电源线直接接在了射电望远镜的主控回路上'
        ],
        answer: 'B',
        explanation: '第 5 句明写 "whose door was occasionally opened a split second before the timer reached zero"，正是提前拉门瞬间泄漏的电磁脉冲！'
      }
    },
    {
      id: 'rs09',
      topic: '农业科学 · Agriculture',
      difficulty: '基础 6.5',
      targetSec: 13,
      title: 'Why Plant Breeders Are Returning to Wild Ancestors of Wheat',
      questionStem: 'Which sentence explains the hidden vulnerability created by decades of breeding modern wheat purely for high yields?',
      scanAnchors: ['vulnerability / risk / weakness', 'high yields', 'breeding / modern wheat'],
      sentences: [
        { id: 'rs09_s1', text: 'Modern bread wheat feeds more than a third of the global population, thanks largely to twentieth-century breeding programmes that tripled harvests per hectare.' },
        { id: 'rs09_s2', text: 'However, selecting relentlessly for uniform height and peak grain yield stripped away most of the crop\'s genetic diversity, leaving vast monocultures dangerously vulnerable to sudden rust fungi and heatwaves.' },
        { id: 'rs09_s3', text: 'By contrast, wild goat grass and ancient emmer wheat growing on rocky Anatolian hillsides still harbour thousands of hardy resistance genes.' },
        { id: 'rs09_s4', text: 'Because wild grasses shatter their seed heads easily and produce tiny grains, farmers abandoned them millennia ago.' },
        { id: 'rs09_s5', text: 'Today, geneticists at seed banks cross these rugged wild relatives with commercial wheat, using DNA markers to keep only the heat-tolerance genes while discarding brittle stalks.' },
        { id: 'rs09_s6', text: 'Early field trials in semi-arid regions of Morocco show that these hybrid lines maintain stable harvests even when spring temperatures spike by four degrees.' },
        { id: 'rs09_s7', text: 'Botanists now warn that protecting wild hillside habitats is just as urgent as expanding refrigerated seed vaults.' }
      ],
      targetSentenceId: 'rs09_s2',
      eyeScanPath: '题干核心词是 vulnerability + high yields！眼睛刚从第 1 句滑进第 2 句，However + peak grain yield + dangerously vulnerable 三个词同时亮灯，10 秒内搞定！',
      paraphraseBridge: ['hidden vulnerability created by ... breeding purely for high yields', 'selecting relentlessly for ... peak grain yield ... leaving vast monocultures dangerously vulnerable'],
      verifyQ: {
        prompt: '精准度二级核验：长期只追求高产整齐，为什么会让现代小麦变得脆弱？',
        options: [
          'A. 它剥离了大部分遗传多样性，使大面积单一作物面对锈菌与热浪毫无招架之力',
          'B. 它导致小麦根系过深，耗尽了农田全部地下水资源',
          'C. 它使小麦麦穗过于脆弱，收割前就会自动炸裂掉粒'
        ],
        answer: 'A',
        explanation: '第 2 句明确指出 stripped away most of the crop\'s genetic diversity，导致单一作物在锈菌和热浪面前极度脆弱；C 选项是第 4 句野生草的特征（张冠李戴陷阱）。'
      }
    },
    {
      id: 'rs10',
      topic: '心理学 · Psychology',
      difficulty: '高难 8.0',
      targetSec: 17,
      title: 'The Zeigarnik Effect: Why Unfinished Tasks Haunt Working Memory',
      questionStem: 'Which sentence presents the practical strategy psychologists recommend to stop unfinished work from disrupting sleep?',
      scanAnchors: ['practical strategy / recommend', 'sleep / bedtime / night', 'unfinished work'],
      sentences: [
        { id: 'rs10_s1', text: 'In the 1920s, Lithuanian psychologist Bluma Zeigarnik noticed a curious quirk in a bustling Vienna café: waiters recalled complex unpaid orders effortlessly yet forgot them seconds after bills were settled.' },
        { id: 'rs10_s2', text: 'Subsequent lab experiments confirmed that people remember interrupted puzzles nearly twice as vividly as tasks they were allowed to finish.' },
        { id: 'rs10_s3', text: 'Cognitive psychologists explain that an open goal keeps subtle mental tension active, periodically nudging working memory so the task does not slip through the cracks.' },
        { id: 'rs10_s4', text: 'While helpful during daytime errands, this automatic reminder loop turns counterproductive late at night when lingering office deadlines replay endlessly in bed.' },
        { id: 'rs10_s5', text: 'Simply telling yourself to relax rarely works, because the brain\'s executive monitor interprets vagueness as an unresolved threat.' },
        { id: 'rs10_s6', text: 'Instead, clinical studies led by Roy Baumeister show that jotting down a concrete, step-by-step plan for when and how you will finish tomorrow\'s tasks quiets the mental alarm and helps people fall asleep significantly faster.' },
        { id: 'rs10_s7', text: 'Crucially, the brain does not demand instant completion—only credible evidence that a reliable plan is safely stored.' }
      ],
      targetSentenceId: 'rs10_s6',
      eyeScanPath: '直扫“策略建议 + 睡眠”！第 4 句提了夜里失眠问题，第 5 句排除了“强行放松”，眼睛立刻跳进第 6 句 Instead ... jotting down a concrete plan ... fall asleep faster！',
      paraphraseBridge: ['practical strategy ... stop unfinished work from disrupting sleep', 'jotting down a concrete, step-by-step plan ... quiets the mental alarm and helps people fall asleep significantly faster'],
      verifyQ: {
        prompt: '精准度二级核验：根据 Baumeister 的研究，睡前做什么最能关掉大脑的“未完成提醒闹钟”？',
        options: [
          'A. 反复对自己默念“别想工作、彻底放松”',
          'B. 哪怕熬夜到凌晨也必须立刻把所有任务全部做完',
          'C. 写下明天何时、如何完成任务的具体分步计划'
        ],
        answer: 'C',
        explanation: '第 6 句明确推荐 jotting down a concrete, step-by-step plan for when and how you will finish tomorrow\'s tasks；A 在第 5 句被明确否定，B 与第 7 句矛盾。'
      }
    },
    {
      id: 'rs11',
      topic: '医学 · Medicine',
      difficulty: '进阶 7.5',
      targetSec: 15,
      title: 'Why Bacteriophages Are Returning as Precision Weapons Against Superbugs',
      questionStem: 'Which sentence highlights the key advantage bacteriophages hold over broad-spectrum chemical antibiotics regarding beneficial gut bacteria?',
      scanAnchors: ['advantage / benefit', 'broad-spectrum antibiotics', 'beneficial gut bacteria（肠道有益菌！）'],
      sentences: [
        { id: 'rs11_s1', text: 'Overuse of conventional antibiotics in hospitals and livestock farms has accelerated the spread of drug-resistant "superbugs" that survive standard treatments.' },
        { id: 'rs11_s2', text: 'Searching for alternatives, Western clinicians are revisiting bacteriophages—microscopic viruses discovered in 1917 that naturally hunt and burst bacterial cells.' },
        { id: 'rs11_s3', text: 'Although phage therapy fell out of favour in the West after penicillin arrived in the 1940s, clinics in Georgia and Poland kept refining it for decades.' },
        { id: 'rs11_s4', text: 'Unlike broad-spectrum antibiotics that wipe out helpful gut flora alongside pathogens, each phage locks onto a single bacterial strain, leaving beneficial intestinal microbes virtually untouched.' },
        { id: 'rs11_s5', text: 'That extreme specificity, however, also creates a logistical hurdle: doctors must first culture the patient\'s exact infection before matching the right phage from a library.' },
        { id: 'rs11_s6', text: 'New rapid DNA sequencing kits are now shrinking that matching time from several days down to a few hours.' }
      ],
      targetSentenceId: 'rs11_s4',
      eyeScanPath: '盯住超强特指词 gut / intestinal / broad-spectrum！前 3 句都在讲历史背景（1917、1940s、格鲁吉亚），第 4 句开头 Unlike broad-spectrum antibiotics + gut flora 瞬间亮灯！',
      paraphraseBridge: ['advantage ... regarding beneficial gut bacteria', 'Unlike broad-spectrum antibiotics that wipe out helpful gut flora ... leaving beneficial intestinal microbes virtually untouched'],
      verifyQ: {
        prompt: '精准度二级核验：相比广谱抗生素，噬菌体对肠道有益菌的核心优势是什么？',
        options: [
          'A. 它能同时顺便激活肠道有益菌快速繁殖',
          'B. 它无需匹配病菌类型就能直接口服起效',
          'C. 它只精准锁定单一目标菌株，几乎不会误伤肠道有益微生物'
        ],
        answer: 'C',
        explanation: '第 4 句明写 locks onto a single bacterial strain, leaving beneficial intestinal microbes virtually untouched；B 与第 5 句（必须先培养匹配）完全相反。'
      }
    },
    {
      id: 'rs12',
      topic: '考古学 · Archaeology',
      difficulty: '高难 8.0',
      targetSec: 18,
      title: 'Reading Carbonised Herculaneum Scrolls Without Unrolling Them',
      questionStem: 'Which sentence explains the breakthrough technological combination that finally allowed scholars to read whole passages inside the burnt scrolls?',
      scanAnchors: ['breakthrough / finally allowed', 'whole passages', 'technological combination（两种技术合体）'],
      sentences: [
        { id: 'rs12_s1', text: 'When Mount Vesuvius erupted in AD 79, a superheated pyroclastic surge instantly baked hundreds of papyrus scrolls inside a luxury villa in Herculaneum into brittle lumps resembling charcoal.' },
        { id: 'rs12_s2', text: 'Early eighteenth-century attempts to pry the charred rolls open with mechanical frames shattered dozens of priceless Greek philosophical texts into black dust.' },
        { id: 'rs12_s3', text: 'Even modern hospital CT scanners initially hit a wall because ancient carbon-based ink shared almost the exact same density as the burnt papyrus beneath it.' },
        { id: 'rs12_s4', text: 'For years, historians feared that the vast library of Epicurean treatises would remain permanently sealed.' },
        { id: 'rs12_s5', text: 'A turning point arrived when computer scientist Brent Seales began virtually "flattening" rolled-up layers in 3D software before looking for ink.' },
        { id: 'rs12_s6', text: 'Yet human eyes still could not reliably distinguish faint ink texture from burnt fibres across thousands of virtual slices.' },
        { id: 'rs12_s7', text: 'Finally, in 2023–2024, researchers paired high-energy synchrotron X-ray scans with machine-learning algorithms trained to spot microscopic crackle patterns in the ink, unlocking more than two thousand legible Greek letters for the first time.' }
      ],
      targetSentenceId: 'rs12_s7',
      eyeScanPath: '题干有 finally allowed + combination（技术组合）！先排除第 5–6 句（still could not），直接盯段尾 Finally, in 2023–2024 + paired ... with ...，100% 锁死第 7 句！',
      paraphraseBridge: ['breakthrough technological combination ... read whole passages', 'paired high-energy synchrotron X-ray scans with machine-learning algorithms ... unlocking more than two thousand legible Greek letters'],
      verifyQ: {
        prompt: '精准度二级核验：最终成功破译碳化卷轴文字的“技术组合拳”究竟是哪两项？',
        options: [
          'A. 高能同步辐射 X 光扫描 + 经训练可识别墨水微裂纹的机器学习算法',
          'B. 传统医院 CT 扫描 + 化学溶剂温和软化纸莎草',
          'C. 机械展平支架 + 红外热成像显微镜'
        ],
        answer: 'A',
        explanation: '第 7 句明确写出 paired high-energy synchrotron X-ray scans with machine-learning algorithms trained to spot microscopic crackle patterns in the ink。'
      }
    },
    {
      id: 'rs13',
      topic: '材料科学 · Materials Science',
      difficulty: '进阶 7.5',
      targetSec: 15,
      title: 'Transparent Wood: A Stronger, Better-Insulating Alternative to Glass',
      questionStem: 'Which sentence explains the chemical step that removes wood\'s natural brown colour before resin is added?',
      scanAnchors: ['chemical step', 'brown colour（颜色视觉词！）', 'before resin is added'],
      sentences: [
        { id: 'rs13_s1', text: 'Glass windows let daylight flood into modern skyscrapers, yet they shatter easily and bleed huge amounts of heating and cooling energy.' },
        { id: 'rs13_s2', text: 'Seeking a tougher glazing material, forest-product engineers have turned thin veneers of fast-growing balsa wood into translucent panels that transmit up to ninety percent of visible light.' },
        { id: 'rs13_s3', text: 'The process begins by soaking thin timber sheets in a mild bleaching bath of hydrogen peroxide and sunlight to strip out lignin—the light-absorbing polymer that gives wood its brown colour.' },
        { id: 'rs13_s4', text: 'Once the white cellulose skeleton dries, technicians infuse its hollow microscopic channels with a clear bio-based epoxy resin whose refractive index matches the wood fibres.' },
        { id: 'rs13_s5', text: 'Because the fibrous wood matrix scatters harsh glare gently while trapping tiny air pockets, transparent wood insulates up to five times better than conventional glass.' },
        { id: 'rs13_s6', text: 'Best of all, when struck by hail or debris, the composite bends and splinters slightly instead of exploding into dangerous razor-sharp shards.' }
      ],
      targetSentenceId: 'rs13_s3',
      eyeScanPath: '一秒抓死颜色词 brown colour 和先后锚点 resin（第 4 句出现 resin → 题目问的是“加树脂之前”，直接锁死紧挨前面的第 3 句）！',
      paraphraseBridge: ['removes wood\'s natural brown colour', 'strip out lignin—the light-absorbing polymer that gives wood its brown colour'],
      verifyQ: {
        prompt: '精准度二级核验：透明木头在注入树脂前，是通过去除哪种物质来消除天然棕色的？',
        options: [
          'A. 去除纤维素骨架（cellulose skeleton）',
          'B. 用温和双氧水漂白浴和阳光剥离吸光聚合物木质素（lignin）',
          'C. 通过高温碳化彻底烧除木材中的微小气孔'
        ],
        answer: 'B',
        explanation: '第 3 句明写浸泡在双氧水与阳光的温和漂白浴中，去除木质素（strip out lignin—the light-absorbing polymer that gives wood its brown colour）。'
      }
    },
    {
      id: 'rs14',
      topic: '气候科学 · Climate Science',
      difficulty: '高难 8.0',
      targetSec: 17,
      title: 'Why Thawing Arctic Permafrost Worries Global Climate Modellers',
      questionStem: 'Which sentence explains why thawing permafrost is especially dangerous as a self-reinforcing "feedback loop"?',
      scanAnchors: ['self-reinforcing / feedback loop', 'especially dangerous', 'methane / carbon / amplifies'],
      sentences: [
        { id: 'rs14_s1', text: 'Nearly a quarter of the Northern Hemisphere\'s land surface is underlain by permafrost—soil, gravel, and ice that has stayed continuously frozen for at least two consecutive years.' },
        { id: 'rs14_s2', text: 'Locked inside those frozen layers across Siberia, Alaska, and northern Canada sits roughly twice as much organic carbon as currently floats in Earth\'s entire atmosphere.' },
        { id: 'rs14_s3', text: 'Because Arctic temperatures are rising three to four times faster than the global average, roads, pipelines, and apartment blocks built on frozen ground are already buckling.' },
        { id: 'rs14_s4', text: 'Beneath the surface, dormant soil microbes awaken the moment ice lenses melt into waterlogged mud.' },
        { id: 'rs14_s5', text: 'As these microbes digest millennia-old plant roots, they release carbon dioxide and potent methane gas into the sky, trapping extra solar heat that thaws even deeper layers of permafrost in a self-amplifying warming cycle.' },
        { id: 'rs14_s6', text: 'Unlike power-station emissions, this biological carbon release cannot simply be switched off by policy once large areas cross their thaw threshold.' },
        { id: 'rs14_s7', text: 'Consequently, climatologists are deploying satellite radar and borehole sensors to narrow down how rapidly northern soils will thaw over the next fifty years.' }
      ],
      targetSentenceId: 'rs14_s5',
      eyeScanPath: '题干核心词是 self-reinforcing feedback loop（自我强化循环）！眼睛跳过地名与建筑受损（s1–s3），直扫第 5 句末尾的 self-amplifying warming cycle，精准命中！',
      paraphraseBridge: ['self-reinforcing "feedback loop"', 'trapping extra solar heat that thaws even deeper layers of permafrost in a self-amplifying warming cycle'],
      verifyQ: {
        prompt: '精准度二级核验：永久冻土融化为什么会演变成“自我强化循环”？',
        options: [
          'A. 冻土融化会露出深色岩石并直接吸收地核内部热量',
          'B. 冻土坍塌导致输油管道破裂引发森林大火',
          'C. 苏醒的微生物分解古植物根系释放二氧化碳与甲烷，锁住更多太阳热量，反过来融化更深层冻土'
        ],
        answer: 'C',
        explanation: '第 5 句完整呈现正反馈闭环：微生物释放 CO₂ 和甲烷 → 锁住额外太阳热 → 融化更深冻土 → 持续放大升温循环！'
      }
    },
    {
      id: 'rs15',
      topic: '教育学 · Education',
      difficulty: '基础 6.5',
      targetSec: 13,
      title: 'The "Retrieval Practice" Effect: Why Self-Testing Beats Re-Reading',
      questionStem: 'Which sentence explains WHY students mistakenly believe re-reading highlighted notes is more effective than self-testing?',
      scanAnchors: ['mistakenly believe / illusion', 're-reading highlighted notes', 'WHY（心理错觉原因）'],
      sentences: [
        { id: 'rs15_s1', text: 'Walk into any university library during exam week and you will see most undergraduates silently re-reading chapters covered in fluorescent highlighter.' },
        { id: 'rs15_s2', text: 'Decades of classroom experiments, however, consistently show that closing the book and actively recalling key ideas from memory produces far stronger long-term retention.' },
        { id: 'rs15_s3', text: 'Even when learners get several recall questions wrong at first, the mental effort of searching memory strengthens neural pathways once they check the answer.' },
        { id: 'rs15_s4', text: 'Yet students routinely underestimate self-testing because smoothly recognising familiar sentences during re-reading creates a deceptive "illusion of fluency", whereas struggling to recall feels frustratingly slow.' },
        { id: 'rs15_s5', text: 'In a landmark study by Henry Roediger and Jeffrey Karpicke, students who re-read a prose passage predicted they would ace a test a week later, yet were decisively outperformed by peers who took one brief recall quiz.' },
        { id: 'rs15_s6', text: 'Teachers can harness this effect effortlessly by starting every lesson with a three-minute, ungraded memory recap.' }
      ],
      targetSentenceId: 'rs15_s4',
      eyeScanPath: '盯住心理错觉词 mistakenly believe / WHY！眼睛扫过第 2–3 句讲好处，在第 4 句立刻撞上 underestimate + because + illusion of fluency，10 秒内稳锁！',
      paraphraseBridge: ['mistakenly believe re-reading ... is more effective', 'underestimate self-testing because smoothly recognising familiar sentences during re-reading creates a deceptive "illusion of fluency"'],
      verifyQ: {
        prompt: '精准度二级核验：为什么学生容易错以为“反复重读画重点”比“自我回忆检测”更管用？',
        options: [
          'A. 因为大学老师普遍禁止学生使用回忆小测验',
          'B. 因为重读熟句时的顺畅眼熟感会制造“流畅错觉”，而努力回忆时的卡顿让人误以为学得慢',
          'C. 因为重读笔记在所有短期和长期考试中得分其实都更高'
        ],
        answer: 'B',
        explanation: '第 4 句精准点破心理错觉：smoothly recognising familiar sentences 制造出 illusion of fluency（流畅错觉），让人低估看似吃力但真正高效的自我回忆测试。'
      }
    }
  ],

  /* ============================================================================
   * 3. readingMicroscope — 18 High-Precision Reading Accuracy Drills (9 + 9)
   * ============================================================================ */
  readingMicroscope: {
    /* -------------------- 3A. 隐蔽否定词极性显微镜 (9题) -------------------- */
    hiddenNegations: [
      {
        id: 'rm_n01',
        negationWord: 'little (vs a little)',
        polarityRule: 'little + 不可数名词 = 几乎没有（负号 −）；a little = 有一点（正号 +）！少一个 a，极性直接翻车！',
        passage: 'Despite three decades of costly sonar mapping, oceanographers still possess little reliable evidence linking deep-sea currents to coastal earthquake timing.',
        statement: 'Oceanographers have gathered a small but reliable body of evidence connecting deep currents with earthquake timing.',
        answer: 'FALSE',
        trapExplain: '考官把原文的 little reliable evidence（几乎没有可靠证据，负号 −）偷换成了 a small but reliable body of evidence（有一小批可靠证据，正号 +），一字之差极性彻底反转！'
      },
      {
        id: 'rm_n02',
        negationWord: 'few (vs a few)',
        polarityRule: 'few + 可数复数 = 寥寥无几、几乎没有（负号 −）；a few / several = 有几个、一些（正号 +）！',
        passage: 'After prolonged logging across the highland valley, field botanists located few surviving cedar groves capable of regenerating naturally without human planting.',
        statement: 'Field botanists discovered several cedar groves in the highland valley that can regenerate naturally on their own.',
        answer: 'FALSE',
        trapExplain: '原文用 few（几乎没有，负号 −）强调能自然再生的雪松林微乎其微，题干却偷换成 positive 语义的 several（好几个，正号 +），与原文极性直接冲突，判 FALSE！'
      },
      {
        id: 'rm_n03',
        negationWord: 'barely',
        polarityRule: 'barely = 几乎不能、勉强才（强负号 −），常与 almost unable / hardly 构成正向同替（负负得 TRUE）！',
        passage: 'Early nineteenth-century paddle steamers burned fuel so inefficiently that they could barely store enough coal to complete a nonstop Atlantic crossing.',
        statement: 'Early paddle steamers were almost unable to carry sufficient coal to cross the Atlantic without stopping.',
        answer: 'TRUE',
        trapExplain: '别一见隐蔽否定词就闭眼选 FALSE！原文 could barely store（几乎装不下，负号 −）与题干 were almost unable to carry（几乎无法携带，负号 −）极性完全一致，同替严丝合缝，判 TRUE！'
      },
      {
        id: 'rm_n04',
        negationWord: 'scarcely',
        polarityRule: 'scarcely = 几乎不、绝少（强负号 −），相当于 hardly / almost never！',
        passage: 'While medieval portolan charts recorded Mediterranean harbours in remarkable precision, they scarcely mentioned inland caravan routes or mountain passes.',
        statement: 'Medieval portolan charts devoted moderate attention to inland trade routes alongside coastal harbours.',
        answer: 'FALSE',
        trapExplain: '原文用 scarcely mentioned（几乎只字未提，负号 −）说明内陆商路被严重忽略；题干硬改写成 devoted moderate attention（给予了适度关注，正号 +），直接打脸，判 FALSE！'
      },
      {
        id: 'rm_n05',
        negationWord: 'far from',
        polarityRule: 'far from + doing/adj = 远非、非但没有（强负号 −），绝不是“差一点点/略微”！',
        passage: 'Far from sparking spontaneous collaboration among software engineers, the transition to wall-free open offices caused face-to-face conversations to plummet by seventy percent.',
        statement: 'Moving into open offices modestly boosted spontaneous face-to-face collaboration among software engineers.',
        answer: 'FALSE',
        trapExplain: '很多同学把 Far from sparking 误看成“距离激发不远/略微激发”！其实 Far from X = 绝非 X、完全相反（面对面交流反而暴跌 70%），与题干 modestly boosted 彻底背道而驰，判 FALSE！'
      },
      {
        id: 'rm_n06',
        negationWord: 'fail to',
        polarityRule: 'fail to do = 未能做到（纯否定 = did not do），常被题干改写成“问题依然存在（persisted）”！',
        passage: 'Three successive firmware patches failed to eliminate the battery drain reported by owners of the first-generation smartwatch.',
        statement: 'The battery-drain problem persisted even after three firmware updates were released.',
        answer: 'TRUE',
        trapExplain: '精准“双重匹配”！原文 failed to eliminate（没能消除）= 问题没解决，与题干 persisted（持续存在）逻辑 100% 等价，稳判 TRUE！'
      },
      {
        id: 'rm_n07',
        negationWord: 'overlook',
        polarityRule: 'overlook = 忽略、未能注意到（负号 −），绝不是“从高处俯瞰检查/仔细考虑”！',
        passage: 'Mid-century highway planners routinely overlooked how dark asphalt surfaces absorb daytime radiation and worsen deadly urban heatwaves at night.',
        statement: 'Mid-century highway planners intentionally accounted for asphalt\'s nighttime heat retention in their city blueprints.',
        answer: 'FALSE',
        trapExplain: '原文 overlook 在学术阅读里 99% 意为“忽视/漏看”（负号 −），而题干写成 intentionally accounted for（特意纳入考量，正号 +），极性完全相反，判 FALSE！'
      },
      {
        id: 'rm_n08',
        negationWord: 'reluctant to',
        polarityRule: 'reluctant to = 不情愿、勉强（意愿上的负号 −），不等于“没有能力 / 缺乏技术”！',
        passage: 'Fearing that high concrete walls would spoil sea views and hurt summer tourism, several coastal councils remain reluctant to fund permanent flood barriers.',
        statement: 'Several coastal councils lack the civil engineering expertise required to design permanent flood barriers.',
        answer: 'NOT GIVEN',
        trapExplain: '超级防惯性陷阱题！原文只说市政厅因为怕影响海景与旅游而“不愿出钱（reluctant to fund）”，根本没提他们有没有土木工程技术能力（engineering expertise）！无据可打脸，稳选 NOT GIVEN！'
      },
      {
        id: 'rm_n09',
        negationWord: 'anything but',
        polarityRule: 'anything but X = 绝非 X、根本不是 X（100% 强否定 −），千万别看成“什么都是”！',
        passage: 'Replacing Venice\'s rotting larch foundation piles beneath historic palazzos proved anything but straightforward once engineers confronted shifting lagoon silt.',
        statement: 'Engineers found replacing the wooden foundations beneath historic Venetian palazzos relatively straightforward.',
        answer: 'FALSE',
        trapExplain: 'Band 8 必考短语 anything but = 决不 / 绝非！原文 proved anything but straightforward = 一点也不轻松简单，与题干 relatively straightforward 直接矛盾，判 FALSE！'
      }
    ],

    /* -------------------- 3B. Passage 3 双胞胎选项显微对决 (9题) -------------------- */
    twinOptions: [
      {
        id: 'rm_t01',
        topic: 'Passage 3 · 认知神经科学',
        excerpt: 'Although bilingual adults occasionally take a few milliseconds longer to retrieve rare nouns in a single language, longitudinal brain-scan studies show they develop clinical symptoms of dementia an average of four years later than monolinguals. Neurologists stress, however, that speaking two languages does not physically block brain pathology; rather, it builds cognitive reserve that helps patients cope longer.',
        question: 'What do neurologists conclude about the link between bilingualism and dementia?',
        optionA: 'A. Bilingualism prevents physical dementia pathology from developing in the ageing brain.',
        optionB: 'B. Bilingualism helps ageing brains compensate for pathology, delaying visible symptoms.',
        answer: 'B',
        fatalWord: 'prevents physical ... pathology',
        microscopeDiff: [
          { dimension: '因果极性', winSide: 'compensate / delaying symptoms（代偿延缓症状）', trapSide: 'prevents physical pathology（彻底阻止病变）' },
          { dimension: '原文依据', winSide: 'develop clinical symptoms ... four years later + builds cognitive reserve', trapSide: '原文明确否定：does not physically block brain pathology' }
        ],
        explanation: 'A 选项把“建立认知储备以延缓临床症状”偷换成了“阻止大脑物理病变”，正好踩中第二句 does not physically block 的正面打脸！B 精准还原“代偿+延缓”。'
      },
      {
        id: 'rm_t02',
        topic: 'Passage 3 · 行为经济学',
        excerpt: 'When supermarkets displayed twenty-four flavours of gourmet jam instead of six, far more shoppers paused at the tasting booth—yet actual purchases dropped nearly tenfold. Behavioural economists argue that excessive choice initially draws curiosity but overwhelms buyers with fear of making a suboptimal selection.',
        question: 'According to behavioural economists, what was the main effect of offering twenty-four jam flavours?',
        optionA: 'A. It attracted higher footfall to the display while sharply depressing final sales.',
        optionB: 'B. It discouraged most shoppers from even pausing to sample the products.',
        answer: 'A',
        fatalWord: 'discouraged ... from even pausing',
        microscopeDiff: [
          { dimension: '前半段事实', winSide: 'attracted higher footfall（吸引更多人驻足）', trapSide: 'discouraged shoppers from pausing（吓跑顾客连停都不停）' },
          { dimension: '原文依据', winSide: 'far more shoppers paused ... yet actual purchases dropped nearly tenfold', trapSide: '将“不买单”偷换成“不驻足”，与 far more paused 正面矛盾' }
        ],
        explanation: '经典“前半句偷换动作”陷阱！24 种果酱确实让销量暴跌，但驻足试吃的人反而大幅增多（far more shoppers paused）。只有 A 完整匹配“引流高 + 转化惨”。'
      },
      {
        id: 'rm_t03',
        topic: 'Passage 3 · 演化生物学',
        excerpt: 'Male bowerbirds weave elaborate twig avenues decorated with blue berries and bottle caps purely to impress prospective mates, never using the structures to shelter eggs or chicks. Surprisingly, closely related species with dull brown plumage tend to construct the most intricate bowers, suggesting a trade-off between physical ornament and architectural skill.',
        question: 'What pattern did researchers observe across closely related bowerbird species?',
        optionA: 'A. Species with plainer feathers generally compensate by building more elaborate display structures.',
        optionB: 'B. Species with the brightest plumage construct the largest bowers to protect their chicks.',
        answer: 'A',
        fatalWord: 'brightest plumage / protect their chicks',
        microscopeDiff: [
          { dimension: '对比方向', winSide: 'plainer feathers → more elaborate structures（羽色朴素→建筑精巧）', trapSide: 'brightest plumage → largest bowers（完全倒置！）' },
          { dimension: '结构用途', winSide: 'display structures（求偶展示用）', trapSide: 'protect their chicks（原文明说 never using ... to shelter eggs or chicks）' }
        ],
        explanation: 'B 选项连埋两颗地雷：既把 dull brown plumage（朴素褐色羽毛）反写成 brightest，又把纯求偶展示的凉亭篡改成“护雏窝”。A 精准对应 trade-off（权衡补偿）。'
      },
      {
        id: 'rm_t04',
        topic: 'Passage 3 · 科学哲学',
        excerpt: 'Scientific journals overwhelmingly favour dramatic breakthroughs over null results, leaving hundreds of well-designed trials that find no statistically significant effect buried in researchers\' filing cabinets. Because other laboratories never learn which hypotheses failed, teams inadvertently waste millions repeating dead-end experiments.',
        question: 'Why does the writer criticise journals\' reluctance to publish null results?',
        optionA: 'A. It proves that most studies finding no significant effect were poorly designed.',
        optionB: 'B. It leads other research teams to unknowingly duplicate unproductive lines of inquiry.',
        answer: 'B',
        fatalWord: 'poorly designed',
        microscopeDiff: [
          { dimension: '实验质量评价', winSide: '聚焦“信息不公开导致重复踩坑”', trapSide: 'poorly designed（原文明说是 well-designed trials！）' },
          { dimension: '原文依据', winSide: 'inadvertently waste millions repeating dead-end experiments', trapSide: '无中生有且与 well-designed 直接冲突' }
        ],
        explanation: '原文专门用 well-designed 保护了零结果实验的严谨性，批评焦点在于不发表导致同行“不知情地重复走死胡同（unknowingly duplicate unproductive lines）”——精准锁定 B！'
      },
      {
        id: 'rm_t05',
        topic: 'Passage 3 · 环境政策',
        excerpt: 'Congestion charges in Stockholm initially sparked fierce voter opposition, with local newspapers predicting empty high streets and crippling losses for small retailers. Yet within six months of the trial reducing downtown traffic by twenty percent, public approval flipped into a solid majority, prompting residents to vote permanently in favour of the scheme.',
        question: 'What does the Stockholm example illustrate about congestion pricing?',
        optionA: 'A. Public resistance often softens once residents directly experience tangible traffic reductions.',
        optionB: 'B. Local newspapers eventually persuaded sceptical voters to endorse the charge despite worsening congestion.',
        answer: 'A',
        fatalWord: 'Local newspapers ... persuaded / worsening congestion',
        microscopeDiff: [
          { dimension: '态度逆转动因', winSide: 'directly experience tangible traffic reductions（切身体验拥堵下降 20%）', trapSide: 'newspapers persuaded（报纸原本是唱衰方，压根没劝服！）' },
          { dimension: '交通结果', winSide: 'traffic reductions（车流减少 20%）', trapSide: 'worsening congestion（事实颠倒！）' }
        ],
        explanation: 'B 选项把原本唱衰的 local newspapers 强行改成“说服者”，还把交通改善 20% 颠倒成恶化。A 准确概括了“先反对、试行见效后民意翻转”的核心逻辑。'
      },
      {
        id: 'rm_t06',
        topic: 'Passage 3 · 艺术史与鉴伪',
        excerpt: 'When modern chemical analysis revealed that a celebrated Renaissance portrait contained titanium white—a pigment first manufactured in 1921—museum curators quietly moved the canvas from the masterworks hall to a study gallery. Notably, art historians observed that viewers\' admiration evaporated overnight, even though not a single brushstroke on the painting had changed.',
        question: 'What point do art historians highlight about the portrait\'s reclassification?',
        optionA: 'A. Technical pigment tests are less trustworthy than curators\' visual inspection of brushstrokes.',
        optionB: 'B. Audiences\' aesthetic appreciation relies heavily on perceived authenticity rather than visual qualities alone.',
        answer: 'B',
        fatalWord: 'less trustworthy',
        microscopeDiff: [
          { dimension: '核心论点', winSide: 'appreciation relies on perceived authenticity（审美高度依赖“真迹认知”）', trapSide: '质疑颜料检测可靠性（原文从未怀疑 1921 钛白检测！）' },
          { dimension: '原文依据', winSide: 'admiration evaporated overnight, even though not a single brushstroke ... had changed', trapSide: '曲解 brushstrokes 一词的出现目的' }
        ],
        explanation: '原文提 brushstrokes 是为了反衬“画本身一笔未变，但一知是赝品观众赞叹就瞬间蒸发”，从而引出审美深受真伪认知影响（B）。A 属于典型的“原词拼接曲解”！'
      },
      {
        id: 'rm_t07',
        topic: 'Passage 3 · 数字社会学',
        excerpt: 'Critics frequently blame recommendation algorithms for trapping citizens inside sealed political echo chambers online. Yet several large-scale web-tracking audits show that automated news feeds actually expose most users to slightly more cross-partisan sources than they would seek out independently, while extreme polarisation remains concentrated among a small, hyper-active minority.',
        question: 'What did the large-scale web-tracking audits reveal about automated news feeds?',
        optionA: 'A. They expose typical users to somewhat broader viewpoints than critics commonly assume.',
        optionB: 'B. They have completely eliminated extreme political polarisation across social media platforms.',
        answer: 'A',
        fatalWord: 'completely eliminated',
        microscopeDiff: [
          { dimension: '程度限定词', winSide: 'somewhat broader（温和对应原文 slightly more）', trapSide: 'completely eliminated（极端绝对词，原文明说极端极化仍在少数群体存在！）' },
          { dimension: '原文依据', winSide: 'expose most users to slightly more cross-partisan sources', trapSide: '与 extreme polarisation remains concentrated 直接矛盾' }
        ],
        explanation: 'Passage 3 最爱用程度副词设局：原文用克制的 slightly more（略多一点）对应 A 的 somewhat broader；B 偷换上绝对词 completely eliminated，立刻打回原形！'
      },
      {
        id: 'rm_t08',
        topic: 'Passage 3 · 语言与双语发展',
        excerpt: 'Historically, primary teachers worried that introducing cursive handwriting too late would cripple students\' writing fluency in secondary school. Controlled classroom comparisons, however, indicate that typing and print-script students match cursive writers in essay composition quality, provided they receive equal practice organising arguments.',
        question: 'What do controlled classroom comparisons suggest about essay composition quality?',
        optionA: 'A. Mastering cursive script early guarantees higher essay scores in secondary school.',
        optionB: 'B. Structuring ideas effectively matters more to essay quality than the particular writing script used.',
        answer: 'B',
        fatalWord: 'guarantees higher essay scores',
        microscopeDiff: [
          { dimension: '决定因素', winSide: 'structuring ideas effectively（逻辑构思训练更关键）', trapSide: 'cursive guarantees higher scores（把历史旧担忧错当成实验结论！）' },
          { dimension: '原文依据', winSide: 'match cursive writers ... provided they receive equal practice organising arguments', trapSide: '与 however 之后的实验发现完全相反' }
        ],
        explanation: 'A 把 however 前的旧观念（teachers worried）夸大成“保证高分”；B 精准提炼 provided they receive equal practice organising arguments 的深层含义——谋篇布局比字体流派重要得多。'
      },
      {
        id: 'rm_t09',
        topic: 'Passage 3 · 城市建筑',
        excerpt: 'Glass-walled skyscrapers are celebrated as emblems of modern corporate prestige, yet their vast glazed facades act like greenhouses in summer and bleed warmth in winter. While reflective coatings trim cooling bills modestly, architects argue that external movable shading fins cut peak heat gain far more effectively without darkening indoor workspaces.',
        question: 'How do architects compare external movable shading fins with reflective glass coatings?',
        optionA: 'A. Shading fins deliver substantially greater heat reduction while still preserving interior daylight.',
        optionB: 'B. Shading fins reduce solar heat only slightly better than coatings and leave offices noticeably dimmer.',
        answer: 'A',
        fatalWord: 'only slightly better / noticeably dimmer',
        microscopeDiff: [
          { dimension: '降热幅度', winSide: 'substantially greater（精准同替 far more effectively）', trapSide: 'only slightly better（把 coatings 的 modestly 嫁接到了 fins 上！）' },
          { dimension: '采光影响', winSide: 'preserving interior daylight（对应 without darkening）', trapSide: 'noticeably dimmer（与 without darkening 正面矛盾！）' }
        ],
        explanation: 'B 选项把第一半句的 modestly 偷梁换柱安到遮阳百叶上，还把 without darkening（不会变暗）篡改成 noticeably dimmer（明显变暗）。A 两个维度全部严丝合缝！'
      }
    ]
  },

  /* ============================================================================
   * 4. pacingStrategies — 6 Interactive Exam-Room Question-Order & Time-Budget Scenarios
   * ============================================================================ */
  pacingStrategies: [
    {
      id: 'ps01',
      passageTag: 'Passage 2 · 20 分钟标准预算',
      title: '混编经典组合：段落信息匹配 (5题) + 摘要填空 (5题) + 人名配对 (4题)',
      groups: [
        { qRange: 'Q14–18', type: '段落信息匹配 (R3)', order: '完全乱序', count: 5 },
        { qRange: 'Q19–23', type: '无词库摘要填空 (R4)', order: '顺序集中于 2–3 段', count: 5 },
        { qRange: 'Q24–27', type: '学者观点配对 (R6)', order: '乱序但自带大写人名', count: 4 }
      ],
      prompt: '面对这 14 道混编题，哪种做题顺序与时间分配能在 20 分钟内拿最高正确率？',
      options: [
        'A. 严格从 Q14 做到 Q27：先花 10 分钟硬找完 5 道段落匹配，再做填空和人名。',
        'B. 先花 1 分钟把 Q14–18 关键词扫进脑子 + 全篇圈出 Q24–27 大写人名 → 先做顺序的 Q19–23 填空(6分) → 再收人名配对(6分) → 最后 4 分钟顺手清掉剩下 1–2 道 Q14–18，留 2 分钟复查！',
        'C. 先花 8 分钟把整篇文章逐字精读翻译一遍，再一口气答完 14 题。'
      ],
      correctIndex: 1,
      timeSaved: '平均省下 5–7 分钟，避免 Passage 3 裸奔交白卷！',
      timeline: [
        { span: '0–1 min', action: '速扫 Q14–18 暗号词印脑中，顺手 20 秒全篇圈出 Q24–27 大写人名' },
        { span: '1–7 min', action: '主攻顺序出题的 Q19–23 摘要填空（稳拿 5 分），读段时撞上 Q14–18 直接顺手勾！' },
        { span: '7–13 min', action: '按圈好的大写人名，从只露一次脸的学者下手秒杀 Q24–27，同时继续顺手收 Q14–18' },
        { span: '13–18 min', action: '此时全篇已读完，最后查漏补缺剩下 1–2 道 Q14–18（卡壳超 60 秒立刻标旗先蒙）' },
        { span: '18–20 min', action: '检查填空字数/单复数，准时转战 Passage 3！' }
      ],
      explanation: '段落信息匹配（R3）完全乱序，放第一位硬找就是大海捞针，白白烧光 10 分钟！把它“挂在后台脑存里”，先打顺序的填空和带大写定位词的人名配对，读完那两套题时整篇文章自然全看过一遍，R3 的 5 道题能顺手收走 3–4 道！'
    },
    {
      id: 'ps02',
      passageTag: 'Passage 1 · 15 分钟极速抢分预算',
      title: '双顺序题库：判断题 T/F/NG (7题) + 笔记填空 (6题)',
      groups: [
        { qRange: 'Q1–7', type: '判断题 T/F/NG (R1)', order: '100% 顺序（多在前中段）', count: 7 },
        { qRange: 'Q8–13', type: '笔记填空 Note Completion (R4)', order: '100% 顺序（多在中后段）', count: 6 }
      ],
      prompt: 'Passage 1 最容易犯的致命错是“为了追求 13/13 满分硬磨掉 23 分钟”。哪种节奏最能为 Passage 3 攒足弹药？',
      options: [
        'A. 严格执行 15 分钟倒计时：先看 Q1 与 Q8 的首题锚点判清分段界线 → 顺着文章一气呵成扫完 Q1–7（7分）和 Q8–13（6分），单题卡壳超 45 秒先标旗往下走，最后 2 分钟回查复数与标旗题！',
        'B. 为了冲满分绝不跳题，哪怕某道 NOT GIVEN 反复核对 4 分钟也要彻底搞定，最多花 24 分钟没关系。',
        'C. 跳过 Q1–7 判断题不做，先花 10 分钟把全文从头精读两遍，最后 5 分钟一起填答案。'
      ],
      correctIndex: 0,
      timeSaved: '给 Passage 3 凭空多赚 7–9 分钟黄金精读时间！',
      timeline: [
        { span: '0–1 min', action: '圈出 Q8–13 字数红线（如 ONE WORD ONLY），速瞄 Q1 和 Q8 定位词看两套题是前后分段还是交错平行' },
        { span: '1–8 min', action: '按顺序快准稳推进 Q1–7 判断题；遇到找不到的题立刻做下一题，用上下夹逼秒锁范围（单题≤45秒）' },
        { span: '8–13 min', action: '利用小标题锚点推进 Q8–13 笔记填空，边填边盯冠词/单复数与原词拼写' },
        { span: '13–15 min', action: '回攻最多 1–2 道标旗题并复核填空字数红线，满 15 分钟立刻切入 Passage 2！' }
      ],
      explanation: '雅思阅读三篇满分权重完全一样，但难度按 1 < 2 < 3 陡峭爬坡！最稳的 7.5+ 配速铁律是「15 - 20 - 25 分钟」。在 Passage 1 严控 45 秒单题止损线，绝不把高回报的 25 分钟压轴时间耗死在一道纠结的 NG 题上。'
    },
    {
      id: 'ps03',
      passageTag: 'Passage 2 · 20 分钟高危标题局',
      title: '段落标题配对 List of Headings (6题) + 多选 5选2 (4题) + 句子填空 (3题)',
      groups: [
        { qRange: 'Q14–19', type: '段落标题配对 (R2)', order: '按 A–F 段顺序，需抓主旨', count: 6 },
        { qRange: 'Q20–23', type: '双组五选二多选 (R5)', order: '集中在某 1–2 段局部', count: 4 },
        { qRange: 'Q24–26', type: '句子填空 (R4)', order: '顺序局部细节', count: 3 }
      ],
      prompt: '遇到必考全篇每一段的 List of Headings 时，怎么安排顺序才不会把同一篇文章白白读三遍？',
      options: [
        'A. 先做句子填空和多选，再把全文从 A 到 F 重新精读一遍做 List of Headings。',
        'B. 先不做任何细节题，逐字把所有 9 个标题翻译抄在草稿纸上，再慢慢比对每个细节词。',
        'C. 1 分钟速扫 Q20–26 记住大概定位话题 → 按段落从 A 到 F 逐段「一鱼两吃」：每读完一段先定该段 Heading（抓首二尾句+转折），若刚好撞上填空或多选锚点立刻顺手做掉，绝不回头重读！'
      ],
      correctIndex: 2,
      timeSaved: '从“通读三遍”压缩为“精读一遍”，直接砍掉 6 分钟重复阅读！',
      timeline: [
        { span: '0–1.5 min', action: '先划掉已给示例段标题，速标全部备选 Heading 核心差异词，同时瞄一眼 Q20–26 话题关键词' },
        { span: '1.5–13 min', action: '按 A→F 逐段单遍推进：读完一段立刻匹配该段 Heading（同时划掉已用选项缩小池子）；若本段出现填空/多选定位词顺手秒杀！' },
        { span: '13–18 min', action: '定向回扫剩余未清的 Q20–23 多选或 Q24–26 填空（此时你对每段讲什么了如指掌，2 秒直达目标段！）' },
        { span: '18–20 min', action: '二选一纠结的 Heading 做排他核对，检查填空拼写，准点进 Passage 3！' }
      ],
      explanation: '与完全乱序的 R3（细节匹配）不同，R2（段落标题配对）天生要求你从头到尾过一遍每段主旨！把它放到主线“一鱼两吃”，边定标题边顺手定位局部细节题，整篇只需读一遍，效率暴涨！'
    },
    {
      id: 'ps04',
      passageTag: 'Passage 3 · 25 分钟压轴攻坚预算',
      title: '硬核学术局：长难单选题 (4题) + 观点判断 Y/N/NG (5题) + 词库摘要 (5题)',
      groups: [
        { qRange: 'Q27–30', type: 'Passage 3 四选一单选 (R5)', order: '顺序，但长难句干扰密集', count: 4 },
        { qRange: 'Q31–35', type: '带词库摘要填空 (R4)', order: '顺序，通常集中在中间 2–3 段', count: 5 },
        { qRange: 'Q36–40', type: '观点判断 Y/N/NG (R1)', order: '顺序，多在后半篇', count: 5 }
      ],
      prompt: 'Passage 3 一上来就是 4 道超长四选一单选（Q27–30），极易一头栽进去烧掉 12 分钟。最优配速打法是？',
      options: [
        'A. 死磕到底：把 Q27–30 每道题的四个长选项逐字翻译并全部回文核验，哪怕花 14 分钟也要先攻克。',
        'B. 遵循三段式顺序推进，但给 Q27–30 设死「每题最多 90 秒」硬上限（6 分钟必切走）→ 立刻猛抢高性价比的词库摘要 Q31–35（先判词性缩窄词库，6 分钟稳收）与 Y/N/NG Q36–40（8 分钟稳收）→ 最后 4 分钟专攻留下的 1–2 道硬骨头单选！',
        'C. 直接彻底放弃全部 Q27–30 单选全蒙 C，只做后面 10 题。'
      ],
      correctIndex: 1,
      timeSaved: '防止单选黑洞吞掉最后 10 道高稳得分题，保底多拿 3–5 分！',
      timeline: [
        { span: '0–6 min', action: '顺序快攻 Q27–30（利用题干段落提示或定位词只读对应句）；任何一题双胞胎选项僵持超 90 秒立刻先二选一标旗走人！' },
        { span: '6–13 min', action: '转战 Q31–35 词库摘要：先给 5 个空标好词性（名词/形容词/动词），把 10 个词库砍半成 2–3 个候选，回文同替秒锁！' },
        { span: '13–21 min', action: '推进 Q36–40 Y/N/NG：重点抓作者态度词（however / arguably / overlook）与比较级，区分作者观点 vs 他人观点' },
        { span: '21–25 min', action: '用剩余 4 分钟冷静拆解之前标旗的 1–2 道双胞胎单选，并确保 40 题答题卡零空题！' }
      ],
      explanation: 'Passage 3 单选题是全卷平均耗时最长的“时间黑洞”！既不能白白放弃，更不能死磕到底导致后面简单的词库摘要和 Y/N/NG 没时间读。给每道单选戴上 90 秒止损手铐，先收稳分再回头精解难题，才是最稳的 7.5+ 策略。'
    },
    {
      id: 'ps05',
      passageTag: '全卷 60 分钟动态救急 · 第 38 分钟止损决策',
      title: '危机模拟：第 38 分钟还在卡 Passage 2 最后 2 道乱序匹配，Passage 3 还没翻开！',
      groups: [
        { qRange: 'P2 残余', type: '2 道顽固段落信息匹配 (R3)', order: '已耗时 4 分钟仍未找到', count: 2 },
        { qRange: 'P3 Q27–31', type: '无词库摘要填空 (R4)', order: '顺序直取原词（稳分）', count: 5 },
        { qRange: 'P3 Q32–40', type: 'Y/N/NG (5题) + 句子配对 (4题)', order: '全为顺序出题', count: 9 }
      ],
      prompt: '现在考试只剩 22 分钟，你面前是 Passage 2 剩下 2 道死活找不到的匹配题，以及全新未动但有 14 道顺序题的 Passage 3。此刻立刻做什么？',
      options: [
        'A. 立刻果断止损！花 15 秒把 P2 那 2 道卡壳匹配题凭排除法/未选段落先填上并标旗，第 38 分 15 秒立刻翻开 Passage 3，把整整 21 分钟砸向那 14 道顺序题！',
        'B. 沉没成本不能白费！既然 P2 这 2 题已经找了 4 分钟，再坚持 6 分钟把全文重扫一遍务必找到，剩下 16 分钟再冲 Passage 3。',
        'C. 先花 5 分钟把前面 Passage 1 和 Passage 2 做完的 24 题全部重新检查一遍，保证零失误后再去做 Passage 3。'
      ],
      correctIndex: 0,
      timeSaved: '用 2 道低胜率险题的 6 分钟，换回 Passage 3 至少 8–10 道稳稳到手的实分！',
      timeline: [
        { span: '38:00–38:15', action: '强行切断沉没成本：在 P2 剩下 2 道 R3 上优先蒙尚未选过的段落字母，绝不空着，立刻翻页！' },
        { span: '38:15–45:00', action: '深呼吸 3 秒稳心率，直扑 Passage 3 最稳的 Q27–31 摘要填空，快速建立得分正向反馈' },
        { span: '45:00–53:00', action: '按顺序扫完 Q32–36 Y/N/NG，每题限时 80 秒以内' },
        { span: '53:00–59:00', action: '收割 Q37–40 句子配对（利用顺序前半句 + 语法主谓搭配双筛）' },
        { span: '59:00–60:00', action: '若真有富余 1 分钟再回头看标旗题，首要确保全卷 40 题无一留白！' }
      ],
      explanation: '考场上导致 7.0 选手暴跌到 6.0 的头号杀手就是“沉没成本心理”！为 2 道已经耗掉 4 分钟的硬骨头再搭进去 6 分钟，等价于主动放弃 Passage 3 后半截 6–8 道题！记住：所有题目一律 1 分，高段位考生的铁律是「永远把剩余分钟花在单位时间产分最高的题上」！'
    },
    {
      id: 'ps06',
      passageTag: 'Passage 3 · 22 分钟无填空全选择配对局',
      title: '纯配对硬仗：句子配对 (5题) + 学者分类配对 (4题) + 观点判断 Y/N/NG (5题)',
      groups: [
        { qRange: 'Q27–31', type: '句子配对 Matching Endings (R7)', order: '前半句严格按原文顺序', count: 5 },
        { qRange: 'Q32–35', type: '学者/理论分类配对 (R6)', order: '乱序，但带大写人名', count: 4 },
        { qRange: 'Q36–40', type: '观点判断 Y/N/NG (R1)', order: '顺序出题', count: 5 }
      ],
      prompt: '整篇 Passage 3 一道送分填空都没有，全是配对和判断，怎么排兵布阵才能在 22 分钟内做到“两遍通杀、不来回乱跳”？',
      options: [
        'A. 每次只盯 1 道题回全文从头翻找，找到一题填一题，一共翻 14 次全文。',
        'B. 先把 Q27–31 的 8 个后半句全部精读背熟，不看原文直接靠语法盲连，最后再去读全文。',
        'C. 1 分钟全篇圈出 Q32–35 大写学者人名（标好单次/多次出场）→ 顺手 5 分钟按人名清完 Q32–35（顺便摸清全文结构）→ 再顺着原文顺序一轨推进 Q27–31 句子配对（前半句定位+读懂再回看后半句）和 Q36–40 Y/N/NG，两遍清爽收工！'
      ],
      correctIndex: 2,
      timeSaved: '减少 70% 无效翻页，22 分钟内两遍高效收完 14 道高难题！',
      timeline: [
        { span: '0–1.5 min', action: '全篇速扫圈出 Q32–35 所有大写人名/学派，优先标出只出现一次的“独苗人名”' },
        { span: '1.5–7 min', action: '先清“独苗人名”，再收“多次出场人名”，5.5 分钟稳拿 Q32–35，同时把文章骨架印进脑海' },
        { span: '7–14 min', action: '推进顺序出题的 Q27–31 句子配对：只带前半句定位原文 → 读懂原文下半句意思 → 再去备选 A–H 中找同义替换+语法严丝合缝的后半句！' },
        { span: '14–21 min', action: '按顺序扫完 Q36–40 Y/N/NG（若发现范围与前半篇重叠，凭借刚建立的段落地图秒定位）' },
        { span: '21–22 min', action: '复查配对字母是否抄错行，确认全卷无空题，体面交卷！' }
      ],
      explanation: '面对无填空的全配对硬局，千万别一题一翻把 9 段文章来回翻烂！先用零同替的大写人名（R6）6 分钟破冰并摸透文章布局，再把两套顺序题（R7 句子配对 + R1 Y/N/NG）按顺序顺滑扫平，是考场最稳的“两遍通杀法”。'
    }
  ]
};
