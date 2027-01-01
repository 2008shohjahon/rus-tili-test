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
import struct
import subprocess
import sys
import tempfile
import time
import wave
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
DEFAULT_BATCH_SIZE = 6
DEFAULT_BATCH_MAX_WORDS = 450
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


LOUDNORM_FILTER = "loudnorm=I=-13:TP=-1.0:LRA=7"


def encode_wav_to_cbr_mp3(
    wav_path: Path,
    mp3_path: Path,
    bitrate: str = "64k",
    speed: float = DEFAULT_SPEED,
    normalize: bool = True,
) -> float:
    mp3_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = ["ffmpeg", "-y", "-i", str(wav_path)]
    filters: list[str] = []
    if abs(speed - 1.0) > 0.005:
        clamped = max(0.5, min(2.0, float(speed)))
        filters.append(f"atempo={clamped:.3f}")
    if normalize:
        filters.append(LOUDNORM_FILTER)
    if filters:
        cmd.extend(["-af", ",".join(filters)])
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


def prepare_speed_wav(in_wav: Path, out_wav: Path, speed: float = DEFAULT_SPEED) -> float:
    """
    TTS WAV faylini bir marta 24 kHz mono 16-bit PCM WAV formatiga (tezlashtirilgan va
    -13 LUFS balandlikka normallashtirilgan holda) o'tkazadi.
    """
    cmd = ["ffmpeg", "-y", "-i", str(in_wav)]
    filters: list[str] = []
    if abs(speed - 1.0) > 0.005:
        clamped = max(0.5, min(2.0, float(speed)))
        filters.append(f"atempo={clamped:.3f}")
    filters.append(LOUDNORM_FILTER)
    cmd.extend(["-af", ",".join(filters)])
    cmd.extend(["-ac", "1", "-ar", "24000", "-c:a", "pcm_s16le", str(out_wav)])
    subprocess.run(cmd, capture_output=True, check=True)
    return probe_duration_sec(out_wav)


def find_quietest_cut_point(wav_path: Path, t_start: float, t_end: float) -> float:
    """
    Ikki sahifa orasidagi pauza oralig'ida [t_start, t_end] 16-bit PCM energiyasini
    (30ms RMS oynasi) skanerlab, eng sokin kesish nuqtasini topadi.
    """
    if t_end <= t_start + 0.04:
        return max(0.0, (t_start + t_end) * 0.5)
    try:
        with wave.open(str(wav_path), "rb") as wf:
            sr = wf.getframerate()
            n_frames = wf.getnframes()
            if wf.getsampwidth() != 2 or wf.getnchannels() != 1 or sr <= 0:
                return (t_start + t_end) * 0.5
            f0 = max(0, min(n_frames - 1, int(t_start * sr)))
            f1 = max(f0 + 1, min(n_frames, int(t_end * sr)))
            wf.setpos(f0)
            raw = wf.readframes(f1 - f0)
            samples = struct.unpack(f"<{len(raw) // 2}h", raw)
            if len(samples) < int(sr * 0.03):
                return (t_start + t_end) * 0.5

            win = max(1, int(sr * 0.03))
            step = max(1, int(sr * 0.01))
            mid_idx = len(samples) / 2.0
            best_score = float("inf")
            best_center = mid_idx

            for pos in range(0, len(samples) - win + 1, step):
                seg = samples[pos : pos + win]
                energy = sum(x * x for x in seg) / win
                center = pos + win * 0.5
                # Markazga yaqinroq sukunatni afzal ko'rish (so'z chetiga yopishmasin)
                dist_norm = abs(center - mid_idx) / max(1.0, mid_idx)
                score = energy * (1.0 + 0.35 * dist_norm) + dist_norm * 50.0
                if score < best_score:
                    best_score = score
                    best_center = center

            return (f0 + best_center) / sr
    except Exception:
        return (t_start + t_end) * 0.5


def slice_wav_to_cbr_mp3(
    wav_path: Path,
    mp3_path: Path,
    start_s: float,
    end_s: float,
    bitrate: str = "64k",
) -> float:
    """
    Lossless PCM WAV dan [start_s, end_s] bo'lakni 15ms/25ms mikro-fade bilan
    CBR mono MP3 ga kesib saqlaydi (chertish/shovqinsiz va aniq seek uchun).
    """
    mp3_path.parent.mkdir(parents=True, exist_ok=True)
    seg_dur = max(0.1, end_s - start_s)
    fade_out_start = max(0.0, seg_dur - 0.025)
    af = f"afade=t=in:st=0:d=0.015,afade=t=out:st={fade_out_start:.3f}:d=0.025"
    cmd = [
        "ffmpeg",
        "-y",
        "-ss",
        f"{max(0.0, start_s):.3f}",
        "-t",
        f"{seg_dur:.3f}",
        "-i",
        str(wav_path),
        "-af",
        af,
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
    subprocess.run(cmd, capture_output=True, check=True)
    return probe_duration_sec(mp3_path)


def split_dom_subwords(tok: str) -> list[str]:
    """
    Tireli va yil-qo'shimchali DOM tokenlarini ("1554–1549-yy.", "ijtimoiy-iqtisodiy")
    DP tekislash uchun kichik bo'laklarga ajratadi, keyin yana bitta DOM so'ziga birlashtiriladi.
    """
    parts = [p for p in re.split(r"[-–—/]+", tok) if any(c.isalnum() for c in p)]
    return parts if parts else [tok]


def align_words_to_asr_with_stats(
    dom_words: list[str],
    asr_words: list[dict[str, Any]],
    duration: float,
) -> tuple[list[dict[str, Any]], list[bool]]:
    """
    DOM so'zlarini ASR word_info ro'yxatiga sub-word Needleman-Wunsch (global monotonik DP)
    orqali tekislaydi va har bir so'z uchun ASR bilan to'g'ridan-to'g'ri mos tushganligini
    ko'rsatuvchi `anchored_flags` massivini ham qaytaradi.
    """
    n = len(dom_words)
    if n == 0:
        return [], []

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
        return out, [False] * n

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
    anchored_flags = [False] * n
    dom_last_asr: dict[int, int] = {}
    for di, aj_list in dom_asr_matches.items():
        aj_min = min(aj_list)
        aj_max = max(aj_list)
        times[di] = [asr_words[aj_min]["start"], asr_words[aj_max]["end"]]
        dom_last_asr[di] = aj_max
        anchored_flags[di] = True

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

    return result, anchored_flags


def smooth_word_timings(
    words: list[dict[str, Any]],
    duration: float,
) -> list[dict[str, Any]]:
    """
    Alignmentdan keyingi iterativ silliqlash: siqilib qolgan so'zlar (<0.035s),
    tez tiqilib qolgan guruhlar (>=5 so'zda cps > 28), cho'zilib qolgan so'zlar (>2.1s)
    va noto'g'ri anchor yonidagi >2.2s bo'shliqlarni qo'shni toza anchorlar orasiga
    proportsional yoyadi.
    """
    n = len(words)
    if n < 3:
        return words

    def _wt(tok: str) -> float:
        c = norm_word(tok)
        w = max(2.0, float(len(c)))
        if any(ch.isdigit() for ch in tok):
            w += 5.0
        if "-" in tok or "–" in tok or "—" in tok:
            w += 2.0
        return w

    arr = [dict(w) for w in words]
    for _pass in range(4):
        bad = [False] * n
        for i in range(n):
            sp = arr[i]["end"] - arr[i]["start"]
            gap_next = (arr[i + 1]["start"] - arr[i]["end"]) if i + 1 < n else 0.0
            if sp < 0.035 or sp > 2.1 or gap_next > 2.8:
                bad[i] = True

        # Ketma-ket >=2 ta g'ayritabiiy sekin so'z (>1.25s) ham noto'g'ri anchor belgisi
        for i in range(n - 1):
            if (arr[i]["end"] - arr[i]["start"]) > 1.25 and (arr[i + 1]["end"] - arr[i + 1]["start"]) > 1.25:
                bad[i] = True
                bad[i + 1] = True

        # Tez siqilib qolgan 5-so'zli oynalar (ASR tushirib qoldirgan bo'laklar)
        if n >= 5:
            for i in range(n - 4):
                span5 = arr[i + 4]["end"] - arr[i]["start"]
                chars5 = sum(len(arr[k]["w"]) for k in range(i, i + 5))
                if span5 < 0.55 or (span5 > 0 and (chars5 / span5) > 29.0):
                    for k in range(i, i + 5):
                        bad[k] = True

        changed = False
        i = 0
        while i < n:
            if not bad[i]:
                i += 1
                continue
            j = i
            while j < n and bad[j]:
                j += 1

            exp_l, exp_r = i, j
            t_left = arr[exp_l - 1]["end"] if exp_l > 0 else 0.0
            t_right = arr[exp_r]["start"] if exp_r < n else duration

            while True:
                cnt = exp_r - exp_l
                span = t_right - t_left
                chars_span = sum(len(arr[k]["w"]) for k in range(exp_l, exp_r))
                cps_span = (chars_span / span) if span > 0.05 else 999.0
                need_more_time = (span < cnt * 0.18) or (cps_span > 22.0)
                too_much_time = (span > max(2.8, cnt * 1.15)) or (cps_span < 8.5 and span > 2.8)
                if not (need_more_time or too_much_time):
                    break
                if exp_l == 0 and exp_r == n:
                    break
                if exp_l > 0:
                    exp_l -= 1
                    t_left = arr[exp_l - 1]["end"] if exp_l > 0 else 0.0
                if exp_r < n:
                    exp_r += 1
                    t_right = arr[exp_r]["start"] if exp_r < n else duration

            span_now = t_right - t_left
            if span_now > 0.05:
                wts = [_wt(arr[k]["w"]) for k in range(exp_l, exp_r)]
                tw = sum(wts) or 1.0
                cur = t_left
                for off, wt in enumerate(wts):
                    k = exp_l + off
                    seg = span_now * (wt / tw)
                    arr[k]["start"] = round(cur, 3)
                    arr[k]["end"] = round(min(duration, cur + seg), 3)
                    cur += seg
                changed = True
            i = exp_r
        if not changed:
            break

    prev_s = 0.0
    for k in range(n):
        s = max(prev_s, min(duration, arr[k]["start"]))
        e = max(s, min(duration, arr[k]["end"]))
        arr[k]["start"] = round(s, 3)
        arr[k]["end"] = round(e, 3)
        prev_s = s
    return arr


def align_words_to_asr(
    dom_words: list[str],
    asr_words: list[dict[str, Any]],
    duration: float,
) -> list[dict[str, Any]]:
    result, _ = align_words_to_asr_with_stats(dom_words, asr_words, duration)
    return smooth_word_timings(result, duration)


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


def is_daily_quota_error(exc: Exception) -> bool:
    s = str(exc).lower()
    return any(tok in s for tok in ("per day", "requests per day", "daily limit", "rpd"))


def generate_tts_wav(
    client: Any,
    text: str,
    voice: str,
    style: str,
    tts_model: str,
    wav_path: Path,
    retries: int = 3,
    timeout_s: float = 180.0,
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
                timeout=timeout_s,
                automatic_continuation=False,
            )
            out_audio = getattr(interaction, "output_audio", None)
            if not out_audio or not getattr(out_audio, "data", None):
                raise RuntimeError("Gemini TTS audio ma'lumot qaytarmadi.")
            wav_path.write_bytes(base64.b64decode(out_audio.data))
            return
        except Exception as exc:
            last_err = exc
            if is_daily_quota_error(exc):
                raise QuotaLimitError(f"TTS kunlik limitga tushdi: {exc}") from exc
            is_limit = is_quota_or_rate_error(exc)
            if is_limit:
                quota_hits += 1
            if attempt < retries:
                # RPM (daqiqalik limit) bo'lsa 25s -> 50s kutib qayta sinab ko'ramiz
                wait_s = (25.0 * attempt) if is_limit else (3.0 * attempt)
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
    retries: int = 5,
    timeout_s: float = 180.0,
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
                timeout=timeout_s,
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
            if is_daily_quota_error(exc):
                raise QuotaLimitError(f"ASR kunlik limitga tushdi: {exc}") from exc
            is_limit = is_quota_or_rate_error(exc)
            if is_limit:
                quota_hits += 1
            if attempt < retries:
                wait_s = (25.0 * attempt) if is_limit else (3.0 * attempt)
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


def _answer_signature(entry: dict[str, Any]) -> str:
    txt = strip_bold_markers(entry.get("a") or "").strip()
    return norm_word(txt)[:72]


def group_items_into_batches(
    prepared_items: list[dict[str, Any]],
    batch_size: int = DEFAULT_BATCH_SIZE,
    batch_max_words: int = DEFAULT_BATCH_MAX_WORDS,
) -> list[list[dict[str, Any]]]:
    """
    Savollarni bitta TTS so'roviga sig'adigan guruhlarga ajratadi:
    - ko'pi bilan `batch_size` ta savol (masalan 6 ta)
    - jami ko'pi bilan `batch_max_words` ta so'z (masalan 450 so'z ~ 4-4.5 daqiqa audio)
    - bir xil/o'xshash javob matnli sahifalar HECH QACHON bitta batchga tushmaydi
      (TTS takrorlanishi va DP aralashuvining oldini olish uchun).
    """
    max_cnt = max(1, int(batch_size))
    max_w = max(50, int(batch_max_words))
    remaining = list(prepared_items)
    batches: list[list[dict[str, Any]]] = []

    while remaining:
        cur_batch: list[dict[str, Any]] = []
        cur_words = 0
        used_sigs: set[str] = set()
        next_remaining: list[dict[str, Any]] = []

        for idx, entry in enumerate(remaining):
            wc = len(entry["dom_words"])
            sig = _answer_signature(entry)
            if not cur_batch:
                cur_batch.append(entry)
                cur_words += wc
                if sig:
                    used_sigs.add(sig)
                continue

            if len(cur_batch) >= max_cnt:
                next_remaining.extend(remaining[idx:])
                break

            if (sig and sig in used_sigs) or (cur_words + wc > max_w):
                next_remaining.append(entry)
                continue

            cur_batch.append(entry)
            cur_words += wc
            if sig:
                used_sigs.add(sig)

        batches.append(cur_batch)
        remaining = next_remaining

    return batches


def split_batch_audio_and_timestamps(
    batch_entries: list[dict[str, Any]],
    batch_wav: Path,
    batch_duration: float,
    asr_words: list[dict[str, Any]],
    out_topic_dir: Path,
    bitrate: str = "64k",
) -> tuple[list[dict[str, Any]], list[int]]:
    """
    Bitta umumiy batch WAV va ASR vaqt belgilaridan har bir savolni
    sukunat-sezgir (PCM RMS) nuqtalarda alohida `qN.mp3` + `qN.json` ga kesadi.
    Qaytaradi: (saved_reports, skipped_truncated_nums)
    """
    all_dom_words: list[str] = []
    slices: list[tuple[int, int]] = []
    for entry in batch_entries:
        st_i = len(all_dom_words)
        all_dom_words.extend(entry["dom_words"])
        slices.append((st_i, len(all_dom_words)))

    aligned_all, anchored_all = align_words_to_asr_with_stats(
        all_dom_words, asr_words, batch_duration
    )

    k_count = len(batch_entries)
    raw_spans: list[tuple[float, float]] = []
    for st_i, en_i in slices:
        if en_i > st_i:
            raw_spans.append((aligned_all[st_i]["start"], aligned_all[en_i - 1]["end"]))
        else:
            raw_spans.append((0.0, 0.0))

    # Sahifalar orasidagi eng sokin kesish nuqtalarini topish
    splits: list[float] = []
    for idx in range(k_count - 1):
        gap_l = raw_spans[idx][1]
        gap_r = raw_spans[idx + 1][0]
        if gap_r > gap_l + 0.04:
            cut_t = find_quietest_cut_point(batch_wav, gap_l, gap_r)
        else:
            cut_t = (gap_l + gap_r) * 0.5
        splits.append(max(0.0, min(batch_duration, cut_t)))

    saved_reports: list[dict[str, Any]] = []
    truncated_nums: list[int] = []

    for idx, entry in enumerate(batch_entries):
        num = entry["num"]
        st_i, en_i = slices[idx]
        page_aligned = aligned_all[st_i:en_i]
        page_anchored = anchored_all[st_i:en_i]
        n_words = len(page_aligned)
        anchor_ratio = (sum(1 for f in page_anchored if f) / n_words) if n_words else 0.0

        raw_start, raw_end = raw_spans[idx]
        left_bound = 0.0 if idx == 0 else splits[idx - 1]
        right_bound = batch_duration if idx == k_count - 1 else splits[idx]

        # Tabiiy nafas/pauza chegaralari (keyingi sahifa ovoziga yoki batch oxiridagi ortiqcha gapga o'tib ketmasdan)
        cut_start = left_bound if idx == 0 else max(left_bound, raw_start - 0.14)
        cut_end = min(right_bound, raw_end + (0.40 if idx == k_count - 1 else 0.25))
        cut_start = max(0.0, min(batch_duration, cut_start))
        cut_end = max(cut_start, min(batch_duration, cut_end))
        seg_span = cut_end - cut_start

        # Kuchaytirilgan sinxronizatsiya, matn uzilishi va takrorlanish (anti-truncation / anti-loop) nazorati
        total_chars = sum(len(w["w"]) for w in page_aligned)
        cps = (total_chars / seg_span) if seg_span > 0.1 else 999.0
        min_cps = 7.2 if total_chars < 180 else 8.8
        max_cps = 19.2
        cps_fail = total_chars >= 60 and (cps < min_cps or cps > max_cps)

        min_expected_dur = max(1.8, n_words * 0.24)
        head_ok = any(page_anchored[: min(6, n_words)]) if n_words else True
        tail_ok = any(page_anchored[max(0, n_words - 6) :]) if n_words else True
        edge_fail = (not head_ok or not tail_ok) and anchor_ratio < 0.72
        if cps_fail or (
            k_count > 1
            and (
                anchor_ratio < 0.55
                or seg_span < min_expected_dur
                or edge_fail
            )
        ):
            print(
                f"  [WARN] q{num} sifat nazoratidan o'tmadi — rad etildi "
                f"(anchor={anchor_ratio:.0%}, cps={cps:.1f}, head={head_ok}, tail={tail_ok}, "
                f"span={seg_span:.1f}s, min={min_expected_dur:.1f}s) — keyingi safar qayta chiqariladi.",
                flush=True,
            )
            truncated_nums.append(num)
            continue

        mp3_path = out_topic_dir / f"q{num}.mp3"
        json_path = out_topic_dir / f"q{num}.json"
        actual_dur = slice_wav_to_cbr_mp3(
            batch_wav, mp3_path, cut_start, cut_end, bitrate=bitrate
        )

        # Vaqt belgilarini cut_start ga nisbatan 0.000s dan boshlab siljitish
        shifted: list[dict[str, Any]] = []
        prev_st = 0.0
        for item_w in page_aligned:
            s_t = max(prev_st, min(actual_dur, item_w["start"] - cut_start))
            e_t = max(s_t, min(actual_dur, item_w["end"] - cut_start))
            shifted.append(
                {
                    "w": item_w["w"],
                    "start": round(s_t, 3),
                    "end": round(e_t, 3),
                }
            )
            prev_st = s_t

        shifted = smooth_word_timings(shifted, actual_dur)

        json_path.write_text(
            json.dumps(shifted, ensure_ascii=False, separators=(",", ":")),
            encoding="utf-8",
        )
        saved_reports.append(
            {
                "num": num,
                "duration": actual_dur,
                "size_kb": mp3_path.stat().st_size / 1024.0,
                "words": len(shifted),
                "anchor_ratio": anchor_ratio,
            }
        )

    return saved_reports, truncated_nums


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
        description="Kitob sahifalari uchun Gemini TTS (Fenrir) + batching + so'zma-so'z vaqt belgilari generatori"
    )
    parser.add_argument(
        "--topic",
        default="jahon_tarixi",
        help="Qaysi bo'lim(lar) uchun generatsiya qilish: jahon_tarixi, ozbekiston_tarixi, arxeologiya, all yoki vergul bilan (masalan: ozbekiston_tarixi,arxeologiya)",
    )
    parser.add_argument("--ids", help="Savol raqamlari, masalan: 1-5 yoki 1,3,7")
    parser.add_argument("--limit", type=int, help="Har bir bo'limdan maksimal sahifa soni")
    parser.add_argument("--voice", default=DEFAULT_VOICE, help=f"Diktor ovozi (default: {DEFAULT_VOICE})")
    parser.add_argument("--style", default=DEFAULT_STYLE, help="TTS Style tavsifi")
    parser.add_argument("--speed", type=float, default=DEFAULT_SPEED, help=f"Ovoz tezligi atempo (default: {DEFAULT_SPEED})")
    parser.add_argument(
        "--batch-size",
        type=int,
        default=DEFAULT_BATCH_SIZE,
        help=f"1 ta TTS so'rovida birlashtiriladigan maksimal savollar soni (default: {DEFAULT_BATCH_SIZE}; 1 = yakka)",
    )
    parser.add_argument(
        "--batch-max-words",
        type=int,
        default=DEFAULT_BATCH_MAX_WORDS,
        help=f"1 ta TTS batch uchun maksimal so'z soni (default: {DEFAULT_BATCH_MAX_WORDS})",
    )
    parser.add_argument("--delay", type=float, default=2.0, help="Batchlar orasidagi kutish soniyasi (default: 2.0)")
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
    if args.topic == "all":
        selected_topics = list(TOPICS.keys())
    else:
        selected_topics = [t.strip() for t in args.topic.split(",") if t.strip()]
        unknown = [t for t in selected_topics if t not in TOPICS]
        if not selected_topics or unknown:
            print(f"XATO: Noma'lum bo'lim(lar): {unknown}. Mavjudlari: {list(TOPICS.keys())}", file=sys.stderr)
            return 1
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
                "timeout": 180_000,
                "retry_options": {"attempts": 1},
            },
        )

    total_done = 0
    total_skipped = 0
    total_api_calls = 0
    since_last_push = 0
    limit_hit_info: dict[str, Any] | None = None

    for topic in selected_topics:
        if limit_hit_info:
            break
        items = load_qa_topic(topic)
        if id_filter is not None:
            items = [it for it in items if it["num"] in id_filter]

        pending: list[dict[str, Any]] = []
        for item in items:
            num = item["num"]
            mp3_path = out_dir / topic / f"q{num}.mp3"
            json_path = out_dir / topic / f"q{num}.json"
            if not args.force and mp3_path.exists() and json_path.exists():
                total_skipped += 1
                continue
            q_words, a_words = extract_page_words(item["q"], item["a"])
            pending.append(
                {
                    "num": num,
                    "q": item["q"],
                    "a": item["a"],
                    "dom_words": q_words + a_words,
                    "tts_text": build_tts_script(item["q"], item["a"]),
                }
            )
            if args.limit is not None and len(pending) >= args.limit:
                break

        batches = group_items_into_batches(
            pending, batch_size=args.batch_size, batch_max_words=args.batch_max_words
        )
        print(
            f"\n=== Bo'lim: {topic} (navbatda: {len(pending)} ta sahifa -> {len(batches)} ta batch, "
            f"diktor: {args.voice}, tezlik: {args.speed:.2f}x, model: {args.tts_model}) ===",
            flush=True,
        )

        for b_idx, batch in enumerate(batches, start=1):
            nums_label = ",".join(f"#{e['num']}" for e in batch)
            batch_words_total = sum(len(e["dom_words"]) for e in batch)

            if args.dry_run:
                print(
                    f"  [dry-run batch {b_idx}/{len(batches)}] {topic} [{nums_label}] "
                    f"({len(batch)} sahifa, {batch_words_total} so'z)"
                )
                continue

            t_start = time.time()
            print(
                f"  [batch {b_idx}/{len(batches)}] {topic} [{nums_label}] "
                f"({len(batch)} sahifa, {batch_words_total} so'z)...",
                flush=True,
            )

            combined_script = " <long pause> <long pause> ".join(e["tts_text"] for e in batch)
            all_vocab: list[str] = []
            for e in batch:
                all_vocab.extend(e["dom_words"])

            try:
                with tempfile.TemporaryDirectory() as tmpdir:
                    td = Path(tmpdir)
                    raw_wav = td / "batch_raw.wav"
                    speed_wav = td / "batch_speed.wav"
                    batch_mp3 = td / "batch_asr.mp3"

                    generate_tts_wav(
                        client=client,
                        text=combined_script,
                        voice=args.voice,
                        style=args.style,
                        tts_model=args.tts_model,
                        wav_path=raw_wav,
                        timeout_s=180.0,
                    )
                    total_api_calls += 1

                    batch_dur = prepare_speed_wav(raw_wav, speed_wav, speed=args.speed)
                    encode_wav_to_cbr_mp3(speed_wav, batch_mp3, bitrate=args.bitrate, speed=1.0, normalize=False)

                    asr_words = transcribe_word_timestamps(
                        client=client,
                        mp3_path=batch_mp3,
                        vocab_words=all_vocab,
                        asr_model=args.asr_model,
                        timeout_s=180.0,
                    )

                    saved_reports, truncated_nums = split_batch_audio_and_timestamps(
                        batch_entries=batch,
                        batch_wav=speed_wav,
                        batch_duration=batch_dur,
                        asr_words=asr_words,
                        out_topic_dir=out_dir / topic,
                        bitrate=args.bitrate,
                    )
            except QuotaLimitError as qerr:
                limit_hit_info = {
                    "topic": topic,
                    "stopped_at_batch": [e["num"] for e in batch],
                    "created_this_run": total_done,
                    "tts_calls_this_run": total_api_calls,
                    "reason": str(qerr)[:400],
                }
                print(f"\n  [LIMIT] {topic} [{nums_label}] da API limitiga yetildi!", flush=True)
                print(f"  [LIMIT] Sabab: {limit_hit_info['reason']}", flush=True)
                break

            elapsed = time.time() - t_start
            for rep in saved_reports:
                total_done += 1
                since_last_push += 1
                print(
                    f"    [ok] {topic}/q{rep['num']}: {rep['duration']:.1f}s ({rep['size_kb']:.0f} KB), "
                    f"DOM={rep['words']} so'z (anchor={rep['anchor_ratio']:.0%}) [jami: {total_done}]",
                    flush=True,
                )
            print(
                f"  [batch ok] {len(saved_reports)}/{len(batch)} sahifa ({batch_dur:.1f}s audio, "
                f"ASR={len(asr_words)} so'z, {elapsed:.1f}s, TTS so'rovlar: {total_api_calls})"
                + (f", qayta urinishga: {truncated_nums}" if truncated_nums else ""),
                flush=True,
            )

            if args.git_push_every > 0 and since_last_push >= args.git_push_every:
                last_num = saved_reports[-1]["num"] if saved_reports else batch[-1]["num"]
                git_commit_and_push(
                    out_dir,
                    args.voice,
                    f"audio: {topic} (#{last_num} gacha, +{since_last_push} ta, {args.voice} {args.speed:.2f}x)",
                )
                since_last_push = 0

            if args.delay > 0 and b_idx < len(batches):
                time.sleep(args.delay)

    if not args.dry_run:
        manifest = rebuild_manifest(out_dir, args.voice)
        if args.git_push_every > 0 and since_last_push > 0:
            git_commit_and_push(
                out_dir,
                args.voice,
                f"audio: {args.topic} (+{since_last_push} ta yakuniy, {args.voice} {args.speed:.2f}x)",
            )
        print(
            f"\nTugadi: {total_done} ta yaratildi ({total_api_calls} ta TTS so'rovda), "
            f"{total_skipped} ta mavjud o'tkazib yuborildi.",
            flush=True,
        )
        for t_key, nums in manifest.get("topics", {}).items():
            print(f"  - {t_key}: jami {len(nums)} ta tayyor sahifa", flush=True)
        if limit_hit_info:
            print(f"LIMIT_REPORT_JSON={json.dumps(limit_hit_info, ensure_ascii=False)}", flush=True)
            return 0 if args.stop_on_limit else 2
        print(f"Manifest yangilandi: {out_dir / 'manifest.json'}", flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
