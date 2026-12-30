/* IELTS Decode · 雅思听读破题工坊 Core Engine (Play-to-Learn Enhanced) */
(function () {
  'use strict';

  const STORAGE_KEY = 'ielts_decode_state_v1';
  const SPEEDS = [0.85, 1.0, 1.15, 1.25];

  const LEVELS = [
    { lv: 1, title: '破题萌新', minXp: 0 },
    { lv: 2, title: '同替捕手', minXp: 120 },
    { lv: 3, title: '排雷专家', minXp: 300 },
    { lv: 4, title: '举一反三达人', minXp: 600 },
    { lv: 5, title: '听读大魔王', minXp: 1000 }
  ];

  const BADGES = [
    { id: 'first_step', emoji: '🎯', name: '初出茅庐', desc: '完成任意 1 次学习或答题' },
    { id: 'combo_5', emoji: '🔥', name: '五连暴击', desc: '在闯关游戏中达成 5 连击' },
    { id: 'match_2', emoji: '🔁', name: '同替捕手', desc: '同替连连看通关 2 关以上' },
    { id: 'trap_8', emoji: '💣', name: '排雷老手', desc: '闪电排雷/拆弹累计答对 8 题' },
    { id: 'transfer_3', emoji: '🧬', name: '举一反三', desc: '打通 3 个题型的举一反三' },
    { id: 'grand_master', emoji: '👑', name: '听读大满贯', desc: '13 个听读题型全部四步通关' }
  ];

  const DIAG_RECOMMENDATIONS = {
    distractor: {
      text: '你的核心痛点是「听力干扰项排雷」：说话人经常先抛出旧选项再用 actually / wait / used to 推翻。建议先玩 1 分钟「陷阱闪电排雷」热身，再去练 L1 填空 & 12 题实听拆弹！',
      actions: [
        { label: '⚡ 先玩陷阱闪电排雷', tab: 'gym', gymSub: 'blitz' },
        { label: '🎧 去学 L1 填空避坑', tab: 'listening', typeId: 'L1', stage: 'playbook' }
      ]
    },
    map: {
      text: '地图题最怕失去「当前方位锚点」。建议先看 L4 的大白话导航比喻，再用互动 SVG 校园地图边听边点着走一遍，最后挑战流程图变式！',
      actions: [
        { label: '🗺️ 直达 L4 地图与流程工坊', tab: 'listening', typeId: 'L4', stage: 'playbook' },
        { label: '🎧 直接体验互动地图精讲', tab: 'listening', typeId: 'L4', stage: 'lesson' }
      ]
    },
    tfng: {
      text: 'FALSE 与 NOT GIVEN 混淆是 80% 考生的头号痛点。记住大白话口诀：“能指着原文打脸才选 FALSE，猜不着就选 NOT GIVEN！”建议先看 R1 判别树，再刷 12 题沙盒！',
      actions: [
        { label: '⚖️ 看 R1 判断题黄金判别树', tab: 'reading', typeId: 'R1', stage: 'playbook' },
        { label: '🧪 去刷 T/F/NG 12 题沙盒', tab: 'gym', gymSub: 'tfng' }
      ]
    },
    matching: {
      text: '段落信息匹配与标题配对最耗时间。掌握「先做顺序细节题、最后顺手收段落匹配」的组合拳，每篇能省下 6–8 分钟！',
      actions: [
        { label: '📖 攻克 R2 段落标题配对', tab: 'reading', typeId: 'R2', stage: 'playbook' },
        { label: '📖 攻克 R3 段落信息匹配', tab: 'reading', typeId: 'R3', stage: 'playbook' }
      ]
    },
    paraphrase: {
      text: '考官绝不用原词送分，而是在同义替换上设卡。先玩 2 关「同替连连看」，轻松把 60 组剑雅核心同义词变成肌肉记忆！',
      actions: [
        { label: '🎮 立刻开玩同替连连看', tab: 'gym', gymSub: 'match' },
        { label: '📖 进入 R4 摘要填空精讲', tab: 'reading', typeId: 'R4', stage: 'lesson' }
      ]
    }
  };

  function defaultState() {
    return {
      activeTab: 'dashboard',
      activeListeningType: 'L1',
      activeListeningStage: 'playbook',
      activeReadingType: 'R1',
      activeReadingStage: 'playbook',
      activeGymSub: 'match',
      activeMockSub: 'listening-mock',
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
      userHighlights: {},
      mistakes: {},
      gymStats: {
        matchLevel: 0,
        matchCleared: {},
        blitzIndex: 0,
        blitzCombo: 0,
        blitzSolved: {},
        distractorSolved: {},
        tfngSolved: {},
        paraMasked: false,
        paraCategory: '全部',
        paraSearch: ''
      },
      todayActions: 0,
      lastStudyDate: new Date().toISOString().slice(0, 10)
    };
  }

  let state = loadState();
  let activeAudio = null;
  let activeAudioId = null;
  let activeSpeechUtterance = null;
  let activeTimers = {};
  let audioCtx = null;

  // Ephemeral state for Match-5 game board
  let matchBoard = { level: -1, left: [], right: [], selectedLeft: null, matchedIds: {}, combo: 0, lastMatch: null };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const merged = Object.assign(base, parsed);
      merged.gymStats = Object.assign(base.gymStats, parsed.gymStats || {});
      merged.badgesUnlocked = merged.badgesUnlocked || {};
      const today = new Date().toISOString().slice(0, 10);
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
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore quota errors
    }
    updateHeaderAndBadges();
  }

  /* ==================== WEB AUDIO SFX ENGINE ==================== */
  function getAudioCtx() {
    if (!state.sfxOn) return null;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (e) {
      return null;
    }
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
    gain.gain.exponentialRampToValueAtTime(volume || 0.11, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playSfxCorrect(combo) {
    const boost = Math.min(combo || 1, 8) * 35;
    playTone(523.25 + boost, 0.13, 'triangle', 0.12, 0);
    playTone(659.25 + boost, 0.16, 'triangle', 0.12, 0.08);
  }

  function playSfxWrong() {
    playTone(210, 0.15, 'sawtooth', 0.06, 0);
    playTone(170, 0.18, 'sawtooth', 0.05, 0.09);
  }

  function playSfxFanfare() {
    playTone(523.25, 0.14, 'triangle', 0.12, 0);
    playTone(659.25, 0.14, 'triangle', 0.12, 0.09);
    playTone(783.99, 0.16, 'triangle', 0.13, 0.18);
    playTone(1046.5, 0.28, 'triangle', 0.14, 0.28);
  }

  /* ==================== XP, LEVEL & BADGES ==================== */
  function getLevelInfo(xp) {
    let cur = LEVELS[0];
    let next = LEVELS[1];
    for (let i = 0; i < LEVELS.length; i++) {
      if (xp >= LEVELS[i].minXp) {
        cur = LEVELS[i];
        next = LEVELS[i + 1] || null;
      }
    }
    const pct = next ? Math.min(100, Math.round(((xp - cur.minXp) / (next.minXp - cur.minXp)) * 100)) : 100;
    return { cur, next, pct };
  }

  function checkAndUnlockBadges() {
    const allTypes = (window.IELTS_LISTENING_TYPES || []).concat(window.IELTS_READING_TYPES || []);
    const masteredCount = allTypes.filter(t => isTypeMastered(t.id)).length;
    const transferCount = Object.values(state.progress).filter(p => p && p.transfer).length;
    const matchClearedCount = Object.keys(state.gymStats.matchCleared || {}).length;
    const trapOk = Object.values(state.gymStats.blitzSolved || {}).filter(x => x && x.correct).length
                 + Object.values(state.gymStats.distractorSolved || {}).filter(x => x && x.correct).length;

    const checks = {
      first_step: state.todayActions >= 1 || state.xp > 0,
      combo_5: state.maxCombo >= 5,
      match_2: matchClearedCount >= 2,
      trap_8: trapOk >= 8,
      transfer_3: transferCount >= 3,
      grand_master: allTypes.length > 0 && masteredCount >= allTypes.length
    };

    Object.entries(checks).forEach(([id, ok]) => {
      if (ok && !state.badgesUnlocked[id]) {
        state.badgesUnlocked[id] = new Date().toISOString();
        const b = BADGES.find(x => x.id === id);
        if (b) {
          playSfxFanfare();
          showToast(`🏆 解锁新勋章：${b.emoji} ${b.name}！`);
        }
      }
    });
  }

  function addXp(points, silent) {
    const beforeLv = getLevelInfo(state.xp).cur.lv;
    state.xp = (state.xp || 0) + points;
    const after = getLevelInfo(state.xp);
    if (after.cur.lv > beforeLv) {
      playSfxFanfare();
      showToast(`🎉 升级啦！Lv.${after.cur.lv} ${after.cur.title}（${state.xp} XP）`);
    } else if (!silent && points > 0) {
      // handled by caller toast if needed
    }
    checkAndUnlockBadges();
    saveState();
  }

  function recordActivity(xpReward) {
    const today = new Date().toISOString().slice(0, 10);
    if (state.lastStudyDate !== today) {
      state.todayActions = 0;
      state.lastStudyDate = today;
    }
    state.todayActions += 1;
    if (xpReward) addXp(xpReward, true);
    else {
      checkAndUnlockBadges();
      saveState();
    }
  }

  function ensureTypeProgress(typeId) {
    if (!state.progress[typeId]) {
      state.progress[typeId] = { playbook: false, lesson: false, practice: null, transfer: null };
    }
    return state.progress[typeId];
  }

  function isTypeMastered(typeId) {
    const p = state.progress[typeId];
    if (!p) return false;
    return Boolean(p.playbook && p.lesson && p.practice && p.transfer);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const el = document.getElementById('app-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  function stopAllAudio() {
    if (activeAudio) {
      activeAudio.pause();
      activeAudio = null;
      activeAudioId = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    activeSpeechUtterance = null;
    document.querySelectorAll('.audio-play-btn').forEach(btn => {
      btn.textContent = '▶';
      btn.setAttribute('aria-label', '播放');
    });
  }

  function stopAllTimers() {
    Object.keys(activeTimers).forEach(k => {
      clearInterval(activeTimers[k]);
      delete activeTimers[k];
    });
  }

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  /* ==================== HYBRID AUDIO ENGINE ==================== */
  function pickVoice(voiceHint) {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || !voices.length) return null;
    const hint = (voiceHint || 'en-GB').toLowerCase();
    let langPrefix = 'en-gb';
    if (hint.includes('au')) langPrefix = 'en-au';
    else if (hint.includes('us')) langPrefix = 'en-us';
    const wantMale = hint.includes('ryan') || hint.includes('william') || hint.includes('guy') || hint.includes('male');
    const langMatches = voices.filter(v => (v.lang || '').toLowerCase().replace('_', '-').startsWith(langPrefix));
    if (langMatches.length) {
      const genderMatch = langMatches.find(v => {
        const n = v.name.toLowerCase();
        return wantMale ? /(daniel|oliver|arthur|alex|fred|aaron|gordon|lee|james|ryan|william|guy)/.test(n)
                        : /(sonia|kate|serena|martha|karen|samantha|victoria|natasha|jenny|moira)/.test(n);
      });
      return genderMatch || langMatches[0];
    }
    return voices.find(v => (v.lang || '').toLowerCase().startsWith('en')) || voices[0];
  }

  function speakLineText(text, voiceHint) {
    stopAllAudio();
    if (!('speechSynthesis' in window)) {
      showToast('当前浏览器不支持语音朗读');
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice(voiceHint);
    if (v) u.voice = v;
    u.lang = voiceHint && voiceHint.includes('AU') ? 'en-AU' : (voiceHint && voiceHint.includes('US') ? 'en-US' : 'en-GB');
    u.rate = state.playbackSpeed;
    activeSpeechUtterance = u;
    window.speechSynthesis.speak(u);
  }

  function speakDialogueSequential(lines, onFinish) {
    stopAllAudio();
    if (!('speechSynthesis' in window) || !lines || !lines.length) {
      if (onFinish) onFinish();
      return;
    }
    let idx = 0;
    function next() {
      if (idx >= lines.length) {
        if (onFinish) onFinish();
        return;
      }
      const line = lines[idx++];
      const u = new SpeechSynthesisUtterance(line.text);
      const v = pickVoice(line.voice);
      if (v) u.voice = v;
      u.lang = line.voice && line.voice.includes('AU') ? 'en-AU' : (line.voice && line.voice.includes('US') ? 'en-US' : 'en-GB');
      u.rate = state.playbackSpeed;
      u.onend = () => next();
      u.onerror = () => { if (onFinish) onFinish(); };
      activeSpeechUtterance = u;
      window.speechSynthesis.speak(u);
    }
    next();
  }

  function renderAudioPlayer(audioId, title, accentLabel, linesKey) {
    return `
      <div class="audio-player-card" data-audio-card="${escapeHtml(audioId)}" data-lines-key="${escapeHtml(linesKey)}">
        <div class="audio-top-row">
          <div class="audio-title-wrap">
            <strong>🎧 ${escapeHtml(title)}</strong>
            <span class="accent-pill">${escapeHtml(accentLabel || '英音 UK')}</span>
          </div>
          <span class="audio-mode-note" data-audio-status>就绪 · 真实神经语音 MP3（支持变速与倒退 5 秒）</span>
        </div>
        <div class="audio-controls-row">
          <button type="button" class="audio-play-btn" data-audio-play="${escapeHtml(audioId)}" aria-label="播放">▶</button>
          <button type="button" class="audio-mini-btn" data-audio-rewind="${escapeHtml(audioId)}">↺ -5s</button>
          <div class="audio-progress-wrap">
            <input type="range" class="audio-range" min="0" max="100" value="0" step="0.5" data-audio-range="${escapeHtml(audioId)}" />
            <span class="audio-time" data-audio-time="${escapeHtml(audioId)}">00:00 / 00:00</span>
          </div>
          <button type="button" class="audio-mini-btn" data-audio-speed="${escapeHtml(audioId)}">${state.playbackSpeed}x</button>
        </div>
      </div>
    `;
  }

  const audioLinesRegistry = {};

  function bindAudioPlayers(container) {
    container.querySelectorAll('[data-audio-play]').forEach(btn => {
      btn.addEventListener('click', () => {
        const audioId = btn.dataset.audioPlay;
        const card = btn.closest('[data-audio-card]');
        const linesKey = card ? card.dataset.linesKey : '';
        const range = card.querySelector(`[data-audio-range="${audioId}"]`);
        const timeEl = card.querySelector(`[data-audio-time="${audioId}"]`);
        const statusEl = card.querySelector('[data-audio-status]');

        if (activeAudio && activeAudioId === audioId) {
          if (activeAudio.paused) {
            activeAudio.play().catch(() => {});
            btn.textContent = '⏸';
          } else {
            activeAudio.pause();
            btn.textContent = '▶';
          }
          return;
        }

        stopAllAudio();
        const audio = new Audio(`audio/${audioId}.mp3`);
        audio.playbackRate = state.playbackSpeed;
        activeAudio = audio;
        activeAudioId = audioId;
        btn.textContent = '⏸';
        if (statusEl) statusEl.textContent = '正在加载真实雅思口音音频...';

        let fellBack = false;
        const fallbackToTTS = () => {
          if (fellBack) return;
          fellBack = true;
          activeAudio = null;
          activeAudioId = null;
          const lines = audioLinesRegistry[linesKey] || [];
          if (statusEl) statusEl.textContent = '使用浏览器内置语音朗读（无本地 MP3 时自动切换）';
          btn.textContent = '⏸';
          speakDialogueSequential(lines, () => {
            btn.textContent = '▶';
            if (statusEl) statusEl.textContent = '朗读完成 · 可点击下方单句反复精听';
          });
        };

        audio.addEventListener('loadedmetadata', () => {
          if (statusEl) statusEl.textContent = `真实神经语音播放中 · ${state.playbackSpeed}x`;
          if (timeEl) timeEl.textContent = `00:00 / ${formatTime(audio.duration)}`;
        });
        audio.addEventListener('timeupdate', () => {
          if (!audio.duration) return;
          const pct = (audio.currentTime / audio.duration) * 100;
          if (range) range.value = pct;
          if (timeEl) timeEl.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
        });
        audio.addEventListener('ended', () => {
          btn.textContent = '▶';
          if (statusEl) statusEl.textContent = '播放完毕 · 可点击单句精听或盲听复查';
        });
        audio.addEventListener('error', fallbackToTTS);
        audio.play().catch(fallbackToTTS);
      });
    });

    container.querySelectorAll('[data-audio-rewind]').forEach(btn => {
      btn.addEventListener('click', () => {
        const audioId = btn.dataset.audioRewind;
        if (activeAudio && activeAudioId === audioId) {
          activeAudio.currentTime = Math.max(0, activeAudio.currentTime - 5);
        }
      });
    });

    container.querySelectorAll('[data-audio-range]').forEach(range => {
      range.addEventListener('input', () => {
        const audioId = range.dataset.audioRange;
        if (activeAudio && activeAudioId === audioId && activeAudio.duration) {
          activeAudio.currentTime = (parseFloat(range.value) / 100) * activeAudio.duration;
        }
      });
    });

    container.querySelectorAll('[data-audio-speed]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = SPEEDS.indexOf(state.playbackSpeed);
        state.playbackSpeed = SPEEDS[(idx + 1) % SPEEDS.length];
        saveState();
        document.querySelectorAll('[data-audio-speed]').forEach(b => b.textContent = `${state.playbackSpeed}x`);
        if (activeAudio) activeAudio.playbackRate = state.playbackSpeed;
      });
    });

    container.querySelectorAll('[data-play-line-text]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        speakLineText(btn.dataset.playLineText, btn.dataset.playLineVoice);
      });
    });
  }

  /* ==================== ANSWER NORMALIZATION & GRADING ==================== */
  function normalizeAns(val) {
    return String(val == null ? '' : val)
      .trim()
      .toLowerCase()
      .replace(/[.,!?;:'"()]/g, '')
      .replace(/\s+/g, ' ');
  }

  function countWords(str) {
    const cleaned = String(str || '').trim();
    if (!cleaned) return 0;
    return cleaned.split(/\s+/).length;
  }

  function gradeQuestion(q, userVal) {
    if (q.type === 'checkbox') {
      const expected = (Array.isArray(q.answer) ? q.answer : [q.answer]).map(x => String(x).toUpperCase()).sort();
      const got = (Array.isArray(userVal) ? userVal : []).map(x => String(x).toUpperCase()).sort();
      const ok = expected.length === got.length && expected.every((v, i) => v === got[i]);
      return {
        correct: ok,
        userDisplay: got.length ? got.join(', ') : '未作答',
        correctDisplay: expected.join(', '),
        extraNote: ''
      };
    }

    const gotRaw = String(userVal == null ? '' : userVal).trim();
    if (!gotRaw) {
      return {
        correct: false,
        userDisplay: '未作答',
        correctDisplay: String(q.answer),
        extraNote: '这道题还没写答案哦，试着填一个再交卷！'
      };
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
        const matchPlural = accepted.some(a => a.replace(/s$/, '') === noS && a !== normGot);
        if (matchPlural) {
          extraNote = '⚠️ 单复数差一点点！雅思填空对 -s / -es 判分极严，记得看空格前后的冠词与动词！';
        }
      }
      return {
        correct: exactMatch,
        userDisplay: gotRaw,
        correctDisplay: String(q.answer),
        extraNote
      };
    }

    const ok = normalizeAns(gotRaw) === normalizeAns(q.answer);
    return {
      correct: ok,
      userDisplay: gotRaw,
      correctDisplay: String(q.answer),
      extraNote: ''
    };
  }

  function recordMistake(meta, q, grade) {
    if (grade.correct) {
      if (state.mistakes[q.id]) {
        state.mistakes[q.id].resolved = true;
        state.mistakes[q.id].updatedAt = new Date().toISOString();
      }
      return;
    }
    state.mistakes[q.id] = {
      id: q.id,
      skill: meta.skill,
      typeCode: meta.typeCode,
      typeName: meta.typeName,
      stage: meta.stage || 'practice',
      prompt: q.prompt,
      userAns: grade.userDisplay,
      correctAns: grade.correctDisplay,
      trapType: q.trapType || '定位/同替失误',
      explanation: q.explanation || '',
      paraphrasePair: q.paraphrasePair || null,
      resolved: false,
      updatedAt: new Date().toISOString()
    };
  }

  /* ==================== SCRIPT & PASSAGE RENDERERS ==================== */
  function formatTaggedLine(line) {
    let html = escapeHtml(line.text);
    if (line.tags && line.tags.length) {
      const sorted = [...line.tags].sort((a, b) => (b.phrase || '').length - (a.phrase || '').length);
      sorted.forEach(tag => {
        if (!tag.phrase) return;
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
    return `
      <div class="transcript-box ${blind ? 'blind-mode' : ''} ${showTags ? '' : 'tags-hidden'}" id="${escapeHtml(idPrefix)}-box">
        ${lines.map((line, i) => {
          const isAlt = i % 2 === 1;
          const notes = (line.tags && line.tags.length && showTags)
            ? `<div class="line-notes-list">
                ${line.tags.map(t => `<span class="line-note-chip line-note-${t.type}">${t.type === 'trap' ? '⚠️ 陷阱' : (t.type === 'answer' ? '✅ 正解' : '🎯 锚点')} · ${escapeHtml(t.note)}</span>`).join('')}
               </div>`
            : '';
          return `
            <div class="transcript-line" data-line-id="${escapeHtml(line.id)}">
              <div class="line-header">
                <span class="speaker-badge ${isAlt ? 'alt' : ''}">${escapeHtml(line.speaker)}</span>
                <button type="button" class="line-play-btn" data-play-line-text="${escapeHtml(line.text)}" data-play-line-voice="${escapeHtml(line.voice || 'en-GB-SoniaNeural')}">🔊 精听此句</button>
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
        if (state.userHighlights[sid]) {
          delete state.userHighlights[sid];
          el.classList.remove('user-hl');
        } else {
          state.userHighlights[sid] = true;
          el.classList.add('user-hl');
        }
        saveState();
      });
    });

    container.querySelectorAll('[data-clear-hl]').forEach(btn => {
      btn.addEventListener('click', () => {
        const box = document.getElementById(btn.dataset.clearHl);
        if (!box) return;
        box.querySelectorAll('.r-sent.user-hl').forEach(el => {
          delete state.userHighlights[el.dataset.sentId];
          el.classList.remove('user-hl');
        });
        saveState();
        showToast('已清除本篇文章的黄色标记');
      });
    });
  }

  function bindInteractiveMapZones(container, questions) {
    const svg = container.querySelector('.map-container svg');
    if (!svg) return;
    // Make dashed lettered rectangles interactive!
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
          // Fill first unanswered map select or show helpful feedback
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
      if (el) {
        el.classList.add('evidence-focus');
        if (!firstEl) firstEl = el;
      }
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
      inputHtml = `
        <input type="text" class="q-input" data-qid="${escapeHtml(q.id)}"
          value="${escapeHtml(savedVal || '')}"
          placeholder="${escapeHtml(q.placeholder || '输入英文答案（注意单复数与字数限制）')}"
          autocomplete="off" spellcheck="false" />
      `;
    } else if (q.type === 'tfng' || q.type === 'ynng') {
      const opts = q.type === 'tfng' ? ['TRUE', 'FALSE', 'NOT GIVEN'] : ['YES', 'NO', 'NOT GIVEN'];
      inputHtml = `
        <div class="tfng-btn-group" data-qid="${escapeHtml(q.id)}">
          ${opts.map(opt => `
            <button type="button" class="tfng-btn ${savedVal === opt ? 'selected' : ''}" data-tfng-q="${escapeHtml(q.id)}" data-tfng-val="${opt}">${opt}</button>
          `).join('')}
        </div>
      `;
    } else if (q.type === 'select') {
      inputHtml = `
        <select class="q-select" data-qid="${escapeHtml(q.id)}">
          <option value="">-- 请选择对应选项 --</option>
          ${(q.options || []).map(opt => {
            const key = typeof opt === 'string' ? opt.split('.')[0].trim() : opt.key;
            const label = typeof opt === 'string' ? opt : `${opt.key}. ${opt.text}`;
            return `<option value="${escapeHtml(key)}" ${savedVal === key ? 'selected' : ''}>${escapeHtml(label)}</option>`;
          }).join('')}
        </select>
      `;
    } else if (q.type === 'radio') {
      inputHtml = `
        <div class="q-options" data-qid="${escapeHtml(q.id)}">
          ${(q.options || []).map(opt => {
            const key = typeof opt === 'string' ? opt.split('.')[0].trim() : opt.key;
            const label = typeof opt === 'string' ? opt : `${opt.key}. ${opt.text}`;
            const checked = savedVal === key;
            return `
              <label class="q-opt-label ${checked ? 'selected' : ''}">
                <input type="radio" name="q_${escapeHtml(q.id)}" value="${escapeHtml(key)}" ${checked ? 'checked' : ''} data-radio-q="${escapeHtml(q.id)}" />
                <span>${escapeHtml(label)}</span>
              </label>
            `;
          }).join('')}
        </div>
      `;
    } else if (q.type === 'checkbox') {
      const arr = Array.isArray(savedVal) ? savedVal : [];
      inputHtml = `
        <div class="q-options" data-qid="${escapeHtml(q.id)}">
          ${(q.options || []).map(opt => {
            const key = typeof opt === 'string' ? opt.split('.')[0].trim() : opt.key;
            const label = typeof opt === 'string' ? opt : `${opt.key}. ${opt.text}`;
            const checked = arr.includes(key);
            return `
              <label class="q-opt-label ${checked ? 'selected' : ''}">
                <input type="checkbox" value="${escapeHtml(key)}" ${checked ? 'checked' : ''} data-check-q="${escapeHtml(q.id)}" />
                <span>${escapeHtml(label)}</span>
              </label>
            `;
          }).join('')}
        </div>
      `;
    }

    // Progressive non-spoiler hint before grading
    const safeHint = q.hint || (q.trapType ? `留意本题核心考法：${q.trapType}${q.maxWords ? `（严格限最多 ${q.maxWords} 个词）` : ''}。` : '');
    const hintHtml = (!gradedDetail && safeHint) ? `
      <div class="q-hint-row">
        <button type="button" class="hint-toggle-btn" data-toggle-hint>💡 卡壳了？看 1 条破题小线索</button>
        <div class="hint-drawer hidden">${escapeHtml(safeHint)}</div>
      </div>
    ` : '';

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
              ${gradedDetail.correct ? '✅ 太棒了，回答正确！' : `❌ 你的答案：${escapeHtml(gradedDetail.userDisplay)} ｜ 正确答案：${escapeHtml(gradedDetail.correctDisplay)}`}
            </span>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
              ${q.trapType ? `<span class="trap-tag">考点/陷阱：${escapeHtml(q.trapType)}</span>` : ''}
              ${locateBtn}
            </div>
          </div>
          ${gradedDetail.extraNote ? `<p style="margin:4px 0;color:var(--accent);font-weight:700;">${escapeHtml(gradedDetail.extraNote)}</p>` : ''}
          ${q.paraphrasePair ? `
            <div class="paraphrase-bridge" style="margin:7px 0;">
              <span style="font-weight:800;color:var(--gold);">同替桥梁</span>
              <span class="pb-term">${escapeHtml(q.paraphrasePair[0])}</span>
              <span class="pb-arrow">⇄</span>
              <span class="pb-term">${escapeHtml(q.paraphrasePair[1])}</span>
            </div>
          ` : ''}
          <p class="wt-analysis">${escapeHtml(q.explanation || '')}</p>
        </div>
      `;
    }

    return `
      <div class="q-card ${statusCls}" data-qcard="${escapeHtml(q.id)}">
        <div class="q-head">
          <div class="q-prompt">
            ${q.num != null ? `<span class="q-num">Q${q.num}</span>` : ''}
            ${escapeHtml(q.prompt)}
          </div>
        </div>
        ${inputHtml}
        ${hintHtml}
        ${fbHtml}
      </div>
    `;
  }

  function bindQuestionInputs(container) {
    container.querySelectorAll('.q-input[data-qid]').forEach(inp => {
      inp.addEventListener('input', () => {
        state.answers[inp.dataset.qid] = inp.value;
        saveState();
      });
    });

    container.querySelectorAll('.q-select[data-qid]').forEach(sel => {
      sel.addEventListener('change', () => {
        state.answers[sel.dataset.qid] = sel.value;
        saveState();
      });
    });

    container.querySelectorAll('[data-tfng-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.tfngQ;
        const val = btn.dataset.tfngVal;
        state.answers[qid] = val;
        const grp = btn.closest('.tfng-btn-group');
        grp.querySelectorAll('.tfng-btn').forEach(b => b.classList.toggle('selected', b === btn));
        saveState();
      });
    });

    container.querySelectorAll('[data-radio-q]').forEach(inp => {
      inp.addEventListener('change', () => {
        const qid = inp.dataset.radioQ;
        state.answers[qid] = inp.value;
        const wrap = inp.closest('.q-options');
        wrap.querySelectorAll('.q-opt-label').forEach(l => l.classList.remove('selected'));
        inp.closest('.q-opt-label').classList.add('selected');
        saveState();
      });
    });

    container.querySelectorAll('[data-check-q]').forEach(inp => {
      inp.addEventListener('change', () => {
        const qid = inp.dataset.checkQ;
        const wrap = inp.closest('.q-options');
        const vals = Array.from(wrap.querySelectorAll('input[type="checkbox"]:checked')).map(c => c.value);
        state.answers[qid] = vals;
        wrap.querySelectorAll('.q-opt-label').forEach(l => {
          const cb = l.querySelector('input[type="checkbox"]');
          l.classList.toggle('selected', cb.checked);
        });
        saveState();
      });
    });

    container.querySelectorAll('[data-toggle-hint]').forEach(btn => {
      btn.addEventListener('click', () => {
        const drawer = btn.nextElementSibling;
        if (drawer) drawer.classList.toggle('hidden');
      });
    });

    container.querySelectorAll('[data-locate-sents]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ids = btn.dataset.locateSents.split(',').filter(Boolean);
        focusEvidenceSentences(container, ids);
      });
    });

    container.querySelectorAll('[data-locate-line]').forEach(btn => {
      btn.addEventListener('click', () => {
        focusTranscriptLine(container, btn.dataset.locateLine);
      });
    });
  }

  /* ==================== PLAYBOOK RENDERER (WITH ELI5 ANALOGY) ==================== */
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
          ${pb.decisionTree.map(n => `
            <div class="dt-node dt-${n.type}">
              <h5>${escapeHtml(n.title)}</h5>
              <p>${escapeHtml(n.desc)}</p>
              <div class="dt-rule">${escapeHtml(n.rule)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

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
            ${item.accent ? `<span class="meta-badge">口音：${escapeHtml(item.accent)}</span>` : ''}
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

      <div class="playbook-grid">
        <div class="card">
          <div class="card-head-row">
            <h4 class="card-title">🧭 黄金解题步骤（SOP）</h4>
            <span class="muted-note">照着这 4 步做绝不乱</span>
          </div>
          <div class="sop-list">
            ${pb.steps.map(s => `
              <div class="sop-card">
                <div class="sop-num">${s.num}</div>
                <div class="sop-body">
                  <h5>${escapeHtml(s.title)}</h5>
                  <p>${escapeHtml(s.action)}</p>
                  ${s.tip ? `<div class="sop-tip">💡 提分窍门：${escapeHtml(s.tip)}</div>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <div class="card-head-row">
            <h4 class="card-title">🚨 高频陷阱与干扰项雷达</h4>
            <span class="muted-note">考官最爱挖的坑</span>
          </div>
          <div class="trap-list">
            ${pb.traps.map(t => `
              <div class="trap-card">
                <div class="trap-head">
                  <span class="trap-name">${escapeHtml(t.name)}</span>
                  <span class="trap-signal">${escapeHtml(t.signal)}</span>
                </div>
                <div class="trap-example">${escapeHtml(t.example)}</div>
                <div class="trap-counter">🛡️ 反制口诀：${escapeHtml(t.counter)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-head-row">
          <h4 class="card-title">📡 本题型必背信号词 &amp; 逻辑路标</h4>
          <span class="muted-note">听到 / 看到这些词立刻竖耳朵</span>
        </div>
        <div class="signal-grid">
          ${pb.signals.map(sg => `
            <div class="signal-box">
              <div class="signal-group-title">${escapeHtml(sg.group)}</div>
              <div class="signal-phrases">
                ${sg.phrases.map(p => `<span class="signal-chip">${escapeHtml(p)}</span>`).join('')}
              </div>
              <div class="signal-meaning">${escapeHtml(sg.meaning)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="formula-banner">
        <div>
          <strong>⚡ 考场一句话破题口诀</strong>
          <p>${escapeHtml(pb.quickFormula)}</p>
        </div>
        <button type="button" class="btn btn-gold" data-mark-playbook="${escapeHtml(item.id)}">开始 Step 2：范例精讲 →</button>
      </div>
    `;
  }

  /* ==================== LISTENING STUDIO ==================== */
  function renderListeningStudio() {
    const types = window.IELTS_LISTENING_TYPES || [];
    const bar = document.getElementById('listening-type-bar');
    bar.innerHTML = types.map(t => {
      const active = t.id === state.activeListeningType;
      const done = isTypeMastered(t.id);
      return `
        <button type="button" class="type-chip ${active ? 'active-listen' : ''}" data-l-type="${t.id}">
          <span class="chip-code">${t.code}</span>
          <span>${escapeHtml(t.name)}</span>
          ${done ? '<span class="chip-check">✓</span>' : ''}
        </button>
      `;
    }).join('');

    bar.querySelectorAll('[data-l-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        stopAllAudio();
        state.activeListeningType = btn.dataset.lType;
        saveState();
        renderListeningStudio();
      });
    });

    const current = types.find(t => t.id === state.activeListeningType) || types[0];
    if (!current) return;
    const prog = ensureTypeProgress(current.id);

    const stageBar = document.getElementById('listening-stage-bar');
    stageBar.querySelectorAll('.stage-pill').forEach(btn => {
      const st = btn.dataset.stage;
      btn.classList.toggle('active', st === state.activeListeningStage);
      btn.classList.toggle('completed', Boolean(prog[st]));
    });

    const container = document.getElementById('listening-stage-content');
    stopAllAudio();

    if (state.activeListeningStage === 'playbook') {
      container.innerHTML = renderPlaybookStage(current, 'listening');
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
    const linesKey = `${item.id}_lesson`;
    audioLinesRegistry[linesKey] = les.lines;

    container.innerHTML = `
      ${renderAudioPlayer(les.audioId, `${item.code} 精讲范例 · ${les.title}`, les.accentLabel, linesKey)}
      <div class="split-layout">
        <div class="card sticky-pane">
          <div class="transcript-toolbar">
            <div>
              <strong>📝 音频逐句精解脚本</strong>
              <div class="muted-note">${escapeHtml(les.scenario)}</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="pill-btn" data-toggle-blind="lesson">🙈 切换盲听模式</button>
              <button type="button" class="pill-btn active" data-toggle-tags="lesson">🏷️ 陷阱高亮 开</button>
            </div>
          </div>
          ${les.mapSvg ? `<div class="map-container"><div class="muted-note" style="margin-bottom:6px;">🗺️ 提示：可直接点击图中虚线字母框 A–E 高亮查看方位！</div>${les.mapSvg}</div>` : ''}
          ${renderTranscriptHtml(les.lines, { showTags: true, blind: false, idPrefix: 'l-lesson' })}
        </div>

        <div class="card">
          <div class="card-head-row">
            <div>
              <div class="eyebrow eyebrow-listen">STEP-BY-STEP DECONSTRUCTION</div>
              <h4 class="card-title">手把手拆解：听什么？防什么坑？</h4>
            </div>
            <span class="muted-note">点击卡片定位对应原句</span>
          </div>
          <div class="walkthrough-list">
            ${les.walkthrough.map((w, idx) => `
              <div class="wt-card ${idx === 0 ? 'active' : ''}" data-wt-line="${escapeHtml(w.focusLineId)}">
                <div class="wt-top">
                  <span class="wt-step-tag">${escapeHtml(w.step)}</span>
                  <span class="wt-ans-pill">答案：${escapeHtml(w.answer)}</span>
                </div>
                <div class="wt-q">${escapeHtml(w.questionSnippet)}</div>
                <div class="paraphrase-bridge">
                  <span style="font-weight:800;color:var(--gold);">听音转换</span>
                  <span class="pb-term">${escapeHtml(w.paraphrase[0])}</span>
                  <span class="pb-arrow">⇄</span>
                  <span class="pb-term">${escapeHtml(w.paraphrase[1])}</span>
                </div>
                <p class="wt-analysis">${escapeHtml(w.analysis)}</p>
              </div>
            `).join('')}
          </div>
          <div style="margin-top:16px;display:flex;justify-content:flex-end;">
            <button type="button" class="btn btn-listen" id="btn-l-lesson-done">精讲看懂了 (+25 XP) · 去实战练习 →</button>
          </div>
        </div>
      </div>
    `;

    bindAudioPlayers(container);
    bindInteractiveMapZones(container, null);

    const trBox = container.querySelector('#l-lesson-box');
    const blindBtn = container.querySelector('[data-toggle-blind]');
    blindBtn.addEventListener('click', () => {
      const isBlind = trBox.classList.toggle('blind-mode');
      blindBtn.textContent = isBlind ? '👁️ 显示音频原文' : '🙈 切换盲听模式';
    });

    const tagsBtn = container.querySelector('[data-toggle-tags]');
    tagsBtn.addEventListener('click', () => {
      const hidden = trBox.classList.toggle('tags-hidden');
      tagsBtn.classList.toggle('active', !hidden);
      tagsBtn.textContent = hidden ? '🏷️ 陷阱高亮 关' : '🏷️ 陷阱高亮 开';
    });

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
    const pr = item.practice;
    const setKey = `${item.id}_practice`;
    const graded = state.gradedSets[setKey] || null;
    const linesKey = `${item.id}_practice`;
    audioLinesRegistry[linesKey] = pr.lines;

    const bankHtml = pr.optionsBank ? `
      <div class="word-bank-box" style="background:var(--listen-soft);border-color:var(--listen-border);">
        <div class="word-bank-title" style="color:var(--listen);">${escapeHtml(pr.optionsBankTitle || '备选选项池 (Options)')}</div>
        <div class="word-bank-items">
          ${pr.optionsBank.map(o => `<span class="bank-chip" style="border-color:var(--listen-border);"><strong>${escapeHtml(o.key)}</strong> · ${escapeHtml(o.text)}</span>`).join('')}
        </div>
      </div>
    ` : '';

    container.innerHTML = `
      ${renderAudioPlayer(pr.audioId, `${item.code} 实战演练 · ${pr.title}`, pr.accentLabel, linesKey)}

      <div class="practice-header-bar">
        <div class="instruction-box">📌 做题指令：<span>${escapeHtml(pr.instruction)}</span></div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <button type="button" class="pill-btn" data-toggle-blind="practice">${graded ? '🙈 切回盲听' : '👁️ 偷看原文脚本'}</button>
          <span class="muted-note">建议先盲听作答，卡壳可点「破题小线索」</span>
        </div>
      </div>

      <div class="split-layout">
        <div class="card sticky-pane">
          <div class="card-head-row" style="margin-bottom:10px;">
            <strong>${pr.mapSvg ? '🗺️ 互动考场平面图（点击 A–F 可快速填入！）' : '📄 实战音频原文（默认盲听遮罩）'}</strong>
            <span class="muted-note">${escapeHtml(pr.scenario)}</span>
          </div>
          ${pr.mapSvg ? `<div class="map-container">${pr.mapSvg}</div>` : ''}
          ${renderTranscriptHtml(pr.lines, { showTags: Boolean(graded), blind: !graded, idPrefix: 'l-practice' })}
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
              <button type="button" class="btn btn-ghost" id="btn-reset-l-practice">重做本题组</button>
            </div>
            <button type="button" class="btn btn-gold" id="btn-goto-l-transfer">进入 Step 4：举一反三 →</button>
          </div>

          ${graded ? `
            <div class="score-summary-box">
              <div>
                <strong>实战成绩：${graded.score} / ${graded.total}（正确率 ${Math.round((graded.score / graded.total) * 100)}%）</strong>
                <div style="font-size:12.5px;color:#cbd5e1;margin-top:3px;">
                  ${graded.score === graded.total ? '全对通关！趁热进入「举一反三」拿下满星闭环！' : '错题已自动按「陷阱类型」归入错题母题本，点击上方「定位音频原句」复听踩坑点！'}
                </div>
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

    const trBox = container.querySelector('#l-practice-box');
    const blindBtn = container.querySelector('[data-toggle-blind="practice"]');
    blindBtn.addEventListener('click', () => {
      const isBlind = trBox.classList.toggle('blind-mode');
      blindBtn.textContent = isBlind ? '👁️ 偷看原文脚本' : '🙈 切回盲听';
    });

    container.querySelector('#btn-submit-l-practice').addEventListener('click', () => {
      let score = 0;
      const details = {};
      pr.questions.forEach(q => {
        const g = gradeQuestion(q, state.answers[q.id]);
        details[q.id] = g;
        if (g.correct) score += 1;
        recordMistake({ skill: '听力', typeCode: item.code, typeName: item.name, stage: '实战练习' }, q, g);
      });
      const wasGraded = Boolean(state.gradedSets[setKey]);
      state.gradedSets[setKey] = { score, total: pr.questions.length, details };
      ensureTypeProgress(item.id).practice = { score, total: pr.questions.length };
      if (score === pr.questions.length) playSfxFanfare();
      else if (score > 0) playSfxCorrect(score);
      else playSfxWrong();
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

    const goTransfer = () => {
      state.activeListeningStage = 'transfer';
      saveState();
      renderListeningStudio();
    };
    container.querySelector('#btn-goto-l-transfer').addEventListener('click', goTransfer);
    const jumpBtn = container.querySelector('[data-jump-transfer-l]');
    if (jumpBtn) jumpBtn.addEventListener('click', goTransfer);
  }

  function renderListeningTransfer(container, item) {
    const tr = item.transfer;
    const setKey = `${item.id}_transfer`;
    const graded = state.gradedSets[setKey] || null;
    const chosenExam = state.examinerAnswers[item.id];

    tr.variants.forEach(v => {
      audioLinesRegistry[`${v.id}_lines`] = v.lines;
    });

    container.innerHTML = `
      <div class="transfer-hero">
        <div class="eyebrow eyebrow-gold">STAGE 4 · TRANSFER &amp; VARIANT LAB</div>
        <h3>🔥 ${escapeHtml(item.code)} ${escapeHtml(item.name)} · 举一反三迁移实验室</h3>
        <p>${escapeHtml(tr.intro)}</p>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-head-row">
          <h4 class="card-title">🔄 一题三变对比：看懂考官如何“换汤不换药”</h4>
          <span class="muted-note">相同底层逻辑，不同伪装外壳</span>
        </div>
        <div class="mutation-grid">
          ${tr.mutationCompare.map(m => `
            <div class="mutation-card">
              <span class="mut-badge ${m.badgeClass || 'mut-var'}">${escapeHtml(m.badge)}</span>
              <div class="mut-quote">${escapeHtml(m.quote)}</div>
              <div style="font-size:12px;font-weight:700;color:var(--accent);margin-bottom:5px;">考法变化：${escapeHtml(m.change)}</div>
              <p class="mut-why">${escapeHtml(m.why)}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-head-row">
          <div>
            <div class="eyebrow eyebrow-gold">UNSEEN VARIANT DRILL</div>
            <h4 class="card-title">🎯 举一反三·跨场景变式实战（全新音频 + 升级陷阱）</h4>
          </div>
          ${graded ? `<span class="soft-pill" style="background:var(--green-soft);color:var(--green);">变式得分 ${graded.score} / ${graded.total}</span>` : ''}
        </div>

        <div style="display:grid;gap:18px;">
          ${tr.variants.map((v, idx) => `
            <div style="padding:16px;border-radius:14px;background:var(--surface-tint);border:1px solid var(--border);">
              <div class="card-head-row" style="margin-bottom:10px;">
                <div>
                  <span class="mut-badge mut-var">${escapeHtml(v.badge)}</span>
                  <strong style="margin-left:8px;font-size:15px;">${escapeHtml(v.title)}</strong>
                </div>
                <span class="muted-note">${escapeHtml(v.instruction || '')}</span>
              </div>
              ${renderAudioPlayer(v.audioId, `变式音频 ${idx + 1} · ${v.scenario}`, v.accentLabel, `${v.id}_lines`)}
              ${renderQuestionWidget(v, state.answers[v.id], graded ? graded.details[v.id] : null, 'listening')}
              <details style="margin-top:10px;" ${graded ? 'open' : ''}>
                <summary style="cursor:pointer;font-size:12.5px;font-weight:700;color:var(--listen);">点击展开 / 收起变式音频原文</summary>
                <div style="margin-top:8px;">
                  ${renderTranscriptHtml(v.lines, { showTags: Boolean(graded), blind: false, idPrefix: v.id })}
                </div>
              </details>
            </div>
          `).join('')}
        </div>

        <div class="practice-submit-bar">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-gold" id="btn-submit-l-transfer">提交变式检验 (+40 XP · 完成闭环)</button>
            <button type="button" class="btn btn-ghost" id="btn-reset-l-transfer">重练变式题</button>
          </div>
          <span class="muted-note">提交变式实战即点亮本题型「举一反三」通关标记</span>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-head-row">
          <h4 class="card-title">🔗 本题型高频同义替换迁移链</h4>
          <span class="muted-note">记住一整串家族表达，换道题照样秒认</span>
        </div>
        <div class="chain-grid">
          ${tr.paraphraseChain.map(c => `
            <div class="chain-card">
              <div class="chain-core">核心概念：${escapeHtml(c.coreMeaning)}</div>
              <div class="chain-pills">
                ${c.expressions.map(e => `<span class="chain-pill">${escapeHtml(e)}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="examiner-box">
        <h4>🧠 考官视角反推（站在出题人角度破局）</h4>
        <p style="margin:0 0 10px;font-size:13.8px;font-weight:700;">${escapeHtml(tr.examinerChallenge.prompt)}</p>
        <div class="q-options">
          ${tr.examinerChallenge.options.map((opt, idx) => {
            const isPicked = chosenExam === idx;
            const isRight = idx === tr.examinerChallenge.correctIndex;
            let extraStyle = '';
            if (chosenExam !== undefined) {
              if (isRight) extraStyle = 'border-color:var(--green);background:var(--green-soft);font-weight:700;';
              else if (isPicked) extraStyle = 'border-color:var(--red);background:var(--red-soft);';
            }
            return `
              <button type="button" class="q-opt-label" style="text-align:left;${extraStyle}" data-exam-opt="${idx}">
                <span>${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
        ${chosenExam !== undefined ? `
          <div class="q-feedback" style="margin-top:10px;">
            <strong class="${chosenExam === tr.examinerChallenge.correctIndex ? 'fb-status-ok' : 'fb-status-no'}">
              ${chosenExam === tr.examinerChallenge.correctIndex ? '✅ 考官思维已打通！' : '💡 看看考官的真实出题逻辑：'}
            </strong>
            <p class="wt-analysis" style="margin-top:4px;">${escapeHtml(tr.examinerChallenge.explanation)}</p>
          </div>
        ` : ''}
      </div>

      <div class="checklist-card">
        <h4>✅ 考场可复用自查清单（带进考场的肌肉记忆）</h4>
        <ul>
          ${tr.checklist.map(c => `<li>${escapeHtml(c)}</li>`).join('')}
        </ul>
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
      const xpGain = wasGraded ? 0 : (25 + score * 15);
      recordActivity(xpGain);
      renderListeningStudio();
      showToast(`🎉 举一反三变式批改：${score} / ${tr.variants.length}${xpGain ? `（+${xpGain} XP）` : ''}！`);
    });

    container.querySelector('#btn-reset-l-transfer').addEventListener('click', () => {
      delete state.gradedSets[setKey];
      tr.variants.forEach(v => delete state.answers[v.id]);
      saveState();
      renderListeningTransfer(container, item);
    });

    container.querySelectorAll('[data-exam-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.examOpt, 10);
        const firstTry = state.examinerAnswers[item.id] === undefined;
        state.examinerAnswers[item.id] = idx;
        const ok = idx === tr.examinerChallenge.correctIndex;
        if (ok) playSfxCorrect(3);
        else playSfxWrong();
        recordActivity(firstTry && ok ? 15 : 0);
        renderListeningTransfer(container, item);
      });
    });
  }

  /* ==================== READING STUDIO ==================== */
  function renderReadingStudio() {
    const types = window.IELTS_READING_TYPES || [];
    const bar = document.getElementById('reading-type-bar');
    bar.innerHTML = types.map(t => {
      const active = t.id === state.activeReadingType;
      const done = isTypeMastered(t.id);
      return `
        <button type="button" class="type-chip ${active ? 'active-read' : ''}" data-r-type="${t.id}">
          <span class="chip-code">${t.code}</span>
          <span>${escapeHtml(t.name)}</span>
          ${done ? '<span class="chip-check">✓</span>' : ''}
        </button>
      `;
    }).join('');

    bar.querySelectorAll('[data-r-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        stopAllTimers();
        state.activeReadingType = btn.dataset.rType;
        saveState();
        renderReadingStudio();
      });
    });

    const current = types.find(t => t.id === state.activeReadingType) || types[0];
    if (!current) return;
    const prog = ensureTypeProgress(current.id);

    const stageBar = document.getElementById('reading-stage-bar');
    stageBar.querySelectorAll('.stage-pill').forEach(btn => {
      const st = btn.dataset.stage;
      btn.classList.toggle('active', st === state.activeReadingStage);
      btn.classList.toggle('completed', Boolean(prog[st]));
    });

    const container = document.getElementById('reading-stage-content');
    stopAllTimers();

    if (state.activeReadingStage === 'playbook') {
      container.innerHTML = renderPlaybookStage(current, 'reading');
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
          <div class="card-head-row">
            <div>
              <div class="eyebrow eyebrow-read">INTERACTIVE WALKTHROUGH</div>
              <h4 class="card-title">点击每张拆解卡片，左侧自动绿色高亮依据句</h4>
            </div>
          </div>
          <div class="walkthrough-list">
            ${les.walkthrough.map((w, idx) => `
              <div class="wt-card read-mode ${idx === 0 ? 'active' : ''}" data-r-wt-sents="${escapeHtml(w.evidenceSentenceIds.join(','))}">
                <div class="wt-top">
                  <span class="wt-step-tag" style="background:var(--read);">${escapeHtml(w.step)}</span>
                  <span class="wt-ans-pill">答案：${escapeHtml(w.answer)}</span>
                </div>
                <div class="wt-q">${escapeHtml(w.question)}</div>
                <div class="paraphrase-bridge">
                  <span style="font-weight:800;color:var(--gold);">原文 ⇄ 题干</span>
                  <span class="pb-term">${escapeHtml(w.paraphrase[0])}</span>
                  <span class="pb-arrow">⇄</span>
                  <span class="pb-term">${escapeHtml(w.paraphrase[1])}</span>
                </div>
                <p class="wt-analysis">${escapeHtml(w.analysis)}</p>
                ${w.whyNotOther ? `<div class="sop-tip" style="margin-top:8px;">⚖️ 排错关键：${escapeHtml(w.whyNotOther)}</div>` : ''}
              </div>
            `).join('')}
          </div>
          <div style="margin-top:16px;display:flex;justify-content:flex-end;">
            <button type="button" class="btn btn-read" id="btn-r-lesson-done">精讲看懂了 (+25 XP) · 去实战练习 →</button>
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
    if (cards.length) {
      focusEvidenceSentences(container, cards[0].dataset.rWtSents.split(',').filter(Boolean));
    }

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
    const renderT = () => {
      if (displayEl) displayEl.textContent = formatTime(remain);
    };
    renderT();
    activeTimers[timerKey] = setInterval(() => {
      remain = Math.max(0, remain - 1);
      renderT();
      if (remain === 0) {
        clearInterval(activeTimers[timerKey]);
        showToast('⏰ 建议参考用时已到，可继续作答或交卷复盘');
      }
    }, 1000);
  }

  function renderReadingPractice(container, item) {
    const pr = item.practice;
    const setKey = `${item.id}_practice`;
    const graded = state.gradedSets[setKey] || null;

    const bankHtml = pr.wordBank ? `
      <div class="word-bank-box">
        <div class="word-bank-title">${escapeHtml(pr.wordBankTitle || '备选词库 / 选项池')}</div>
        <div class="word-bank-items">
          ${pr.wordBank.map(w => `<span class="bank-chip"><strong>${escapeHtml(w.key)}</strong> · ${escapeHtml(w.text)}</span>`).join('')}
        </div>
      </div>
    ` : '';

    container.innerHTML = `
      <div class="practice-header-bar">
        <div class="instruction-box">📌 做题指令：<span>${escapeHtml(pr.instruction)}</span></div>
        <div style="display:flex;gap:8px;align-items:center;">
          <span class="timer-pill">⏱️ 建议用时 <span id="r-practice-timer">${formatTime((pr.timeMinutes || 7) * 60)}</span></span>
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
              <button type="button" class="btn btn-ghost" id="btn-reset-r-practice">重做本题组</button>
            </div>
            <button type="button" class="btn btn-gold" id="btn-goto-r-transfer">进入 Step 4：举一反三 →</button>
          </div>

          ${graded ? `
            <div class="score-summary-box">
              <div>
                <strong>实战成绩：${graded.score} / ${graded.total}（正确率 ${Math.round((graded.score / graded.total) * 100)}%）</strong>
                <div style="font-size:12.5px;color:#cbd5e1;margin-top:3px;">点击每题下方「定位原文依据」，左侧立刻绿色高亮对应句子！</div>
              </div>
              <button type="button" class="btn btn-gold" data-jump-transfer-r>挑战举一反三变式 →</button>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    bindPassageHighlighter(container);
    bindQuestionInputs(container);

    const timerBtn = container.querySelector('#btn-start-r-timer');
    timerBtn.addEventListener('click', () => {
      startCountdown('r-practice', (pr.timeMinutes || 7) * 60, container.querySelector('#r-practice-timer'));
      timerBtn.textContent = '计时中...';
      timerBtn.disabled = true;
    });

    container.querySelector('#btn-submit-r-practice').addEventListener('click', () => {
      stopAllTimers();
      let score = 0;
      const details = {};
      pr.questions.forEach(q => {
        const g = gradeQuestion(q, state.answers[q.id]);
        details[q.id] = g;
        if (g.correct) score += 1;
        recordMistake({ skill: '阅读', typeCode: item.code, typeName: item.name, stage: '实战练习' }, q, g);
      });
      const wasGraded = Boolean(state.gradedSets[setKey]);
      state.gradedSets[setKey] = { score, total: pr.questions.length, details };
      ensureTypeProgress(item.id).practice = { score, total: pr.questions.length };
      if (score === pr.questions.length) playSfxFanfare();
      else if (score > 0) playSfxCorrect(score);
      else playSfxWrong();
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

    const goTransfer = () => {
      state.activeReadingStage = 'transfer';
      saveState();
      renderReadingStudio();
    };
    container.querySelector('#btn-goto-r-transfer').addEventListener('click', goTransfer);
    const jumpBtn = container.querySelector('[data-jump-transfer-r]');
    if (jumpBtn) jumpBtn.addEventListener('click', goTransfer);
  }

  function renderReadingTransfer(container, item) {
    const tr = item.transfer;
    const setKey = `${item.id}_transfer`;
    const graded = state.gradedSets[setKey] || null;
    const chosenExam = state.examinerAnswers[item.id];
    const mini = tr.crossTopicMini;

    const bankHtml = mini.wordBank ? `
      <div class="word-bank-box">
        <div class="word-bank-title">${escapeHtml(mini.wordBankTitle || '备选选项池')}</div>
        <div class="word-bank-items">
          ${mini.wordBank.map(w => `<span class="bank-chip"><strong>${escapeHtml(w.key)}</strong> · ${escapeHtml(w.text)}</span>`).join('')}
        </div>
      </div>
    ` : '';

    container.innerHTML = `
      <div class="transfer-hero">
        <div class="eyebrow eyebrow-gold">STAGE 4 · TRANSFER &amp; MUTATION LAB</div>
        <h3>🔥 ${escapeHtml(item.code)} ${escapeHtml(item.name)} · 举一反三迁移实验室</h3>
        <p>${escapeHtml(tr.intro)}</p>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-head-row">
          <h4 class="card-title">🧬 一句三变实验室：看 1–2 个词的改动如何翻转答案</h4>
          <span class="muted-note">彻底看穿出题人的逻辑微调</span>
        </div>
        <div style="padding:12px 15px;border-radius:11px;background:var(--read-soft);border:1px solid var(--read-border);margin-bottom:12px;">
          <div style="font-size:12px;font-weight:800;color:var(--read);margin-bottom:3px;">${escapeHtml(tr.mutationLab.baseLabel || '原文母句')}</div>
          <div style="font-family:var(--font-serif);font-size:15px;color:var(--ink);">${escapeHtml(tr.mutationLab.baseSentence)}</div>
        </div>
        <div class="mutation-grid">
          ${tr.mutationLab.mutations.map(m => `
            <div class="mutation-card">
              <span class="mut-badge ${m.badgeClass || 'mut-var'}">${escapeHtml(m.verdict)}</span>
              <div class="mut-quote">${escapeHtml(m.statement)}</div>
              <div style="font-size:12px;font-weight:700;color:var(--accent);margin-bottom:5px;">关键改动：${escapeHtml(m.changedWords)}</div>
              <p class="mut-why">${escapeHtml(m.why)}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-head-row">
          <div>
            <div class="eyebrow eyebrow-gold">CROSS-DISCIPLINE TRANSFER DRILL</div>
            <h4 class="card-title">🎯 跨学科全新微文章迁移挑战（检验你是否真会举一反三）</h4>
          </div>
          ${graded ? `<span class="soft-pill" style="background:var(--green-soft);color:var(--green);">迁移得分 ${graded.score} / ${graded.total}</span>` : ''}
        </div>
        <div class="practice-header-bar" style="margin-bottom:14px;">
          <div class="instruction-box">📌 变式指令：<span>${escapeHtml(mini.instruction)}</span></div>
        </div>
        <div class="split-layout">
          ${renderPassageHtml(mini.title, mini.topic, mini.paragraphs, 'r-transfer-passage')}
          <div>
            ${bankHtml}
            <div class="question-list">
              ${mini.questions.map(q => renderQuestionWidget(q, state.answers[q.id], graded ? graded.details[q.id] : null, 'reading')).join('')}
            </div>
            <div class="practice-submit-bar">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-gold" id="btn-submit-r-transfer">提交变式检验 (+40 XP · 完成闭环)</button>
                <button type="button" class="btn btn-ghost" id="btn-reset-r-transfer">重做迁移题</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-head-row">
          <h4 class="card-title">🔗 本题型高频同义替换迁移链</h4>
        </div>
        <div class="chain-grid">
          ${tr.paraphraseChain.map(c => `
            <div class="chain-card">
              <div class="chain-core">核心概念：${escapeHtml(c.coreMeaning)}</div>
              <div class="chain-pills">
                ${c.expressions.map(e => `<span class="chain-pill">${escapeHtml(e)}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="examiner-box">
        <h4>🧠 考官出题反推挑战</h4>
        <p style="margin:0 0 10px;font-size:13.8px;font-weight:700;">${escapeHtml(tr.examinerChallenge.prompt)}</p>
        <div class="q-options">
          ${tr.examinerChallenge.options.map((opt, idx) => {
            const isPicked = chosenExam === idx;
            const isRight = idx === tr.examinerChallenge.correctIndex;
            let extraStyle = '';
            if (chosenExam !== undefined) {
              if (isRight) extraStyle = 'border-color:var(--green);background:var(--green-soft);font-weight:700;';
              else if (isPicked) extraStyle = 'border-color:var(--red);background:var(--red-soft);';
            }
            return `
              <button type="button" class="q-opt-label" style="text-align:left;${extraStyle}" data-r-exam-opt="${idx}">
                <span>${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
        ${chosenExam !== undefined ? `
          <div class="q-feedback" style="margin-top:10px;">
            <strong class="${chosenExam === tr.examinerChallenge.correctIndex ? 'fb-status-ok' : 'fb-status-no'}">
              ${chosenExam === tr.examinerChallenge.correctIndex ? '✅ 精准命中考官思路！' : '💡 看看考官真正的设题机制：'}
            </strong>
            <p class="wt-analysis" style="margin-top:4px;">${escapeHtml(tr.examinerChallenge.explanation)}</p>
          </div>
        ` : ''}
      </div>

      <div class="checklist-card">
        <h4>✅ 本题型考场自查清单</h4>
        <ul>
          ${tr.checklist.map(c => `<li>${escapeHtml(c)}</li>`).join('')}
        </ul>
      </div>
    `;

    bindPassageHighlighter(container);
    bindQuestionInputs(container);

    container.querySelector('#btn-submit-r-transfer').addEventListener('click', () => {
      let score = 0;
      const details = {};
      mini.questions.forEach(q => {
        const g = gradeQuestion(q, state.answers[q.id]);
        details[q.id] = g;
        if (g.correct) score += 1;
        recordMistake({ skill: '阅读', typeCode: item.code, typeName: item.name, stage: '举一反三' }, q, g);
      });
      const wasGraded = Boolean(state.gradedSets[setKey]);
      state.gradedSets[setKey] = { score, total: mini.questions.length, details };
      ensureTypeProgress(item.id).transfer = { score, total: mini.questions.length };
      playSfxFanfare();
      const xpGain = wasGraded ? 0 : (25 + score * 15);
      recordActivity(xpGain);
      renderReadingStudio();
      showToast(`🎉 举一反三迁移完成：${score} / ${mini.questions.length}${xpGain ? `（+${xpGain} XP）` : ''}！`);
    });

    container.querySelector('#btn-reset-r-transfer').addEventListener('click', () => {
      delete state.gradedSets[setKey];
      mini.questions.forEach(q => delete state.answers[q.id]);
      saveState();
      renderReadingTransfer(container, item);
    });

    container.querySelectorAll('[data-r-exam-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.rExamOpt, 10);
        const firstTry = state.examinerAnswers[item.id] === undefined;
        state.examinerAnswers[item.id] = idx;
        const ok = idx === tr.examinerChallenge.correctIndex;
        if (ok) playSfxCorrect(3);
        else playSfxWrong();
        recordActivity(firstTry && ok ? 15 : 0);
        renderReadingTransfer(container, item);
      });
    });
  }

  /* ==================== TAB 4: PLAY-TO-LEARN ARCADE & GYM ==================== */
  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function initMatchBoard(levelIdx, forceReset) {
    const bank = (window.IELTS_GYM_MOCK_DATA || {}).paraphraseBank || [];
    const totalLevels = Math.max(1, Math.ceil(bank.length / 5));
    const safeLv = ((levelIdx % totalLevels) + totalLevels) % totalLevels;
    if (!forceReset && matchBoard.level === safeLv && matchBoard.left.length) return;
    const slice = bank.slice(safeLv * 5, safeLv * 5 + 5);
    matchBoard = {
      level: safeLv,
      totalLevels,
      left: slice,
      right: shuffleArr(slice),
      selectedLeft: null,
      matchedIds: {},
      combo: 0,
      lastMatch: null
    };
  }

  function renderMatchArcade(container) {
    const bank = (window.IELTS_GYM_MOCK_DATA || {}).paraphraseBank || [];
    const totalLevels = Math.max(1, Math.ceil(bank.length / 5));
    initMatchBoard(state.gymStats.matchLevel || 0, false);

    const clearedCount = Object.keys(state.gymStats.matchCleared || {}).length;
    const matchedThisLv = Object.keys(matchBoard.matchedIds).length;
    const lvDone = matchedThisLv >= matchBoard.left.length;

    container.innerHTML = `
      <div class="arcade-hud">
        <div>
          <strong style="font-size:16px;">🎮 同义替换连连看 · 第 ${matchBoard.level + 1} / ${totalLevels} 关</strong>
          <div style="font-size:12.5px;color:#cbd5e1;margin-top:2px;">点左侧「原文词」，再点右侧它的「同义双胞胎」配对消除！</div>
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
            <div class="match-col-title">
              <span>🟦 原文 / 音频原话</span>
              <span class="muted-note">步骤 1：点选一个词</span>
            </div>
            <div class="match-col">
              ${matchBoard.left.map(item => {
                const isMatched = Boolean(matchBoard.matchedIds[item.id]);
                const isSel = matchBoard.selectedLeft === item.id;
                return `
                  <button type="button" class="match-card ${isMatched ? 'matched' : (isSel ? 'selected' : '')}"
                    data-match-left="${item.id}" ${isMatched ? 'disabled' : ''}>
                    <span>${escapeHtml(item.original)}</span>
                    <span style="font-size:12px;opacity:0.7;">${isMatched ? '✅' : escapeHtml(item.category)}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <div>
            <div class="match-col-title">
              <span>🟩 题干 / 选项同义替换</span>
              <span class="muted-note">步骤 2：点它的双胞胎</span>
            </div>
            <div class="match-col">
              ${matchBoard.right.map(item => {
                const isMatched = Boolean(matchBoard.matchedIds[item.id]);
                return `
                  <button type="button" class="match-card ${isMatched ? 'matched' : ''}"
                    data-match-right="${item.id}" ${isMatched ? 'disabled' : ''}>
                    <span>${escapeHtml(item.paraphrase)}</span>
                    <span style="font-size:12px;opacity:0.7;">${isMatched ? '✅' : '配对'}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        ${matchBoard.lastMatch ? `
          <div class="match-feedback-strip" style="background:var(--green-soft);border-color:#a9dec0;">
            <strong>✅ 配对成功：${escapeHtml(matchBoard.lastMatch.original)} ⇄ ${escapeHtml(matchBoard.lastMatch.paraphrase)}</strong>
            <div style="font-size:12.8px;color:var(--ink-2);margin-top:3px;">
              例句：${escapeHtml(matchBoard.lastMatch.contextEn)}（${escapeHtml(matchBoard.lastMatch.contextZh)}）· 💡 ${escapeHtml(matchBoard.lastMatch.note)}
            </div>
          </div>
        ` : `
          <div class="match-feedback-strip">
            💡 玩法：先把左侧蓝色卡和右侧绿色卡连连看消除，每对成功立刻解锁例句记忆 + 攒连击经验！
          </div>
        `}

        ${lvDone ? `
          <div class="score-summary-box">
            <div>
              <strong>🎉 第 ${matchBoard.level + 1} 关完美通关！（+25 过关奖励 XP）</strong>
              <div style="font-size:12.5px;color:#cbd5e1;margin-top:3px;">这 5 组剑雅高频同义替换你已经秒认啦，趁热挑战下一关！</div>
            </div>
            <button type="button" class="btn btn-gold" id="btn-match-continue">挑战第 ${((matchBoard.level + 1) % totalLevels) + 1} 关 →</button>
          </div>
        ` : ''}
      </div>
    `;

    container.querySelectorAll('[data-match-left]').forEach(btn => {
      btn.addEventListener('click', () => {
        matchBoard.selectedLeft = btn.dataset.matchLeft;
        playTone(440, 0.06, 'sine', 0.07, 0);
        renderMatchArcade(container);
      });
    });

    container.querySelectorAll('[data-match-right]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!matchBoard.selectedLeft) {
          showToast('先在左边点选一个蓝色原文词哦！');
          return;
        }
        const rightId = btn.dataset.matchRight;
        if (rightId === matchBoard.selectedLeft) {
          const item = matchBoard.left.find(x => x.id === rightId);
          matchBoard.matchedIds[rightId] = true;
          matchBoard.selectedLeft = null;
          matchBoard.combo += 1;
          matchBoard.lastMatch = item;
          if (matchBoard.combo > state.maxCombo) state.maxCombo = matchBoard.combo;
          playSfxCorrect(matchBoard.combo);
          const allClearedNow = Object.keys(matchBoard.matchedIds).length >= matchBoard.left.length;
          let bonus = 5 + Math.min(matchBoard.combo, 5) * 2;
          if (allClearedNow) {
            const firstClear = !state.gymStats.matchCleared[matchBoard.level];
            state.gymStats.matchCleared[matchBoard.level] = true;
            if (firstClear) bonus += 25;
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

    const goLv = (lv) => {
      state.gymStats.matchLevel = ((lv % totalLevels) + totalLevels) % totalLevels;
      saveState();
      initMatchBoard(state.gymStats.matchLevel, true);
      renderMatchArcade(container);
    };
    container.querySelector('#btn-match-prev').addEventListener('click', () => goLv(matchBoard.level - 1));
    container.querySelector('#btn-match-next').addEventListener('click', () => goLv(matchBoard.level + 1));
    const contBtn = container.querySelector('#btn-match-continue');
    if (contBtn) contBtn.addEventListener('click', () => goLv(matchBoard.level + 1));
  }

  function renderTrapBlitz(container) {
    const cards = (window.IELTS_GYM_MOCK_DATA || {}).trapBlitzCards || [];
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
          <div style="font-size:12.5px;color:#cbd5e1;margin-top:2px;">10 秒内凭直觉判断：下面这个做题操作是「安全真答案」还是「考官挖的坑」？</div>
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
            <button type="button" class="blitz-big-btn blitz-btn-safe" data-blitz-guess="safe" ${curRes ? 'disabled' : ''}>
              ✅ 没坑！完全安全正确
            </button>
            <button type="button" class="blitz-big-btn blitz-btn-trap" data-blitz-guess="trap" ${curRes ? 'disabled' : ''}>
              💣 有坑！是考官陷阱
            </button>
          </div>

          ${curRes ? `
            <div class="q-feedback" style="margin-top:14px;">
              <div class="q-fb-head">
                <span class="${curRes.correct ? 'fb-status-ok' : 'fb-status-no'}" style="font-size:15px;">
                  ${curRes.correct ? '🎉 火眼金睛！一秒识破！（+12 XP）' : '😅 哎呀踩雷啦！记住这次套路下次秒躲！'}
                </span>
                <span class="trap-tag">${escapeHtml(card.trapLabel)}</span>
              </div>
              <p class="wt-analysis" style="font-size:13.8px;margin-top:6px;">${escapeHtml(card.plainExplain)}</p>
              <div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-ghost btn-sm" id="btn-blitz-prev" ${curIdx === 0 ? 'disabled' : ''}>← 上一题</button>
                <button type="button" class="btn btn-gold" id="btn-blitz-next">
                  ${curIdx < cards.length - 1 ? '下一张排雷卡 →' : '查看本轮战绩 & 循环复习 ↺'}
                </button>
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
            id: `blitz_${card.id}`,
            prompt: `${card.source} ｜ ${card.claim}`,
            answer: card.isTrap ? '是考官陷阱' : '安全正确操作',
            trapType: card.trapLabel,
            explanation: card.plainExplain
          }, { correct: false, userDisplay: guessIsTrap ? '判为陷阱' : '判为安全', correctDisplay: card.isTrap ? '是考官陷阱' : '安全正确操作' });
          recordActivity(0);
        }
        renderTrapBlitz(container);
      });
    });

    const prev = container.querySelector('#btn-blitz-prev');
    if (prev) prev.addEventListener('click', () => {
      state.gymStats.blitzIndex = Math.max(0, curIdx - 1);
      saveState();
      renderTrapBlitz(container);
    });
    const next = container.querySelector('#btn-blitz-next');
    if (next) next.addEventListener('click', () => {
      state.gymStats.blitzIndex = (curIdx + 1) % cards.length;
      saveState();
      renderTrapBlitz(container);
    });
    container.querySelector('#btn-blitz-reset').addEventListener('click', () => {
      state.gymStats.blitzSolved = {};
      state.gymStats.blitzIndex = 0;
      state.gymStats.blitzCombo = 0;
      saveState();
      renderTrapBlitz(container);
    });
  }

  function renderGym() {
    const data = window.IELTS_GYM_MOCK_DATA || {};
    const bar = document.getElementById('gym-subtab-bar');
    bar.querySelectorAll('.subtab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.gym === state.activeGymSub);
    });

    const container = document.getElementById('gym-content');
    stopAllAudio();

    if (state.activeGymSub === 'match') {
      renderMatchArcade(container);
    } else if (state.activeGymSub === 'blitz') {
      renderTrapBlitz(container);
    } else if (state.activeGymSub === 'paraphrase') {
      const bank = data.paraphraseBank || [];
      const categories = ['全部'].concat(Array.from(new Set(bank.map(x => x.category))));
      const curCat = state.gymStats.paraCategory || '全部';
      const search = (state.gymStats.paraSearch || '').trim().toLowerCase();
      const masked = Boolean(state.gymStats.paraMasked);

      const filtered = bank.filter(item => {
        if (curCat !== '全部' && item.category !== curCat) return false;
        if (search) {
          const hay = `${item.original} ${item.paraphrase} ${item.contextEn} ${item.contextZh} ${item.note}`.toLowerCase();
          if (!hay.includes(search)) return false;
        }
        return true;
      });

      container.innerHTML = `
        <div class="card">
          <div class="filter-bar">
            <div class="filter-pills">
              ${categories.map(cat => `
                <button type="button" class="pill-btn ${curCat === cat ? 'active' : ''}" data-para-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
              `).join('')}
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <input type="text" class="search-input" id="para-search-input" value="${escapeHtml(state.gymStats.paraSearch || '')}" placeholder="搜索英文词或中文释义..." />
              <button type="button" class="pill-btn ${masked ? 'active' : ''}" id="btn-toggle-para-mask">${masked ? '🧠 自测遮罩 开（点右侧揭晓）' : '🧠 开启自测遮罩'}</button>
            </div>
          </div>
          <div class="muted-note" style="margin-bottom:12px;">共匹配 ${filtered.length} 组剑雅高频同义替换 · 点击喇叭即可听英音朗读</div>
          <div class="para-grid">
            ${filtered.map(item => `
              <div class="para-card">
                <div class="para-top">
                  <span class="soft-pill">${escapeHtml(item.category)} · ${escapeHtml(item.skill)}</span>
                  <button type="button" class="line-play-btn" data-play-line-text="${escapeHtml(item.original + '. ' + item.paraphrase)}" data-play-line-voice="en-GB-SoniaNeural">🔊 朗读</button>
                </div>
                <div class="para-pair-row">
                  <span class="para-orig">${escapeHtml(item.original)}</span>
                  <span class="pb-arrow">⇄</span>
                  <span class="para-target ${masked ? 'quiz-masked' : ''}" data-unmask>${escapeHtml(item.paraphrase)}</span>
                </div>
                <p class="para-ctx"><strong>例句：</strong>${escapeHtml(item.contextEn)}</p>
                <div class="para-note">${escapeHtml(item.contextZh)} ｜ 💡 ${escapeHtml(item.note)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      bindAudioPlayers(container);
      container.querySelectorAll('[data-para-cat]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.gymStats.paraCategory = btn.dataset.paraCat;
          saveState();
          renderGym();
        });
      });
      const sInp = container.querySelector('#para-search-input');
      sInp.addEventListener('input', () => {
        state.gymStats.paraSearch = sInp.value;
        saveState();
        renderGym();
        const refocused = document.getElementById('para-search-input');
        if (refocused) { refocused.focus(); refocused.setSelectionRange(refocused.value.length, refocused.value.length); }
      });
      container.querySelector('#btn-toggle-para-mask').addEventListener('click', () => {
        state.gymStats.paraMasked = !state.gymStats.paraMasked;
        saveState();
        renderGym();
      });
      container.querySelectorAll('[data-unmask]').forEach(el => {
        el.addEventListener('click', () => el.classList.toggle('quiz-masked'));
      });

    } else if (state.activeGymSub === 'distractor') {
      const clips = data.distractorClips || [];
      const solved = state.gymStats.distractorSolved || {};
      const correctCount = Object.values(solved).filter(x => x && x.correct).length;
      const doneCount = Object.keys(solved).length;

      clips.forEach(c => { audioLinesRegistry[`gym_${c.id}`] = c.lines; });

      container.innerHTML = `
        <div class="practice-header-bar">
          <div class="instruction-box">💣 听力实听拆弹器：已拆弹 <span>${doneCount} / ${clips.length}</span> ｜ 成功避坑 <span>${correctCount}</span> 题</div>
          <button type="button" class="pill-btn" id="btn-reset-distractors">重置全部拆弹记录</button>
        </div>
        <div style="display:grid;gap:14px;">
          ${clips.map((c, idx) => {
            const res = solved[c.id];
            return `
              <div class="card ${res ? (res.correct ? 'q-correct' : 'q-wrong') : ''}">
                <div class="card-head-row" style="margin-bottom:10px;">
                  <div>
                    <span class="q-num">拆弹 #${idx + 1}</span>
                    <strong>${escapeHtml(c.scenario)}</strong>
                  </div>
                  <span class="trap-tag">${escapeHtml(c.trapCategory)}</span>
                </div>
                ${renderAudioPlayer(c.audioId, `干扰实听片段 #${idx + 1}`, c.accentLabel, `gym_${c.id}`)}
                <div class="q-prompt" style="margin-bottom:10px;">${escapeHtml(c.question)}</div>
                <div class="q-options">
                  ${c.options.map(opt => {
                    const key = opt.split('.')[0].trim();
                    const picked = res && res.picked === key;
                    const isRight = key === c.answer;
                    let st = '';
                    if (res) {
                      if (isRight) st = 'border-color:var(--green);background:var(--green-soft);font-weight:700;';
                      else if (picked) st = 'border-color:var(--red);background:var(--red-soft);';
                    }
                    return `
                      <button type="button" class="q-opt-label" style="text-align:left;${st}" data-dist-id="${escapeHtml(c.id)}" data-dist-opt="${escapeHtml(key)}">
                        <span>${escapeHtml(opt)}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
                ${res ? `
                  <div class="q-feedback">
                    <div class="q-fb-head">
                      <span class="${res.correct ? 'fb-status-ok' : 'fb-status-no'}">
                        ${res.correct ? '✅ 成功避坑！（+12 XP）' : `❌ 踩坑啦！正确答案是 ${escapeHtml(c.answer)}`}
                      </span>
                    </div>
                    <p class="wt-analysis" style="margin-bottom:8px;">${escapeHtml(c.trapExplanation)}</p>
                    ${renderTranscriptHtml(c.lines, { showTags: true, blind: false, idPrefix: `dist_${c.id}` })}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;

      bindAudioPlayers(container);
      container.querySelector('#btn-reset-distractors').addEventListener('click', () => {
        state.gymStats.distractorSolved = {};
        saveState();
        renderGym();
      });
      container.querySelectorAll('[data-dist-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cid = btn.dataset.distId;
          const picked = btn.dataset.distOpt;
          const clip = clips.find(x => x.id === cid);
          if (!clip) return;
          const firstTry = !state.gymStats.distractorSolved[cid];
          const ok = picked === clip.answer;
          state.gymStats.distractorSolved[cid] = { picked, correct: ok };
          if (ok) playSfxCorrect(2);
          else playSfxWrong();
          recordMistake({ skill: '听力', typeCode: '拆弹', typeName: '干扰项特训', stage: '实听拆弹' }, {
            id: `dist_${cid}`,
            prompt: `${clip.scenario}：${clip.question}`,
            answer: clip.answer,
            trapType: clip.trapCategory,
            explanation: clip.trapExplanation,
            paraphrasePair: clip.paraphrasePair
          }, { correct: ok, userDisplay: picked, correctDisplay: clip.answer });
          recordActivity(firstTry && ok ? 12 : 0);
          renderGym();
        });
      });

    } else if (state.activeGymSub === 'tfng') {
      const items = data.tfngArena || [];
      const solved = state.gymStats.tfngSolved || {};
      const okCount = Object.values(solved).filter(x => x && x.correct).length;
      const doneCount = Object.keys(solved).length;

      container.innerHTML = `
        <div class="practice-header-bar">
          <div class="instruction-box">⚖️ T/F/NG 极限辨析沙盒：已完成 <span>${doneCount} / ${items.length}</span> ｜ 精准判断 <span>${okCount}</span> 题</div>
          <button type="button" class="pill-btn" id="btn-reset-tfng-arena">重置沙盒记录</button>
        </div>
        <div style="display:grid;gap:14px;">
          ${items.map((it, idx) => {
            const res = solved[it.id];
            return `
              <div class="card ${res ? (res.correct ? 'q-correct' : 'q-wrong') : ''}">
                <div class="card-head-row" style="margin-bottom:8px;">
                  <div>
                    <span class="q-num">#${idx + 1}</span>
                    <span class="soft-pill">${escapeHtml(it.topic)}</span>
                  </div>
                  ${res ? `<span class="trap-tag">${escapeHtml(it.trapType)}</span>` : ''}
                </div>
                <div style="padding:11px 14px;border-radius:10px;background:var(--surface-tint);border:1px solid var(--border);font-family:var(--font-serif);font-size:14.8px;margin-bottom:10px;">
                  <strong style="font-family:var(--font-sans);font-size:12px;color:var(--read);display:block;margin-bottom:3px;">原文片段 (Passage)</strong>
                  ${escapeHtml(it.passage)}
                </div>
                <div class="q-prompt" style="margin-bottom:10px;">📌 题干判断：${escapeHtml(it.statement)}</div>
                <div class="tfng-btn-group">
                  ${['TRUE', 'FALSE', 'NOT GIVEN'].map(opt => {
                    let st = '';
                    if (res) {
                      if (opt === it.answer) st = 'background:var(--green);color:#fff;border-color:var(--green);';
                      else if (opt === res.picked) st = 'background:var(--red);color:#fff;border-color:var(--red);';
                    }
                    return `<button type="button" class="tfng-btn" style="${st}" data-arena-id="${escapeHtml(it.id)}" data-arena-opt="${opt}">${opt}</button>`;
                  }).join('')}
                </div>
                ${res ? `
                  <div class="q-feedback">
                    <div class="q-fb-head">
                      <span class="${res.correct ? 'fb-status-ok' : 'fb-status-no'}">
                        ${res.correct ? '✅ 精准判断！（+12 XP）' : `❌ 正确答案是 ${it.answer}（你选了 ${res.picked}）`}
                      </span>
                    </div>
                    <div class="sop-tip" style="margin:5px 0;">🔍 关键逻辑差异：${escapeHtml(it.keyDiff)}</div>
                    <p class="wt-analysis">${escapeHtml(it.explanation)}</p>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;

      container.querySelector('#btn-reset-tfng-arena').addEventListener('click', () => {
        state.gymStats.tfngSolved = {};
        saveState();
        renderGym();
      });

      container.querySelectorAll('[data-arena-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const aid = btn.dataset.arenaId;
          const picked = btn.dataset.arenaOpt;
          const item = items.find(x => x.id === aid);
          if (!item) return;
          const firstTry = !state.gymStats.tfngSolved[aid];
          const ok = picked === item.answer;
          state.gymStats.tfngSolved[aid] = { picked, correct: ok };
          if (ok) playSfxCorrect(2);
          else playSfxWrong();
          recordMistake({ skill: '阅读', typeCode: 'R1', typeName: 'T/F/NG 极限沙盒', stage: '辨析沙盒' }, {
            id: `arena_${aid}`,
            prompt: item.statement,
            answer: item.answer,
            trapType: item.trapType,
            explanation: `${item.keyDiff} — ${item.explanation}`
          }, { correct: ok, userDisplay: picked, correctDisplay: item.answer });
          recordActivity(firstTry && ok ? 12 : 0);
          renderGym();
        });
      });
    }
  }

  /* ==================== TAB 5: TIMED MINI-MOCK ==================== */
  function estimateBand(score, total) {
    const pct = total ? score / total : 0;
    if (pct >= 0.95) return '8.5 – 9.0';
    if (pct >= 0.85) return '7.5 – 8.0';
    if (pct >= 0.70) return '6.5 – 7.0';
    if (pct >= 0.55) return '6.0';
    return '5.0 – 5.5';
  }

  function renderMock() {
    const data = window.IELTS_GYM_MOCK_DATA || {};
    const bar = document.getElementById('mock-subtab-bar');
    bar.querySelectorAll('.subtab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mock === state.activeMockSub);
    });
    const container = document.getElementById('mock-content');
    stopAllAudio();
    stopAllTimers();

    if (state.activeMockSub === 'listening-mock') {
      const m = data.listeningMock;
      if (!m) return;
      const setKey = 'mock_listening_1';
      const graded = state.gradedSets[setKey] || null;
      audioLinesRegistry['mock_l_lines'] = m.lines;
      const allQs = m.sections.flatMap(s => s.questions);

      container.innerHTML = `
        ${renderAudioPlayer(m.audioId, m.title, m.accentLabel, 'mock_l_lines')}
        <div class="practice-header-bar">
          <div class="instruction-box">🎧 <span>${escapeHtml(m.subtitle)}</span></div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="timer-pill">⏱️ <span id="mock-l-timer">${formatTime(m.durationMin * 60)}</span></span>
            <button type="button" class="pill-btn" id="btn-start-mock-l">启动计时</button>
            <button type="button" class="pill-btn" data-toggle-blind="mock-l">${graded ? '🙈 切回盲听' : '👁️ 查看原文'}</button>
          </div>
        </div>
        <div class="split-layout">
          <div class="card sticky-pane">
            <div class="card-head-row" style="margin-bottom:8px;">
              <strong>📄 模考完整录音文本</strong>
              <span class="muted-note">${escapeHtml(m.scenario)}</span>
            </div>
            ${renderTranscriptHtml(m.lines, { showTags: Boolean(graded), blind: !graded, idPrefix: 'mock-l' })}
          </div>
          <div class="card">
            ${m.sections.map(sec => `
              <div style="margin-bottom:20px;">
                <h4 class="card-title" style="margin-bottom:4px;">${escapeHtml(sec.title)}</h4>
                <div class="muted-note" style="margin-bottom:10px;color:var(--accent);font-weight:700;">${escapeHtml(sec.instruction)}</div>
                ${sec.optionsBank ? `
                  <div class="word-bank-box" style="background:var(--listen-soft);border-color:var(--listen-border);">
                    <div class="word-bank-items">
                      ${sec.optionsBank.map(o => `<span class="bank-chip"><strong>${escapeHtml(o.key)}</strong> · ${escapeHtml(o.text)}</span>`).join('')}
                    </div>
                  </div>
                ` : ''}
                <div class="question-list">
                  ${sec.questions.map(q => renderQuestionWidget(q, state.answers[q.id], graded ? graded.details[q.id] : null, 'listening')).join('')}
                </div>
              </div>
            `).join('')}
            <div class="practice-submit-bar">
              <button type="button" class="btn btn-listen" id="btn-submit-mock-l">提交模考并估算雅思分</button>
              <button type="button" class="btn btn-ghost" id="btn-reset-mock-l">清空重考</button>
            </div>
            ${graded ? `
              <div class="score-summary-box">
                <div>
                  <strong>🎧 模考得分：${graded.score} / ${graded.total} ｜ 预估对应雅思 Band ${estimateBand(graded.score, graded.total)}</strong>
                  <div style="font-size:12.5px;color:#cbd5e1;margin-top:3px;">错题已自动按题型与陷阱原因归入「举一反三错题本」。</div>
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      `;

      bindAudioPlayers(container);
      bindQuestionInputs(container);
      const trBox = container.querySelector('#mock-l-box');
      const bBtn = container.querySelector('[data-toggle-blind="mock-l"]');
      bBtn.addEventListener('click', () => {
        const isBlind = trBox.classList.toggle('blind-mode');
        bBtn.textContent = isBlind ? '👁️ 查看原文' : '🙈 切回盲听';
      });
      const tBtn = container.querySelector('#btn-start-mock-l');
      tBtn.addEventListener('click', () => {
        startCountdown('mock-l', m.durationMin * 60, container.querySelector('#mock-l-timer'));
        tBtn.disabled = true;
        tBtn.textContent = '计时中...';
      });
      container.querySelector('#btn-submit-mock-l').addEventListener('click', () => {
        stopAllTimers();
        let score = 0;
        const details = {};
        allQs.forEach(q => {
          const g = gradeQuestion(q, state.answers[q.id]);
          details[q.id] = g;
          if (g.correct) score += 1;
          recordMistake({ skill: '听力', typeCode: q.typeTag || '模考', typeName: q.typeName || '混合模考', stage: '限时模考' }, q, g);
        });
        const wasGraded = Boolean(state.gradedSets[setKey]);
        state.gradedSets[setKey] = { score, total: allQs.length, details };
        playSfxFanfare();
        recordActivity(wasGraded ? 0 : (30 + score * 8));
        renderMock();
        showToast(`听力模考完成：${score}/${allQs.length}（估分 Band ${estimateBand(score, allQs.length)}）`);
      });
      container.querySelector('#btn-reset-mock-l').addEventListener('click', () => {
        delete state.gradedSets[setKey];
        allQs.forEach(q => delete state.answers[q.id]);
        saveState();
        renderMock();
      });

    } else {
      const m = data.readingMock;
      if (!m) return;
      const setKey = 'mock_reading_1';
      const graded = state.gradedSets[setKey] || null;
      const allQs = m.sections.flatMap(s => s.questions);

      container.innerHTML = `
        <div class="practice-header-bar">
          <div class="instruction-box">📖 <span>${escapeHtml(m.subtitle)}</span></div>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="timer-pill">⏱️ <span id="mock-r-timer">${formatTime(m.durationMin * 60)}</span></span>
            <button type="button" class="pill-btn" id="btn-start-mock-r">启动 15 分钟倒计时</button>
          </div>
        </div>
        <div class="split-layout">
          ${renderPassageHtml(m.title, m.topic, m.paragraphs, 'mock-r-passage')}
          <div class="card">
            ${m.sections.map(sec => `
              <div style="margin-bottom:20px;">
                <h4 class="card-title" style="margin-bottom:4px;">${escapeHtml(sec.title)}</h4>
                <div class="muted-note" style="margin-bottom:10px;color:var(--accent);font-weight:700;">${escapeHtml(sec.instruction)}</div>
                ${sec.wordBank ? `
                  <div class="word-bank-box">
                    <div class="word-bank-title">${escapeHtml(sec.wordBankTitle || '备选选项')}</div>
                    <div class="word-bank-items">
                      ${sec.wordBank.map(o => `<span class="bank-chip"><strong>${escapeHtml(o.key)}</strong> · ${escapeHtml(o.text)}</span>`).join('')}
                    </div>
                  </div>
                ` : ''}
                <div class="question-list">
                  ${sec.questions.map(q => renderQuestionWidget(q, state.answers[q.id], graded ? graded.details[q.id] : null, 'reading')).join('')}
                </div>
              </div>
            `).join('')}
            <div class="practice-submit-bar">
              <button type="button" class="btn btn-read" id="btn-submit-mock-r">提交模考并估算雅思分</button>
              <button type="button" class="btn btn-ghost" id="btn-reset-mock-r">清空重考</button>
            </div>
            ${graded ? `
              <div class="score-summary-box">
                <div>
                  <strong>📖 模考得分：${graded.score} / ${graded.total} ｜ 预估对应雅思 Band ${estimateBand(graded.score, graded.total)}</strong>
                  <div style="font-size:12.5px;color:#cbd5e1;margin-top:3px;">点击每题「定位原文依据」核对定位句，错题已同步到错题本。</div>
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      `;

      bindPassageHighlighter(container);
      bindQuestionInputs(container);
      const tBtn = container.querySelector('#btn-start-mock-r');
      tBtn.addEventListener('click', () => {
        startCountdown('mock-r', m.durationMin * 60, container.querySelector('#mock-r-timer'));
        tBtn.disabled = true;
        tBtn.textContent = '计时中...';
      });
      container.querySelector('#btn-submit-mock-r').addEventListener('click', () => {
        stopAllTimers();
        let score = 0;
        const details = {};
        allQs.forEach(q => {
          const g = gradeQuestion(q, state.answers[q.id]);
          details[q.id] = g;
          if (g.correct) score += 1;
          recordMistake({ skill: '阅读', typeCode: q.typeTag || '模考', typeName: q.typeName || '混合模考', stage: '限时模考' }, q, g);
        });
        const wasGraded = Boolean(state.gradedSets[setKey]);
        state.gradedSets[setKey] = { score, total: allQs.length, details };
        playSfxFanfare();
        recordActivity(wasGraded ? 0 : (30 + score * 8));
        renderMock();
        showToast(`阅读模考完成：${score}/${allQs.length}（估分 Band ${estimateBand(score, allQs.length)}）`);
      });
      container.querySelector('#btn-reset-mock-r').addEventListener('click', () => {
        delete state.gradedSets[setKey];
        allQs.forEach(q => delete state.answers[q.id]);
        saveState();
        renderMock();
      });
    }
  }

  /* ==================== TAB 6: MISTAKE & TRANSFER VAULT ==================== */
  function renderVault() {
    const container = document.getElementById('vault-content');
    const all = Object.values(state.mistakes || {});
    const unresolved = all.filter(m => !m.resolved);
    const trapCounts = {};
    unresolved.forEach(m => {
      const k = m.trapType || '其他';
      trapCounts[k] = (trapCounts[k] || 0) + 1;
    });
    const topTrap = Object.entries(trapCounts).sort((a, b) => b[1] - a[1])[0];

    if (!all.length) {
      container.innerHTML = `
        <div class="card vault-empty">
          <div style="font-size:36px;margin-bottom:8px;">✨</div>
          <h3 style="margin:0 0 6px;color:var(--ink);">错题母题本目前空空如也</h3>
          <p style="margin:0 0 16px;">你在「听力工坊」「阅读工坊」「趣味闯关馆」和「限时模考」中做错的每一道题，都会自动按<strong>题型 + 陷阱原因</strong>归档到这里。</p>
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
    all.forEach(m => {
      const gKey = `${m.skill} · ${m.trapType || '一般失误'}`;
      if (!groups[gKey]) groups[gKey] = [];
      groups[gKey].push(m);
    });

    container.innerHTML = `
      <div class="vault-stats-row">
        <div class="kpi-box kpi-trap">
          <div class="kpi-val">${unresolved.length}</div>
          <div class="kpi-lbl">待攻克错题</div>
        </div>
        <div class="kpi-box kpi-read">
          <div class="kpi-val">${all.length - unresolved.length}</div>
          <div class="kpi-lbl">已标记掌握</div>
        </div>
        <div class="kpi-box kpi-gold">
          <div class="kpi-val" style="font-size:16px;padding-top:4px;">${topTrap ? escapeHtml(topTrap[0]) + ' ×' + topTrap[1] : '暂无高频坑'}</div>
          <div class="kpi-lbl">你最容易踩的头号陷阱</div>
        </div>
      </div>

      ${Object.entries(groups).map(([gName, items]) => `
        <div class="vault-group">
          <h4 class="vault-group-title">
            <span>⚠️ ${escapeHtml(gName)}</span>
            <span class="soft-pill">${items.length} 题</span>
          </h4>
          ${items.map(m => `
            <div class="vault-item ${m.resolved ? 'resolved' : ''}">
              <div class="q-fb-head">
                <div>
                  <span class="matrix-code ${m.skill === '听力' ? 'matrix-code-listen' : 'matrix-code-read'}">${escapeHtml(m.typeCode)}</span>
                  <strong style="margin-left:6px;">${escapeHtml(m.typeName)} · ${escapeHtml(m.stage)}</strong>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${(m.typeCode && /^[LR]\d$/.test(m.typeCode)) ? `
                    <button type="button" class="btn btn-sm btn-gold" data-vault-goto-transfer="${escapeHtml(m.typeCode)}">去练同型举一反三</button>
                  ` : ''}
                  <button type="button" class="btn btn-sm btn-ghost" data-vault-toggle="${escapeHtml(m.id)}">
                    ${m.resolved ? '重新标为待练' : '✓ 标记已掌握'}
                  </button>
                </div>
              </div>
              <div class="q-prompt" style="margin:6px 0;">${escapeHtml(m.prompt)}</div>
              <div style="font-size:12.8px;margin-bottom:6px;">
                <span class="fb-status-no">当时误选：${escapeHtml(m.userAns)}</span>
                <span style="margin:0 8px;color:var(--ink-3);">|</span>
                <span class="fb-status-ok">正确答案：${escapeHtml(m.correctAns)}</span>
              </div>
              ${m.paraphrasePair ? `
                <div class="paraphrase-bridge">
                  <span style="font-weight:800;color:var(--gold);">关键同替</span>
                  <span class="pb-term">${escapeHtml(m.paraphrasePair[0])}</span>
                  <span class="pb-arrow">⇄</span>
                  <span class="pb-term">${escapeHtml(m.paraphrasePair[1])}</span>
                </div>
              ` : ''}
              <p class="wt-analysis">${escapeHtml(m.explanation)}</p>
            </div>
          `).join('')}
        </div>
      `).join('')}
    `;

    container.querySelectorAll('[data-vault-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = state.mistakes[btn.dataset.vaultToggle];
        if (m) {
          m.resolved = !m.resolved;
          saveState();
          renderVault();
        }
      });
    });

    container.querySelectorAll('[data-vault-goto-transfer]').forEach(btn => {
      btn.addEventListener('click', () => {
        const code = btn.dataset.vaultGotoTransfer;
        if (code.startsWith('L')) {
          state.activeListeningType = code;
          state.activeListeningStage = 'transfer';
          switchTab('listening');
        } else {
          state.activeReadingType = code;
          state.activeReadingStage = 'transfer';
          switchTab('reading');
        }
      });
    });
  }

  /* ==================== TAB 1: DASHBOARD ==================== */
  function renderDashboard() {
    const lTypes = window.IELTS_LISTENING_TYPES || [];
    const rTypes = window.IELTS_READING_TYPES || [];

    const lDone = lTypes.filter(t => isTypeMastered(t.id)).length;
    const rDone = rTypes.filter(t => isTypeMastered(t.id)).length;
    let transferDone = 0;
    let totalScore = 0;
    let totalQs = 0;

    Object.entries(state.progress).forEach(([, p]) => {
      if (p.transfer) transferDone += 1;
      if (p.practice) { totalScore += p.practice.score; totalQs += p.practice.total; }
      if (p.transfer) { totalScore += p.transfer.score; totalQs += p.transfer.total; }
    });

    document.getElementById('kpi-listen-done').textContent = `${lDone}/${lTypes.length}`;
    document.getElementById('kpi-read-done').textContent = `${rDone}/${rTypes.length}`;
    document.getElementById('kpi-transfer-done').textContent = String(transferDone);
    document.getElementById('kpi-accuracy').textContent = totalQs ? `${Math.round((totalScore / totalQs) * 100)}%` : '--%';
    document.getElementById('dash-streak-pill').textContent = `今日已互动 ${state.todayActions} 次`;

    // Badges Wall
    const unlockedCount = BADGES.filter(b => state.badgesUnlocked[b.id]).length;
    const badgeSummary = document.getElementById('dash-badge-summary');
    if (badgeSummary) badgeSummary.textContent = `已解锁 ${unlockedCount} / ${BADGES.length} 枚勋章`;
    const badgesGrid = document.getElementById('dash-badges-grid');
    if (badgesGrid) {
      badgesGrid.innerHTML = BADGES.map(b => {
        const ok = Boolean(state.badgesUnlocked[b.id]);
        return `
          <div class="badge-tile ${ok ? 'unlocked' : ''}">
            <div class="badge-emoji">${b.emoji}</div>
            <div class="badge-name">${escapeHtml(b.name)}</div>
            <div class="badge-desc">${escapeHtml(b.desc)}</div>
          </div>
        `;
      }).join('');
    }

    function renderMatrixList(types, skill) {
      return types.map(t => {
        const p = state.progress[t.id] || {};
        return `
          <button type="button" class="matrix-item" data-open-type="${t.id}" data-open-skill="${skill}">
            <div class="matrix-left">
              <span class="matrix-code ${skill === 'listening' ? 'matrix-code-listen' : 'matrix-code-read'}">${t.code}</span>
              <div>
                <div class="matrix-name">${escapeHtml(t.name)} <span style="font-weight:500;font-size:12px;color:var(--ink-3);">${escapeHtml(t.parts || t.orderRule)}</span></div>
                <div class="matrix-meta">${escapeHtml(t.tagline)}</div>
              </div>
            </div>
            <div class="matrix-dots" title="要领 / 精讲 / 练习 / 举一反三">
              <span class="step-dot ${p.playbook ? 'done' : ''}" title="1. 要领技巧">领</span>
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
        const skill = btn.dataset.openSkill;
        const tid = btn.dataset.openType;
        if (skill === 'listening') {
          state.activeListeningType = tid;
          state.activeListeningStage = 'playbook';
          switchTab('listening');
        } else {
          state.activeReadingType = tid;
          state.activeReadingStage = 'playbook';
          switchTab('reading');
        }
      });
    });
  }

  function updateHeaderAndBadges() {
    const allTypes = (window.IELTS_LISTENING_TYPES || []).concat(window.IELTS_READING_TYPES || []);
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
    if (badge) {
      badge.textContent = String(unresolvedCount);
      badge.classList.toggle('hidden', unresolvedCount === 0);
    }

    const speedBtn = document.getElementById('btn-global-speed');
    if (speedBtn) speedBtn.textContent = `语速 ${state.playbackSpeed}x`;

    const sfxBtn = document.getElementById('btn-sfx-toggle');
    if (sfxBtn) {
      sfxBtn.textContent = state.sfxOn ? '音效 开' : '音效 关';
      sfxBtn.classList.toggle('active', state.sfxOn);
    }

    const hlBtn = document.getElementById('btn-highlight-help');
    if (hlBtn) {
      hlBtn.textContent = state.highlighterOn ? '荧光笔 开' : '荧光笔 关';
      hlBtn.classList.toggle('active', state.highlighterOn);
    }
  }

  function switchTab(tabId) {
    stopAllAudio();
    stopAllTimers();
    state.activeTab = tabId;
    saveState();

    document.querySelectorAll('.nav-tab').forEach(btn => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    document.querySelectorAll('.tab-panel').forEach(panel => {
      panel.classList.toggle('active', panel.id === `tab-${tabId}`);
    });

    if (tabId === 'dashboard') renderDashboard();
    else if (tabId === 'listening') renderListeningStudio();
    else if (tabId === 'reading') renderReadingStudio();
    else if (tabId === 'gym') renderGym();
    else if (tabId === 'mock') renderMock();
    else if (tabId === 'vault') renderVault();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function bindQuickJumps(root) {
    root.querySelectorAll('[data-jump-tab]').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.jumpTab));
    });
    root.querySelectorAll('[data-jump-arcade]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeGymSub = btn.dataset.jumpArcade;
        switchTab('gym');
      });
    });
  }

  /* ==================== INIT ==================== */
  function init() {
    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
    bindQuickJumps(document);

    document.querySelectorAll('#listening-stage-bar .stage-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeListeningStage = btn.dataset.stage;
        saveState();
        renderListeningStudio();
      });
    });

    document.querySelectorAll('#reading-stage-bar .stage-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeReadingStage = btn.dataset.stage;
        saveState();
        renderReadingStudio();
      });
    });

    document.querySelectorAll('#gym-subtab-bar .subtab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeGymSub = btn.dataset.gym;
        saveState();
        renderGym();
      });
    });

    document.querySelectorAll('#mock-subtab-bar .subtab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeMockSub = btn.dataset.mock;
        saveState();
        renderMock();
      });
    });

    const diagResult = document.getElementById('diag-result');
    document.querySelectorAll('#diag-chips .diag-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#diag-chips .diag-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const rec = DIAG_RECOMMENDATIONS[chip.dataset.diag];
        if (!rec) return;
        diagResult.classList.remove('hidden');
        diagResult.innerHTML = `
          <p>${escapeHtml(rec.text)}</p>
          <div class="diag-result-actions">
            ${rec.actions.map((a, i) => `<button type="button" class="btn btn-sm ${i === 0 ? 'btn-gold' : 'btn-primary'}" data-diag-act="${i}">${escapeHtml(a.label)} →</button>`).join('')}
          </div>
        `;
        diagResult.querySelectorAll('[data-diag-act]').forEach(btn => {
          btn.addEventListener('click', () => {
            const act = rec.actions[parseInt(btn.dataset.diagAct, 10)];
            if (act.tab === 'listening') {
              if (act.typeId) state.activeListeningType = act.typeId;
              if (act.stage) state.activeListeningStage = act.stage;
            } else if (act.tab === 'reading') {
              if (act.typeId) state.activeReadingType = act.typeId;
              if (act.stage) state.activeReadingStage = act.stage;
            } else if (act.tab === 'gym' && act.gymSub) {
              state.activeGymSub = act.gymSub;
            }
            switchTab(act.tab);
          });
        });
      });
    });

    const toggleRules = document.getElementById('btn-toggle-rules');
    const rulesBody = document.getElementById('exam-rules-body');
    if (toggleRules && rulesBody) {
      toggleRules.addEventListener('click', () => rulesBody.classList.toggle('hidden'));
    }

    document.getElementById('btn-global-speed').addEventListener('click', () => {
      const idx = SPEEDS.indexOf(state.playbackSpeed);
      state.playbackSpeed = SPEEDS[(idx + 1) % SPEEDS.length];
      saveState();
      if (activeAudio) activeAudio.playbackRate = state.playbackSpeed;
      showToast(`全局听力语速已设为 ${state.playbackSpeed}x`);
    });

    document.getElementById('btn-sfx-toggle').addEventListener('click', () => {
      state.sfxOn = !state.sfxOn;
      saveState();
      if (state.sfxOn) playSfxCorrect(1);
      showToast(state.sfxOn ? '叮咚音效已开启' : '叮咚音效已静音');
    });

    document.getElementById('btn-highlight-help').addEventListener('click', () => {
      state.highlighterOn = !state.highlighterOn;
      saveState();
      showToast(state.highlighterOn ? '阅读荧光笔已开启：点击文章任意句子即可高亮' : '阅读荧光笔已暂时关闭');
    });

    document.getElementById('btn-clear-resolved').addEventListener('click', () => {
      Object.keys(state.mistakes).forEach(k => {
        if (state.mistakes[k].resolved) delete state.mistakes[k];
      });
      saveState();
      renderVault();
      showToast('已清理所有标记掌握的错题');
    });

    document.getElementById('btn-export-vault').addEventListener('click', () => {
      downloadJson({ exportedAt: new Date().toISOString(), mistakes: state.mistakes }, 'ielts-decode-mistakes.json');
    });

    const modal = document.getElementById('backup-modal');
    const modalMsg = document.getElementById('backup-modal-msg');
    document.getElementById('btn-backup-modal').addEventListener('click', () => {
      modalMsg.textContent = '';
      modal.classList.remove('hidden');
    });
    document.getElementById('btn-close-backup').addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });

    document.getElementById('btn-download-backup').addEventListener('click', () => {
      downloadJson(state, `ielts-decode-backup-${new Date().toISOString().slice(0, 10)}.json`);
      modalMsg.textContent = '✅ 备份文件已下载！';
    });

    document.getElementById('input-import-backup').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = Object.assign(defaultState(), parsed);
          saveState();
          modalMsg.textContent = '✅ 进度已恢复，正在刷新页面视图...';
          switchTab(state.activeTab || 'dashboard');
        } catch (err) {
          modalMsg.textContent = '❌ 文件格式无效，请选择本网站导出的 JSON 文件。';
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('btn-reset-all').addEventListener('click', () => {
      if (!window.confirm('确定清空全部学习进度、XP 与错题记录吗？此操作不可撤销。')) return;
      state = defaultState();
      saveState();
      modal.classList.add('hidden');
      switchTab('dashboard');
      showToast('已重置全部学习进度');
    });

    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }

    updateHeaderAndBadges();
    switchTab(state.activeTab || 'dashboard');
  }

  function downloadJson(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
