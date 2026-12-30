/* IELTS Decode v2.3 · Multi-Account Local Auth, Isolated Storage & Cross-Device Sync Code */
(function () {
  'use strict';

  const AUTH_REGISTRY_KEY = 'ielts_decode_auth_registry_v1';
  const LEGACY_STATE_KEY = 'ielts_decode_state_v2';
  const USER_STATE_PREFIX = 'ielts_decode_user_state_v1_';

  // Pure-JS salted SHA-256 so password hashing works identically on https://, localhost, and offline file://
  function sha256Hex(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const maxWord = Math.pow(2, 32);
    const words = [];
    const utf8 = unescape(encodeURIComponent(String(ascii)));
    const lenBits = utf8.length * 8;
    const hash = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const k = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    const padded = utf8 + '\x80';
    for (let i = 0; i < padded.length; i++) {
      words[i >> 2] |= padded.charCodeAt(i) << ((3 - (i % 4)) * 8);
    }
    const totalWords = (((padded.length + 8) >> 6) + 1) * 16;
    while (words.length < totalWords) words.push(0);
    words[totalWords - 2] = Math.floor(lenBits / maxWord);
    words[totalWords - 1] = lenBits >>> 0;

    for (let j = 0; j < words.length; j += 16) {
      const w = words.slice(j, j + 16);
      for (let i = 16; i < 64; i++) {
        const s0 = rightRotate(w[i - 15], 7) ^ rightRotate(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        const s1 = rightRotate(w[i - 2], 17) ^ rightRotate(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      let [a, b, c, d, e, f, g, h] = hash;
      for (let i = 0; i < 64; i++) {
        const S1 = rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + k[i] + w[i]) | 0;
        const S0 = rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0;
        d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      hash[0] = (hash[0] + a) | 0; hash[1] = (hash[1] + b) | 0;
      hash[2] = (hash[2] + c) | 0; hash[3] = (hash[3] + d) | 0;
      hash[4] = (hash[4] + e) | 0; hash[5] = (hash[5] + f) | 0;
      hash[6] = (hash[6] + g) | 0; hash[7] = (hash[7] + h) | 0;
    }
    return hash.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
  }

  function randomSalt() {
    return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  }

  function normUserKey(username) {
    return String(username || '').trim().toLowerCase();
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getTodayLocal() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function loadRegistry() {
    try {
      const raw = localStorage.getItem(AUTH_REGISTRY_KEY);
      if (!raw) return { users: {}, currentUser: null, guestMode: false };
      const parsed = JSON.parse(raw);
      return {
        users: (parsed && parsed.users) || {},
        currentUser: (parsed && parsed.currentUser) || null,
        guestMode: Boolean(parsed && parsed.guestMode)
      };
    } catch (e) {
      return { users: {}, currentUser: null, guestMode: false };
    }
  }

  let registry = loadRegistry();

  function saveRegistry() {
    try {
      localStorage.setItem(AUTH_REGISTRY_KEY, JSON.stringify(registry));
    } catch (e) {}
  }

  function getCurrentUser() {
    if (!registry.currentUser) return null;
    return registry.users[registry.currentUser] || null;
  }

  function isGuest() {
    return Boolean(!getCurrentUser() && registry.guestMode);
  }

  function getRegisteredUsers() {
    return Object.values(registry.users || {});
  }

  function getActiveStorageKey() {
    const u = getCurrentUser();
    if (u) return USER_STATE_PREFIX + normUserKey(u.username);
    return LEGACY_STATE_KEY;
  }

  function encodeSyncCode(userObj, stateObj) {
    const payload = {
      v: 1,
      app: 'ielts-decode',
      user: {
        username: userObj.username,
        displayName: userObj.displayName,
        targetBand: userObj.targetBand || '7.0',
        passHash: userObj.passHash,
        salt: userObj.salt,
        createdAt: userObj.createdAt
      },
      state: stateObj
    };
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    const b64 = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return 'ID1:' + b64;
  }

  function decodeSyncCode(code) {
    const trimmed = String(code || '').trim();
    if (!trimmed.startsWith('ID1:')) throw new Error('同步码格式不正确，必须以 ID1: 开头');
    let b64 = trimmed.slice(4).replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);
    if (!parsed || !parsed.user || !parsed.user.username || !parsed.state) {
      throw new Error('同步码内容不完整或已损坏');
    }
    return parsed;
  }

  function registerUser(username, displayName, password, targetBand) {
    const cleanUser = String(username || '').trim();
    const key = normUserKey(cleanUser);
    if (cleanUser.length < 2 || cleanUser.length > 24) {
      return { ok: false, msg: '账号长度需为 2～24 个字符' };
    }
    if (String(password || '').length < 4) {
      return { ok: false, msg: '密码至少需要 4 位字符' };
    }
    if (registry.users[key]) {
      return { ok: false, msg: '该账号在本机已注册，请直接切到「账号登录」登录' };
    }

    const salt = randomSalt();
    const passHash = sha256Hex(`${salt}:${password}`);
    const today = getTodayLocal();
    const userObj = {
      username: cleanUser,
      displayName: String(displayName || '').trim() || cleanUser,
      targetBand: targetBand || '7.0',
      passHash,
      salt,
      createdAt: today,
      lastLogin: today
    };

    // Migrate existing guest/anonymous local progress ONLY when creating the first account or upgrading from guest mode
    const isFirstOrGuestUpgrade = Object.keys(registry.users).length === 0 || registry.guestMode;
    if (isFirstOrGuestUpgrade) {
      try {
        const legacyRaw = localStorage.getItem(LEGACY_STATE_KEY) || localStorage.getItem('ielts_decode_state_v1');
        if (legacyRaw) {
          const parsed = JSON.parse(legacyRaw);
          parsed.studentName = userObj.displayName;
          localStorage.setItem(USER_STATE_PREFIX + key, JSON.stringify(parsed));
        }
      } catch (e) {}
    }

    registry.users[key] = userObj;
    registry.currentUser = key;
    registry.guestMode = false;
    saveRegistry();
    return { ok: true, user: userObj };
  }

  function loginUser(username, password) {
    const key = normUserKey(username);
    const user = registry.users[key];
    if (!user) {
      return { ok: false, msg: '本机未找到该账号，请先点「免费注册」或用「换机同步码」恢复' };
    }
    const checkHash = sha256Hex(`${user.salt}:${password}`);
    if (checkHash !== user.passHash) {
      return { ok: false, msg: '密码不正确，请检查后再试' };
    }
    user.lastLogin = getTodayLocal();
    registry.currentUser = key;
    registry.guestMode = false;
    saveRegistry();
    return { ok: true, user };
  }

  function enterGuestMode() {
    registry.currentUser = null;
    registry.guestMode = true;
    saveRegistry();
  }

  function logoutUser() {
    registry.currentUser = null;
    registry.guestMode = false;
    saveRegistry();
  }

  function updateProfile(displayName, targetBand) {
    const u = getCurrentUser();
    if (!u) return false;
    u.displayName = String(displayName || '').trim() || u.username;
    u.targetBand = targetBand || u.targetBand || '7.0';
    saveRegistry();
    return true;
  }

  function changePassword(oldPass, newPass) {
    const u = getCurrentUser();
    if (!u) return { ok: false, msg: '请先登录账号' };
    if (sha256Hex(`${u.salt}:${oldPass}`) !== u.passHash) {
      return { ok: false, msg: '原密码不正确' };
    }
    if (String(newPass || '').length < 4) {
      return { ok: false, msg: '新密码至少需要 4 位字符' };
    }
    u.salt = randomSalt();
    u.passHash = sha256Hex(`${u.salt}:${newPass}`);
    saveRegistry();
    return { ok: true };
  }

  function importFromSyncCode(code) {
    try {
      const data = decodeSyncCode(code);
      const u = data.user;
      const key = normUserKey(u.username);
      const today = getTodayLocal();
      registry.users[key] = {
        username: u.username,
        displayName: u.displayName || u.username,
        targetBand: u.targetBand || '7.0',
        passHash: u.passHash || sha256Hex(`${randomSalt()}:1234`),
        salt: u.salt || randomSalt(),
        createdAt: u.createdAt || today,
        lastLogin: today
      };
      registry.currentUser = key;
      registry.guestMode = false;
      saveRegistry();
      localStorage.setItem(USER_STATE_PREFIX + key, JSON.stringify(data.state));
      return { ok: true, user: registry.users[key] };
    } catch (err) {
      return { ok: false, msg: err.message || '同步码解析失败，请确认完整复制了 ID1: 开头的内容' };
    }
  }

  /* ==================== UI HELPERS ==================== */
  function showAuthError(msg) {
    const el = document.getElementById('auth-error-msg');
    if (!el) return;
    if (!msg) {
      el.classList.add('hidden');
      el.textContent = '';
    } else {
      el.textContent = msg;
      el.classList.remove('hidden');
    }
  }

  function renderSavedUsersChips() {
    const wrap = document.getElementById('auth-saved-users');
    if (!wrap) return;
    const list = getRegisteredUsers();
    if (!list.length) {
      wrap.classList.add('hidden');
      wrap.innerHTML = '';
      return;
    }
    wrap.classList.remove('hidden');
    wrap.innerHTML =
      `<div class="auth-saved-label">本机已存账号（点一下快速填入登录）：</div>` +
      `<div class="auth-saved-chips">` +
      list.map(u => `
        <button type="button" class="auth-user-chip" data-fill-user="${escapeHtml(u.username)}">
          <span class="auth-chip-avatar">${escapeHtml((u.displayName || u.username).slice(0, 1).toUpperCase())}</span>
          <span>${escapeHtml(u.displayName || u.username)}</span>
          <small>@${escapeHtml(u.username)} · 目标${escapeHtml(u.targetBand || '7.0')}</small>
        </button>
      `).join('') +
      `</div>`;
  }

  function switchAuthMode(mode) {
    showAuthError('');
    document.querySelectorAll('[data-auth-mode]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.authMode === mode);
    });
    document.querySelectorAll('.auth-form-panel').forEach(panel => {
      panel.classList.toggle('active', panel.id === `auth-panel-${mode}`);
    });
  }

  function showAuthGate(preferredMode) {
    const gate = document.getElementById('auth-gate');
    if (!gate) return;
    renderSavedUsersChips();
    const hasUsers = getRegisteredUsers().length > 0;
    switchAuthMode(preferredMode || (hasUsers ? 'login' : 'register'));
    gate.classList.remove('hidden');
  }

  function hideAuthGate() {
    const gate = document.getElementById('auth-gate');
    if (gate) gate.classList.add('hidden');
  }

  function openAccountModal() {
    const u = getCurrentUser();
    if (!u) {
      showAuthGate(getRegisteredUsers().length ? 'login' : 'register');
      return;
    }
    const modal = document.getElementById('account-modal');
    if (!modal) return;
    const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText('acct-username-label', `@${u.username}`);
    setText('acct-created-label', `注册于 ${u.createdAt || '-'} · 最近登录 ${u.lastLogin || '-'}`);
    setText('acct-device-count', `本机共保存 ${getRegisteredUsers().length} 个独立学习账号`);
    setVal('acct-display-input', u.displayName || '');
    setVal('acct-band-select', u.targetBand || '7.0');
    setVal('acct-sync-output', '');
    setVal('acct-sync-import-input', '');
    setVal('acct-old-pass', '');
    setVal('acct-new-pass', '');
    modal.classList.remove('hidden');
  }

  function closeAccountModal() {
    const modal = document.getElementById('account-modal');
    if (modal) modal.classList.add('hidden');
  }

  function notifyAppReload(toastMsg) {
    if (window.IDApp && window.IDApp.reloadForCurrentUser) {
      window.IDApp.reloadForCurrentUser();
    }
    if (toastMsg && window.IDApp && window.IDApp.showToast) {
      window.IDApp.showToast(toastMsg);
    }
  }

  function initAuthUI() {
    // Switch auth tabs
    document.querySelectorAll('[data-auth-mode]').forEach(btn => {
      btn.addEventListener('click', () => switchAuthMode(btn.dataset.authMode));
    });

    // Quick fill saved user chip
    const savedWrap = document.getElementById('auth-saved-users');
    if (savedWrap) {
      savedWrap.addEventListener('click', e => {
        const chip = e.target.closest('[data-fill-user]');
        if (!chip) return;
        switchAuthMode('login');
        const inp = document.getElementById('login-username');
        const pw = document.getElementById('login-password');
        if (inp) inp.value = chip.dataset.fillUser;
        if (pw) { pw.value = ''; pw.focus(); }
      });
    }

    // Login form
    const loginForm = document.getElementById('auth-panel-login');
    if (loginForm) {
      loginForm.addEventListener('submit', e => {
        e.preventDefault();
        const u = document.getElementById('login-username').value;
        const p = document.getElementById('login-password').value;
        const res = loginUser(u, p);
        if (!res.ok) { showAuthError(res.msg); return; }
        document.getElementById('login-password').value = '';
        hideAuthGate();
        notifyAppReload(`欢迎回来，${res.user.displayName}！已加载你的专属听读档案`);
      });
    }

    // Register form
    const regForm = document.getElementById('auth-panel-register');
    if (regForm) {
      regForm.addEventListener('submit', e => {
        e.preventDefault();
        const u = document.getElementById('reg-username').value;
        const d = document.getElementById('reg-display').value;
        const p1 = document.getElementById('reg-password').value;
        const p2 = document.getElementById('reg-password2').value;
        const band = document.getElementById('reg-band').value;
        if (p1 !== p2) { showAuthError('两次输入的密码不一致'); return; }
        const res = registerUser(u, d, p1, band);
        if (!res.ok) { showAuthError(res.msg); return; }
        regForm.reset();
        hideAuthGate();
        notifyAppReload(`账号创建成功！欢迎 ${res.user.displayName}（目标 Band ${res.user.targetBand}）`);
      });
    }

    // Sync code login form
    const syncForm = document.getElementById('auth-panel-sync');
    if (syncForm) {
      syncForm.addEventListener('submit', e => {
        e.preventDefault();
        const code = document.getElementById('gate-sync-input').value;
        const res = importFromSyncCode(code);
        if (!res.ok) { showAuthError(res.msg); return; }
        document.getElementById('gate-sync-input').value = '';
        hideAuthGate();
        notifyAppReload(`跨设备同步成功！已恢复 ${res.user.displayName} 的全部学习与打卡记录`);
      });
    }

    // Guest trial button & close button
    const enterGuestAndClose = () => {
      if (!getCurrentUser()) enterGuestMode();
      hideAuthGate();
      notifyAppReload('已进入游客体验模式（点击右上角随时登录注册保存账号）');
    };
    const guestBtn = document.getElementById('btn-guest-enter');
    if (guestBtn) guestBtn.addEventListener('click', enterGuestAndClose);

    const closeGateBtn = document.getElementById('btn-auth-close');
    if (closeGateBtn) {
      closeGateBtn.addEventListener('click', () => {
        if (!getCurrentUser()) enterGuestMode();
        hideAuthGate();
        if (window.IDApp && window.IDApp.reloadForCurrentUser) window.IDApp.reloadForCurrentUser();
      });
    }

    const authGateBg = document.getElementById('auth-gate');
    if (authGateBg) {
      authGateBg.addEventListener('click', e => {
        if (e.target === authGateBg) {
          if (!getCurrentUser()) enterGuestMode();
          hideAuthGate();
          if (window.IDApp && window.IDApp.reloadForCurrentUser) window.IDApp.reloadForCurrentUser();
        }
      });
    }

    // Header account center button
    const hdrAcctBtn = document.getElementById('btn-account-center');
    if (hdrAcctBtn) hdrAcctBtn.addEventListener('click', openAccountModal);

    // Account modal controls
    const closeAcctBtn = document.getElementById('btn-acct-close');
    if (closeAcctBtn) closeAcctBtn.addEventListener('click', closeAccountModal);
    const acctModal = document.getElementById('account-modal');
    if (acctModal) {
      acctModal.addEventListener('click', e => {
        if (e.target === acctModal) closeAccountModal();
      });
    }

    const saveProfBtn = document.getElementById('btn-acct-save-profile');
    if (saveProfBtn) {
      saveProfBtn.addEventListener('click', () => {
        const d = document.getElementById('acct-display-input').value;
        const b = document.getElementById('acct-band-select').value;
        if (updateProfile(d, b)) {
          if (window.IDApp && window.IDApp.getState) {
            const st = window.IDApp.getState();
            st.studentName = getCurrentUser().displayName;
            window.IDApp.saveState();
          }
          notifyAppReload('个人资料与目标分数已保存！');
          closeAccountModal();
        }
      });
    }

    const genSyncBtn = document.getElementById('btn-acct-gen-sync');
    if (genSyncBtn) {
      genSyncBtn.addEventListener('click', () => {
        const u = getCurrentUser();
        const st = window.IDApp && window.IDApp.getState ? window.IDApp.getState() : {};
        if (!u) return;
        const code = encodeSyncCode(u, st);
        const out = document.getElementById('acct-sync-output');
        if (out) { out.value = code; out.select(); }
        if (window.IDApp && window.IDApp.copyToClipboard) {
          window.IDApp.copyToClipboard(code, '换机同步码已生成并复制！发到自己微信即可在新设备导入');
        }
      });
    }

    const impSyncBtn = document.getElementById('btn-acct-import-sync');
    if (impSyncBtn) {
      impSyncBtn.addEventListener('click', () => {
        const code = document.getElementById('acct-sync-import-input').value;
        const res = importFromSyncCode(code);
        if (!res.ok) {
          if (window.IDApp && window.IDApp.showToast) window.IDApp.showToast(res.msg);
          return;
        }
        closeAccountModal();
        notifyAppReload(`已通过同步码恢复 ${res.user.displayName} 的全部数据！`);
      });
    }

    const chPassBtn = document.getElementById('btn-acct-change-pass');
    if (chPassBtn) {
      chPassBtn.addEventListener('click', () => {
        const oldP = document.getElementById('acct-old-pass').value;
        const newP = document.getElementById('acct-new-pass').value;
        const res = changePassword(oldP, newP);
        if (!res.ok) {
          if (window.IDApp && window.IDApp.showToast) window.IDApp.showToast(res.msg);
          return;
        }
        document.getElementById('acct-old-pass').value = '';
        document.getElementById('acct-new-pass').value = '';
        if (window.IDApp && window.IDApp.showToast) window.IDApp.showToast('✅ 密码已修改成功！');
      });
    }

    const switchBtn = document.getElementById('btn-acct-switch');
    if (switchBtn) {
      switchBtn.addEventListener('click', () => {
        closeAccountModal();
        showAuthGate('register');
      });
    }

    const logoutBtn = document.getElementById('btn-acct-logout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        logoutUser();
        closeAccountModal();
        showAuthGate('login');
        notifyAppReload('已安全退出当前账号');
      });
    }

    // Escape closes modals
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (acctModal && !acctModal.classList.contains('hidden')) closeAccountModal();
    });

    // Show welcome auth gate on first visit when neither logged in nor guest
    if (!getCurrentUser() && !isGuest()) {
      showAuthGate();
    }
  }

  window.IDAuth = {
    getCurrentUser,
    isGuest,
    getRegisteredUsers,
    getActiveStorageKey,
    showAuthGate,
    hideAuthGate,
    openAccountModal,
    closeAccountModal,
    registerUser,
    loginUser,
    logoutUser,
    enterGuestMode,
    updateProfile,
    changePassword,
    encodeSyncCode,
    decodeSyncCode,
    importFromSyncCode
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuthUI);
  } else {
    initAuthUI();
  }
})();
