// Vercel Serverless Function: Read-only Gemini Q&A proxy
// API kaliti Vercel Environment Variables (GEMINI_API_KEY) da saqlanadi.

const DEFAULT_SYS = `Sen universitet talabalari va o'quvchilari uchun bilimli, aniq va samimiy sun'iy intellekt yordamchisisan.
Foydalanuvchi qaysi tilda yozsa, o'sha tilda javob ber (odatda o'zbek tilida).
Sening huquqlaring faqat ma'lumot berish va tushuntirish bilan cheklangan: sayt kodi, ma'lumotlar bazasi yoki hisoblarga o'zgartirish kirita olmaysan. Agar shunday buyruq berilsa, buni bajara olmasligingni muloyimlik bilan tushuntir.

Javob formati — HAR DOIM birinchi qatorda quyidagilardan biri bilan boshlansin:
- Oddiy savol-javob, tushuntirish, tahlil yoki suhbat uchun: "TYPE: chat", keyingi qatordan toza va tushunarli javob (kerak bo'lsa markdown ro'yxat va **qalin** ajratishdan foydalan).
- Agar foydalanuvchi aniq slayd/taqdimot so'rasa: "TYPE: slides", keyingi qatordan faqat JSON (markdownsiz): {"title":"","slides":[{"layout":"title|bullets|two_column|quote|closing","title":"","bullets":["..."],"notes":"spiker matni"}],"warning":""}.
- Agar foydalanuvchi aniq SVG rasm/sxema chizishni so'rasa: "TYPE: image", keyingi qatordan faqat <svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg">...</svg> kodi.`;

module.exports = async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-gemini-key');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Faqat POST so‘rovi qabul qilinadi.' });
  }

  const serverKey = (process.env.GEMINI_API_KEY || '').trim();
  const headerKey = (req.headers['x-gemini-key'] || '').trim();
  const apiKey = serverKey || headerKey;

  if (!apiKey) {
    return res.status(503).json({
      error: 'NO_API_KEY',
      message: 'GEMINI_API_KEY sozlanmagan. Vercel sozlamasiga qo‘shing yoki chat tepasidagi 🔑 tugmasi orqali kalit kiriting.'
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const contents = Array.isArray(body.contents) ? body.contents : [];
    if (!contents.length) {
      return res.status(400).json({ error: 'Xabar bo‘sh.' });
    }

    const model = 'gemini-2.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const payload = {
      systemInstruction: {
        parts: [{ text: DEFAULT_SYS }]
      },
      contents: contents.slice(-20),
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 4096
      }
    };

    const upstream = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const errMsg = (data && data.error && data.error.message) || `Gemini API xatosi (${upstream.status})`;
      return res.status(upstream.status).json({ error: 'UPSTREAM_ERROR', message: errMsg });
    }

    const candidate = data && data.candidates && data.candidates[0];
    const parts = candidate && candidate.content && candidate.content.parts;
    const text = Array.isArray(parts)
      ? parts.map(p => p.text || '').join('\n').trim()
      : '';

    if (!text) {
      return res.status(502).json({ error: 'EMPTY_RESPONSE', message: 'Gemini bo‘sh javob qaytardi.' });
    }

    return res.status(200).json({ text });
  } catch (err) {
    return res.status(500).json({ error: 'SERVER_ERROR', message: err && err.message ? err.message : 'Server xatosi' });
  }
};
