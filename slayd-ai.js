// ============================================================
// SEMINAR VA SLAYD AI YORDAMCHISI (slayd-ai.js)
// ============================================================

const ICO = {
  "slides": '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  "code": '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  "image": '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/>',
  "file": '<path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
  "src": '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>'
};

const MODES = {
  slides: { name: "Slayd", desc: "Taqdimot yaratish", hint: "[Foydalanuvchi SLAYD tanladi]", ph: "Mavzu va slaydlar soni. Masalan: Sun’iy intellekt tarixi, 8 ta slayd" },
  code: { name: "Kod", desc: "Dastur kodi yozish", hint: "[Foydalanuvchi KOD tanladi]", ph: "Til va vazifa. Masalan: Python’da ikkilik qidiruv" },
  image: { name: "Rasm", desc: "SVG sxema yoki illyustratsiya", hint: "[Foydalanuvchi RASM tanladi]", ph: "Nimani chizish kerak? Masalan: hujayra tuzilishi sxemasi" },
  file: { name: "Fayl", desc: "Rasm, PDF yoki hujjat", hint: "[Foydalanuvchi HUJJAT yukladi]", ph: "Hujjat bo'yicha savol yoki buyruq yozing..." }
};

const DEF_PH = "Savol yoki buyruq yozing";
const SYS = `Sen universitet talabalariga seminar tayyorlashda yordam beradigan yordamchisan. Foydalanuvchi tilida javob ber (odatda o‘zbek).
Javobing HAR DOIM birinchi qatorda "TYPE: slides", "TYPE: code", "TYPE: image" yoki "TYPE: chat" bilan boshlansin, keyin quyidagi format:
- slides: keyingi qatordan faqat JSON (markdown va izohsiz): {"title":"","slides":[{"layout":"title|bullets|two_column|quote|closing","title":"","bullets":["..."],"notes":"spiker matni"}],"warning":""}. Birinchi slayd "title", oxirgisi "closing". Har slaydda 3-5 band, har biri 12 so‘zdan oshmasin. Aniq slaydlar soni berilsa shuncha qil, berilmasa 8. Faktlarni to‘qima. Agar MANBA MATN berilgan bo‘lsa, faqat unga tayan, yetmasa "warning"da yoz. "quote" va "title"/"closing" da bullets bitta qisqa matn bo‘lishi mumkin.
- code: bitta markdown kod bloki (\`\`\`til), undan keyin 1-3 gaplik tushuntirish.
- image: toza, sodda <svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg"> illyustratsiya yoz (faqat SVG kodi, markdownsiz), oxirida bir qator izoh yozma.
- chat: oddiy javob.`;

let mode = null;
let srcOn = false;
let attachedFiles = []; // [{ name, size, type, dataUrl, text }]
let aiChatHistory = []; // [{ role: 'user'|'assistant', text, raw, filesMeta, ts }]
let busy = false;
let aiBound = false;
let aiLoadedForKey = null;

const AI_USER_KEY_STORAGE = 'ai_gemini_user_key_v1';

function getAiHistoryStorageKey() {
  try {
    const u = (typeof currentUser !== 'undefined' && currentUser) ? currentUser : null;
    const rawId = (u && (u.email || u.name)) ? (u.email || u.name) : 'guest';
    const safe = encodeURIComponent(String(rawId).trim().toLowerCase());
    return 'ai_chat_history_v1_' + safe;
  } catch (e) {
    return 'ai_chat_history_v1_guest';
  }
}

function loadAiChatHistory() {
  const key = getAiHistoryStorageKey();
  if (aiLoadedForKey === key && aiChatHistory.length) return;
  aiLoadedForKey = key;
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    aiChatHistory = Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    aiChatHistory = [];
  }
}

function saveAiChatHistory() {
  try {
    const key = getAiHistoryStorageKey();
    const trimmed = aiChatHistory.slice(-40);
    aiChatHistory = trimmed;
    localStorage.setItem(key, JSON.stringify(trimmed));
  } catch (e) {}
}

function getUserGeminiKey() {
  try {
    return (localStorage.getItem(AI_USER_KEY_STORAGE) || '').trim();
  } catch (e) {
    return '';
  }
}

function promptUserGeminiKey() {
  const cur = getUserGeminiKey();
  const next = prompt(
    "Gemini API kalitini kiriting (bo'sh qoldirib OK bossangiz o'chiriladi).\n\nEslatma: Sayt Vercel'da GEMINI_API_KEY bilan sozlangan bo'lsa, bu yerga kalit kiritish shart emas.",
    cur
  );
  if (next === null) return;
  try {
    const clean = next.trim();
    if (clean) localStorage.setItem(AI_USER_KEY_STORAGE, clean);
    else localStorage.removeItem(AI_USER_KEY_STORAGE);
    if (typeof showToastNotification === 'function') {
      showToastNotification(clean ? "🔑 Gemini API kaliti saqlandi" : "🔑 Shaxsiy kalit o'chirildi");
    }
  } catch (e) {}
}

function renderSavedHistory() {
  const col = document.getElementById("col");
  if (!col) return;
  col.innerHTML = "";
  if (!aiChatHistory.length) {
    hello();
    return;
  }
  aiChatHistory.forEach(m => {
    if (m.role === 'user') {
      add("me", m.text || "", m.filesMeta || null, false);
    } else {
      const box = add("ai", "", null, false);
      if (box) render(box, m.raw || m.text || "");
    }
  });
  const last = col.lastElementChild;
  if (last) last.scrollIntoView({ block: "end" });
}

function formatFileSize(bytes) {
  if (!bytes) return "0 B";
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

function initAiAssistant() {
  const col = document.getElementById("col");
  const q = document.getElementById("q");
  const pop = document.getElementById("pop");
  const plus = document.getElementById("plus");
  const clr = document.getElementById("clr");
  const go = document.getElementById("go");
  const keyBtn = document.getElementById("aiKeyBtn");
  const fileInput = document.getElementById("aiFileInput");

  if (!col || !q || !pop || !plus) return;

  loadAiChatHistory();

  if (aiBound) {
    draw();
    renderSavedHistory();
    return;
  }
  aiBound = true;

  // Pop menyusini to'ldirish (+ ichidagi bo'limlar)
  pop.innerHTML = "";
  [
    ["slides"],
    ["code"],
    ["image"],
    ["file", "Rasm / PDF / Hujjat", "Rasm, PDF yoki boshqa hujjatlarni yuklash"],
    ["src", "Kitobdan manba matn", "Javoblar faqat shu matnga tayanadi"]
  ].forEach(([k, n, d]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "menuitem");
    const m = MODES[k];
    b.innerHTML = '<svg viewBox="0 0 24 24">' + ICO[k] + '</svg><span>' + (n || m.name) + '<small>' + (d || m.desc) + '</small></span>';
    b.onclick = () => {
      closePop();
      if (k === "file") {
        if (fileInput) fileInput.click();
      } else if (k === "src") {
        srcOn = !srcOn;
        draw();
        if (srcOn) {
          const srcEl = document.getElementById("src");
          if (srcEl) srcEl.focus();
        }
      } else {
        mode = mode === k ? null : k;
        draw();
        q.focus();
      }
    };
    pop.appendChild(b);
  });

  // Fayl tanlanganda ishlovchi hodisa
  if (fileInput) {
    fileInput.onchange = (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      files.forEach(f => {
        const item = {
          name: f.name,
          size: formatFileSize(f.size),
          type: f.type || "application/octet-stream",
          dataUrl: null,
          text: ""
        };

        if (f.type.startsWith("image/") || f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf")) {
          const reader = new FileReader();
          reader.onload = (ev) => {
            item.dataUrl = ev.target.result;
            draw();
          };
          reader.readAsDataURL(f);
        } else if (f.type === "text/plain" || /\.(txt|md|csv|json)$/i.test(f.name)) {
          const reader = new FileReader();
          reader.onload = (ev) => {
            item.text = ev.target.result;
            draw();
          };
          reader.readAsText(f);
        }
        attachedFiles.push(item);
      });
      fileInput.value = "";
      draw();
      q.focus();
    };
  }

  plus.onclick = (e) => {
    e.stopPropagation();
    const o = pop.classList.toggle("on");
    plus.setAttribute("aria-expanded", o ? "true" : "false");
  };

  document.addEventListener("click", (e) => {
    if (!pop.contains(e.target) && !plus.contains(e.target)) closePop();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePop();
  });

  if (keyBtn) {
    keyBtn.onclick = promptUserGeminiKey;
  }

  if (clr) {
    clr.onclick = () => {
      aiChatHistory = [];
      attachedFiles = [];
      saveAiChatHistory();
      draw();
      hello();
    };
  }

  if (go) go.onclick = send;

  q.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  });

  q.addEventListener("input", () => {
    q.style.height = "auto";
    q.style.height = Math.min(q.scrollHeight, 140) + "px";
  });

  draw();
  renderSavedHistory();
}

function hello() {
  const col = document.getElementById("col");
  const q = document.getElementById("q");
  if (!col) return;
  col.innerHTML = "";
  const h = document.createElement("div");
  h.className = "hello";

  const h2 = document.createElement("h2");
  h2.textContent = "Savolingizni yozing";
  const p = document.createElement("p");
  p.textContent = "Gemini AI faqat ma’lumot berish va tushuntirish uchun ishlaydi. Suhbat tarixi avtomatik saqlanadi.";
  h.append(h2, p);

  const c = document.createElement("div");
  c.className = "chips";
  [
    "Amir Temur davlatchilik siyosati haqida qisqacha",
    "Rus tilida kelishiklar jadvalini tushuntir",
    "Python’da ikkilik qidiruv kodi"
  ].forEach(t => {
    const b = document.createElement("button");
    b.className = "chip";
    b.textContent = t;
    b.onclick = () => {
      if (q) {
        q.value = t;
        q.focus();
      }
    };
    c.appendChild(b);
  });
  h.appendChild(c);
  col.appendChild(h);
}

function draw() {
  const t = document.getElementById("tags");
  const q = document.getElementById("q");
  const src = document.getElementById("src");
  if (!t || !q) return;
  t.textContent = "";

  const tag = (k, label, rm) => {
    const s = document.createElement("span");
    s.className = "tag";
    s.innerHTML = '<svg viewBox="0 0 24 24">' + ICO[k] + '</svg>' + label;
    const x = document.createElement("button");
    x.type = "button";
    x.textContent = "×";
    x.setAttribute("aria-label", "Olib tashlash");
    x.onclick = rm;
    s.appendChild(x);
    t.appendChild(s);
  };

  if (mode && MODES[mode]) tag(mode, MODES[mode].name, () => { mode = null; draw(); });
  if (srcOn) tag("src", "Manba matn", () => { srcOn = false; draw(); });

  // Biriktirilgan fayllar teglari (PDF, Rasm, Hujjat)
  attachedFiles.forEach((f, idx) => {
    const s = document.createElement("span");
    s.className = "tag file-tag";
    const iconHtml = (f.type.startsWith("image/") && f.dataUrl)
      ? `<img src="${f.dataUrl}" style="width:16px;height:16px;object-fit:cover;border-radius:3px;margin-right:2px;">`
      : `<svg viewBox="0 0 24 24" style="width:14px;height:14px;margin-right:2px;stroke:currentColor;fill:none;stroke-width:2">${ICO.file}</svg>`;
    s.innerHTML = iconHtml + `<span>${f.name} <small style="opacity:0.7">(${f.size})</small></span>`;
    const x = document.createElement("button");
    x.type = "button";
    x.textContent = "×";
    x.setAttribute("aria-label", "Olib tashlash");
    x.onclick = () => {
      attachedFiles.splice(idx, 1);
      draw();
    };
    s.appendChild(x);
    t.appendChild(s);
  });

  if (src) src.hidden = !srcOn;
  q.placeholder = mode && MODES[mode] ? MODES[mode].ph : DEF_PH;
}

function closePop() {
  const pop = document.getElementById("pop");
  const plus = document.getElementById("plus");
  if (pop) pop.classList.remove("on");
  if (plus) plus.setAttribute("aria-expanded", "false");
}

function add(cls, txt, files, smooth = true) {
  const col = document.getElementById("col");
  if (!col) return null;
  const h = col.querySelector(".hello");
  if (h) col.innerHTML = "";
  const d = document.createElement("div");
  d.className = "msg " + cls;

  if (files && files.length > 0) {
    const previews = document.createElement("div");
    previews.style.display = "flex";
    previews.style.flexWrap = "wrap";
    previews.style.gap = "8px";
    previews.style.marginBottom = "6px";
    files.forEach(f => {
      if (f.type && f.type.startsWith("image/") && f.dataUrl) {
        const img = document.createElement("img");
        img.src = f.dataUrl;
        img.alt = f.name;
        img.style.maxHeight = "90px";
        img.style.borderRadius = "8px";
        img.style.border = "1px solid var(--ai-line)";
        previews.appendChild(img);
      } else {
        const badge = document.createElement("div");
        badge.style.display = "inline-flex";
        badge.style.alignItems = "center";
        badge.style.gap = "6px";
        badge.style.padding = "4px 8px";
        badge.style.background = "rgba(0,0,0,0.06)";
        badge.style.borderRadius = "6px";
        badge.style.fontSize = "12px";
        badge.innerHTML = `<svg viewBox="0 0 24 24" style="width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:2">${ICO.file}</svg> <span>${f.name} (${f.size})</span>`;
        previews.appendChild(badge);
      }
    });
    d.appendChild(previews);
  }

  if (txt != null && txt !== "") {
    const textSpan = document.createElement("div");
    textSpan.textContent = txt;
    d.appendChild(textSpan);
  }
  col.appendChild(d);
  if (smooth) d.scrollIntoView({ block: "end", behavior: "smooth" });
  return d;
}

function renderSlides(box, data) {
  box.textContent = "";
  const S = data.slides || [];
  let i = 0;

  const stage = document.createElement("div");
  stage.className = "stage";

  const bar = document.createElement("div");
  bar.className = "bar";

  const cnt = document.createElement("span");
  const prev = document.createElement("button");
  prev.className = "btn";
  prev.textContent = "‹";
  prev.type = "button";

  const next = document.createElement("button");
  next.className = "btn";
  next.textContent = "›";
  next.type = "button";

  const dl = document.createElement("button");
  dl.className = "btn pri";
  dl.textContent = "PPTX yuklab olish";
  dl.type = "button";

  const notes = document.createElement("div");
  notes.className = "notes";

  function show() {
    const s = S[i];
    if (!s) return;
    stage.textContent = "";
    stage.className = "stage" + (["title", "closing", "quote"].includes(s.layout) ? " center" : "");
    const b = (s.bullets || []).filter(Boolean);

    if (s.layout === "quote") {
      const qEl = document.createElement("div");
      qEl.className = "q";
      qEl.textContent = "“" + (b[0] || s.title) + "”";
      stage.appendChild(qEl);
      if (b[0] && s.title) {
        const pEl = document.createElement("p");
        pEl.textContent = s.title;
        stage.appendChild(pEl);
      }
    } else {
      const h3 = document.createElement("h3");
      h3.textContent = s.title || "";
      stage.appendChild(h3);

      if (s.layout === "two_column" && b.length > 1) {
        const g = document.createElement("div");
        g.className = "cols";
        const h = Math.ceil(b.length / 2);
        [b.slice(0, h), b.slice(h)].forEach(c => {
          const u = document.createElement("ul");
          c.forEach(x => {
            const li = document.createElement("li");
            li.textContent = x;
            u.appendChild(li);
          });
          g.appendChild(u);
        });
        stage.appendChild(g);
      } else if (b.length) {
        const u = document.createElement("ul");
        b.forEach(x => {
          const li = document.createElement("li");
          li.textContent = x;
          u.appendChild(li);
        });
        if (["title", "closing"].includes(s.layout)) {
          u.style.listStyle = "none";
          u.style.padding = "0";
        }
        stage.appendChild(u);
      }
    }

    cnt.textContent = (i + 1) + " / " + S.length;
    prev.disabled = i === 0;
    next.disabled = i === S.length - 1;
    notes.textContent = s.notes ? "Spiker uchun: " + s.notes : "";
  }

  prev.onclick = () => { if (i > 0) { i--; show(); } };
  next.onclick = () => { if (i < S.length - 1) { i++; show(); } };
  dl.onclick = () => exportPptx(data);

  bar.append(cnt, prev, next, dl);
  box.append(stage, bar, notes);
  if (data.warning) {
    const w = document.createElement("div");
    w.className = "warn";
    w.textContent = data.warning;
    box.appendChild(w);
  }
  if (S.length) show();
}

async function exportPptx(d) {
  try {
    if (typeof PptxGenJS === "undefined") {
      alert("PPTX yaratuvchi kutubxona yuklanmoqda, iltimos qaytadan bosing.");
      return;
    }
    const p = new PptxGenJS();
    p.layout = "LAYOUT_16x9";
    (d.slides || []).forEach(s => {
      const sl = p.addSlide();
      const b = (s.bullets || []).filter(Boolean);
      const c = ["title", "closing", "quote"].includes(s.layout);
      sl.background = { color: "14213D" };
      sl.addText(s.title || "", {
        x: .6, y: c ? 1.6 : .4, w: 8.8, h: 1.1,
        fontSize: c ? 36 : 30, bold: true, color: "F5F6F8",
        fontFace: "Georgia", align: c ? "center" : "left"
      });
      if (s.layout === "two_column" && b.length > 1) {
        const h = Math.ceil(b.length / 2);
        [b.slice(0, h), b.slice(h)].forEach((col, k) => sl.addText(col.map(t => ({ text: t, options: { bullet: true, breakLine: true } })), { x: .6 + k * 4.5, y: 1.7, w: 4.2, h: 3.4, fontSize: 18, color: "F5F6F8", valign: "top" }));
      } else if (b.length) {
        sl.addText(b.map(t => ({ text: t, options: { bullet: !c, breakLine: true } })), { x: .6, y: c ? 2.9 : 1.7, w: 8.8, h: 3.4, fontSize: 20, color: "F5F6F8", valign: "top", align: c ? "center" : "left" });
      }
      if (s.notes) sl.addNotes(s.notes);
    });

    const blob = await p.write({ outputType: "blob" });

    // 1. Agar Claude desktop yuklash API mavjud bo'lsa
    if (typeof claude !== "undefined" && claude.use) {
      try {
        const dl = await claude.use("downloads");
        if (dl) {
          await dl.save({ filename: (d.title || "taqdimot").replace(/[^\w\- ]+/g, "").trim().slice(0, 60) + ".pptx", data: blob });
          return;
        }
      } catch (e) {}
    }

    // 2. Universal brauzer orqali yuklab berish
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = (d.title || "taqdimot").replace(/[^\w\- ]+/g, "").trim().slice(0, 60) + ".pptx";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (e) {
    if (!e || e.code !== "declined") alert("PPTX yaratilmadi: " + (e && e.message || e));
  }
}

function renderCode(box, text) {
  box.textContent = "";
  const m = text.match(/```(\w*)\n([\s\S]*?)```/);
  if (!m) {
    box.textContent = text;
    return;
  }
  const pre = document.createElement("pre");
  pre.className = "code";
  pre.textContent = m[2].replace(/\n$/, "");

  const cp = document.createElement("button");
  cp.className = "btn";
  cp.textContent = "Nusxalash";
  cp.type = "button";
  cp.style.marginTop = "8px";
  cp.onclick = async () => {
    try {
      await navigator.clipboard.writeText(m[2]);
      cp.textContent = "Nusxalandi";
      setTimeout(() => { cp.textContent = "Nusxalash"; }, 2000);
    } catch (e) {
      cp.textContent = "Nusxalab bo‘lmadi";
    }
  };

  box.append(pre, cp);
  const rest = (text.slice(0, m.index) + text.slice(m.index + m[0].length)).trim();
  if (rest) {
    const p = document.createElement("p");
    p.textContent = rest;
    box.appendChild(p);
  }
}

function renderImage(box, text) {
  const m = text.match(/<svg[\s\S]*<\/svg>/i);
  if (!m) {
    box.textContent = text;
    return;
  }
  box.textContent = "";
  const img = new Image();
  img.alt = "Yaratilgan illyustratsiya";
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(m[0]);
  box.appendChild(img);
}

function parse(raw) {
  const m = raw.match(/^\s*TYPE:\s*(\w+)\s*\n?([\s\S]*)$/i);
  return m ? { type: m[1].toLowerCase(), body: m[2].trim() } : { type: "chat", body: raw.trim() };
}

function escapeAiHtml(s) {
  return String(s || '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

function renderChatMarkdown(box, text) {
  box.innerHTML = "";
  const chunks = String(text || "").split(/(```[\s\S]*?```)/g);
  chunks.forEach(chunk => {
    if (!chunk) return;
    if (chunk.startsWith("```") && chunk.endsWith("```")) {
      const inner = chunk.slice(3, -3).replace(/^\w+\n/, "");
      const pre = document.createElement("pre");
      pre.style.cssText = "background:#0f172a;color:#e2e8f0;padding:12px;border-radius:10px;overflow-x:auto;font-size:13px;margin:8px 0;";
      const code = document.createElement("code");
      code.textContent = inner.trim();
      pre.appendChild(code);
      box.appendChild(pre);
      return;
    }
    const div = document.createElement("div");
    div.style.lineHeight = "1.65";
    let html = escapeAiHtml(chunk.trim())
      .replace(/^### (.+)$/gm, '<strong style="font-size:15px;display:block;margin:8px 0 4px;">$1</strong>')
      .replace(/^## (.+)$/gm, '<strong style="font-size:16px;display:block;margin:10px 0 4px;">$1</strong>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code style="background:rgba(15,23,42,0.08);padding:1px 5px;border-radius:4px;font-size:13px;">$1</code>')
      .replace(/^\s*[-*] (.+)$/gm, '• $1')
      .replace(/\n{2,}/g, '</p><p style="margin:8px 0 0;">')
      .replace(/\n/g, '<br>');
    div.innerHTML = `<p style="margin:0;">${html}</p>`;
    box.appendChild(div);
  });
}

function render(box, raw) {
  const { type, body } = parse(raw);
  try {
    if (type === "slides") {
      const j = JSON.parse(body.replace(/^```(?:json)?\s*|\s*```$/g, ""));
      renderSlides(box, j);
    } else if (type === "code") {
      renderCode(box, body);
    } else if (type === "image") {
      renderImage(box, body);
    } else {
      renderChatMarkdown(box, body);
    }
  } catch (e) {
    renderChatMarkdown(box, body);
  }
}

function buildGeminiContents(currentText, src, filesToSend) {
  const contents = [];
  const recent = aiChatHistory.slice(-12);
  recent.forEach(m => {
    const t = (m.role === 'user' ? (m.prompt || m.text || '') : (m.raw || m.text || '')).trim();
    if (t) {
      contents.push({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: t }]
      });
    }
  });

  const parts = [];
  const promptText = (mode && MODES[mode] ? MODES[mode].hint + "\n" : "") +
    (currentText || "Yuklangan fayl bo'yicha tushuntirib ber.") +
    (src ? "\n\nMANBA MATN:\n" + src.slice(0, 30000) : "");
  parts.push({ text: promptText });

  (filesToSend || []).forEach(f => {
    if (f.text) {
      parts.push({ text: `\n[Fayl: ${f.name}]\n${f.text.slice(0, 30000)}` });
    } else if (f.dataUrl && f.dataUrl.includes(',')) {
      const mime = f.type || 'application/octet-stream';
      const b64 = f.dataUrl.split(',')[1];
      if (b64 && (mime.startsWith('image/') || mime === 'application/pdf')) {
        parts.push({ inlineData: { mimeType: mime, data: b64 } });
      }
    }
  });

  contents.push({ role: 'user', parts });
  return { contents, promptText };
}

async function callGemini(contents) {
  const userKey = getUserGeminiKey();
  const headers = { 'Content-Type': 'application/json' };
  if (userKey) headers['x-gemini-key'] = userKey;

  let res = null;
  try {
    res = await fetch('/api/gemini', {
      method: 'POST',
      headers,
      body: JSON.stringify({ contents })
    });
  } catch (e) {
    res = null;
  }

  if (res && res.ok) {
    const data = await res.json();
    if (data && data.text) return data.text;
  }

  const errData = res ? await res.json().catch(() => ({})) : {};
  // Agar mahalliy statik serverda (/api/gemini yo'q) yoki server kalitsiz bo'lsa, shaxsiy kalit bilan to'g'ridan-to'g'ri ulanish
  if (userKey && (!res || res.status === 404 || res.status === 405 || res.status === 503)) {
    const directUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(userKey)}`;
    const directRes = await fetch(directUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: "Sen o'zbek tilida javob beradigan bilimli o'quv yordamchisan. Huquqlaring faqat ma'lumot berish bilan cheklangan." }]
        },
        contents: contents.slice(-20)
      })
    });
    const directJson = await directRes.json().catch(() => ({}));
    if (!directRes.ok) {
      throw new Error((directJson.error && directJson.error.message) || `Gemini xatosi (${directRes.status})`);
    }
    const parts = directJson?.candidates?.[0]?.content?.parts || [];
    const txt = parts.map(p => p.text || '').join('\n').trim();
    if (txt) return txt;
  }

  throw new Error(errData.message || (res && res.status === 404
    ? "API yo'li topilmadi. Mahalliy sinov uchun tepadan 🔑 tugmasiga Gemini API kalitingizni kiriting."
    : "Gemini API bilan bog'lanib bo'lmadi."));
}

async function send() {
  const qEl = document.getElementById("q");
  if (!qEl) return;
  const text = qEl.value.trim();
  const hasFiles = attachedFiles.length > 0;
  if (busy || (!text && !hasFiles)) return;

  busy = true;
  const goBtn = document.getElementById("go");
  if (goBtn) goBtn.disabled = true;

  const srcEl = document.getElementById("src");
  const src = (srcOn && srcEl) ? srcEl.value.trim() : "";

  const filesToSend = [...attachedFiles];
  const filesMeta = filesToSend.map(f => ({
    name: f.name,
    size: f.size,
    type: f.type,
    dataUrl: (f.type && f.type.startsWith("image/") && f.dataUrl && f.dataUrl.length < 150000) ? f.dataUrl : null
  }));
  add("me", text, filesToSend);

  qEl.value = "";
  qEl.style.height = "";
  attachedFiles = [];
  draw();

  const box = add("ai");
  box.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>';

  try {
    const { contents, promptText } = buildGeminiContents(text, src, filesToSend);
    const responseText = await callGemini(contents);
    box.textContent = "";
    render(box, responseText);
    aiChatHistory.push(
      { role: "user", text, prompt: promptText, filesMeta, ts: Date.now() },
      { role: "assistant", raw: responseText, ts: Date.now() }
    );
    saveAiChatHistory();
  } catch (e) {
    box.innerHTML = "";
    const errDiv = document.createElement("div");
    errDiv.style.color = "#b91c1c";
    errDiv.textContent = "⚠️ " + (e && e.message ? e.message : e);
    box.appendChild(errDiv);
  } finally {
    busy = false;
    if (goBtn) goBtn.disabled = false;
    box.scrollIntoView({ block: "end", behavior: "smooth" });
  }
}

// Sahifa yuklanganda ishga tushirish
window.addEventListener("DOMContentLoaded", () => {
  initAiAssistant();
});
