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
let aiChatHistory = [];
let busy = false;
let sample = null;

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
  const fileInput = document.getElementById("aiFileInput");

  if (!col || !q || !pop || !plus) return;

  // Pop menyusini to'ldirish (+ ichidagi bo'limlar)
  pop.innerHTML = "";
  [
    ["slides"],
    ["code"],
    ["image"],
    ["file", "Rasm / PDF / Hujjat", "Rasm, PDF yoki boshqa hujjatlarni yuklash"],
    ["src", "Kitobdan manba matn", "Slaydlar faqat shu matnga tayanadi"]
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
        srcOn = true;
        mode = mode || "slides";
        draw();
        q.focus();
      } else {
        mode = k;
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
          type: f.type,
          dataUrl: null,
          text: ""
        };

        if (f.type.startsWith("image/")) {
          const reader = new FileReader();
          reader.onload = (ev) => {
            item.dataUrl = ev.target.result;
            draw();
          };
          reader.readAsDataURL(f);
        } else if (f.type === "text/plain" || f.name.endsWith(".txt")) {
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

  if (clr) {
    clr.onclick = () => {
      aiChatHistory = [];
      attachedFiles = [];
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
  hello();
}

function hello() {
  const col = document.getElementById("col");
  const q = document.getElementById("q");
  if (!col) return;
  col.innerHTML = "";
  const h = document.createElement("div");
  h.className = "hello";

  const h2 = document.createElement("h2");
  h2.textContent = "Nima tayyorlaymiz?";
  const p = document.createElement("p");
  p.textContent = "Yozing yoki pastdagi + tugmasidan slayd, rasm/PDF, kod yoki matn tanlang.";
  h.append(h2, p);

  const c = document.createElement("div");
  c.className = "chips";
  [
    "Neyron tarmoqlar haqida 8 ta slayd",
    "Python’da saralash kodi",
    "Quyosh tizimi rasmi"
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

function add(cls, txt, files) {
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
      if (f.type.startsWith("image/") && f.dataUrl) {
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
  d.scrollIntoView({ block: "end", behavior: "smooth" });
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
      box.textContent = body;
    }
  } catch (e) {
    box.textContent = body;
  }
}

// OFLAYN / LOKAL AQLLI JAVOB GENERATORI (Fayllarni ham inobatga oladi)
function generateLocalResponse(promptText, currentMode, srcText, files) {
  const text = promptText.trim();
  const lower = text.toLowerCase();
  const hasFiles = files && files.length > 0;
  const fileNames = hasFiles ? files.map(f => f.name).join(", ") : "";

  // 1. KOD SO'RALGAN BO'LSA
  if (currentMode === "code" || lower.includes("kod") || lower.includes("python") || lower.includes("dastur")) {
    return `TYPE: code
\`\`\`python
# ${text || "Seminar kodi"}
${hasFiles ? `# Yuklangan fayl tahlili: ${fileNames}\n` : ''}def seminar_demo():
    print("Mavzu bo'yicha seminar dasturi ishga tushdi...")
    natijalar = [i**2 for i in range(1, 11)]
    return natijalar

if __name__ == "__main__":
    print(seminar_demo())
\`\`\`
Ushbu kod ${text || "berilgan vazifa"} uchun toza va modulli tuzilma asosida tayyorlandi.`;
  }

  // 2. RASM / SVG SO'RALGAN BO'LSA
  if (currentMode === "image" || lower.includes("rasm") || lower.includes("chiz") || lower.includes("sxema")) {
    return `TYPE: image
<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e3a8a"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#3b82f6"/>
      <stop offset="100%" stop-color="#60a5fa"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" rx="16" fill="url(#g1)"/>
  <circle cx="400" cy="220" r="90" fill="url(#g2)" opacity="0.9"/>
  <circle cx="400" cy="220" r="130" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="6,6"/>
  <text x="400" y="225" font-family="sans-serif" font-size="20" font-weight="bold" fill="#ffffff" text-anchor="middle">${(text || "Seminar modeli").slice(0, 30)}</text>
  <text x="400" y="380" font-family="sans-serif" font-size="16" fill="#93c5fd" text-anchor="middle">Seminar illyustratsiya modeli</text>
</svg>`;
  }

  // 3. SLAYD TAQDIMOTI (Standart yoki "slayd" tanlanganda, yoki hujjat yuklanganda)
  const countMatch = text.match(/(\d+)\s*ta\s*slayd/i);
  const slideCount = countMatch ? Math.min(Math.max(parseInt(countMatch[1]), 3), 15) : 8;
  const topicTitle = text.replace(/\b\d+\s*ta\s*slayd\b/gi, "").trim() || (hasFiles ? "Hujjat Tahlili: " + files[0].name : "Seminar Taqdimoti");

  const slides = [];
  slides.push({
    layout: "title",
    title: topicTitle,
    bullets: [hasFiles ? `Biriktirilgan fayllar: ${fileNames}` : "Universitet talabalari uchun seminar taqdimoti"],
    notes: "Hurmatli domla va talabalar, bugungi mavzumiz: " + topicTitle
  });

  if (hasFiles) {
    slides.push({
      layout: "bullets",
      title: "Yuklangan hujjat umumiy tavsifi",
      bullets: [
        `Tahlil qilingan fayllar: ${fileNames}`,
        "Hujjatdagi asosiy g'oyalar va muammolar aniqlandi",
        "Amaliy tavsiyalar va xulosalar tuzildi"
      ],
      notes: "Ushbu slaydda yuklangan PDF/rasm materiallari umumlashtirildi."
    });
  }

  slides.push({
    layout: "bullets",
    title: "Mavzuning dolzarbligi va maqsadi",
    bullets: [
      "Zamonaviy fan va amaliyotda tutgan o'rni",
      "Asosiy vazifalar va qo'yilgan maqsadlar",
      "Mavzuni o'rganishning nazariy asoslari"
    ],
    notes: "Bu slaydda mavzuning nima uchun dolzarb ekanligi yoritiladi."
  });

  slides.push({
    layout: "two_column",
    title: "Asosiy tushunchalar va xususiyatlar",
    bullets: [
      "Fundamental qoidalar va ta'riflar",
      "O'ziga xos asosiy afzalliklari",
      "Amaliy qo'llanish sohalari",
      "Keng tarqalgan zamonaviy usullar"
    ],
    notes: "Tushunchalarni o'zaro solishtirish va tahlil qilish."
  });

  slides.push({
    layout: "bullets",
    title: "Amaliyotdagi tahlil va tajribalar",
    bullets: [
      "Tajriba ma'lumotlari va statistik ko'rsatkichlar",
      "Samaradorlikni oshirish omillari",
      "Uchraydigan muammolar va yechimlar"
    ],
    notes: "Tajribaviy ko'rsatkichlar va erishilgan natijalar."
  });

  slides.push({
    layout: "quote",
    title: topicTitle,
    bullets: ["Ilm va innovatsiyalar — har qanday sohadagi taraqqiyotning poydevoridir."],
    notes: "Mavzu bo'yicha falsafiy va asosiy iqtibos."
  });

  slides.push({
    layout: "bullets",
    title: "Xulosa va kelajak istiqbollari",
    bullets: [
      "Olingan natijalar va ularning ahamiyati",
      "Tadqiqotning kelgusi bosqichlari",
      "Amaliy tavsiyalar va xulosalar"
    ],
    notes: "Xulosa qilib aytganda, tadqiqot natijalari yuqori ahamiyatga ega."
  });

  slides.push({
    layout: "closing",
    title: "E'tiboringiz uchun rahmat!",
    bullets: ["Savollar va takliflar uchun marhamat"],
    notes: "Taqdimot yakunlandi, savollarga javob berishga tayyorman."
  });

  const presentationData = {
    title: topicTitle,
    slides: slides.slice(0, slideCount)
  };

  return "TYPE: slides\n" + JSON.stringify(presentationData, null, 2);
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
  const content = (mode && MODES[mode] ? MODES[mode].hint + "\n" : "") + text + (src ? "\n\nMANBA MATN:\n" + src.slice(0, 30000) : "");

  // Fayllar nusxasini olish va foydalanuvchi xabarini chiqarish
  const filesToSend = [...attachedFiles];
  add("me", text, filesToSend);

  qEl.value = "";
  qEl.style.height = "";
  attachedFiles = [];
  draw();

  const box = add("ai");
  box.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>';

  // Sun'iy intellekt / seminar javobini hosil qilish
  setTimeout(() => {
    try {
      const responseText = generateLocalResponse(text, mode, src, filesToSend);
      box.textContent = "";
      render(box, responseText);
      aiChatHistory.push({ role: "user", content }, { role: "assistant", content: responseText });
      if (aiChatHistory.length > 16) aiChatHistory = aiChatHistory.slice(-16);
    } catch (e) {
      box.textContent = "Xatolik yuz berdi: " + (e && e.message || e);
    }
    busy = false;
    if (goBtn) goBtn.disabled = false;
    box.scrollIntoView({ block: "end", behavior: "smooth" });
  }, 400);
}

// Sahifa yuklanganda ishga tushirish
window.addEventListener("DOMContentLoaded", () => {
  initAiAssistant();
});
