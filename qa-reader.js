/* ============================================================
   QA READER — O'zbekiston tarixi va Arxeologiya o'qish rejimi
   Qidiruv, filtrlar, yig'ish/ochish, o'zini tekshirish rejimi,
   o'qilganlik progressi, saqlanganlar, davom ettirish, mundarija,
   shrift o'lchami, mavzu almashtirish va klaviatura yorliqlari.
   Barcha holat localStorage'da har bir bo'lim uchun alohida saqlanadi.
   ============================================================ */
(function () {
  'use strict';

  const APOS_CLASS = "[ʻʼ'‘’`´]";
  const APOS_RE = /[ʻʼ'‘’`´]/g;
  const SCALES = [0.9, 1, 1.12, 1.25, 1.4];
  const PREFS_KEY = 'qa_reader_prefs_v1';

  const R = {
    topic: null, title: '', data: [], byNum: new Map(),
    st: null, prefs: null,
    filter: 'all', query: '', terms: [],
    override: new Map(),   // o'qish rejimida: num -> ochiq/yopiq (qo'lda)
    revealed: new Set(),   // tekshirish rejimida: javobi ochilganlar
    order: null,           // tekshirish rejimida aralashtirilgan tartib
    visible: [], els: [],
    observer: null, timers: new Map(),
    currentNum: null, raf: 0, lastSaveT: 0, searchT: 0,
    bound: false
  };

  const $ = (id) => document.getElementById(id);
  const page = () => $('archaeologyPage');
  const scroller = () => $('archaeologyScrollContainer');
  const isVisible = () => { const p = page(); return p && !p.classList.contains('hidden'); };

  // ---------- Matn yordamchilari ----------
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  // Qidiruv uchun normallashtirish: kichik harf, apostrof variantlari olib tashlanadi
  // (o‘zbek / o'zbek / ozbek — hammasi bir xil topiladi)
  const norm = (s) => String(s || '').toLowerCase().replace(APOS_RE, '').replace(/\*\*/g, '').replace(/\s+/g, ' ');

  function buildTermRe(terms) {
    if (!terms.length) return null;
    const parts = terms
      .map(t => [...t].map(c => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join(APOS_CLASS + '?'))
      .sort((a, b) => b.length - a.length);
    try { return new RegExp('(' + parts.join('|') + ')', 'giu'); } catch (e) { return null; }
  }

  function hl(raw, re) {
    raw = String(raw);
    if (!re) return esc(raw);
    let out = '', last = 0;
    re.lastIndex = 0;
    raw.replace(re, (m, _g, off) => {
      out += esc(raw.slice(last, off)) + '<mark class="qr-hl">' + esc(m) + '</mark>';
      last = off + m.length;
      return m;
    });
    return out + esc(raw.slice(last));
  }

  // **qalin** belgilarini <strong> ga aylantiradi (ma'lumotlarda uchraydi)
  function rich(raw, re) {
    return String(raw).split(/\*\*(.+?)\*\*/g)
      .map((seg, i) => (i % 2 ? '<strong>' + hl(seg, re) + '</strong>' : hl(seg, re)))
      .join('');
  }

  function formatAnswer(a, re) {
    const txt = String(a || '').trim();
    const parts = txt.split(/\s*•\s+/).filter(Boolean);
    if (!txt.includes('• ') || parts.length <= 1) return `<p class="arch-qa-a">${rich(txt, re)}</p>`;
    const lead = txt.startsWith('•') ? '' : `<p class="arch-qa-a">${rich(parts.shift(), re)}</p>`;
    return lead + `<ul class="arch-qa-bullets">${parts.map(p => `<li>${rich(p, re)}</li>`).join('')}</ul>`;
  }

  // ---------- Holatni saqlash ----------
  function loadJSON(key, def) {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      return v && typeof v === 'object' ? Object.assign(def, v) : def;
    } catch (e) { return def; }
  }
  const stKey = () => 'qa_reader_v1_' + R.topic;

  function loadState() {
    const raw = loadJSON(stKey(), { read: [], saved: [], known: [], review: [], last: 0, mode: 'read', compact: false });
    const mode = (raw.mode === 'test' || raw.mode === 'book') ? raw.mode : 'read';
    return {
      read: new Set(raw.read), saved: new Set(raw.saved),
      known: new Set(raw.known), review: new Set(raw.review),
      last: raw.last || 0, mode, compact: !!raw.compact
    };
  }
  function saveState() {
    const s = R.st;
    if (!s || !R.topic) return;
    try {
      localStorage.setItem(stKey(), JSON.stringify({
        read: [...s.read], saved: [...s.saved], known: [...s.known], review: [...s.review],
        last: s.last, mode: s.mode, compact: s.compact
      }));
    } catch (e) { /* xotira to'lgan bo'lishi mumkin */ }
  }
  function savePrefs() {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(R.prefs)); } catch (e) { }
  }

  // ---------- Ko'rinish mantig'i ----------
  const isTest = () => R.st.mode === 'test';
  const isBook = () => R.st.mode === 'book';

  function syncBookMode() {
    const bookOn = isBook();
    const sc = scroller();
    const fab = $('qrFab');
    const p = page();
    const chips = p ? p.querySelector('.qr-chips') : null;
    if (sc) sc.classList.toggle('hidden', bookOn);
    if (fab) fab.classList.toggle('hidden', bookOn);
    if (chips) chips.classList.toggle('hidden', bookOn);
    if (window.BookReader) {
      if (bookOn) {
        window.BookReader.mount(R.data, R.title, R.topic);
      } else {
        window.BookReader.unmount();
      }
    }
  }

  function isOpen(num) {
    if (isTest()) return R.revealed.has(num);
    if (R.override.has(num)) return R.override.get(num);
    return R.terms.length ? true : !R.st.compact;
  }

  function passes(d) {
    const s = R.st;
    switch (R.filter) {
      case 'unread': return isTest() ? !(s.known.has(d.num) || s.review.has(d.num)) : !s.read.has(d.num);
      case 'saved': return s.saved.has(d.num);
      case 'review': return s.review.has(d.num);
      default: return true;
    }
  }
  const matches = (d) => R.terms.every(t => d.hay.includes(t));

  function visibleItems() {
    let arr = R.data.filter(d => passes(d) && matches(d));
    if (R.terms.length) {
      // Savol matnida topilganlar birinchi chiqadi
      arr = arr.map(d => [d, R.terms.every(t => d.hayQ.includes(t)) ? 0 : 1])
        .sort((x, y) => x[1] - y[1]).map(x => x[0]);
    } else if (isTest() && R.order) {
      arr.sort((x, y) => R.order.get(x.num) - R.order.get(y.num));
    }
    return arr;
  }

  function itemHtml(d, re) {
    const s = R.st, test = isTest(), open = isOpen(d.num), saved = s.saved.has(d.num);
    const cls = ['arch-qa-item', 'qr-item'];
    if (!open) cls.push('is-collapsed');
    if (s.read.has(d.num)) cls.push('is-read');
    if (s.known.has(d.num)) cls.push('is-known');
    if (s.review.has(d.num)) cls.push('is-review');

    let foot = '';
    if (test) {
      foot = open
        ? `<div class="qr-check">
             <button type="button" class="qr-btn qr-btn-known${s.known.has(d.num) ? ' is-active' : ''}" data-act="known">✓ Bildim</button>
             <button type="button" class="qr-btn qr-btn-review${s.review.has(d.num) ? ' is-active' : ''}" data-act="review">↻ Takrorlash</button>
           </div>`
        : `<div class="qr-check"><button type="button" class="qr-btn qr-btn-reveal" data-act="reveal">Javobni ko‘rsatish</button></div>`;
    }

    return `<article class="${cls.join(' ')}" id="qa-${d.num}" data-num="${d.num}">
      <div class="qr-q-row">
        <h3 class="arch-qa-q" data-act="toggle" tabindex="0" role="button" aria-expanded="${open}">
          <span class="arch-qa-num">${d.num}.</span><span class="qr-q-text">${rich(d.q, re)}</span>
          <span class="qr-read-mark" aria-hidden="true" title="O‘qilgan">✓</span>
        </h3>
        <button type="button" class="qr-star${saved ? ' is-on' : ''}" data-act="save" aria-pressed="${saved}"
          title="${saved ? 'Saqlanganlardan olib tashlash' : 'Saqlab qo‘yish'}">${saved ? '★' : '☆'}</button>
      </div>
      ${open ? `<div class="qr-answer">${formatAnswer(d.a, re)}</div>` : ''}
      ${foot}
    </article>`;
  }

  function emptyMsg() {
    if (R.terms.length) return `«${esc(R.query)}» bo‘yicha hech narsa topilmadi.<br><small>Boshqa so‘z bilan qidirib ko‘ring yoki savol raqamini yozib Enter bosing.</small>`;
    switch (R.filter) {
      case 'saved': return 'Hali hech narsa saqlanmagan.<br><small>Savol yonidagi ☆ belgisini bosib saqlab qo‘ying.</small>';
      case 'review': return 'Takrorlash ro‘yxati bo‘sh.<br><small>“Tekshirish” rejimida “↻ Takrorlash” bosilgan savollar shu yerda yig‘iladi.</small>';
      case 'unread': return isTest() ? 'Barcha savollar tekshirildi! 🎉' : 'Barcha savollar o‘qildi! 🎉';
      default: return 'Savollar topilmadi.';
    }
  }

  function renderList() {
    const list = $('qrList');
    if (!list) return;
    const re = buildTermRe(R.terms);
    R.visible = visibleItems();
    list.innerHTML = R.visible.length
      ? R.visible.map(d => itemHtml(d, re)).join('')
      : `<div class="qr-empty">${emptyMsg()}</div>`;
    R.els = Array.from(list.querySelectorAll('.qr-item'));
    updateChrome();
    observeItems();
    onScroll();
  }

  function replaceItem(num) {
    const el = $('qa-' + num);
    const d = R.byNum.get(num);
    if (!el || !d) return;
    const tmp = document.createElement('div');
    tmp.innerHTML = itemHtml(d, buildTermRe(R.terms));
    const fresh = tmp.firstElementChild;
    el.replaceWith(fresh);
    const i = R.els.indexOf(el);
    if (i >= 0) R.els[i] = fresh;
    if (R.observer) { R.observer.unobserve(el); R.observer.observe(fresh); }
    updateChrome();
  }

  // ---------- Panel (chiplar, progress, holat) ----------
  function updateChrome() {
    const s = R.st, total = R.data.length, test = isTest();
    const cnt = {
      all: total,
      unread: test ? R.data.filter(d => !(s.known.has(d.num) || s.review.has(d.num))).length
        : R.data.filter(d => !s.read.has(d.num)).length,
      saved: s.saved.size,
      review: s.review.size
    };
    const p = page();
    p.querySelectorAll('[data-count]').forEach(b => { b.textContent = cnt[b.dataset.count]; });
    p.querySelectorAll('.qr-chip').forEach(c => c.classList.toggle('is-active', c.dataset.filter === R.filter));
    const unreadLbl = p.querySelector('[data-filter="unread"] .qr-chip-lbl');
    if (unreadLbl) unreadLbl.textContent = test ? 'Tekshirilmagan' : 'O‘qilmagan';
    p.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('is-active', b.dataset.mode === s.mode));

    const book = isBook();
    const compactBtn = $('qrCompactBtn');
    if (compactBtn) {
      compactBtn.hidden = test || book;
      compactBtn.classList.toggle('is-active', s.compact);
      compactBtn.title = s.compact ? 'Barcha javoblarni ochish' : 'Faqat savollarni ko‘rsatish (yig‘ish)';
      compactBtn.innerHTML = s.compact ? '⇣ <span class="qr-hide-sm">Ochish</span>' : '⇡ <span class="qr-hide-sm">Yig‘ish</span>';
    }
    const shuffleBtn = $('qrShuffleBtn');
    if (shuffleBtn) { shuffleBtn.hidden = !test || book; shuffleBtn.classList.toggle('is-active', !!R.order); }

    const done = test ? s.known.size : s.read.size;
    const pct = total ? Math.round(done / total * 100) : 0;
    const fill = $('qrProgressFill');
    if (fill) fill.style.width = pct + '%';
    const status = $('qrStatus');
    if (status) {
      status.textContent = test
        ? `Bildim ${s.known.size} · Takrorlash ${s.review.size} / ${total}`
        : `${s.read.size}/${total} o‘qildi · ${pct}%`;
    }
    const sub = $('qrSub');
    if (sub) {
      sub.textContent = R.terms.length
        ? `«${R.query}» bo‘yicha ${R.visible.length} ta natija`
        : `Yakuniy nazorat savol-javoblari • ${total} ta savol` +
          (R.filter !== 'all' ? ` • ko‘rsatilmoqda: ${R.visible.length}` : '');
    }
    const clear = $('qrSearchClear');
    if (clear) clear.hidden = !R.query;
  }

  // ---------- O'qilganlikni avtomatik belgilash ----------
  // Javob ekranda yetarlicha vaqt (uzunligiga qarab 1.5–6 s) turgandagina "o'qildi" hisoblanadi —
  // tez aylantirib o'tib ketish progressni sun'iy oshirmaydi.
  function dwellFor(num) {
    const d = R.byNum.get(num);
    return Math.min(6000, 1500 + (d ? d.a.length : 0) * 4);
  }
  function observeItems() {
    if (R.observer) R.observer.disconnect();
    R.timers.forEach(clearTimeout); R.timers.clear();
    if (!('IntersectionObserver' in window)) return;
    const thresholds = Array.from({ length: 21 }, (_, i) => i / 20);
    R.observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const num = +e.target.dataset.num;
        const rb = e.rootBounds;
        const enough = e.isIntersecting && (e.intersectionRatio >= 0.6 || (rb && e.intersectionRect.height >= rb.height * 0.5));
        const eligible = !isTest() && !R.st.read.has(num) && !e.target.classList.contains('is-collapsed');
        if (enough && eligible) {
          if (!R.timers.has(num)) R.timers.set(num, setTimeout(() => { R.timers.delete(num); markRead(num); }, dwellFor(num)));
        } else if (R.timers.has(num)) {
          clearTimeout(R.timers.get(num)); R.timers.delete(num);
        }
      }
    }, { root: scroller(), threshold: thresholds });
    R.els.forEach(el => R.observer.observe(el));
  }
  function markRead(num) {
    if (R.st.read.has(num) || !isVisible()) return;
    R.st.read.add(num);
    saveState();
    const el = $('qa-' + num);
    if (el) el.classList.add('is-read');
    updateChrome();
  }

  // ---------- Joriy pozitsiya, "yuqoriga" tugmasi, davom ettirish ----------
  function currentIndex() {
    const sc = scroller();
    if (!sc || !R.els.length) return -1;
    const top = sc.getBoundingClientRect().top + 70;
    let lo = 0, hi = R.els.length - 1, ans = R.els.length - 1;
    while (lo <= hi) {             // ikkilik qidiruv: pastki cheti chiziqdan o'tgan birinchi element
      const mid = (lo + hi) >> 1;
      if (R.els[mid].getBoundingClientRect().bottom > top) { ans = mid; hi = mid - 1; } else lo = mid + 1;
    }
    return ans;
  }
  function onScroll() {
    if (R.raf) return;
    R.raf = requestAnimationFrame(() => {
      R.raf = 0;
      const sc = scroller();
      if (!sc || !isVisible()) return;
      const idx = currentIndex();
      R.currentNum = idx >= 0 ? R.visible[idx].num : null;
      const fab = $('qrFab');
      if (fab) {
        fab.classList.toggle('is-shown', sc.scrollTop > 500);
        const pos = $('qrPos');
        if (pos && idx >= 0) pos.textContent = `${idx + 1}/${R.visible.length}`;
      }
      // Faqat foydalanuvchi haqiqatan aylantirganda pozitsiyani eslab qolamiz
      if (sc.scrollTop > 200 && R.currentNum && !R.terms.length && Date.now() - R.lastSaveT > 800) {
        R.lastSaveT = Date.now();
        if (R.st.last !== R.currentNum) { R.st.last = R.currentNum; saveState(); }
        hideResume();
      }
    });
  }

  function showResume() {
    const box = $('qrResume');
    const n = R.st.last;
    if (!box) return;
    if (!n || !R.byNum.has(n) || n === (R.data[0] && R.data[0].num)) { box.innerHTML = ''; return; }
    box.innerHTML = `<div class="qr-resume">
        <span>📍 Oxirgi marta <b>${n}-savol</b>da to‘xtagansiz.</span>
        <span class="qr-resume-actions">
          <button type="button" class="qr-btn qr-btn-primary" data-jump="${n}">Davom ettirish</button>
          <button type="button" class="qr-icon-btn" data-act="hide-resume" title="Yopish">×</button>
        </span>
      </div>`;
  }
  function hideResume() { const box = $('qrResume'); if (box && box.innerHTML) box.innerHTML = ''; }

  function jump(num, opts = {}) {
    if (!R.byNum.has(num)) { toast(`${num}-savol mavjud emas (1–${R.data[R.data.length - 1].num})`); return; }
    if (!R.visible.some(d => d.num === num)) {
      R.filter = 'all'; setQuery(''); renderList();
    }
    const el = $('qa-' + num), sc = scroller();
    if (!el || !sc) return;
    hideResume();
    const y = sc.scrollTop + el.getBoundingClientRect().top - sc.getBoundingClientRect().top - 12;
    sc.scrollTo({ top: Math.max(0, y), behavior: opts.instant ? 'auto' : 'smooth' });
    el.classList.remove('qr-flash'); void el.offsetWidth; el.classList.add('qr-flash');
  }
  function step(dir) {
    if (!R.visible.length) return;
    const sc = scroller();
    let idx = Math.max(0, currentIndex());
    const top = R.els[idx].getBoundingClientRect().top - sc.getBoundingClientRect().top;
    // Keyingi: joriy savol sarlavhasi tepada turgan bo'lsa — keyingisiga, aks holda shu savol boshiga.
    // Oldingi: uzun javob o'rtasida bo'lsak — avval shu savol boshiga qaytamiz.
    if (dir > 0) { if (top <= 20) idx++; } else if (top >= -5) idx--;
    idx = Math.max(0, Math.min(R.visible.length - 1, idx));
    jump(R.visible[idx].num);
  }

  function toast(msg) {
    if (typeof showToastNotification === 'function') showToastNotification(msg);
  }

  // ---------- Qidiruv ----------
  function setQuery(q) {
    R.query = q.trim();
    const isNum = /^\d+$/.test(R.query);
    R.terms = isNum ? [] : norm(R.query).split(' ').filter(t => t.length > 0);
    const input = $('qrSearch');
    if (input && input.value.trim() !== R.query) input.value = R.query;
    const hint = $('qrSearchHint');
    if (hint) {
      hint.hidden = !isNum;
      if (isNum) hint.textContent = `Enter — ${R.query}-savolga o‘tish`;
    }
  }

  // ---------- Mundarija ----------
  function openDrawer() {
    const list = $('qrDrawerList');
    if (!list) return;
    const s = R.st;
    const items = R.visible.length ? R.visible : R.data;
    list.innerHTML = items.map(d => {
      const marks = (s.saved.has(d.num) ? '<span class="qr-toc-star">★</span>' : '') +
        (isTest()
          ? (s.known.has(d.num) ? '<span class="qr-toc-ok">✓</span>' : s.review.has(d.num) ? '<span class="qr-toc-rev">↻</span>' : '')
          : (s.read.has(d.num) ? '<span class="qr-toc-ok">✓</span>' : ''));
      return `<button type="button" class="qr-toc-row${d.num === R.currentNum ? ' is-current' : ''}" data-jump="${d.num}">
          <span class="qr-toc-n">${d.num}</span><span class="qr-toc-t">${esc(d.q.replace(/\*\*/g, ''))}</span><span class="qr-toc-m">${marks}</span>
        </button>`;
    }).join('');
    const head = $('qrDrawerCount');
    if (head) head.textContent = `${items.length} ta`;
    $('qrDrawer').classList.add('is-open');
    $('qrDrawer').setAttribute('aria-hidden', 'false');
    $('qrDrawerBackdrop').classList.add('is-open');
    const cur = list.querySelector('.is-current');
    if (cur) cur.scrollIntoView({ block: 'center' });
  }
  function closeDrawer() {
    const d = $('qrDrawer');
    if (!d) return;
    d.classList.remove('is-open');
    d.setAttribute('aria-hidden', 'true');
    $('qrDrawerBackdrop').classList.remove('is-open');
  }

  // ---------- Sozlamalar (shrift, mavzu) ----------
  function applyScale() {
    const sc = SCALES[R.prefs.scaleIdx] || 1;
    const canvas = $('archaeologyCanvas');
    if (canvas) canvas.style.setProperty('--qr-scale', sc);
    const lbl = $('qrScaleLbl');
    if (lbl) lbl.textContent = Math.round(sc * 100) + '%';
  }
  function changeScale(dir) {
    const cur = SCALES[R.prefs.scaleIdx] ? R.prefs.scaleIdx : 1;
    R.prefs.scaleIdx = Math.max(0, Math.min(SCALES.length - 1, cur + dir));
    savePrefs();
    // Shrift o'zgarganda joriy savol joyida qolsin
    const keep = R.currentNum;
    applyScale();
    if (keep) requestAnimationFrame(() => jump(keep, { instant: true }));
  }
  function syncThemeBtn() {
    const b = $('qrThemeBtn');
    if (!b) return;
    const dark = document.body.classList.contains('dark');
    b.textContent = dark ? '☀️' : '🌙';
    b.title = dark ? 'Kunduzgi mavzuga o‘tish' : 'Tungi mavzuga o‘tish';
  }
  function togglePop(force) {
    const pop = $('qrSettings');
    if (!pop) return;
    const open = typeof force === 'boolean' ? force : pop.hidden;
    pop.hidden = !open;
    const btn = $('qrSettingsBtn');
    if (btn) btn.setAttribute('aria-expanded', String(open));
  }

  // ---------- Hodisalar ----------
  function onClick(e) {
    const t = e.target;
    const pop = $('qrSettings');
    if (pop && !pop.hidden && !t.closest('#qrSettings') && !t.closest('#qrSettingsBtn')) togglePop(false);

    const jumpEl = t.closest('[data-jump]');
    if (jumpEl) { closeDrawer(); jump(+jumpEl.dataset.jump); return; }

    const chip = t.closest('[data-filter]');
    if (chip) {
      R.filter = R.filter === chip.dataset.filter && chip.dataset.filter !== 'all' ? 'all' : chip.dataset.filter;
      renderList(); scroller().scrollTop = 0; return;
    }
    const modeBtn = t.closest('[data-mode]');
    if (modeBtn) {
      if (R.st.mode !== modeBtn.dataset.mode) {
        R.st.mode = modeBtn.dataset.mode;
        R.revealed.clear(); R.override.clear();
        if (R.filter === 'unread') R.filter = 'all';
        saveState(); renderList(); syncBookMode();
        if (!isBook()) scroller().scrollTop = 0;
        if (isTest()) toast('🧠 Tekshirish rejimi: savolni o‘qing, javobni eslang, so‘ng ochib tekshiring.');
        if (isBook()) toast('📚 Kitob rejimi: savol-javoblarni varaqlang yoki PDF kitob oching.');
      }
      return;
    }

    const actEl = t.closest('[data-act]');
    if (!actEl) return;
    const act = actEl.dataset.act;
    const item = actEl.closest('.qr-item');
    const num = item ? +item.dataset.num : null;
    const s = R.st;

    switch (act) {
      case 'toggle':
        if (isTest()) { R.revealed.has(num) ? R.revealed.delete(num) : R.revealed.add(num); }
        else R.override.set(num, !isOpen(num));
        replaceItem(num);
        break;
      case 'reveal':
        R.revealed.add(num); replaceItem(num); break;
      case 'save':
        s.saved.has(num) ? s.saved.delete(num) : s.saved.add(num);
        saveState(); replaceItem(num); break;
      case 'known':
      case 'review': {
        const set = act === 'known' ? s.known : s.review, other = act === 'known' ? s.review : s.known;
        const wasOn = set.has(num);
        if (wasOn) set.delete(num); else { set.add(num); other.delete(num); }
        s.read.add(num);
        saveState();
        if (!wasOn) {
          // Keyingi savolga avtomatik o'tish — kartochka uslubida ketma-ket ishlash
          R.revealed.delete(num); replaceItem(num);
          const i = R.visible.findIndex(d => d.num === num);
          if (i >= 0 && i < R.visible.length - 1) jump(R.visible[i + 1].num);
          else toast('🎉 Ro‘yxat oxiriga yetdingiz!');
        } else replaceItem(num);
        break;
      }
      case 'compact':
        s.compact = !s.compact; R.override.clear(); saveState();
        { const keep = R.currentNum; renderList(); if (keep) jump(keep, { instant: true }); }
        break;
      case 'shuffle':
        if (R.order) R.order = null;
        else {
          const nums = R.data.map(d => d.num);
          for (let i = nums.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [nums[i], nums[j]] = [nums[j], nums[i]]; }
          R.order = new Map(nums.map((n, i) => [n, i]));
        }
        R.revealed.clear(); renderList(); scroller().scrollTop = 0;
        toast(R.order ? '🔀 Savollar aralashtirildi' : 'Asl tartib tiklandi');
        break;
      case 'toc': openDrawer(); break;
      case 'close-drawer': closeDrawer(); break;
      case 'settings': togglePop(); break;
      case 'font-inc': changeScale(1); break;
      case 'font-dec': changeScale(-1); break;
      case 'theme':
        if (typeof toggleTheme === 'function') toggleTheme();
        syncThemeBtn(); break;
      case 'top': scroller().scrollTo({ top: 0, behavior: 'smooth' }); break;
      case 'clear-search': setQuery(''); renderList(); $('qrSearch').focus(); break;
      case 'hide-resume': hideResume(); break;
    }
  }

  function onKey(e) {
    if (!isVisible()) return;
    const tag = (e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;
    if (e.key === 'Escape') {
      const drawer = $('qrDrawer');
      if (drawer && drawer.classList.contains('is-open')) { closeDrawer(); return; }
      if (!$('qrSettings').hidden) { togglePop(false); return; }
      if (typing && R.query) { setQuery(''); renderList(); return; }
      if (typing) e.target.blur();
      return;
    }
    if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    const h3 = e.target.closest && e.target.closest('.arch-qa-q');
    if (h3 && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); h3.click(); return; }
    switch (e.key) {
      case '/': {
        e.preventDefault();
        const inp = $('qrSearch');
        inp.focus(); inp.select();
        setTimeout(() => { if (inp.value === '/') inp.value = ''; }, 0); // ba'zi brauzerlarda belgi baribir tushib qoladi
        break;
      }
      case 'j': case 'J': step(1); break;
      case 'k': case 'K': step(-1); break;
      case 's': case 'S': if (R.currentNum) { const el = $('qa-' + R.currentNum); const b = el && el.querySelector('[data-act="save"]'); if (b) b.click(); } break;
      case 'm': case 'M': openDrawer(); break;
    }
  }

  function bindOnce() {
    if (R.bound) return;
    const p = page();
    if (!p) return;
    R.bound = true;
    p.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    scroller().addEventListener('scroll', onScroll, { passive: true });
    const input = $('qrSearch');
    input.addEventListener('input', () => {
      clearTimeout(R.searchT);
      R.searchT = setTimeout(() => {
        setQuery(input.value);
        renderList();
        scroller().scrollTop = 0;
      }, 160);
    });
    input.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      clearTimeout(R.searchT);
      const v = input.value.trim();
      if (/^\d+$/.test(v)) { setQuery(''); renderList(); jump(+v); input.blur(); return; }
      setQuery(v); renderList();
      if (R.visible.length) { scroller().scrollTop = 0; input.blur(); }
    });
    // Mavzu boshqa joydan o'zgarsa ham tugma belgisi to'g'ri tursin
    new MutationObserver(syncThemeBtn).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  // ---------- Ommaviy API ----------
  function mount(list, title, topic) {
    if (R.topic && R.st) saveState();
    R.topic = topic || 'arxeologiya';
    R.title = title;
    R.data = (Array.isArray(list) ? list : []).map((it, i) => ({
      num: it.num || i + 1, q: String(it.q || ''), a: String(it.a || ''),
      hay: norm((it.q || '') + ' ' + (it.a || '')), hayQ: norm(it.q)
    }));
    R.byNum = new Map(R.data.map(d => [d.num, d]));
    R.prefs = loadJSON(PREFS_KEY, { scaleIdx: 1 });
    R.st = loadState();
    if (!R.data.length) R.st.mode = 'book';
    R.filter = 'all'; R.override = new Map(); R.revealed = new Set(); R.order = null;

    const canvas = $('archaeologyCanvas');
    if (!canvas) return;
    canvas.innerHTML = `
      <header class="arch-wiki-header">
        <h1 class="arch-wiki-title">${esc(title)}</h1>
        <div class="arch-wiki-sub" id="qrSub"></div>
      </header>
      <div id="qrResume"></div>
      <div class="arch-qa-list" id="qrList"></div>`;

    bindOnce();
    setQuery('');
    closeDrawer(); togglePop(false);
    applyScale(); syncThemeBtn();
    renderList();
    syncBookMode();
    const sc = scroller();
    if (sc) sc.scrollTop = 0;
    if (!isBook()) showResume();
  }

  function unmount() {
    if (R.st) saveState();
    if (window.BookReader) window.BookReader.unmount();
    closeDrawer(); togglePop(false);
    if (R.observer) R.observer.disconnect();
    R.timers.forEach(clearTimeout); R.timers.clear();
  }

  window.QaReader = { mount, unmount };
})();
