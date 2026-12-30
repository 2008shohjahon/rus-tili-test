#!/usr/bin/env python3
"""
Kitob bo'limi uchun audio (MP3) va so'zma-so'z vaqt belgilari (JSON) generatori.

Gemini 3.8 Flash TTS (Fenrir diktor ovozi) + Gemini Transcribe 1 (uz-UZ word timestamps)
va aniq DOM so'zlariga monotonik DP tekislash (forced alignment) orqali har bir sahifa
uchun quyidagi fayllarni yaratadi:
  - audio/<topic>/q<num>.mp3   (CBR 64 kbps mono MP3 — brauzerda aniq seek uchun)
  - audio/<topic>/q<num>.json  ([{"w": "so‘z", "start": 0.12, "end": 0.45}, ...])
  - audio/manifest.json        (tayyor sahifalar indeksi)

Ishlatish namunalari:
  python3 scripts/generate_book_audio.py --topic jahon_tarixi --limit 5
  python3 scripts/generate_book_audio.py --topic ozbekiston_tarixi --ids 1-10
  python3 scripts/generate_book_audio.py --topic all --voice Fenrir
"""

from __future__ import annotations

import argparse
import base64
import difflib
import json
import os
import re
import subprocess
import sys
import tempfile
import time
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent

TOPICS: dict[str, dict[str, str]] = {
    "jahon_tarixi": {
        "file": "world-history-qa-data.js",
        "title": "Jahon tarixi (Qadimgi Sharq)",
    },
    "ozbekiston_tarixi": {
        "file": "uzbekistan-history-qa-data.js",
        "title": "O‘zbekiston tarixi (1-semestr)",
    },
    "arxeologiya": {
        "file": "archaeology-qa-data.js",
        "title": "Arxeologiya",
    },
}

DEFAULT_VOICE = "Fenrir"
DEFAULT_STYLE = (
    "calm, authoritative documentary narrator, slightly brisk natural pace, clear articulation"
)
DEFAULT_SPEED = 1.08
DEFAULT_TTS_MODEL = "gemini-3.8-flash-tts"
DEFAULT_ASR_MODEL = "gemini-transcribe-1"

APOS_RE = re.compile(r"[ʻʼ'‘’`´]")
BOLD_RE = re.compile(r"\*\*(.+?)\*\*")
NON_ALNUM_RE = re.compile(r"[^\w]+", re.UNICODE)

# O'zbek tilidagi qisqartmalarni ASR so'zlari bilan solishtirish uchun kengaytirish
ABBREV_MAP = {
    "mil": "miloddan",
    "avv": "avvalgi",
    "yy": "yillar",
    "y": "yil",
    "asr": "asr",
    "km": "kilometr",
    "mln": "million",
    "mlrd": "milliard",
    "sh": "shahr",
    "q": "qishloq",
}

ROMAN_RE = re.compile(r"^[IVXLCDM]+$")


def load_qa_topic(topic: str) -> list[dict[str, Any]]:
    cfg = TOPICS[topic]
    path = ROOT_DIR / cfg["file"]
    raw = path.read_text(encoding="utf-8")
    match = re.search(r"=\s*(\[.*\])\s*;?\s*$", raw, re.DOTALL)
    if not match:
        raise ValueError(f"JSON massivi topilmadi: {path}")
    data = json.loads(match.group(1))
    items: list[dict[str, Any]] = []
    for idx, item in enumerate(data):
        items.append(
            {
                "num": int(item.get("num") or (idx + 1)),
                "q": str(item.get("q") or "").strip(),
                "a": str(item.get("a") or "").strip(),
            }
        )
    return items


def split_qa_body_parts(answer_text: str) -> list[str]:
    """Frontend `formatQaBody` bilan 100% bir xil bo'laklash."""
    txt = str(answer_text or "").strip()
    if not txt:
        return []
    parts = [p.strip() for p in re.split(r"\s*•\s+", txt) if p.strip()]
    if "• " not in txt or len(parts) <= 1:
        return [txt]
    return parts


def strip_bold_markers(text: str) -> str:
    return BOLD_RE.sub(r"\1", text).replace("**", "")


def tokenize_block_words(text: str) -> list[str]:
    """
    Frontend `book-audio.js` tokenizatori bilan 100% bir xil qoida:
    - `**` belgilarini olib tashlaydi
    - bo'shliqlar bo'yicha bo'ladi
    - kamida bitta harf yoki raqam (isalnum) bo'lgan tokenlarni saqlaydi
    """
    clean = strip_bold_markers(text)
    words: list[str] = []
    for tok in clean.split():
        if any(ch.isalnum() for ch in tok):
            words.append(tok)
    return words


def extract_page_words(q: str, a: str) -> tuple[list[str], list[str]]:
    q_words = tokenize_block_words(q)
    a_words: list[str] = []
    for part in split_qa_body_parts(a):
        a_words.extend(tokenize_block_words(part))
    return q_words, a_words


def build_tts_script(q: str, a: str) -> str:
    """Gemini 3.8 Flash TTS uchun savol + pauza + ma'lumot matnini tayyorlaydi."""
    q_clean = strip_bold_markers(q).strip()
    if q_clean and q_clean[-1] not in ".?!…":
        q_clean += "."

    parts = [strip_bold_markers(p).strip() for p in split_qa_body_parts(a)]
    parts = [p for p in parts if p]
    if not parts:
        return q_clean

    a_clean = " <short pause> ".join(parts)
    return f"{q_clean} <long pause> {a_clean}"


def norm_word(w: str) -> str:
    s = APOS_RE.sub("", w.lower())
    s = NON_ALNUM_RE.sub("", s)
    if s in ABBREV_MAP:
        return ABBREV_MAP[s]
    return s


def word_similarity(dom_raw: str, asr_raw: str) -> float:
    d = norm_word(dom_raw)
    a = norm_word(asr_raw)
    if not d or not a:
        return 0.0
    if d == a:
        return 1.0
    if d in a or a in d:
        shorter = min(len(d), len(a))
        longer = max(len(d), len(a))
        if shorter >= 3:
            return 0.72 + 0.25 * (shorter / longer)
    # Harf-raqam o'xshashligi
    ratio = difflib.SequenceMatcher(None, d, a).ratio()
    # Raqam yoki rim raqami ko'pincha so'z bilan talaffuz qilinadi
    if (any(c.isdigit() for c in dom_raw) or ROMAN_RE.match(dom_raw.strip(".,;:()«»\"'"))) and ratio < 0.35:
        return 0.28
    return ratio


def parse_offset_sec(val: Any) -> float | None:
    if val is None:
        return None
    if isinstance(val, (int, float)):
        return float(val)
    s = str(val).strip()
    if s.endswith("s"):
        s = s[:-1]
    try:
        return float(s)
    except ValueError:
        return None


def probe_duration_sec(audio_path: Path) -> float:
    res = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(audio_path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    return float(res.stdout.strip())


def encode_wav_to_cbr_mp3(
    wav_path: Path,
    mp3_path: Path,
    bitrate: str = "64k",
    speed: float = DEFAULT_SPEED,
) -> float:
    mp3_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = ["ffmpeg", "-y", "-i", str(wav_path)]
    if abs(speed - 1.0) > 0.005:
        clamped = max(0.5, min(2.0, float(speed)))
        cmd.extend(["-af", f"atempo={clamped:.3f}"])
    cmd.extend(
        [
            "-ac",
            "1",
            "-ar",
            "24000",
            "-b:a",
            bitrate,
            "-codec:a",
            "libmp3lame",
            "-write_xing",
            "1",
            str(mp3_path),
        ]
    )
    subprocess.run(cmd, capture_output=True, check=True)
    return probe_duration_sec(mp3_path)


def split_dom_subwords(tok: str) -> list[str]:
    """
    Tireli va yil-qo'shimchali DOM tokenlarini ("1554–1549-yy.", "ijtimoiy-iqtisodiy")
    DP tekislash uchun kichik bo'laklarga ajratadi, keyin yana bitta DOM so'ziga birlashtiriladi.
    """
    parts = [p for p in re.split(r"[-–—/]+", tok) if any(c.isalnum() for c in p)]
    return parts if parts else [tok]


def align_words_to_asr(
    dom_words: list[str],
    asr_words: list[dict[str, Any]],
    duration: float,
) -> list[dict[str, Any]]:
    """
    DOM so'zlarini ASR word_info ro'yxatiga sub-word Needleman-Wunsch (global monotonik DP)
    orqali tekislaydi. Har bir DOM so'ziga aniq, sakrashsiz va qat'iy o'suvchi
    (start, end) vaqt belgilari beriladi.
    """
    n = len(dom_words)
    if n == 0:
        return []

    def spoken_weight(tok: str) -> float:
        cleaned = norm_word(tok)
        w = max(2.0, float(len(cleaned)))
        if any(c.isdigit() for c in tok):
            w += 5.0
        if "-" in tok or "–" in tok or "—" in tok:
            w += 2.0
        return w

    if not asr_words:
        weights = [spoken_weight(w) for w in dom_words]
        total_w = sum(weights) or 1.0
        cur = 0.0
        out = []
        for tok, wt in zip(dom_words, weights):
            seg = duration * (wt / total_w)
            out.append(
                {
                    "w": tok,
                    "start": round(cur, 3),
                    "end": round(min(duration, cur + seg), 3),
                }
            )
            cur += seg
        return out

    # Sub-word kengaytirish: har bir sub-word o'zining parent DOM indeksini saqlaydi
    sub_words: list[tuple[str, int]] = []
    for di, tok in enumerate(dom_words):
        for sw in split_dom_subwords(tok):
            sub_words.append((sw, di))

    ns = len(sub_words)
    m = len(asr_words)

    SKIP_ASR = -0.16
    SKIP_SUB = -0.52

    dp = [[0.0] * (m + 1) for _ in range(ns + 1)]
    bt = [[0] * (m + 1) for _ in range(ns + 1)]  # 1=diag, 2=up(skip sub), 3=left(skip asr)

    for i in range(1, ns + 1):
        dp[i][0] = i * SKIP_SUB
        bt[i][0] = 2
    for j in range(1, m + 1):
        dp[0][j] = j * SKIP_ASR
        bt[0][j] = 3

    for i in range(1, ns + 1):
        s_tok = sub_words[i - 1][0]
        row_dp = dp[i]
        prev_dp = dp[i - 1]
        row_bt = bt[i]
        for j in range(1, m + 1):
            sim = word_similarity(s_tok, asr_words[j - 1]["w"])
            match_score = (sim * 2.2 - 0.55) if sim >= 0.42 else -0.85

            s_diag = prev_dp[j - 1] + match_score
            s_up = prev_dp[j] + SKIP_SUB
            s_left = row_dp[j - 1] + SKIP_ASR

            if s_diag >= s_up and s_diag >= s_left:
                row_dp[j] = s_diag
                row_bt[j] = 1
            elif s_left >= s_up:
                row_dp[j] = s_left
                row_bt[j] = 3
            else:
                row_dp[j] = s_up
                row_bt[j] = 2

    # Backtrack: sub-word -> asr index -> parent DOM word [min_start, max_end]
    dom_asr_matches: dict[int, list[int]] = {}
    i, j = ns, m
    while i > 0 or j > 0:
        move = bt[i][j]
        if move == 1:
            sw, di = sub_words[i - 1]
            sim = word_similarity(sw, asr_words[j - 1]["w"])
            if sim >= 0.45:
                dom_asr_matches.setdefault(di, []).append(j - 1)
            i -= 1
            j -= 1
        elif move == 2:
            i -= 1
        else:
            j -= 1

    times: list[list[float | None]] = [[None, None] for _ in range(n)]
    dom_last_asr: dict[int, int] = {}
    for di, aj_list in dom_asr_matches.items():
        aj_min = min(aj_list)
        aj_max = max(aj_list)
        times[di] = [asr_words[aj_min]["start"], asr_words[aj_max]["end"]]
        dom_last_asr[di] = aj_max

    # Anchor bo'lmagan DOM so'zlarini atrofidagi anchorlar orasida proportsional interpolyatsiya qilish
    i = 0
    while i < n:
        if times[i][0] is not None:
            i += 1
            continue
        start_gap = i
        while i < n and times[i][0] is None:
            i += 1
        end_gap = i - 1

        if start_gap == 0:
            t0 = asr_words[0]["start"] if asr_words else 0.0
        else:
            prev_aj = dom_last_asr.get(start_gap - 1)
            prev_end = times[start_gap - 1][1] or 0.0
            if prev_aj is not None and prev_aj + 1 < m:
                t0 = max(prev_end, min(asr_words[prev_aj + 1]["start"], prev_end + 0.12))
            else:
                t0 = prev_end

        if end_gap == n - 1:
            t1 = max(t0 + 0.05, asr_words[-1]["end"] if asr_words else duration)
            t1 = min(duration, t1)
        else:
            t1 = times[end_gap + 1][0]
            if t1 is None or t1 < t0:
                t1 = t0

        span = max(0.0, t1 - t0)
        gap_weights = [spoken_weight(dom_words[k]) for k in range(start_gap, end_gap + 1)]
        total_w = sum(gap_weights) or 1.0
        cur = t0
        for offset, wt in enumerate(gap_weights):
            k = start_gap + offset
            seg = span * (wt / total_w)
            times[k] = [cur, cur + seg]
            cur += seg

    # Qat'iy monotonik tozalash
    result: list[dict[str, Any]] = []
    prev_start = 0.0
    for idx, tok in enumerate(dom_words):
        st = float(times[idx][0] if times[idx][0] is not None else prev_start)
        en = float(times[idx][1] if times[idx][1] is not None else st + 0.05)
        st = max(prev_start, min(duration, st))
        en = max(st, min(duration, en))
        result.append(
            {
                "w": tok,
                "start": round(st, 3),
                "end": round(en, 3),
            }
        )
        prev_start = st

    return result


class QuotaLimitError(RuntimeError):
    """Gemini API kunlik yoki qattiq limit (429 / RESOURCE_EXHAUSTED) tugaganda chiqadi."""


def is_quota_or_rate_error(exc: Exception) -> bool:
    s = str(exc).lower()
    return any(
        tok in s
        for tok in (
            "429",
            "resource_exhausted",
            "quota",
            "rate limit",
            "too many requests",
            "exceeded your current quota",
        )
    )


def git_commit_and_push(out_dir: Path, voice: str, msg: str) -> None:
    rebuild_manifest(out_dir, voice)
    subprocess.run(["git", "add", str(out_dir.relative_to(ROOT_DIR))], cwd=ROOT_DIR, check=False)
    diff = subprocess.run(["git", "diff", "--cached", "--quiet"], cwd=ROOT_DIR)
    if diff.returncode == 0:
        return
    subprocess.run(["git", "commit", "-m", msg], cwd=ROOT_DIR, check=False)
    push = subprocess.run(["git", "push"], cwd=ROOT_DIR, capture_output=True, text=True)
    if push.returncode == 0:
        print(f"  [git] Push qilindi: {msg}", flush=True)
    else:
        print(f"  [git] Push ogohlantirish: {push.stderr.strip()}", flush=True)


def generate_tts_wav(
    client: Any,
    text: str,
    voice: str,
    style: str,
    tts_model: str,
    wav_path: Path,
    retries: int = 3,
) -> None:
    last_err: Exception | None = None
    quota_hits = 0
    for attempt in range(1, retries + 1):
        try:
            interaction = client.interactions.create(
                model=tts_model,
                input=[
                    {
                        "type": "user_input",
                        "content": [
                            {
                                "type": "text",
                                "text": text,
                                "annotations": [
                                    {
                                        "type": "speech_metadata",
                                        "style": style,
                                    }
                                ],
                            }
                        ],
                    }
                ],
                response_format={"type": "audio"},
                generation_config={
                    "speech_config": [
                        {"voice": voice},
                    ]
                },
                timeout=90.0,
                automatic_continuation=False,
            )
            out_audio = getattr(interaction, "output_audio", None)
            if not out_audio or not getattr(out_audio, "data", None):
                raise RuntimeError("Gemini TTS audio ma'lumot qaytarmadi.")
            wav_path.write_bytes(base64.b64decode(out_audio.data))
            return
        except Exception as exc:
            last_err = exc
            is_limit = is_quota_or_rate_error(exc)
            if is_limit:
                quota_hits += 1
            if attempt < retries:
                # RPM (daqiqalik limit) bo'lsa 20s -> 45s kutib qayta sinab ko'ramiz;
                # kunlik limit (RPD) bo'lsa 3-urinishdan keyin QuotaLimitError bilan to'xtaydi.
                wait_s = (20.0 * attempt + 5.0) if is_limit else (3.0 * attempt)
                tag = "TTS LIMIT" if is_limit else "TTS qayta urinish"
                print(f"  [{tag} {attempt}/{retries}] {str(exc)[:220]} ({wait_s:.0f}s kutish...)", flush=True)
                time.sleep(wait_s)
    if last_err and (quota_hits > 0 or is_quota_or_rate_error(last_err)):
        raise QuotaLimitError(f"TTS limitga tushdi: {last_err}") from last_err
    raise RuntimeError(f"TTS xatosi: {last_err}") from last_err


def transcribe_word_timestamps(
    client: Any,
    mp3_path: Path,
    vocab_words: list[str],
    asr_model: str,
    retries: int = 3,
) -> list[dict[str, Any]]:
    # Unique custom vocabulary (max 1000 terms)
    seen: set[str] = set()
    vocab: list[str] = []
    for w in vocab_words:
        cleaned = w.strip(".,;:!?()[]«»\"'—–-")
        if len(cleaned) >= 3 and cleaned.lower() not in seen:
            seen.add(cleaned.lower())
            vocab.append(cleaned)
        if len(vocab) >= 950:
            break

    audio_b64 = base64.b64encode(mp3_path.read_bytes()).decode("ascii")
    last_err: Exception | None = None
    quota_hits = 0

    for attempt in range(1, retries + 1):
        uploaded_file = None
        try:
            # Inline audio (<= ~5MB uchun tez va toza)
            audio_input: dict[str, Any] = {
                "type": "audio",
                "data": audio_b64,
                "mime_type": "audio/mp3",
            }
            if mp3_path.stat().st_size > 4 * 1024 * 1024:
                uploaded_file = client.files.upload(file=str(mp3_path))
                audio_input = {
                    "type": "audio",
                    "uri": uploaded_file.uri,
                    "mime_type": uploaded_file.mime_type or "audio/mp3",
                }

            response = client.interactions.create(
                model=asr_model,
                input=[audio_input],
                generation_config={
                    "transcription_config": {
                        "mode": {
                            "type": "verbatim",
                            "timestamp_granularities": ["word"],
                        },
                        "language_codes": ["uz-UZ"],
                        "custom_vocabulary": vocab,
                    }
                },
                timeout=90.0,
                automatic_continuation=False,
            )

            words: list[dict[str, Any]] = []
            for step in getattr(response, "steps", []) or []:
                for content in getattr(step, "content", []) or []:
                    for ann in getattr(content, "annotations", []) or []:
                        if getattr(ann, "type", None) == "word_info":
                            st = parse_offset_sec(getattr(ann, "start_offset", None))
                            en = parse_offset_sec(getattr(ann, "end_offset", None))
                            txt = str(getattr(ann, "text", "") or "").strip()
                            if txt and st is not None and en is not None:
                                words.append({"w": txt, "start": st, "end": en})
            return words
        except Exception as exc:
            last_err = exc
            is_limit = is_quota_or_rate_error(exc)
            if is_limit:
                quota_hits += 1
            if attempt < retries:
                wait_s = (20.0 * attempt + 5.0) if is_limit else (3.0 * attempt)
                tag = "ASR LIMIT" if is_limit else "ASR qayta urinish"
                print(f"  [{tag} {attempt}/{retries}] {str(exc)[:220]} ({wait_s:.0f}s kutish...)", flush=True)
                time.sleep(wait_s)
        finally:
            if uploaded_file is not None:
                try:
                    client.files.delete(name=uploaded_file.name)
                except Exception:
                    pass

    if last_err and (quota_hits > 0 or is_quota_or_rate_error(last_err)):
        raise QuotaLimitError(f"ASR limitga tushdi: {last_err}") from last_err
    raise RuntimeError(f"ASR xatosi: {last_err}") from last_err


def rebuild_manifest(out_dir: Path, voice: str) -> dict[str, Any]:
    manifest: dict[str, Any] = {"voice": voice, "topics": {}}
    if out_dir.exists():
        for topic in TOPICS:
            tdir = out_dir / topic
            if not tdir.is_dir():
                continue
            nums: list[int] = []
            for mp3 in tdir.glob("q*.mp3"):
                m = re.fullmatch(r"q(\d+)\.mp3", mp3.name)
                if m and (tdir / f"q{m.group(1)}.json").exists():
                    nums.append(int(m.group(1)))
            nums.sort()
            if nums:
                manifest["topics"][topic] = nums
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    return manifest


def parse_id_filter(spec: str | None) -> set[int] | None:
    if not spec:
        return None
    out: set[int] = set()
    for part in spec.split(","):
        part = part.strip()
        if not part:
            continue
        if "-" in part:
            a, b = part.split("-", 1)
            out.update(range(int(a), int(b) + 1))
        else:
            out.add(int(part))
    return out


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Kitob sahifalari uchun Gemini TTS (Fenrir) + so'zma-so'z vaqt belgilari generatori"
    )
    parser.add_argument(
        "--topic",
        default="jahon_tarixi",
        choices=[*TOPICS.keys(), "all"],
        help="Qaysi bo'lim uchun generatsiya qilish (default: jahon_tarixi)",
    )
    parser.add_argument("--ids", help="Savol raqamlari, masalan: 1-5 yoki 1,3,7")
    parser.add_argument("--limit", type=int, help="Har bir bo'limdan maksimal sahifa soni")
    parser.add_argument("--voice", default=DEFAULT_VOICE, help=f"Diktor ovozi (default: {DEFAULT_VOICE})")
    parser.add_argument("--style", default=DEFAULT_STYLE, help="TTS Style tavsifi")
    parser.add_argument("--speed", type=float, default=DEFAULT_SPEED, help=f"Ovoz tezligi atempo (default: {DEFAULT_SPEED})")
    parser.add_argument("--delay", type=float, default=1.5, help="Sahifalar orasidagi kutish soniyasi (default: 1.5)")
    parser.add_argument("--tts-model", default=DEFAULT_TTS_MODEL, help="Gemini TTS modeli")
    parser.add_argument("--asr-model", default=DEFAULT_ASR_MODEL, help="Gemini Transcribe modeli")
    parser.add_argument("--bitrate", default="64k", help="MP3 CBR bitreyti (default: 64k)")
    parser.add_argument("--out-dir", default="audio", help="Chiqish papkasi (default: audio)")
    parser.add_argument("--stop-on-limit", action="store_true", help="429/quota limitda xatolik bermay toza to'xtash")
    parser.add_argument("--git-push-every", type=int, default=0, help="Har N ta sahifada git commit + push qilish")
    parser.add_argument("--force", action="store_true", help="Mavjud fayllarni qayta yaratish")
    parser.add_argument("--dry-run", action="store_true", help="API chaqirmasdan faqat reja ko'rsatish")
    args = parser.parse_args()

    out_dir = ROOT_DIR / args.out_dir
    selected_topics = list(TOPICS.keys()) if args.topic == "all" else [args.topic]
    id_filter = parse_id_filter(args.ids)

    client = None
    if not args.dry_run:
        api_key = (os.environ.get("GEMINI_TTS_API_KEY") or os.environ.get("GEMINI_API_KEY") or "").strip()
        if not api_key:
            print("XATO: GEMINI_TTS_API_KEY yoki GEMINI_API_KEY muhit o'zgaruvchisi topilmadi.", file=sys.stderr)
            return 1
        from google import genai

        client = genai.Client(
            api_key=api_key,
            http_options={
                "api_version": "v1beta",
                "timeout": 90_000,
                "retry_options": {"attempts": 1},
            },
        )

    total_done = 0
    total_skipped = 0
    since_last_push = 0
    limit_hit_info: dict[str, Any] | None = None

    for topic in selected_topics:
        if limit_hit_info:
            break
        items = load_qa_topic(topic)
        if id_filter is not None:
            items = [it for it in items if it["num"] in id_filter]
        if args.limit is not None:
            items = items[: args.limit]

        print(
            f"\n=== Bo'lim: {topic} ({len(items)} ta sahifa, diktor: {args.voice}, tezlik: {args.speed:.2f}x) ===",
            flush=True,
        )
        for item in items:
            num = item["num"]
            mp3_path = out_dir / topic / f"q{num}.mp3"
            json_path = out_dir / topic / f"q{num}.json"

            if not args.force and mp3_path.exists() and json_path.exists():
                print(f"  [skip] {topic}/q{num} (allaqachon mavjud)", flush=True)
                total_skipped += 1
                continue

            q_words, a_words = extract_page_words(item["q"], item["a"])
            dom_words = q_words + a_words
            tts_text = build_tts_script(item["q"], item["a"])

            if args.dry_run:
                print(
                    f"  [dry-run] {topic}/q{num}: {len(q_words)} savol + {len(a_words)} javob = {len(dom_words)} so'z, {len(tts_text)} belgi"
                )
                continue

            t_start = time.time()
            print(f"  [gen] {topic}/q{num} ({len(dom_words)} so'z)...", flush=True)

            try:
                with tempfile.TemporaryDirectory() as tmpdir:
                    wav_path = Path(tmpdir) / f"q{num}.wav"
                    generate_tts_wav(
                        client=client,
                        text=tts_text,
                        voice=args.voice,
                        style=args.style,
                        tts_model=args.tts_model,
                        wav_path=wav_path,
                    )
                    duration = encode_wav_to_cbr_mp3(
                        wav_path, mp3_path, bitrate=args.bitrate, speed=args.speed
                    )

                asr_words = transcribe_word_timestamps(
                    client=client,
                    mp3_path=mp3_path,
                    vocab_words=dom_words,
                    asr_model=args.asr_model,
                )
                aligned = align_words_to_asr(dom_words, asr_words, duration)

                json_path.write_text(
                    json.dumps(aligned, ensure_ascii=False, separators=(",", ":")),
                    encoding="utf-8",
                )
            except QuotaLimitError as qerr:
                # Chala faylni o'chirib tashlaymiz
                if mp3_path.exists() and not json_path.exists():
                    try:
                        mp3_path.unlink()
                    except OSError:
                        pass
                limit_hit_info = {
                    "topic": topic,
                    "stopped_at_num": num,
                    "created_this_run": total_done,
                    "reason": str(qerr)[:400],
                }
                print(f"\n  [LIMIT] {topic}/q{num} da API limitiga yetildi!", flush=True)
                print(f"  [LIMIT] Sabab: {limit_hit_info['reason']}", flush=True)
                break

            elapsed = time.time() - t_start
            size_kb = mp3_path.stat().st_size / 1024.0
            total_done += 1
            since_last_push += 1
            print(
                f"  [ok]  {topic}/q{num}: {duration:.1f}s ({size_kb:.0f} KB), "
                f"ASR={len(asr_words)} -> DOM={len(aligned)} so'z ({elapsed:.1f}s) [jami: {total_done}]",
                flush=True,
            )

            if args.git_push_every > 0 and since_last_push >= args.git_push_every:
                git_commit_and_push(
                    out_dir,
                    args.voice,
                    f"audio: {topic} (#{num} gacha, +{since_last_push} ta, {args.voice} {args.speed:.2f}x)",
                )
                since_last_push = 0

            if args.delay > 0:
                time.sleep(args.delay)

    if not args.dry_run:
        manifest = rebuild_manifest(out_dir, args.voice)
        if args.git_push_every > 0 and since_last_push > 0:
            git_commit_and_push(
                out_dir,
                args.voice,
                f"audio: {args.topic} (+{since_last_push} ta yakuniy, {args.voice} {args.speed:.2f}x)",
            )
        print(f"\nTugadi: {total_done} ta yaratildi, {total_skipped} ta o'tkazib yuborildi.", flush=True)
        for t_key, nums in manifest.get("topics", {}).items():
            print(f"  - {t_key}: jami {len(nums)} ta tayyor sahifa", flush=True)
        if limit_hit_info:
            print(f"LIMIT_REPORT_JSON={json.dumps(limit_hit_info, ensure_ascii=False)}", flush=True)
            return 0 if args.stop_on_limit else 2
        print(f"Manifest yangilandi: {out_dir / 'manifest.json'}", flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
