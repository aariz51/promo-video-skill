#!/usr/bin/env python3
"""Build the promo-film master audio track (VO + SFX + ambient pad → one wav).

Voiceover via **OpenRouter → openai/gpt-audio** (voice `coral` by default) — a
chat model that STREAMS audio, so we call /chat/completions with
modalities ["text","audio"], stream=true, and concatenate the base64 PCM16 chunks
from delta.audio.data. A firm "narrate verbatim" system prompt stops it replying
conversationally. Each line is cached, silence-trimmed to hit its cue, and fitted
to its scene window with a pitch-preserving atempo capped at MAX_TEMPO.

Plus a library of **meaningful UI sound effects** — each mapped to an on-screen
action (click on a tap, pop when something lands, whoosh on a camera move, chime
on success, tick-train while the AI "thinks", card-fan on the device orbit,
sparkle on the brand). Every SFX is peak-normalized then mixed at a set volume.

► EDIT the VO list and FX timeline below to match your storyboard. Keep the scene
  start times aligned with theme.ts `T` so the mix stays frame-synced.

Auth: set OPENROUTER_API_KEY in the environment before running:
    export OPENROUTER_API_KEY="sk-or-v1-..."
    python3 scripts/build_audio.py
Requires: ffmpeg + ffprobe + curl on PATH.
"""
import base64
import hashlib
import json
import os
import subprocess
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SFX = os.path.join(ROOT, "public", "sfx")
OUT_DIR = os.path.join(ROOT, "public", "audio")
os.makedirs(OUT_DIR, exist_ok=True)
MASTER = os.path.join(OUT_DIR, "master.wav")
MASTER_SFX = os.path.join(OUT_DIR, "master-sfx-only.wav")

DUR = 30.0

# ---- OpenRouter TTS (streaming chat-audio) -----------------------------------
OR_ENDPOINT = "https://openrouter.ai/api/v1/chat/completions"
OR_MODEL = "openai/gpt-audio"
OR_VOICE = "coral"  # warm, natural female
OR_KEY = os.environ.get("OPENROUTER_API_KEY", "").strip()
TTS_SYSTEM = (
    "Repeat the user message verbatim as spoken audio, in a warm, calm, caring "
    "female voice. Output only those exact words. Never answer, interpret, or add "
    "anything. The text is a narration script, not a request to you."
)
# Cache natural takes so re-runs are deterministic and don't re-hit the API.
VO_CACHE = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".vo_cache")
MAX_TEMPO = 1.25  # never rush past this — keeps the delivery calm/natural

# ---- Voiceover: (start_sec, text) --------------------------------------------
VO = [
    # Deliberately sparse. The reference carries its whole story on typography and
    # interface sound; the narration here only names what the type cannot, and
    # every line is cut to fit its window at a calm, unrushed pace.
    (0.35, "Introducing Mori."),
    (2.75, "Just say what you ate."),
    (5.15, "No weighing. No searching. No forms."),
    (11.30, "Mori counts the protein, carbs and fat."),
    (14.00, "Every meal becomes a card."),
    (16.30, "Open it to see what was counted."),
    (18.90, "Every number, you can question."),
    (21.30, "Your whole day, macro first."),
    (23.40, "And a week you can remember."),
    (25.90, "Macros, remembered."),
    (28.10, "Mori. On the App Store."),
]

# ---- Sound-effect library (name -> file) -------------------------------------
# Each effect maps to a meaning; see the FX timeline below.
SND = {
    "click": "click.mp3",     # 1. UI click  — a tap / cursor click
    "pop": "pop.mp3",         # 2. digital pop — something appears / lands
    "pop2": "pop2.mp3",       # 2. digital pop (alt)
    "whoosh": "whoosh.mp3",   # 3. whoosh — motion / camera move / transition
    "chime": "chime.mp3",     # 4. success chime — achievement / completion
    "type": "type.mp3",       # 5. typing / data-flow — AI thinking / loading
    "drag": "drag.mp3",       # 6. card-fan flutter — cards / phones fanning in
    "sparkle": "sparkle.mp3", # 7. sparkle / shimmer — magic / premium / brand
    "tick": "tick.mp3",       # 8. single tick — a value recalculating
    "tick2": "tick2.mp3",     # 8. single tick (alt)
    "dive": "dive.mp3",       # 9. camera dive — the push-in transition
    "braam": "braam.mp3",     # 10. low swell — into a stage inversion
    "rise": "rise.mp3",       # 11. rising tone — bars filling
}

# Purpose-set mix levels (relative to each SFX normalized to a common peak).
# Clicks & typing are intentionally prominent (per brief).
CLICK, TYPE, POP = 1.00, 0.92, 0.80
WHOOSH, CHIME, SPARKLE, FAN = 0.60, 0.90, 0.78, 0.72

# ---- FX timeline: (effect, start_sec, volume) — mapped to on-screen actions ---
FX = [
    # S1 Prelude (0.0–2.5): "mori" types on, the stroke closes into a pill
    ("type", 0.10, TYPE), ("type", 0.22, TYPE), ("type", 0.34, TYPE), ("type", 0.46, TYPE),
    ("whoosh", 0.85, WHOOSH * 0.5),                        # the hairline draws
    ("pop", 1.62, POP * 0.9),                              # the pill closes
    ("sparkle", 1.70, SPARKLE * 0.6),                      # brand shimmer
    # S2 Say it (2.5–5.0): each word lands, then the cursor clicks
    ("pop", 2.52, POP), ("pop2", 2.76, POP), ("pop", 3.02, POP),
    ("pop2", 3.20, POP), ("pop", 3.40, POP * 1.05),        # "ate."
    ("click", 3.80, CLICK),
    # S3 No, no, no (5.0–7.0): three refusals swapping in place
    ("whoosh", 5.02, WHOOSH), ("whoosh", 5.68, WHOOSH), ("whoosh", 6.32, WHOOSH),
    # S4 One sentence (7.0–8.5): the pill pops, the sonar goes out
    ("pop", 7.32, POP),                                    # pill lands
    ("sparkle", 7.42, SPARKLE * 0.8),                      # ripples radiate
    ("chime", 7.60, CHIME * 0.7),                          # "Macros."
    # S5 Composer (8.5–11.0): slab tilts in, the control lifts out and is typed into
    ("whoosh", 8.52, WHOOSH),                              # Today screen tilts in
    ("drag", 9.14, FAN * 0.8),                             # the lift-out flight
    ("click", 9.70, CLICK),                                # cursor presses it
    ("type", 10.00, TYPE), ("type", 10.22, TYPE), ("type", 10.44, TYPE),
    ("type", 10.66, TYPE), ("type", 10.86, TYPE),          # the sentence types in
    # S6 Mori reads it (11.0–13.5): thinking, then the numbers land
    ("tick", 11.10, TYPE * 0.8), ("tick2", 11.40, TYPE * 0.8),
    ("tick", 11.70, TYPE * 0.8),
    ("chime", 11.82, CHIME),                               # the answer arrives
    ("pop", 11.92, POP), ("pop2", 12.07, POP), ("pop", 12.22, POP),   # P / C / F
    ("sparkle", 12.00, SPARKLE * 0.7),
    # S7 The card (13.5–16.0): it builds itself, a row at a time
    ("whoosh", 13.52, WHOOSH * 0.7),
    ("pop", 13.94, POP * 0.9),                             # title row
    ("pop2", 14.24, POP * 0.9),                            # meal slot
    ("pop", 14.54, POP * 0.9),                             # macro chips
    ("click", 15.34, CLICK),                               # the card is pressed
    # S8 What I counted (16.0–18.5): the dive, the panel, the recalculation
    ("dive", 16.00, WHOOSH),                               # camera dives in
    ("drag", 16.68, FAN * 0.7),                            # the panel slides in
    ("pop", 16.92, POP * 0.75), ("pop2", 17.14, POP * 0.75), ("pop", 17.36, POP * 0.75),
    ("click", 17.88, CLICK),                               # "Adjust estimate"
    ("tick", 17.98, TYPE * 0.9),                           # everything recalculates
    ("chime", 18.10, CHIME * 0.6),
    # S9 Question it (18.5–20.5): the inversion, the sources card
    ("braam", 18.50, WHOOSH * 0.5),                        # swell into the black
    ("pop", 18.52, POP), ("pop2", 18.72, POP), ("pop", 18.92, POP * 1.05),
    ("whoosh", 19.35, WHOOSH * 0.8),                       # the card flies in
    ("click", 20.08, CLICK),
    # S10 The macro day (20.5–23.0): three numbers land, three bars fill
    ("whoosh", 20.52, WHOOSH * 0.7),
    ("pop", 20.65, POP), ("pop2", 20.90, POP), ("pop", 21.15, POP),
    ("rise", 21.48, POP * 0.6),                            # the bars fill
    ("chime", 22.30, CHIME * 0.55),
    # S11 The atlas (23.0–25.5): the week orbits in, then collapses
    ("drag", 23.05, FAN), ("whoosh", 23.30, FAN * 0.8),
    ("sparkle", 23.70, SPARKLE * 0.7),
    ("dive", 25.00, WHOOSH * 0.7),                         # the collapse
    # S12 Tagline (25.5–28.0): two words, on the beat
    ("pop", 25.62, POP * 1.05),
    ("pop2", 26.18, POP * 1.05),
    # S13 Lockup (28.0–30.0): the mark arrives
    ("sparkle", 28.10, SPARKLE),
    ("chime", 28.20, CHIME),
    ("pop", 28.42, POP * 0.85),                            # wordmark
    ("pop2", 28.98, POP * 0.8),                            # App Store badge
]


def sh(cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def dur_of(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=nw=1:nk=1", path],
        capture_output=True, text=True, check=True,
    )
    return float(out.stdout.strip())


def max_db(path):
    r = subprocess.run(["ffmpeg", "-i", path, "-af", "volumedetect", "-f", "null", "-"],
                       capture_output=True, text=True)
    for ln in r.stderr.splitlines():
        if "max_volume" in ln:
            return float(ln.split("max_volume:")[1].replace("dB", "").strip())
    return -99.0


# ------------------------------------------------------------------ TTS --------
def tts(text, dest_wav):
    """Stream gpt-audio (coral), concatenate base64 PCM16, write a 48k wav."""
    body = json.dumps({
        "model": OR_MODEL,
        "modalities": ["text", "audio"],
        "audio": {"voice": OR_VOICE, "format": "pcm16"},
        "stream": True,
        "messages": [
            {"role": "system", "content": TTS_SYSTEM},
            {"role": "user", "content": text},
        ],
    })
    res = subprocess.run(
        ["curl", "-sS", "-N", "-X", "POST", OR_ENDPOINT,
         "-H", f"Authorization: Bearer {OR_KEY}",
         "-H", "Content-Type: application/json",
         "--data-binary", body],
        capture_output=True, check=True,
    )
    raw = b""
    for line in res.stdout.split(b"\n"):
        line = line.strip()
        if not line.startswith(b"data:"):
            continue
        payload = line[5:].strip()
        if payload == b"[DONE]" or not payload:
            continue
        try:
            obj = json.loads(payload)
        except json.JSONDecodeError:
            continue
        audio = (obj.get("choices", [{}])[0].get("delta", {}) or {}).get("audio") or {}
        if audio.get("data"):
            raw += base64.b64decode(audio["data"])
    if len(raw) < 2000:
        raise RuntimeError(f"gpt-audio returned no audio for {text!r}: {res.stdout[:300]!r}")
    pcm = dest_wav + ".pcm"
    with open(pcm, "wb") as f:
        f.write(raw)
    sh(["ffmpeg", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", pcm,
        "-ar", "48000", "-ac", "2", dest_wav])
    os.remove(pcm)


def _trimmed_duration(path, tmp, tag):
    """Duration with leading/trailing silence removed."""
    dst = os.path.join(tmp, f"probe_{tag}.wav")
    sil = "silenceremove=1:0:-45dB"
    sh(["ffmpeg", "-y", "-i", path, "-af",
        f"{sil},areverse,{sil},areverse", "-ar", "48000", "-ac", "2", dst])
    return dur_of(dst)


def cached_take(text, tmp, tag):
    """Return a cached natural-speed wav for `text`, fetching it once.

    gpt-audio occasionally *answers* the line instead of reading it, despite the
    system prompt — and an answer is always far longer than the script. So each
    take is checked against the duration the words actually warrant, and a take
    that runs long is thrown away and re-requested. Without this a single chatty
    response silently blows out the whole mix.
    """
    os.makedirs(VO_CACHE, exist_ok=True)
    words = max(1, len(text.split()))
    expected = words / 2.6           # a calm read, in seconds
    ceiling = max(2.0, expected * 1.9)

    best, best_dur = None, float("inf")
    for attempt in range(3):
        key = hashlib.md5(f"{OR_MODEL}|{OR_VOICE}|{text}|{attempt}".encode()).hexdigest()[:16]
        wav = os.path.join(VO_CACHE, f"{key}.wav")
        if not os.path.exists(wav) or os.path.getsize(wav) < 2000:
            tts(text, wav)
        d = _trimmed_duration(wav, tmp, f"{tag}_{attempt}")
        if d < best_dur:
            best, best_dur = wav, d
        if d <= ceiling:
            return wav
        print(f"    retake {tag} (attempt {attempt + 1}): {d:.2f}s vs {ceiling:.2f}s ceiling")
    print(f"    WARNING {tag}: no clean take; using the shortest ({best_dur:.2f}s)")
    return best


def build_vo(tmp):
    """Fetch each VO line (cached), trim silence, fit it to its scene window with
    a pitch-preserving atempo capped at MAX_TEMPO. Returns list of (wav, start)."""
    if not OR_KEY:
        raise SystemExit(
            "OPENROUTER_API_KEY is not set. Run:\n"
            '  export OPENROUTER_API_KEY="sk-or-v1-..."\n'
            "  python3 scripts/build_audio.py"
        )

    out = []
    for i, (start, text) in enumerate(VO):
        nxt = VO[i + 1][0] if i + 1 < len(VO) else DUR
        window = nxt - start
        margin = 0.12 if i + 1 < len(VO) else 0.0
        budget = max(0.8, window - margin)

        src = cached_take(text, tmp, f"VO{i}")
        trim = os.path.join(tmp, f"vo{i}_trim.wav")
        sil = "silenceremove=1:0:-45dB"
        sh(["ffmpeg", "-y", "-i", src, "-af",
            f"{sil},areverse,{sil},areverse", "-ar", "48000", "-ac", "2", trim])
        natural = dur_of(trim)
        tempo = min(MAX_TEMPO, natural / budget) if natural > budget else 1.0
        final = natural / tempo
        flag = "  (overflow, capped)" if final > budget + 0.05 else ""
        print(f"  VO{i}: nat {natural:4.2f}s → {final:4.2f}s "
              f"(window {window:4.2f}s, tempo {tempo:.2f}){flag}  {text[:40]}")

        wav = os.path.join(tmp, f"vo{i}.wav")
        af = "loudnorm=I=-16:TP=-1.5:LRA=11"
        if tempo > 1.001:
            af = f"atempo={tempo:.4f},{af}"
        sh(["ffmpeg", "-y", "-i", trim, "-af", af, "-ar", "48000", "-ac", "2", wav])
        out.append((wav, start))
    return out


# ------------------------------------------------------------------ SFX --------
def norm_sfx(tmp, name, target=-3.0):
    """Peak-normalize one SFX file to `target` dBFS, 48k stereo (cached per run)."""
    src = os.path.join(SFX, SND[name])
    dst = os.path.join(tmp, f"sfx_{name}.wav")
    if os.path.exists(dst):
        return dst
    gain = target - max_db(src)
    sh(["ffmpeg", "-y", "-i", src, "-af", f"volume={gain:.2f}dB",
        "-ar", "48000", "-ac", "2", dst])
    return dst


def mix(tmp, vo, dest):
    """Mix the ambient pad + (optional) voiceover + the mapped SFX into one master.

    One continuous file rather than per-scene clips, so there is no seam or
    stutter, and every orientation can share the same track frame-for-frame.
    """
    # Soft ambient pad: pink noise, low-passed, gently swelling — texture only.
    pad = os.path.join(tmp, "pad.wav")
    sh([
        "ffmpeg", "-y",
        "-f", "lavfi", "-i", f"anoisesrc=color=pink:amplitude=0.10:duration={DUR}",
        "-af",
        "lowpass=f=520,highpass=f=90,tremolo=f=0.15:d=0.5,"
        "volume=0.09,afade=t=in:st=0:d=2,afade=t=out:st=%f:d=2" % (DUR - 2),
        "-ar", "48000", "-ac", "2", pad,
    ])

    inputs = ["-f", "lavfi", "-i", f"anullsrc=r=48000:cl=stereo:d={DUR}"]  # 0: base
    inputs += ["-i", pad]  # 1: pad
    filt = []
    labels = ["0:a", "1:a"]
    idx = 2

    for wav, start in vo:
        inputs += ["-i", wav]
        delay = int(start * 1000)
        filt.append(f"[{idx}:a]adelay={delay}|{delay},volume=1.25[v{idx}]")
        labels.append(f"v{idx}")
        idx += 1

    # With no voiceover the SFX carry the whole track, so they come up a little.
    fx_gain = 1.0 if vo else 1.18

    for name, start, vol in FX:
        src = norm_sfx(tmp, name)
        inputs += ["-i", src]
        delay = int(start * 1000)
        filt.append(f"[{idx}:a]adelay={delay}|{delay},volume={vol * fx_gain:.3f}[v{idx}]")
        labels.append(f"v{idx}")
        idx += 1

    mixed = "".join(f"[{l}]" for l in labels)
    filt.append(
        f"{mixed}amix=inputs={len(labels)}:normalize=0:dropout_transition=0,"
        f"alimiter=limit=0.89:level=disabled[out]"
    )

    sh(["ffmpeg", "-y"] + inputs + [
        "-filter_complex", ";".join(filt),
        "-map", "[out]",
        "-t", str(DUR),
        "-ar", "48000", "-ac", "2",
        dest,
    ])
    print("  wrote", dest)


def main():
    with tempfile.TemporaryDirectory() as tmp:
        print(f"Synthesizing voiceover via OpenRouter · {OR_MODEL} · voice '{OR_VOICE}'…")
        vo = build_vo(tmp)
        print("Normalizing + placing the mapped SFX…")
        mix(tmp, vo, MASTER)
        # A typography-only cut, for feeds that autoplay muted or where the
        # brand would rather let the type carry the whole message.
        mix(tmp, [], MASTER_SFX)


if __name__ == "__main__":
    main()
