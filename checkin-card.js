/* IELTS Decode v2.3 · WeChat Check-In Studio (Retina Poster Canvas + Short Report + Group #接龙) */
(function () {
  'use strict';

  const WEEKDAYS_ZH = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  let activeMode = 'poster';
  let posterIncludeTop3 = true;
  let shortIncludeTop3 = false;
  let lastPosterDataUrl = '';

  function getApp() {
    return window.IDApp || null;
  }

  function getTodayWeekdayLabel(dateStr) {
    const parts = String(dateStr || '').split('-').map(Number);
    if (parts.length !== 3) return '';
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    return WEEKDAYS_ZH[d.getDay()] || '';
  }

  function collectSnapshot() {
    const App = getApp();
    if (!App) return null;
    const st = App.getState();
    const authUser = window.IDAuth && window.IDAuth.getCurrentUser ? window.IDAuth.getCurrentUser() : null;
    const today = App.getTodayStr();
    const daily = App.getTodaySummary();
    const streak = App.computeStreak();
    const lvInfo = App.getLevelInfo(st.xp || 0);
    const checkedInToday = Boolean(st.checkedInDates && st.checkedInDates[today]);

    const lTypes = App.getMergedListeningTypes();
    const rTypes = App.getMergedReadingTypes();
    const allTypes = lTypes.concat(rTypes);
    const masteredTypes = allTypes.filter(t => App.isTypeMastered(t.id)).length;

    let totalScore = 0;
    let totalQs = 0;
    Object.values(st.gradedSets || {}).forEach(g => {
      if (g && g.total) { totalScore += g.score; totalQs += g.total; }
    });
    const accuracyText = totalQs ? `${Math.round((totalScore / totalQs) * 100)}%` : '热身中';

    const gStats = st.gymStats || {};
    const pStats = st.proStats || {};
    const eStats = st.examinerStats || {};
    const aStats = st.assocStats || {};
    const totalDrillsCleared =
      Object.values(gStats.buzzerSolved || {}).filter(x => x && x.verdict === 'perfect').length +
      Object.values(gStats.bracketSolved || {}).filter(x => x && x.zoneOk && x.wordOk).length +
      Object.keys(gStats.matchCleared || {}).length +
      Object.values(gStats.blitzSolved || {}).filter(x => x && x.correct).length +
      Object.values(pStats.scanSolved || {}).filter(x => x && x.ok).length +
      Object.values(eStats.predictSolved || {}).filter(x => x && x.ok).length +
      Object.values(eStats.roleplaySolved || {}).filter(x => x && x.ok).length +
      Object.values(aStats.radarSolved || {}).filter(x => x && x.ok).length +
      Object.values(aStats.earSolved || {}).filter(x => x && x.ok).length +
      Object.values(aStats.readSolved || {}).filter(x => x && x.bridgeOk).length;

    const badgesList = App.BADGES || [];
    const badgesUnlocked = badgesList.filter(b => st.badgesUnlocked && st.badgesUnlocked[b.id]).length;

    const goals = [
      { key: 'listen', label: '听力精练 / 出答案雷达', shortLbl: '听', cur: daily.listen, target: 2, color: '#1f538d' },
      { key: 'read', label: '阅读题型 / 极速扫读', shortLbl: '读', cur: daily.read, target: 2, color: '#1d6f5c' },
      { key: 'arcade', label: '趣味闯关 / 拍灯同替', shortLbl: '闯', cur: daily.arcade, target: 3, color: '#b47012' },
      { key: 'accuracy', label: '正确率专训 / 考官预判', shortLbl: '准', cur: daily.accuracy, target: 2, color: '#5b35b5' },
      { key: 'mockVault', label: '限时模考 / 错题复盘', shortLbl: '考', cur: daily.mockVault, target: 1, color: '#c84b2c' }
    ];
    const doneGoals = goals.filter(g => g.cur >= g.target).length;

    const name = (authUser && authUser.displayName) || st.studentName || '雅思考生';
    const targetBand = (authUser && authUser.targetBand) || '7.0';
    const top3 = (daily.highlights || []).slice(-3).reverse();

    return {
      today,
      weekday: getTodayWeekdayLabel(today),
      name,
      targetBand,
      isLoggedIn: Boolean(authUser),
      lv: lvInfo.cur.lv,
      lvTitle: lvInfo.cur.title,
      xp: st.xp || 0,
      todayXp: daily.xpEarned || 0,
      streak,
      checkedInToday,
      goals,
      doneGoals,
      masteredTypes,
      totalTypes: allTypes.length || 14,
      accuracyText,
      totalQs,
      totalDrillsCleared,
      badgesUnlocked,
      badgesTotal: badgesList.length || 6,
      top3
    };
  }

  function buildShortReport(includeTop3) {
    const s = collectSnapshot();
    if (!s) return '';
    const goalLine = s.goals.map(g => `${g.shortLbl}${g.cur}/${g.target}`).join(' · ');
    const statusStamp = s.checkedInToday ? '✅已签到' : '🔥学习中';
    const lines = [
      `📅 ${s.today}（${s.weekday}）｜${s.name}（目标 ${s.targetBand}）｜🔥连签 ${s.streak} 天 ${statusStamp}`,
      `🎯 今日听读：${goalLine}（达标 ${s.doneGoals}/5 项｜今日 +${s.todayXp} XP）`,
      `🏆 累计破题：Lv.${s.lv} ${s.lvTitle}｜通关 ${s.masteredTypes}/${s.totalTypes} 类题型｜实战正确率 ${s.accuracyText}｜破关 ${s.totalDrillsCleared} 题`
    ];
    if (includeTop3 && s.top3.length) {
      lines.push(`✨ 今日亮点：${s.top3.join(' / ')}`);
    }
    return lines.join('\n');
  }

  function buildChainReport() {
    const s = collectSnapshot();
    if (!s) return '';
    const md = s.today.slice(5).replace('-', '/');
    const goalStr = s.goals.map(g => `${g.shortLbl}${g.cur}/${g.target}`).join(' ');
    const tag = s.doneGoals >= 5 ? '5/5满勤✅' : (s.checkedInToday ? `已签到✅(${s.doneGoals}/5)` : `${s.doneGoals}/5`);
    return `${md} ${s.name}(目标${s.targetBand})｜连签${s.streak}天｜${goalStr}｜${tag}｜Lv.${s.lv}(${s.xp}XP)`;
  }

  /* ==================== CANVAS RETINA POSTER RENDERER ==================== */
  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function fitText(ctx, text, maxW) {
    const str = String(text || '');
    if (ctx.measureText(str).width <= maxW) return str;
    let out = str;
    while (out.length > 1 && ctx.measureText(out + '…').width > maxW) {
      out = out.slice(0, -1);
    }
    return out + '…';
  }

  function renderPosterCanvas(includeTop3) {
    const canvas = document.getElementById('checkin-poster-canvas');
    const s = collectSnapshot();
    if (!canvas || !s) return '';

    const W = 750;
    const H = includeTop3 ? 1150 : 960;
    const dpr = 2;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const fontSans = '-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

    // 1. Warm editorial background
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#f7f3eb');
    bgGrad.addColorStop(1, '#ede5d7');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle decorative circles
    ctx.save();
    ctx.fillStyle = 'rgba(31, 83, 141, 0.06)';
    ctx.beginPath(); ctx.arc(690, 90, 140, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(29, 111, 92, 0.06)';
    ctx.beginPath(); ctx.arc(60, H - 80, 120, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // 2. Main card container
    const cardX = 28, cardY = 28, cardW = W - 56, cardH = H - 56;
    ctx.save();
    ctx.shadowColor = 'rgba(24, 34, 48, 0.13)';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 10;
    roundRectPath(ctx, cardX, cardY, cardW, cardH, 28);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();

    // 3. Dark editorial header banner
    const headH = 198;
    ctx.save();
    roundRectPath(ctx, cardX, cardY, cardW, headH, 28);
    ctx.clip();
    const headGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + headH);
    headGrad.addColorStop(0, '#162336');
    headGrad.addColorStop(0.6, '#1f3b5c');
    headGrad.addColorStop(1, '#1d5650');
    ctx.fillStyle = headGrad;
    ctx.fillRect(cardX, cardY, cardW, headH);
    // Straighten bottom corners of header
    ctx.fillRect(cardX, cardY + headH - 30, cardW, 30);
    ctx.restore();

    const innerX = cardX + 30;
    const innerW = cardW - 60;

    // Brand mark box
    roundRectPath(ctx, innerX, cardY + 28, 52, 52, 14);
    ctx.fillStyle = '#d98a1c';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 22px ${fontSans}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ID', innerX + 26, cardY + 55);

    // Brand title
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 24px ${fontSans}`;
    ctx.fillText('IELTS Decode · 微信学习打卡', innerX + 66, cardY + 52);
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = `600 15px ${fontSans}`;
    ctx.fillText('雅思听读破题工坊 · 要领 · 精讲 · 实战 · 举一反三', innerX + 66, cardY + 76);

    // Date pill right
    const datePillText = `${s.today} ${s.weekday}`;
    ctx.font = `700 15px ${fontSans}`;
    const dpW = ctx.measureText(datePillText).width + 26;
    roundRectPath(ctx, innerX + innerW - dpW, cardY + 34, dpW, 34, 17);
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fill();
    ctx.fillStyle = '#ffe5b0';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(datePillText, innerX + innerW - dpW / 2, cardY + 51);

    // Student row inside header
    const stuY = cardY + 132;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 30px ${fontSans}`;
    ctx.fillText(fitText(ctx, s.name, 310), innerX, stuY);

    // Target Band & Level pills
    const bandTxt = `🎯 目标 Band ${s.targetBand}`;
    const lvTxt = `Lv.${s.lv} ${s.lvTitle} · ${s.xp} XP`;
    ctx.font = `700 15px ${fontSans}`;
    const bandW = ctx.measureText(bandTxt).width + 24;
    const lvW = ctx.measureText(lvTxt).width + 24;

    roundRectPath(ctx, innerX, stuY + 16, bandW, 32, 16);
    ctx.fillStyle = 'rgba(217, 138, 28, 0.28)';
    ctx.fill();
    ctx.fillStyle = '#ffd98a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(bandTxt, innerX + bandW / 2, stuY + 32);

    roundRectPath(ctx, innerX + bandW + 10, stuY + 16, lvW, 32, 16);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.fill();
    ctx.fillStyle = '#d9f5e8';
    ctx.fillText(lvTxt, innerX + bandW + 10 + lvW / 2, stuY + 32);

    // Check-in stamp badge right inside header
    const stampTxt = s.checkedInToday ? '✅ 今日已打卡' : '🔥 打卡冲刺中';
    ctx.font = `800 16px ${fontSans}`;
    const stampW = ctx.measureText(stampTxt).width + 28;
    roundRectPath(ctx, innerX + innerW - stampW, stuY - 22, stampW, 42, 21);
    ctx.fillStyle = s.checkedInToday ? '#1f8a5b' : '#c84b2c';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillText(stampTxt, innerX + innerW - stampW / 2, stuY - 1);

    // 4. Streak & Today Hero Bar
    let y = cardY + headH + 22;
    const streakH = 114;
    roundRectPath(ctx, innerX, y, innerW, streakH, 20);
    const stGrad = ctx.createLinearGradient(innerX, y, innerX + innerW, y + streakH);
    stGrad.addColorStop(0, '#fff7e8');
    stGrad.addColorStop(1, '#f4efe6');
    ctx.fillStyle = stGrad;
    ctx.fill();
    ctx.strokeStyle = '#e8d2a6';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Streak left
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#b47012';
    ctx.font = `800 16px ${fontSans}`;
    ctx.fillText('🔥 连续打卡纪录', innerX + 24, y + 36);
    ctx.fillStyle = '#19222d';
    ctx.font = `900 42px ${fontSans}`;
    ctx.fillText(`${s.streak}`, innerX + 24, y + 88);
    const numW = ctx.measureText(`${s.streak}`).width;
    ctx.fillStyle = '#5a6573';
    ctx.font = `700 18px ${fontSans}`;
    ctx.fillText('天', innerX + 32 + numW, y + 86);

    // Divider
    ctx.strokeStyle = '#e2d7c5';
    ctx.beginPath();
    ctx.moveTo(innerX + 220, y + 22);
    ctx.lineTo(innerX + 220, y + streakH - 22);
    ctx.stroke();

    // Today summary right
    ctx.fillStyle = '#1d6f5c';
    ctx.font = `800 16px ${fontSans}`;
    ctx.fillText('🎯 今日 5 项听读目标进度', innerX + 246, y + 36);
    ctx.fillStyle = '#19222d';
    ctx.font = `800 28px ${fontSans}`;
    ctx.fillText(`已完成 ${s.doneGoals} / 5 项`, innerX + 246, y + 76);
    ctx.fillStyle = '#627080';
    ctx.font = `600 15px ${fontSans}`;
    ctx.fillText(`今日新增经验 +${s.todayXp} XP · 累计 ${s.xp} XP`, innerX + 246, y + 100);

    // 5. 5 Core Goals Visual Bars
    y += streakH + 20;
    const goalBoxH = 314;
    roundRectPath(ctx, innerX, y, innerW, goalBoxH, 20);
    ctx.fillStyle = '#fbfaf7';
    ctx.fill();
    ctx.strokeStyle = '#e8e2d7';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#19222d';
    ctx.font = `800 19px ${fontSans}`;
    ctx.fillText('📊 今日听读提分明细', innerX + 24, y + 36);

    let gy = y + 74;
    const barX = innerX + 236;
    const barW = innerW - 336;
    s.goals.forEach(g => {
      const done = g.cur >= g.target;
      const ratio = Math.min(1, g.cur / g.target);

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#25313f';
      ctx.font = `700 17px ${fontSans}`;
      ctx.fillText(g.label, innerX + 24, gy);

      // Track
      roundRectPath(ctx, barX, gy - 9, barW, 18, 9);
      ctx.fillStyle = '#e7e1d6';
      ctx.fill();

      // Fill
      if (ratio > 0) {
        const fillW = Math.max(18, Math.round(barW * ratio));
        roundRectPath(ctx, barX, gy - 9, fillW, 18, 9);
        ctx.fillStyle = done ? '#1e7a4f' : g.color;
        ctx.fill();
      }

      // Count right
      ctx.textAlign = 'right';
      ctx.fillStyle = done ? '#1e7a4f' : '#4d5a69';
      ctx.font = `800 17px ${fontSans}`;
      ctx.fillText(`${g.cur} / ${g.target}${done ? ' ✓' : ''}`, innerX + innerW - 22, gy);
      gy += 50;
    });

    // 6. 3-Column Cumulative Mastery Strip
    y += goalBoxH + 20;
    const kpiGap = 14;
    const kpiW = (innerW - kpiGap * 2) / 3;
    const kpiH = 110;
    const kpis = [
      { label: '题型四步通关', val: `${s.masteredTypes}`, sub: `/ ${s.totalTypes} 大模块`, color: '#1f538d' },
      { label: '实战累计正确率', val: s.accuracyText, sub: s.totalQs ? `已批改 ${s.totalQs} 题` : '去做套实战吧', color: '#1d6f5c' },
      { label: '破关特训与预判', val: `${s.totalDrillsCleared}`, sub: '拍灯/扫读/预判', color: '#5b35b5' }
    ];

    kpis.forEach((k, idx) => {
      const kx = innerX + idx * (kpiW + kpiGap);
      roundRectPath(ctx, kx, y, kpiW, kpiH, 16);
      ctx.fillStyle = '#f4efe6';
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = k.color;
      ctx.font = `800 30px ${fontSans}`;
      ctx.fillText(k.val, kx + kpiW / 2, y + 48);

      ctx.fillStyle = '#73808e';
      ctx.font = `600 14px ${fontSans}`;
      ctx.fillText(k.sub, kx + kpiW / 2, y + 71);

      ctx.fillStyle = '#3c4957';
      ctx.font = `700 15px ${fontSans}`;
      ctx.fillText(k.label, kx + kpiW / 2, y + 95);
    });

    // 7. Optional Today Highlights Top 3
    y += kpiH + 20;
    if (includeTop3) {
      const topH = 172;
      roundRectPath(ctx, innerX, y, innerW, topH, 18);
      ctx.fillStyle = '#eef7f2';
      ctx.fill();
      ctx.strokeStyle = '#bedfcd';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#1d6f5c';
      ctx.font = `800 18px ${fontSans}`;
      ctx.fillText('✨ 今日提分收获亮点（Top 3）', innerX + 22, y + 36);

      if (s.top3.length) {
        let ty = y + 72;
        s.top3.forEach((txt, idx) => {
          ctx.fillStyle = '#1a2430';
          ctx.font = `700 17px ${fontSans}`;
          ctx.fillText(fitText(ctx, `${idx + 1}. ${txt}`, innerW - 44), innerX + 22, ty);
          ty += 36;
        });
      } else {
        ctx.fillStyle = '#3b4a59';
        ctx.font = `700 17px ${fontSans}`;
        ctx.fillText('「听懂出答案窗口 + 看穿考官造坑逻辑 = 雅思听读稳拿高分」', innerX + 22, y + 88);
        ctx.fillStyle = '#6c7a89';
        ctx.font = `600 15px ${fontSans}`;
        ctx.fillText('完成任意 1 次听读实战、拍灯抓窗或考官预判，这里会自动生成你的今日高光！', innerX + 22, y + 124);
      }
    }

    // 8. Footer
    const footY = cardY + cardH - 24;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#6f7c8a';
    ctx.font = `600 14.5px ${fontSans}`;
    ctx.fillText('IELTS Decode · 雅思听读破题工坊 · 坚持打卡见证提分', innerX, footY);

    ctx.textAlign = 'right';
    ctx.fillText(`破题勋章 ${s.badgesUnlocked}/${s.badgesTotal}`, innerX + innerW, footY);

    try {
      return canvas.toDataURL('image/png');
    } catch (e) {
      return '';
    }
  }

  function refreshModalViews() {
    const s = collectSnapshot();
    if (!s) return;

    const img = document.getElementById('checkin-poster-img');
    const shortBox = document.getElementById('checkin-short-preview');
    const chainBox = document.getElementById('checkin-chain-preview');
    const signBtn = document.getElementById('btn-modal-daily-sign');

    lastPosterDataUrl = renderPosterCanvas(posterIncludeTop3);
    if (img && lastPosterDataUrl) img.src = lastPosterDataUrl;
    if (shortBox) shortBox.textContent = buildShortReport(shortIncludeTop3);
    if (chainBox) chainBox.textContent = buildChainReport();

    if (signBtn) {
      if (s.checkedInToday) {
        signBtn.textContent = `✅ 今日已打卡（已连签 ${s.streak} 天）`;
        signBtn.classList.add('is-signed');
      } else {
        signBtn.textContent = '✅ 确认今日打卡签到 (+30 XP)';
        signBtn.classList.remove('is-signed');
      }
    }
  }

  function switchCheckinMode(mode) {
    activeMode = mode || 'poster';
    document.querySelectorAll('[data-checkin-mode]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.checkinMode === activeMode);
    });
    document.querySelectorAll('.checkin-subpanel').forEach(p => {
      p.classList.toggle('active', p.id === `checkin-mode-${activeMode}`);
    });
  }

  function openCheckinModal(mode) {
    const modal = document.getElementById('checkin-modal');
    if (!modal) return;
    switchCheckinMode(mode || 'poster');
    refreshModalViews();
    modal.classList.remove('hidden');
  }

  function closeCheckinModal() {
    const modal = document.getElementById('checkin-modal');
    if (modal) modal.classList.add('hidden');
  }

  function downloadPosterPng() {
    const App = getApp();
    if (!lastPosterDataUrl) lastPosterDataUrl = renderPosterCanvas(posterIncludeTop3);
    if (!lastPosterDataUrl) {
      if (App) App.showToast('海报生成失败，请改用精简文字打卡');
      return;
    }
    const ua = (navigator.userAgent || '').toLowerCase();
    if (ua.includes('micromessenger')) {
      if (App) App.showToast('微信内请直接「长按上方打卡海报图」保存或转发给好友/群聊！');
      return;
    }
    try {
      const a = document.createElement('a');
      a.href = lastPosterDataUrl;
      a.download = `IELTS_Decode_微信打卡_${App ? App.getTodayStr() : 'today'}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      if (App) App.showToast('✅ 高清微信打卡海报已保存，可直接发朋友圈或学习群！');
    } catch (e) {
      if (App) App.showToast('请长按或右键上方图片保存！');
    }
  }

  function initCheckinCard() {
    const modal = document.getElementById('checkin-modal');
    if (!modal) return;

    // Header check-in button
    const hdrBtn = document.getElementById('btn-open-checkin');
    if (hdrBtn) hdrBtn.addEventListener('click', () => openCheckinModal('poster'));

    // Mode tabs inside modal
    document.querySelectorAll('[data-checkin-mode]').forEach(btn => {
      btn.addEventListener('click', () => switchCheckinMode(btn.dataset.checkinMode));
    });

    // Close handlers
    const btnClose = document.getElementById('btn-checkin-close');
    if (btnClose) btnClose.addEventListener('click', closeCheckinModal);
    modal.addEventListener('click', e => {
      if (e.target === modal) closeCheckinModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeCheckinModal();
    });

    // Daily check-in button inside modal
    const signBtn = document.getElementById('btn-modal-daily-sign');
    if (signBtn) {
      signBtn.addEventListener('click', () => {
        const App = getApp();
        if (App && App.performDailyCheckin) {
          App.performDailyCheckin();
          refreshModalViews();
        }
      });
    }

    // Poster controls
    const chkPosterTop3 = document.getElementById('chk-checkin-poster-top3');
    if (chkPosterTop3) {
      chkPosterTop3.addEventListener('change', () => {
        posterIncludeTop3 = chkPosterTop3.checked;
        refreshModalViews();
      });
    }
    const btnDl = document.getElementById('btn-checkin-download');
    if (btnDl) btnDl.addEventListener('click', downloadPosterPng);

    // Short report controls
    const chkShortTop3 = document.getElementById('chk-checkin-short-top3');
    if (chkShortTop3) {
      chkShortTop3.addEventListener('change', () => {
        shortIncludeTop3 = chkShortTop3.checked;
        refreshModalViews();
      });
    }
    const copyShort = () => {
      const App = getApp();
      if (App) App.copyToClipboard(buildShortReport(shortIncludeTop3), '✅ 微信精简打卡文案已复制，发学习群超清爽！');
    };
    const btnCopyShort = document.getElementById('btn-checkin-copy-short');
    if (btnCopyShort) btnCopyShort.addEventListener('click', copyShort);
    const btnQuickShort = document.getElementById('btn-checkin-quick-short');
    if (btnQuickShort) btnQuickShort.addEventListener('click', copyShort);

    // Single-line chain controls
    const copyChain = () => {
      const App = getApp();
      if (App) App.copyToClipboard(buildChainReport(), '✅ 单行微信群 #接龙 文案已复制！');
    };
    const btnCopyChain = document.getElementById('btn-checkin-copy-chain');
    if (btnCopyChain) btnCopyChain.addEventListener('click', copyChain);
    const btnQuickChain = document.getElementById('btn-checkin-quick-chain');
    if (btnQuickChain) btnQuickChain.addEventListener('click', copyChain);
  }

  window.IDCheckin = {
    openCheckinModal,
    closeCheckinModal,
    refreshModalViews,
    buildShortReport,
    buildChainReport,
    collectSnapshot,
    downloadPosterPng
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCheckinCard);
  } else {
    initCheckinCard();
  }
})();
