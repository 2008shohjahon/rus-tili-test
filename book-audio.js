/* ============================================================
   BOOK AUDIO ENGINE — Kitob bo'limi uchun 60 FPS audio-matn
   sinxronizatsiyasi (Progressive Bold, 0% Layout Shift,
   Click-to-Seek, Smooth Auto-Scroll, Uzluksiz Auto-Flip)
   ============================================================ */
(function () {
  'use strict';

  const LEAD_SEC = 0.08; // 80ms vizual oldindan reaksiya (qalinlashish audioga aniq yetib borishi uchun)
  const AUDIO_BASE = 'audio';

  const SVG_MIC = `<svg class="bk-au-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8.5" y1="21" x2="15.5" y2="21"/></svg>`;
  const SVG_PAUSE = `<svg class="bk-au-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4.5" height="16" rx="1.4"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.4"/></svg>`;
  const SVG_PLAY = `<svg class="bk-au-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.5 4.8c0-.9 1-1.45 1.75-.98l10.6 6.7a1.15 1.15 0 0 1 0 1.96l-10.6 6.7c-.75.47-1.75-.08-1.75-.98V4.8z"/></svg>`;
  const SVG_MIC_WAVE = `<svg class="bk-au-svg" viewBox="0 0 26 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="6" height="11" rx="3"/><path d="M2 10.5a6 6 0 0 0 12 0"/><line x1="8" y1="16.5" x2="8" y2="20.5"/><line x1="5" y1="20.5" x2="11" y2="20.5"/><path d="M16.5 8.5a4.5 4.5 0 0 1 0 6"/><path d="M19.5 5.8a8.2 8.2 0 0 1 0 11.4"/><path d="M22.5 3.4a11.8 11.8 0 0 1 0 16.2"/></svg>`;
  const SVG_STOP = `<svg class="bk-au-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>`;
  const SVG_SPIN = `<svg class="bk-au-svg bk-au-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.2-8.56"/></svg>`;

  const audio = new Audio();
  audio.preload = 'auto';

  const S = {
    adapter: null,          // BookReader tomonidan beriladigan interfeys
    topic: '',
    pageIndex: -1,          // 1..N (0 = muqova)
    qNum: null,
    mode: 'idle',           // 'idle' | 'single' | 'continuous'
    status: 'idle',         // 'idle' | 'loading' | 'playing' | 'paused'
    timings: [],            // [{ w, start, end }, ...]
    wordEls: [],            // Joriy sahifadagi .bk-word DOM elementlari
    zoomWordEls: [],        // Zoom oynasi ochiq bo'lsa, undagi .bk-word lar
    bodyEl: null,
    sheetEl: null,
    lastAppliedIdx: -1,
    rafId: 0,
    runId: 0,               // Asinxron yuklanish poygalarini bekor qilish uchun
    autoFlipping: false,
    autoTimer: 0,
    userScrollUntil: 0,
    timingsCache: new Map(), // "topic:num" -> timings[] | null
    manifest: null,
    manifestPromise: null
  };

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function hasAlnum(tok) {
    try {
      return /[\p{L}\p{N}]/u.test(tok);
    } catch (e) {
      return /[A-Za-z0-9\u0400-\u04FF\u00C0-\u024F]/.test(tok);
    }
  }

  /**
   * Matn blokini (`**qalin**` belgilarini saqlagan holda) 0% layout shift beruvchi
   * `<span class="bk-word" data-wi="k" data-text="...">` elementlariga ajratadi.
   * Tokenizatsiya qoidasi `scripts/generate_book_audio.py` bilan 100% bir xil.
   */
  function tokenizeRichBlock(raw, counter) {
    const str = String(raw || '');
    if (!str) return '';

    // 1. **...** belgilari bo'yicha har bir belgining bold holatini aniqlaymiz
    const runs = [];
    let bold = false;
    let i = 0;
    while (i < str.length) {
      if (str[i] === '*' && str[i + 1] === '*') {
        bold = !bold;
        i += 2;
        continue;
      }
      const start = i;
      while (i < str.length && !(str[i] === '*' && str[i + 1] === '*')) i++;
      runs.push({ text: str.slice(start, i), bold });
    }

    // 2. Bo'shliqlar va tokenlarga ajratish (bo'shliqlarni saqlab)
    const tokens = [];
    let cur = null;
    for (const run of runs) {
      const chunks = run.text.split(/(\s+)/);
      for (const ch of chunks) {
        if (!ch) continue;
        if (/^\s+$/.test(ch)) {
          if (cur) { tokens.push(cur); cur = null; }
          tokens.push({ space: true, text: ' ' });
        } else {
          if (!cur) cur = { space: false, plain: '', segs: [] };
          cur.plain += ch;
          cur.segs.push({ text: ch, bold: run.bold });
        }
      }
    }
    if (cur) tokens.push(cur);

    // 3. HTML yig'ish
    let html = '';
    for (const t of tokens) {
      if (t.space) {
        html += ' ';
        continue;
      }
      const inner = t.segs.map(s => (
        s.bold ? `<strong class="bk-term">${esc(s.text)}</strong>` : esc(s.text)
      )).join('');

      if (hasAlnum(t.plain)) {
        const wi = counter.i++;
        html += `<span class="bk-word" data-wi="${wi}" data-text="${esc(t.plain)}"><span class="bk-word-txt">${inner}</span></span>`;
      } else {
        html += `<span class="bk-punct">${inner}</span>`;
      }
    }
    return html;
  }

  /**
   * Savol va javobni tokenizatsiyalangan HTML ko'rinishida tayyorlaydi.
   */
  function renderQaContent(q, a) {
    const counter = { i: 0 };
    const qHtml = tokenizeRichBlock(String(q || '').trim(), counter);
    const qWordCount = counter.i;

    const txt = String(a || '').trim();
    const parts = txt.split(/\s*•\s+/).filter(Boolean);
    let bodyHtml = '';
    if (!txt) {
      bodyHtml = '';
    } else if (!txt.includes('• ') || parts.length <= 1) {
      bodyHtml = `<p class="bk-qa-p">${tokenizeRichBlock(txt, counter)}</p>`;
    } else {
      const lead = txt.startsWith('•')
        ? ''
        : `<p class="bk-qa-p">${tokenizeRichBlock(parts.shift(), counter)}</p>`;
      bodyHtml = lead + `<ul class="bk-qa-ul">${parts.map(p => `<li>${tokenizeRichBlock(p, counter)}</li>`).join('')}</ul>`;
    }

    return { qHtml, bodyHtml, qWordCount, totalWords: counter.i };
  }

  function renderPageButtonsHtml(pageIndex, qNum) {
    return `
      <div class="bk-audio-controls" data-page-index="${pageIndex}" data-q-num="${qNum}">
        <button type="button" class="bk-audio-btn bk-audio-single" data-audio-action="single" data-page-index="${pageIndex}" data-q-num="${qNum}" title="Faqat shu sahifani o‘qish (pauza/davom)" aria-label="Shu sahifani ovozli o‘qish">
          ${SVG_MIC}
        </button>
        <button type="button" class="bk-audio-btn bk-audio-auto" data-audio-action="continuous" data-page-index="${pageIndex}" data-q-num="${qNum}" title="Uzluksiz o‘qish (avtomatik varaqalab ketish)" aria-label="Kitob oxirigacha uzluksiz o‘qish">
          ${SVG_MIC_WAVE}
        </button>
      </div>`;
  }

  function toast(msg) {
    if (typeof window.showToastNotification === 'function') {
      window.showToastNotification(msg);
    }
  }

  function audioUrl(topic, qNum) {
    return `${AUDIO_BASE}/${encodeURIComponent(topic)}/q${qNum}.mp3`;
  }

  function timingsUrl(topic, qNum) {
    return `${AUDIO_BASE}/${encodeURIComponent(topic)}/q${qNum}.json`;
  }

  async function loadManifest() {
    if (S.manifest) return S.manifest;
    if (!S.manifestPromise) {
      S.manifestPromise = fetch(`${AUDIO_BASE}/manifest.json`, { cache: 'no-cache' })
        .then(r => (r.ok ? r.json() : null))
        .catch(() => null)
        .then(data => {
          S.manifest = data;
          markAvailablePages();
          return data;
        });
    }
    return S.manifestPromise;
  }

  function markAvailablePages() {
    if (!S.manifest || !S.manifest.topics || !S.adapter) return;
    const topic = S.adapter.getTopic();
    const list = S.manifest.topics[topic];
    if (!Array.isArray(list)) return;
    const set = new Set(list);
    document.querySelectorAll('#bkWrap .bk-audio-controls').forEach(box => {
      const qn = Number(box.dataset.qNum);
      box.classList.toggle('has-audio', set.has(qn));
    });
  }

  async function fetchTimings(topic, qNum) {
    const key = `${topic}:${qNum}`;
    if (S.timingsCache.has(key)) return S.timingsCache.get(key);
    try {
      const res = await fetch(timingsUrl(topic, qNum));
      if (!res.ok) {
        S.timingsCache.set(key, null);
        return null;
      }
      const data = await res.json();
      if (!Array.isArray(data) || !data.length) {
        S.timingsCache.set(key, null);
        return null;
      }
      S.timingsCache.set(key, data);
      return data;
    } catch (e) {
      return null;
    }
  }

  /**
   * O(log N) binary search: `timings[idx].start <= t` bo'lgan eng katta indeksni topadi.
   */
  function findSpokenIndex(timings, t) {
    let lo = 0;
    let hi = timings.length - 1;
    let ans = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (timings[mid].start <= t) {
        ans = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    return ans;
  }

  function clearPageHighlight(sheetEl) {
    if (!sheetEl) return;
    sheetEl.classList.remove('is-audio-sync', 'is-audio-playing');
    sheetEl.querySelectorAll('.bk-word.is-spoken').forEach(el => el.classList.remove('is-spoken'));
  }

  function clearAllHighlights() {
    document.querySelectorAll('.bk-qa-sheet.is-audio-sync, .bk-zoom-sheet.is-audio-sync').forEach(clearPageHighlight);
  }

  function getSheetWordEls(sheetEl) {
    if (!sheetEl) return [];
    return Array.from(sheetEl.querySelectorAll('.bk-word'));
  }

  function refreshZoomSyncTargets() {
    const zoomSheet = document.querySelector('#bkZoomContent .bk-zoom-sheet');
    if (zoomSheet && Number(zoomSheet.dataset.qNum) === S.qNum && S.status !== 'idle') {
      zoomSheet.classList.add('is-audio-sync');
      zoomSheet.classList.toggle('is-audio-playing', S.status === 'playing');
      S.zoomWordEls = getSheetWordEls(zoomSheet);
      for (let i = 0; i < S.zoomWordEls.length; i++) {
        S.zoomWordEls[i].classList.toggle('is-spoken', i <= S.lastAppliedIdx);
      }
    } else {
      S.zoomWordEls = [];
    }
  }

  function applySpokenIndex(targetIdx, { force = false, scroll = true } = {}) {
    const maxIdx = Math.min(S.wordEls.length - 1, targetIdx);
    const applyList = (els) => {
      if (!els.length) return;
      if (force) {
        for (let i = 0; i < els.length; i++) {
          els[i].classList.toggle('is-spoken', i <= maxIdx);
        }
        return;
      }
      if (maxIdx > S.lastAppliedIdx) {
        const start = Math.max(0, S.lastAppliedIdx + 1);
        const end = Math.min(els.length - 1, maxIdx);
        for (let i = start; i <= end; i++) els[i].classList.add('is-spoken');
      } else if (maxIdx < S.lastAppliedIdx) {
        const start = Math.max(0, maxIdx + 1);
        const end = Math.min(els.length - 1, S.lastAppliedIdx);
        for (let i = start; i <= end; i++) els[i].classList.remove('is-spoken');
      }
    };

    if (!force && maxIdx === S.lastAppliedIdx) return;
    applyList(S.wordEls);
    if (S.zoomWordEls.length) applyList(S.zoomWordEls);
    S.lastAppliedIdx = maxIdx;

    if (scroll && maxIdx >= 0) {
      autoScrollWord(S.wordEls[maxIdx]);
    }
  }

  function autoScrollWord(wordEl) {
    if (!wordEl || !S.bodyEl) return;
    if (Date.now() < S.userScrollUntil) return;
    if (!S.bodyEl.contains(wordEl)) return;
    if (S.bodyEl.scrollHeight <= S.bodyEl.clientHeight + 4) return;

    const bodyRect = S.bodyEl.getBoundingClientRect();
    const wordRect = wordEl.getBoundingClientRect();
    const relTop = wordRect.top - bodyRect.top;
    const relBottom = wordRect.bottom - bodyRect.top;
    const h = bodyRect.height;

    if (relTop < h * 0.16 || relBottom > h * 0.76) {
      const targetTop = Math.max(0, S.bodyEl.scrollTop + relTop - h * 0.32);
      S.bodyEl.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  }

  function cancelRaf() {
    if (S.rafId) {
      cancelAnimationFrame(S.rafId);
      S.rafId = 0;
    }
  }

  function startRaf() {
    cancelRaf();
    const tick = () => {
      if (S.status !== 'playing') {
        S.rafId = 0;
        return;
      }
      if (S.timings.length) {
        const t = audio.currentTime + LEAD_SEC;
        const idx = findSpokenIndex(S.timings, t);
        if (idx !== S.lastAppliedIdx) {
          applySpokenIndex(idx, { scroll: true });
        }
      }
      S.rafId = requestAnimationFrame(tick);
    };
    S.rafId = requestAnimationFrame(tick);
  }

  function updateButtonsUI() {
    document.querySelectorAll('.bk-audio-controls').forEach(box => {
      const pIdx = Number(box.dataset.pageIndex);
      const qn = Number(box.dataset.qNum);
      const isActivePage = S.status !== 'idle' && (pIdx === S.pageIndex || (pIdx < 0 && qn === S.qNum));

      const singleBtn = box.querySelector('.bk-audio-single');
      const autoBtn = box.querySelector('.bk-audio-auto');

      if (singleBtn) {
        const singleActive = isActivePage && S.mode === 'single';
        singleBtn.classList.toggle('is-active', singleActive);
        singleBtn.classList.toggle('is-playing', singleActive && S.status === 'playing');
        singleBtn.classList.toggle('is-loading', singleActive && S.status === 'loading');
        if (singleActive && S.status === 'loading') {
          singleBtn.innerHTML = SVG_SPIN;
          singleBtn.title = 'Audio yuklanmoqda...';
        } else if (singleActive && S.status === 'playing') {
          singleBtn.innerHTML = SVG_PAUSE;
          singleBtn.title = 'Pauza qilish';
        } else if (singleActive && S.status === 'paused') {
          singleBtn.innerHTML = SVG_PLAY;
          singleBtn.title = 'Davom ettirish';
        } else {
          singleBtn.innerHTML = SVG_MIC;
          singleBtn.title = 'Faqat shu sahifani o‘qish (pauza/davom)';
        }
      }

      if (autoBtn) {
        const autoActive = isActivePage && S.mode === 'continuous';
        autoBtn.classList.toggle('is-active', autoActive);
        autoBtn.classList.toggle('is-playing', autoActive && S.status === 'playing');
        autoBtn.classList.toggle('is-loading', autoActive && S.status === 'loading');
        if (autoActive && S.status === 'loading') {
          autoBtn.innerHTML = SVG_SPIN;
          autoBtn.title = 'Keyingi audio yuklanmoqda... (bosilsa to‘xtaydi)';
        } else if (autoActive) {
          autoBtn.innerHTML = SVG_STOP;
          autoBtn.title = 'Uzluksiz o‘qishni to‘xtatish';
        } else {
          autoBtn.innerHTML = SVG_MIC_WAVE;
          autoBtn.title = 'Uzluksiz o‘qish (avtomatik varaqalab ketish)';
        }
      }
    });

    // Yuqori paneldagi to'xtatish / holat chipi
    const barPill = document.getElementById('bkAudioBarStatus');
    const barLabel = document.getElementById('bkAudioBarLabel');
    if (barPill) {
      const show = S.status !== 'idle';
      barPill.classList.toggle('hidden', !show);
      barPill.classList.toggle('is-continuous', S.mode === 'continuous');
      if (barLabel && show) {
        const modeTxt = S.mode === 'continuous' ? 'Uzluksiz' : 'Sahifa';
        const stateTxt = S.status === 'loading' ? 'yuklanmoqda…' : (S.status === 'paused' ? 'pauzada' : 'o‘qilmoqda');
        barLabel.textContent = `Savol #${S.qNum} · ${modeTxt} (${stateTxt})`;
      }
    }
  }

  function preloadNext(topic, nextPageIndex) {
    if (!S.adapter) return;
    const item = S.adapter.getQaByPageIndex(nextPageIndex);
    if (!item) return;
    fetchTimings(topic, item.num);
  }

  function attachBodyScrollGuard(bodyEl) {
    if (!bodyEl || bodyEl._bkScrollGuarded) return;
    bodyEl._bkScrollGuarded = true;
    const markManual = () => {
      if (S.status === 'playing' && S.bodyEl === bodyEl) {
        S.userScrollUntil = Date.now() + 2200;
      }
    };
    bodyEl.addEventListener('wheel', markManual, { passive: true });
    bodyEl.addEventListener('touchmove', markManual, { passive: true });
  }

  async function startPage(pageIndex, mode, opts = {}) {
    if (!S.adapter) return;
    const item = S.adapter.getQaByPageIndex(pageIndex);
    const pageEl = S.adapter.getPageEl(pageIndex);
    if (!item || !pageEl) return;

    const topic = S.adapter.getTopic();
    const myRun = ++S.runId;
    clearTimeout(S.autoTimer);
    cancelRaf();

    const prevSheet = S.sheetEl;
    if (prevSheet && prevSheet !== pageEl.querySelector('.bk-qa-sheet')) {
      clearPageHighlight(prevSheet);
    }

    const sheetEl = pageEl.querySelector('.bk-qa-sheet');
    const bodyEl = pageEl.querySelector('.bk-qa-body');
    attachBodyScrollGuard(bodyEl);

    S.topic = topic;
    S.pageIndex = pageIndex;
    S.qNum = item.num;
    S.mode = mode;
    S.status = 'loading';
    S.sheetEl = sheetEl;
    S.bodyEl = bodyEl;
    S.wordEls = getSheetWordEls(sheetEl);
    S.lastAppliedIdx = -1;

    if (sheetEl) {
      sheetEl.classList.add('is-audio-sync');
      sheetEl.classList.remove('is-audio-playing');
    }
    if (bodyEl && typeof opts.seekWordIdx !== 'number') {
      bodyEl.scrollTop = 0;
    }
    applySpokenIndex(-1, { force: true, scroll: false });
    refreshZoomSyncTargets();
    updateButtonsUI();

    const timings = await fetchTimings(topic, item.num);
    if (myRun !== S.runId) return;

    if (!timings) {
      stop({ clearHighlight: true });
      toast(`ℹ️ Savol #${item.num} uchun audio fayl hali yaratilmagan.`);
      return;
    }

    S.timings = timings;

    let seekTime = 0;
    if (typeof opts.seekWordIdx === 'number' && opts.seekWordIdx >= 0) {
      const clamped = Math.min(timings.length - 1, opts.seekWordIdx);
      seekTime = Math.max(0, timings[clamped].start);
    }

    const src = audioUrl(topic, item.num);
    audio.pause();
    audio.src = src;
    audio.load();

    try {
      await new Promise((resolve, reject) => {
        const onCanPlay = () => { cleanup(); resolve(); };
        const onErr = () => { cleanup(); reject(new Error('Audio yuklanmadi')); };
        const cleanup = () => {
          audio.removeEventListener('canplay', onCanPlay);
          audio.removeEventListener('loadedmetadata', onCanPlay);
          audio.removeEventListener('error', onErr);
        };
        audio.addEventListener('loadedmetadata', onCanPlay, { once: true });
        audio.addEventListener('canplay', onCanPlay, { once: true });
        audio.addEventListener('error', onErr, { once: true });
      });
    } catch (err) {
      if (myRun !== S.runId) return;
      stop({ clearHighlight: true });
      toast(`ℹ️ Savol #${item.num} uchun MP3 audio fayli topilmadi.`);
      return;
    }

    if (myRun !== S.runId) return;

    if (seekTime > 0 && Number.isFinite(seekTime)) {
      try { audio.currentTime = seekTime; } catch (e) {}
      const idx = findSpokenIndex(timings, seekTime + LEAD_SEC);
      applySpokenIndex(idx, { force: true, scroll: true });
    }

    try {
      await audio.play();
    } catch (err) {
      if (myRun !== S.runId) return;
      S.status = 'paused';
      updateButtonsUI();
      toast('▶️ Ovozni boshlash uchun tugmani yana bir bor bosing.');
      return;
    }

    if (myRun !== S.runId) return;
    S.status = 'playing';
    if (S.sheetEl) S.sheetEl.classList.add('is-audio-playing');
    refreshZoomSyncTargets();
    updateButtonsUI();
    startRaf();

    if (mode === 'continuous') {
      preloadNext(topic, pageIndex + 1);
    }
  }

  function pause() {
    if (S.status !== 'playing') return;
    audio.pause();
    S.status = 'paused';
    cancelRaf();
    if (S.sheetEl) S.sheetEl.classList.remove('is-audio-playing');
    refreshZoomSyncTargets();
    updateButtonsUI();
  }

  async function resume() {
    if (S.status !== 'paused') return;
    try {
      await audio.play();
      S.status = 'playing';
      if (S.sheetEl) S.sheetEl.classList.add('is-audio-playing');
      refreshZoomSyncTargets();
      updateButtonsUI();
      startRaf();
    } catch (e) {
      toast('⚠️ Audioni davom ettirib bo‘lmadi.');
    }
  }

  function stop(opts = {}) {
    S.runId++;
    clearTimeout(S.autoTimer);
    cancelRaf();
    try { audio.pause(); } catch (e) {}
    S.autoFlipping = false;
    S.mode = 'idle';
    S.status = 'idle';
    S.timings = [];
    S.lastAppliedIdx = -1;
    if (opts.clearHighlight !== false) {
      clearAllHighlights();
    } else if (S.sheetEl) {
      S.sheetEl.classList.remove('is-audio-playing');
    }
    S.sheetEl = null;
    S.bodyEl = null;
    S.wordEls = [];
    S.zoomWordEls = [];
    S.pageIndex = -1;
    S.qNum = null;
    updateButtonsUI();
  }

  function toggleSingle(pageIndex) {
    if (S.pageIndex === pageIndex && S.mode === 'single') {
      if (S.status === 'playing') { pause(); return; }
      if (S.status === 'paused') { resume(); return; }
      if (S.status === 'loading') { stop(); return; }
    }
    startPage(pageIndex, 'single');
  }

  function toggleContinuous(pageIndex) {
    if (S.pageIndex === pageIndex && S.mode === 'continuous' && S.status !== 'idle') {
      stop();
      return;
    }
    startPage(pageIndex, 'continuous');
  }

  function seekToWord(pageIndex, wordIdx) {
    if (wordIdx < 0 || !Number.isFinite(wordIdx)) return;

    // Agar aynan shu sahifa hozir faol bo'lsa — darhol o'sha so'zga sakraymiz
    if (S.pageIndex === pageIndex && S.timings.length && (S.status === 'playing' || S.status === 'paused')) {
      const clamped = Math.min(S.timings.length - 1, wordIdx);
      const targetTime = Math.max(0, S.timings[clamped].start);
      S.userScrollUntil = 0;
      try { audio.currentTime = targetTime; } catch (e) {}
      applySpokenIndex(clamped, { force: true, scroll: true });
      if (S.status === 'paused') {
        resume();
      }
      return;
    }

    // Boshqa sahifadagi so'z bosilsa — o'sha sahifani aynan shu so'zdan boshlaymiz
    const nextMode = S.mode === 'continuous' ? 'continuous' : 'single';
    startPage(pageIndex, nextMode, { seekWordIdx: wordIdx });
  }

  // Audio tugaganda: barcha so'zlarni qalin holatda yakunlash + uzluksiz rejimda avtomatik varaqalash
  audio.addEventListener('ended', () => {
    const finishedRun = S.runId;
    const finishedMode = S.mode;
    const finishedPage = S.pageIndex;

    cancelRaf();
    if (S.wordEls.length) {
      applySpokenIndex(S.wordEls.length - 1, { force: true, scroll: false });
    }

    if (finishedMode !== 'continuous' || !S.adapter) {
      S.status = 'idle';
      S.mode = 'idle';
      if (S.sheetEl) S.sheetEl.classList.remove('is-audio-playing');
      updateButtonsUI();
      return;
    }

    const totalPages = S.adapter.getTotalPages();
    const nextPage = finishedPage + 1;
    if (nextPage >= totalPages) {
      stop({ clearHighlight: false });
      toast('📚 Kitob oxirigacha o‘qib tugatildi!');
      return;
    }

    // Keyingi sahifa ekranda allaqachon ko'rinib turibdimi (desktop 2-sahifali spread)?
    const alreadyVisible = S.adapter.isPageVisible(nextPage);
    S.autoTimer = setTimeout(() => {
      if (finishedRun !== S.runId || S.mode !== 'continuous') return;

      if (alreadyVisible) {
        startPage(nextPage, 'continuous');
      } else {
        S.autoFlipping = true;
        S.adapter.flipToNextPage(nextPage, () => {
          S.autoFlipping = false;
          if (finishedRun !== S.runId || S.mode !== 'continuous') return;
          startPage(nextPage, 'continuous');
        });
      }
    }, 450);
  });

  let downX = 0, downY = 0, downWord = null;

  function guardPageElement(pageEl) {
    if (!pageEl || pageEl._bkAudioGuarded) return;
    pageEl._bkAudioGuarded = true;

    const onDown = (e) => {
      if (e.target && e.target.closest && e.target.closest('.bk-audio-controls')) {
        e.stopPropagation();
        return;
      }
      const w = e.target && e.target.closest && e.target.closest('.bk-word');
      if (w) {
        downWord = w;
        const pt = e.touches ? e.touches[0] : e;
        downX = pt.clientX;
        downY = pt.clientY;
        e.stopPropagation();
      } else {
        downWord = null;
      }
    };

    pageEl.addEventListener('pointerdown', onDown);
    pageEl.addEventListener('mousedown', onDown);
    pageEl.addEventListener('touchstart', onDown, { passive: true });
  }

  function bindContainerEvents(container) {
    if (!container || container._bkAudioBound) return;
    container._bkAudioBound = true;

    container.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest && e.target.closest('.bk-audio-btn');
      if (btn) {
        e.preventDefault();
        e.stopPropagation();
        const action = btn.dataset.audioAction;
        let pIdx = Number(btn.dataset.pageIndex);
        if (pIdx < 0 && S.adapter) {
          pIdx = S.adapter.getPageIndexByQNum(Number(btn.dataset.qNum));
        }
        if (pIdx < 1) return;
        if (action === 'single') toggleSingle(pIdx);
        else if (action === 'continuous') toggleContinuous(pIdx);
        return;
      }

      const w = e.target && e.target.closest && e.target.closest('.bk-word');
      if (w) {
        const dx = Math.abs(e.clientX - downX);
        const dy = Math.abs(e.clientY - downY);
        if (downWord && (dx > 12 || dy > 12)) {
          downWord = null;
          return;
        }
        downWord = null;
        e.stopPropagation();
        const sheet = w.closest('.bk-qa-sheet, .bk-zoom-sheet');
        if (!sheet) return;
        let pIdx = Number(sheet.dataset.pageIndex);
        if ((Number.isNaN(pIdx) || pIdx < 1) && S.adapter) {
          pIdx = S.adapter.getPageIndexByQNum(Number(sheet.dataset.qNum));
        }
        const wi = Number(w.dataset.wi);
        if (pIdx >= 1 && Number.isFinite(wi)) {
          seekToWord(pIdx, wi);
        }
      }
    });
  }

  function init(adapter) {
    S.adapter = adapter;
    const wrap = document.getElementById('bkWrap');
    const zoom = document.getElementById('bkZoomContent');
    if (wrap) bindContainerEvents(wrap);
    if (zoom) bindContainerEvents(zoom);

    const stopBtn = document.getElementById('bkAudioBarStop');
    if (stopBtn && !stopBtn._bkAudioBound) {
      stopBtn._bkAudioBound = true;
      stopBtn.addEventListener('click', () => stop());
    }

    loadManifest().then(() => markAvailablePages());
  }

  function onBookFlip(newPageIndex) {
    if (S.autoFlipping) return;
    if (S.status === 'idle') return;
    // Foydalanuvchi qo'lda boshqa sahifaga varaqalasa va faol sahifa endi ko'rinmasa — to'xtatamiz
    if (S.adapter && !S.adapter.isPageVisible(S.pageIndex, newPageIndex)) {
      stop();
    }
  }

  window.BookAudio = {
    init,
    guardPageElement,
    renderQaContent,
    renderPageButtonsHtml,
    markAvailablePages,
    refreshZoomSyncTargets,
    toggleSingle,
    toggleContinuous,
    seekToWord,
    pause,
    resume,
    stop,
    onBookFlip,
    isAutoFlipping: () => S.autoFlipping,
    getState: () => ({
      topic: S.topic,
      pageIndex: S.pageIndex,
      qNum: S.qNum,
      mode: S.mode,
      status: S.status,
      lastAppliedIdx: S.lastAppliedIdx,
      wordCount: S.wordEls.length
    }),
    _findSpokenIndex: findSpokenIndex
  };
})();
