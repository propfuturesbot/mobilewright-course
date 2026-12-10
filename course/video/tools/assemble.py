#!/usr/bin/env python3
"""Join a lecture: CourseSmith part (+ IDE segment) -> out/<id>.mp4, the file uploaded to Udemy.

    python3 course/video/tools/assemble.py 01-03 --cs <video_url or path>            # concept lecture
    python3 course/video/tools/assemble.py 01-01 --cs <url> --code out/01-01-code.mp4 # demo lecture

What it does, every time (the owner's rules in course/production/RECIPE.md):
- Downloads the CourseSmith export to coursesmith/<id>.mp4.
- Cuts CourseSmith's own closing card ("Thank you ... that's a wrap"): the last spoken segment is transcribed with
  whisper and cut only if it is that card, so our own "Thanks for watching, and I'll see you in the next one."
  is the only goodbye.
- Demo lectures: 0.5 s crossfade from the opener into the IDE segment.
- Loudness: both parts to -16 LUFS before joining.
Prints the cut it made; check the contact sheet it writes (out/<id>-sheet.png) before uploading.
"""
import os, shutil, json, re, subprocess, sys, urllib.request
from pathlib import Path

VIDEO = Path(__file__).resolve().parents[1]
WHISPER_MODEL = Path.home() / "Documents/keyframes/models/ggml-small.en.bin"


def run(cmd, **kw):
    return subprocess.run(cmd, check=True, capture_output=True, text=True, **kw)


def dur(p) -> float:
    return float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)]).stdout)


def speech_segments(p, start=0.0):
    """[(start, end)] of speech after `start`, from silencedetect."""
    err = subprocess.run(["ffmpeg", "-ss", str(start), "-i", str(p), "-af", "silencedetect=n=-35dB:d=0.35", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    sil = [(float(a), float(b)) for a, b in re.findall(r"silence_start: ([\d.]+).*?silence_end: ([\d.]+)", err, re.S)]
    total = dur(p) - start
    segs, t = [], 0.0
    for a, b in sil:
        if a > t + 0.15:
            segs.append((start + t, start + a))
        t = b
    if total > t + 0.15:
        segs.append((start + t, start + total))
    return segs


def transcribe(p, a, b) -> str:
    wav = VIDEO / "out" / f"_seg-{os.getpid()}.wav"
    run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{a}", "-to", f"{b}", "-i", str(p), "-ac", "1", "-ar", "16000", str(wav)])
    out = subprocess.run(["whisper-cli", "-m", str(WHISPER_MODEL), "-f", str(wav), "-nt", "-np"], capture_output=True, text=True).stdout
    wav.unlink(missing_ok=True)
    return " ".join(out.split()).lower()


def words_tail(p, start):
    """[(t, word)] for the audio after `start`, from whisper's word-level timestamps."""
    wav = VIDEO / "out" / f"_tail-{os.getpid()}.wav"
    run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{start}", "-i", str(p), "-ac", "1", "-ar", "16000", str(wav)])
    out = subprocess.run(["whisper-cli", "-m", str(WHISPER_MODEL), "-f", str(wav), "-ml", "1", "-sow", "-np"],
                         capture_output=True, text=True).stdout
    wav.unlink(missing_ok=True)
    res = []
    for m in re.finditer(r"\[(\d+):(\d+):([\d.]+) --> [^\]]+\]\s+(\S+)", out):
        res.append((start + int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3]), re.sub(r"[^a-z']", "", m[4].lower())))
    return res


def cut_before_wrap(p) -> float | None:
    """Start of CourseSmith's 'And that's a wrap ...' (it can run straight on from our last sentence)."""
    d = dur(p)
    ws = words_tail(p, max(0.0, d - 25))
    for i in range(len(ws) - 2):
        if ws[i][1] in ("thats", "that's") and ws[i + 1][1] == "a" and ws[i + 2][1] == "wrap":
            k = i - 1 if i and ws[i - 1][1] == "and" else i
            return ws[k][0] - 0.05
    return None


def find_cut(p, keep_outro=False) -> float:
    """Demo openers: drop CourseSmith's closing card (the IDE segment says goodbye). Concept lectures keep it:
    it already says "Thanks for watching, and I'll see you in the next one." (owner rule: never say it twice)."""
    d = dur(p)
    segs = speech_segments(p, max(0.0, d - 25))
    if not segs:
        return d
    # Group speech separated by < 0.9 s into utterances.
    utts = [list(segs[0])]
    for a, b in segs[1:]:
        if a - utts[-1][1] < 0.9:
            utts[-1][1] = b
        else:
            utts.append([a, b])
    last = utts[-1]
    text = transcribe(p, last[0], last[1])
    print(f"  last utterance {last[0]:.1f}-{last[1]:.1f}s: {text!r}")
    if keep_outro:
        if text.count("see you in the next one") != 1:
            print("  WARNING: the closing line is missing or doubled: check the last scene's narration")
        return min(d, last[1] + 1.5)
    exact = cut_before_wrap(p)
    if exact:
        print(f"  cutting CourseSmith's closing card at {exact:.2f}s (word-level), of {d:.1f}s")
        return exact
    if re.search(r"wrap|thank you|that's it for this", text) and len(utts) > 1:
        cut = min(utts[-2][1] + 0.7, last[0] - 0.1)
        print(f"  cutting CourseSmith's closing card at {cut:.2f}s (of {d:.1f}s)")
        return cut
    return min(d, last[1] + 1.2)


def norm(src, dst, extra_v=""):
    vf = f"fps=30,scale=1920:1080,setsar=1{extra_v}"
    run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(src), "-vf", vf, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
         "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", str(dst)])


def sheet(p, out):
    d = dur(p)
    tmp = VIDEO / "out" / f"_sheet-{os.getpid()}"
    tmp.mkdir(exist_ok=True)
    for f in tmp.glob("*.png"):
        f.unlink()
    n = 24
    for i in range(n):
        run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{d * (i + 0.5) / n:.2f}", "-i", str(p), "-frames:v", "1", "-vf", "scale=320:-1", str(tmp / f"{i:02d}.png")])
    run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(tmp / "%02d.png"), "-vf", "tile=6x4", str(out)])
    shutil.rmtree(tmp, ignore_errors=True)


def main():
    lid = sys.argv[1]
    args = dict(zip(sys.argv[2::2], sys.argv[3::2]))
    cs_dir = VIDEO / "coursesmith"
    cs_dir.mkdir(exist_ok=True)
    cs = Path(args["--cs"]) if not args["--cs"].startswith("http") else cs_dir / f"{lid}.mp4"
    if args["--cs"].startswith("http"):
        urllib.request.urlretrieve(args["--cs"], cs)
    out = VIDEO / "out"
    cut = find_cut(cs, keep_outro="--code" not in args)
    a = out / f"_{lid}-a.mp4"
    run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(cs), "-t", f"{cut:.3f}", "-af", f"afade=t=out:st={max(0, cut - 0.5):.3f}:d=0.5",
         "-c:v", "libx264", "-crf", "16", "-c:a", "aac", "-b:a", "192k", str(out / f"_{lid}-cut.mp4")])
    norm(out / f"_{lid}-cut.mp4", a)
    final = out / f"{lid}.mp4"
    if "--code" in args:
        b = out / f"_{lid}-b.mp4"
        norm(VIDEO / args["--code"] if not Path(args["--code"]).is_absolute() else Path(args["--code"]), b)
        da = dur(a)
        run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(a), "-i", str(b), "-filter_complex",
             f"[0:v][1:v]xfade=transition=fade:duration=0.5:offset={da - 0.5:.3f}[v];[0:a][1:a]acrossfade=d=0.5[au]",
             "-map", "[v]", "-map", "[au]", "-c:v", "libx264", "-crf", "19", "-preset", "medium", "-pix_fmt", "yuv420p",
             "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(final)])
        b.unlink()
    else:
        run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(a), "-c", "copy", "-movflags", "+faststart", str(final)])
    for f in (a, out / f"_{lid}-cut.mp4"):
        f.unlink(missing_ok=True)
    sheet(final, out / f"{lid}-sheet.png")
    print(f"{lid}: {final} ({dur(final):.0f} s, {final.stat().st_size / 1e6:.1f} MB); sheet {out / f'{lid}-sheet.png'}")


if __name__ == "__main__":
    main()
