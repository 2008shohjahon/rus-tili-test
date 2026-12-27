/* ============================================================
   KITOB O'QUVCHI (St.PageFlip + PDF.js)
   Har bir Tarix bo'limidagi savol-javoblarni hamda yuklangan PDF
   kitoblarni haqiqiy kitob varaqalash formatida o'qish moduli
   ============================================================ */
(function () {
  'use strict';

  const PDFJS_URL = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs';
  const PDFJS_WORKER_URL = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';
  const RANGE = 4;

  const $ = (id) => document.getElementById(id);

  const B = {
    mounted: false,
    bound: false,
    topic: '',
    title: '',
    qaData: [],
    source: 'qa', // 'qa' | 'pdf'
    pdfjs: null,
    pdf: null,
    book: null,
    pages: [],
    ratio: 1.41,
    current: 0,
    key: '',
    busy: false,
    task: null,
    taskIndex: -1,
    version: 0,
    resizeTimer: null
  };

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function richText(raw) {
    return String(raw || '').split(/\*\*(.+?)\*\*/g)
      .map((seg, i) => (i % 2 ? '<strong>' + esc(seg) + '</strong>' : esc(seg)))
      .join('');
  }

  function formatQaBody(a) {
    const txt = String(a || '').trim();
    const parts = txt.split(/\s*•\s+/).filter(Boolean);
    if (!txt.includes('• ') || parts.length <= 1) {
      return `<p class="bk-qa-p">${richText(txt)}</p>`;
    }
    const lead = txt.startsWith('•') ? '' : `<p class="bk-qa-p">${richText(parts.shift())}</p>`;
    return lead + `<ul class="bk-qa-ul">${parts.map(p => `<li>${richText(p)}</li>`).join('')}</ul>`;
  }

  const savePage = (v) => { try { if (B.key) localStorage.setItem(B.key, String(v)); } catch (e) {} };
  const loadPage = () => { try { return B.key ? (+localStorage.getItem(B.key) || 0) : 0; } catch (e) { return 0; } };

  function fitBook() {
    const wrap = $('bkWrap');
    if (!wrap) return;
    const vh = Math.max(420, window.innerHeight - 180);
    const w = Math.max(280, vh / B.ratio);
    wrap.style.maxWidth = (window.innerWidth < 760 ? w : Math.min(w * 2, 1120)) + 'px';
  }

  function destroyBook() {
    B.version++;
    if (B.task) {
      try { B.task.cancel(); } catch (e) {}
      B.task = null;
    }
    if (B.book) {
      try { B.book.destroy(); } catch (e) {}
      B.book = null;
    }
    B.pages.forEach(el => {
      const c = el && el.querySelector && el.querySelector('canvas');
      if (c) { c.width = 0; c.height = 0; }
    });
    B.pages = [];
  }

  async function destroyPdf() {
    if (B.pdf) {
      try { await B.pdf.destroy(); } catch (e) {}
      B.pdf = null;
    }
  }

  function updateSourceButtons() {
    const qaBtn = $('bkSourceQa');
    const pdfLabel = $('bkSourcePdfLabel');
    if (qaBtn) {
      qaBtn.hidden = B.qaData.length === 0;
      qaBtn.classList.toggle('is-active', B.source === 'qa');
    }
    if (pdfLabel) {
      pdfLabel.classList.toggle('is-active', B.source === 'pdf');
    }
  }

  function updatePager(index, total) {
    B.current = index;
    const numEl = $('bkNum');
    const totEl = $('bkTotal');
    if (numEl) {
      numEl.max = String(Math.max(1, total));
      numEl.value = String(total > 0 ? index + 1 : 0);
    }
    if (totEl) totEl.textContent = '/ ' + total;
    savePage(index);
  }

  // ---------- Q&A Kitob rejimi ----------
  function buildQaBook() {
    destroyBook();
    B.source = 'qa';
    updateSourceButtons();
    const wrap = $('bkWrap');
    if (!wrap) return;

    if (!B.qaData.length) {
      wrap.innerHTML = `<div class="bk-empty">📚 Ushbu bo‘limda hozircha savol-javoblar yo‘q.<br><small>Yuqoridagi <b>«📄 PDF ochish»</b> tugmasi orqali istalgan PDF kitobni varaqalab o‘qishingiz mumkin.</small></div>`;
      updatePager(0, 0);
      return;
    }

    if (typeof St === 'undefined' || !St.PageFlip) {
      wrap.innerHTML = `<div class="bk-empty">⚠️ Kitob kutubxonasi yuklanmadi. Internet aloqasini tekshirib, sahifani yangilang.</div>`;
      return;
    }

    B.ratio = 1.38;
    B.key = `kitob:qa:${B.topic}`;
    fitBook();

    const root = document.createElement('div');
    wrap.replaceChildren(root);

    const totalPages = B.qaData.length + 1; // 1 muqova + N ta savol-javob
    const els = [];

    // 1-sahifa: Muqova
    const cover = document.createElement('div');
    cover.className = 'bk-page bk-cover';
    cover.setAttribute('data-density', 'hard');
    cover.innerHTML = `
      <div class="bk-cover-inner">
        <div class="bk-cover-kicker">KOINOT MEDIA • KITOB FORMATI</div>
        <div class="bk-cover-icon">📖</div>
        <h2 class="bk-cover-title">${esc(B.title)}</h2>
        <div class="bk-cover-sub">Savol-javoblar to‘plami • ${B.qaData.length} ta savol</div>
        <div class="bk-cover-hint">Sahifani bosing yoki ◀ / ▶ tugmalari bilan varaqlang</div>
      </div>`;
    root.appendChild(cover);
    els.push(cover);

    // 2..N+1 sahifalar: Har bir savol-javob alohida kitob sahifasida
    B.qaData.forEach((d, idx) => {
      const el = document.createElement('div');
      el.className = 'bk-page bk-qa-page';
      el.innerHTML = `
        <div class="bk-qa-sheet">
          <div class="bk-qa-head">
            <span class="bk-qa-topic">${esc(B.title)}</span>
            <span class="bk-qa-badge">Savol #${d.num}</span>
          </div>
          <h3 class="bk-qa-q">${esc(d.q)}</h3>
          <div class="bk-qa-body">${formatQaBody(d.a)}</div>
          <div class="bk-qa-foot">${idx + 2} / ${totalPages}</div>
        </div>`;
      // Uzun javob ichida scroll qilganda kitob sahifasi bexosdan ag'darilib ketmasin
      const bodyEl = el.querySelector('.bk-qa-body');
      if (bodyEl) {
        bodyEl.addEventListener('pointerdown', (e) => e.stopPropagation());
        bodyEl.addEventListener('mousedown', (e) => e.stopPropagation());
        bodyEl.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
      }
      root.appendChild(el);
      els.push(el);
    });

    B.pages = els;
    const saved = Math.min(Math.max(loadPage(), 0), totalPages - 1);
    B.current = saved;

    B.book = new St.PageFlip(root, {
      width: 500,
      height: Math.round(500 * B.ratio),
      size: 'stretch',
      minWidth: 280,
      maxWidth: 900,
      minHeight: Math.round(280 * B.ratio),
      maxHeight: Math.round(900 * B.ratio),
      showCover: true,
      usePortrait: true,
      startPage: saved,
      flippingTime: 550,
      maxShadowOpacity: 0.28
    });
    B.book.loadFromHTML(els);
    B.book.on('flip', (e) => updatePager(e.data, totalPages));
    updatePager(saved, totalPages);
  }

  // ---------- PDF Kitob rejimi (PDF.js + St.PageFlip) ----------
  async function ensurePdfJs() {
    if (B.pdfjs) return B.pdfjs;
    const mod = await import(PDFJS_URL);
    mod.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL;
    B.pdfjs = mod;
    return mod;
  }

  async function makeCanvas(index, cssWidth, onTask) {
    const page = await B.pdf.getPage(index + 1);
    const base = page.getViewport({ scale: 1 });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const viewport = page.getViewport({ scale: (cssWidth * dpr) / base.width });
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const t = page.render({ canvasContext: canvas.getContext('2d'), viewport });
    if (onTask) onTask(t);
    await t.promise;
    return canvas;
  }

  function dropCanvas(el) {
    if (!el) return;
    const c = el.querySelector('canvas');
    if (c) { c.width = 0; c.height = 0; }
    el.replaceChildren();
  }

  async function pumpPdf() {
    if (B.busy || !B.book || B.source !== 'pdf' || !B.pdf) return;
    B.busy = true;
    const v = B.version;
    try {
      while (v === B.version) {
        let next = -1;
        for (let d = 0; d <= RANGE && next < 0; d++) {
          for (const i of [B.current + d, B.current - d]) {
            if (B.pages[i] && !B.pages[i].firstChild) { next = i; break; }
          }
        }
        if (next < 0) break;
        try {
          B.taskIndex = next;
          const width = B.book.getBoundsRect().pageWidth || 450;
          const canvas = await makeCanvas(next, width, t => { B.task = t; });
          if (v === B.version && Math.abs(next - B.current) <= RANGE) {
            B.pages[next].replaceChildren(canvas);
          }
        } catch (e) {
          if (e && e.name !== 'RenderingCancelledException' && v === B.version && B.pages[next]) {
            B.pages[next].textContent = 'Sahifa ochilmadi';
          }
        }
      }
    } finally {
      B.busy = false;
      if (v !== B.version && B.source === 'pdf') pumpPdf();
    }
  }

  function showPdfPage(index) {
    updatePager(index, B.pdf ? B.pdf.numPages : 0);
    if (B.task && Math.abs(B.taskIndex - B.current) > RANGE) {
      try { B.task.cancel(); } catch (e) {}
    }
    B.pages.forEach((el, i) => {
      if (Math.abs(i - B.current) > RANGE) dropCanvas(el);
    });
    pumpPdf();
  }

  async function openPdfFile(file) {
    const wrap = $('bkWrap');
    if (wrap) wrap.innerHTML = `<div class="bk-empty">⏳ PDF yuklanmoqda: ${esc(file.name)}...</div>`;
    const pdfjs = await ensurePdfJs();
    const doc = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
    destroyBook();
    await destroyPdf();
    B.pdf = doc;
    B.source = 'pdf';
    B.key = `kitob:${file.name}:${file.size}`;
    updateSourceButtons();

    const first = (await B.pdf.getPage(1)).getViewport({ scale: 1 });
    B.ratio = first.height / first.width;
    fitBook();

    const root = document.createElement('div');
    wrap.replaceChildren(root);
    B.pages = Array.from({ length: B.pdf.numPages }, () => {
      const el = document.createElement('div');
      el.className = 'bk-page bk-pdf-page';
      root.appendChild(el);
      return el;
    });

    const saved = Math.min(Math.max(loadPage(), 0), B.pdf.numPages - 1);
    B.current = saved;

    B.book = new St.PageFlip(root, {
      width: 500,
      height: Math.round(500 * B.ratio),
      size: 'stretch',
      minWidth: 280,
      maxWidth: 1000,
      minHeight: Math.round(280 * B.ratio),
      maxHeight: Math.round(1000 * B.ratio),
      showCover: true,
      usePortrait: true,
      startPage: saved,
      flippingTime: 600,
      maxShadowOpacity: 0.3
    });
    B.book.loadFromHTML(B.pages);
    B.book.on('flip', (e) => showPdfPage(e.data));
    showPdfPage(saved);
  }

  // ---------- Zoom va Fullscreen ----------
  async function openZoom() {
    const overlay = $('bkZoom');
    const content = $('bkZoomContent');
    if (!overlay || !content) return;

    if (B.source === 'pdf' && B.pdf) {
      content.innerHTML = '<div class="bk-empty" style="color:#fff">⏳ Kattalashtirilmoqda...</div>';
      overlay.classList.remove('hidden');
      try {
        const canvas = await makeCanvas(B.current, 1100);
        canvas.style.width = '1100px';
        canvas.style.maxWidth = 'none';
        content.replaceChildren(canvas);
      } catch (e) {
        content.innerHTML = '<div class="bk-empty" style="color:#fff">Sahifani kattalashtirib bo‘lmadi.</div>';
      }
      return;
    }

    if (B.source === 'qa' && B.qaData.length) {
      const qaIdx = B.current === 0 ? 0 : B.current - 1;
      const d = B.qaData[qaIdx];
      if (!d) return;
      content.innerHTML = `
        <article class="bk-zoom-sheet">
          <div class="bk-qa-head">
            <span class="bk-qa-topic">${esc(B.title)}</span>
            <span class="bk-qa-badge">Savol #${d.num}</span>
          </div>
          <h2 class="bk-zoom-q">${esc(d.q)}</h2>
          <div class="bk-zoom-body">${formatQaBody(d.a)}</div>
        </article>`;
      overlay.classList.remove('hidden');
    }
  }

  function closeZoom() {
    const overlay = $('bkZoom');
    if (overlay) overlay.classList.add('hidden');
  }

  function toggleFullscreen() {
    const stage = $('qrBookStage') || document.documentElement;
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    } else {
      stage.requestFullscreen?.();
    }
  }

  function bindOnce() {
    if (B.bound) return;
    B.bound = true;

    const fileInp = $('bkPdfFile');
    if (fileInp) {
      fileInp.addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        if (f) openPdfFile(f).catch(err => alert('PDF ochilmadi: ' + (err.message || err)));
        e.target.value = '';
        e.target.blur();
      });
    }

    const qaBtn = $('bkSourceQa');
    if (qaBtn) {
      qaBtn.addEventListener('click', async () => {
        await destroyPdf();
        buildQaBook();
      });
    }

    const prev = $('bkPrev');
    if (prev) prev.addEventListener('click', () => B.book && B.book.flipPrev());

    const next = $('bkNext');
    if (next) next.addEventListener('click', () => B.book && B.book.flipNext());

    const num = $('bkNum');
    if (num) {
      num.addEventListener('change', (e) => {
        if (!B.book) return;
        const max = B.source === 'pdf' ? (B.pdf ? B.pdf.numPages : 1) : (B.qaData.length + 1);
        const i = Math.max(0, Math.min(max - 1, (parseInt(e.target.value, 10) || 1) - 1));
        B.book.turnToPage(i);
        if (B.source === 'pdf') showPdfPage(i);
        else updatePager(i, max);
      });
    }

    const zoomBtn = $('bkZoomBtn');
    if (zoomBtn) zoomBtn.addEventListener('click', openZoom);

    const zoomClose = $('bkZoomClose');
    if (zoomClose) zoomClose.addEventListener('click', closeZoom);

    const zoomOverlay = $('bkZoom');
    if (zoomOverlay) {
      zoomOverlay.addEventListener('click', (e) => {
        if (e.target === zoomOverlay) closeZoom();
      });
    }

    const fullBtn = $('bkFullBtn');
    if (fullBtn) fullBtn.addEventListener('click', toggleFullscreen);

    document.addEventListener('keydown', (e) => {
      if (!B.mounted) return;
      const stage = $('qrBookStage');
      if (!stage || stage.classList.contains('hidden')) return;
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      if (e.key === 'ArrowRight') { e.preventDefault(); B.book && B.book.flipNext(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); B.book && B.book.flipPrev(); }
      else if (e.key === 'Escape') { closeZoom(); }
    });

    window.addEventListener('resize', () => {
      if (!B.mounted || !B.book) return;
      clearTimeout(B.resizeTimer);
      B.resizeTimer = setTimeout(() => {
        if (!B.book) return;
        fitBook();
        B.book.update();
        if (B.source === 'pdf') {
          B.version++;
          if (B.task) { try { B.task.cancel(); } catch (e) {} }
          B.pages.forEach(dropCanvas);
          pumpPdf();
        }
      }, 300);
    });
  }

  function mount(qaList, title, topic) {
    bindOnce();
    B.mounted = true;
    B.topic = topic || 'tarix';
    B.title = title || 'Kitob';
    B.qaData = Array.isArray(qaList) ? qaList : [];
    const stage = $('qrBookStage');
    if (stage) stage.classList.remove('hidden');
    buildQaBook();
  }

  function unmount() {
    B.mounted = false;
    closeZoom();
    destroyBook();
    destroyPdf();
    const stage = $('qrBookStage');
    if (stage) stage.classList.add('hidden');
  }

  window.BookReader = { mount, unmount, openPdfFile };
})();
