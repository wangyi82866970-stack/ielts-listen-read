/* IELTS Decode v2.0 · 雅思听读破题工坊 Core Engine (Bulletproof Real-MP3 Audio + 5x Deep Expansion) */
(function () {
  'use strict';

  const STORAGE_KEY = 'ielts_decode_state_v2';
  const SPEEDS = [0.85, 1.0, 1.15, 1.25];

  const LEVELS = [
    { lv: 1, title: '破题萌新', minXp: 0 },
    { lv: 2, title: '同替捕手', minXp: 150 },
    { lv: 3, title: '排雷专家', minXp: 400 },
    { lv: 4, title: '举一反三达人', minXp: 800 },
    { lv: 5, title: '听读大魔王', minXp: 1400 }
  ];

  const BADGES = [
    { id: 'first_step', emoji: '🎯', name: '初出茅庐', desc: '完成任意 1 次学习或答题' },
    { id: 'combo_5', emoji: '🔥', name: '五连暴击', desc: '在闯关游戏中达成 5 连击' },
    { id: 'match_3', emoji: '🔁', name: '同替捕手', desc: '同替连连看通关 3 关以上' },
    { id: 'trap_10', emoji: '💣', name: '排雷老手', desc: '闪电排雷/拆弹累计答对 10 题' },
    { id: 'transfer_3', emoji: '🧬', name: '举一反三', desc: '打通 3 个题型的举一反三' },
    { id: 'grand_master', emoji: '👑', name: '听读大满贯', desc: '13 个听读题型全部四步通关' }
  ];

  const DIAG_RECOMMENDATIONS = {
    window: {
      text: '听听力最忌 30 分钟全程紧绷！掌握「上边界开窗 → 3秒黄金抓词窗 → 下边界关窗止损」，就能精准知道哪一句要出答案、把范围死死框住！建议先学 L0 出答案雷达，再玩 12 关「听音拍灯·抓答案窗」练出耳朵条件反射！',
      actions: [
        { label: '🚨 立刻玩「听音拍灯·抓答案窗」', tab: 'gym', gymSub: 'buzzer' },
        { label: '🎯 进入 L0 出答案雷达专训', tab: 'listening', typeId: 'L0', stage: 'playbook' }
      ]
    },
    distractor: {
      text: '你的核心痛点是「听力干扰项排雷」：说话人经常先抛旧选项再用 actually / wait / used to 推翻。建议先刷 40 题「陷阱闪电排雷」热身，再攻 L1/L2 的 Band 5.5 vs 8.5 诊所与 24 段实听拆弹！',
      actions: [
        { label: '⚡ 先玩 40 题闪电排雷', tab: 'gym', gymSub: 'blitz' },
        { label: '🎧 去学 L1 填空避坑', tab: 'listening', typeId: 'L1', stage: 'playbook' }
      ]
    },
    map: {
      text: '地图题最怕失去「当前方位锚点」。L4 已配备 3 张可点击互动 SVG 平面图（基础/进阶/高难）+ 绝对/相对方位矩阵，边听真实英澳音频边点地图！',
      actions: [
        { label: '🗺️ 直达 L4 地图与流程工坊', tab: 'listening', typeId: 'L4', stage: 'playbook' },
        { label: '🎧 直接体验互动地图精讲', tab: 'listening', typeId: 'L4', stage: 'lesson' }
      ]
    },
    tfng: {
      text: 'FALSE 与 NOT GIVEN 混淆是 80% 考生的头号痛点。R1 配备了三态判别树 + 5 张深度概念卡 + 3 篇梯级实战（含 Y/N/NG），外加 30 题极限辨析沙盒！',
      actions: [
        { label: '⚖️ 看 R1 判断题深度精解', tab: 'reading', typeId: 'R1', stage: 'playbook' },
        { label: '🧪 去刷 30 题 T/F/NG 沙盒', tab: 'gym', gymSub: 'tfng' }
      ]
    },
    matching: {
      text: '段落信息匹配与标题配对最耗时间。R2/R3 深度拆解了英文学术段落 6 大结构与 18 个 R3 高频抽象暗号字典，并配 6 篇梯度学术实战！',
      actions: [
        { label: '📖 攻克 R2 段落标题配对', tab: 'reading', typeId: 'R2', stage: 'playbook' },
        { label: '📖 攻克 R3 段落信息匹配', tab: 'reading', typeId: 'R3', stage: 'playbook' }
      ]
    },
    paraphrase: {
      text: '不论什么题型，看到词脑子里没有「关联辐射网」就会在考场卡壳！直接进入全新王牌板块「07 · 词汇关联同替脑」——吃透 7 大变形心法 + 24 组高频词辐射网，再刷 3 秒雷达发散、16 段听觉同替真音与 16 关阅读语境破译！',
      actions: [
        { label: '🧠 直达 07 词汇关联同替脑', tab: 'assoc', assocSub: 'engines' },
        { label: '⚡ 玩 18 关 3秒词汇关联雷达', tab: 'assoc', assocSub: 'radar' }
      ]
    }
  };

  /* ==================== DATA MERGER (CORE + 5X EXPANSION) ==================== */
  function getMergedListeningTypes() {
    const aw = window.IELTS_ANSWER_WINDOW_DATA || {};
    const base = window.IELTS_LISTENING_TYPES || [];
    const exp = window.IELTS_LISTENING_EXPANSION || {};
    const mergedBase = base.map(t => {
      const e = exp[t.id] || {};
      const setA = Object.assign({
        setId: `${t.id}_A`,
        setLabel: 'Set A · 基础夯实',
        difficultyBadge: '基础 6.5'
      }, t.practice);
      const practiceSets = [setA].concat(e.extraPracticeSets || []);
      const transferMerged = Object.assign({}, t.transfer, {
        variants: (t.transfer.variants || []).concat(e.extraVariants || []),
        examinerChallenges: [t.transfer.examinerChallenge].concat(e.extraExaminerChallenge ? [e.extraExaminerChallenge] : []).filter(Boolean)
      });
      return Object.assign({}, t, {
        deepConcepts: e.deepConcepts || [],
        bandClinic: e.bandClinic || [],
        phoneticLab: e.phoneticLab || [],
        practiceSets,
        transfer: transferMerged
      });
    });
    if (aw.L0_type) {
      return [aw.L0_type].concat(mergedBase);
    }
    return mergedBase;
  }

  function getMergedReadingTypes() {
    const base = window.IELTS_READING_TYPES || [];
    const exp = window.IELTS_READING_EXPANSION || {};
    return base.map(t => {
      const e = exp[t.id] || {};
      const setA = Object.assign({
        setId: `${t.id}_A`,
        setLabel: 'Set A · 基础夯实',
        difficultyBadge: '基础 6.5'
      }, t.practice);
      const practiceSets = [setA].concat(e.extraPracticeSets || []);
      const transferMinis = [t.transfer.crossTopicMini].concat(e.extraTransferMini ? [e.extraTransferMini] : []).filter(Boolean);
      const transferMerged = Object.assign({}, t.transfer, {
        transferMinis,
        examinerChallenges: [t.transfer.examinerChallenge].concat(e.extraExaminerChallenge ? [e.extraExaminerChallenge] : []).filter(Boolean)
      });
      return Object.assign({}, t, {
        deepConcepts: e.deepConcepts || [],
        bandClinic: e.bandClinic || [],
        sentenceDissector: e.sentenceDissector || [],
        practiceSets,
        transfer: transferMerged
      });
    });
  }

  function getMergedGymMock() {
    const base = window.IELTS_GYM_MOCK_DATA || {};
    const exp = window.IELTS_GYM_MOCK_EXPANSION || {};
    const aw = window.IELTS_ANSWER_WINDOW_DATA || {};
    return {
      buzzerLevels: aw.buzzerLevels || [],
      bracketLevels: aw.bracketLevels || [],
      paraphraseBank: (base.paraphraseBank || []).concat(exp.extraParaphraseBank || []),
      trapBlitzCards: (base.trapBlitzCards || []).concat(exp.extraTrapBlitzCards || []),
      distractorClips: (base.distractorClips || []).concat(exp.extraDistractorClips || []),
      tfngArena: (base.tfngArena || []).concat(exp.extraTfngArena || []),
      conceptMicroQuizzes: exp.conceptMicroQuizzes || [],
      listeningMocks: [base.listeningMock].concat(exp.extraListeningMocks || []).filter(Boolean),
      readingMocks: [base.readingMock].concat(exp.extraReadingMocks || []).filter(Boolean)
    };
  }

  /* ==================== STATE ==================== */
  function defaultState() {
    return {
      activeTab: 'dashboard',
      activeListeningType: 'L0',
      activeListeningStage: 'playbook',
      activeListeningSetIdx: {}, // typeId -> 0|1|2
      activeReadingType: 'R1',
      activeReadingStage: 'playbook',
      activeReadingSetIdx: {}, // typeId -> 0|1|2
      activeGymSub: 'buzzer',
      activeMockSub: 'listen-precision',
      activeExaminerSub: 'habits',
      activeAssocSub: 'engines',
      activeListeningMockIdx: 0,
      activeReadingMockIdx: 0,
      playbackSpeed: 1.0,
      sfxOn: true,
      highlighterOn: true,
      xp: 0,
      maxCombo: 0,
      badgesUnlocked: {},
      progress: {},
      answers: {},
      gradedSets: {},
      examinerAnswers: {},
      conceptDrillAnswers: {},
      conceptQuizAnswers: {},
      userHighlights: {},
      mistakes: {},
      gymStats: {
        buzzerIndex: 0,
        buzzerCombo: 0,
        buzzerSolved: {},
        buzzerFollowUp: {},
        bracketIndex: 0,
        bracketDraft: {},
        bracketSolved: {},
        matchLevel: 0,
        matchCleared: {},
        blitzIndex: 0,
        blitzCombo: 0,
        blitzSolved: {},
        distractorSolved: {},
        tfngSolved: {},
        paraMasked: false,
        paraCategory: '全部',
        paraSearch: '',
        conceptCategory: '全部'
      },
      proStats: {
        lpSub: 'numbersSpelling',
        lpAnswers: {},
        lpChecked: {},
        scanIdx: 0,
        scanSolved: {},
        scanVerify: {},
        msSub: 'hiddenNegations',
        msNegSolved: {},
        msTwinSolved: {},
        pacingSolved: {},
        mockFlagged: {},
        mockOnlyFlagged: false,
        mockElapsedSec: {}
      },
      examinerStats: {
        habitFilter: '全部',
        factoryFilter: '全部',
        predictSolved: {},
        roleplaySolved: {}
      },
      assocStats: {
        engineMicroSolved: {},
        hubDomain: '全部',
        hubSearch: '',
        hubBlind: false,
        hubMastered: {},
        radarIdx: 0,
        radarSelected: {},
        radarSolved: {},
        earIdx: 0,
        earSolved: {},
        readIdx: 0,
        readPickedSent: {},
        readSolved: {}
      },
      studentName: '',
      dailyLogs: {},
      checkedInDates: {},
      todayActions: 0,
      lastStudyDate: getTodayStr()
    };
  }

  function getTodayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getStorageKey() {
    if (window.IDAuth && window.IDAuth.getActiveStorageKey) {
      return window.IDAuth.getActiveStorageKey();
    }
    return STORAGE_KEY;
  }

  let state = loadState();
  let activeAudioEl = null;
  let activeAudioMeta = null; // { audioId, stopAt, lineId, container }
  let activeTimers = {};
  let audioCtx = null;
  let matchBoard = { level: -1, left: [], right: [], selectedLeft: null, matchedIds: {}, combo: 0, lastMatch: null };

  function loadState() {
    try {
      const activeKey = getStorageKey();
      const isSignedIn = Boolean(window.IDAuth && window.IDAuth.getCurrentUser && window.IDAuth.getCurrentUser());
      const raw = localStorage.getItem(activeKey) || (!isSignedIn ? localStorage.getItem('ielts_decode_state_v1') : null);
      if (!raw) {
        const fresh = defaultState();
        if (isSignedIn) {
          const u = window.IDAuth.getCurrentUser();
          if (u && u.displayName) fresh.studentName = u.displayName;
        }
        return fresh;
      }
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const baseGym = Object.assign({}, base.gymStats);
      const basePro = Object.assign({}, base.proStats);
      const baseEx = Object.assign({}, base.examinerStats);
      const baseAssoc = Object.assign({}, base.assocStats);
      const merged = Object.assign(base, parsed);
      merged.gymStats = Object.assign(baseGym, parsed.gymStats || {});
      merged.gymStats.buzzerSolved = merged.gymStats.buzzerSolved || {};
      merged.gymStats.buzzerFollowUp = merged.gymStats.buzzerFollowUp || {};
      merged.gymStats.bracketDraft = merged.gymStats.bracketDraft || {};
      merged.gymStats.bracketSolved = merged.gymStats.bracketSolved || {};
      merged.proStats = Object.assign(basePro, parsed.proStats || {});
      merged.proStats.lpAnswers = merged.proStats.lpAnswers || {};
      merged.proStats.lpChecked = merged.proStats.lpChecked || {};
      merged.proStats.scanSolved = merged.proStats.scanSolved || {};
      merged.proStats.scanVerify = merged.proStats.scanVerify || {};
      merged.proStats.msNegSolved = merged.proStats.msNegSolved || {};
      merged.proStats.msTwinSolved = merged.proStats.msTwinSolved || {};
      merged.proStats.pacingSolved = merged.proStats.pacingSolved || {};
      merged.proStats.mockFlagged = merged.proStats.mockFlagged || {};
      merged.proStats.mockElapsedSec = merged.proStats.mockElapsedSec || {};
      merged.examinerStats = Object.assign(baseEx, parsed.examinerStats || {});
      merged.examinerStats.predictSolved = merged.examinerStats.predictSolved || {};
      merged.examinerStats.roleplaySolved = merged.examinerStats.roleplaySolved || {};
      merged.assocStats = Object.assign(baseAssoc, parsed.assocStats || {});
      merged.assocStats.engineMicroSolved = merged.assocStats.engineMicroSolved || {};
      merged.assocStats.hubMastered = merged.assocStats.hubMastered || {};
      merged.assocStats.radarSelected = merged.assocStats.radarSelected || {};
      merged.assocStats.radarSolved = merged.assocStats.radarSolved || {};
      merged.assocStats.earSolved = merged.assocStats.earSolved || {};
      merged.assocStats.readPickedSent = merged.assocStats.readPickedSent || {};
      merged.assocStats.readSolved = merged.assocStats.readSolved || {};
      merged.activeListeningSetIdx = merged.activeListeningSetIdx || {};
      merged.activeReadingSetIdx = merged.activeReadingSetIdx || {};
      merged.conceptDrillAnswers = merged.conceptDrillAnswers || {};
      merged.conceptQuizAnswers = merged.conceptQuizAnswers || {};
      merged.badgesUnlocked = merged.badgesUnlocked || {};
      merged.dailyLogs = (parsed.dailyLogs && typeof parsed.dailyLogs === 'object') ? parsed.dailyLogs : {};
      merged.checkedInDates = (parsed.checkedInDates && typeof parsed.checkedInDates === 'object') ? parsed.checkedInDates : {};
      if (isSignedIn) {
        const u = window.IDAuth.getCurrentUser();
        if (u && u.displayName) merged.studentName = u.displayName;
      }
      const today = getTodayStr();
      if (merged.lastStudyDate !== today) {
        merged.todayActions = 0;
        merged.lastStudyDate = today;
      }
      return merged;
    } catch (e) {
      return defaultState();
    }
  }

  function saveState() {
    try { localStorage.setItem(getStorageKey(), JSON.stringify(state)); } catch (e) {}
    updateHeaderAndBadges();
  }

  /* ==================== WEB AUDIO SFX ==================== */
  function getAudioCtx() {
    if (!state.sfxOn) return null;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (e) { return null; }
  }

  function playTone(freq, duration, type, volume, delay) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume || 0.1, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playSfxCorrect(combo) {
    const boost = Math.min(combo || 1, 8) * 32;
    playTone(523.25 + boost, 0.12, 'triangle', 0.11, 0);
    playTone(659.25 + boost, 0.15, 'triangle', 0.11, 0.07);
  }

  function playSfxWrong() {
    playTone(210, 0.14, 'sawtooth', 0.055, 0);
    playTone(170, 0.17, 'sawtooth', 0.045, 0.08);
  }

  function playSfxFanfare() {
    playTone(523.25, 0.13, 'triangle', 0.11, 0);
    playTone(659.25, 0.13, 'triangle', 0.11, 0.08);
    playTone(783.99, 0.15, 'triangle', 0.12, 0.16);
    playTone(1046.5, 0.26, 'triangle', 0.13, 0.25);
  }

  /* ==================== XP & BADGES ==================== */
  function getLevelInfo(xp) {
    let cur = LEVELS[0], next = LEVELS[1];
    for (let i = 0; i < LEVELS.length; i++) {
      if (xp >= LEVELS[i].minXp) { cur = LEVELS[i]; next = LEVELS[i + 1] || null; }
    }
    const pct = next ? Math.min(100, Math.round(((xp - cur.minXp) / (next.minXp - cur.minXp)) * 100)) : 100;
    return { cur, next, pct };
  }

  function checkAndUnlockBadges() {
    const allTypes = getMergedListeningTypes().concat(getMergedReadingTypes());
    const masteredCount = allTypes.filter(t => isTypeMastered(t.id)).length;
    const transferCount = Object.values(state.progress).filter(p => p && p.transfer).length;
    const matchClearedCount = Object.keys(state.gymStats.matchCleared || {}).length;
    const trapOk = Object.values(state.gymStats.blitzSolved || {}).filter(x => x && x.correct).length
                 + Object.values(state.gymStats.distractorSolved || {}).filter(x => x && x.correct).length;

    const checks = {
      first_step: state.todayActions >= 1 || state.xp > 0,
      combo_5: state.maxCombo >= 5,
      match_3: matchClearedCount >= 3,
      trap_10: trapOk >= 10,
      transfer_3: transferCount >= 3,
      grand_master: allTypes.length > 0 && masteredCount >= allTypes.length
    };

    Object.entries(checks).forEach(([id, ok]) => {
      if (ok && !state.badgesUnlocked[id]) {
        state.badgesUnlocked[id] = new Date().toISOString();
        const b = BADGES.find(x => x.id === id);
        if (b) { playSfxFanfare(); showToast(`🏆 解锁新勋章：${b.emoji} ${b.name}！`); }
      }
    });
  }

  function addXp(points) {
    const beforeLv = getLevelInfo(state.xp).cur.lv;
    state.xp = (state.xp || 0) + points;
    const after = getLevelInfo(state.xp);
    if (after.cur.lv > beforeLv) {
      playSfxFanfare();
      showToast(`🎉 升级啦！Lv.${after.cur.lv} ${after.cur.title}（${state.xp} XP）`);
    }
    checkAndUnlockBadges();
    saveState();
  }

  function ensureTodayLog() {
    const today = getTodayStr();
    state.dailyLogs = state.dailyLogs || {};
    if (!state.dailyLogs[today]) {
      state.dailyLogs[today] = { listen: 0, read: 0, arcade: 0, accuracy: 0, mockVault: 0, xpEarned: 0, highlights: [] };
    }
    const log = state.dailyLogs[today];
    log.highlights = Array.isArray(log.highlights) ? log.highlights : [];
    return log;
  }

  function getTodaySummary() {
    const log = ensureTodayLog();
    return {
      listen: log.listen || 0,
      read: log.read || 0,
      arcade: log.arcade || 0,
      accuracy: log.accuracy || 0,
      mockVault: log.mockVault || 0,
      xpEarned: log.xpEarned || 0,
      highlights: log.highlights.slice()
    };
  }

  function computeStreak() {
    const activeDates = new Set();
    Object.keys(state.checkedInDates || {}).forEach(d => { if (state.checkedInDates[d]) activeDates.add(d); });
    Object.entries(state.dailyLogs || {}).forEach(([d, log]) => {
      if (log && ((log.listen || 0) + (log.read || 0) + (log.arcade || 0) + (log.accuracy || 0) + (log.mockVault || 0) > 0)) {
        activeDates.add(d);
      }
    });
    if (!activeDates.size) return 0;

    const toDateStr = (dt) => {
      const y = dt.getFullYear();
      const m = String(dt.getMonth() + 1).padStart(2, '0');
      const day = String(dt.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    };

    const cursor = new Date();
    const todayStr = toDateStr(cursor);
    if (!activeDates.has(todayStr)) {
      cursor.setDate(cursor.getDate() - 1);
      if (!activeDates.has(toDateStr(cursor))) return 0;
    }
    let streak = 0;
    while (activeDates.has(toDateStr(cursor))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }

  function inferActivityMeta() {
    const tab = state.activeTab || 'dashboard';
    if (tab === 'listening') {
      const code = state.activeListeningType || 'L0';
      const stgMap = { playbook: '要领概念', lesson: '范例精讲', practice: '听力实战', transfer: '举一反三' };
      return { category: 'listen', highlight: `听力 ${code} · ${stgMap[state.activeListeningStage] || '精练'}` };
    }
    if (tab === 'reading') {
      const code = state.activeReadingType || 'R1';
      const stgMap = { playbook: '要领概念', lesson: '范例精讲', practice: '阅读实战', transfer: '举一反三' };
      return { category: 'read', highlight: `阅读 ${code} · ${stgMap[state.activeReadingStage] || '精练'}` };
    }
    if (tab === 'gym') {
      const subMap = {
        buzzer: '听音拍灯·抓答案窗',
        bracket: '划出答案范围·框句营',
        match: '剑雅同替连连看通关',
        blitz: '陷阱闪电排雷',
        concepts: '核心概念随堂测',
        distractor: '听力实听拆弹',
        tfng: 'T/F/NG 判别沙盒',
        paraphrase: '剑雅核心同替精练'
      };
      const cat = (state.activeGymSub === 'buzzer' || state.activeGymSub === 'bracket' || state.activeGymSub === 'distractor') ? 'arcade' : 'arcade';
      return { category: cat, highlight: subMap[state.activeGymSub] || '趣味闯关训练' };
    }
    if (tab === 'mock') {
      const m = state.activeMockSub;
      if (m === 'listening-mock' || m === 'reading-mock') {
        return { category: 'mockVault', highlight: m === 'listening-mock' ? '听力配速模拟实战' : '阅读配速模拟实战' };
      }
      const subMap = {
        'listen-precision': '听力零失误精听听写',
        'read-scanner': '阅读 20s 极速扫读',
        'read-microscope': '隐形否定与双胞胎排雷',
        'pacing-lab': '60 分钟考场配速排兵布阵'
      };
      return { category: 'accuracy', highlight: subMap[m] || '正确率与配速专训' };
    }
    if (tab === 'examiner') {
      const subMap = { predict: '考官出题圣经·考前预判命中', roleplay: '模拟考官出题挑战通关' };
      return { category: 'accuracy', highlight: subMap[state.activeExaminerSub] || '考官出题规律精学' };
    }
    if (tab === 'assoc') {
      const subMap = {
        engines: '词汇关联脑·7大心法通关',
        hubs: '高频词辐射思维网掌握',
        radar: '3秒词汇关联雷达满分命中',
        ear: '听觉同替耳朵雷达精准破译',
        'read-hunt': '阅读语境同替破译通关'
      };
      const cat = state.activeAssocSub === 'ear' ? 'listen' : (state.activeAssocSub === 'read-hunt' ? 'read' : 'accuracy');
      return { category: cat, highlight: subMap[state.activeAssocSub] || '词汇关联与同替特训' };
    }
    if (tab === 'vault') {
      return { category: 'mockVault', highlight: '错题母题本复盘攻克' };
    }
    return { category: 'arcade', highlight: '' };
  }

  function recordActivity(xpReward, categoryOverride, highlightOverride) {
    const today = getTodayStr();
    if (state.lastStudyDate !== today) { state.todayActions = 0; state.lastStudyDate = today; }
    state.todayActions += 1;
    const log = ensureTodayLog();
    const inferred = inferActivityMeta();
    const cat = categoryOverride || inferred.category;
    if (cat && Object.prototype.hasOwnProperty.call(log, cat)) {
      log[cat] = (log[cat] || 0) + 1;
    }
    if (xpReward) log.xpEarned = (log.xpEarned || 0) + xpReward;
    const hl = highlightOverride || (xpReward > 0 ? inferred.highlight : '');
    if (hl && !log.highlights.includes(hl)) {
      log.highlights.push(hl);
      if (log.highlights.length > 10) log.highlights = log.highlights.slice(-10);
    }
    if (xpReward) addXp(xpReward);
    else { checkAndUnlockBadges(); saveState(); }
  }

  function performDailyCheckin() {
    const today = getTodayStr();
    state.checkedInDates = state.checkedInDates || {};
    const already = Boolean(state.checkedInDates[today]);
    if (already) {
      showToast(`✅ 今天已经完成打卡啦！当前已连续打卡 ${computeStreak()} 天`);
      return false;
    }
    state.checkedInDates[today] = new Date().toISOString();
    const log = ensureTodayLog();
    log.xpEarned = (log.xpEarned || 0) + 30;
    if (state.lastStudyDate !== today) { state.todayActions = 0; state.lastStudyDate = today; }
    state.todayActions += 1;
    playSfxFanfare();
    addXp(30);
    if (state.activeTab === 'dashboard') renderDashboard();
    showToast(`🎉 今日微信打卡签到成功！（+30 XP · 已连续打卡 ${computeStreak()} 天）`);
    return true;
  }

  function copyToClipboard(text, successMsg) {
    const str = String(text || '');
    const done = () => showToast(successMsg || '已复制到剪贴板！');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(done, () => fallbackCopy(str, done));
    } else {
      fallbackCopy(str, done);
    }
  }

  function fallbackCopy(str, onDone) {
    try {
      const ta = document.createElement('textarea');
      ta.value = str;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      if (onDone) onDone();
    } catch (e) {
      showToast('请手动长按或全选复制文案');
    }
  }

  function reloadForCurrentUser() {
    stopAllAudio();
    stopAllTimers();
    clearBuzzerShortcut();
    matchBoard = { level: -1, left: [], right: [], selectedLeft: null, matchedIds: {}, combo: 0, lastMatch: null };
    state = loadState();
    updateHeaderAndBadges();
    switchTab(state.activeTab || 'dashboard');
    if (window.IDCheckin && window.IDCheckin.refreshModalViews) {
      window.IDCheckin.refreshModalViews();
    }
  }

  function ensureTypeProgress(typeId) {
    if (!state.progress[typeId]) state.progress[typeId] = { playbook: false, lesson: false, practice: null, transfer: null };
    return state.progress[typeId];
  }

  function isTypeMastered(typeId) {
    const p = state.progress[typeId];
    return Boolean(p && p.playbook && p.lesson && p.practice && p.transfer);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const el = document.getElementById('app-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  function stopAllTimers() {
    Object.keys(activeTimers).forEach(k => { clearInterval(activeTimers[k]); delete activeTimers[k]; });
  }

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) return '00:00';
    const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  /* ==================== BULLETPROOF REAL-MP3 AUDIO ENGINE ==================== */
  function stopAllAudio() {
    document.querySelectorAll('audio').forEach(a => {
      try { a.pause(); } catch (e) {}
    });
    if (activeAudioEl) {
      try { activeAudioEl.pause(); } catch (e) {}
    }
    activeAudioEl = null;
    activeAudioMeta = null;
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    document.querySelectorAll('.audio-play-btn').forEach(btn => {
      btn.textContent = '▶';
      btn.setAttribute('aria-label', '播放');
    });
    document.querySelectorAll('.transcript-line.playing-now').forEach(el => el.classList.remove('playing-now'));
  }

  function getDialogueTiming(audioId) {
    const t = window.IELTS_AUDIO_TIMINGS && window.IELTS_AUDIO_TIMINGS.dialogues;
    return t ? t[audioId] : null;
  }

  function getParaphraseTiming(paraId) {
    const t = window.IELTS_AUDIO_TIMINGS && window.IELTS_AUDIO_TIMINGS.paraphrases;
    return t ? t[paraId] : null;
  }

  function renderAudioPlayer(audioId, title, accentLabel) {
    const timing = getDialogueTiming(audioId);
    const durText = timing && timing.duration ? `00:00 / ${formatTime(timing.duration)}` : '00:00 / --:--';
    return `
      <div class="audio-player-card" data-audio-card="${escapeHtml(audioId)}">
        <div class="audio-top-row">
          <div class="audio-title-wrap">
            <strong>🎧 ${escapeHtml(title)}</strong>
            <span class="accent-pill">${escapeHtml(accentLabel || '英音 UK')}</span>
          </div>
          <span class="audio-mode-note" data-audio-status>真实英/澳/美神经语音 MP3 · 点击 ▶ 或下方任意「精听此句」直接播放</span>
        </div>
        <div class="audio-controls-row">
          <button type="button" class="audio-play-btn" data-audio-play="${escapeHtml(audioId)}" aria-label="播放">▶</button>
          <button type="button" class="audio-mini-btn" data-audio-rewind="${escapeHtml(audioId)}">↺ -5s</button>
          <div class="audio-progress-wrap">
            <input type="range" class="audio-range" min="0" max="100" value="0" step="0.2" data-audio-range="${escapeHtml(audioId)}" />
            <span class="audio-time" data-audio-time="${escapeHtml(audioId)}">${durText}</span>
          </div>
          <button type="button" class="audio-mini-btn" data-audio-speed="${escapeHtml(audioId)}">${state.playbackSpeed}x</button>
          <button type="button" class="audio-mini-btn" data-audio-native-toggle="${escapeHtml(audioId)}" title="展开原生音频条">原生条</button>
        </div>
        <audio class="audio-native-fallback hidden" controls preload="metadata" src="audio/${escapeHtml(audioId)}.mp3" data-audio-el="${escapeHtml(audioId)}"></audio>
        <div class="audio-error-bar hidden" data-audio-err></div>
      </div>
    `;
  }

  function playRealAudioSegment(audioEl, audioId, startSec, endSec, playBtn, statusEl, container) {
    // Pause any OTHER playing audio
    document.querySelectorAll('audio').forEach(a => {
      if (a !== audioEl) { try { a.pause(); } catch (e) {} }
    });
    document.querySelectorAll('.audio-play-btn').forEach(b => {
      if (b !== playBtn) b.textContent = '▶';
    });
    document.querySelectorAll('.transcript-line.playing-now').forEach(el => el.classList.remove('playing-now'));

    activeAudioEl = audioEl;
    activeAudioMeta = { audioId, stopAt: endSec || null, container };
    audioEl.volume = 1.0;
    audioEl.muted = false;
    audioEl.playbackRate = state.playbackSpeed;

    const seekAndPlay = () => {
      if (typeof startSec === 'number' && isFinite(startSec)) {
        try { audioEl.currentTime = Math.max(0, startSec); } catch (e) {}
      }
      const p = audioEl.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          if (playBtn) playBtn.textContent = '⏸';
          if (statusEl) statusEl.textContent = endSec ? `正在精听单句（${state.playbackSpeed}x）` : `真实神经语音播放中 · ${state.playbackSpeed}x`;
        }).catch(err => {
          const card = audioEl.closest('[data-audio-card]');
          const errBox = card && card.querySelector('[data-audio-err]');
          if (errBox) {
            errBox.classList.remove('hidden');
            errBox.textContent = `⚠️ 音频播放受阻（${err && err.message ? err.message : '请检查网络或点击右侧「原生条」手动点播放'}）`;
          }
          audioEl.classList.remove('hidden');
          if (playBtn) playBtn.textContent = '▶';
        });
      }
    };

    if (audioEl.readyState >= 1) {
      seekAndPlay();
    } else {
      audioEl.load();
      audioEl.addEventListener('loadedmetadata', seekAndPlay, { once: true });
      // Also trigger play directly inside user gesture in case metadata is fast/cached
      seekAndPlay();
    }
  }

  let sharedParaAudio = null;
  function playParaphraseAudio(paraId, fallbackText) {
    stopAllAudio();
    const info = getParaphraseTiming(paraId);
    if (info && info.audioId) {
      if (!sharedParaAudio) {
        sharedParaAudio = new Audio();
        sharedParaAudio.preload = 'auto';
      }
      const targetSrc = `audio/${info.audioId}.mp3`;
      const needsLoad = !sharedParaAudio.src || !sharedParaAudio.src.endsWith(targetSrc);
      if (needsLoad) sharedParaAudio.src = targetSrc;
      sharedParaAudio.volume = 1.0;
      sharedParaAudio.muted = false;
      sharedParaAudio.playbackRate = state.playbackSpeed;

      sharedParaAudio.ontimeupdate = () => {
        if (sharedParaAudio.currentTime >= info.end - 0.04) {
          sharedParaAudio.pause();
          sharedParaAudio.ontimeupdate = null;
        }
      };
      const startPlay = () => {
        try { sharedParaAudio.currentTime = Math.max(0, info.start); } catch (e) {}
        sharedParaAudio.play().catch(() => {
          showToast('🔊 请先在页面任意位置点击一下以允许播放声音');
        });
      };
      if (needsLoad && sharedParaAudio.readyState < 1) {
        sharedParaAudio.addEventListener('loadedmetadata', startPlay, { once: true });
        sharedParaAudio.load();
      } else {
        startPlay();
      }
      return;
    }
    // Fallback if timings not loaded
    if ('speechSynthesis' in window && fallbackText) {
      const u = new SpeechSynthesisUtterance(fallbackText);
      u.lang = 'en-GB';
      u.rate = state.playbackSpeed;
      window.speechSynthesis.speak(u);
    }
  }

  function bindAudioPlayers(container) {
    container.querySelectorAll('[data-audio-card]').forEach(card => {
      const audioId = card.dataset.audioCard;
      const audioEl = card.querySelector(`[data-audio-el="${audioId}"]`);
      const playBtn = card.querySelector(`[data-audio-play="${audioId}"]`);
      const rewindBtn = card.querySelector(`[data-audio-rewind="${audioId}"]`);
      const range = card.querySelector(`[data-audio-range="${audioId}"]`);
      const timeEl = card.querySelector(`[data-audio-time="${audioId}"]`);
      const speedBtn = card.querySelector(`[data-audio-speed="${audioId}"]`);
      const statusEl = card.querySelector('[data-audio-status]');
      const errBox = card.querySelector('[data-audio-err]');
      const nativeToggle = card.querySelector(`[data-audio-native-toggle="${audioId}"]`);
      const timing = getDialogueTiming(audioId);

      if (!audioEl) return;

      audioEl.addEventListener('loadedmetadata', () => {
        if (timeEl && isFinite(audioEl.duration)) {
          timeEl.textContent = `${formatTime(audioEl.currentTime)} / ${formatTime(audioEl.duration)}`;
        }
        if (errBox) errBox.classList.add('hidden');
      });

      audioEl.addEventListener('timeupdate', () => {
        const dur = isFinite(audioEl.duration) && audioEl.duration > 0 ? audioEl.duration : (timing ? timing.duration : 0);
        if (dur > 0) {
          if (range) range.value = Math.min(100, (audioEl.currentTime / dur) * 100);
          if (timeEl) timeEl.textContent = `${formatTime(audioEl.currentTime)} / ${formatTime(dur)}`;
        }
        // Auto-stop for single-line segment play
        if (activeAudioEl === audioEl && activeAudioMeta && activeAudioMeta.stopAt && audioEl.currentTime >= activeAudioMeta.stopAt - 0.05) {
          audioEl.pause();
          activeAudioMeta.stopAt = null;
          if (playBtn) playBtn.textContent = '▶';
          if (statusEl) statusEl.textContent = '单句精听完毕 · 可再点重复精听';
          return;
        }
        // Live karaoke active sentence highlight
        if (timing && timing.lines && !audioEl.paused) {
          const t = audioEl.currentTime;
          let activeLid = null;
          Object.entries(timing.lines).forEach(([lid, span]) => {
            if (t >= span[0] - 0.08 && t < span[1]) activeLid = lid;
          });
          container.querySelectorAll('.transcript-line.playing-now').forEach(el => {
            if (el.dataset.lineId !== activeLid) el.classList.remove('playing-now');
          });
          if (activeLid) {
            const lineEl = container.querySelector(`.transcript-line[data-line-id="${activeLid}"]`);
            if (lineEl) lineEl.classList.add('playing-now');
          }
        }
      });

      audioEl.addEventListener('ended', () => {
        if (playBtn) playBtn.textContent = '▶';
        if (statusEl) statusEl.textContent = '播放完毕 · 可点击下方任意句子单句精听';
        container.querySelectorAll('.transcript-line.playing-now').forEach(el => el.classList.remove('playing-now'));
      });

      audioEl.addEventListener('error', () => {
        if (playBtn) playBtn.textContent = '▶';
        if (errBox) {
          errBox.classList.remove('hidden');
          errBox.textContent = '⚠️ 未加载到音频文件：请确认通过本地服务器 (http://127.0.0.1:8791) 或 GitHub Pages 网址访问，而非直接双击 file:// 打开。';
        }
      });

      playBtn.addEventListener('click', () => {
        if (!audioEl.paused) {
          audioEl.pause();
          playBtn.textContent = '▶';
          if (statusEl) statusEl.textContent = '已暂停';
          return;
        }
        // Full play (clear segment stopAt)
        if (activeAudioMeta && activeAudioEl === audioEl) activeAudioMeta.stopAt = null;
        const startPos = (isFinite(audioEl.duration) && audioEl.currentTime >= audioEl.duration - 0.2) ? 0 : undefined;
        playRealAudioSegment(audioEl, audioId, startPos, null, playBtn, statusEl, container);
      });

      rewindBtn.addEventListener('click', () => {
        try { audioEl.currentTime = Math.max(0, (audioEl.currentTime || 0) - 5); } catch (e) {}
      });

      range.addEventListener('input', () => {
        const dur = isFinite(audioEl.duration) && audioEl.duration > 0 ? audioEl.duration : (timing ? timing.duration : 0);
        if (dur > 0) {
          try { audioEl.currentTime = (parseFloat(range.value) / 100) * dur; } catch (e) {}
        }
      });

      speedBtn.addEventListener('click', () => {
        const idx = SPEEDS.indexOf(state.playbackSpeed);
        state.playbackSpeed = SPEEDS[(idx + 1) % SPEEDS.length];
        saveState();
        document.querySelectorAll('[data-audio-speed]').forEach(b => b.textContent = `${state.playbackSpeed}x`);
        document.querySelectorAll('audio').forEach(a => a.playbackRate = state.playbackSpeed);
      });

      nativeToggle.addEventListener('click', () => {
        audioEl.classList.toggle('hidden');
        nativeToggle.classList.toggle('active', !audioEl.classList.contains('hidden'));
      });
    });

    // Single-line "🔊 精听此句" plays exact timestamp slice from the real MP3!
    container.querySelectorAll('[data-play-line-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const audioId = btn.dataset.playAudioId;
        const lineId = btn.dataset.playLineId;
        const timing = getDialogueTiming(audioId);
        const span = timing && timing.lines && timing.lines[lineId];
        const card = container.querySelector(`[data-audio-card="${audioId}"]`);
        const audioEl = card && card.querySelector(`[data-audio-el="${audioId}"]`);
        const playBtn = card && card.querySelector(`[data-audio-play="${audioId}"]`);
        const statusEl = card && card.querySelector('[data-audio-status]');

        if (audioEl && span) {
          playRealAudioSegment(audioEl, audioId, span[0], span[1], playBtn, statusEl, container);
          const lineEl = btn.closest('.transcript-line');
          if (lineEl) lineEl.classList.add('playing-now');
        } else if (audioEl) {
          playRealAudioSegment(audioEl, audioId, 0, null, playBtn, statusEl, container);
        } else {
          showToast('🔊 正在加载该段音频...');
        }
      });
    });

    // Paraphrase real MP3 buttons
    container.querySelectorAll('[data-play-para-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playParaphraseAudio(btn.dataset.playParaId, btn.dataset.playParaText);
      });
    });
  }

  /* ==================== GRADING & MISTAKE TRACKING ==================== */
  function normalizeAns(val) {
    return String(val == null ? '' : val).trim().toLowerCase().replace(/[.,!?;:'"()]/g, '').replace(/\s+/g, ' ');
  }

  function countWords(str) {
    const cleaned = String(str || '').trim();
    return cleaned ? cleaned.split(/\s+/).length : 0;
  }

  function gradeQuestion(q, userVal) {
    if (q.type === 'checkbox') {
      const expected = (Array.isArray(q.answer) ? q.answer : [q.answer]).map(x => String(x).toUpperCase()).sort();
      const got = (Array.isArray(userVal) ? userVal : []).map(x => String(x).toUpperCase()).sort();
      const ok = expected.length === got.length && expected.every((v, i) => v === got[i]);
      return { correct: ok, userDisplay: got.length ? got.join(', ') : '未作答', correctDisplay: expected.join(', '), extraNote: '' };
    }
    const gotRaw = String(userVal == null ? '' : userVal).trim();
    if (!gotRaw) {
      return { correct: false, userDisplay: '未作答', correctDisplay: String(q.answer), extraNote: '这道题还没写答案哦！' };
    }
    if (q.type === 'text') {
      const wordCount = countWords(gotRaw);
      const normGot = normalizeAns(gotRaw);
      const accepted = [q.answer].concat(q.acceptedAnswers || []).map(normalizeAns);
      const exactMatch = accepted.includes(normGot);
      let extraNote = '';
      if (!exactMatch && q.maxWords && wordCount > q.maxWords) {
        extraNote = `⚠️ 字数超标！你写了 ${wordCount} 个词，本题严格限制最多 ${q.maxWords} 个词。`;
      } else if (!exactMatch) {
        const noS = normGot.replace(/s$/, '');
        if (accepted.some(a => a.replace(/s$/, '') === noS && a !== normGot)) {
          extraNote = '⚠️ 单复数差一点点！雅思填空对 -s / -es 判分很严，注意检查空前后的冠词与动词！';
        }
      }
      return { correct: exactMatch, userDisplay: gotRaw, correctDisplay: String(q.answer), extraNote };
    }
    const ok = normalizeAns(gotRaw) === normalizeAns(q.answer);
    return { correct: ok, userDisplay: gotRaw, correctDisplay: String(q.answer), extraNote: '' };
  }

  function recordMistake(meta, q, grade) {
    if (grade.correct) {
      if (state.mistakes[q.id]) { state.mistakes[q.id].resolved = true; state.mistakes[q.id].updatedAt = new Date().toISOString(); }
      return;
    }
    state.mistakes[q.id] = {
      id: q.id, skill: meta.skill, typeCode: meta.typeCode, typeName: meta.typeName, stage: meta.stage || '实战练习',
      prompt: q.prompt, userAns: grade.userDisplay, correctAns: grade.correctDisplay,
      trapType: q.trapType || '定位/同替失误', explanation: q.explanation || '', paraphrasePair: q.paraphrasePair || null,
      resolved: false, updatedAt: new Date().toISOString()
    };
  }

  /* ==================== SCRIPT & PASSAGE RENDERERS ==================== */
  function formatTaggedLine(line) {
    let html = escapeHtml(line.text);
    const validTags = (line.tags || []).filter(t => t && t.phrase);
    if (validTags.length) {
      const sorted = validTags.slice().sort((a, b) => (b.phrase || '').length - (a.phrase || '').length);
      sorted.forEach(tag => {
        const safePhrase = escapeHtml(tag.phrase);
        const cls = tag.type === 'trap' ? 'hl-trap' : (tag.type === 'answer' ? 'hl-answer' : 'hl-anchor');
        const re = new RegExp(safePhrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
        html = html.replace(re, match => `<span class="${cls}" title="${escapeHtml(tag.note || '')}">${match}</span>`);
      });
    }
    return html;
  }

  function renderTranscriptHtml(lines, options = {}) {
    const showTags = options.showTags !== false;
    const blind = Boolean(options.blind);
    const idPrefix = options.idPrefix || 'tr';
    const audioId = options.audioId || '';
    return `
      <div class="transcript-box ${blind ? 'blind-mode' : ''} ${showTags ? '' : 'tags-hidden'}" id="${escapeHtml(idPrefix)}-box">
        ${lines.map((line, i) => {
          const isAlt = i % 2 === 1;
          const validNotes = (line.tags || []).filter(t => t && t.note);
          const notes = (validNotes.length && showTags)
            ? `<div class="line-notes-list">
                ${validNotes.map(t => `<span class="line-note-chip line-note-${t.type}">${t.type === 'trap' ? '⚠️ 陷阱' : (t.type === 'answer' ? '✅ 正解' : '🎯 锚点')} · ${escapeHtml(t.note)}</span>`).join('')}
               </div>`
            : '';
          return `
            <div class="transcript-line" data-line-id="${escapeHtml(line.id)}">
              <div class="line-header">
                <span class="speaker-badge ${isAlt ? 'alt' : ''}">${escapeHtml(line.speaker)}</span>
                <button type="button" class="line-play-btn" data-play-audio-id="${escapeHtml(audioId)}" data-play-line-id="${escapeHtml(line.id)}">🔊 精听此句</button>
              </div>
              <div class="line-text">${formatTaggedLine(line)}</div>
              ${line.zh ? `<div class="line-zh">${escapeHtml(line.zh)}</div>` : ''}
              ${notes}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderPassageHtml(title, topic, paragraphs, containerId) {
    return `
      <div class="card passage-card sticky-pane" id="${escapeHtml(containerId)}">
        <div class="card-head-row" style="margin-bottom:8px;">
          <div>
            <h3 class="passage-title">${escapeHtml(title)}</h3>
            <div class="passage-topic">${escapeHtml(topic || 'IELTS Academic Passage')}</div>
          </div>
          <button type="button" class="pill-btn" data-clear-hl="${escapeHtml(containerId)}">清除荧光笔</button>
        </div>
        <div class="passage-body">
          ${paragraphs.map(p => `
            <p class="passage-para">
              ${p.label ? `<span class="para-label">${escapeHtml(p.label)}</span>` : ''}
              ${p.sentences.map(s => {
                const hl = state.userHighlights[s.id] ? 'user-hl' : '';
                return `<span class="r-sent ${hl}" data-sent-id="${escapeHtml(s.id)}">${escapeHtml(s.text)}</span> `;
              }).join('')}
            </p>
          `).join('')}
        </div>
      </div>
    `;
  }

  function bindPassageHighlighter(container) {
    container.querySelectorAll('.r-sent').forEach(el => {
      el.addEventListener('click', () => {
        if (!state.highlighterOn) return;
        const sid = el.dataset.sentId;
        if (state.userHighlights[sid]) { delete state.userHighlights[sid]; el.classList.remove('user-hl'); }
        else { state.userHighlights[sid] = true; el.classList.add('user-hl'); }
        saveState();
      });
    });
    container.querySelectorAll('[data-clear-hl]').forEach(btn => {
      btn.addEventListener('click', () => {
        const box = document.getElementById(btn.dataset.clearHl);
        if (!box) return;
        box.querySelectorAll('.r-sent.user-hl').forEach(el => { delete state.userHighlights[el.dataset.sentId]; el.classList.remove('user-hl'); });
        saveState();
        showToast('已清除本篇文章的黄色标记');
      });
    });
  }

  function bindInteractiveMapZones(container, questions) {
    const svg = container.querySelector('.map-container svg');
    if (!svg) return;
    const rects = Array.from(svg.querySelectorAll('rect[stroke-dasharray]'));
    rects.forEach(rect => {
      const nextText = rect.nextElementSibling;
      if (!nextText || nextText.tagName.toLowerCase() !== 'text') return;
      const zoneLetter = nextText.textContent.trim();
      if (!/^[A-H]$/.test(zoneLetter)) return;
      rect.classList.add('map-zone-rect');
      nextText.style.pointerEvents = 'none';
      rect.addEventListener('click', () => {
        rects.forEach(r => r.classList.remove('zone-picked'));
        rect.classList.add('zone-picked');
        playTone(620, 0.08, 'sine', 0.08, 0);
        if (questions && questions.length) {
          const firstEmpty = questions.find(q => !state.answers[q.id]);
          if (firstEmpty) {
            state.answers[firstEmpty.id] = zoneLetter;
            const sel = container.querySelector(`.q-select[data-qid="${firstEmpty.id}"]`);
            if (sel) sel.value = zoneLetter;
            saveState();
            showToast(`🗺️ 已点击地图区域 ${zoneLetter} → 自动填入 Q${firstEmpty.num}（${firstEmpty.prompt}）`);
          } else {
            showToast(`🗺️ 你点击了地图区域 ${zoneLetter}（可在右侧下拉框自由调整任意题）`);
          }
        } else {
          showToast(`🗺️ 当前高亮查看地图区域 ${zoneLetter}`);
        }
      });
    });
  }

  function focusEvidenceSentences(container, sentIds) {
    container.querySelectorAll('.r-sent.evidence-focus').forEach(el => el.classList.remove('evidence-focus'));
    if (!sentIds || !sentIds.length) return;
    let firstEl = null;
    sentIds.forEach(sid => {
      const el = container.querySelector(`.r-sent[data-sent-id="${sid}"]`);
      if (el) { el.classList.add('evidence-focus'); if (!firstEl) firstEl = el; }
    });
    if (firstEl) firstEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function focusTranscriptLine(container, lineId) {
    container.querySelectorAll('.transcript-line.focused-evidence').forEach(el => el.classList.remove('focused-evidence'));
    if (!lineId) return;
    const el = container.querySelector(`.transcript-line[data-line-id="${lineId}"]`);
    if (el) {
      const box = el.closest('.transcript-box');
      if (box && box.classList.contains('blind-mode')) {
        box.classList.remove('blind-mode');
        const toggleBtn = container.querySelector('[data-toggle-blind]');
        if (toggleBtn) toggleBtn.textContent = '🙈 切回盲听模式';
      }
      el.classList.add('focused-evidence');
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  /* ==================== QUESTION WIDGET RENDERER ==================== */
  function renderQuestionWidget(q, savedVal, gradedDetail, skillMode) {
    const statusCls = gradedDetail ? (gradedDetail.correct ? 'q-correct' : 'q-wrong') : '';
    let inputHtml = '';

    if (q.type === 'text') {
      inputHtml = `<input type="text" class="q-input" data-qid="${escapeHtml(q.id)}" value="${escapeHtml(savedVal || '')}" placeholder="${escapeHtml(q.placeholder || '输入英文答案（注意单复数与字数限制）')}" autocomplete="off" spellcheck="false" />`;
    } else if (q.type === 'tfng' || q.type === 'ynng') {
      const opts = q.type === 'tfng' ? ['TRUE', 'FALSE', 'NOT GIVEN'] : ['YES', 'NO', 'NOT GIVEN'];
      inputHtml = `<div class="tfng-btn-group" data-qid="${escapeHtml(q.id)}">${opts.map(opt => `<button type="button" class="tfng-btn ${savedVal === opt ? 'selected' : ''}" data-tfng-q="${escapeHtml(q.id)}" data-tfng-val="${opt}">${opt}</button>`).join('')}</div>`;
    } else if (q.type === 'select') {
      inputHtml = `<select class="q-select" data-qid="${escapeHtml(q.id)}"><option value="">-- 请选择对应选项 --</option>${(q.options || []).map(opt => {
        const key = typeof opt === 'string' ? opt.split('.')[0].trim() : opt.key;
        const label = typeof opt === 'string' ? opt : `${opt.key}. ${opt.text}`;
        return `<option value="${escapeHtml(key)}" ${savedVal === key ? 'selected' : ''}>${escapeHtml(label)}</option>`;
      }).join('')}</select>`;
    } else if (q.type === 'radio') {
      inputHtml = `<div class="q-options" data-qid="${escapeHtml(q.id)}">${(q.options || []).map(opt => {
        const key = typeof opt === 'string' ? opt.split('.')[0].trim() : opt.key;
        const label = typeof opt === 'string' ? opt : `${opt.key}. ${opt.text}`;
        const checked = savedVal === key;
        return `<label class="q-opt-label ${checked ? 'selected' : ''}"><input type="radio" name="q_${escapeHtml(q.id)}" value="${escapeHtml(key)}" ${checked ? 'checked' : ''} data-radio-q="${escapeHtml(q.id)}" /><span>${escapeHtml(label)}</span></label>`;
      }).join('')}</div>`;
    } else if (q.type === 'checkbox') {
      const arr = Array.isArray(savedVal) ? savedVal : [];
      inputHtml = `<div class="q-options" data-qid="${escapeHtml(q.id)}">${(q.options || []).map(opt => {
        const key = typeof opt === 'string' ? opt.split('.')[0].trim() : opt.key;
        const label = typeof opt === 'string' ? opt : `${opt.key}. ${opt.text}`;
        const checked = arr.includes(key);
        return `<label class="q-opt-label ${checked ? 'selected' : ''}"><input type="checkbox" value="${escapeHtml(key)}" ${checked ? 'checked' : ''} data-check-q="${escapeHtml(q.id)}" /><span>${escapeHtml(label)}</span></label>`;
      }).join('')}</div>`;
    }

    const safeHint = q.hint || (q.trapType ? `留意本题核心考法：${q.trapType}${q.maxWords ? `（严格限最多 ${q.maxWords} 个词）` : ''}。` : '');
    const hintHtml = (!gradedDetail && safeHint) ? `<div class="q-hint-row"><button type="button" class="hint-toggle-btn" data-toggle-hint>💡 卡壳了？看 1 条破题小线索</button><div class="hint-drawer hidden">${escapeHtml(safeHint)}</div></div>` : '';

    let fbHtml = '';
    if (gradedDetail) {
      const locateBtn = skillMode === 'reading' && q.evidenceSentenceIds
        ? `<button type="button" class="btn btn-sm btn-ghost" data-locate-sents="${escapeHtml(q.evidenceSentenceIds.join(','))}">🔍 定位原文依据</button>`
        : (skillMode === 'listening' && q.evidenceLineId
          ? `<button type="button" class="btn btn-sm btn-ghost" data-locate-line="${escapeHtml(q.evidenceLineId)}">🎧 定位音频原句</button>`
          : '');
      fbHtml = `
        <div class="q-feedback">
          <div class="q-fb-head">
            <span class="${gradedDetail.correct ? 'fb-status-ok' : 'fb-status-no'}">
              ${gradedDetail.correct ? '✅ 回答正确！' : `❌ 你的答案：${escapeHtml(gradedDetail.userDisplay)} ｜ 正确答案：${escapeHtml(gradedDetail.correctDisplay)}`}
            </span>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
              ${q.trapType ? `<span class="trap-tag">考点/陷阱：${escapeHtml(q.trapType)}</span>` : ''}
              ${locateBtn}
            </div>
          </div>
          ${gradedDetail.extraNote ? `<p style="margin:4px 0;color:var(--accent);font-weight:700;">${escapeHtml(gradedDetail.extraNote)}</p>` : ''}
          ${q.paraphrasePair ? `<div class="paraphrase-bridge" style="margin:7px 0;"><span style="font-weight:800;color:var(--gold);">同替桥梁</span><span class="pb-term">${escapeHtml(q.paraphrasePair[0])}</span><span class="pb-arrow">⇄</span><span class="pb-term">${escapeHtml(q.paraphrasePair[1])}</span></div>` : ''}
          <p class="wt-analysis">${escapeHtml(q.explanation || '')}</p>
        </div>
      `;
    }

    return `<div class="q-card ${statusCls}" data-qcard="${escapeHtml(q.id)}"><div class="q-head"><div class="q-prompt">${q.num != null ? `<span class="q-num">Q${q.num}</span>` : ''}${escapeHtml(q.prompt)}</div></div>${inputHtml}${hintHtml}${fbHtml}</div>`;
  }

  function bindQuestionInputs(container) {
    container.querySelectorAll('.q-input[data-qid]').forEach(inp => {
      inp.addEventListener('input', () => { state.answers[inp.dataset.qid] = inp.value; saveState(); });
    });
    container.querySelectorAll('.q-select[data-qid]').forEach(sel => {
      sel.addEventListener('change', () => { state.answers[sel.dataset.qid] = sel.value; saveState(); });
    });
    container.querySelectorAll('[data-tfng-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.answers[btn.dataset.tfngQ] = btn.dataset.tfngVal;
        btn.closest('.tfng-btn-group').querySelectorAll('.tfng-btn').forEach(b => b.classList.toggle('selected', b === btn));
        saveState();
      });
    });
    container.querySelectorAll('[data-radio-q]').forEach(inp => {
      inp.addEventListener('change', () => {
        state.answers[inp.dataset.radioQ] = inp.value;
        const wrap = inp.closest('.q-options');
        wrap.querySelectorAll('.q-opt-label').forEach(l => l.classList.remove('selected'));
        inp.closest('.q-opt-label').classList.add('selected');
        saveState();
      });
    });
    container.querySelectorAll('[data-check-q]').forEach(inp => {
      inp.addEventListener('change', () => {
        const wrap = inp.closest('.q-options');
        state.answers[inp.dataset.checkQ] = Array.from(wrap.querySelectorAll('input[type="checkbox"]:checked')).map(c => c.value);
        wrap.querySelectorAll('.q-opt-label').forEach(l => l.classList.toggle('selected', l.querySelector('input[type="checkbox"]').checked));
        saveState();
      });
    });
    container.querySelectorAll('[data-toggle-hint]').forEach(btn => {
      btn.addEventListener('click', () => { const d = btn.nextElementSibling; if (d) d.classList.toggle('hidden'); });
    });
    container.querySelectorAll('[data-locate-sents]').forEach(btn => {
      btn.addEventListener('click', () => focusEvidenceSentences(container, btn.dataset.locateSents.split(',').filter(Boolean)));
    });
    container.querySelectorAll('[data-locate-line]').forEach(btn => {
      btn.addEventListener('click', () => focusTranscriptLine(container, btn.dataset.locateLine));
    });
  }

  /* ==================== PLAYBOOK RENDERER (5X DEEP CONCEPTS + CLINIC + PHONETICS/DISSECTOR) ==================== */
  function renderPlaybookStage(item, skill) {
    const isListen = skill === 'listening';
    const pb = item.playbook;
    const prog = ensureTypeProgress(item.id);
    const orderBadge = !isListen
      ? `<span class="meta-badge ${item.orderType === 'ordered' ? 'meta-badge-order' : 'meta-badge-disorder'}">${escapeHtml(item.orderRule)}</span>`
      : `<span class="meta-badge">${escapeHtml(item.parts)}</span>`;

    const eli5Html = item.eli5 ? `
      <div class="eli5-card">
        <div class="eli5-icon" aria-hidden="true">💡</div>
        <div class="eli5-body">
          <div class="eli5-tag">30 秒大白话秒懂 · 拒绝枯燥术语</div>
          <h4 class="eli5-title">${escapeHtml(item.eli5.title)}</h4>
          <p class="eli5-text">${escapeHtml(item.eli5.analogy)}</p>
          <span class="eli5-rule">📌 ${escapeHtml(item.eli5.miniRule)}</span>
        </div>
      </div>
    ` : '';

    const dtHtml = pb.decisionTree ? `
      <div class="card" style="margin-bottom:16px;">
        <div class="card-head-row" style="margin-bottom:6px;">
          <div>
            <div class="eyebrow eyebrow-read">GOLDEN DECISION TREE</div>
            <h4 class="card-title">三态判别黄金树（根治 FALSE / NOT GIVEN 混淆）</h4>
          </div>
        </div>
        <div class="decision-tree">
          ${pb.decisionTree.map(n => `<div class="dt-node dt-${n.type}"><h5>${escapeHtml(n.title)}</h5><p>${escapeHtml(n.desc)}</p><div class="dt-rule">${escapeHtml(n.rule)}</div></div>`).join('')}
        </div>
      </div>
    ` : '';

    // Deep Concepts Encyclopedia (5 detailed concepts + interactive micro-drills!)
    const conceptsHtml = (item.deepConcepts && item.deepConcepts.length) ? `
      <div class="card" style="margin-bottom:16px;">
        <div class="card-head-row">
          <div>
            <div class="eyebrow ${isListen ? 'eyebrow-listen' : 'eyebrow-read'}">DEEP CONCEPT ENCYCLOPEDIA (${item.deepConcepts.length} 大核心概念精讲)</div>
            <h4 class="card-title">📚 细化底层概念 + 真题例句 + 即学即测小练习</h4>
          </div>
          <span class="muted-note">每个概念配 1 道随堂快测（+8 XP）</span>
        </div>
        <div class="concept-accordion-grid">
          ${item.deepConcepts.map((c, cIdx) => {
            const drillKey = c.id || `${item.id}_c_${cIdx}`;
            const picked = state.conceptDrillAnswers[drillKey];
            const drill = c.microDrill;
            return `
              <div class="concept-card">
                <div class="concept-head">
                  <h5 class="concept-title">${cIdx + 1}. ${escapeHtml(c.title)}</h5>
                  <span class="soft-pill" style="background:${isListen ? 'var(--listen-soft)' : 'var(--read-soft)'};color:${isListen ? 'var(--listen)' : 'var(--read)'};">${escapeHtml(c.badge || '核心考点')}</span>
                </div>
                <p class="concept-explain">${escapeHtml(c.explanation)}</p>
                ${(c.realExamples && c.realExamples.length) ? `
                  <div class="concept-examples-grid">
                    ${c.realExamples.map(ex => `
                      <div class="concept-ex-box">
                        <span class="concept-ex-tag">${escapeHtml(ex.trapOrRule || ex.verdict || '真题例证')}</span>
                        <div class="concept-ex-quote">${escapeHtml(ex.audio || ex.passage || '')}</div>
                        ${ex.question ? `<div style="font-weight:700;color:var(--listen);margin-bottom:3px;">题干：${escapeHtml(ex.question)}</div>` : ''}
                        <div style="color:var(--ink-2);">${escapeHtml(ex.takeAway || ex.verdict || '')}</div>
                      </div>
                    `).join('')}
                  </div>
                ` : ''}
                ${drill ? `
                  <div class="micro-drill-box">
                    <div class="micro-drill-q">⚡ 随堂快测：${escapeHtml(drill.q)}</div>
                    <div class="micro-drill-opts">
                      ${drill.options.map((opt, oIdx) => {
                        let cls = '';
                        if (picked !== undefined) {
                          if (oIdx === drill.answerIndex) cls = 'is-right';
                          else if (oIdx === picked) cls = 'is-wrong';
                        }
                        return `<button type="button" class="micro-opt-btn ${cls}" data-concept-drill="${escapeHtml(drillKey)}" data-concept-opt="${oIdx}" data-concept-ans="${drill.answerIndex}">${escapeHtml(opt)}</button>`;
                      }).join('')}
                    </div>
                    ${picked !== undefined ? `
                      <div style="margin-top:8px;font-size:12.5px;color:${picked === drill.answerIndex ? 'var(--green)' : 'var(--accent)'};font-weight:700;">
                        ${picked === drill.answerIndex ? '✅ 秒懂得分！' : '💡 解析：'}${escapeHtml(drill.why)}
                      </div>
                    ` : ''}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    ` : '';

    // Band 5.5 vs Band 8.5 Clinic
    const clinicHtml = (item.bandClinic && item.bandClinic.length) ? `
      <div class="card" style="margin-bottom:16px;">
        <div class="card-head-row">
          <div>
            <div class="eyebrow eyebrow-trap">BAND 5.5 VS BAND 8.5 CLINIC</div>
            <h4 class="card-title">🩺 正误思维对比诊所：同 1 道题，5.5 分和高分选手差在哪？</h4>
          </div>
          <span class="muted-note">共 ${item.bandClinic.length} 组高发失分解剖</span>
        </div>
        <div class="clinic-list">
          ${item.bandClinic.map((cl, i) => `
            <div class="clinic-card">
              <div style="font-size:13.5px;font-weight:800;margin-bottom:5px;">案例 ${i + 1} · ${escapeHtml(cl.scenario)}</div>
              <div style="font-family:var(--font-serif);font-size:13.8px;color:var(--ink);margin-bottom:4px;">${escapeHtml(cl.audioExcerpt || cl.passageExcerpt || '')}</div>
              <div style="font-size:12.8px;font-weight:700;color:var(--listen);">题目：${escapeHtml(cl.question)}</div>
              <div class="clinic-cols">
                <div class="clinic-bad"><strong>❌ Band 5.5 踩坑思维：</strong><br/>${escapeHtml(cl.band55Mistake)}</div>
                <div class="clinic-good"><strong>✅ Band 8.5 破题动作：</strong><br/>${escapeHtml(cl.band85Process)}</div>
              </div>
              <div class="clinic-diff">🔑 核心分水岭：${escapeHtml(cl.keyDiff)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    // Listening Phonetic Lab OR Reading Complex Sentence Dissector
    const specialistHtml = isListen
      ? ((item.phoneticLab && item.phoneticLab.length) ? `
          <div class="card" style="margin-bottom:16px;">
            <div class="card-head-row">
              <div>
                <div class="eyebrow eyebrow-listen">PHONETIC &amp; CONNECTED SPEECH LAB</div>
                <h4 class="card-title">🎙️ 语音细节实验室：连读、弱读与英澳美口音防听混</h4>
              </div>
            </div>
            <div class="phonetic-grid">
              ${item.phoneticLab.map(ph => `
                <div class="phonetic-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
                    <strong style="color:var(--listen);">${escapeHtml(ph.feature)}</strong>
                    <span class="soft-pill" style="background:#fff;">${escapeHtml(ph.accent)}</span>
                  </div>
                  <div style="margin-bottom:4px;"><strong>书面：</strong><code>${escapeHtml(ph.written)}</code></div>
                  <div style="margin-bottom:6px;color:#9c2e14;font-weight:700;"><strong>耳朵听到：</strong>${escapeHtml(ph.soundsLike)}</div>
                  <div style="color:var(--ink-2);">💡 ${escapeHtml(ph.tip)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : '')
      : ((item.sentenceDissector && item.sentenceDissector.length) ? `
          <div class="card" style="margin-bottom:16px;">
            <div class="card-head-row">
              <div>
                <div class="eyebrow eyebrow-read">COMPLEX SENTENCE DISSECTOR</div>
                <h4 class="card-title">🔬 长难句解剖台：3 秒砍掉干扰修饰、一眼抓主干考点</h4>
              </div>
            </div>
            <div class="dissector-list">
              ${item.sentenceDissector.map((sd, i) => `
                <div class="dissector-card">
                  <div style="font-size:12px;font-weight:800;color:var(--read);margin-bottom:4px;">长难句 #${i + 1}</div>
                  <div style="font-family:var(--font-serif);font-size:14.4px;color:var(--ink);margin-bottom:6px;">${escapeHtml(sd.fullSentence)}</div>
                  <div class="chunk-strip">
                    ${(sd.chunks || []).map(ch => `<div class="sent-chunk chunk-${escapeHtml(ch.role || 'modifier')}"><small>${escapeHtml(ch.label)}</small>${escapeHtml(ch.text)}</div>`).join('')}
                  </div>
                  <div style="font-size:13px;color:var(--ink);margin-bottom:4px;"><strong>🗣️ 大白话翻译：</strong>${escapeHtml(sd.plainChinese)}</div>
                  <div style="font-size:12.6px;color:var(--gold);font-weight:700;">🎯 考官出题落点：${escapeHtml(sd.examPoint)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : '');

    return `
      <div class="playbook-banner ${isListen ? 'playbook-banner-listen' : 'playbook-banner-read'}">
        <div>
          <div class="eyebrow ${isListen ? 'eyebrow-listen' : 'eyebrow-read'}">${escapeHtml(item.code)} · ${isListen ? 'LISTENING' : 'READING'} PLAYBOOK</div>
          <h3>${escapeHtml(item.name)} <span class="en-sub">${escapeHtml(item.enName)}</span></h3>
          <p style="margin:4px 0 0;font-size:13.8px;color:var(--ink-2);">${escapeHtml(pb.coreLogic)}</p>
          <div class="meta-badges">
            ${orderBadge}
            <span class="meta-badge">${escapeHtml(item.difficulty)}</span>
            <span class="meta-badge">${escapeHtml(item.weight)}</span>
            <span class="meta-badge">含 ${item.deepConcepts.length} 个细化概念 + ${item.practiceSets.length} 套梯度练习</span>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end;">
          <button type="button" class="btn ${isListen ? 'btn-listen' : 'btn-read'}" data-mark-playbook="${escapeHtml(item.id)}">
            ${prog.playbook ? '✅ 已学会要领 · 进入范例精讲 →' : '搞懂了 (+20 XP) · 进入范例精讲 →'}
          </button>
        </div>
      </div>

      ${eli5Html}
      ${dtHtml}
      ${conceptsHtml}
      ${clinicHtml}
      ${specialistHtml}

      <div class="playbook-grid">
        <div class="card">
          <div class="card-head-row"><h4 class="card-title">🧭 黄金解题步骤（SOP）</h4><span class="muted-note">考场按序执行</span></div>
          <div class="sop-list">
            ${pb.steps.map(s => `<div class="sop-card"><div class="sop-num">${s.num}</div><div class="sop-body"><h5>${escapeHtml(s.title)}</h5><p>${escapeHtml(s.action)}</p>${s.tip ? `<div class="sop-tip">💡 提分窍门：${escapeHtml(s.tip)}</div>` : ''}</div></div>`).join('')}
          </div>
        </div>
        <div class="card">
          <div class="card-head-row"><h4 class="card-title">🚨 高频陷阱与干扰项雷达</h4><span class="muted-note">考官最爱挖的坑</span></div>
          <div class="trap-list">
            ${pb.traps.map(t => `<div class="trap-card"><div class="trap-head"><span class="trap-name">${escapeHtml(t.name)}</span><span class="trap-signal">${escapeHtml(t.signal)}</span></div><div class="trap-example">${escapeHtml(t.example)}</div><div class="trap-counter">🛡️ 反制口诀：${escapeHtml(t.counter)}</div></div>`).join('')}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-head-row"><h4 class="card-title">📡 本题型必背信号词 &amp; 逻辑路标</h4></div>
        <div class="signal-grid">
          ${pb.signals.map(sg => `<div class="signal-box"><div class="signal-group-title">${escapeHtml(sg.group)}</div><div class="signal-phrases">${sg.phrases.map(p => `<span class="signal-chip">${escapeHtml(p)}</span>`).join('')}</div><div class="signal-meaning">${escapeHtml(sg.meaning)}</div></div>`).join('')}
        </div>
      </div>

      <div class="formula-banner">
        <div><strong>⚡ 考场一句话破题口诀</strong><p>${escapeHtml(pb.quickFormula)}</p></div>
        <button type="button" class="btn btn-gold" data-mark-playbook="${escapeHtml(item.id)}">开始 Step 2：范例精讲 →</button>
      </div>
    `;
  }

  function bindConceptDrills(container, rerenderFn) {
    container.querySelectorAll('[data-concept-drill]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.conceptDrill;
        const opt = parseInt(btn.dataset.conceptOpt, 10);
        const ans = parseInt(btn.dataset.conceptAns, 10);
        const firstTry = state.conceptDrillAnswers[key] === undefined;
        state.conceptDrillAnswers[key] = opt;
        const ok = opt === ans;
        if (ok) playSfxCorrect(2); else playSfxWrong();
        recordActivity(firstTry && ok ? 8 : 0);
        rerenderFn();
      });
    });
  }

  /* ==================== LISTENING STUDIO ==================== */
  function renderListeningStudio() {
    const types = getMergedListeningTypes();
    const bar = document.getElementById('listening-type-bar');
    bar.innerHTML = types.map(t => {
      const active = t.id === state.activeListeningType;
      const done = isTypeMastered(t.id);
      const featCls = t.featuredBadge ? 'type-chip-featured' : '';
      return `<button type="button" class="type-chip ${featCls} ${active ? 'active-listen' : ''}" data-l-type="${t.id}"><span class="chip-code">${t.code}</span><span>${escapeHtml(t.name)}</span>${t.featuredBadge ? `<span class="featured-star">${escapeHtml(t.featuredBadge)}</span>` : ''}${done ? '<span class="chip-check">✓</span>' : ''}</button>`;
    }).join('');
    bar.querySelectorAll('[data-l-type]').forEach(btn => {
      btn.addEventListener('click', () => { stopAllAudio(); state.activeListeningType = btn.dataset.lType; saveState(); renderListeningStudio(); });
    });

    const current = types.find(t => t.id === state.activeListeningType) || types[0];
    if (!current) return;
    const prog = ensureTypeProgress(current.id);
    document.querySelectorAll('#listening-stage-bar .stage-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.stage === state.activeListeningStage);
      btn.classList.toggle('completed', Boolean(prog[btn.dataset.stage]));
    });

    const container = document.getElementById('listening-stage-content');
    stopAllAudio();

    if (state.activeListeningStage === 'playbook') {
      container.innerHTML = renderPlaybookStage(current, 'listening');
      bindConceptDrills(container, () => renderListeningStudio());
      container.querySelectorAll('[data-mark-playbook]').forEach(btn => {
        btn.addEventListener('click', () => {
          const wasDone = ensureTypeProgress(current.id).playbook;
          ensureTypeProgress(current.id).playbook = true;
          state.activeListeningStage = 'lesson';
          playSfxCorrect(1);
          recordActivity(wasDone ? 0 : 20);
          renderListeningStudio();
        });
      });
    } else if (state.activeListeningStage === 'lesson') {
      renderListeningLesson(container, current);
    } else if (state.activeListeningStage === 'practice') {
      renderListeningPractice(container, current);
    } else if (state.activeListeningStage === 'transfer') {
      renderListeningTransfer(container, current);
    }
  }

  function renderListeningLesson(container, item) {
    const les = item.lesson;
    container.innerHTML = `
      ${renderAudioPlayer(les.audioId, `${item.code} 精讲范例 · ${les.title}`, les.accentLabel)}
      <div class="split-layout">
        <div class="card sticky-pane">
          <div class="transcript-toolbar">
            <div><strong>📝 音频逐句精解脚本</strong><div class="muted-note">${escapeHtml(les.scenario)}</div></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="pill-btn" data-toggle-blind="lesson">🙈 切换盲听模式</button>
              <button type="button" class="pill-btn active" data-toggle-tags="lesson">🏷️ 陷阱高亮 开</button>
            </div>
          </div>
          ${les.mapSvg ? `<div class="map-container"><div class="muted-note" style="margin-bottom:6px;">🗺️ 提示：点击图中虚线字母框 A–E 可高亮查看！</div>${les.mapSvg}</div>` : ''}
          ${renderTranscriptHtml(les.lines, { showTags: true, blind: false, idPrefix: 'l-lesson', audioId: les.audioId })}
        </div>

        <div class="card">
          <div class="card-head-row">
            <div><div class="eyebrow eyebrow-listen">STEP-BY-STEP DECONSTRUCTION</div><h4 class="card-title">手把手拆解：听什么？防什么坑？</h4></div>
            <span class="muted-note">点击卡片定位对应原句</span>
          </div>
          <div class="walkthrough-list">
            ${les.walkthrough.map((w, idx) => `
              <div class="wt-card ${idx === 0 ? 'active' : ''}" data-wt-line="${escapeHtml(w.focusLineId)}">
                <div class="wt-top"><span class="wt-step-tag">${escapeHtml(w.step)}</span><span class="wt-ans-pill">答案：${escapeHtml(w.answer)}</span></div>
                <div class="wt-q">${escapeHtml(w.questionSnippet)}</div>
                <div class="paraphrase-bridge"><span style="font-weight:800;color:var(--gold);">听音转换</span><span class="pb-term">${escapeHtml(w.paraphrase[0])}</span><span class="pb-arrow">⇄</span><span class="pb-term">${escapeHtml(w.paraphrase[1])}</span></div>
                <p class="wt-analysis">${escapeHtml(w.analysis)}</p>
              </div>
            `).join('')}
          </div>
          <div style="margin-top:16px;display:flex;justify-content:flex-end;">
            <button type="button" class="btn btn-listen" id="btn-l-lesson-done">精讲看懂了 (+25 XP) · 进入 3 套梯度实战 →</button>
          </div>
        </div>
      </div>
    `;

    bindAudioPlayers(container);
    bindInteractiveMapZones(container, null);
    const trBox = container.querySelector('#l-lesson-box');
    const blindBtn = container.querySelector('[data-toggle-blind]');
    blindBtn.addEventListener('click', () => { const isB = trBox.classList.toggle('blind-mode'); blindBtn.textContent = isB ? '👁️ 显示音频原文' : '🙈 切换盲听模式'; });
    const tagsBtn = container.querySelector('[data-toggle-tags]');
    tagsBtn.addEventListener('click', () => { const h = trBox.classList.toggle('tags-hidden'); tagsBtn.classList.toggle('active', !h); tagsBtn.textContent = h ? '🏷️ 陷阱高亮 关' : '🏷️ 陷阱高亮 开'; });
    container.querySelectorAll('[data-wt-line]').forEach(card => {
      card.addEventListener('click', () => {
        container.querySelectorAll('[data-wt-line]').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        focusTranscriptLine(container, card.dataset.wtLine);
      });
    });
    container.querySelector('#btn-l-lesson-done').addEventListener('click', () => {
      const wasDone = ensureTypeProgress(item.id).lesson;
      ensureTypeProgress(item.id).lesson = true;
      state.activeListeningStage = 'practice';
      playSfxCorrect(2);
      recordActivity(wasDone ? 0 : 25);
      renderListeningStudio();
    });
  }

  function renderListeningPractice(container, item) {
    const sets = item.practiceSets || [item.practice];
    const setIdx = Math.min(sets.length - 1, Math.max(0, state.activeListeningSetIdx[item.id] || 0));
    const pr = sets[setIdx];
    const setKey = `${pr.setId || item.id}_practice`;
    const graded = state.gradedSets[setKey] || null;

    const switcherHtml = `
      <div class="set-switcher-bar">
        <span style="font-size:12.5px;font-weight:800;color:var(--ink-2);">🎯 梯度实战题库（共 ${sets.length} 套）：</span>
        ${sets.map((s, idx) => {
          const sk = `${s.setId || item.id}_practice`;
          const gr = state.gradedSets[sk];
          return `<button type="button" class="set-tab-btn ${idx === setIdx ? 'active-listen' : ''}" data-l-set-idx="${idx}">
            <span>${escapeHtml(s.setLabel || `Set ${idx + 1}`)}</span>
            ${gr ? `<span class="set-score-tag">${gr.score}/${gr.total}</span>` : `<span class="set-score-tag">${s.questions.length}题</span>`}
          </button>`;
        }).join('')}
      </div>
    `;

    const bankHtml = pr.optionsBank ? `
      <div class="word-bank-box" style="background:var(--listen-soft);border-color:var(--listen-border);">
        <div class="word-bank-title" style="color:var(--listen);">${escapeHtml(pr.optionsBankTitle || '备选选项池 (Options)')}</div>
        <div class="word-bank-items">${pr.optionsBank.map(o => `<span class="bank-chip" style="border-color:var(--listen-border);"><strong>${escapeHtml(o.key)}</strong> · ${escapeHtml(o.text)}</span>`).join('')}</div>
      </div>
    ` : '';

    container.innerHTML = `
      ${switcherHtml}
      ${renderAudioPlayer(pr.audioId, `${item.code} ${pr.setLabel || ''} · ${pr.title}`, pr.accentLabel)}
      <div class="practice-header-bar">
        <div class="instruction-box">📌 做题指令：<span>${escapeHtml(pr.instruction)}</span></div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <button type="button" class="pill-btn" data-toggle-blind="practice">${graded ? '🙈 切回盲听' : '👁️ 偷看原文脚本'}</button>
          <span class="muted-note">支持单句精听，卡壳可展开「破题小线索」</span>
        </div>
      </div>

      <div class="split-layout">
        <div class="card sticky-pane">
          <div class="card-head-row" style="margin-bottom:10px;">
            <strong>${pr.mapSvg ? '🗺️ 互动考场平面图（点击 A–F 可快速填入！）' : '📄 实战音频原文（默认盲听遮罩）'}</strong>
            <span class="muted-note">${escapeHtml(pr.scenario)}</span>
          </div>
          ${pr.mapSvg ? `<div class="map-container">${pr.mapSvg}</div>` : ''}
          ${renderTranscriptHtml(pr.lines, { showTags: Boolean(graded), blind: !graded, idPrefix: 'l-practice', audioId: pr.audioId })}
        </div>

        <div class="card">
          <div class="card-head-row">
            <h4 class="card-title">✍️ 实战答题卡（共 ${pr.questions.length} 题）</h4>
            ${graded ? `<span class="soft-pill" style="background:var(--green-soft);color:var(--green);">得分 ${graded.score} / ${graded.total}</span>` : ''}
          </div>
          ${bankHtml}
          <div class="question-list">
            ${pr.questions.map(q => renderQuestionWidget(q, state.answers[q.id], graded ? graded.details[q.id] : null, 'listening')).join('')}
          </div>

          <div class="practice-submit-bar">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-listen" id="btn-submit-l-practice">提交批改 &amp; 定位原句</button>
              <button type="button" class="btn btn-ghost" id="btn-reset-l-practice">重做本套</button>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${setIdx < sets.length - 1 ? `<button type="button" class="btn btn-primary" id="btn-next-l-set">下一套进阶练习 →</button>` : ''}
              <button type="button" class="btn btn-gold" id="btn-goto-l-transfer">Step 4：举一反三 →</button>
            </div>
          </div>

          ${graded ? `
            <div class="score-summary-box">
              <div>
                <strong>本套成绩：${graded.score} / ${graded.total}（正确率 ${Math.round((graded.score / graded.total) * 100)}%）</strong>
                <div style="font-size:12.5px;color:#cbd5e1;margin-top:3px;">点击每题「定位音频原句」并用「🔊 精听此句」反复复听踩坑点！</div>
              </div>
              <button type="button" class="btn btn-gold" data-jump-transfer-l>去挑战举一反三 →</button>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    bindAudioPlayers(container);
    bindQuestionInputs(container);
    if (pr.mapSvg) bindInteractiveMapZones(container, pr.questions);

    container.querySelectorAll('[data-l-set-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        stopAllAudio();
        state.activeListeningSetIdx[item.id] = parseInt(btn.dataset.lSetIdx, 10);
        saveState();
        renderListeningPractice(container, item);
      });
    });

    const trBox = container.querySelector('#l-practice-box');
    const blindBtn = container.querySelector('[data-toggle-blind="practice"]');
    blindBtn.addEventListener('click', () => { const isB = trBox.classList.toggle('blind-mode'); blindBtn.textContent = isB ? '👁️ 偷看原文脚本' : '🙈 切回盲听'; });

    container.querySelector('#btn-submit-l-practice').addEventListener('click', () => {
      let score = 0;
      const details = {};
      pr.questions.forEach(q => {
        const g = gradeQuestion(q, state.answers[q.id]);
        details[q.id] = g;
        if (g.correct) score += 1;
        recordMistake({ skill: '听力', typeCode: item.code, typeName: item.name, stage: pr.setLabel || '实战练习' }, q, g);
      });
      const wasGraded = Boolean(state.gradedSets[setKey]);
      state.gradedSets[setKey] = { score, total: pr.questions.length, details };
      ensureTypeProgress(item.id).practice = { score, total: pr.questions.length };
      if (score === pr.questions.length) playSfxFanfare(); else if (score > 0) playSfxCorrect(score); else playSfxWrong();
      const xpGain = wasGraded ? 0 : (15 + score * 10);
      recordActivity(xpGain);
      renderListeningPractice(container, item);
      showToast(`批改完成：${score} / ${pr.questions.length} 正确${xpGain ? `（+${xpGain} XP）` : ''}`);
    });

    container.querySelector('#btn-reset-l-practice').addEventListener('click', () => {
      delete state.gradedSets[setKey];
      pr.questions.forEach(q => delete state.answers[q.id]);
      saveState();
      renderListeningPractice(container, item);
    });

    const nextSetBtn = container.querySelector('#btn-next-l-set');
    if (nextSetBtn) nextSetBtn.addEventListener('click', () => {
      stopAllAudio();
      state.activeListeningSetIdx[item.id] = setIdx + 1;
      saveState();
      renderListeningPractice(container, item);
    });

    const goTransfer = () => { state.activeListeningStage = 'transfer'; saveState(); renderListeningStudio(); };
    container.querySelector('#btn-goto-l-transfer').addEventListener('click', goTransfer);
    const jumpBtn = container.querySelector('[data-jump-transfer-l]');
    if (jumpBtn) jumpBtn.addEventListener('click', goTransfer);
  }

  function renderListeningTransfer(container, item) {
    const tr = item.transfer;
    const setKey = `${item.id}_transfer`;
    const graded = state.gradedSets[setKey] || null;
    const challenges = tr.examinerChallenges || [tr.examinerChallenge].filter(Boolean);

    container.innerHTML = `
      <div class="transfer-hero">
        <div class="eyebrow eyebrow-gold">STAGE 4 · TRANSFER &amp; VARIANT LAB</div>
        <h3>🔥 ${escapeHtml(item.code)} ${escapeHtml(item.name)} · 举一反三迁移实验室（共 ${tr.variants.length} 道真实音频变式）</h3>
        <p>${escapeHtml(tr.intro)}</p>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-head-row"><h4 class="card-title">🔄 一题三变对比：看懂考官如何“换汤不换药”</h4></div>
        <div class="mutation-grid">
          ${tr.mutationCompare.map(m => `<div class="mutation-card"><span class="mut-badge ${m.badgeClass || 'mut-var'}">${escapeHtml(m.badge)}</span><div class="mut-quote">${escapeHtml(m.quote)}</div><div style="font-size:12px;font-weight:700;color:var(--accent);margin-bottom:5px;">考法变化：${escapeHtml(m.change)}</div><p class="mut-why">${escapeHtml(m.why)}</p></div>`).join('')}
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-head-row">
          <div><div class="eyebrow eyebrow-gold">UNSEEN VARIANT DRILLS (${tr.variants.length} 道全音频变式)</div><h4 class="card-title">🎯 举一反三 · 跨场景变式实战</h4></div>
          ${graded ? `<span class="soft-pill" style="background:var(--green-soft);color:var(--green);">变式得分 ${graded.score} / ${graded.total}</span>` : ''}
        </div>

        <div style="display:grid;gap:18px;">
          ${tr.variants.map((v, idx) => `
            <div style="padding:16px;border-radius:14px;background:var(--surface-tint);border:1px solid var(--border);">
              <div class="card-head-row" style="margin-bottom:10px;">
                <div><span class="mut-badge mut-var">${escapeHtml(v.badge)}</span><strong style="margin-left:8px;font-size:15px;">${escapeHtml(v.title)}</strong></div>
                <span class="muted-note">${escapeHtml(v.instruction || '')}</span>
              </div>
              ${renderAudioPlayer(v.audioId, `变式音频 ${idx + 1} · ${v.scenario}`, v.accentLabel)}
              ${renderQuestionWidget(v, state.answers[v.id], graded ? graded.details[v.id] : null, 'listening')}
              <details style="margin-top:10px;" ${graded ? 'open' : ''}>
                <summary style="cursor:pointer;font-size:12.5px;font-weight:700;color:var(--listen);">点击展开 / 收起变式音频原文（支持单句精听）</summary>
                <div style="margin-top:8px;">${renderTranscriptHtml(v.lines, { showTags: Boolean(graded), blind: false, idPrefix: v.id, audioId: v.audioId })}</div>
              </details>
            </div>
          `).join('')}
        </div>

        <div class="practice-submit-bar">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-gold" id="btn-submit-l-transfer">提交全部变式检验 (+50 XP · 完成闭环)</button>
            <button type="button" class="btn btn-ghost" id="btn-reset-l-transfer">重练变式题</button>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-head-row"><h4 class="card-title">🔗 本题型高频同义替换迁移链</h4></div>
        <div class="chain-grid">${tr.paraphraseChain.map(c => `<div class="chain-card"><div class="chain-core">核心概念：${escapeHtml(c.coreMeaning)}</div><div class="chain-pills">${c.expressions.map(e => `<span class="chain-pill">${escapeHtml(e)}</span>`).join('')}</div></div>`).join('')}</div>
      </div>

      ${challenges.map((ch, cIdx) => {
        const eKey = `${item.id}_ex_${cIdx}`;
        const chosen = state.examinerAnswers[eKey];
        return `
          <div class="examiner-box">
            <h4>🧠 考官视角反推挑战 #${cIdx + 1}</h4>
            <p style="margin:0 0 10px;font-size:13.8px;font-weight:700;">${escapeHtml(ch.prompt)}</p>
            <div class="q-options">
              ${ch.options.map((opt, idx) => {
                let extraStyle = '';
                if (chosen !== undefined) {
                  if (idx === ch.correctIndex) extraStyle = 'border-color:var(--green);background:var(--green-soft);font-weight:700;';
                  else if (idx === chosen) extraStyle = 'border-color:var(--red);background:var(--red-soft);';
                }
                return `<button type="button" class="q-opt-label" style="text-align:left;${extraStyle}" data-exam-key="${escapeHtml(eKey)}" data-exam-opt="${idx}" data-exam-ans="${ch.correctIndex}"><span>${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}</span></button>`;
              }).join('')}
            </div>
            ${chosen !== undefined ? `<div class="q-feedback" style="margin-top:10px;"><strong class="${chosen === ch.correctIndex ? 'fb-status-ok' : 'fb-status-no'}">${chosen === ch.correctIndex ? '✅ 考官思维已打通！' : '💡 看看考官的真实出题逻辑：'}</strong><p class="wt-analysis" style="margin-top:4px;">${escapeHtml(ch.explanation)}</p></div>` : ''}
          </div>
        `;
      }).join('')}

      <div class="checklist-card">
        <h4>✅ 考场可复用自查清单</h4>
        <ul>${tr.checklist.map(c => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
      </div>
    `;

    bindAudioPlayers(container);
    bindQuestionInputs(container);

    container.querySelector('#btn-submit-l-transfer').addEventListener('click', () => {
      let score = 0;
      const details = {};
      tr.variants.forEach(v => {
        const g = gradeQuestion(v, state.answers[v.id]);
        details[v.id] = g;
        if (g.correct) score += 1;
        recordMistake({ skill: '听力', typeCode: item.code, typeName: item.name, stage: '举一反三' }, v, g);
      });
      const wasGraded = Boolean(state.gradedSets[setKey]);
      state.gradedSets[setKey] = { score, total: tr.variants.length, details };
      ensureTypeProgress(item.id).transfer = { score, total: tr.variants.length };
      playSfxFanfare();
      const xpGain = wasGraded ? 0 : (30 + score * 12);
      recordActivity(xpGain);
      renderListeningStudio();
      showToast(`🎉 举一反三批改：${score} / ${tr.variants.length}${xpGain ? `（+${xpGain} XP）` : ''}！`);
    });

    container.querySelector('#btn-reset-l-transfer').addEventListener('click', () => {
      delete state.gradedSets[setKey];
      tr.variants.forEach(v => delete state.answers[v.id]);
      saveState();
      renderListeningTransfer(container, item);
    });

    container.querySelectorAll('[data-exam-key]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ek = btn.dataset.examKey;
        const opt = parseInt(btn.dataset.examOpt, 10);
        const ans = parseInt(btn.dataset.examAns, 10);
        const firstTry = state.examinerAnswers[ek] === undefined;
        state.examinerAnswers[ek] = opt;
        if (opt === ans) playSfxCorrect(3); else playSfxWrong();
        recordActivity(firstTry && opt === ans ? 15 : 0);
        renderListeningTransfer(container, item);
      });
    });
  }

  /* ==================== READING STUDIO ==================== */
  function renderReadingStudio() {
    const types = getMergedReadingTypes();
    const bar = document.getElementById('reading-type-bar');
    bar.innerHTML = types.map(t => {
      const active = t.id === state.activeReadingType;
      const done = isTypeMastered(t.id);
      return `<button type="button" class="type-chip ${active ? 'active-read' : ''}" data-r-type="${t.id}"><span class="chip-code">${t.code}</span><span>${escapeHtml(t.name)}</span>${done ? '<span class="chip-check">✓</span>' : ''}</button>`;
    }).join('');
    bar.querySelectorAll('[data-r-type]').forEach(btn => {
      btn.addEventListener('click', () => { stopAllTimers(); state.activeReadingType = btn.dataset.rType; saveState(); renderReadingStudio(); });
    });

    const current = types.find(t => t.id === state.activeReadingType) || types[0];
    if (!current) return;
    const prog = ensureTypeProgress(current.id);
    document.querySelectorAll('#reading-stage-bar .stage-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.stage === state.activeReadingStage);
      btn.classList.toggle('completed', Boolean(prog[btn.dataset.stage]));
    });

    const container = document.getElementById('reading-stage-content');
    stopAllTimers();

    if (state.activeReadingStage === 'playbook') {
      container.innerHTML = renderPlaybookStage(current, 'reading');
      bindConceptDrills(container, () => renderReadingStudio());
      container.querySelectorAll('[data-mark-playbook]').forEach(btn => {
        btn.addEventListener('click', () => {
          const wasDone = ensureTypeProgress(current.id).playbook;
          ensureTypeProgress(current.id).playbook = true;
          state.activeReadingStage = 'lesson';
          playSfxCorrect(1);
          recordActivity(wasDone ? 0 : 20);
          renderReadingStudio();
        });
      });
    } else if (state.activeReadingStage === 'lesson') {
      renderReadingLesson(container, current);
    } else if (state.activeReadingStage === 'practice') {
      renderReadingPractice(container, current);
    } else if (state.activeReadingStage === 'transfer') {
      renderReadingTransfer(container, current);
    }
  }

  function renderReadingLesson(container, item) {
    const les = item.lesson;
    container.innerHTML = `
      <div class="split-layout">
        ${renderPassageHtml(les.title, les.topic, les.paragraphs, 'r-lesson-passage')}
        <div class="card">
          <div class="card-head-row"><div><div class="eyebrow eyebrow-read">INTERACTIVE WALKTHROUGH</div><h4 class="card-title">点击每张拆解卡片，左侧自动绿色高亮依据句</h4></div></div>
          <div class="walkthrough-list">
            ${les.walkthrough.map((w, idx) => `
              <div class="wt-card read-mode ${idx === 0 ? 'active' : ''}" data-r-wt-sents="${escapeHtml(w.evidenceSentenceIds.join(','))}">
                <div class="wt-top"><span class="wt-step-tag" style="background:var(--read);">${escapeHtml(w.step)}</span><span class="wt-ans-pill">答案：${escapeHtml(w.answer)}</span></div>
                <div class="wt-q">${escapeHtml(w.question)}</div>
                <div class="paraphrase-bridge"><span style="font-weight:800;color:var(--gold);">原文 ⇄ 题干</span><span class="pb-term">${escapeHtml(w.paraphrase[0])}</span><span class="pb-arrow">⇄</span><span class="pb-term">${escapeHtml(w.paraphrase[1])}</span></div>
                <p class="wt-analysis">${escapeHtml(w.analysis)}</p>
                ${w.whyNotOther ? `<div class="sop-tip" style="margin-top:8px;">⚖️ 排错关键：${escapeHtml(w.whyNotOther)}</div>` : ''}
              </div>
            `).join('')}
          </div>
          <div style="margin-top:16px;display:flex;justify-content:flex-end;">
            <button type="button" class="btn btn-read" id="btn-r-lesson-done">精讲看懂了 (+25 XP) · 进入 3 篇梯度实战 →</button>
          </div>
        </div>
      </div>
    `;

    bindPassageHighlighter(container);
    const cards = container.querySelectorAll('[data-r-wt-sents]');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        cards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        focusEvidenceSentences(container, card.dataset.rWtSents.split(',').filter(Boolean));
      });
    });
    if (cards.length) focusEvidenceSentences(container, cards[0].dataset.rWtSents.split(',').filter(Boolean));
    container.querySelector('#btn-r-lesson-done').addEventListener('click', () => {
      const wasDone = ensureTypeProgress(item.id).lesson;
      ensureTypeProgress(item.id).lesson = true;
      state.activeReadingStage = 'practice';
      playSfxCorrect(2);
      recordActivity(wasDone ? 0 : 25);
      renderReadingStudio();
    });
  }

  function startCountdown(timerKey, seconds, displayEl) {
    stopAllTimers();
    let remain = seconds;
    const renderT = () => { if (displayEl) displayEl.textContent = formatTime(remain); };
    renderT();
    activeTimers[timerKey] = setInterval(() => {
      remain = Math.max(0, remain - 1);
      renderT();
      if (remain === 0) { clearInterval(activeTimers[timerKey]); showToast('⏰ 建议参考用时已到，可继续作答或交卷复盘'); }
    }, 1000);
  }

  function renderReadingPractice(container, item) {
    const sets = item.practiceSets || [item.practice];
    const setIdx = Math.min(sets.length - 1, Math.max(0, state.activeReadingSetIdx[item.id] || 0));
    const pr = sets[setIdx];
    const setKey = `${pr.setId || item.id}_practice`;
    const graded = state.gradedSets[setKey] || null;

    const switcherHtml = `
      <div class="set-switcher-bar">
        <span style="font-size:12.5px;font-weight:800;color:var(--ink-2);">🎯 梯度实战篇章（共 ${sets.length} 篇）：</span>
        ${sets.map((s, idx) => {
          const sk = `${s.setId || item.id}_practice`;
          const gr = state.gradedSets[sk];
          return `<button type="button" class="set-tab-btn ${idx === setIdx ? 'active-read' : ''}" data-r-set-idx="${idx}">
            <span>${escapeHtml(s.setLabel || `Set ${idx + 1}`)}</span>
            ${gr ? `<span class="set-score-tag">${gr.score}/${gr.total}</span>` : `<span class="set-score-tag">${s.questions.length}题</span>`}
          </button>`;
        }).join('')}
      </div>
    `;

    const bankHtml = pr.wordBank ? `
      <div class="word-bank-box">
        <div class="word-bank-title">${escapeHtml(pr.wordBankTitle || '备选词库 / 选项池')}</div>
        <div class="word-bank-items">${pr.wordBank.map(w => `<span class="bank-chip"><strong>${escapeHtml(w.key)}</strong> · ${escapeHtml(w.text)}</span>`).join('')}</div>
      </div>
    ` : '';

    container.innerHTML = `
      ${switcherHtml}
      <div class="practice-header-bar">
        <div class="instruction-box">📌 做题指令：<span>${escapeHtml(pr.instruction)}</span></div>
        <div style="display:flex;gap:8px;align-items:center;">
          <span class="timer-pill">⏱️ 建议用时 <span id="r-practice-timer">${formatTime((pr.timeMinutes || 8) * 60)}</span></span>
          <button type="button" class="pill-btn" id="btn-start-r-timer">开始倒计时</button>
        </div>
      </div>

      <div class="split-layout">
        ${renderPassageHtml(pr.title, pr.topic, pr.paragraphs, 'r-practice-passage')}
        <div class="card">
          <div class="card-head-row">
            <h4 class="card-title">✍️ 实战答题区（共 ${pr.questions.length} 题）</h4>
            ${graded ? `<span class="soft-pill" style="background:var(--green-soft);color:var(--green);">得分 ${graded.score} / ${graded.total}</span>` : ''}
          </div>
          ${bankHtml}
          <div class="question-list">
            ${pr.questions.map(q => renderQuestionWidget(q, state.answers[q.id], graded ? graded.details[q.id] : null, 'reading')).join('')}
          </div>

          <div class="practice-submit-bar">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-read" id="btn-submit-r-practice">提交批改 &amp; 核验依据</button>
              <button type="button" class="btn btn-ghost" id="btn-reset-r-practice">重做本篇</button>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${setIdx < sets.length - 1 ? `<button type="button" class="btn btn-primary" id="btn-next-r-set">下一篇进阶实战 →</button>` : ''}
              <button type="button" class="btn btn-gold" id="btn-goto-r-transfer">Step 4：举一反三 →</button>
            </div>
          </div>

          ${graded ? `
            <div class="score-summary-box">
              <div><strong>本篇成绩：${graded.score} / ${graded.total}（正确率 ${Math.round((graded.score / graded.total) * 100)}%）</strong><div style="font-size:12.5px;color:#cbd5e1;margin-top:3px;">点击每题「定位原文依据」，左侧立刻绿色高亮！</div></div>
              <button type="button" class="btn btn-gold" data-jump-transfer-r>挑战举一反三 →</button>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    bindPassageHighlighter(container);
    bindQuestionInputs(container);
    container.querySelectorAll('[data-r-set-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        stopAllTimers();
        state.activeReadingSetIdx[item.id] = parseInt(btn.dataset.rSetIdx, 10);
        saveState();
        renderReadingPractice(container, item);
      });
    });

    const timerBtn = container.querySelector('#btn-start-r-timer');
    timerBtn.addEventListener('click', () => { startCountdown('r-practice', (pr.timeMinutes || 8) * 60, container.querySelector('#r-practice-timer')); timerBtn.textContent = '计时中...'; timerBtn.disabled = true; });

    container.querySelector('#btn-submit-r-practice').addEventListener('click', () => {
      stopAllTimers();
      let score = 0;
      const details = {};
      pr.questions.forEach(q => {
        const g = gradeQuestion(q, state.answers[q.id]);
        details[q.id] = g;
        if (g.correct) score += 1;
        recordMistake({ skill: '阅读', typeCode: item.code, typeName: item.name, stage: pr.setLabel || '实战练习' }, q, g);
      });
      const wasGraded = Boolean(state.gradedSets[setKey]);
      state.gradedSets[setKey] = { score, total: pr.questions.length, details };
      ensureTypeProgress(item.id).practice = { score, total: pr.questions.length };
      if (score === pr.questions.length) playSfxFanfare(); else if (score > 0) playSfxCorrect(score); else playSfxWrong();
      const xpGain = wasGraded ? 0 : (15 + score * 10);
      recordActivity(xpGain);
      renderReadingPractice(container, item);
      showToast(`阅读实战批改：${score} / ${pr.questions.length} 正确${xpGain ? `（+${xpGain} XP）` : ''}`);
    });

    container.querySelector('#btn-reset-r-practice').addEventListener('click', () => {
      delete state.gradedSets[setKey];
      pr.questions.forEach(q => delete state.answers[q.id]);
      saveState();
      renderReadingPractice(container, item);
    });

    const nextSetBtn = container.querySelector('#btn-next-r-set');
    if (nextSetBtn) nextSetBtn.addEventListener('click', () => {
      stopAllTimers();
      state.activeReadingSetIdx[item.id] = setIdx + 1;
      saveState();
      renderReadingPractice(container, item);
    });

    const goTransfer = () => { state.activeReadingStage = 'transfer'; saveState(); renderReadingStudio(); };
    container.querySelector('#btn-goto-r-transfer').addEventListener('click', goTransfer);
    const jumpBtn = container.querySelector('[data-jump-transfer-r]');
    if (jumpBtn) jumpBtn.addEventListener('click', goTransfer);
  }

  function renderReadingTransfer(container, item) {
    const tr = item.transfer;
    const minis = tr.transferMinis || [tr.crossTopicMini].filter(Boolean);
    const allQs = minis.flatMap(m => m.questions);
    const setKey = `${item.id}_transfer`;
    const graded = state.gradedSets[setKey] || null;
    const challenges = tr.examinerChallenges || [tr.examinerChallenge].filter(Boolean);

    container.innerHTML = `
      <div class="transfer-hero">
        <div class="eyebrow eyebrow-gold">STAGE 4 · TRANSFER &amp; MUTATION LAB</div>
        <h3>🔥 ${escapeHtml(item.code)} ${escapeHtml(item.name)} · 举一反三迁移实验室（${minis.length} 篇跨学科微文 · ${allQs.length} 题）</h3>
        <p>${escapeHtml(tr.intro)}</p>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-head-row"><h4 class="card-title">🧬 一句三变实验室：看 1–2 个词的改动如何翻转答案</h4></div>
        <div style="padding:12px 15px;border-radius:11px;background:var(--read-soft);border:1px solid var(--read-border);margin-bottom:12px;">
          <div style="font-size:12px;font-weight:800;color:var(--read);margin-bottom:3px;">${escapeHtml(tr.mutationLab.baseLabel || '原文母句')}</div>
          <div style="font-family:var(--font-serif);font-size:15px;color:var(--ink);">${escapeHtml(tr.mutationLab.baseSentence)}</div>
        </div>
        <div class="mutation-grid">
          ${tr.mutationLab.mutations.map(m => `<div class="mutation-card"><span class="mut-badge ${m.badgeClass || 'mut-var'}">${escapeHtml(m.verdict)}</span><div class="mut-quote">${escapeHtml(m.statement)}</div><div style="font-size:12px;font-weight:700;color:var(--accent);margin-bottom:5px;">关键改动：${escapeHtml(m.changedWords)}</div><p class="mut-why">${escapeHtml(m.why)}</p></div>`).join('')}
        </div>
      </div>

      ${minis.map((mini, mIdx) => {
        const bankHtml = mini.wordBank ? `<div class="word-bank-box"><div class="word-bank-title">${escapeHtml(mini.wordBankTitle || '备选选项池')}</div><div class="word-bank-items">${mini.wordBank.map(w => `<span class="bank-chip"><strong>${escapeHtml(w.key)}</strong> · ${escapeHtml(w.text)}</span>`).join('')}</div></div>` : '';
        return `
          <div class="card" style="margin-bottom:16px;">
            <div class="card-head-row">
              <div><div class="eyebrow eyebrow-gold">CROSS-DISCIPLINE TRANSFER #${mIdx + 1}</div><h4 class="card-title">🎯 跨学科迁移微文 ${mIdx + 1} · ${escapeHtml(mini.title)}</h4></div>
              <span class="soft-pill">${escapeHtml(mini.topic)}</span>
            </div>
            <div class="practice-header-bar" style="margin-bottom:14px;"><div class="instruction-box">📌 变式指令：<span>${escapeHtml(mini.instruction)}</span></div></div>
            <div class="split-layout">
              ${renderPassageHtml(mini.title, mini.topic, mini.paragraphs, `r-transfer-passage-${mIdx}`)}
              <div>
                ${bankHtml}
                <div class="question-list">${mini.questions.map(q => renderQuestionWidget(q, state.answers[q.id], graded ? graded.details[q.id] : null, 'reading')).join('')}</div>
              </div>
            </div>
          </div>
        `;
      }).join('')}

      <div class="practice-submit-bar" style="margin-bottom:16px;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-gold" id="btn-submit-r-transfer">提交全部迁移检验 (+50 XP · 完成闭环)</button>
          <button type="button" class="btn btn-ghost" id="btn-reset-r-transfer">重做迁移题</button>
        </div>
        ${graded ? `<span class="soft-pill" style="background:var(--green-soft);color:var(--green);">迁移总分 ${graded.score} / ${graded.total}</span>` : ''}
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-head-row"><h4 class="card-title">🔗 本题型高频同义替换迁移链</h4></div>
        <div class="chain-grid">${tr.paraphraseChain.map(c => `<div class="chain-card"><div class="chain-core">核心概念：${escapeHtml(c.coreMeaning)}</div><div class="chain-pills">${c.expressions.map(e => `<span class="chain-pill">${escapeHtml(e)}</span>`).join('')}</div></div>`).join('')}</div>
      </div>

      ${challenges.map((ch, cIdx) => {
        const eKey = `${item.id}_ex_${cIdx}`;
        const chosen = state.examinerAnswers[eKey];
        return `
          <div class="examiner-box">
            <h4>🧠 考官出题反推挑战 #${cIdx + 1}</h4>
            <p style="margin:0 0 10px;font-size:13.8px;font-weight:700;">${escapeHtml(ch.prompt)}</p>
            <div class="q-options">
              ${ch.options.map((opt, idx) => {
                let extraStyle = '';
                if (chosen !== undefined) {
                  if (idx === ch.correctIndex) extraStyle = 'border-color:var(--green);background:var(--green-soft);font-weight:700;';
                  else if (idx === chosen) extraStyle = 'border-color:var(--red);background:var(--red-soft);';
                }
                return `<button type="button" class="q-opt-label" style="text-align:left;${extraStyle}" data-r-exam-key="${escapeHtml(eKey)}" data-r-exam-opt="${idx}" data-r-exam-ans="${ch.correctIndex}"><span>${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}</span></button>`;
              }).join('')}
            </div>
            ${chosen !== undefined ? `<div class="q-feedback" style="margin-top:10px;"><strong class="${chosen === ch.correctIndex ? 'fb-status-ok' : 'fb-status-no'}">${chosen === ch.correctIndex ? '✅ 精准命中考官思路！' : '💡 看看考官真正的设题机制：'}</strong><p class="wt-analysis" style="margin-top:4px;">${escapeHtml(ch.explanation)}</p></div>` : ''}
          </div>
        `;
      }).join('')}

      <div class="checklist-card"><h4>✅ 本题型考场自查清单</h4><ul>${tr.checklist.map(c => `<li>${escapeHtml(c)}</li>`).join('')}</ul></div>
    `;

    bindPassageHighlighter(container);
    bindQuestionInputs(container);

    container.querySelector('#btn-submit-r-transfer').addEventListener('click', () => {
      let score = 0;
      const details = {};
      allQs.forEach(q => {
        const g = gradeQuestion(q, state.answers[q.id]);
        details[q.id] = g;
        if (g.correct) score += 1;
        recordMistake({ skill: '阅读', typeCode: item.code, typeName: item.name, stage: '举一反三' }, q, g);
      });
      const wasGraded = Boolean(state.gradedSets[setKey]);
      state.gradedSets[setKey] = { score, total: allQs.length, details };
      ensureTypeProgress(item.id).transfer = { score, total: allQs.length };
      playSfxFanfare();
      const xpGain = wasGraded ? 0 : (30 + score * 12);
      recordActivity(xpGain);
      renderReadingStudio();
      showToast(`🎉 举一反三迁移完成：${score} / ${allQs.length}${xpGain ? `（+${xpGain} XP）` : ''}！`);
    });

    container.querySelector('#btn-reset-r-transfer').addEventListener('click', () => {
      delete state.gradedSets[setKey];
      allQs.forEach(q => delete state.answers[q.id]);
      saveState();
      renderReadingTransfer(container, item);
    });

    container.querySelectorAll('[data-r-exam-key]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ek = btn.dataset.rExamKey;
        const opt = parseInt(btn.dataset.rExamOpt, 10);
        const ans = parseInt(btn.dataset.rExamAns, 10);
        const firstTry = state.examinerAnswers[ek] === undefined;
        state.examinerAnswers[ek] = opt;
        if (opt === ans) playSfxCorrect(3); else playSfxWrong();
        recordActivity(firstTry && opt === ans ? 15 : 0);
        renderReadingTransfer(container, item);
      });
    });
  }

  /* ==================== TAB 4: ARCADE, CONCEPTS & GYM ==================== */
  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function initMatchBoard(levelIdx, forceReset) {
    const bank = getMergedGymMock().paraphraseBank;
    const totalLevels = Math.max(1, Math.ceil(bank.length / 5));
    const safeLv = ((levelIdx % totalLevels) + totalLevels) % totalLevels;
    if (!forceReset && matchBoard.level === safeLv && matchBoard.left.length) return;
    const slice = bank.slice(safeLv * 5, safeLv * 5 + 5);
    matchBoard = { level: safeLv, totalLevels, left: slice, right: shuffleArr(slice), selectedLeft: null, matchedIds: {}, combo: 0, lastMatch: null };
  }

  function renderMatchArcade(container) {
    const bank = getMergedGymMock().paraphraseBank;
    const totalLevels = Math.max(1, Math.ceil(bank.length / 5));
    initMatchBoard(state.gymStats.matchLevel || 0, false);
    const clearedCount = Object.keys(state.gymStats.matchCleared || {}).length;
    const lvDone = Object.keys(matchBoard.matchedIds).length >= matchBoard.left.length;

    container.innerHTML = `
      <div class="arcade-hud">
        <div>
          <strong style="font-size:16px;">🎮 同义替换连连看 · 第 ${matchBoard.level + 1} / ${totalLevels} 关（共 ${bank.length} 组高频同替）</strong>
          <div style="font-size:12.5px;color:#cbd5e1;margin-top:2px;">点左侧「原文词」，再点右侧它的「同义双胞胎」配对消除，配对成功自动解锁双语例句！</div>
        </div>
        <div class="hud-stats">
          <span class="hud-chip">已通关：${clearedCount} / ${totalLevels}</span>
          <span class="hud-chip hud-chip-combo">🔥 连击 ×${matchBoard.combo}</span>
          <button type="button" class="audio-mini-btn" id="btn-match-prev">◀ 上一关</button>
          <button type="button" class="audio-mini-btn" id="btn-match-next">下一关 ▶</button>
        </div>
      </div>
      <div class="card">
        <div class="match-board">
          <div>
            <div class="match-col-title"><span>🟦 原文 / 音频原话</span><span class="muted-note">步骤 1：点选一个词</span></div>
            <div class="match-col">
              ${matchBoard.left.map(item => {
                const isM = Boolean(matchBoard.matchedIds[item.id]);
                const isS = matchBoard.selectedLeft === item.id;
                return `<button type="button" class="match-card ${isM ? 'matched' : (isS ? 'selected' : '')}" data-match-left="${item.id}" ${isM ? 'disabled' : ''}><span>${escapeHtml(item.original)}</span><span style="font-size:12px;opacity:0.75;">${isM ? '✅' : escapeHtml(item.category)}</span></button>`;
              }).join('')}
            </div>
          </div>
          <div>
            <div class="match-col-title"><span>🟩 题干 / 选项同义替换</span><span class="muted-note">步骤 2：点它的双胞胎</span></div>
            <div class="match-col">
              ${matchBoard.right.map(item => {
                const isM = Boolean(matchBoard.matchedIds[item.id]);
                return `<button type="button" class="match-card ${isM ? 'matched' : ''}" data-match-right="${item.id}" ${isM ? 'disabled' : ''}><span>${escapeHtml(item.paraphrase)}</span><span style="font-size:12px;opacity:0.75;">${isM ? '✅' : '配对'}</span></button>`;
              }).join('')}
            </div>
          </div>
        </div>
        ${matchBoard.lastMatch ? `
          <div class="match-feedback-strip" style="background:var(--green-soft);border-color:#a9dec0;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <div>
              <strong>✅ 配对成功：${escapeHtml(matchBoard.lastMatch.original)} ⇄ ${escapeHtml(matchBoard.lastMatch.paraphrase)}</strong>
              <div style="font-size:12.8px;color:var(--ink-2);margin-top:3px;">例句：${escapeHtml(matchBoard.lastMatch.contextEn)}（${escapeHtml(matchBoard.lastMatch.contextZh)}）· 💡 ${escapeHtml(matchBoard.lastMatch.note)}</div>
            </div>
            <button type="button" class="line-play-btn" data-play-para-id="${escapeHtml(matchBoard.lastMatch.id)}" data-play-para-text="${escapeHtml(matchBoard.lastMatch.original + '. ' + matchBoard.lastMatch.paraphrase)}">🔊 听英音读法</button>
          </div>
        ` : `<div class="match-feedback-strip">💡 玩法：先把左侧蓝色卡和右侧绿色卡连连看消除，每对成功即刻听英音 + 攒连击经验！</div>`}
        ${lvDone ? `
          <div class="score-summary-box">
            <div><strong>🎉 第 ${matchBoard.level + 1} 关完美通关！（+25 过关奖励 XP）</strong></div>
            <button type="button" class="btn btn-gold" id="btn-match-continue">挑战第 ${((matchBoard.level + 1) % totalLevels) + 1} 关 →</button>
          </div>
        ` : ''}
      </div>
    `;

    bindAudioPlayers(container);
    container.querySelectorAll('[data-match-left]').forEach(btn => {
      btn.addEventListener('click', () => { matchBoard.selectedLeft = btn.dataset.matchLeft; playTone(440, 0.06, 'sine', 0.07, 0); renderMatchArcade(container); });
    });
    container.querySelectorAll('[data-match-right]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!matchBoard.selectedLeft) { showToast('先在左边点选一个蓝色原文词哦！'); return; }
        const rid = btn.dataset.matchRight;
        if (rid === matchBoard.selectedLeft) {
          const item = matchBoard.left.find(x => x.id === rid);
          matchBoard.matchedIds[rid] = true;
          matchBoard.selectedLeft = null;
          matchBoard.combo += 1;
          matchBoard.lastMatch = item;
          if (matchBoard.combo > state.maxCombo) state.maxCombo = matchBoard.combo;
          playSfxCorrect(matchBoard.combo);
          const allCleared = Object.keys(matchBoard.matchedIds).length >= matchBoard.left.length;
          let bonus = 5 + Math.min(matchBoard.combo, 5) * 2;
          if (allCleared) {
            if (!state.gymStats.matchCleared[matchBoard.level]) bonus += 25;
            state.gymStats.matchCleared[matchBoard.level] = true;
            playSfxFanfare();
          }
          recordActivity(bonus);
          renderMatchArcade(container);
        } else {
          matchBoard.combo = 0;
          playSfxWrong();
          btn.classList.add('wrong-shake');
          setTimeout(() => btn.classList.remove('wrong-shake'), 360);
          showToast('😅 差一点！换个双胞胎试试～');
        }
      });
    });

    const goLv = (lv) => { state.gymStats.matchLevel = ((lv % totalLevels) + totalLevels) % totalLevels; saveState(); initMatchBoard(state.gymStats.matchLevel, true); renderMatchArcade(container); };
    container.querySelector('#btn-match-prev').addEventListener('click', () => goLv(matchBoard.level - 1));
    container.querySelector('#btn-match-next').addEventListener('click', () => goLv(matchBoard.level + 1));
    const cBtn = container.querySelector('#btn-match-continue');
    if (cBtn) cBtn.addEventListener('click', () => goLv(matchBoard.level + 1));
  }

  function renderTrapBlitz(container) {
    const cards = getMergedGymMock().trapBlitzCards;
    const solved = state.gymStats.blitzSolved || {};
    const curIdx = Math.min(cards.length - 1, Math.max(0, state.gymStats.blitzIndex || 0));
    const card = cards[curIdx];
    const okCount = Object.values(solved).filter(x => x && x.correct).length;
    const doneCount = Object.keys(solved).length;
    const curRes = card ? solved[card.id] : null;

    container.innerHTML = `
      <div class="arcade-hud">
        <div>
          <strong style="font-size:16px;">⚡ 考官陷阱闪电排雷 · 第 ${curIdx + 1} / ${cards.length} 题</strong>
          <div style="font-size:12.5px;color:#cbd5e1;margin-top:2px;">10 秒直觉分辨：下面这个做题操作是「安全真答案」还是「考官挖的坑」？</div>
        </div>
        <div class="hud-stats">
          <span class="hud-chip">排雷成功：${okCount} / ${doneCount}</span>
          <span class="hud-chip hud-chip-combo">🔥 连胜 ×${state.gymStats.blitzCombo || 0}</span>
          <button type="button" class="audio-mini-btn" id="btn-blitz-reset">重头再刷</button>
        </div>
      </div>
      ${card ? `
        <div class="card blitz-stage-card">
          <div class="card-head-row" style="margin-bottom:8px;">
            <span class="soft-pill" style="background:var(--gold-soft);color:var(--gold);">${escapeHtml(card.skill)}</span>
            <span class="muted-note">最高连胜纪录：${state.maxCombo} 连击</span>
          </div>
          <div class="blitz-quote-box">${escapeHtml(card.source)}</div>
          <div class="blitz-claim-box">🤔 考生做法 / 选项：${escapeHtml(card.claim)}</div>
          <div class="blitz-btn-row">
            <button type="button" class="blitz-big-btn blitz-btn-safe" data-blitz-guess="safe" ${curRes ? 'disabled' : ''}>✅ 没坑！完全安全正确</button>
            <button type="button" class="blitz-big-btn blitz-btn-trap" data-blitz-guess="trap" ${curRes ? 'disabled' : ''}>💣 有坑！是考官陷阱</button>
          </div>
          ${curRes ? `
            <div class="q-feedback" style="margin-top:14px;">
              <div class="q-fb-head">
                <span class="${curRes.correct ? 'fb-status-ok' : 'fb-status-no'}" style="font-size:15px;">${curRes.correct ? '🎉 火眼金睛！一秒识破！（+12 XP）' : '😅 哎呀踩雷啦！记住这次套路下次秒躲！'}</span>
                <span class="trap-tag">${escapeHtml(card.trapLabel)}</span>
              </div>
              <p class="wt-analysis" style="font-size:13.8px;margin-top:6px;">${escapeHtml(card.plainExplain)}</p>
              <div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-ghost btn-sm" id="btn-blitz-prev" ${curIdx === 0 ? 'disabled' : ''}>← 上一题</button>
                <button type="button" class="btn btn-gold" id="btn-blitz-next">${curIdx < cards.length - 1 ? '下一张排雷卡 →' : '循环复习第 1 题 ↺'}</button>
              </div>
            </div>
          ` : `
            <div style="margin-top:12px;display:flex;justify-content:space-between;">
              <button type="button" class="btn btn-ghost btn-sm" id="btn-blitz-prev" ${curIdx === 0 ? 'disabled' : ''}>← 上一题</button>
              <button type="button" class="btn btn-ghost btn-sm" id="btn-blitz-next">跳过这题 →</button>
            </div>
          `}
        </div>
      ` : ''}
    `;

    container.querySelectorAll('[data-blitz-guess]').forEach(btn => {
      btn.addEventListener('click', () => {
        const guessIsTrap = btn.dataset.blitzGuess === 'trap';
        const ok = guessIsTrap === card.isTrap;
        state.gymStats.blitzSolved[card.id] = { correct: ok, guessIsTrap };
        if (ok) {
          state.gymStats.blitzCombo = (state.gymStats.blitzCombo || 0) + 1;
          if (state.gymStats.blitzCombo > state.maxCombo) state.maxCombo = state.gymStats.blitzCombo;
          playSfxCorrect(state.gymStats.blitzCombo);
          recordActivity(12);
        } else {
          state.gymStats.blitzCombo = 0;
          playSfxWrong();
          recordMistake({ skill: card.skill.includes('听力') ? '听力' : '阅读', typeCode: '排雷', typeName: '陷阱闪电排雷', stage: '快打闯关' }, {
            id: `blitz_${card.id}`, prompt: `${card.source} ｜ ${card.claim}`, answer: card.isTrap ? '是考官陷阱' : '安全正确操作',
            trapType: card.trapLabel, explanation: card.plainExplain
          }, { correct: false, userDisplay: guessIsTrap ? '判为陷阱' : '判为安全', correctDisplay: card.isTrap ? '是考官陷阱' : '安全正确操作' });
          recordActivity(0);
        }
        renderTrapBlitz(container);
      });
    });
    const prev = container.querySelector('#btn-blitz-prev');
    if (prev) prev.addEventListener('click', () => { state.gymStats.blitzIndex = Math.max(0, curIdx - 1); saveState(); renderTrapBlitz(container); });
    const next = container.querySelector('#btn-blitz-next');
    if (next) next.addEventListener('click', () => { state.gymStats.blitzIndex = (curIdx + 1) % cards.length; saveState(); renderTrapBlitz(container); });
    container.querySelector('#btn-blitz-reset').addEventListener('click', () => { state.gymStats.blitzSolved = {}; state.gymStats.blitzIndex = 0; state.gymStats.blitzCombo = 0; saveState(); renderTrapBlitz(container); });
  }

  function renderConceptsHub(container) {
    const items = getMergedGymMock().conceptMicroQuizzes;
    const cats = ['全部'].concat(Array.from(new Set(items.map(x => x.category))));
    const curCat = state.gymStats.conceptCategory || '全部';
    const filtered = curCat === '全部' ? items : items.filter(x => x.category === curCat);
    const done = Object.keys(state.conceptQuizAnswers || {}).length;

    container.innerHTML = `
      <div class="card">
        <div class="filter-bar">
          <div class="filter-pills">
            ${cats.map(cat => `<button type="button" class="pill-btn ${curCat === cat ? 'active' : ''}" data-cquiz-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`).join('')}
          </div>
          <span class="soft-pill">已随堂测验：${done} / ${items.length}</span>
        </div>
        <div class="concept-accordion-grid">
          ${filtered.map((it, idx) => {
            const picked = state.conceptQuizAnswers[it.id];
            return `
              <div class="concept-card">
                <div class="concept-head">
                  <h5 class="concept-title">${idx + 1}. ${escapeHtml(it.title)}</h5>
                  <span class="soft-pill">${escapeHtml(it.category)}</span>
                </div>
                <p class="concept-explain">${escapeHtml(it.conceptSummary)}</p>
                <div class="eli5-rule" style="margin-bottom:10px;">📌 ${escapeHtml(it.formula)}</div>
                <div class="micro-drill-box">
                  <div class="micro-drill-q">⚡ 随堂检验：${escapeHtml(it.quiz.prompt)}</div>
                  <div class="micro-drill-opts">
                    ${it.quiz.options.map((opt, oIdx) => {
                      let cls = '';
                      if (picked !== undefined) {
                        if (oIdx === it.quiz.correctIndex) cls = 'is-right';
                        else if (oIdx === picked) cls = 'is-wrong';
                      }
                      return `<button type="button" class="micro-opt-btn ${cls}" data-cquiz-id="${escapeHtml(it.id)}" data-cquiz-opt="${oIdx}" data-cquiz-ans="${it.quiz.correctIndex}">${escapeHtml(opt)}</button>`;
                    }).join('')}
                  </div>
                  ${picked !== undefined ? `<div style="margin-top:8px;font-size:12.6px;color:${picked === it.quiz.correctIndex ? 'var(--green)' : 'var(--accent)'};font-weight:700;">${picked === it.quiz.correctIndex ? '✅ 概念拿捏！（+10 XP）' : '💡 复盘：'}${escapeHtml(it.quiz.explanation)}</div>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-cquiz-cat]').forEach(btn => {
      btn.addEventListener('click', () => { state.gymStats.conceptCategory = btn.dataset.cquizCat; saveState(); renderConceptsHub(container); });
    });
    container.querySelectorAll('[data-cquiz-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.cquizId;
        const opt = parseInt(btn.dataset.cquizOpt, 10);
        const ans = parseInt(btn.dataset.cquizAns, 10);
        const firstTry = state.conceptQuizAnswers[cid] === undefined;
        state.conceptQuizAnswers[cid] = opt;
        if (opt === ans) playSfxCorrect(2); else playSfxWrong();
        recordActivity(firstTry && opt === ans ? 10 : 0);
        renderConceptsHub(container);
      });
    });
  }

  /* ==================== GAME 3: ANSWER-WINDOW BUZZER (听音拍灯·抓答案窗) ==================== */
  let buzzerKeyHandler = null;
  function clearBuzzerShortcut() {
    if (buzzerKeyHandler) {
      document.removeEventListener('keydown', buzzerKeyHandler);
      buzzerKeyHandler = null;
    }
  }

  function renderBuzzerGame(container) {
    clearBuzzerShortcut();
    const levels = getMergedGymMock().buzzerLevels || [];
    if (!levels.length) { container.innerHTML = '<div class="card">出答案雷达题库加载中...</div>'; return; }
    const curIdx = Math.min(levels.length - 1, Math.max(0, state.gymStats.buzzerIndex || 0));
    const lv = levels[curIdx];
    const solvedMap = state.gymStats.buzzerSolved || {};
    const fuMap = state.gymStats.buzzerFollowUp || {};
    const res = solvedMap[lv.id] || null;
    const fuRes = fuMap[lv.id] || null;
    const hitCount = Object.values(solvedMap).filter(x => x && x.verdict === 'perfect').length;
    const timing = getDialogueTiming(lv.audioId);
    const totalDur = (timing && timing.duration) ? timing.duration : 20;

    // Build visual timeline segments if already buzzed
    let timelineHtml = '';
    if (res && timing && timing.lines) {
      const roleLabel = { cruise: '巡航', bait: '假窗陷阱', opener: '开窗信号', answer: '🎯答案窗', closer: '关窗' };
      const segs = lv.lines.map(ln => {
        const sp = timing.lines[ln.id];
        if (!sp) return '';
        const leftPct = Math.min(100, (sp[0] / totalDur) * 100);
        const widthPct = Math.max(2, ((sp[1] - sp[0]) / totalDur) * 100);
        const r = ln.role || 'cruise';
        return `<div class="bt-seg bt-seg-${r}" style="left:${leftPct.toFixed(2)}%;width:${widthPct.toFixed(2)}%;" title="${escapeHtml(roleLabel[r] || r)} (${sp[0].toFixed(1)}s–${sp[1].toFixed(1)}s)">${roleLabel[r] || ''}</div>`;
      }).join('');
      const pinPct = Math.min(99, Math.max(1, (res.hitSec / totalDur) * 100));
      timelineHtml = `
        <div class="buzzer-timeline-wrap">
          <div style="font-size:12px;font-weight:800;color:var(--ink-2);margin-bottom:5px;">📊 你的拍灯时机雷达（黑线 = 你在 ${res.hitSec.toFixed(1)}s 拍下按钮）</div>
          <div class="buzzer-timeline">
            ${segs}
            <div class="bt-marker" style="left:${pinPct.toFixed(2)}%;" title="你的拍灯时刻：${res.hitSec.toFixed(1)}s"></div>
          </div>
          <div class="bt-legend">
            <span>⬜ 巡航背景</span>
            <span>🟥 假窗陷阱</span>
            <span>🟦 开窗信号</span>
            <span>🟩 黄金答案窗</span>
            <span>🟨 关窗下一题</span>
          </div>
        </div>
      `;
    }

    const verdictBanner = res ? (() => {
      if (res.verdict === 'perfect') return `<span class="fb-status-ok" style="font-size:15.5px;">🎯 黄金窗口精准命中！（${res.hitSec.toFixed(1)}s · +20 XP）</span>`;
      if (res.verdict === 'bait') return `<span class="fb-status-no" style="font-size:15.5px;">💣 踩进假答案窗口啦！（${res.hitSec.toFixed(1)}s）— 考官先抛出干扰，真正开窗还在后头！</span>`;
      if (res.verdict === 'early') return `<span style="color:var(--gold);font-weight:800;font-size:15.5px;">⏳ 拍早了一点！（${res.hitSec.toFixed(1)}s）— 现在还在巡航背景区，耐心等前锚点落地再开机！</span>`;
      return `<span class="fb-status-no" style="font-size:15.5px;">⏰ 拍晚了一步！（${res.hitSec.toFixed(1)}s）— 窗口已经关闭滑进下一题了！</span>`;
    })() : '';

    container.innerHTML = `
      <div class="arcade-hud">
        <div>
          <strong style="font-size:16px;">🚨 听音拍灯 · 抓出答案窗口（第 ${curIdx + 1} / ${levels.length} 关）</strong>
          <div style="font-size:12.5px;color:#cbd5e1;margin-top:2px;">先看清题干 → 点 ▶ 播放真实录音 → 一听到“即将出答案的开窗信号或答案本身”，立刻拍下红按钮（或按空格键）！</div>
        </div>
        <div class="hud-stats">
          <span class="hud-chip">精准命中：${hitCount} / ${levels.length}</span>
          <span class="hud-chip hud-chip-combo">🔥 连击 ×${state.gymStats.buzzerCombo || 0}</span>
          <button type="button" class="audio-mini-btn" id="btn-bw-prev">◀ 上一关</button>
          <button type="button" class="audio-mini-btn" id="btn-bw-next">下一关 ▶</button>
        </div>
      </div>

      <div class="card buzzer-card">
        <div class="card-head-row" style="margin-bottom:10px;">
          <div>
            <span class="matrix-code matrix-code-listen">${escapeHtml(lv.part)}</span>
            <strong style="margin-left:7px;font-size:15.5px;">${escapeHtml(lv.title)}</strong>
          </div>
          <span class="soft-pill" style="background:var(--gold-soft);color:var(--gold);">窗口类型：${escapeHtml(lv.windowType)}</span>
        </div>

        <div class="buzzer-stem-box">
          <div class="buzzer-stem-label">📌 目标考题（只盯这一题，过滤一切无关闲聊！）</div>
          <div class="buzzer-stem-text">${escapeHtml(lv.questionStem)}</div>
          <div style="font-size:12.5px;color:var(--ink-2);margin-top:5px;">💡 雷达提示：${escapeHtml(lv.targetHint)}</div>
        </div>

        ${renderAudioPlayer(lv.audioId, `拍灯实战 #${curIdx + 1} · ${lv.title}`, lv.accentLabel)}

        <div class="buzzer-arena">
          <button type="button" class="buzzer-big-btn" id="btn-hit-buzzer" ${res ? 'disabled' : ''}>
            ${res ? '✅ 本关已完成拍灯判定（可点下方重玩本关）' : '🚨 答案要来了！点击锁定窗口（或按 Space 空格键）'}
          </button>
          <div class="muted-note" id="buzzer-live-hint">
            ${res ? '查看下方时间轴与原文拆解，确认你听到了真正的开窗信号！' : '操作：① 先点上方 ▶ 播放音频 → ② 听到开窗词/答案瞬间立刻拍灯！'}
          </div>
          ${timelineHtml}
        </div>

        ${res ? `
          <div class="q-feedback" style="margin-top:12px;">
            <div class="q-fb-head">${verdictBanner}</div>
            <div class="paraphrase-bridge" style="margin:8px 0;">
              <span style="font-weight:800;color:var(--listen);">🚪 开窗上边界</span>
              <span class="pb-term">${escapeHtml(lv.openerCue)}</span>
              <span class="pb-arrow">→</span>
              <span style="font-weight:800;color:var(--accent);">🚧 关窗下边界</span>
              <span class="pb-term">${escapeHtml(lv.closerCue)}</span>
            </div>

            ${lv.followUpQ ? `
              <div class="micro-drill-box" style="margin:10px 0;">
                <div class="micro-drill-q">🎯 乘胜追击：${escapeHtml(lv.followUpQ.prompt)}</div>
                <div class="micro-drill-opts">
                  ${lv.followUpQ.options.map(opt => {
                    const key = opt.split('.')[0].trim();
                    let cls = '';
                    if (fuRes) {
                      if (key === lv.followUpQ.answer) cls = 'is-right';
                      else if (key === fuRes.picked) cls = 'is-wrong';
                    }
                    return `<button type="button" class="micro-opt-btn ${cls}" data-bw-fu="${escapeHtml(key)}">${escapeHtml(opt)}</button>`;
                  }).join('')}
                </div>
                ${fuRes ? `<div style="margin-top:7px;font-size:12.6px;font-weight:700;color:${fuRes.correct ? 'var(--green)' : 'var(--accent)'};">${fuRes.correct ? '✅ 抓词也满分！（+10 XP）' : `💡 正确答案是 ${lv.followUpQ.answer}：`}${escapeHtml(lv.followUpQ.explanation)}</div>` : ''}
              </div>
            ` : ''}

            <details open style="margin-top:10px;">
              <summary style="cursor:pointer;font-size:12.8px;font-weight:800;color:var(--listen);">查看逐句窗口分解（支持点击任意「🔊 精听此句」回听开窗信号）</summary>
              <div style="margin-top:8px;">
                ${renderTranscriptHtml(lv.lines, { showTags: true, blind: false, idPrefix: `bw_${lv.id}`, audioId: lv.audioId })}
              </div>
            </details>

            <div style="margin-top:14px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-ghost btn-sm" id="btn-bw-retry">↺ 重玩本关</button>
              <button type="button" class="btn btn-gold" id="btn-bw-next-main">${curIdx < levels.length - 1 ? '挑战下一关 →' : '回到第 1 关循环训练 ↺'}</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;

    bindAudioPlayers(container);

    const evaluateBuzz = () => {
      state.gymStats.buzzerSolved = state.gymStats.buzzerSolved || {};
      state.gymStats.buzzerFollowUp = state.gymStats.buzzerFollowUp || {};
      if (state.gymStats.buzzerSolved[lv.id]) return;
      const audioEl = container.querySelector(`[data-audio-el="${lv.audioId}"]`);
      if (!audioEl || (audioEl.currentTime <= 0.05 && audioEl.paused)) {
        showToast('🎧 请先点上方 ▶ 播放录音，听到信号再拍灯！');
        return;
      }
      const hitSec = audioEl.currentTime;
      try { audioEl.pause(); } catch (e) {}

      let verdict = 'early';
      if (timing && timing.lines) {
        const openerSpans = lv.lines.filter(l => l.role === 'opener').map(l => timing.lines[l.id]).filter(Boolean);
        const ansSpans = lv.lines.filter(l => l.role === 'answer').map(l => timing.lines[l.id]).filter(Boolean);
        const baitSpans = lv.lines.filter(l => l.role === 'bait').map(l => timing.lines[l.id]).filter(Boolean);
        const closerSpans = lv.lines.filter(l => l.role === 'closer').map(l => timing.lines[l.id]).filter(Boolean);

        const winStart = openerSpans.length ? openerSpans[0][0] : (ansSpans.length ? ansSpans[0][0] : 0);
        const winEnd = ansSpans.length ? (ansSpans[ansSpans.length - 1][1] + 0.8) : totalDur;

        if (hitSec >= winStart - 0.35 && hitSec <= winEnd) {
          verdict = 'perfect';
        } else if (baitSpans.some(sp => hitSec >= sp[0] - 0.2 && hitSec <= sp[1] + 0.2)) {
          verdict = 'bait';
        } else if (closerSpans.length && hitSec >= closerSpans[0][0]) {
          verdict = 'late';
        } else if (hitSec > winEnd) {
          verdict = 'late';
        } else {
          verdict = 'early';
        }
      }

      state.gymStats.buzzerSolved[lv.id] = { hitSec, verdict };
      if (verdict === 'perfect') {
        state.gymStats.buzzerCombo = (state.gymStats.buzzerCombo || 0) + 1;
        if (state.gymStats.buzzerCombo > state.maxCombo) state.maxCombo = state.gymStats.buzzerCombo;
        playSfxCorrect(state.gymStats.buzzerCombo + 1);
        recordActivity(20);
      } else {
        state.gymStats.buzzerCombo = 0;
        playSfxWrong();
        recordActivity(5);
      }
      renderBuzzerGame(container);
    };

    const buzzBtn = container.querySelector('#btn-hit-buzzer');
    if (buzzBtn) buzzBtn.addEventListener('click', evaluateBuzz);

    if (!res) {
      buzzerKeyHandler = (e) => {
        if (e.code === 'Space' && state.activeTab === 'gym' && state.activeGymSub === 'buzzer') {
          const tag = (document.activeElement && document.activeElement.tagName) || '';
          if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
            e.preventDefault();
            evaluateBuzz();
          }
        }
      };
      document.addEventListener('keydown', buzzerKeyHandler);
    }

    container.querySelectorAll('[data-bw-fu]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.gymStats.buzzerFollowUp = state.gymStats.buzzerFollowUp || {};
        const picked = btn.dataset.bwFu;
        const first = !state.gymStats.buzzerFollowUp[lv.id];
        const ok = picked === lv.followUpQ.answer;
        state.gymStats.buzzerFollowUp[lv.id] = { picked, correct: ok };
        if (ok) playSfxCorrect(2); else playSfxWrong();
        recordActivity(first && ok ? 10 : 0);
        renderBuzzerGame(container);
      });
    });

    const goLv = (n) => {
      stopAllAudio();
      state.gymStats.buzzerIndex = ((n % levels.length) + levels.length) % levels.length;
      saveState();
      renderBuzzerGame(container);
    };
    container.querySelector('#btn-bw-prev').addEventListener('click', () => goLv(curIdx - 1));
    container.querySelector('#btn-bw-next').addEventListener('click', () => goLv(curIdx + 1));
    const nextMain = container.querySelector('#btn-bw-next-main');
    if (nextMain) nextMain.addEventListener('click', () => goLv(curIdx + 1));
    const retryBtn = container.querySelector('#btn-bw-retry');
    if (retryBtn) retryBtn.addEventListener('click', () => {
      delete state.gymStats.buzzerSolved[lv.id];
      delete state.gymStats.buzzerFollowUp[lv.id];
      saveState();
      renderBuzzerGame(container);
    });
  }

  /* ==================== GAME 4: BRACKET THE ZONE (划出答案范围·实听框句营) ==================== */
  function renderBracketGame(container) {
    clearBuzzerShortcut();
    const levels = getMergedGymMock().bracketLevels || [];
    if (!levels.length) { container.innerHTML = '<div class="card">划范围训练题库加载中...</div>'; return; }
    const curIdx = Math.min(levels.length - 1, Math.max(0, state.gymStats.bracketIndex || 0));
    const lv = levels[curIdx];
    const draftMap = state.gymStats.bracketDraft || {};
    const draft = draftMap[lv.id] || { openerId: '', answerId: '', word: '' };
    const solvedMap = state.gymStats.bracketSolved || {};
    const res = solvedMap[lv.id] || null;
    const perfectCount = Object.values(solvedMap).filter(x => x && x.zoneOk && x.wordOk).length;

    container.innerHTML = `
      <div class="arcade-hud">
        <div>
          <strong style="font-size:16px;">🖍️ 划出答案范围 · 实听框句训练营（第 ${curIdx + 1} / ${levels.length} 关）</strong>
          <div style="font-size:12.5px;color:#cbd5e1;margin-top:2px;">边听真实音频，边亲手标出「🚪 开窗定位句（上边界）」与「🎯 答案所在句（划出范围）」，再填出窗口里的关键词！</div>
        </div>
        <div class="hud-stats">
          <span class="hud-chip">精准框词：${perfectCount} / ${levels.length}</span>
          <button type="button" class="audio-mini-btn" id="btn-br-prev">◀ 上一关</button>
          <button type="button" class="audio-mini-btn" id="btn-br-next">下一关 ▶</button>
        </div>
      </div>

      <div class="card buzzer-card">
        <div class="card-head-row" style="margin-bottom:10px;">
          <div>
            <span class="matrix-code matrix-code-listen">${escapeHtml(lv.part)}</span>
            <strong style="margin-left:7px;font-size:15.5px;">${escapeHtml(lv.title)}</strong>
          </div>
          <span class="soft-pill" style="background:var(--read-soft);color:var(--read);">技巧：${escapeHtml(lv.strategyTag)}</span>
        </div>

        <div class="buzzer-stem-box">
          <div class="buzzer-stem-label">📌 目标填空题干</div>
          <div class="buzzer-stem-text">${escapeHtml(lv.questionStem)}</div>
        </div>

        ${renderAudioPlayer(lv.audioId, `划范围实战 #${curIdx + 1} · ${lv.title}`, lv.accentLabel)}

        <div style="margin:12px 0 8px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <strong style="font-size:14px;">📝 步骤 1：点击句子右侧按钮，划出「开窗句」与「答案范围句」</strong>
          <span class="muted-note">可先盲听一遍，再对照文本划定上下边界</span>
        </div>

        <div class="transcript-box" style="margin-bottom:14px;">
          ${lv.lines.map((line, i) => {
            const isOp = draft.openerId === line.id;
            const isAn = draft.answerId === line.id;
            let pickCls = '';
            if (isOp && isAn) pickCls = 'picked-both';
            else if (isAn) pickCls = 'picked-answer';
            else if (isOp) pickCls = 'picked-opener';

            let truthCls = '';
            let truthBadge = '';
            if (res) {
              if (line.id === lv.answerLineId) { truthCls = 'truth-answer'; truthBadge += '<span class="line-note-chip line-note-answer">✅ 黄金答案范围</span>'; }
              if (line.id === lv.openerLineId) { truthCls = truthCls || 'truth-opener'; truthBadge += '<span class="line-note-chip line-note-anchor">🚪 上边界开窗句</span>'; }
              if (line.id === lv.closerLineId) { truthCls = 'truth-closer'; truthBadge += '<span class="line-note-chip line-note-trap">🚧 下边界关窗句（跳下一题！）</span>'; }
            }

            return `
              <div class="bracket-line-card transcript-line ${pickCls} ${truthCls}" data-line-id="${escapeHtml(line.id)}">
                <div class="line-header">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="speaker-badge ${i % 2 === 1 ? 'alt' : ''}">第 ${i + 1} 句 · ${escapeHtml(line.speaker)}</span>
                    <button type="button" class="line-play-btn" data-play-audio-id="${escapeHtml(lv.audioId)}" data-play-line-id="${escapeHtml(line.id)}">🔊 精听此句</button>
                  </div>
                  <div class="bracket-actions">
                    <button type="button" class="bracket-tag-btn ${isOp ? 'active-opener' : ''}" data-br-opener="${escapeHtml(line.id)}" ${res ? 'disabled' : ''}>🚪 标为开窗句</button>
                    <button type="button" class="bracket-tag-btn ${isAn ? 'active-answer' : ''}" data-br-answer="${escapeHtml(line.id)}" ${res ? 'disabled' : ''}>🎯 框为答案句</button>
                  </div>
                </div>
                <div class="line-text">${res ? formatTaggedLine(line) : escapeHtml(line.text)}</div>
                ${res && line.zh ? `<div class="line-zh">${escapeHtml(line.zh)}</div>` : ''}
                ${truthBadge ? `<div class="line-notes-list">${truthBadge}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div style="padding:14px 16px;border-radius:12px;background:var(--surface-tint);border:1px solid var(--border);margin-bottom:14px;">
          <strong style="display:block;font-size:13.8px;margin-bottom:7px;">✍️ 步骤 2：在你框出的答案范围内，填入听到的准确答案词</strong>
          <input type="text" class="q-input" id="input-br-word" value="${escapeHtml(draft.word || '')}" placeholder="输入英文答案词..." ${res ? 'disabled' : ''} autocomplete="off" spellcheck="false" />
        </div>

        <div class="practice-submit-bar">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-listen" id="btn-submit-br" ${res ? 'disabled' : ''}>提交范围划定 &amp; 核验答案</button>
            <button type="button" class="btn btn-ghost" id="btn-reset-br">重划本关</button>
          </div>
          <button type="button" class="btn btn-gold" id="btn-br-next-main">${curIdx < levels.length - 1 ? '下一关划范围 →' : '回到第 1 关 ↺'}</button>
        </div>

        ${res ? `
          <div class="q-feedback" style="margin-top:12px;">
            <div class="q-fb-head">
              <span class="${(res.zoneOk && res.wordOk) ? 'fb-status-ok' : 'fb-status-no'}" style="font-size:15px;">
                ${(res.zoneOk && res.wordOk) ? '🎯 完美！开窗范围与抓词双双命中！（+25 XP）' : '📊 范围与抓词诊断结果：'}
              </span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin:7px 0;font-size:12.8px;font-weight:700;">
              <span class="soft-pill" style="background:${res.openerOk ? 'var(--green-soft)' : 'var(--red-soft)'};color:${res.openerOk ? 'var(--green)' : 'var(--red)'};">${res.openerOk ? '✅ 上边界开窗句准确' : '❌ 上边界开窗句偏了'}</span>
              <span class="soft-pill" style="background:${res.zoneOk ? 'var(--green-soft)' : 'var(--red-soft)'};color:${res.zoneOk ? 'var(--green)' : 'var(--red)'};">${res.zoneOk ? '✅ 答案范围句精准' : '❌ 答案范围句框偏了'}</span>
              <span class="soft-pill" style="background:${res.wordOk ? 'var(--green-soft)' : 'var(--red-soft)'};color:${res.wordOk ? 'var(--green)' : 'var(--red)'};">${res.wordOk ? `✅ 答案词正确（${escapeHtml(lv.answerWord)}）` : `❌ 正确答案词：${escapeHtml(lv.answerWord)}`}</span>
            </div>
            <p class="wt-analysis" style="font-size:13.5px;">🧭 <strong>上下边界拆解：</strong>${escapeHtml(lv.boundaryExplain)}</p>
          </div>
        ` : ''}
      </div>
    `;

    bindAudioPlayers(container);

    const saveDraft = (patch) => {
      state.gymStats.bracketDraft = state.gymStats.bracketDraft || {};
      state.gymStats.bracketDraft[lv.id] = Object.assign({}, draft, patch);
      saveState();
    };

    container.querySelectorAll('[data-br-opener]').forEach(btn => {
      btn.addEventListener('click', () => {
        playTone(480, 0.06, 'sine', 0.07, 0);
        saveDraft({ openerId: btn.dataset.brOpener });
        renderBracketGame(container);
      });
    });

    container.querySelectorAll('[data-br-answer]').forEach(btn => {
      btn.addEventListener('click', () => {
        playTone(580, 0.06, 'sine', 0.07, 0);
        saveDraft({ answerId: btn.dataset.brAnswer });
        renderBracketGame(container);
      });
    });

    const wordInp = container.querySelector('#input-br-word');
    if (wordInp) {
      wordInp.addEventListener('input', () => saveDraft({ word: wordInp.value }));
    }

    const submitBtn = container.querySelector('#btn-submit-br');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        state.gymStats.bracketSolved = state.gymStats.bracketSolved || {};
        const curD = (state.gymStats.bracketDraft && state.gymStats.bracketDraft[lv.id]) || draft;
        if (!curD.answerId) {
          showToast('请先点击某一句的「🎯 框为答案句」划出答案范围！');
          return;
        }
        const openerOk = curD.openerId === lv.openerLineId;
        const zoneOk = curD.answerId === lv.answerLineId;
        const accepted = [lv.answerWord].concat(lv.acceptedAnswers || []).map(normalizeAns);
        const wordOk = accepted.includes(normalizeAns(curD.word));
        const firstTry = !state.gymStats.bracketSolved[lv.id];
        state.gymStats.bracketSolved[lv.id] = { openerOk, zoneOk, wordOk };
        if (zoneOk && wordOk) {
          playSfxFanfare();
          recordActivity(firstTry ? 25 : 0);
        } else if (zoneOk || wordOk) {
          playSfxCorrect(1);
          recordActivity(firstTry ? 10 : 0);
        } else {
          playSfxWrong();
          recordActivity(0);
        }
        renderBracketGame(container);
      });
    }

    container.querySelector('#btn-reset-br').addEventListener('click', () => {
      if (state.gymStats.bracketSolved) delete state.gymStats.bracketSolved[lv.id];
      if (state.gymStats.bracketDraft) delete state.gymStats.bracketDraft[lv.id];
      saveState();
      renderBracketGame(container);
    });

    const goLv = (n) => {
      stopAllAudio();
      state.gymStats.bracketIndex = ((n % levels.length) + levels.length) % levels.length;
      saveState();
      renderBracketGame(container);
    };
    container.querySelector('#btn-br-prev').addEventListener('click', () => goLv(curIdx - 1));
    container.querySelector('#btn-br-next').addEventListener('click', () => goLv(curIdx + 1));
    container.querySelector('#btn-br-next-main').addEventListener('click', () => goLv(curIdx + 1));
  }

  function renderGym() {
    clearBuzzerShortcut();
    const data = getMergedGymMock();
    document.querySelectorAll('#gym-subtab-bar .subtab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.gym === state.activeGymSub);
    });
    const container = document.getElementById('gym-content');
    stopAllAudio();

    if (state.activeGymSub === 'buzzer') {
      renderBuzzerGame(container);
    } else if (state.activeGymSub === 'bracket') {
      renderBracketGame(container);
    } else if (state.activeGymSub === 'match') {
      renderMatchArcade(container);
    } else if (state.activeGymSub === 'blitz') {
      renderTrapBlitz(container);
    } else if (state.activeGymSub === 'concepts') {
      renderConceptsHub(container);
    } else if (state.activeGymSub === 'paraphrase') {
      const bank = data.paraphraseBank;
      const categories = ['全部'].concat(Array.from(new Set(bank.map(x => x.category))));
      const curCat = state.gymStats.paraCategory || '全部';
      const search = (state.gymStats.paraSearch || '').trim().toLowerCase();
      const masked = Boolean(state.gymStats.paraMasked);
      const filtered = bank.filter(item => {
        if (curCat !== '全部' && item.category !== curCat) return false;
        if (search && !`${item.original} ${item.paraphrase} ${item.contextEn} ${item.contextZh} ${item.note}`.toLowerCase().includes(search)) return false;
        return true;
      });
      container.innerHTML = `
        <div class="card">
          <div class="filter-bar">
            <div class="filter-pills">${categories.map(cat => `<button type="button" class="pill-btn ${curCat === cat ? 'active' : ''}" data-para-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`).join('')}</div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <input type="text" class="search-input" id="para-search-input" value="${escapeHtml(state.gymStats.paraSearch || '')}" placeholder="搜索英文词或中文释义..." />
              <button type="button" class="pill-btn ${masked ? 'active' : ''}" id="btn-toggle-para-mask">${masked ? '🧠 自测遮罩 开（点右侧揭晓）' : '🧠 开启自测遮罩'}</button>
            </div>
          </div>
          <div class="muted-note" style="margin-bottom:12px;">共匹配 ${filtered.length} / ${bank.length} 组剑雅高频同义替换 · 每条均配备真实英音 MP3 朗读</div>
          <div class="para-grid">
            ${filtered.map(item => `
              <div class="para-card">
                <div class="para-top">
                  <span class="soft-pill">${escapeHtml(item.category)} · ${escapeHtml(item.skill)}</span>
                  <button type="button" class="line-play-btn" data-play-para-id="${escapeHtml(item.id)}" data-play-para-text="${escapeHtml(item.original + '. ' + item.paraphrase)}">🔊 英音朗读</button>
                </div>
                <div class="para-pair-row"><span class="para-orig">${escapeHtml(item.original)}</span><span class="pb-arrow">⇄</span><span class="para-target ${masked ? 'quiz-masked' : ''}" data-unmask>${escapeHtml(item.paraphrase)}</span></div>
                <p class="para-ctx"><strong>例句：</strong>${escapeHtml(item.contextEn)}</p>
                <div class="para-note">${escapeHtml(item.contextZh)} ｜ 💡 ${escapeHtml(item.note)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      bindAudioPlayers(container);
      container.querySelectorAll('[data-para-cat]').forEach(btn => btn.addEventListener('click', () => { state.gymStats.paraCategory = btn.dataset.paraCat; saveState(); renderGym(); }));
      const sInp = container.querySelector('#para-search-input');
      sInp.addEventListener('input', () => {
        state.gymStats.paraSearch = sInp.value; saveState(); renderGym();
        const rf = document.getElementById('para-search-input');
        if (rf) { rf.focus(); rf.setSelectionRange(rf.value.length, rf.value.length); }
      });
      container.querySelector('#btn-toggle-para-mask').addEventListener('click', () => { state.gymStats.paraMasked = !state.gymStats.paraMasked; saveState(); renderGym(); });
      container.querySelectorAll('[data-unmask]').forEach(el => el.addEventListener('click', () => el.classList.toggle('quiz-masked')));

    } else if (state.activeGymSub === 'distractor') {
      const clips = data.distractorClips;
      const solved = state.gymStats.distractorSolved || {};
      const okCount = Object.values(solved).filter(x => x && x.correct).length;
      container.innerHTML = `
        <div class="practice-header-bar">
          <div class="instruction-box">💣 听力实听拆弹器：已拆弹 <span>${Object.keys(solved).length} / ${clips.length}</span> ｜ 成功避坑 <span>${okCount}</span> 题</div>
          <button type="button" class="pill-btn" id="btn-reset-distractors">重置全部拆弹记录</button>
        </div>
        <div style="display:grid;gap:14px;">
          ${clips.map((c, idx) => {
            const res = solved[c.id];
            return `
              <div class="card ${res ? (res.correct ? 'q-correct' : 'q-wrong') : ''}">
                <div class="card-head-row" style="margin-bottom:10px;">
                  <div><span class="q-num">拆弹 #${idx + 1}</span><strong>${escapeHtml(c.scenario)}</strong></div>
                  <span class="trap-tag">${escapeHtml(c.trapCategory)}</span>
                </div>
                ${renderAudioPlayer(c.audioId, `干扰实听片段 #${idx + 1}`, c.accentLabel)}
                <div class="q-prompt" style="margin-bottom:10px;">${escapeHtml(c.question)}</div>
                <div class="q-options">
                  ${c.options.map(opt => {
                    const key = opt.split('.')[0].trim();
                    const picked = res && res.picked === key;
                    let st = '';
                    if (res) { if (key === c.answer) st = 'border-color:var(--green);background:var(--green-soft);font-weight:700;'; else if (picked) st = 'border-color:var(--red);background:var(--red-soft);'; }
                    return `<button type="button" class="q-opt-label" style="text-align:left;${st}" data-dist-id="${escapeHtml(c.id)}" data-dist-opt="${escapeHtml(key)}"><span>${escapeHtml(opt)}</span></button>`;
                  }).join('')}
                </div>
                ${res ? `<div class="q-feedback"><div class="q-fb-head"><span class="${res.correct ? 'fb-status-ok' : 'fb-status-no'}">${res.correct ? '✅ 成功避坑！（+12 XP）' : `❌ 踩坑啦！正确答案是 ${escapeHtml(c.answer)}`}</span></div><p class="wt-analysis" style="margin-bottom:8px;">${escapeHtml(c.trapExplanation)}</p>${renderTranscriptHtml(c.lines, { showTags: true, blind: false, idPrefix: `dist_${c.id}`, audioId: c.audioId })}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
      bindAudioPlayers(container);
      container.querySelector('#btn-reset-distractors').addEventListener('click', () => { state.gymStats.distractorSolved = {}; saveState(); renderGym(); });
      container.querySelectorAll('[data-dist-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cid = btn.dataset.distId, picked = btn.dataset.distOpt;
          const clip = clips.find(x => x.id === cid);
          if (!clip) return;
          const firstTry = !state.gymStats.distractorSolved[cid];
          const ok = picked === clip.answer;
          state.gymStats.distractorSolved[cid] = { picked, correct: ok };
          if (ok) playSfxCorrect(2); else playSfxWrong();
          recordMistake({ skill: '听力', typeCode: '拆弹', typeName: '干扰项特训', stage: '实听拆弹' }, { id: `dist_${cid}`, prompt: `${clip.scenario}：${clip.question}`, answer: clip.answer, trapType: clip.trapCategory, explanation: clip.trapExplanation, paraphrasePair: clip.paraphrasePair }, { correct: ok, userDisplay: picked, correctDisplay: clip.answer });
          recordActivity(firstTry && ok ? 12 : 0);
          renderGym();
        });
      });

    } else if (state.activeGymSub === 'tfng') {
      const items = data.tfngArena;
      const solved = state.gymStats.tfngSolved || {};
      const okCount = Object.values(solved).filter(x => x && x.correct).length;
      container.innerHTML = `
        <div class="practice-header-bar">
          <div class="instruction-box">⚖️ T/F/NG &amp; Y/N/NG 极限辨析沙盒：已完成 <span>${Object.keys(solved).length} / ${items.length}</span> ｜ 精准判断 <span>${okCount}</span> 题</div>
          <button type="button" class="pill-btn" id="btn-reset-tfng-arena">重置沙盒记录</button>
        </div>
        <div style="display:grid;gap:14px;">
          ${items.map((it, idx) => {
            const res = solved[it.id];
            const opts = it.mode === 'ynng' ? ['YES', 'NO', 'NOT GIVEN'] : ['TRUE', 'FALSE', 'NOT GIVEN'];
            return `
              <div class="card ${res ? (res.correct ? 'q-correct' : 'q-wrong') : ''}">
                <div class="card-head-row" style="margin-bottom:8px;">
                  <div><span class="q-num">#${idx + 1}</span><span class="soft-pill">${escapeHtml(it.topic)}</span></div>
                  ${res ? `<span class="trap-tag">${escapeHtml(it.trapType)}</span>` : ''}
                </div>
                <div style="padding:11px 14px;border-radius:10px;background:var(--surface-tint);border:1px solid var(--border);font-family:var(--font-serif);font-size:14.8px;margin-bottom:10px;">
                  <strong style="font-family:var(--font-sans);font-size:12px;color:var(--read);display:block;margin-bottom:3px;">原文片段 (Passage)</strong>
                  ${escapeHtml(it.passage)}
                </div>
                <div class="q-prompt" style="margin-bottom:10px;">📌 题干判断：${escapeHtml(it.statement)}</div>
                <div class="tfng-btn-group">
                  ${opts.map(opt => {
                    let st = '';
                    if (res) { if (opt === it.answer) st = 'background:var(--green);color:#fff;border-color:var(--green);'; else if (opt === res.picked) st = 'background:var(--red);color:#fff;border-color:var(--red);'; }
                    return `<button type="button" class="tfng-btn" style="${st}" data-arena-id="${escapeHtml(it.id)}" data-arena-opt="${opt}">${opt}</button>`;
                  }).join('')}
                </div>
                ${res ? `<div class="q-feedback"><div class="q-fb-head"><span class="${res.correct ? 'fb-status-ok' : 'fb-status-no'}">${res.correct ? '✅ 精准判断！（+12 XP）' : `❌ 正确答案是 ${it.answer}（你选了 ${res.picked}）`}</span></div><div class="sop-tip" style="margin:5px 0;">🔍 关键逻辑差异：${escapeHtml(it.keyDiff)}</div><p class="wt-analysis">${escapeHtml(it.explanation)}</p></div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
      container.querySelector('#btn-reset-tfng-arena').addEventListener('click', () => { state.gymStats.tfngSolved = {}; saveState(); renderGym(); });
      container.querySelectorAll('[data-arena-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const aid = btn.dataset.arenaId, picked = btn.dataset.arenaOpt;
          const item = items.find(x => x.id === aid);
          if (!item) return;
          const firstTry = !state.gymStats.tfngSolved[aid];
          const ok = picked === item.answer;
          state.gymStats.tfngSolved[aid] = { picked, correct: ok };
          if (ok) playSfxCorrect(2); else playSfxWrong();
          recordMistake({ skill: '阅读', typeCode: 'R1', typeName: 'T/F/NG 极限沙盒', stage: '辨析沙盒' }, { id: `arena_${aid}`, prompt: item.statement, answer: item.answer, trapType: item.trapType, explanation: `${item.keyDiff} — ${item.explanation}` }, { correct: ok, userDisplay: picked, correctDisplay: item.answer });
          recordActivity(firstTry && ok ? 12 : 0);
          renderGym();
        });
      });
    }
  }

  /* ==================== TAB 5: ACCURACY SNIPER, PACING LAB & LIVE COCKPIT MOCKS ==================== */
  function buildCharDiffHtml(userStr, targetStr) {
    const u = String(userStr || '').trim();
    const t = String(targetStr || '').trim();
    const maxLen = Math.max(u.length, t.length);
    let out = '';
    for (let i = 0; i < maxLen; i++) {
      const uc = u[i] || '';
      const tc = t[i] || '';
      if (uc && tc && uc.toLowerCase() === tc.toLowerCase()) {
        out += `<span class="diff-ok">${escapeHtml(tc)}</span>`;
      } else if (!uc && tc) {
        out += `<span class="diff-miss" title="漏写字符">${escapeHtml(tc)}</span>`;
      } else if (uc && !tc) {
        out += `<span class="diff-bad" title="多写字符">${escapeHtml(uc)}</span>`;
      } else {
        out += `<span class="diff-bad" title="你写了 ${escapeHtml(uc)}，应为 ${escapeHtml(tc)}">${escapeHtml(uc)}→${escapeHtml(tc)}</span>`;
      }
    }
    return `<div class="char-diff-strip">${out}</div>`;
  }

  function renderListeningPrecision(container) {
    const ap = window.IELTS_ACCURACY_PACING_DATA || {};
    const lp = ap.listeningPrecision || {};
    const ps = state.proStats;
    const subKey = ps.lpSub || 'numbersSpelling';
    const subDefs = [
      { key: 'numbersSpelling', label: '🔢 数字/日期/邮编/姓名闪电听写 (12)' },
      { key: 'academicSpelling', label: '✍️ Part 4 拼写重灾词整句听写 (12)' },
      { key: 'pluralRescue', label: '🛟 高速连读吞音复数救援 (12)' }
    ];
    const items = lp[subKey] || [];
    const checked = ps.lpChecked || {};
    const okInSub = items.filter(it => checked[it.id] && checked[it.id].ok).length;

    container.innerHTML = `
      <div class="set-switcher-bar">
        <span style="font-size:12.5px;font-weight:800;color:var(--ink-2);">🎧 听力正确率零失误特训：</span>
        ${subDefs.map(sd => {
          const list = lp[sd.key] || [];
          const done = list.filter(x => checked[x.id] && checked[x.id].ok).length;
          return `<button type="button" class="set-tab-btn ${subKey === sd.key ? 'active-listen' : ''}" data-lp-sub="${sd.key}"><span>${sd.label}</span><span class="set-score-tag">${done}/${list.length}</span></button>`;
        }).join('')}
      </div>

      <div class="practice-header-bar">
        <div class="instruction-box">🎯 零失误目标：<span>听清就必须写对！</span>本组已全对 <span>${okInSub} / ${items.length}</span> 题（写错自动逐字符标红纠错）</div>
        <button type="button" class="pill-btn" id="btn-lp-reset-sub">清空本组重练</button>
      </div>

      <div style="display:grid;gap:14px;">
        ${items.map((it, idx) => {
          const val = (ps.lpAnswers && ps.lpAnswers[it.id]) || '';
          const res = checked[it.id] || null;
          return `
            <div class="card ${res ? (res.ok ? 'q-correct' : 'q-wrong') : ''}">
              <div class="card-head-row" style="margin-bottom:8px;">
                <div><span class="q-num">#${idx + 1}</span><strong>${escapeHtml(it.prompt)}</strong></div>
                <span class="trap-tag">${escapeHtml(it.trapTag || it.category)}</span>
              </div>
              ${renderAudioPlayer(it.audioId, `精准听写 #${idx + 1}`, it.accentLabel)}
              <div style="display:flex;gap:9px;align-items:center;flex-wrap:wrap;margin-top:8px;">
                <input type="text" class="q-input" style="flex:1;min-width:200px;" data-lp-inp="${escapeHtml(it.id)}" value="${escapeHtml(val)}" placeholder="听音频写出精准答案（严格核对拼写/数字/单复数）" autocomplete="off" spellcheck="false" />
                <button type="button" class="btn btn-listen" data-lp-check="${escapeHtml(it.id)}">核验拼写</button>
              </div>
              ${res ? `
                <div class="q-feedback" style="margin-top:10px;">
                  <div class="q-fb-head">
                    <span class="${res.ok ? 'fb-status-ok' : 'fb-status-no'}">
                      ${res.ok ? '✅ 零失误！一字不差！（+10 XP）' : `❌ 差一点！标准答案：${escapeHtml(it.answer)}`}
                    </span>
                  </div>
                  ${!res.ok ? `<div style="margin:6px 0;"><span class="muted-note">逐字符对比（红=写错/多写，黄=漏写）：</span><div style="margin-top:4px;">${buildCharDiffHtml(res.userVal, it.answer)}</div></div>` : ''}
                  ${it.memoryTip ? `<div class="sop-tip" style="margin:6px 0;">🧠 记牢顺口溜：${escapeHtml(it.memoryTip)}</div>` : ''}
                  ${it.grammarClue ? `<div class="sop-tip" style="margin:6px 0;">🛟 语法救复数铁律：${escapeHtml(it.grammarClue)}</div>` : ''}
                  <p class="wt-analysis" style="margin-bottom:8px;">${escapeHtml(it.explanation || '')}</p>
                  <details>
                    <summary style="cursor:pointer;font-size:12.4px;font-weight:700;color:var(--listen);">展开原句文本与重点标注</summary>
                    <div style="margin-top:6px;">${renderTranscriptHtml(it.lines, { showTags: true, blind: false, idPrefix: `lp_${it.id}`, audioId: it.audioId })}</div>
                  </details>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    bindAudioPlayers(container);
    container.querySelectorAll('[data-lp-sub]').forEach(btn => {
      btn.addEventListener('click', () => { ps.lpSub = btn.dataset.lpSub; saveState(); renderListeningPrecision(container); });
    });
    container.querySelectorAll('[data-lp-inp]').forEach(inp => {
      inp.addEventListener('input', () => { ps.lpAnswers[inp.dataset.lpInp] = inp.value; saveState(); });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const checkBtn = container.querySelector(`[data-lp-check="${inp.dataset.lpInp}"]`);
          if (checkBtn) checkBtn.click();
        }
      });
    });
    container.querySelectorAll('[data-lp-check]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.lpCheck;
        const it = items.find(x => x.id === id);
        if (!it) return;
        const raw = String(ps.lpAnswers[id] || '').trim();
        const norm = normalizeAns(raw);
        const accepted = [it.answer].concat(it.acceptedAnswers || []).map(normalizeAns);
        const ok = accepted.includes(norm);
        const firstTry = !ps.lpChecked[id];
        ps.lpChecked[id] = { ok, userVal: raw };
        if (ok) playSfxCorrect(2); else playSfxWrong();
        recordMistake({ skill: '听力', typeCode: '精听', typeName: it.category || '零失误听写', stage: '精准听写' }, {
          id: `lp_${id}`, prompt: it.prompt, answer: it.answer, trapType: it.trapTag || '拼写/复数失误',
          explanation: `${it.memoryTip || it.grammarClue || ''} ${it.explanation || ''}`.trim()
        }, { correct: ok, userDisplay: raw || '未作答', correctDisplay: it.answer });
        recordActivity(firstTry && ok ? 10 : 0);
        renderListeningPrecision(container);
      });
    });
    container.querySelector('#btn-lp-reset-sub').addEventListener('click', () => {
      items.forEach(it => { delete ps.lpAnswers[it.id]; delete ps.lpChecked[it.id]; });
      saveState();
      renderListeningPrecision(container);
    });
  }

  /* ---- Reading 20-Second Rapid Scanner ---- */
  let scannerActiveStart = null;
  function renderReadingScanner(container) {
    stopAllTimers();
    const ap = window.IELTS_ACCURACY_PACING_DATA || {};
    const list = ap.readingScanner || [];
    if (!list.length) { container.innerHTML = '<div class="card">扫读题库加载中...</div>'; return; }
    const ps = state.proStats;
    const curIdx = Math.min(list.length - 1, Math.max(0, ps.scanIdx || 0));
    const item = list[curIdx];
    const res = (ps.scanSolved && ps.scanSolved[item.id]) || null;
    const vRes = (ps.scanVerify && ps.scanVerify[item.id]) || null;
    const solvedCount = Object.values(ps.scanSolved || {}).filter(x => x && x.ok).length;
    const avgSecArr = Object.values(ps.scanSolved || {}).filter(x => x && x.ok && isFinite(x.elapsed)).map(x => x.elapsed);
    const avgSec = avgSecArr.length ? (avgSecArr.reduce((a, b) => a + b, 0) / avgSecArr.length).toFixed(1) : '--';

    const isRunning = scannerActiveStart && scannerActiveStart.id === item.id && !res;

    container.innerHTML = `
      <div class="arcade-hud">
        <div>
          <strong style="font-size:16px;">🎯 阅读 20 秒极速扫读定位狙击 · 第 ${curIdx + 1} / ${list.length} 关</strong>
          <div style="font-size:12.5px;color:#cbd5e1;margin-top:2px;">拒绝从第一词逐字翻译！点开始后用 3 秒扫定位词、20 秒内直接点击段落中真正藏着答案的那一句！</div>
        </div>
        <div class="hud-stats">
          <span class="hud-chip">狙击成功：${solvedCount} / ${list.length}</span>
          <span class="hud-chip hud-chip-combo">⚡ 平均耗时：${avgSec}s</span>
          <button type="button" class="audio-mini-btn" id="btn-sc-prev">◀ 上一关</button>
          <button type="button" class="audio-mini-btn" id="btn-sc-next">下一关 ▶</button>
        </div>
      </div>

      <div class="card buzzer-card">
        <div class="card-head-row" style="margin-bottom:8px;">
          <div>
            <span class="matrix-code matrix-code-read">${escapeHtml(item.difficulty)}</span>
            <strong style="margin-left:7px;font-size:15.5px;">${escapeHtml(item.title)}</strong>
          </div>
          <span class="soft-pill">${escapeHtml(item.topic)} · 目标 ≤ ${item.targetSec || 15}s</span>
        </div>

        <div class="buzzer-stem-box" style="background:var(--read-soft);border-color:var(--read-border);">
          <div class="buzzer-stem-label" style="color:var(--read);">🔍 扫描任务（先盯定位词，再按开始狙击！）</div>
          <div class="buzzer-stem-text">${escapeHtml(item.questionStem)}</div>
          <div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:6px;">
            ${(item.scanAnchors || []).map(a => `<span class="signal-chip" style="color:var(--read);">锚点：${escapeHtml(a)}</span>`).join('')}
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
          <strong style="font-family:var(--font-mono);font-size:14.5px;" id="scanner-clock-label">
            ${res ? `⏱️ 本关定位耗时：${res.elapsed.toFixed(1)}s` : (isRunning ? '⏱️ 0.0s / 20.0s（点击下方答案句锁定！）' : '⏱️ 准备就绪：点击右侧按钮展示段落并开始 20 秒计时')}
          </strong>
          ${!res && !isRunning ? `<button type="button" class="btn btn-read" id="btn-start-scan">🚀 展开段落 · 开始 20 秒极速定位</button>` : ''}
          ${res ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-retry-scan">↺ 重测本关速度</button>` : ''}
        </div>
        <div class="scanner-timer-bar"><div class="scanner-timer-fill ${res ? (res.elapsed <= (item.targetSec || 15) ? '' : (res.elapsed <= 20 ? 'pace-warn' : 'pace-over')) : ''}" id="scanner-bar-fill" style="width:${res ? Math.min(100, (res.elapsed / 20) * 100) : 0}%;"></div></div>

        ${(isRunning || res) ? `
          <div style="margin-top:12px;">
            ${item.sentences.map((s, sIdx) => {
              let cls = '';
              if (res) {
                if (s.id === item.targetSentenceId) cls = 'scan-hit';
                else if (s.id === res.pickedId) cls = 'scan-miss';
              }
              return `<button type="button" class="scan-sentence-btn ${cls}" data-scan-sent="${escapeHtml(s.id)}" ${res ? 'disabled' : ''}><span class="scan-num-pill">S${sIdx + 1}</span>${escapeHtml(s.text)}</button>`;
            }).join('')}
          </div>
        ` : `
          <div style="padding:36px 20px;text-align:center;border-radius:12px;background:var(--surface-soft);border:1.5px dashed var(--border-strong);color:var(--ink-3);margin-top:10px;">
            👀 先花 3 秒把上面的蓝色「定位锚点」记进眼睛里，然后点击「🚀 展开段落」挑战 15 秒内一枪命中！
          </div>
        `}

        ${res ? `
          <div class="q-feedback" style="margin-top:12px;">
            <div class="q-fb-head">
              <span class="${res.ok ? 'fb-status-ok' : 'fb-status-no'}" style="font-size:15px;">
                ${res.ok
                  ? (res.elapsed <= (item.targetSec || 15) ? `⚡ 神速狙击成功！仅用 ${res.elapsed.toFixed(1)} 秒！（+20 XP）` : `✅ 定位准确（用时 ${res.elapsed.toFixed(1)} 秒，下次争取压进 ${item.targetSec || 15} 秒内！+12 XP）`)
                  : `❌ 定位偏了（正确依据句是绿色高亮句），看看高分眼动路径：`}
              </span>
            </div>
            <div class="sop-tip" style="margin:7px 0;">👁️ 高分眼动扫描路径：${escapeHtml(item.eyeScanPath)}</div>
            ${item.paraphraseBridge ? `<div class="paraphrase-bridge"><span style="font-weight:800;color:var(--gold);">同替锁定</span><span class="pb-term">${escapeHtml(item.paraphraseBridge[0])}</span><span class="pb-arrow">⇄</span><span class="pb-term">${escapeHtml(item.paraphraseBridge[1])}</span></div>` : ''}

            ${item.verifyQ ? `
              <div class="micro-drill-box" style="margin-top:10px;">
                <div class="micro-drill-q">🎯 精准度二级核验：${escapeHtml(item.verifyQ.prompt)}</div>
                <div class="micro-drill-opts">
                  ${item.verifyQ.options.map(opt => {
                    const key = opt.split('.')[0].trim();
                    let c = '';
                    if (vRes) { if (key === item.verifyQ.answer) c = 'is-right'; else if (key === vRes.picked) c = 'is-wrong'; }
                    return `<button type="button" class="micro-opt-btn ${c}" data-sc-verify="${escapeHtml(key)}">${escapeHtml(opt)}</button>`;
                  }).join('')}
                </div>
                ${vRes ? `<div style="margin-top:7px;font-size:12.6px;font-weight:700;color:${vRes.ok ? 'var(--green)' : 'var(--accent)'};">${vRes.ok ? '✅ 速度与正确率双双拉满！（+10 XP）' : `💡 正确答案 ${item.verifyQ.answer}：`}${escapeHtml(item.verifyQ.explanation)}</div>` : ''}
              </div>
            ` : ''}

            <div style="margin-top:12px;display:flex;justify-content:flex-end;">
              <button type="button" class="btn btn-gold" id="btn-sc-next-main">${curIdx < list.length - 1 ? '挑战下一关扫读 →' : '回到第 1 关循环提速 ↺'}</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;

    if (isRunning) {
      activeTimers['scanner'] = setInterval(() => {
        const elapsed = (Date.now() - scannerActiveStart.ts) / 1000;
        const lbl = container.querySelector('#scanner-clock-label');
        const fill = container.querySelector('#scanner-bar-fill');
        if (lbl) lbl.textContent = `⏱️ ${elapsed.toFixed(1)}s / 20.0s${elapsed > 20 ? '（⚠️ 已超标，快选！）' : '（速扫锚点，直接点句子！）'}`;
        if (fill) {
          fill.style.width = `${Math.min(100, (elapsed / 20) * 100)}%`;
          fill.classList.toggle('pace-warn', elapsed > (item.targetSec || 15) && elapsed <= 20);
          fill.classList.toggle('pace-over', elapsed > 20);
        }
      }, 100);
    }

    const startBtn = container.querySelector('#btn-start-scan');
    if (startBtn) startBtn.addEventListener('click', () => {
      scannerActiveStart = { id: item.id, ts: Date.now() };
      renderReadingScanner(container);
    });

    container.querySelectorAll('[data-scan-sent]').forEach(btn => {
      btn.addEventListener('click', () => {
        stopAllTimers();
        const elapsed = scannerActiveStart ? Math.max(0.4, (Date.now() - scannerActiveStart.ts) / 1000) : 5.0;
        scannerActiveStart = null;
        const pickedId = btn.dataset.scanSent;
        const ok = pickedId === item.targetSentenceId;
        const firstTry = !ps.scanSolved[item.id];
        ps.scanSolved[item.id] = { ok, pickedId, elapsed };
        if (ok) {
          playSfxCorrect(elapsed <= (item.targetSec || 15) ? 4 : 2);
          recordActivity(firstTry ? (elapsed <= (item.targetSec || 15) ? 20 : 12) : 0);
        } else {
          playSfxWrong();
          recordActivity(0);
        }
        renderReadingScanner(container);
      });
    });

    container.querySelectorAll('[data-sc-verify]').forEach(btn => {
      btn.addEventListener('click', () => {
        const picked = btn.dataset.scVerify;
        const ok = picked === item.verifyQ.answer;
        const firstTry = !ps.scanVerify[item.id];
        ps.scanVerify[item.id] = { picked, ok };
        if (ok) playSfxCorrect(2); else playSfxWrong();
        recordActivity(firstTry && ok ? 10 : 0);
        renderReadingScanner(container);
      });
    });

    const retryBtn = container.querySelector('#btn-retry-scan');
    if (retryBtn) retryBtn.addEventListener('click', () => {
      delete ps.scanSolved[item.id];
      delete ps.scanVerify[item.id];
      scannerActiveStart = null;
      saveState();
      renderReadingScanner(container);
    });

    const go = (n) => {
      stopAllTimers();
      scannerActiveStart = null;
      ps.scanIdx = ((n % list.length) + list.length) % list.length;
      saveState();
      renderReadingScanner(container);
    };
    container.querySelector('#btn-sc-prev').addEventListener('click', () => go(curIdx - 1));
    container.querySelector('#btn-sc-next').addEventListener('click', () => go(curIdx + 1));
    const nm = container.querySelector('#btn-sc-next-main');
    if (nm) nm.addEventListener('click', () => go(curIdx + 1));
  }

  /* ---- Reading Microscope: Hidden Negations + Twin Options ---- */
  function renderReadingMicroscope(container) {
    const ap = window.IELTS_ACCURACY_PACING_DATA || {};
    const rm = ap.readingMicroscope || {};
    const ps = state.proStats;
    const sub = ps.msSub || 'hiddenNegations';
    const negs = rm.hiddenNegations || [];
    const twins = rm.twinOptions || [];
    const negOk = negs.filter(x => ps.msNegSolved[x.id] && ps.msNegSolved[x.id].ok).length;
    const twinOk = twins.filter(x => ps.msTwinSolved[x.id] && ps.msTwinSolved[x.id].ok).length;

    container.innerHTML = `
      <div class="set-switcher-bar">
        <span style="font-size:12.5px;font-weight:800;color:var(--ink-2);">🔬 阅读正确率显微镜：</span>
        <button type="button" class="set-tab-btn ${sub === 'hiddenNegations' ? 'active-read' : ''}" data-ms-sub="hiddenNegations"><span>🕵️ 隐形否定词捕手 (9题)</span><span class="set-score-tag">${negOk}/${negs.length}</span></button>
        <button type="button" class="set-tab-btn ${sub === 'twinOptions' ? 'active-read' : ''}" data-ms-sub="twinOptions"><span>⚖️ Passage 3 双胞胎选项显微对决 (9题)</span><span class="set-score-tag">${twinOk}/${twins.length}</span></button>
      </div>

      ${sub === 'hiddenNegations' ? `
        <div style="display:grid;gap:14px;">
          ${negs.map((it, idx) => {
            const res = ps.msNegSolved[it.id] || null;
            return `
              <div class="card ${res ? (res.ok ? 'q-correct' : 'q-wrong') : ''}">
                <div class="card-head-row" style="margin-bottom:8px;">
                  <div><span class="q-num">隐形否定 #${idx + 1}</span><strong>高危词：<code>${escapeHtml(it.negationWord)}</code></strong></div>
                  <span class="soft-pill" style="background:var(--accent-soft);color:var(--accent);">${res ? escapeHtml(it.polarityRule) : '先别看规则，凭直觉判断！'}</span>
                </div>
                <div style="padding:11px 14px;border-radius:10px;background:var(--surface-tint);border:1px solid var(--border);font-family:var(--font-serif);font-size:14.6px;margin-bottom:9px;">${escapeHtml(it.passage)}</div>
                <div class="q-prompt" style="margin-bottom:10px;">📌 题干：${escapeHtml(it.statement)}</div>
                <div class="tfng-btn-group">
                  ${['TRUE', 'FALSE', 'NOT GIVEN'].map(opt => {
                    let st = '';
                    if (res) { if (opt === it.answer) st = 'background:var(--green);color:#fff;border-color:var(--green);'; else if (opt === res.picked) st = 'background:var(--red);color:#fff;border-color:var(--red);'; }
                    return `<button type="button" class="tfng-btn" style="${st}" data-neg-id="${escapeHtml(it.id)}" data-neg-opt="${opt}">${opt}</button>`;
                  }).join('')}
                </div>
                ${res ? `<div class="q-feedback"><div class="q-fb-head"><span class="${res.ok ? 'fb-status-ok' : 'fb-status-no'}">${res.ok ? '✅ 隐形负号被你一眼揪出！（+12 XP）' : `❌ 正确答案：${it.answer}`}</span></div><div class="sop-tip" style="margin:6px 0;">⚡ 极性铁律：${escapeHtml(it.polarityRule)}</div><p class="wt-analysis">${escapeHtml(it.trapExplain)}</p></div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <div style="display:grid;gap:14px;">
          ${twins.map((it, idx) => {
            const res = ps.msTwinSolved[it.id] || null;
            return `
              <div class="card ${res ? (res.ok ? 'q-correct' : 'q-wrong') : ''}">
                <div class="card-head-row" style="margin-bottom:8px;">
                  <div><span class="q-num">双胞胎 #${idx + 1}</span><span class="soft-pill">${escapeHtml(it.topic)}</span></div>
                  ${res ? `<span class="trap-tag">致命干扰词：${escapeHtml(it.fatalWord)}</span>` : '<span class="muted-note">只给 2 个最像的选项，找出唯一真身！</span>'}
                </div>
                <div style="padding:11px 14px;border-radius:10px;background:var(--surface-tint);border:1px solid var(--border);font-family:var(--font-serif);font-size:14.6px;margin-bottom:9px;">${escapeHtml(it.excerpt)}</div>
                <div class="q-prompt" style="margin-bottom:10px;">❓ ${escapeHtml(it.question)}</div>
                <div class="q-options">
                  ${[it.optionA, it.optionB].map((opt, oIdx) => {
                    const key = oIdx === 0 ? 'A' : 'B';
                    let st = '';
                    if (res) { if (key === it.answer) st = 'border-color:var(--green);background:var(--green-soft);font-weight:700;'; else if (key === res.picked) st = 'border-color:var(--red);background:var(--red-soft);'; }
                    return `<button type="button" class="q-opt-label" style="text-align:left;${st}" data-twin-id="${escapeHtml(it.id)}" data-twin-opt="${key}"><span>${escapeHtml(opt)}</span></button>`;
                  }).join('')}
                </div>
                ${res ? `
                  <div class="q-feedback">
                    <div class="q-fb-head"><span class="${res.ok ? 'fb-status-ok' : 'fb-status-no'}">${res.ok ? '✅ 显微排雷成功！（+15 XP）' : `❌ 选了假双胞胎！真答案是 ${it.answer}`}</span></div>
                    <table class="microscope-table">
                      <thead><tr><th>对比维度</th><th>✅ 正确选项（${it.answer}）</th><th>❌ 假双胞胎致命伤</th></tr></thead>
                      <tbody>${(it.microscopeDiff || []).map(d => `<tr><td><strong>${escapeHtml(d.dimension)}</strong></td><td class="ms-win">${escapeHtml(d.winSide)}</td><td class="ms-trap">${escapeHtml(d.trapSide)}</td></tr>`).join('')}</tbody>
                    </table>
                    <p class="wt-analysis">${escapeHtml(it.explanation)}</p>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `}
    `;

    container.querySelectorAll('[data-ms-sub]').forEach(btn => btn.addEventListener('click', () => { ps.msSub = btn.dataset.msSub; saveState(); renderReadingMicroscope(container); }));
    container.querySelectorAll('[data-neg-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const it = negs.find(x => x.id === btn.dataset.negId);
        if (!it) return;
        const picked = btn.dataset.negOpt, ok = picked === it.answer, first = !ps.msNegSolved[it.id];
        ps.msNegSolved[it.id] = { picked, ok };
        if (ok) playSfxCorrect(2); else playSfxWrong();
        recordMistake({ skill: '阅读', typeCode: '显微', typeName: '隐形否定捕手', stage: '正确率特训' }, { id: `neg_${it.id}`, prompt: it.statement, answer: it.answer, trapType: `隐形否定词：${it.negationWord}`, explanation: it.trapExplain }, { correct: ok, userDisplay: picked, correctDisplay: it.answer });
        recordActivity(first && ok ? 12 : 0);
        renderReadingMicroscope(container);
      });
    });
    container.querySelectorAll('[data-twin-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const it = twins.find(x => x.id === btn.dataset.twinId);
        if (!it) return;
        const picked = btn.dataset.twinOpt, ok = picked === it.answer, first = !ps.msTwinSolved[it.id];
        ps.msTwinSolved[it.id] = { picked, ok };
        if (ok) playSfxCorrect(3); else playSfxWrong();
        recordMistake({ skill: '阅读', typeCode: '显微', typeName: '双胞胎选项排雷', stage: '正确率特训' }, { id: `twin_${it.id}`, prompt: it.question, answer: it.answer, trapType: `双胞胎致命词：${it.fatalWord}`, explanation: it.explanation }, { correct: ok, userDisplay: picked, correctDisplay: it.answer });
        recordActivity(first && ok ? 15 : 0);
        renderReadingMicroscope(container);
      });
    });
  }

  /* ---- 60-Min Exam Pacing Strategist ---- */
  function renderPacingLab(container) {
    const ap = window.IELTS_ACCURACY_PACING_DATA || {};
    const list = ap.pacingStrategies || [];
    const ps = state.proStats;
    const solved = ps.pacingSolved || {};
    const okCount = list.filter(x => solved[x.id] && solved[x.id].ok).length;

    container.innerHTML = `
      <div class="transfer-hero" style="margin-bottom:16px;">
        <div class="eyebrow eyebrow-gold">60-MINUTE READING PACING &amp; ORDER STRATEGY</div>
        <h3>⏱️ 考场排兵布阵训练（已掌握 ${okCount} / ${list.length} 套黄金时间方案）</h3>
        <p>雅思阅读 60 分钟 40 题，做题顺序决定你能不能多攒出 8 分钟！面对不同混编题组，先选出最省时的排兵布阵顺序，查看分钟级考场配速时间表。</p>
      </div>
      <div style="display:grid;gap:16px;">
        ${list.map((sc, idx) => {
          const res = solved[sc.id] || null;
          return `
            <div class="card ${res ? (res.ok ? 'q-correct' : 'q-wrong') : ''}">
              <div class="card-head-row" style="margin-bottom:10px;">
                <div><span class="q-num">沙盘 #${idx + 1}</span><strong>${escapeHtml(sc.title)}</strong></div>
                <span class="soft-pill" style="background:var(--gold-soft);color:var(--gold);">${escapeHtml(sc.passageTag)}</span>
              </div>
              <div class="word-bank-box" style="margin-bottom:12px;">
                <div class="word-bank-title">本篇包含的 3 组混编题型</div>
                <div class="word-bank-items">
                  ${(sc.groups || []).map(g => `<span class="bank-chip"><strong>${escapeHtml(g.qRange)}</strong> · ${escapeHtml(g.type)}（${g.count}题 · ${escapeHtml(g.order)}）</span>`).join('')}
                </div>
              </div>
              <div class="q-prompt" style="margin-bottom:10px;">🤔 ${escapeHtml(sc.prompt)}</div>
              <div class="q-options">
                ${sc.options.map((opt, oIdx) => {
                  let st = '';
                  if (res) { if (oIdx === sc.correctIndex) st = 'border-color:var(--green);background:var(--green-soft);font-weight:700;'; else if (oIdx === res.picked) st = 'border-color:var(--red);background:var(--red-soft);'; }
                  return `<button type="button" class="q-opt-label" style="text-align:left;${st}" data-pace-id="${escapeHtml(sc.id)}" data-pace-opt="${oIdx}"><span>${escapeHtml(opt)}</span></button>`;
                }).join('')}
              </div>
              ${res ? `
                <div class="q-feedback">
                  <div class="q-fb-head">
                    <span class="${res.ok ? 'fb-status-ok' : 'fb-status-no'}">${res.ok ? '✅ 考场统筹大师！（+15 XP）' : '💡 看看高分选手怎么排顺序省出 5–7 分钟：'}</span>
                    <span class="soft-pill" style="background:var(--green-soft);color:var(--green);">⚡ ${escapeHtml(sc.timeSaved)}</span>
                  </div>
                  <p class="wt-analysis" style="margin:6px 0;">${escapeHtml(sc.explanation)}</p>
                  <div class="pacing-timeline">
                    ${(sc.timeline || []).map(t => `<div class="pt-row"><span class="pt-span">${escapeHtml(t.span)}</span><span>${escapeHtml(t.action)}</span></div>`).join('')}
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    container.querySelectorAll('[data-pace-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sc = list.find(x => x.id === btn.dataset.paceId);
        if (!sc) return;
        const picked = parseInt(btn.dataset.paceOpt, 10), ok = picked === sc.correctIndex, first = !ps.pacingSolved[sc.id];
        ps.pacingSolved[sc.id] = { picked, ok };
        if (ok) playSfxCorrect(3); else playSfxWrong();
        recordActivity(first && ok ? 15 : 0);
        renderPacingLab(container);
      });
    });
  }

  function estimateBand(score, total) {
    const pct = total ? score / total : 0;
    if (pct >= 0.95) return '8.5 – 9.0';
    if (pct >= 0.85) return '7.5 – 8.0';
    if (pct >= 0.70) return '6.5 – 7.0';
    if (pct >= 0.55) return '6.0';
    return '5.0 – 5.5';
  }

  function buildTypeAccuracyHtml(allQs, details) {
    const map = {};
    allQs.forEach(q => {
      const label = q.typeName || q.typeTag || '综合题';
      if (!map[label]) map[label] = { ok: 0, total: 0 };
      map[label].total += 1;
      if (details[q.id] && details[q.id].correct) map[label].ok += 1;
    });
    return `
      <div class="type-accuracy-bars">
        ${Object.entries(map).map(([lbl, st]) => {
          const pct = Math.round((st.ok / st.total) * 100);
          return `<div class="ta-row"><span>${escapeHtml(lbl)}</span><div class="ta-track"><div class="ta-fill" style="width:${pct}%;"></div></div><span style="text-align:right;font-family:var(--font-mono);font-weight:800;">${st.ok}/${st.total} (${pct}%)</span></div>`;
        }).join('')}
      </div>
    `;
  }

  function renderMockQuestionWithFlag(q, savedVal, gradedDetail, skillMode) {
    const ps = state.proStats;
    const isFlagged = Boolean(ps.mockFlagged && ps.mockFlagged[q.id]);
    const hideBecauseFilter = Boolean(ps.mockOnlyFlagged && !isFlagged);
    const widget = renderQuestionWidget(q, savedVal, gradedDetail, skillMode);
    if (hideBecauseFilter) return '';
    return widget.replace(
      '</div></div>',
      `</div><button type="button" class="flag-skip-btn ${isFlagged ? 'flagged' : ''}" data-flag-q="${escapeHtml(q.id)}">${isFlagged ? '🚩 已标存疑' : '⚑ 存疑先跳'}</button></div>`
    );
  }

  function startMockCockpitTimer(timerKey, totalSec, setKey, allQs, container) {
    stopAllTimers();
    let elapsed = (state.proStats.mockElapsedSec && state.proStats.mockElapsedSec[setKey]) || 0;
    const targetPerQ = Math.round(totalSec / Math.max(1, allQs.length));
    const updateHud = () => {
      const remain = Math.max(0, totalSec - elapsed);
      const answered = allQs.filter(q => {
        const v = state.answers[q.id];
        return Array.isArray(v) ? v.length > 0 : Boolean(String(v || '').trim());
      }).length;
      const avgPerQ = answered > 0 ? Math.round(elapsed / answered) : elapsed;
      const timerEl = container.querySelector('[data-cockpit-remain]');
      const progEl = container.querySelector('[data-cockpit-answered]');
      const paceEl = container.querySelector('[data-cockpit-pace]');
      if (timerEl) timerEl.textContent = formatTime(remain);
      if (progEl) progEl.textContent = `已答 ${answered} / ${allQs.length} 题`;
      if (paceEl) {
        paceEl.classList.remove('pace-ok', 'pace-slow', 'pace-danger');
        if (elapsed === 0) { paceEl.textContent = `目标 ≤ ${targetPerQ}s/题`; paceEl.classList.add('pace-ok'); }
        else if (avgPerQ <= targetPerQ) { paceEl.textContent = `🟢 节奏稳健（均 ${avgPerQ}s/题）`; paceEl.classList.add('pace-ok'); }
        else if (avgPerQ <= targetPerQ + 20) { paceEl.textContent = `🟡 略偏慢（均 ${avgPerQ}s/题，建议提速）`; paceEl.classList.add('pace-slow'); }
        else { paceEl.textContent = `🔴 超时警报（均 ${avgPerQ}s/题 · 卡壳请点「存疑先跳」！）`; paceEl.classList.add('pace-danger'); }
      }
    };
    updateHud();
    activeTimers[timerKey] = setInterval(() => {
      elapsed += 1;
      state.proStats.mockElapsedSec[setKey] = elapsed;
      updateHud();
      if (elapsed >= totalSec) {
        clearInterval(activeTimers[timerKey]);
        showToast('⏰ 模考规定用时已到！请立即交卷查看「正确率 × 配速」双维诊断！');
      }
    }, 1000);
  }

  function renderMock() {
    const data = getMergedGymMock();
    document.querySelectorAll('#mock-subtab-bar .subtab-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.mock === state.activeMockSub));
    const container = document.getElementById('mock-content');
    stopAllAudio();
    stopAllTimers();

    if (state.activeMockSub === 'listen-precision') {
      renderListeningPrecision(container);
      return;
    }
    if (state.activeMockSub === 'read-scanner') {
      renderReadingScanner(container);
      return;
    }
    if (state.activeMockSub === 'read-microscope') {
      renderReadingMicroscope(container);
      return;
    }
    if (state.activeMockSub === 'pacing-lab') {
      renderPacingLab(container);
      return;
    }

    const ps = state.proStats;
    if (state.activeMockSub === 'listening-mock') {
      const mocks = data.listeningMocks;
      const mIdx = Math.min(mocks.length - 1, Math.max(0, state.activeListeningMockIdx || 0));
      const m = mocks[mIdx];
      if (!m) return;
      const setKey = m.id;
      const graded = state.gradedSets[setKey] || null;
      const allQs = m.sections.flatMap(s => s.questions);
      const flagCount = allQs.filter(q => ps.mockFlagged && ps.mockFlagged[q.id]).length;
      const elapsedSaved = (ps.mockElapsedSec && ps.mockElapsedSec[setKey]) || 0;

      container.innerHTML = `
        <div class="set-switcher-bar">
          <span style="font-size:12.5px;font-weight:800;color:var(--ink-2);">🎧 选择听力套卷（共 ${mocks.length} 套 × 10 题）：</span>
          ${mocks.map((mk, idx) => {
            const gr = state.gradedSets[mk.id];
            return `<button type="button" class="set-tab-btn ${idx === mIdx ? 'active-listen' : ''}" data-lmock-idx="${idx}"><span>套卷 ${idx + 1}</span>${gr ? `<span class="set-score-tag">${gr.score}/${gr.total}</span>` : `<span class="set-score-tag">10题</span>`}</button>`;
          }).join('')}
        </div>
        ${renderAudioPlayer(m.audioId, m.title, m.accentLabel)}
        <div class="pacing-cockpit-bar">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="pace-metric">⏱️ 剩余 <span data-cockpit-remain>${formatTime(m.durationMin * 60)}</span></span>
            <span class="pace-metric" data-cockpit-answered>已答 0 / ${allQs.length} 题</span>
            <span class="pace-metric pace-ok" data-cockpit-pace>目标 ≤ ${Math.round((m.durationMin * 60) / allQs.length)}s/题</span>
          </div>
          <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">
            <button type="button" class="audio-mini-btn" id="btn-start-mock-l">🚀 启动实时配速表</button>
            <button type="button" class="audio-mini-btn ${ps.mockOnlyFlagged ? 'active' : ''}" id="btn-filter-flag-l">🚩 只看存疑题 (${flagCount})</button>
            <button type="button" class="audio-mini-btn" data-toggle-blind="mock-l">${graded ? '🙈 切回盲听' : '👁️ 查看原文'}</button>
          </div>
        </div>
        <div class="split-layout">
          <div class="card sticky-pane">
            <div class="card-head-row" style="margin-bottom:8px;"><strong>📄 模考完整录音文本</strong><span class="muted-note">${escapeHtml(m.scenario)}</span></div>
            ${renderTranscriptHtml(m.lines, { showTags: Boolean(graded), blind: !graded, idPrefix: 'mock-l', audioId: m.audioId })}
          </div>
          <div class="card">
            ${m.sections.map(sec => `
              <div style="margin-bottom:20px;">
                <h4 class="card-title" style="margin-bottom:4px;">${escapeHtml(sec.title)}</h4>
                <div class="muted-note" style="margin-bottom:10px;color:var(--accent);font-weight:700;">${escapeHtml(sec.instruction)}</div>
                ${sec.optionsBank ? `<div class="word-bank-box" style="background:var(--listen-soft);border-color:var(--listen-border);"><div class="word-bank-items">${sec.optionsBank.map(o => `<span class="bank-chip"><strong>${escapeHtml(o.key)}</strong> · ${escapeHtml(o.text)}</span>`).join('')}</div></div>` : ''}
                <div class="question-list">${sec.questions.map(q => renderMockQuestionWithFlag(q, state.answers[q.id], graded ? graded.details[q.id] : null, 'listening')).join('')}</div>
              </div>
            `).join('')}
            <div class="practice-submit-bar">
              <button type="button" class="btn btn-listen" id="btn-submit-mock-l">提交模考 · 生成正确率×配速报告</button>
              <button type="button" class="btn btn-ghost" id="btn-reset-mock-l">清空重考</button>
            </div>
            ${graded ? `
              <div class="score-summary-box" style="display:block;">
                <strong>🎧 套卷 ${mIdx + 1} 得分：${graded.score} / ${graded.total} ｜ 预估 Band ${estimateBand(graded.score, graded.total)}${elapsedSaved ? ` ｜ 用时 ${formatTime(elapsedSaved)}（均 ${Math.round(elapsedSaved / graded.total)}s/题）` : ''}</strong>
                ${buildTypeAccuracyHtml(allQs, graded.details)}
              </div>
            ` : ''}
          </div>
        </div>
      `;

      bindAudioPlayers(container);
      bindQuestionInputs(container);
      container.querySelectorAll('[data-flag-q]').forEach(btn => btn.addEventListener('click', () => {
        const qid = btn.dataset.flagQ;
        ps.mockFlagged[qid] = !ps.mockFlagged[qid];
        saveState();
        renderMock();
      }));
      container.querySelector('#btn-filter-flag-l').addEventListener('click', () => { ps.mockOnlyFlagged = !ps.mockOnlyFlagged; saveState(); renderMock(); });
      container.querySelectorAll('[data-lmock-idx]').forEach(btn => btn.addEventListener('click', () => { state.activeListeningMockIdx = parseInt(btn.dataset.lmockIdx, 10); ps.mockOnlyFlagged = false; saveState(); renderMock(); }));
      const trBox = container.querySelector('#mock-l-box');
      const bBtn = container.querySelector('[data-toggle-blind="mock-l"]');
      bBtn.addEventListener('click', () => { const isB = trBox.classList.toggle('blind-mode'); bBtn.textContent = isB ? '👁️ 查看原文' : '🙈 切回盲听'; });
      const tBtn = container.querySelector('#btn-start-mock-l');
      tBtn.addEventListener('click', () => { startMockCockpitTimer('mock-l', m.durationMin * 60, setKey, allQs, container); tBtn.disabled = true; tBtn.textContent = '配速监控中...'; });
      container.querySelector('#btn-submit-mock-l').addEventListener('click', () => {
        stopAllTimers();
        let score = 0; const details = {};
        allQs.forEach(q => { const g = gradeQuestion(q, state.answers[q.id]); details[q.id] = g; if (g.correct) score++; recordMistake({ skill: '听力', typeCode: q.typeTag || '模考', typeName: q.typeName || '混合模考', stage: `模考套卷${mIdx + 1}` }, q, g); });
        const wasG = Boolean(state.gradedSets[setKey]);
        state.gradedSets[setKey] = { score, total: allQs.length, details };
        ps.mockOnlyFlagged = false;
        playSfxFanfare();
        recordActivity(wasG ? 0 : (30 + score * 8));
        renderMock();
        showToast(`听力模考完成：${score}/${allQs.length}（估分 Band ${estimateBand(score, allQs.length)}）`);
      });
      container.querySelector('#btn-reset-mock-l').addEventListener('click', () => { delete state.gradedSets[setKey]; delete ps.mockElapsedSec[setKey]; allQs.forEach(q => { delete state.answers[q.id]; delete ps.mockFlagged[q.id]; }); saveState(); renderMock(); });

    } else {
      const mocks = data.readingMocks;
      const mIdx = Math.min(mocks.length - 1, Math.max(0, state.activeReadingMockIdx || 0));
      const m = mocks[mIdx];
      if (!m) return;
      const setKey = m.id;
      const graded = state.gradedSets[setKey] || null;
      const allQs = m.sections.flatMap(s => s.questions);
      const flagCount = allQs.filter(q => ps.mockFlagged && ps.mockFlagged[q.id]).length;
      const elapsedSaved = (ps.mockElapsedSec && ps.mockElapsedSec[setKey]) || 0;

      container.innerHTML = `
        <div class="set-switcher-bar">
          <span style="font-size:12.5px;font-weight:800;color:var(--ink-2);">📖 选择阅读套卷（共 ${mocks.length} 篇 × 10 题）：</span>
          ${mocks.map((mk, idx) => {
            const gr = state.gradedSets[mk.id];
            return `<button type="button" class="set-tab-btn ${idx === mIdx ? 'active-read' : ''}" data-rmock-idx="${idx}"><span>套卷 ${idx + 1}</span>${gr ? `<span class="set-score-tag">${gr.score}/${gr.total}</span>` : `<span class="set-score-tag">10题</span>`}</button>`;
          }).join('')}
        </div>
        <div class="pacing-cockpit-bar">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="pace-metric">⏱️ 剩余 <span data-cockpit-remain>${formatTime(m.durationMin * 60)}</span></span>
            <span class="pace-metric" data-cockpit-answered>已答 0 / ${allQs.length} 题</span>
            <span class="pace-metric pace-ok" data-cockpit-pace>目标 ≤ ${Math.round((m.durationMin * 60) / allQs.length)}s/题（卡壳超90s请标存疑先跳）</span>
          </div>
          <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">
            <button type="button" class="audio-mini-btn" id="btn-start-mock-r">🚀 启动 15 分钟配速表</button>
            <button type="button" class="audio-mini-btn ${ps.mockOnlyFlagged ? 'active' : ''}" id="btn-filter-flag-r">🚩 只看存疑题 (${flagCount})</button>
          </div>
        </div>
        <div class="split-layout">
          ${renderPassageHtml(m.title, m.topic, m.paragraphs, 'mock-r-passage')}
          <div class="card">
            ${m.sections.map(sec => `
              <div style="margin-bottom:20px;">
                <h4 class="card-title" style="margin-bottom:4px;">${escapeHtml(sec.title)}</h4>
                <div class="muted-note" style="margin-bottom:10px;color:var(--accent);font-weight:700;">${escapeHtml(sec.instruction)}</div>
                ${sec.wordBank ? `<div class="word-bank-box"><div class="word-bank-title">${escapeHtml(sec.wordBankTitle || '备选选项')}</div><div class="word-bank-items">${sec.wordBank.map(o => `<span class="bank-chip"><strong>${escapeHtml(o.key)}</strong> · ${escapeHtml(o.text)}</span>`).join('')}</div></div>` : ''}
                <div class="question-list">${sec.questions.map(q => renderMockQuestionWithFlag(q, state.answers[q.id], graded ? graded.details[q.id] : null, 'reading')).join('')}</div>
              </div>
            `).join('')}
            <div class="practice-submit-bar">
              <button type="button" class="btn btn-read" id="btn-submit-mock-r">提交模考 · 生成正确率×配速报告</button>
              <button type="button" class="btn btn-ghost" id="btn-reset-mock-r">清空重考</button>
            </div>
            ${graded ? `
              <div class="score-summary-box" style="display:block;">
                <strong>📖 套卷 ${mIdx + 1} 得分：${graded.score} / ${graded.total} ｜ 预估 Band ${estimateBand(graded.score, graded.total)}${elapsedSaved ? ` ｜ 用时 ${formatTime(elapsedSaved)}（均 ${Math.round(elapsedSaved / graded.total)}s/题）` : ''}</strong>
                ${buildTypeAccuracyHtml(allQs, graded.details)}
              </div>
            ` : ''}
          </div>
        </div>
      `;

      bindPassageHighlighter(container);
      bindQuestionInputs(container);
      container.querySelectorAll('[data-flag-q]').forEach(btn => btn.addEventListener('click', () => {
        const qid = btn.dataset.flagQ;
        ps.mockFlagged[qid] = !ps.mockFlagged[qid];
        saveState();
        renderMock();
      }));
      container.querySelector('#btn-filter-flag-r').addEventListener('click', () => { ps.mockOnlyFlagged = !ps.mockOnlyFlagged; saveState(); renderMock(); });
      container.querySelectorAll('[data-rmock-idx]').forEach(btn => btn.addEventListener('click', () => { state.activeReadingMockIdx = parseInt(btn.dataset.rmockIdx, 10); ps.mockOnlyFlagged = false; saveState(); renderMock(); }));
      const tBtn = container.querySelector('#btn-start-mock-r');
      tBtn.addEventListener('click', () => { startMockCockpitTimer('mock-r', m.durationMin * 60, setKey, allQs, container); tBtn.disabled = true; tBtn.textContent = '配速监控中...'; });
      container.querySelector('#btn-submit-mock-r').addEventListener('click', () => {
        stopAllTimers();
        let score = 0; const details = {};
        allQs.forEach(q => { const g = gradeQuestion(q, state.answers[q.id]); details[q.id] = g; if (g.correct) score++; recordMistake({ skill: '阅读', typeCode: q.typeTag || '模考', typeName: q.typeName || '混合模考', stage: `模考套卷${mIdx + 1}` }, q, g); });
        const wasG = Boolean(state.gradedSets[setKey]);
        state.gradedSets[setKey] = { score, total: allQs.length, details };
        ps.mockOnlyFlagged = false;
        playSfxFanfare();
        recordActivity(wasG ? 0 : (30 + score * 8));
        renderMock();
        showToast(`阅读模考完成：${score}/${allQs.length}（估分 Band ${estimateBand(score, allQs.length)}）`);
      });
      container.querySelector('#btn-reset-mock-r').addEventListener('click', () => { delete state.gradedSets[setKey]; delete ps.mockElapsedSec[setKey]; allQs.forEach(q => { delete state.answers[q.id]; delete ps.mockFlagged[q.id]; }); saveState(); renderMock(); });
    }
  }

  /* ==================== TAB 6: MISTAKE VAULT ==================== */
  function renderVault() {
    const container = document.getElementById('vault-content');
    const all = Object.values(state.mistakes || {});
    const unresolved = all.filter(m => !m.resolved);
    const trapCounts = {};
    unresolved.forEach(m => { const k = m.trapType || '其他'; trapCounts[k] = (trapCounts[k] || 0) + 1; });
    const topTrap = Object.entries(trapCounts).sort((a, b) => b[1] - a[1])[0];

    if (!all.length) {
      container.innerHTML = `
        <div class="card vault-empty">
          <div style="font-size:36px;margin-bottom:8px;">✨</div>
          <h3 style="margin:0 0 6px;color:var(--ink);">错题母题本目前空空如也</h3>
          <p style="margin:0 0 16px;">做错的每一道题都会自动按<strong>题型 + 陷阱原因</strong>归档到这里。</p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-gold" data-jump-arcade="blitz">⚡ 去玩陷阱闪电排雷</button>
            <button type="button" class="btn btn-listen" data-jump-tab="listening">🎧 去练听力题型</button>
            <button type="button" class="btn btn-read" data-jump-tab="reading">📖 去练阅读题型</button>
          </div>
        </div>
      `;
      bindQuickJumps(container);
      return;
    }

    const groups = {};
    all.forEach(m => { const gKey = `${m.skill} · ${m.trapType || '一般失误'}`; if (!groups[gKey]) groups[gKey] = []; groups[gKey].push(m); });

    container.innerHTML = `
      <div class="vault-stats-row">
        <div class="kpi-box kpi-trap"><div class="kpi-val">${unresolved.length}</div><div class="kpi-lbl">待攻克错题</div></div>
        <div class="kpi-box kpi-read"><div class="kpi-val">${all.length - unresolved.length}</div><div class="kpi-lbl">已标记掌握</div></div>
        <div class="kpi-box kpi-gold"><div class="kpi-val" style="font-size:16px;padding-top:4px;">${topTrap ? escapeHtml(topTrap[0]) + ' ×' + topTrap[1] : '暂无高频坑'}</div><div class="kpi-lbl">你最容易踩的头号陷阱</div></div>
      </div>
      ${Object.entries(groups).map(([gName, items]) => `
        <div class="vault-group">
          <h4 class="vault-group-title"><span>⚠️ ${escapeHtml(gName)}</span><span class="soft-pill">${items.length} 题</span></h4>
          ${items.map(m => `
            <div class="vault-item ${m.resolved ? 'resolved' : ''}">
              <div class="q-fb-head">
                <div><span class="matrix-code ${m.skill === '听力' ? 'matrix-code-listen' : 'matrix-code-read'}">${escapeHtml(m.typeCode)}</span><strong style="margin-left:6px;">${escapeHtml(m.typeName)} · ${escapeHtml(m.stage)}</strong></div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${(m.typeCode && /^[LR]\d$/.test(m.typeCode)) ? `<button type="button" class="btn btn-sm btn-gold" data-vault-goto-transfer="${escapeHtml(m.typeCode)}">去练同型举一反三</button>` : ''}
                  <button type="button" class="btn btn-sm btn-ghost" data-vault-toggle="${escapeHtml(m.id)}">${m.resolved ? '重新标为待练' : '✓ 标记已掌握'}</button>
                </div>
              </div>
              <div class="q-prompt" style="margin:6px 0;">${escapeHtml(m.prompt)}</div>
              <div style="font-size:12.8px;margin-bottom:6px;"><span class="fb-status-no">当时误选：${escapeHtml(m.userAns)}</span><span style="margin:0 8px;color:var(--ink-3);">|</span><span class="fb-status-ok">正确答案：${escapeHtml(m.correctAns)}</span></div>
              ${m.paraphrasePair ? `<div class="paraphrase-bridge"><span style="font-weight:800;color:var(--gold);">关键同替</span><span class="pb-term">${escapeHtml(m.paraphrasePair[0])}</span><span class="pb-arrow">⇄</span><span class="pb-term">${escapeHtml(m.paraphrasePair[1])}</span></div>` : ''}
              <p class="wt-analysis">${escapeHtml(m.explanation)}</p>
            </div>
          `).join('')}
        </div>
      `).join('')}
    `;

    container.querySelectorAll('[data-vault-toggle]').forEach(btn => btn.addEventListener('click', () => {
      const m = state.mistakes[btn.dataset.vaultToggle];
      if (m) {
        const becomingResolved = !m.resolved;
        m.resolved = becomingResolved;
        if (becomingResolved) recordActivity(5, 'mockVault', `攻克错题：${m.typeCode} ${m.trapType || ''}`.trim());
        else saveState();
        renderVault();
      }
    }));
    container.querySelectorAll('[data-vault-goto-transfer]').forEach(btn => btn.addEventListener('click', () => {
      const code = btn.dataset.vaultGotoTransfer;
      if (code.startsWith('L')) { state.activeListeningType = code; state.activeListeningStage = 'transfer'; switchTab('listening'); }
      else { state.activeReadingType = code; state.activeReadingStage = 'transfer'; switchTab('reading'); }
    }));
  }

  /* ==================== TAB 1: DASHBOARD ==================== */
  function renderDashboard() {
    const lTypes = getMergedListeningTypes();
    const rTypes = getMergedReadingTypes();
    const lDone = lTypes.filter(t => isTypeMastered(t.id)).length;
    const rDone = rTypes.filter(t => isTypeMastered(t.id)).length;
    let transferDone = 0, totalScore = 0, totalQs = 0;

    Object.entries(state.gradedSets || {}).forEach(([, g]) => { if (g && g.total) { totalScore += g.score; totalQs += g.total; } });
    Object.entries(state.progress || {}).forEach(([, p]) => { if (p && p.transfer) transferDone += 1; });

    document.getElementById('kpi-listen-done').textContent = `${lDone}/${lTypes.length}`;
    document.getElementById('kpi-read-done').textContent = `${rDone}/${rTypes.length}`;
    document.getElementById('kpi-transfer-done').textContent = String(transferDone);
    document.getElementById('kpi-accuracy').textContent = totalQs ? `${Math.round((totalScore / totalQs) * 100)}%` : '--%';
    document.getElementById('dash-streak-pill').textContent = `今日互动 ${state.todayActions} 次 · 连签 ${computeStreak()} 天`;

    // Render Dashboard Daily WeChat Check-in Strip
    renderWeeklyBanner();
    const streakDays = computeStreak();
    const todayStr = getTodayStr();
    const signedToday = Boolean(state.checkedInDates && state.checkedInDates[todayStr]);
    const daily = getTodaySummary();
    const authUser = window.IDAuth && window.IDAuth.getCurrentUser ? window.IDAuth.getCurrentUser() : null;
    const streakEl = document.getElementById('dash-streak-days');
    if (streakEl) streakEl.textContent = String(streakDays);
    const subEl = document.getElementById('dash-checkin-sub');
    if (subEl) {
      subEl.textContent = authUser
        ? `当前档案：${authUser.displayName}（目标 Band ${authUser.targetBand}）· 今日已获 +${daily.xpEarned} XP · 自动记录每日 5 项听读目标`
        : `当前为游客模式（点击右上角可创建独立账号存档）· 今日已获 +${daily.xpEarned} XP`;
    }
    const dashSignBtn = document.getElementById('btn-dash-daily-sign');
    if (dashSignBtn) {
      dashSignBtn.textContent = signedToday ? `✅ 今日已签到（连签 ${streakDays} 天）` : '✅ 今日打卡签到 (+30 XP)';
      dashSignBtn.classList.toggle('is-signed', signedToday);
    }
    const goalsWrap = document.getElementById('dash-checkin-goals');
    if (goalsWrap) {
      const goals = [
        { label: '🎧 听力精练/雷达', cur: daily.listen, target: 2, cls: 'goal-listen' },
        { label: '📖 阅读精练/题型', cur: daily.read, target: 2, cls: 'goal-read' },
        { label: '🎮 趣味闯关/拍灯', cur: daily.arcade, target: 3, cls: 'goal-gold' },
        { label: '🎭 提分专训/预判', cur: daily.accuracy, target: 2, cls: 'goal-examiner' },
        { label: '⏱️ 配速模考/错题', cur: daily.mockVault, target: 1, cls: 'goal-trap' }
      ];
      goalsWrap.innerHTML = goals.map(g => {
        const pct = Math.min(100, Math.round((g.cur / g.target) * 100));
        const done = g.cur >= g.target;
        return `
          <div class="dash-goal-chip ${g.cls} ${done ? 'is-done' : ''}">
            <div class="dash-goal-row">
              <span>${g.label}</span>
              <strong>${g.cur}/${g.target}${done ? ' ✓' : ''}</strong>
            </div>
            <div class="dash-goal-track"><div class="dash-goal-fill" style="width:${pct}%"></div></div>
          </div>
        `;
      }).join('');
    }

    const unlockedCount = BADGES.filter(b => state.badgesUnlocked[b.id]).length;
    const badgeSummary = document.getElementById('dash-badge-summary');
    if (badgeSummary) badgeSummary.textContent = `已解锁 ${unlockedCount} / ${BADGES.length} 枚勋章`;
    const badgesGrid = document.getElementById('dash-badges-grid');
    if (badgesGrid) {
      badgesGrid.innerHTML = BADGES.map(b => `<div class="badge-tile ${state.badgesUnlocked[b.id] ? 'unlocked' : ''}"><div class="badge-emoji">${b.emoji}</div><div class="badge-name">${escapeHtml(b.name)}</div><div class="badge-desc">${escapeHtml(b.desc)}</div></div>`).join('');
    }

    function renderMatrixList(types, skill) {
      return types.map(t => {
        const p = state.progress[t.id] || {};
        const totalPracticeQs = (t.practiceSets || []).reduce((acc, s) => acc + (s.questions ? s.questions.length : 0), 0);
        return `
          <button type="button" class="matrix-item" data-open-type="${t.id}" data-open-skill="${skill}">
            <div class="matrix-left">
              <span class="matrix-code ${skill === 'listening' ? 'matrix-code-listen' : 'matrix-code-read'}">${t.code}</span>
              <div>
                <div class="matrix-name">${escapeHtml(t.name)} <span style="font-weight:500;font-size:11.5px;color:var(--ink-3);">${t.deepConcepts.length} 概念 · ${t.practiceSets.length} 套实战(${totalPracticeQs}题)</span></div>
                <div class="matrix-meta">${escapeHtml(t.tagline)}</div>
              </div>
            </div>
            <div class="matrix-dots">
              <span class="step-dot ${p.playbook ? 'done' : ''}" title="1. 要领概念">领</span>
              <span class="step-dot ${p.lesson ? 'done' : ''}" title="2. 范例精讲">学</span>
              <span class="step-dot ${p.practice ? 'done' : ''}" title="3. 实战练习">练</span>
              <span class="step-dot ${p.transfer ? 'done' : ''}" title="4. 举一反三">变</span>
            </div>
          </button>
        `;
      }).join('');
    }

    document.getElementById('dash-listening-matrix').innerHTML = renderMatrixList(lTypes, 'listening');
    document.getElementById('dash-reading-matrix').innerHTML = renderMatrixList(rTypes, 'reading');
    document.querySelectorAll('[data-open-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.openSkill === 'listening') { state.activeListeningType = btn.dataset.openType; state.activeListeningStage = 'playbook'; switchTab('listening'); }
        else { state.activeReadingType = btn.dataset.openType; state.activeReadingStage = 'playbook'; switchTab('reading'); }
      });
    });
  }

  function updateHeaderAndBadges() {
    const allTypes = getMergedListeningTypes().concat(getMergedReadingTypes());
    const mastered = allTypes.filter(t => isTypeMastered(t.id)).length;
    const countEl = document.getElementById('hdr-mastery-count');
    const barEl = document.getElementById('hdr-mastery-bar');
    if (countEl) countEl.textContent = `${mastered} / ${allTypes.length} 题型通关`;
    if (barEl) barEl.style.width = `${allTypes.length ? (mastered / allTypes.length) * 100 : 0}%`;

    const lvInfo = getLevelInfo(state.xp || 0);
    const lvBadge = document.getElementById('hdr-level-badge');
    const lvTitle = document.getElementById('hdr-level-title');
    const xpNum = document.getElementById('hdr-xp-num');
    const xpBar = document.getElementById('hdr-xp-bar');
    if (lvBadge) lvBadge.textContent = `Lv.${lvInfo.cur.lv}`;
    if (lvTitle) lvTitle.textContent = lvInfo.cur.title;
    if (xpNum) xpNum.textContent = `${state.xp || 0} XP`;
    if (xpBar) xpBar.style.width = `${lvInfo.pct}%`;

    const unresolvedCount = Object.values(state.mistakes || {}).filter(m => !m.resolved).length;
    const badge = document.getElementById('nav-vault-badge');
    if (badge) { badge.textContent = String(unresolvedCount); badge.classList.toggle('hidden', unresolvedCount === 0); }

    const speedBtn = document.getElementById('btn-global-speed');
    if (speedBtn) speedBtn.textContent = `语速 ${state.playbackSpeed}x`;
    const sfxBtn = document.getElementById('btn-sfx-toggle');
    if (sfxBtn) { sfxBtn.textContent = state.sfxOn ? '音效 开' : '音效 关'; sfxBtn.classList.toggle('active', state.sfxOn); }
    const hlBtn = document.getElementById('btn-highlight-help');
    if (hlBtn) { hlBtn.textContent = state.highlighterOn ? '荧光笔 开' : '荧光笔 关'; hlBtn.classList.toggle('active', state.highlighterOn); }

    // Update Account & WeChat Check-in Header Pills
    const acctBtn = document.getElementById('btn-account-center');
    if (acctBtn) {
      const authUser = window.IDAuth && window.IDAuth.getCurrentUser ? window.IDAuth.getCurrentUser() : null;
      if (authUser) {
        acctBtn.textContent = `👤 ${authUser.displayName} · 目标${authUser.targetBand || '7.0'}`;
        acctBtn.classList.add('is-logged-in');
      } else {
        acctBtn.textContent = '👤 游客 · 登录存档';
        acctBtn.classList.remove('is-logged-in');
      }
    }
    const checkinBtn = document.getElementById('btn-open-checkin');
    if (checkinBtn) {
      const streak = computeStreak();
      const signed = Boolean(state.checkedInDates && state.checkedInDates[getTodayStr()]);
      checkinBtn.textContent = signed
        ? `✅ 已打卡 · 连签${streak}天`
        : (streak > 0 ? `📅 微信打卡 · 连签${streak}天` : '📅 微信打卡');
      checkinBtn.classList.toggle('is-signed', signed);
    }

    syncDynamicContentCounts();
  }

  function syncDynamicContentCounts() {
    const W = window.IELTS_WEEKLY_DROPS;
    if (W) {
      const hdrVer = document.getElementById('hdr-site-version');
      const ftrVer = document.getElementById('ftr-site-version');
      const ftrUpd = document.getElementById('ftr-site-updated');
      const ftrWk = document.getElementById('ftr-site-week');
      const ftrSch = document.getElementById('ftr-site-schedule');
      const latest = (W.history && W.history[0]) || null;
      if (hdrVer && W.version) hdrVer.textContent = W.version;
      if (ftrVer && W.version) ftrVer.textContent = W.version;
      if (ftrUpd && W.updatedAt) ftrUpd.textContent = `最近更新：${W.updatedAt} (北京时间)`;
      if (ftrWk && latest) ftrWk.textContent = `第 ${latest.week} 期 · ${latest.theme}`;
      if (ftrSch && W.scheduleNote) ftrSch.textContent = W.scheduleNote;
    }

    // Keep all sub-tab counters automatically synced as weekly drops expand the banks
    const gm = getMergedGymMock();
    const ap = window.IELTS_ACCURACY_PACING_DATA || {};
    const ep = window.IELTS_EXAMINER_PLAYBOOK || {};
    const setSubText = (sel, txt) => { const el = document.querySelector(sel); if (el) el.textContent = txt; };
    const matchLevels = Math.floor((gm.paraphraseBank || []).length / 5);
    setSubText('#gym-subtab-bar [data-gym="buzzer"]', `🚨 听音拍灯·抓答案窗（${(gm.buzzerLevels || []).length}关）`);
    setSubText('#gym-subtab-bar [data-gym="bracket"]', `🖍️ 划出答案范围·框句营（${(gm.bracketLevels || []).length}关）`);
    setSubText('#gym-subtab-bar [data-gym="match"]', `🎮 同替连连看（${matchLevels}关）`);
    setSubText('#gym-subtab-bar [data-gym="blitz"]', `⚡ 陷阱闪电排雷（${(gm.trapBlitzCards || []).length}题）`);
    setSubText('#gym-subtab-bar [data-gym="concepts"]', `📚 概念百科随堂测（${(gm.conceptMicroQuizzes || []).length}题）`);
    setSubText('#gym-subtab-bar [data-gym="distractor"]', `💣 听力实听拆弹（${(gm.distractorClips || []).length}段真音）`);
    setSubText('#gym-subtab-bar [data-gym="tfng"]', `⚖️ T/F/NG & Y/N/NG 沙盒（${(gm.tfngArena || []).length}题）`);
    setSubText('#gym-subtab-bar [data-gym="paraphrase"]', `🔁 ${(gm.paraphraseBank || []).length}组同替速查（真音）`);
    setSubText('#mock-subtab-bar [data-mock="read-scanner"]', `🎯 阅读20秒极速扫读（${(ap.readingScanner || []).length}关）`);
    setSubText('#examiner-subtab-bar [data-examiner="predict"]', `🔮 考前盲猜预判实战（${(ep.preflightPredictors || []).length}关）`);
    setSubText('#examiner-subtab-bar [data-examiner="roleplay"]', `🎭 今天我当雅思出题考官（${(ep.beTheExaminer || []).length}关）`);

    const af = window.IELTS_ASSOC_FRAMEWORKS || {};
    const ad = window.IELTS_ASSOC_DRILLS || {};
    setSubText('#assoc-subtab-bar [data-assoc="engines"]', `🧭 ${(af.engines || []).length}大关联同替心法（含微测）`);
    setSubText('#assoc-subtab-bar [data-assoc="hubs"]', `🕸️ ${(af.hubs || []).length}组高频词辐射网（真音）`);
    setSubText('#assoc-subtab-bar [data-assoc="radar"]', `⚡ 3秒关联雷达发散（${(ad.radarLevels || []).length}关）`);
    setSubText('#assoc-subtab-bar [data-assoc="ear"]', `🎧 听觉同替耳朵雷达（${(ad.earDrills || []).length}段真音）`);
    setSubText('#assoc-subtab-bar [data-assoc="read-hunt"]', `📖 阅读语境同替破译（${(ad.readingHunters || []).length}关）`);
  }

  function renderWeeklyBanner() {
    const banner = document.getElementById('weekly-drop-banner');
    const W = window.IELTS_WEEKLY_DROPS;
    if (!banner || !W || !W.history || !W.history.length) return;
    const latest = W.history[0];
    const st = latest.stats || {};
    const totalNew = (st.buzzer || 0) + (st.distractor || 0) + (st.blitz || 0) + (st.tfng || 0) + (st.paraphrases || 0) + (st.scanner || 0) + (st.examiner || 0);
    const gm = getMergedGymMock();
    const ap = window.IELTS_ACCURACY_PACING_DATA || {};

    banner.classList.remove('hidden');
    banner.innerHTML = `
      <div class="weekly-drop-top">
        <div>
          <div class="weekly-eyebrow-row">
            <span class="weekly-live-pill">🚀 每周自动上新 · ${escapeHtml(W.version || 'v2.4.0')}</span>
            <span class="soft-pill">已自动拓展 ${W.totalPublishedWeeks || 1} / ${W.totalQueueWeeks || 16} 期专题</span>
            <span class="muted-note">${escapeHtml(W.scheduleNote || '每周一早 08:00 云端自动上新')} · 更新于 ${escapeHtml(W.updatedAt || latest.date || '')}</span>
          </div>
          <h3 class="weekly-title">第 ${latest.week} 期专题上新：${escapeHtml(latest.theme)}</h3>
          <p class="weekly-summary">${escapeHtml(latest.summary)}</p>
          ${totalNew > 0 ? `
            <div class="weekly-stat-chips">
              ${st.buzzer ? `<span class="weekly-chip">🚨 +${st.buzzer} 关听音拍灯(真音)</span>` : ''}
              ${st.distractor ? `<span class="weekly-chip">💣 +${st.distractor} 段实听拆弹(真音)</span>` : ''}
              ${st.paraphrases ? `<span class="weekly-chip">🔁 +${st.paraphrases} 组同替(+1关连连看)</span>` : ''}
              ${st.blitz ? `<span class="weekly-chip">⚡ +${st.blitz} 题闪电排雷</span>` : ''}
              ${st.tfng ? `<span class="weekly-chip">⚖️ +${st.tfng} 题 T/F/NG</span>` : ''}
              ${st.scanner ? `<span class="weekly-chip">🎯 +${st.scanner} 关 20s 扫读</span>` : ''}
              ${st.examiner ? `<span class="weekly-chip">🎭 +${st.examiner} 关考官预判/命题</span>` : ''}
            </div>
          ` : ''}
        </div>
        <div class="weekly-actions">
          <button type="button" class="btn btn-accent btn-sm" id="btn-wk-go-buzzer">🚨 玩本周新拍灯</button>
          <button type="button" class="btn btn-gold btn-sm" id="btn-wk-go-match">🎮 刷本周新连连看</button>
          <button type="button" class="btn btn-read btn-sm" id="btn-wk-go-scan">🎯 测本周 20s 扫读</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-wk-go-examiner">🎭 考官新预判</button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-wk-toggle-log">📜 上新日志 (${W.history.length})</button>
        </div>
      </div>
      <div class="weekly-history-drawer hidden" id="weekly-history-drawer">
        ${W.history.map(h => `
          <div class="weekly-history-item">
            <span class="weekly-hist-ver">${escapeHtml(h.version || '')}</span>
            <strong>第 ${h.week} 期 · ${escapeHtml(h.theme)}</strong>
            <span class="muted-note">${escapeHtml(h.updatedAt || h.date || '')}</span>
            <p style="margin:3px 0 0;font-size:12.6px;color:var(--ink-2);">${escapeHtml(h.summary || '')}</p>
          </div>
        `).join('')}
      </div>
    `;

    const bind = (id, fn) => { const el = banner.querySelector(id); if (el) el.addEventListener('click', fn); };
    bind('#btn-wk-go-buzzer', () => {
      state.gymStats.buzzerIndex = Math.max(0, (gm.buzzerLevels || []).length - 1);
      state.activeGymSub = 'buzzer';
      switchTab('gym');
    });
    bind('#btn-wk-go-match', () => {
      const totalLv = Math.max(1, Math.floor((gm.paraphraseBank || []).length / 5));
      state.gymStats.matchLevel = totalLv - 1;
      matchBoard.level = -1;
      state.activeGymSub = 'match';
      switchTab('gym');
    });
    bind('#btn-wk-go-scan', () => {
      state.proStats.scanIdx = Math.max(0, (ap.readingScanner || []).length - 1);
      state.activeMockSub = 'read-scanner';
      switchTab('mock');
    });
    bind('#btn-wk-go-examiner', () => {
      state.activeExaminerSub = 'predict';
      switchTab('examiner');
    });
    bind('#btn-wk-toggle-log', () => {
      const d = banner.querySelector('#weekly-history-drawer');
      if (d) d.classList.toggle('hidden');
    });
  }

  /* ==================== TAB 6: EXAMINER PLAYBOOK & PREDICTION LAB ==================== */
  function renderExaminerPlaybook() {
    const ep = window.IELTS_EXAMINER_PLAYBOOK || {};
    const es = state.examinerStats;
    const sub = state.activeExaminerSub || 'habits';
    document.querySelectorAll('#examiner-subtab-bar .subtab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.examiner === sub);
    });
    const container = document.getElementById('examiner-content');
    if (!container) return;

    if (sub === 'habits') {
      const all = ep.goldenHabits || [];
      const curF = es.habitFilter || '全部';
      const filtered = curF === '全部' ? all : all.filter(x => x.skill === curF);
      container.innerHTML = `
        <div class="examiner-hero-banner">
          <div class="eyebrow" style="color:#5b35b5;">EXAMINER'S 12 GOLDEN HABITS</div>
          <h3>🧠 剑桥雅思出题官 12 条底层命题习惯与节奏铁律</h3>
          <p>雅思真题不是随机乱编的——每道题背后都有严谨的防猜题规范与出题套路。吃透这 12 条规律，你能像读乐谱一样预判答案藏在哪里！</p>
        </div>
        <div class="filter-bar">
          <div class="filter-pills">
            ${['全部', '听力命题规律', '阅读命题规律'].map(f => `<button type="button" class="pill-btn ${curF === f ? 'active' : ''}" data-hab-f="${f}">${f}</button>`).join('')}
          </div>
          <span class="muted-note">共 ${filtered.length} 条可复用考场铁律</span>
        </div>
        <div class="habits-grid">
          ${filtered.map(h => `
            <div class="habit-card ${h.skill.includes('听力') ? 'habit-card-listen' : 'habit-card-read'}">
              <div class="card-head-row" style="margin-bottom:0;">
                <span class="matrix-code ${h.skill.includes('听力') ? 'matrix-code-listen' : 'matrix-code-read'}">#${String(h.num).padStart(2, '0')} · ${escapeHtml(h.skill)}</span>
                <span class="soft-pill" style="background:var(--gold-soft);color:var(--gold);">${escapeHtml(h.tag)}</span>
              </div>
              <h4 style="margin:2px 0;font-size:15.5px;">${escapeHtml(h.title)}</h4>
              <p style="margin:0;font-size:13.2px;color:var(--ink-2);">${escapeHtml(h.plainRule)}</p>
              <div class="habit-mindset">🎭 <strong>考官命题心理：</strong>${escapeHtml(h.examinerMindset)}</div>
              <div class="habit-case">
                <div style="font-family:var(--font-serif);color:var(--ink);margin-bottom:4px;">${escapeHtml(h.realCase && h.realCase.context)}</div>
                <div style="color:var(--read);font-weight:700;">⚡ 预判实操：${escapeHtml(h.realCase && h.realCase.decode)}</div>
              </div>
              <div class="eli5-rule">🔮 ${escapeHtml(h.predictFormula)}</div>
            </div>
          `).join('')}
        </div>
      `;
      container.querySelectorAll('[data-hab-f]').forEach(btn => btn.addEventListener('click', () => { es.habitFilter = btn.dataset.habF; saveState(); renderExaminerPlaybook(); }));

    } else if (sub === 'factory') {
      const all = ep.trapFactory || [];
      const curF = es.factoryFilter || '全部';
      const filtered = curF === '全部' ? all : all.filter(x => x.skill === curF);
      container.innerHTML = `
        <div class="examiner-hero-banner">
          <div class="eyebrow" style="color:#5b35b5;">TRAP MANUFACTURING PIPELINE</div>
          <h3>🏭 考官「陷阱制造工厂」10 大流水线透视图</h3>
          <p>每一道让你掉坑的题，都是考官按固定配方从平平无奇的英文原文里“加工”出来的。看清流水线 4 个工位，以后一眼看穿伪装！</p>
        </div>
        <div class="filter-bar">
          <div class="filter-pills">
            ${['全部', '听力陷阱厂', '阅读陷阱厂'].map(f => `<button type="button" class="pill-btn ${curF === f ? 'active' : ''}" data-fac-f="${f}">${f}</button>`).join('')}
          </div>
          <span class="muted-note">共 ${filtered.length} 条高频造坑流水线</span>
        </div>
        <div style="display:grid;gap:14px;">
          ${filtered.map((tf, idx) => `
            <div class="card">
              <div class="card-head-row" style="margin-bottom:6px;">
                <div>
                  <span class="matrix-code ${tf.skill.includes('听力') ? 'matrix-code-listen' : 'matrix-code-read'}">${escapeHtml(tf.skill)} #${idx + 1}</span>
                  <strong style="margin-left:8px;font-size:15.5px;">${escapeHtml(tf.name)}</strong>
                </div>
                <span class="trap-tag">${escapeHtml(tf.frequency)}</span>
              </div>
              <div class="factory-pipeline">
                <div class="fp-step fp-raw"><strong>① 原始素材</strong>${escapeHtml(tf.rawMaterial)}</div>
                <div class="fp-step fp-twist"><strong>② 考官加料挖坑</strong>${escapeHtml(tf.examinerTwist)}</div>
                <div class="fp-step fp-victim"><strong>③ 5.5分踩坑瞬间</strong>${escapeHtml(tf.victimTrap)}</div>
                <div class="fp-step fp-xray"><strong>④ X光预判反杀</strong>${escapeHtml(tf.xrayCounter)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      container.querySelectorAll('[data-fac-f]').forEach(btn => btn.addEventListener('click', () => { es.factoryFilter = btn.dataset.facF; saveState(); renderExaminerPlaybook(); }));

    } else if (sub === 'predict') {
      const list = ep.preflightPredictors || [];
      const solved = es.predictSolved || {};
      const okCount = list.filter(x => solved[x.id] && solved[x.id].ok).length;
      container.innerHTML = `
        <div class="examiner-hero-banner">
          <div class="eyebrow" style="color:#5b35b5;">PRE-FLIGHT ANSWER PREDICTOR (16 关盲猜预判)</div>
          <h3>🔮 没听音频、没读文章前，先预判答案长什么样！（已精准预判 ${okCount} / ${list.length}）</h3>
          <p>真正的高分考生在开听前 30 秒 / 扫题干 5 秒内，就已经猜出了答案 70% 的长相和考官要挖的坑！只看题干完成预判，立刻对照真题揭晓！</p>
        </div>
        <div style="display:grid;gap:14px;">
          ${list.map((pp, idx) => {
            const res = solved[pp.id] || null;
            return `
              <div class="card ${res ? (res.ok ? 'q-correct' : 'q-wrong') : ''}">
                <div class="card-head-row" style="margin-bottom:8px;">
                  <div>
                    <span class="q-num">预判 #${idx + 1}</span>
                    <span class="matrix-code ${pp.skill.includes('听力') ? 'matrix-code-listen' : 'matrix-code-read'}">${escapeHtml(pp.questionType)}</span>
                  </div>
                  <span class="soft-pill">${escapeHtml(pp.skill)}</span>
                </div>
                <div class="buzzer-stem-box" style="margin-bottom:10px;">
                  <div class="buzzer-stem-label">📌 仅展示考题题干（尚未接触原文/录音！）</div>
                  <div class="buzzer-stem-text" style="font-size:15.5px;">${escapeHtml(pp.stemOnly)}</div>
                </div>
                <div class="q-prompt" style="margin-bottom:9px;">🔮 ${escapeHtml(pp.predictPrompt)}</div>
                <div class="q-options">
                  ${pp.options.map((opt, oIdx) => {
                    let st = '';
                    if (res) { if (oIdx === pp.correctIndex) st = 'border-color:var(--green);background:var(--green-soft);font-weight:700;'; else if (oIdx === res.picked) st = 'border-color:var(--red);background:var(--red-soft);'; }
                    return `<button type="button" class="q-opt-label" style="text-align:left;${st}" data-pp-id="${escapeHtml(pp.id)}" data-pp-opt="${oIdx}"><span>${escapeHtml(opt)}</span></button>`;
                  }).join('')}
                </div>
                ${res ? `
                  <div class="q-feedback">
                    <div class="q-fb-head"><span class="${res.ok ? 'fb-status-ok' : 'fb-status-no'}">${res.ok ? '🔮 神预判！考官被你看穿了！（+12 XP）' : '💡 看看高分预判思路：'}</span></div>
                    <div style="padding:9px 12px;border-radius:9px;background:var(--surface-tint);border:1px solid var(--border);font-family:var(--font-serif);font-size:13.8px;margin:6px 0;">
                      <strong style="font-family:var(--font-sans);color:var(--listen);">真实真题揭晓：</strong>${escapeHtml(pp.actualExcerpt)} → <span style="color:var(--green);font-weight:800;">答案：${escapeHtml(pp.actualAnswer)}</span>
                    </div>
                    <p class="wt-analysis">${escapeHtml(pp.whyPredictionWins)}</p>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
      container.querySelectorAll('[data-pp-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const pp = list.find(x => x.id === btn.dataset.ppId);
          if (!pp) return;
          const picked = parseInt(btn.dataset.ppOpt, 10), ok = picked === pp.correctIndex, first = !es.predictSolved[pp.id];
          es.predictSolved[pp.id] = { picked, ok };
          if (ok) playSfxCorrect(3); else playSfxWrong();
          recordActivity(first && ok ? 12 : 0);
          renderExaminerPlaybook();
        });
      });

    } else if (sub === 'roleplay') {
      const list = ep.beTheExaminer || [];
      const solved = es.roleplaySolved || {};
      const okCount = list.filter(x => solved[x.id] && solved[x.id].ok).length;
      container.innerHTML = `
        <div class="examiner-hero-banner">
          <div class="eyebrow" style="color:#5b35b5;">ROLEPLAY: BE THE CAMBRIDGE EXAMINER (12 关命题官挑战)</div>
          <h3>🎭 今天换你坐上考官椅子出题！（已通过 ${okCount} / ${list.length} 关命题审核）</h3>
          <p>当你亲手把一段英文原文改造成最标准的 NOT GIVEN、最隐蔽的听力自纠干扰项时，考场上任何陷阱在你眼里都会变成透明的！</p>
        </div>
        <div style="display:grid;gap:14px;">
          ${list.map((be, idx) => {
            const res = solved[be.id] || null;
            return `
              <div class="card ${res ? (res.ok ? 'q-correct' : 'q-wrong') : ''}">
                <div class="card-head-row" style="margin-bottom:8px;">
                  <div>
                    <span class="q-num">命题 #${idx + 1}</span>
                    <span class="matrix-code ${be.skill.includes('听力') ? 'matrix-code-listen' : 'matrix-code-read'}">${escapeHtml(be.skill)}</span>
                  </div>
                </div>
                <div style="padding:10px 13px;border-radius:10px;background:#f5f2ff;border:1px solid #d5c7fa;font-size:13.8px;font-weight:800;color:#3f2285;margin-bottom:9px;">📋 ${escapeHtml(be.mission)}</div>
                <div style="padding:11px 14px;border-radius:10px;background:var(--surface-tint);border:1px solid var(--border);font-family:var(--font-serif);font-size:14.5px;margin-bottom:10px;">
                  <strong style="font-family:var(--font-sans);font-size:11.8px;color:var(--ink-3);display:block;margin-bottom:3px;">手头原始素材 (Source Material)</strong>
                  ${escapeHtml(be.sourceText)}
                </div>
                <div class="q-options">
                  ${be.options.map((opt, oIdx) => {
                    let st = '';
                    if (res) { if (oIdx === be.correctIndex) st = 'border-color:var(--green);background:var(--green-soft);font-weight:700;'; else if (oIdx === res.picked) st = 'border-color:var(--red);background:var(--red-soft);'; }
                    return `<button type="button" class="q-opt-label" style="text-align:left;${st}" data-be-id="${escapeHtml(be.id)}" data-be-opt="${oIdx}"><span>${escapeHtml(opt)}</span></button>`;
                  }).join('')}
                </div>
                ${res ? `<div class="q-feedback"><div class="q-fb-head"><span class="${res.ok ? 'fb-status-ok' : 'fb-status-no'}">${res.ok ? '🎭 命题审核通过！你已经掌握剑桥考官手艺！（+15 XP）' : '💡 看看剑桥主考官的评审意见：'}</span></div><p class="wt-analysis" style="margin-top:5px;">${escapeHtml(be.examinerNote)}</p></div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
      container.querySelectorAll('[data-be-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const be = list.find(x => x.id === btn.dataset.beId);
          if (!be) return;
          const picked = parseInt(btn.dataset.beOpt, 10), ok = picked === be.correctIndex, first = !es.roleplaySolved[be.id];
          es.roleplaySolved[be.id] = { picked, ok };
          if (ok) playSfxFanfare(); else playSfxWrong();
          recordActivity(first && ok ? 15 : 0);
          renderExaminerPlaybook();
        });
      });
    }
  }

  /* ==================== TAB 7: LEXICAL ASSOCIATION & PARAPHRASE RADAR ==================== */
  function renderAssocLab() {
    stopAllAudio();
    stopAllTimers();
    const af = window.IELTS_ASSOC_FRAMEWORKS || {};
    const ad = window.IELTS_ASSOC_DRILLS || {};
    const as = state.assocStats;
    const sub = state.activeAssocSub || 'engines';

    document.querySelectorAll('#assoc-subtab-bar .subtab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.assoc === sub);
    });
    const container = document.getElementById('assoc-content');
    if (!container) return;

    /* ---------- SUB 1: 7 UNIVERSAL ASSOCIATION & PARAPHRASE ENGINES ---------- */
    if (sub === 'engines') {
      const engines = af.engines || [];
      const solved = as.engineMicroSolved || {};
      const okCount = engines.filter(e => solved[e.id] && solved[e.id].ok).length;
      container.innerHTML = `
        <div class="assoc-hero-banner">
          <div class="eyebrow eyebrow-assoc">7 COGNITIVE LEAPS BEHIND 85% OF IELTS ANSWERS</div>
          <h3>🧭 看见任何题干词，大脑立刻发射的 7 条关联同替雷达（已通关微测 ${okCount} / ${engines.length}）</h3>
          <p>雅思听读从不考死背近义词表，而是考这 7 种固定的思维转换：只要练熟这 7 条通道，填空、判断、选择、匹配和标题题都能瞬间一眼看穿！</p>
        </div>
        <div class="assoc-engines-list">
          ${engines.map(eng => {
            const mRes = solved[eng.id] || null;
            const drill = eng.microDrill;
            return `
              <div class="card assoc-engine-card">
                <div class="card-head-row" style="margin-bottom:8px;">
                  <div>
                    <span class="assoc-num-pill">心法 0${eng.num}</span>
                    <strong style="font-size:16.5px;margin-left:7px;">${escapeHtml(eng.title)}</strong>
                    <span class="en-sub" style="margin-left:6px;">${escapeHtml(eng.enTitle)}</span>
                  </div>
                  <span class="soft-pill" style="background:var(--assoc-soft);color:var(--assoc);">${escapeHtml(eng.badge)}</span>
                </div>
                <div class="assoc-mantra-box">💡 核心口诀：${escapeHtml(eng.mantra)}</div>
                <p style="margin:8px 0;font-size:13.6px;color:var(--ink-2);line-height:1.65;">${escapeHtml(eng.plainExplain)}</p>
                <div class="muted-note" style="margin-bottom:10px;">⚡ <strong>考场触发条件：</strong>${escapeHtml(eng.examTrigger)}</div>

                <div class="assoc-ex-grid">
                  ${(eng.examples || []).map(ex => `
                    <div class="assoc-ex-tile">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
                        <span class="matrix-code ${ex.skill === '听力' ? 'matrix-code-listen' : 'matrix-code-read'}">${escapeHtml(ex.skill)}</span>
                        <span style="font-size:11.5px;color:var(--ink-3);font-weight:700;">真题变形拆解</span>
                      </div>
                      <div class="paraphrase-bridge" style="margin:0 0 6px;">
                        <span class="pb-term">${escapeHtml(ex.stemWord)}</span>
                        <span class="pb-arrow">⇄</span>
                        <span class="pb-term" style="background:#e8f6f2;color:#115e4e;border-color:#9dd6c5;">${escapeHtml(ex.disguisedAs)}</span>
                      </div>
                      <div style="font-family:var(--font-serif);font-size:13px;color:var(--ink);margin-bottom:4px;">“${escapeHtml(ex.snippet)}”</div>
                      <div style="font-size:12.2px;color:var(--ink-2);">🎯 ${escapeHtml(ex.why)}</div>
                    </div>
                  `).join('')}
                </div>

                ${drill ? `
                  <div class="micro-drill-box" style="margin-top:12px;">
                    <div class="micro-drill-q">⚡ 随堂秒懂微测：${escapeHtml(drill.q)}</div>
                    <div class="micro-drill-opts">
                      ${drill.options.map((opt, idx) => {
                        let cls = '';
                        if (mRes) {
                          if (idx === drill.answerIndex) cls = 'is-right';
                          else if (idx === mRes.picked) cls = 'is-wrong';
                        }
                        return `<button type="button" class="micro-opt-btn ${cls}" data-ae-id="${escapeHtml(eng.id)}" data-ae-opt="${idx}">${escapeHtml(opt)}</button>`;
                      }).join('')}
                    </div>
                    ${mRes ? `<div style="margin-top:8px;font-size:12.6px;font-weight:700;color:${mRes.ok ? 'var(--green)' : 'var(--accent)'};">${mRes.ok ? '✅ 思维打通！（+10 XP）' : '💡 拆解思路：'}${escapeHtml(drill.why)}</div>` : ''}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;

      container.querySelectorAll('[data-ae-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const eng = engines.find(x => x.id === btn.dataset.aeId);
          if (!eng || !eng.microDrill) return;
          const picked = parseInt(btn.dataset.aeOpt, 10);
          const ok = picked === eng.microDrill.answerIndex;
          const first = !as.engineMicroSolved[eng.id];
          as.engineMicroSolved[eng.id] = { picked, ok };
          if (ok) playSfxCorrect(2); else playSfxWrong();
          recordActivity(first && ok ? 10 : 0);
          renderAssocLab();
        });
      });

    /* ---------- SUB 2: 24 HIGH-FREQUENCY HUB WORD RADIATION WEBS ---------- */
    } else if (sub === 'hubs') {
      const hubs = af.hubs || [];
      const domains = ['全部'].concat(Array.from(new Set(hubs.map(h => h.domain))));
      const curDom = as.hubDomain || '全部';
      const search = (as.hubSearch || '').trim().toLowerCase();
      const blind = Boolean(as.hubBlind);
      const masteredMap = as.hubMastered || {};
      const masteredCount = hubs.filter(h => masteredMap[h.id]).length;

      const filtered = hubs.filter(h => {
        if (curDom !== '全部' && h.domain !== curDom) return false;
        if (search) {
          const blob = `${h.hubWord} ${h.zhCore} ${h.domain} ${(h.rays.synonyms || []).join(' ')} ${(h.rays.morphs || []).join(' ')} ${(h.rays.concrete || []).join(' ')} ${(h.rays.flips || []).join(' ')}`.toLowerCase();
          if (!blob.includes(search)) return false;
        }
        return true;
      });

      container.innerHTML = `
        <div class="assoc-hero-banner">
          <div class="eyebrow eyebrow-assoc">24 CORE CONCEPT RADIATION WEBS · 听读通用词汇关联辐射图</div>
          <h3>🕸️ 24 组剑雅高频核心词辐射思维网（已吃透 ${masteredCount} / ${hubs.length} 组）</h3>
          <p>每个高频概念向外发射 5 条雷达线：<strong>直替近义 · 词性变形 · 下义具象 · 正话反说/绕口定义 · 高危伪装陷阱</strong>。可开启「🧠 盲猜自测遮罩」练看到中心词先自己脑内发射，再点开核对！</p>
        </div>

        <div class="card">
          <div class="filter-bar">
            <div class="filter-pills">
              ${domains.map(d => `<button type="button" class="pill-btn ${curDom === d ? 'active' : ''}" data-hub-dom="${escapeHtml(d)}">${escapeHtml(d)}</button>`).join('')}
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <input type="text" class="search-input" id="hub-search-input" value="${escapeHtml(as.hubSearch || '')}" placeholder="搜索核心词或任意关联词..." />
              <button type="button" class="pill-btn ${blind ? 'active' : ''}" id="btn-hub-blind">${blind ? '🧠 盲猜自测遮罩 开（点分支揭晓）' : '🧠 开启盲猜自测遮罩'}</button>
            </div>
          </div>
          <div class="muted-note" style="margin-bottom:14px;">共展示 ${filtered.length} / ${hubs.length} 组辐射网 · 每组支持真实英音 MP3 一键听全组关联词</div>

          <div class="hub-grid">
            ${filtered.map(h => {
              const isDone = Boolean(masteredMap[h.id]);
              return `
                <div class="hub-card ${isDone ? 'hub-mastered' : ''}">
                  <div class="hub-top-bar">
                    <div>
                      <span class="soft-pill" style="background:var(--assoc-soft);color:var(--assoc);">${escapeHtml(h.domain)}</span>
                      <div class="hub-center-word">${escapeHtml(h.hubWord)} <span class="hub-zh">${escapeHtml(h.zhCore)}</span></div>
                    </div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                      <button type="button" class="line-play-btn" data-play-para-id="${escapeHtml(h.id)}" data-play-para-text="${escapeHtml(h.audioText || h.hubWord)}">🔊 英音听全组</button>
                      <button type="button" class="pill-btn ${isDone ? 'active' : ''}" data-hub-master="${escapeHtml(h.id)}">${isDone ? '✓ 已吃透' : '标记吃透 (+8 XP)'}</button>
                    </div>
                  </div>

                  <div class="hub-tip-line">🧭 考场发射提醒：${escapeHtml(h.examTip)}</div>

                  <div class="hub-rays-grid">
                    <div class="hub-ray ray-syn ${blind ? 'ray-blind' : ''}" data-unmask-ray>
                      <div class="ray-head">🔵 直替近义 (Synonyms)</div>
                      <div class="ray-chips">${(h.rays.synonyms || []).map(x => `<span class="ray-chip">${escapeHtml(x)}</span>`).join('')}</div>
                    </div>
                    <div class="hub-ray ray-morph ${blind ? 'ray-blind' : ''}" data-unmask-ray>
                      <div class="ray-head">🟢 词性变形 (Word-Class Morphs)</div>
                      <div class="ray-chips">${(h.rays.morphs || []).map(x => `<span class="ray-chip">${escapeHtml(x)}</span>`).join('')}</div>
                    </div>
                    <div class="hub-ray ray-conc ${blind ? 'ray-blind' : ''}" data-unmask-ray>
                      <div class="ray-head">🟠 下义具象 (Concrete Examples)</div>
                      <div class="ray-chips">${(h.rays.concrete || []).map(x => `<span class="ray-chip">${escapeHtml(x)}</span>`).join('')}</div>
                    </div>
                    <div class="hub-ray ray-flip ${blind ? 'ray-blind' : ''}" data-unmask-ray>
                      <div class="ray-head">🟣 反说 / 绕口定义 (Flips &amp; Definitions)</div>
                      <div class="ray-chips">${(h.rays.flips || []).map(x => `<span class="ray-chip">${escapeHtml(x)}</span>`).join('')}</div>
                    </div>
                    <div class="hub-ray ray-trap ${blind ? 'ray-blind' : ''}" data-unmask-ray>
                      <div class="ray-head">🔴 高危伪装陷阱 (Fake Twin Traps)</div>
                      <div class="ray-chips">${(h.rays.traps || []).map(x => `<span class="ray-chip ray-chip-trap">${escapeHtml(x)}</span>`).join('')}</div>
                    </div>
                  </div>

                  ${h.dualExamples ? `
                    <div class="hub-dual-examples">
                      <div class="hub-dual-box">
                        <span class="matrix-code matrix-code-listen">🎧 听力真题考法</span>
                        <div class="hub-dual-stem"><strong>题干：</strong>${escapeHtml(h.dualExamples.listening.stem)}</div>
                        <div class="hub-dual-src"><strong>录音：</strong>${escapeHtml(h.dualExamples.listening.audio)}</div>
                        <div class="hub-dual-bridge">⇄ ${escapeHtml(h.dualExamples.listening.bridge)}</div>
                      </div>
                      <div class="hub-dual-box">
                        <span class="matrix-code matrix-code-read">📖 阅读真题考法</span>
                        <div class="hub-dual-stem"><strong>题干：</strong>${escapeHtml(h.dualExamples.reading.stem)}</div>
                        <div class="hub-dual-src"><strong>原文：</strong>${escapeHtml(h.dualExamples.reading.passage)}</div>
                        <div class="hub-dual-bridge">⇄ ${escapeHtml(h.dualExamples.reading.bridge)}</div>
                      </div>
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      bindAudioPlayers(container);
      container.querySelectorAll('[data-hub-dom]').forEach(btn => btn.addEventListener('click', () => {
        as.hubDomain = btn.dataset.hubDom; saveState(); renderAssocLab();
      }));
      const sInp = container.querySelector('#hub-search-input');
      if (sInp) sInp.addEventListener('input', () => { as.hubSearch = sInp.value; saveState(); renderAssocLab(); });
      const bBtn = container.querySelector('#btn-hub-blind');
      if (bBtn) bBtn.addEventListener('click', () => { as.hubBlind = !as.hubBlind; saveState(); renderAssocLab(); });
      container.querySelectorAll('[data-unmask-ray]').forEach(el => {
        el.addEventListener('click', () => el.classList.remove('ray-blind'));
      });
      container.querySelectorAll('[data-hub-master]').forEach(btn => {
        btn.addEventListener('click', () => {
          const hid = btn.dataset.hubMaster;
          const was = Boolean(as.hubMastered[hid]);
          if (was) { delete as.hubMastered[hid]; saveState(); }
          else { as.hubMastered[hid] = true; playSfxCorrect(2); recordActivity(8); }
          renderAssocLab();
        });
      });

    /* ---------- SUB 3: 3-SECOND RAPID LEXICAL ASSOCIATION RADAR (18 LEVELS) ---------- */
    } else if (sub === 'radar') {
      const levels = ad.radarLevels || [];
      if (!levels.length) { container.innerHTML = '<div class="card">雷达题库加载中...</div>'; return; }
      const idx = Math.min(levels.length - 1, Math.max(0, as.radarIdx || 0));
      const lv = levels[idx];
      const pickedArr = as.radarSelected[lv.id] || [];
      const res = as.radarSolved[lv.id] || null;
      const clearedCount = Object.values(as.radarSolved || {}).filter(x => x && x.ok).length;

      container.innerHTML = `
        <div class="arcade-hud">
          <div>
            <strong style="font-size:16px;">⚡ 3 秒词汇关联极速发散雷达（第 ${idx + 1} / ${levels.length} 关）</strong>
            <div style="font-size:12.5px;color:#cbd5e1;margin-top:2px;">模拟考场看到题干词的黄金 3 秒：从 6 个候选表达中精准锁出 <strong>4 个真正同替/关联项</strong>，避开 2 个形近/跑偏伪陷阱！</div>
          </div>
          <div class="hud-stats">
            <span class="hud-chip">满分精准锁定：${clearedCount} / ${levels.length}</span>
            <button type="button" class="audio-mini-btn" id="btn-ar-prev">◀ 上一关</button>
            <button type="button" class="audio-mini-btn" id="btn-ar-next">下一关 ▶</button>
          </div>
        </div>

        <div class="card">
          <div class="card-head-row" style="margin-bottom:10px;">
            <div>
              <span class="matrix-code matrix-code-read">${escapeHtml(lv.questionType)}</span>
              <span class="soft-pill" style="margin-left:6px;background:var(--assoc-soft);color:var(--assoc);">${escapeHtml(lv.skill)}</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="soft-pill" id="ar-timer-pill" style="background:#1b2430;color:#ffd98a;font-family:var(--font-mono);">⏱️ 目标 ${lv.timeSec || 12}s</span>
              <span class="soft-pill" style="background:var(--gold-soft);color:var(--gold);">已选 ${pickedArr.length} / 4</span>
            </div>
          </div>

          <div class="radar-stem-stage">
            <div class="buzzer-stem-label">👁️ 考场题干聚焦（盯着高亮词，立刻在大脑发射 4 条关联线！）</div>
            <div class="radar-stem-text">
              ${escapeHtml(lv.stemBefore)}<mark class="radar-target-mark">${escapeHtml(lv.targetPhrase)}</mark>${escapeHtml(lv.stemAfter)}
            </div>
            <div class="muted-note" style="margin-top:6px;">核心词义：<strong>${escapeHtml(lv.zhMeaning)}</strong></div>
          </div>

          <div class="radar-timer-track"><div class="radar-timer-fill" id="ar-timer-bar" style="width:100%;"></div></div>

          <div class="radar-candidates-grid">
            ${lv.candidates.map(c => {
              const isPicked = pickedArr.includes(c.id);
              let cls = isPicked ? 'selected' : '';
              let badgeHtml = '';
              if (res) {
                if (c.isMatch && isPicked) cls = 'hit-ok';
                else if (c.isMatch && !isPicked) cls = 'hit-missed';
                else if (!c.isMatch && isPicked) cls = 'hit-decoy';
                else cls = 'hit-safe';
                badgeHtml = `<span class="radar-dim-badge ${c.isMatch ? 'dim-true' : 'dim-false'}">${c.isMatch ? '✅ ' : '💣 '}${escapeHtml(c.dim)}</span>`;
              }
              return `
                <button type="button" class="radar-cand-btn ${cls}" data-ar-cand="${escapeHtml(c.id)}" ${res ? 'disabled' : ''}>
                  <div class="radar-cand-top">
                    <span class="radar-cand-text">${escapeHtml(c.text)}</span>
                    ${badgeHtml}
                  </div>
                  ${res ? `<div class="radar-cand-reason">${escapeHtml(c.reason)}</div>` : ''}
                </button>
              `;
            }).join('')}
          </div>

          <div class="practice-submit-bar">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-assoc" id="btn-ar-submit" ${res ? 'disabled' : ''}>🎯 发射雷达核验（已锁 ${pickedArr.length}/4）</button>
              <button type="button" class="btn btn-ghost" id="btn-ar-reset">重玩本关</button>
            </div>
            <button type="button" class="btn btn-gold" id="btn-ar-next-main">${idx < levels.length - 1 ? '下一关极速发散 →' : '回到第 1 关 ↺'}</button>
          </div>

          ${res ? `
            <div class="q-feedback" style="margin-top:12px;">
              <div class="q-fb-head">
                <span class="${res.ok ? 'fb-status-ok' : 'fb-status-no'}" style="font-size:15px;">
                  ${res.ok ? `🎯 完美锁定 4/4 真关联，0 误触伪陷阱！（用时 ${res.elapsedSec}s · +20 XP）` : `📊 命中 ${res.trueHits}/4 真关联，误触 ${res.decoyHits} 个伪陷阱（绿色边框是漏掉的真关联，红框是考官钓鱼词）`}
                </span>
              </div>
              ${lv.realExamVerify ? `
                <div style="margin-top:8px;padding:11px 13px;border-radius:10px;background:var(--surface-tint);border:1px solid var(--border);">
                  <div style="font-size:11.8px;font-weight:800;color:var(--assoc);margin-bottom:3px;">🏛️ 真实考场原句印证</div>
                  <div style="font-family:var(--font-serif);font-size:14.2px;color:var(--ink);">${escapeHtml(lv.realExamVerify.sentence)}</div>
                  <div style="font-size:12.6px;color:var(--ink-2);margin-top:3px;">${escapeHtml(lv.realExamVerify.zh)}</div>
                  <div style="font-size:12.6px;color:var(--gold);font-weight:700;margin-top:5px;">💡 提分心法：${escapeHtml(lv.realExamVerify.takeaway)}</div>
                </div>
              ` : ''}
            </div>
          ` : ''}
        </div>
      `;

      let startMs = Date.now();
      const limitSec = lv.timeSec || 12;
      if (!res) {
        const bar = container.querySelector('#ar-timer-bar');
        const pill = container.querySelector('#ar-timer-pill');
        activeTimers.assocRadar = setInterval(() => {
          const elap = (Date.now() - startMs) / 1000;
          const rem = Math.max(0, limitSec - elap);
          if (bar) {
            const pct = Math.max(0, (rem / limitSec) * 100);
            bar.style.width = `${pct}%`;
            bar.style.background = pct > 45 ? 'var(--assoc)' : (pct > 20 ? 'var(--gold)' : 'var(--red)');
          }
          if (pill) pill.textContent = rem > 0 ? `⏱️ 剩余 ${rem.toFixed(1)}s` : '⏱️ 超时·稳准优先';
        }, 120);
      }

      container.querySelectorAll('[data-ar-cand]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cid = btn.dataset.arCand;
          const cur = (as.radarSelected[lv.id] || []).slice();
          const pos = cur.indexOf(cid);
          if (pos >= 0) cur.splice(pos, 1);
          else if (cur.length < 4) cur.push(cid);
          else { showToast('每关恰好有 4 个真关联项，取消一个再换选哦！'); return; }
          playTone(540 + cur.length * 40, 0.05, 'sine', 0.06, 0);
          as.radarSelected[lv.id] = cur;
          // Update button state & counter without restarting countdown timer
          container.querySelectorAll('[data-ar-cand]').forEach(b => b.classList.toggle('selected', cur.includes(b.dataset.arCand)));
          const subBtn = container.querySelector('#btn-ar-submit');
          if (subBtn) subBtn.textContent = `🎯 发射雷达核验（已锁 ${cur.length}/4）`;
          const countPill = container.querySelector('.card-head-row .soft-pill:last-child');
          if (countPill) countPill.textContent = `已选 ${cur.length} / 4`;
          saveState();
        });
      });

      const subBtn = container.querySelector('#btn-ar-submit');
      if (subBtn) subBtn.addEventListener('click', () => {
        const cur = as.radarSelected[lv.id] || [];
        if (cur.length < 4) { showToast(`请先选满 4 个关联表达（当前已选 ${cur.length}/4）！`); return; }
        stopAllTimers();
        const trueHits = lv.candidates.filter(c => c.isMatch && cur.includes(c.id)).length;
        const decoyHits = lv.candidates.filter(c => !c.isMatch && cur.includes(c.id)).length;
        const ok = trueHits === 4 && decoyHits === 0;
        const elapsedSec = Math.max(1, Math.round((Date.now() - startMs) / 100) / 10);
        const first = !as.radarSolved[lv.id];
        as.radarSolved[lv.id] = { ok, trueHits, decoyHits, elapsedSec };
        if (ok) { playSfxFanfare(); recordActivity(first ? 20 : 0); }
        else { playSfxWrong(); recordActivity(first ? 5 : 0); }
        renderAssocLab();
      });

      container.querySelector('#btn-ar-reset').addEventListener('click', () => {
        delete as.radarSolved[lv.id];
        delete as.radarSelected[lv.id];
        saveState();
        renderAssocLab();
      });

      const goLv = (n) => {
        stopAllTimers();
        as.radarIdx = ((n % levels.length) + levels.length) % levels.length;
        saveState();
        renderAssocLab();
      };
      container.querySelector('#btn-ar-prev').addEventListener('click', () => goLv(idx - 1));
      container.querySelector('#btn-ar-next').addEventListener('click', () => goLv(idx + 1));
      container.querySelector('#btn-ar-next-main').addEventListener('click', () => goLv(idx + 1));

    /* ---------- SUB 4: EAR-PARAPHRASE LISTENING RADAR (16 REAL MP3 CLIPS) ---------- */
    } else if (sub === 'ear') {
      const drills = ad.earDrills || [];
      if (!drills.length) { container.innerHTML = '<div class="card">听觉同替题库加载中...</div>'; return; }
      const idx = Math.min(drills.length - 1, Math.max(0, as.earIdx || 0));
      const d = drills[idx];
      const res = as.earSolved[d.id] || null;
      const okCount = drills.filter(x => as.earSolved[x.id] && as.earSolved[x.id].ok).length;

      container.innerHTML = `
        <div class="arcade-hud">
          <div>
            <strong style="font-size:16px;">🎧 听觉同替耳朵雷达（第 ${idx + 1} / ${drills.length} 段真实多口音录音）</strong>
            <div style="font-size:12.5px;color:#cbd5e1;margin-top:2px;">专治“眼睛认识题干词、耳朵就是听不出录音换了种说法”！先看眼前的题干词 → 盲听真实录音 → 抓出它的伪装化身！</div>
          </div>
          <div class="hud-stats">
            <span class="hud-chip">耳朵捕获：${okCount} / ${drills.length}</span>
            <button type="button" class="audio-mini-btn" id="btn-ae-prev">◀ 上一段</button>
            <button type="button" class="audio-mini-btn" id="btn-ae-next">下一段 ▶</button>
          </div>
        </div>

        <div class="card">
          <div class="card-head-row" style="margin-bottom:10px;">
            <div>
              <span class="matrix-code matrix-code-listen">${escapeHtml(d.part)}</span>
              <strong style="margin-left:7px;font-size:15.5px;">${escapeHtml(d.scenario)}</strong>
            </div>
            <span class="soft-pill" style="background:var(--assoc-soft);color:var(--assoc);">转换机制：${escapeHtml(d.dimensionTag)}</span>
          </div>

          <div class="radar-stem-stage" style="margin-bottom:12px;">
            <div class="buzzer-stem-label">👁️ 考卷上你眼睛看到的关键词（录音里几乎绝不会读原词！）</div>
            <div class="radar-stem-text">${escapeHtml(d.eyeStem)}</div>
          </div>

          ${renderAudioPlayer(d.audioId, `听觉同替雷达 #${idx + 1} · ${d.scenario}`, d.accentLabel)}

          <div style="margin:14px 0 10px;">
            <div class="q-prompt" style="margin-bottom:9px;">👂 ${escapeHtml(d.question)}</div>
            <div class="q-options">
              ${d.options.map(opt => {
                const key = opt.split('.')[0].trim();
                let st = '';
                if (res) {
                  if (key === d.answer) st = 'border-color:var(--green);background:var(--green-soft);font-weight:700;';
                  else if (key === res.picked) st = 'border-color:var(--red);background:var(--red-soft);';
                }
                return `<button type="button" class="q-opt-label" style="text-align:left;${st}" data-ael-opt="${escapeHtml(key)}"><span>${escapeHtml(opt)}</span></button>`;
              }).join('')}
            </div>
          </div>

          ${res ? `
            <div class="q-feedback" style="margin-top:12px;">
              <div class="q-fb-head">
                <span class="${res.ok ? 'fb-status-ok' : 'fb-status-no'}" style="font-size:15px;">
                  ${res.ok ? '👂 耳朵秒捕同义替换！（+15 XP）' : `❌ 正确答案是 ${d.answer}，听听考官是怎么“易容”的：`}
                </span>
              </div>
              <div class="paraphrase-bridge" style="margin:8px 0;">
                <span style="font-weight:800;color:var(--listen);">👁️ 试卷原词</span>
                <span class="pb-term">${escapeHtml(d.paraphraseBridge[0])}</span>
                <span class="pb-arrow">⇄</span>
                <span style="font-weight:800;color:var(--green);">👂 录音化身</span>
                <span class="pb-term" style="background:#e8f6f2;color:#115e4e;border-color:#9dd6c5;">${escapeHtml(d.paraphraseBridge[1])}</span>
              </div>
              <p class="wt-analysis">${escapeHtml(d.explanation)}</p>
              <details open style="margin-top:10px;">
                <summary style="cursor:pointer;font-size:12.8px;font-weight:800;color:var(--listen);">查看逐句脚本（点「🔊 精听此句」反复磨耳朵）</summary>
                <div style="margin-top:8px;">
                  ${renderTranscriptHtml(d.lines, { showTags: true, blind: false, idPrefix: `ael_${d.id}`, audioId: d.audioId })}
                </div>
              </details>
            </div>
          ` : `
            <div style="margin-top:10px;">
              <button type="button" class="pill-btn" id="btn-ael-peek">👁️ 听了两遍还是卡壳？偷看录音文本</button>
              <div class="hidden" id="ael-peek-box" style="margin-top:8px;">
                ${renderTranscriptHtml(d.lines, { showTags: false, blind: false, idPrefix: `ael_peek_${d.id}`, audioId: d.audioId })}
              </div>
            </div>
          `}

          <div class="practice-submit-bar">
            <button type="button" class="btn btn-ghost btn-sm" id="btn-ael-retry">↺ 重听重做</button>
            <button type="button" class="btn btn-gold" id="btn-ael-next-main">${idx < drills.length - 1 ? '下一段听觉同替 →' : '回到第 1 段 ↺'}</button>
          </div>
        </div>
      `;

      bindAudioPlayers(container);
      const peekBtn = container.querySelector('#btn-ael-peek');
      const peekBox = container.querySelector('#ael-peek-box');
      if (peekBtn && peekBox) peekBtn.addEventListener('click', () => peekBox.classList.toggle('hidden'));

      container.querySelectorAll('[data-ael-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          const picked = btn.dataset.aelOpt;
          const ok = picked === d.answer;
          const first = !as.earSolved[d.id];
          as.earSolved[d.id] = { picked, ok };
          if (ok) playSfxCorrect(3); else playSfxWrong();
          recordActivity(first && ok ? 15 : 0);
          renderAssocLab();
        });
      });

      container.querySelector('#btn-ael-retry').addEventListener('click', () => {
        delete as.earSolved[d.id]; saveState(); renderAssocLab();
      });
      const goDrill = (n) => {
        stopAllAudio();
        as.earIdx = ((n % drills.length) + drills.length) % drills.length;
        saveState();
        renderAssocLab();
      };
      container.querySelector('#btn-ae-prev').addEventListener('click', () => goDrill(idx - 1));
      container.querySelector('#btn-ae-next').addEventListener('click', () => goDrill(idx + 1));
      container.querySelector('#btn-ael-next-main').addEventListener('click', () => goDrill(idx + 1));

    /* ---------- SUB 5: READING CONTEXT PARAPHRASE HUNTER (16 ACADEMIC PASSAGES) ---------- */
    } else if (sub === 'read-hunt') {
      const list = ad.readingHunters || [];
      if (!list.length) { container.innerHTML = '<div class="card">阅读同替题库加载中...</div>'; return; }
      const idx = Math.min(list.length - 1, Math.max(0, as.readIdx || 0));
      const rh = list[idx];
      const pickedSent = as.readPickedSent[rh.id] || '';
      const sentOk = pickedSent === rh.targetSentenceId;
      const res = as.readSolved[rh.id] || null;
      const okCount = list.filter(x => as.readSolved[x.id] && as.readSolved[x.id].bridgeOk).length;

      container.innerHTML = `
        <div class="arcade-hud">
          <div>
            <strong style="font-size:16px;">📖 阅读语境同替破译舱（第 ${idx + 1} / ${list.length} 关真实学术段）</strong>
            <div style="font-size:12.5px;color:#cbd5e1;margin-top:2px;">第一步：直接在学术段落中<strong>点击藏着同义替换的那一句</strong> → 第二步：锁定精准同替桥梁并解锁 3 个举一反三迁移变式！</div>
          </div>
          <div class="hud-stats">
            <span class="hud-chip">成功破译：${okCount} / ${list.length}</span>
            <button type="button" class="audio-mini-btn" id="btn-rh-prev">◀ 上一关</button>
            <button type="button" class="audio-mini-btn" id="btn-rh-next">下一关 ▶</button>
          </div>
        </div>

        <div class="card">
          <div class="card-head-row" style="margin-bottom:10px;">
            <div>
              <span class="matrix-code matrix-code-read">${escapeHtml(rh.topic)}</span>
              <span class="soft-pill" style="margin-left:6px;">${escapeHtml(rh.questionType)} · ${escapeHtml(rh.difficulty)}</span>
            </div>
            <span class="soft-pill" style="background:var(--assoc-soft);color:var(--assoc);">转换机制：${escapeHtml(rh.dimensionTag)}</span>
          </div>

          <div class="radar-stem-stage" style="margin-bottom:14px;">
            <div class="buzzer-stem-label">🎯 题干待搜捕概念（原文绝不照抄这几个词，请用关联思维揪出它！）</div>
            <div class="radar-stem-text">${escapeHtml(rh.stemQuestion)}</div>
          </div>

          <div style="margin-bottom:14px;">
            <div style="font-size:13.5px;font-weight:800;margin-bottom:8px;">📌 步骤 1：在下面这段学术原文中，直接点击藏着【${escapeHtml(rh.targetKeyword)}】的句子（标题：${escapeHtml(rh.title)}）</div>
            <div class="rh-sentences-box">
              ${rh.sentences.map((s, sIdx) => {
                let sCls = '';
                if (res && s.id === rh.targetSentenceId) sCls = 'rh-sent-hit';
                else if (pickedSent === s.id) sCls = sentOk ? 'rh-sent-hit' : 'rh-sent-miss';
                return `
                  <button type="button" class="rh-sent-btn ${sCls}" data-rh-sent="${escapeHtml(s.id)}">
                    <span class="rh-sent-num">句 ${sIdx + 1}</span>
                    <span>${escapeHtml(s.text)}</span>
                  </button>
                `;
              }).join('')}
            </div>
            ${pickedSent ? `
              <div style="margin-top:8px;font-size:13px;font-weight:800;color:${sentOk ? 'var(--green)' : 'var(--accent)'};">
                ${sentOk ? '✅ 精准揪出目标句！乘胜追击完成下方步骤 2 锁死同替桥梁：' : '💡 这一句只是背景/干扰，换一句再扫一扫有没有同义或反说表达！'}
              </div>
            ` : ''}
          </div>

          <div class="micro-drill-box">
            <div class="micro-drill-q">🔍 步骤 2：目标句中，哪一处具体表达精准同义改写了【${escapeHtml(rh.targetKeyword)}】？</div>
            <div class="q-options" style="margin-top:8px;">
              ${rh.bridgeOptions.map(opt => {
                const key = opt.split('.')[0].trim();
                let st = '';
                if (res) {
                  if (key === rh.bridgeAnswer) st = 'border-color:var(--green);background:var(--green-soft);font-weight:700;';
                  else if (key === res.bridgePicked) st = 'border-color:var(--red);background:var(--red-soft);';
                }
                return `<button type="button" class="q-opt-label" style="text-align:left;${st}" data-rh-opt="${escapeHtml(key)}"><span>${escapeHtml(opt)}</span></button>`;
              }).join('')}
            </div>
          </div>

          ${res ? `
            <div class="q-feedback" style="margin-top:12px;">
              <div class="q-fb-head">
                <span class="${res.bridgeOk ? 'fb-status-ok' : 'fb-status-no'}" style="font-size:15px;">
                  ${res.bridgeOk ? '🎯 破译满分！彻底看穿考官改写手艺！（+18 XP）' : `💡 正确同替桥梁是 ${rh.bridgeAnswer}：`}
                </span>
              </div>
              <div class="paraphrase-bridge" style="margin:8px 0;">
                <span class="pb-term">${escapeHtml(rh.paraphraseBridge[0])}</span>
                <span class="pb-arrow">⇄</span>
                <span class="pb-term" style="background:#e8f6f2;color:#115e4e;border-color:#9dd6c5;">${escapeHtml(rh.paraphraseBridge[1])}</span>
              </div>
              <p class="wt-analysis">${escapeHtml(rh.explanation)}</p>
              ${(rh.transferChain && rh.transferChain.length) ? `
                <div class="rh-transfer-chain">
                  <strong>🧬 举一反三迁移词串（下次考场还会这样换皮考你）：</strong>
                  <div class="ray-chips" style="margin-top:6px;">
                    ${rh.transferChain.map(x => `<span class="ray-chip">${escapeHtml(x)}</span>`).join('')}
                  </div>
                </div>
              ` : ''}
            </div>
          ` : ''}

          <div class="practice-submit-bar">
            <button type="button" class="btn btn-ghost btn-sm" id="btn-rh-retry">↺ 重做本关</button>
            <button type="button" class="btn btn-gold" id="btn-rh-next-main">${idx < list.length - 1 ? '下一关语境破译 →' : '回到第 1 关 ↺'}</button>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-rh-sent]').forEach(btn => {
        btn.addEventListener('click', () => {
          as.readPickedSent[rh.id] = btn.dataset.rhSent;
          if (btn.dataset.rhSent === rh.targetSentenceId) playSfxCorrect(2); else playSfxWrong();
          saveState();
          renderAssocLab();
        });
      });

      container.querySelectorAll('[data-rh-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          const picked = btn.dataset.rhOpt;
          const ok = picked === rh.bridgeAnswer;
          const first = !as.readSolved[rh.id];
          as.readPickedSent[rh.id] = rh.targetSentenceId;
          as.readSolved[rh.id] = { sentOk: true, bridgePicked: picked, bridgeOk: ok };
          if (ok) playSfxFanfare(); else playSfxWrong();
          recordActivity(first && ok ? 18 : 0);
          renderAssocLab();
        });
      });

      container.querySelector('#btn-rh-retry').addEventListener('click', () => {
        delete as.readPickedSent[rh.id];
        delete as.readSolved[rh.id];
        saveState();
        renderAssocLab();
      });
      const goRh = (n) => {
        as.readIdx = ((n % list.length) + list.length) % list.length;
        saveState();
        renderAssocLab();
      };
      container.querySelector('#btn-rh-prev').addEventListener('click', () => goRh(idx - 1));
      container.querySelector('#btn-rh-next').addEventListener('click', () => goRh(idx + 1));
      container.querySelector('#btn-rh-next-main').addEventListener('click', () => goRh(idx + 1));
    }
  }

  function switchTab(tabId) {
    stopAllAudio();
    stopAllTimers();
    clearBuzzerShortcut();
    state.activeTab = tabId;
    saveState();

    document.querySelectorAll('.nav-tab').forEach(btn => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.toggle('active', panel.id === `tab-${tabId}`));

    if (tabId === 'dashboard') renderDashboard();
    else if (tabId === 'listening') renderListeningStudio();
    else if (tabId === 'reading') renderReadingStudio();
    else if (tabId === 'gym') renderGym();
    else if (tabId === 'mock') renderMock();
    else if (tabId === 'examiner') renderExaminerPlaybook();
    else if (tabId === 'assoc') renderAssocLab();
    else if (tabId === 'vault') renderVault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function bindQuickJumps(root) {
    root.querySelectorAll('[data-jump-tab]').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.jumpTab)));
    root.querySelectorAll('[data-jump-arcade]').forEach(btn => btn.addEventListener('click', () => { state.activeGymSub = btn.dataset.jumpArcade; switchTab('gym'); }));
  }

  function init() {
    document.querySelectorAll('.nav-tab').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
    bindQuickJumps(document);

    document.querySelectorAll('#listening-stage-bar .stage-pill').forEach(btn => btn.addEventListener('click', () => { state.activeListeningStage = btn.dataset.stage; saveState(); renderListeningStudio(); }));
    document.querySelectorAll('#reading-stage-bar .stage-pill').forEach(btn => btn.addEventListener('click', () => { state.activeReadingStage = btn.dataset.stage; saveState(); renderReadingStudio(); }));
    document.querySelectorAll('#gym-subtab-bar .subtab-btn').forEach(btn => btn.addEventListener('click', () => { state.activeGymSub = btn.dataset.gym; saveState(); renderGym(); }));
    document.querySelectorAll('#mock-subtab-bar .subtab-btn').forEach(btn => btn.addEventListener('click', () => { state.activeMockSub = btn.dataset.mock; saveState(); renderMock(); }));
    document.querySelectorAll('#examiner-subtab-bar .subtab-btn').forEach(btn => btn.addEventListener('click', () => { state.activeExaminerSub = btn.dataset.examiner; saveState(); renderExaminerPlaybook(); }));
    document.querySelectorAll('#assoc-subtab-bar .subtab-btn').forEach(btn => btn.addEventListener('click', () => { state.activeAssocSub = btn.dataset.assoc; saveState(); renderAssocLab(); }));

    const diagResult = document.getElementById('diag-result');
    document.querySelectorAll('#diag-chips .diag-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#diag-chips .diag-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const rec = DIAG_RECOMMENDATIONS[chip.dataset.diag];
        if (!rec) return;
        diagResult.classList.remove('hidden');
        diagResult.innerHTML = `<p>${escapeHtml(rec.text)}</p><div class="diag-result-actions">${rec.actions.map((a, i) => `<button type="button" class="btn btn-sm ${i === 0 ? 'btn-gold' : 'btn-primary'}" data-diag-act="${i}">${escapeHtml(a.label)} →</button>`).join('')}</div>`;
        diagResult.querySelectorAll('[data-diag-act]').forEach(btn => {
          btn.addEventListener('click', () => {
            const act = rec.actions[parseInt(btn.dataset.diagAct, 10)];
            if (act.tab === 'listening') { if (act.typeId) state.activeListeningType = act.typeId; if (act.stage) state.activeListeningStage = act.stage; }
            else if (act.tab === 'reading') { if (act.typeId) state.activeReadingType = act.typeId; if (act.stage) state.activeReadingStage = act.stage; }
            else if (act.tab === 'gym' && act.gymSub) state.activeGymSub = act.gymSub;
            else if (act.tab === 'assoc' && act.assocSub) state.activeAssocSub = act.assocSub;
            switchTab(act.tab);
          });
        });
      });
    });

    const toggleRules = document.getElementById('btn-toggle-rules');
    const rulesBody = document.getElementById('exam-rules-body');
    if (toggleRules && rulesBody) toggleRules.addEventListener('click', () => rulesBody.classList.toggle('hidden'));

    // Dashboard WeChat Check-in Strip Quick Actions
    const dashSign = document.getElementById('btn-dash-daily-sign');
    if (dashSign) dashSign.addEventListener('click', () => performDailyCheckin());
    const dashPoster = document.getElementById('btn-dash-open-poster');
    if (dashPoster) dashPoster.addEventListener('click', () => { if (window.IDCheckin) window.IDCheckin.openCheckinModal('poster'); });
    const dashShort = document.getElementById('btn-dash-copy-short');
    if (dashShort) dashShort.addEventListener('click', () => { if (window.IDCheckin) copyToClipboard(window.IDCheckin.buildShortReport(false), '✅ 微信精简打卡日报已复制！'); });
    const dashChain = document.getElementById('btn-dash-copy-chain');
    if (dashChain) dashChain.addEventListener('click', () => { if (window.IDCheckin) copyToClipboard(window.IDCheckin.buildChainReport(), '✅ 微信群单行 #接龙 已复制！'); });

    document.getElementById('btn-global-speed').addEventListener('click', () => {
      state.playbackSpeed = SPEEDS[(SPEEDS.indexOf(state.playbackSpeed) + 1) % SPEEDS.length];
      saveState();
      document.querySelectorAll('audio').forEach(a => a.playbackRate = state.playbackSpeed);
      showToast(`全局听力语速已设为 ${state.playbackSpeed}x`);
    });
    document.getElementById('btn-sfx-toggle').addEventListener('click', () => {
      state.sfxOn = !state.sfxOn; saveState(); if (state.sfxOn) playSfxCorrect(1); showToast(state.sfxOn ? '叮咚音效已开启' : '叮咚音效已静音');
    });
    document.getElementById('btn-highlight-help').addEventListener('click', () => {
      state.highlighterOn = !state.highlighterOn; saveState(); showToast(state.highlighterOn ? '阅读荧光笔已开启' : '阅读荧光笔已关闭');
    });
    document.getElementById('btn-clear-resolved').addEventListener('click', () => {
      Object.keys(state.mistakes).forEach(k => { if (state.mistakes[k].resolved) delete state.mistakes[k]; });
      saveState(); renderVault(); showToast('已清理所有标记掌握的错题');
    });
    document.getElementById('btn-export-vault').addEventListener('click', () => downloadJson({ exportedAt: new Date().toISOString(), mistakes: state.mistakes }, 'ielts-decode-mistakes.json'));

    const modal = document.getElementById('backup-modal');
    const modalMsg = document.getElementById('backup-modal-msg');
    document.getElementById('btn-backup-modal').addEventListener('click', () => { modalMsg.textContent = ''; modal.classList.remove('hidden'); });
    document.getElementById('btn-close-backup').addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });
    document.getElementById('btn-download-backup').addEventListener('click', () => { downloadJson(state, `ielts-decode-backup-${new Date().toISOString().slice(0, 10)}.json`); modalMsg.textContent = '✅ 备份文件已下载！'; });
    document.getElementById('input-import-backup').addEventListener('change', (e) => {
      const file = e.target.files[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try { state = Object.assign(defaultState(), JSON.parse(reader.result)); saveState(); modalMsg.textContent = '✅ 进度已恢复！'; switchTab(state.activeTab || 'dashboard'); }
        catch (err) { modalMsg.textContent = '❌ 文件格式无效。'; }
      };
      reader.readAsText(file);
    });
    document.getElementById('btn-reset-all').addEventListener('click', () => {
      if (!window.confirm('确定清空全部学习进度、XP 与错题记录吗？')) return;
      state = defaultState(); saveState(); modal.classList.add('hidden'); switchTab('dashboard'); showToast('已重置全部学习进度');
    });

    updateHeaderAndBadges();
    switchTab(state.activeTab || 'dashboard');
  }

  function downloadJson(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename; a.click(); URL.revokeObjectURL(url);
  }

  window.IDApp = {
    getState: () => state,
    saveState,
    reloadForCurrentUser,
    getTodayStr,
    computeStreak,
    getTodaySummary,
    performDailyCheckin,
    getLevelInfo,
    getMergedListeningTypes,
    getMergedReadingTypes,
    isTypeMastered,
    copyToClipboard,
    showToast,
    playSfxFanfare,
    BADGES
  };

  document.addEventListener('DOMContentLoaded', init);
})();
