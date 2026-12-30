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
    const bar = document.querySelector('#qrBookStage .bk-bar');
    if (!wrap) return;
    const barH = bar ? bar.offsetHeight : 48;
    const availH = Math.max(320, window.innerHeight - barH - 22);
    const availW = Math.max(280, window.innerWidth - 16);
    const isPortrait = window.innerWidth < 820;
    const targetW = isPortrait
      ? Math.min(availW, Math.round(availH / B.ratio))
      : Math.min(availW, Math.round((availH / B.ratio) * 2));
    wrap.style.width = targetW + 'px';
    wrap.style.maxWidth = '100%';
    wrap.style.height = availH + 'px';
  }

  function getFlipConfig(savedPage, ratio) {
    const isPortrait = window.innerWidth < 820;
    const pageW = isPortrait ? Math.max(300, Math.min(window.innerWidth - 16, 620)) : 560;
    const pageH = Math.round(pageW * ratio);
    return {
      width: pageW,
      height: pageH,
      size: 'stretch',
      minWidth: 260,
      maxWidth: 1400,
      minHeight: Math.round(260 * ratio),
      maxHeight: Math.round(1400 * ratio),
      showCover: true,
      usePortrait: true,
      startPage: savedPage,
      flippingTime: 420,
      swipeDistance: 18,
      mobileScrollSupport: false,
      useMouseEvents: false,
      clickEventForward: false,
      drawShadow: true,
      maxShadowOpacity: 0.32,
      showPageCorners: false,
      autoSize: true
    };
  }

  function destroyBook() {
    if (window.BookAudio) window.BookAudio.stop();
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

  function isBookPortrait() {
    if (B.book && typeof B.book.getOrientation === 'function') {
      try { return B.book.getOrientation() === 'portrait'; } catch (e) {}
    }
    return window.innerWidth < 820;
  }

  function isPageVisible(targetPage, refCurrent) {
    const cur = typeof refCurrent === 'number' ? refCurrent : B.current;
    if (isBookPortrait()) return targetPage === cur;
    if (cur === 0) return targetPage === 0;
    const left = cur % 2 === 1 ? cur : cur - 1;
    return targetPage === left || targetPage === left + 1;
  }

  function getBookAudioAdapter() {
    return {
      getTopic: () => B.topic,
      getTotalPages: () => B.pages.length,
      getQaByPageIndex: (pageIndex) => (pageIndex >= 1 ? B.qaData[pageIndex - 1] || null : null),
      getPageEl: (pageIndex) => B.pages[pageIndex] || null,
      getPageIndexByQNum: (qNum) => {
        const idx = B.qaData.findIndex(item => item.num === qNum);
        return idx >= 0 ? idx + 1 : -1;
      },
      isPageVisible,
      flipToNextPage: (targetPage, onDone) => {
        if (!B.book || targetPage >= B.pages.length) {
          if (onDone) onDone();
          return;
        }
        let finished = false;
        const finish = () => {
          if (finished) return;
          finished = true;
          clearTimeout(fallbackTimer);
          setTimeout(() => { if (onDone) onDone(); }, 120);
        };
        const fallbackTimer = setTimeout(finish, 680);
        const onceFlip = () => {
          finish();
        };
        // St.PageFlip on('flip') — bitta martalik kutish
        B._onAutoFlipOnce = onceFlip;
        try {
          B.book.flipNext();
        } catch (e) {
          try { B.book.turnToPage(targetPage); } catch (e2) {}
          finish();
        }
      }
    };
  }

  // ---------- Q&A Kitob rejimi ----------
  function buildQaBook() {
    destroyBook();
    B.source = 'qa';
    updateSourceButtons();
    const wrap = $('bkWrap');
    if (!wrap) return;

    if (!B.qaData.length) {
      wrap.style.width = '';
      wrap.style.height = '';
      wrap.innerHTML = `<div class="bk-empty">📚 Ushbu bo‘limda hozircha savol-javoblar yo‘q.<br><small>Yuqoridagi <b>«📄 PDF ochish»</b> tugmasi orqali istalgan PDF kitobni varaqalab o‘qishingiz mumkin.</small></div>`;
      updatePager(0, 0);
      return;
    }

    if (typeof St === 'undefined' || !St.PageFlip) {
      wrap.innerHTML = `<div class="bk-empty">⚠️ Kitob kutubxonasi yuklanmadi. Internet aloqasini tekshirib, sahifani yangilang.</div>`;
      return;
    }

    B.ratio = window.innerWidth < 820 ? 1.52 : 1.34;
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
        <div class="bk-cover-hint">Sahifani barmoq bilan suring yoki ◀ / ▶ tugmalaridan foydalaning</div>
      </div>`;
    root.appendChild(cover);
    els.push(cover);

    const hasAudio = !!window.BookAudio;

    // 2..N+1 sahifalar: Har bir savol-javob alohida kitob sahifasida
    B.qaData.forEach((d, idx) => {
      const pageIndex = idx + 1;
      const el = document.createElement('div');
      el.className = 'bk-page bk-qa-page';

      const content = hasAudio
        ? window.BookAudio.renderQaContent(d.q, d.a)
        : { qHtml: esc(d.q), bodyHtml: formatQaBody(d.a) };
      const audioBtnsHtml = hasAudio
        ? window.BookAudio.renderPageButtonsHtml(pageIndex, d.num)
        : '';

      el.innerHTML = `
        <div class="bk-qa-sheet" data-page-index="${pageIndex}" data-q-num="${d.num}">
          <div class="bk-qa-head">
            <span class="bk-qa-topic">${esc(B.title)}</span>
            <div class="bk-qa-head-right">
              <span class="bk-qa-badge">Savol #${d.num}</span>
              ${audioBtnsHtml}
            </div>
          </div>
          <h3 class="bk-qa-q">${content.qHtml}</h3>
          <div class="bk-qa-body">${content.bodyHtml}</div>
          <div class="bk-qa-foot">${idx + 2} / ${totalPages}</div>
        </div>`;

      // G'ildirak (wheel) bilan uzun javobni o'qish imkoni, lekin barmoq/sichqoncha surishiga to'sqinlik qilmaydi
      const bodyEl = el.querySelector('.bk-qa-body');
      if (bodyEl) {
        bodyEl.addEventListener('wheel', (e) => {
          if (bodyEl.scrollHeight > bodyEl.clientHeight + 2) {
            e.stopPropagation();
          }
        }, { passive: true });
      }
      if (hasAudio) {
        window.BookAudio.guardPageElement(el);
      }
      root.appendChild(el);
      els.push(el);
    });

    B.pages = els;
    const saved = Math.min(Math.max(loadPage(), 0), totalPages - 1);
    B.current = saved;

    B.book = new St.PageFlip(root, getFlipConfig(saved, B.ratio));
    B.book.loadFromHTML(els);
    B.book.on('flip', (e) => {
      updatePager(e.data, totalPages);
      if (typeof B._onAutoFlipOnce === 'function') {
        const cb = B._onAutoFlipOnce;
        B._onAutoFlipOnce = null;
        cb(e.data);
      }
      if (window.BookAudio) window.BookAudio.onBookFlip(e.data);
    });
    updatePager(saved, totalPages);

    if (window.BookAudio) {
      window.BookAudio.init(getBookAudioAdapter());
    }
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

    B.book = new St.PageFlip(root, getFlipConfig(saved, B.ratio));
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
      const pageIndex = qaIdx + 1;
      const d = B.qaData[qaIdx];
      if (!d) return;
      const hasAudio = !!window.BookAudio;
      const rendered = hasAudio
        ? window.BookAudio.renderQaContent(d.q, d.a)
        : { qHtml: esc(d.q), bodyHtml: formatQaBody(d.a) };
      const btns = hasAudio
        ? window.BookAudio.renderPageButtonsHtml(pageIndex, d.num)
        : '';
      content.innerHTML = `
        <article class="bk-zoom-sheet" data-page-index="${pageIndex}" data-q-num="${d.num}">
          <div class="bk-qa-head">
            <span class="bk-qa-topic">${esc(B.title)}</span>
            <div class="bk-qa-head-right">
              <span class="bk-qa-badge">Savol #${d.num}</span>
              ${btns}
            </div>
          </div>
          <h2 class="bk-zoom-q">${rendered.qHtml}</h2>
          <div class="bk-zoom-body">${rendered.bodyHtml}</div>
        </article>`;
      overlay.classList.remove('hidden');
      if (hasAudio) {
        window.BookAudio.refreshZoomSyncTargets();
      }
    }
  }

  function closeZoom() {
    const overlay = $('bkZoom');
    if (overlay) overlay.classList.add('hidden');
    if (window.BookAudio) window.BookAudio.refreshZoomSyncTargets();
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
        else {
          updatePager(i, max);
          if (window.BookAudio) window.BookAudio.onBookFlip(i);
        }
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

    // Varaqalash faqat sahifaning o'rta qismidan chapga/o'ngga surilgandagina ishlaydi (tugma/sarlavha/tap varaqalamaydi)
    const wrap = $('bkWrap');
    if (wrap) {
      let sx = 0, sy = 0, sPage = -1, sTime = 0;
      const isIgnoredTarget = (t) => !!(
        t && t.closest && t.closest('.bk-audio-controls, .bk-qa-head, button, a, input')
      );
      const isInCenterZone = (x, y) => {
        const rect = wrap.getBoundingClientRect();
        if (!rect.width || !rect.height) return true;
        const rx = (x - rect.left) / rect.width;
        const ry = (y - rect.top) / rect.height;
        // Yuqori sarlavha/mikrofon zonasidan (0..14%) va eng pastki chetdan tashqari o'rta maydon
        return ry >= 0.14 && ry <= 0.92 && rx >= 0.06 && rx <= 0.94;
      };
      const onStart = (x, y, target) => {
        if (isIgnoredTarget(target) || !isInCenterZone(x, y)) {
          sPage = -1;
          return;
        }
        sx = x; sy = y; sPage = B.current; sTime = Date.now();
      };
      const onEnd = (x, y) => {
        if (!B.book || sPage < 0) return;
        const dx = x - sx, dy = y - sy, dt = Date.now() - sTime;
        const origPage = sPage;
        sPage = -1;
        if (dt > 750 || Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
        if (!B.book || B.current !== origPage) return;
        const st = typeof B.book.getState === 'function' ? B.book.getState() : 'read';
        if (st !== 'read') return;
        if (dx < 0) B.book.flipNext();
        else B.book.flipPrev();
      };
      wrap.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length === 1) onStart(e.touches[0].clientX, e.touches[0].clientY, e.target);
      }, { passive: true, capture: true });
      wrap.addEventListener('touchend', (e) => {
        if (e.changedTouches && e.changedTouches.length === 1) onEnd(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
      }, { passive: true, capture: true });
      wrap.addEventListener('mousedown', (e) => { if (e.button === 0) onStart(e.clientX, e.clientY, e.target); }, true);
      wrap.addEventListener('mouseup', (e) => { if (e.button === 0) onEnd(e.clientX, e.clientY); }, true);
    }

    const exitBtn = $('bkExitBtn');
    if (exitBtn) {
      exitBtn.addEventListener('click', () => {
        if (document.fullscreenElement) {
          try { document.exitFullscreen(); } catch (e) {}
        }
        if (B.qaData.length > 0) {
          const readBtn = document.querySelector('#archaeologyPage [data-mode="read"]');
          if (readBtn) { readBtn.click(); return; }
        }
        if (typeof closeArchaeologyPage === 'function') {
          closeArchaeologyPage();
        } else {
          unmount();
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (!B.mounted) return;
      const stage = $('qrBookStage');
      if (!stage || stage.classList.contains('hidden')) return;
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      if (e.key === 'ArrowRight') { e.preventDefault(); B.book && B.book.flipNext(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); B.book && B.book.flipPrev(); }
      else if (e.key === ' ' && window.BookAudio) {
        const st = window.BookAudio.getState();
        if (st.status === 'playing') { e.preventDefault(); window.BookAudio.pause(); }
        else if (st.status === 'paused') { e.preventDefault(); window.BookAudio.resume(); }
      }
      else if (e.key === 'Escape') {
        const zoom = $('bkZoom');
        if (zoom && !zoom.classList.contains('hidden')) closeZoom();
      }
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
      }, 220);
    });
  }

  function mount(qaList, title, topic) {
    bindOnce();
    B.mounted = true;
    B.topic = topic || 'tarix';
    B.title = title || 'Kitob';
    B.qaData = Array.isArray(qaList) ? qaList : [];
    document.body.classList.add('in-book-mode');
    const stage = $('qrBookStage');
    if (stage) stage.classList.remove('hidden');
    requestAnimationFrame(() => buildQaBook());
  }

  function unmount() {
    B.mounted = false;
    document.body.classList.remove('in-book-mode');
    closeZoom();
    destroyBook();
    destroyPdf();
    const stage = $('qrBookStage');
    if (stage) stage.classList.add('hidden');
  }

  window.BookReader = { mount, unmount, openPdfFile };
})();
