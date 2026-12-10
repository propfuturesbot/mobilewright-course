#!/usr/bin/env python3
"""Voice lectures with the owner's ElevenLabs voice "Tej_voice".

    python3 course/video/tools/voice_eleven.py voices            # list the account's voices (checks the key)
    python3 course/video/tools/voice_eleven.py sample            # a short sample, for listening
    python3 course/video/tools/voice_eleven.py 06-02-code ...    # voice lectures (needs lectures/<id>/narration.json)

Needs ELEVENLABS_API_KEY in the repository's .env (git-ignored), and either the key's voices_read
permission or ELEVENLABS_VOICE_ID (the ID shown in ElevenLabs > Voices > Tej_voice).

Each clip is one request, so nothing is cut out of a longer take (cutting a take at pauses can leave half a
breath at a clip's edge). Word timings come from ElevenLabs' character alignment. Loudness is set with a
single linear gain to -16 LUFS: no compressor, so quiet breaths between words are NOT pushed up.
Writes public/<id>/audio/sNN.wav and lectures/<id>/take.json, the files the video builders read.
This is the course's narration voice (chosen 2026-12-09); tools/voice.py (CourseSmith) is kept only as a fallback.
"""
import base64, json, re, subprocess, sys, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
VIDEO = ROOT / "course" / "video"
ENV = dict(l.split("=", 1) for l in (ROOT / ".env").read_text().splitlines() if "=" in l and not l.startswith("#"))
KEY = ENV.get("ELEVENLABS_API_KEY", "").strip()
VOICE_NAME = "Tej_voice"
MODEL = ENV.get("ELEVENLABS_MODEL", "eleven_multilingual_v2").strip()
# Steady narration: higher stability = fewer surprises (sighs, odd emphasis); style 0 = no acting.
SETTINGS = {"stability": 0.6, "similarity_boost": 0.8, "style": 0.0, "use_speaker_boost": True, "speed": 0.95}


def api(path, body=None, method=None):
    if not KEY:
        sys.exit("ELEVENLABS_API_KEY is missing from .env")
    req = urllib.request.Request(f"https://api.elevenlabs.io{path}", method=method or ("POST" if body else "GET"),
                                 data=json.dumps(body).encode() if body is not None else None,
                                 headers={"xi-api-key": KEY, "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=300) as r:
        return json.loads(r.read())


def voice_id():
    # A key without the "voices_read" permission cannot look the voice up by name: give its ID instead.
    if ENV.get("ELEVENLABS_VOICE_ID", "").strip():
        return ENV["ELEVENLABS_VOICE_ID"].strip()
    voices = api("/v1/voices")["voices"]
    hit = [v for v in voices if v["name"].strip().lower() == VOICE_NAME.lower()]
    if not hit:
        sys.exit(f'No voice named "{VOICE_NAME}". Voices on this account: {", ".join(v["name"] for v in voices)}')
    return hit[0]["voice_id"]


def words_from_alignment(al):
    """Character alignment -> [[word, start_seconds], ...] (the shape the video builder reads)."""
    words, cur, start = [], "", None
    for ch, t in zip(al["characters"], al["character_start_times_seconds"]):
        if re.match(r"[\w'’]", ch):
            if not cur:
                start = t
            cur += ch
        elif cur:
            words.append([cur.lower(), round(start, 3)])
            cur = ""
    if cur:
        words.append([cur.lower(), round(start, 3)])
    return words


def level(src: Path, dst: Path):
    """One linear gain to -16 LUFS (measure, then apply). No dynamic compression."""
    m = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(src), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json",
                        "-f", "null", "-"], capture_output=True, text=True).stderr
    j = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
    af = ("loudnorm=I=-16:TP=-1.5:LRA=11:linear=true:"
          f"measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(src), "-af", af, "-ar", "48000", "-ac", "1", str(dst)], check=True)


def say(vid, text, mp3: Path, prev=None, nxt=None):
    body = {"text": text, "model_id": MODEL, "voice_settings": SETTINGS}
    # Neighbouring lines let the model keep the same tone from clip to clip.
    if prev:
        body["previous_text"] = prev
    if nxt:
        body["next_text"] = nxt
    r = api(f"/v1/text-to-speech/{vid}/with-timestamps?output_format=mp3_44100_192", body)
    mp3.write_bytes(base64.b64decode(r["audio_base64"]))
    return words_from_alignment(r.get("normalized_alignment") or r["alignment"])


def lecture(vid, lid):
    narr = json.loads((VIDEO / "lectures" / lid / "narration.json").read_text())
    out = VIDEO / "public" / lid / "audio"
    out.mkdir(parents=True, exist_ok=True)
    scenes = []
    for i, text in enumerate(narr):
        mp3, wav = out / f"s{i:02d}.mp3", out / f"s{i:02d}.wav"
        words = say(vid, text, mp3, narr[i - 1] if i else None, narr[i + 1] if i + 1 < len(narr) else None)
        level(mp3, wav)
        d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(wav)],
                                 capture_output=True, text=True).stdout)
        scenes.append({"duration": round(d, 3), "words": words})
        print(f"{lid} s{i:02d} {d:6.2f}s", flush=True)
    (VIDEO / "lectures" / lid / "take.json").write_text(json.dumps({"voice": VOICE_NAME, "model": MODEL, "scenes": scenes}, indent=1))
    print(f"{lid}: {sum(s['duration'] for s in scenes):.0f} s in {VOICE_NAME}")


SAMPLE = [
    "Every morning, someone on your team opens the app, types an email, types a password, taps Sign in, and checks that the menu shows up. It takes a minute. It is boring. And one day they will forget.",
    "Tap waits by itself until the button is visible, switched on and still. That is why there is no sleep anywhere in this file.",
    "Now let's break it on purpose. I change the expected name to Tejasvi, and run again. Red. That's a test doing its job.",
]

if __name__ == "__main__":
    if not sys.argv[1:]:
        sys.exit(__doc__)
    if sys.argv[1] == "voices":
        for v in api("/v1/voices")["voices"]:
            print(v["voice_id"], v["name"], v.get("category", ""))
    elif sys.argv[1] == "sample":
        vid = voice_id()
        d = VIDEO / "out" / "voice-sample"
        d.mkdir(parents=True, exist_ok=True)
        parts = []
        for i, t in enumerate(SAMPLE):
            mp3 = d / f"part{i}.mp3"
            say(vid, t, mp3, SAMPLE[i - 1] if i else None, SAMPLE[i + 1] if i + 1 < len(SAMPLE) else None)
            level(mp3, d / f"part{i}.wav")
            parts.append(d / f"part{i}.wav")
        lst = d / "list.txt"
        lst.write_text("".join(f"file '{p}'\n" for p in parts))
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-c:a", "libmp3lame", "-b:a", "192k",
                        str(d.parent / "voice-sample-tej-elevenlabs.mp3")], check=True)
        print("sample:", d.parent / "voice-sample-tej-elevenlabs.mp3")
    else:
        vid = voice_id()
        for lid in sys.argv[1:]:
            lecture(vid, lid)
