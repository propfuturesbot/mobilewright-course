#!/usr/bin/env python3
"""Turn a lesson folder (course/lessons/<id>-<name>/script.md + test.spec.ts) into a finished video.

    python3 course/video/tools/lecture.py prepare 09-02   # segments + the narration to voice
    python3 course/video/tools/voice_eleven.py 09-02  # narration in Tej_voice (ElevenLabs)
    python3 course/video/tools/lecture.py record 09-02    # both phones, real terminal output
    python3 course/video/tools/lecture.py images 09-02    # title + hook pictures (OpenAI)
    python3 course/video/tools/lecture.py build 09-02     # lecture.json for Remotion
    python3 course/video/tools/lecture.py render 09-02    # out/<id>.mp4 + thumbnail
    python3 course/video/tools/lecture.py all 09-02       # record, images, build, render (after fetch)

Run from the repository root. Needs `source tools/env.sh` (Java, Android, Xcode paths), a booted
iPhone simulator and Android emulator, and OPENAI_API_KEY in .env.
"""
import base64, json, math, os, re, subprocess, sys, time, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
VIDEO = ROOT / "course" / "video"
LESSONS = ROOT / "course" / "lessons"
FETCH_TAKE = Path.home() / "Documents/courseforge-ai/course-factory/recorders/algoviz/fetch_take.py"
VENV_PY = os.environ.get("REDIS_PY", str(Path.home() / ".venvs/course-redis/bin/python"))
FPS, GAP = 30, 0.35
SIM = os.environ.get("IOS_SIM", "booted")

# How code words are SAID. The screen shows the code; the voice must sound natural.
SPOKEN = [
    (r"@mobilewright/test", "at mobilewright slash test"),
    (r"@mobilewright/core", "at mobilewright slash core"),
    (r"\bnpx\b", "N P X"),
    (r"\bgetByTestId\b", "get by test I D"),
    (r"\bgetByText\b", "get by text"),
    (r"\bgetByRole\b", "get by role"),
    (r"\bgetByLabel\b", "get by label"),
    (r"\bgetByPlaceholder\b", "get by placeholder"),
    (r"\btoHaveText\b", "to have text"),
    (r"\btoContainText\b", "to contain text"),
    (r"\btoBeVisible\b", "to be visible"),
    (r"\btoBeHidden\b", "to be hidden"),
    (r"\btoBeEnabled\b", "to be enabled"),
    (r"\btoBeDisabled\b", "to be disabled"),
    (r"\btoBeChecked\b", "to be checked"),
    (r"\btoHaveValue\b", "to have value"),
    (r"\bscrollIntoViewIfNeeded\b", "scroll into view if needed"),
    (r"\blongPress\b", "long press"),
    (r"\bdoubleTap\b", "double tap"),
    (r"\bsetGeolocation\b", "set geolocation"),
    (r"\bopenUrl\b", "open U R L"),
    (r"\bwaitFor\b", "wait for"),
    (r"\bexpect\.poll\b", "expect dot poll"),
    (r"\bmask: true\b", "mask true"),
    (r"--repeat-each=(\d+)", r"repeat each \1"),
    (r"\b10_000\b", "ten thousand"),
    (r"\b(\d+)_000\b", r"\1 thousand"),
    (r"\bID\b", "I D"),
    (r"\bIDs\b", "I Ds"),
    (r"\bCI\b", "C I"),
    (r"\bAPI\b", "A P I"),
    (r"\bURL\b", "U R L"),
    (r"\biOS\b", "iOS"),
]


def speak_code(code: str) -> str:
    """How a piece of inline code is read aloud: `device.getOrientation()` -> "device dot get orientation"."""
    c = code.strip()
    if "/" in c and not c.startswith("@"):
        if c.endswith(".spec.ts"):
            return "the test file"
        if re.match(r"^\w+://", c):  # a deep link: brewstop://cart?add=1 -> "the brewstop cart link"
            return f"the {c.split('://')[0]} {re.split(r'[/?]', c.split('://')[1])[0]} link"
        return c.rstrip("/").split("/")[-1]
    if c.startswith("--"):
        return c[2:].replace("-", " ").replace("=", " ")
    if not re.fullmatch(r"[\w.()\-'\" ,:{}<>=_]+", c):
        return c
    c = re.sub(r"\(\)", "", c)
    c = re.sub(r"(?<=\w)\.(?=\w)", " dot ", c)
    c = re.sub(r"\bId\b|Id\b", " I D", c)
    c = re.sub(r"(?<=[a-z0-9])(?=[A-Z])", " ", c).lower()
    c = c.replace("-", " ").replace("_", " ").replace("{", " ").replace("}", " ")
    c = re.sub(r"\bi d\b", "I D", c)
    return re.sub(r"\s+", " ", c).strip()


def spoken(text: str) -> str:
    # Inside code quotes, flags and dashed IDs are read as words: `menu-search` -> "menu search".
    # Inline code is read the way a person would say it (see speak_code).
    t = re.sub(r"`([^`]*)`", lambda m: speak_code(m.group(1)) if not m.group(1).startswith("@") else m.group(1), text)
    t = t.replace("`", "")
    for a, b in SPOKEN:
        t = re.sub(a, b, t)
    return re.sub(r"\s+", " ", t).strip()


def lesson_dir(lid: str) -> Path:
    hits = sorted(LESSONS.glob(f"{lid}-*"))
    if not hits:
        sys.exit(f"no lesson folder course/lessons/{lid}-*")
    return hits[0]


def work(lid: str) -> Path:
    d = VIDEO / "lectures" / lid
    d.mkdir(parents=True, exist_ok=True)
    return d


def public(lid: str) -> Path:
    d = VIDEO / "public" / lid
    d.mkdir(parents=True, exist_ok=True)
    return d


def sh(cmd, **kw):
    print("$", cmd if isinstance(cmd, str) else " ".join(cmd))
    return subprocess.run(cmd, shell=isinstance(cmd, str), cwd=ROOT, **kw)


# ---------------------------------------------------------------- parse
def parse(lid: str) -> dict:
    d = lesson_dir(lid)
    s = (d / "script.md").read_text()
    head = s.split("## Hook")[0]
    field = lambda name: (re.search(rf"^- \*\*{name}:\*\* (.+)$", head, re.M) or [None, ""])[1].strip()
    title_line = re.match(r"# (\S+) (.+)", s).groups()
    number, title = title_line[0], title_line[1].strip()
    section = field("Section")
    section_label = re.sub(r"^(\d+) ", r"Section \1 · ", section) if section else ""

    def says(block):
        return re.findall(r"^\*\*SAY:\*\* (.+)$", block, re.M)

    hook = says(s.split("## Hook")[1].split("\n## ")[0])
    chunks = []
    for m in re.finditer(r"^## Chunk (\d+):? ?(.*)$", s, re.M):
        body = s[m.end():].split("\n## ")[0]
        code = re.search(r"```(\w*)\n([\s\S]*?)```", body)
        get = lambda tag: (re.search(rf"^\*\*{tag}:\*\* (.+)$", body, re.M) or [None, None])[1]
        chunks.append({
            "n": int(m.group(1)), "title": m.group(2).strip(), "lang": code.group(1) if code else "",
            "code": code.group(2).rstrip("\n") if code else "", "say": get("SAY"), "why": get("WHY"), "method": get("METHOD"),
        })
    slides = []
    for m in re.finditer(r"^## Slide (\d+):? ?(.*)$", s, re.M):
        body = s[m.end():].split("\n## ")[0]
        slides.append({"n": int(m.group(1)), "title": m.group(2).strip(),
                       "image": (re.search(r"^- \*\*Image:\*\* (.+)$", body, re.M) or [None, ""])[1],
                       "say": says(body)})
    run = says(s.split("## Run")[1].split("\n## ")[0]) if "## Run" in s else []
    remember = [l[2:].strip() for l in s.split("## Remember")[1].split("\n## ")[0].splitlines() if l.startswith("- ")]
    exercise = s.split("## Exercise")[1].split("\n## ")[0].strip() if "## Exercise" in s else ""
    breaker = field("Break")  # e.g.  `Hi Demo` → `Hi Tejasvi`
    return {
        "id": lid, "dir": str(d), "number": number, "title": title, "section": section_label,
        "goal": field("Goal"), "analogy": field("Analogy"), "type": field("Type"),
        "hook": hook, "slides": slides, "chunks": chunks, "run": run, "remember": remember, "exercise": exercise,
        "break": breaker, "spec": (d / "test.spec.ts").read_text() if (d / "test.spec.ts").exists() else "",
    }


def segments_of(L: dict) -> list:
    """Every narration clip, in order, with the words to say and what it is for."""
    out = [{"id": "title", "text": f"Lecture {L['number'].replace('.', ' point ')}. {L['title']}."}]
    for i, t in enumerate(L["hook"]):
        out.append({"id": f"hook{i+1}", "text": t})
    for sl in L.get("slides", []):
        for k, t in enumerate(sl["say"]):
            out.append({"id": f"slide{sl['n']}_{k+1}", "text": t, "slide": sl["n"]})
    for c in L["chunks"]:
        for tag in ("say", "why", "method"):
            if c[tag]:
                out.append({"id": f"c{c['n']}_{tag}", "text": c[tag], "chunk": c["n"], "stage": tag})
    for i, t in enumerate(L["run"]):
        out.append({"id": f"run{i+1}", "text": t})
    if L["remember"]:
        out.append({"id": "remember", "text": "Remember this. " + " ".join(L["remember"])})
    if L["exercise"]:
        ex = re.sub(r"```[\s\S]*?```", "", L["exercise"]).strip()
        out.append({"id": "exercise", "text": "Your turn. " + ex})
    for s in out:
        sp = spoken(s["text"])
        s["spoken"] = sp[:1].upper() + sp[1:]  # "tap has..." would be read as a sentence fragment
    return out


# ---------------------------------------------------------------- commands
def cmd_prepare(lid):
    L = parse(lid)
    segs = segments_of(L)
    (work(lid) / "parsed.json").write_text(json.dumps(L, indent=1))
    (work(lid) / "segments.json").write_text(json.dumps(segs, indent=1))
    narr = [s["spoken"] for s in segs]
    (work(lid) / "narration.json").write_text(json.dumps(narr, indent=1))
    words = sum(len(n.split()) for n in narr)
    print(f"{lid}: {len(segs)} clips, {words} words (~{words/150:.1f} min). Voice: {work(lid)/'narration.json'}")


def cmd_fetch(lid, job):
    out = public(lid) / "audio"
    sh([VENV_PY, str(FETCH_TAKE), job, str(out)], check=True)
    (work(lid) / "take.json").write_text((out / "take.json").read_text())


def record_run(spec: Path, out: Path, name: str) -> str:
    """Runs one spec on both phones at once while recording both screens. Returns the terminal text."""
    ios_mp4, and_mp4 = out / f"{name}-ios-raw.mp4", out / f"{name}-android-raw.mp4"
    sh(["adb", "shell", "rm", "-f", "/sdcard/mw.mp4"])
    ios = subprocess.Popen(["xcrun", "simctl", "io", SIM, "recordVideo", "--codec", "h264", "--force", str(ios_mp4)],
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    andr = subprocess.Popen(["adb", "shell", "screenrecord", "--bit-rate", "8000000", "--time-limit", "120", "/sdcard/mw.mp4"])
    time.sleep(2)
    r = sh(["npx", "mobilewright", "test", str(spec.relative_to(ROOT)), "--workers=2", "--reporter", "list"],
           capture_output=True, text=True)
    time.sleep(1.5)
    ios.send_signal(2)
    sh(["adb", "shell", "pkill", "-INT", "screenrecord"])
    andr.wait(timeout=20)
    ios.wait(timeout=20)
    time.sleep(1)
    sh(["adb", "pull", "/sdcard/mw.mp4", str(and_mp4)], capture_output=True)
    for src, dst, scale in ((ios_mp4, out / f"{name}-ios.mp4", "600:-2"), (and_mp4, out / f"{name}-android.mp4", "600:-2")):
        sh(["ffmpeg", "-loglevel", "error", "-y", "-i", str(src), "-vf", f"scale={scale}", "-c:v", "libx264",
            "-pix_fmt", "yuv420p", "-an", str(dst)], check=True)
    (out / f"{name}-terminal.txt").write_text(r.stdout + r.stderr)
    return r.stdout + r.stderr


def terminal_lines(text: str, failing: bool) -> list:
    """Keeps the lines a learner should read: results, expected/received, totals. Strips paths."""
    keep = []
    for raw in text.splitlines():
        l = re.sub(r"course/lessons/[^ ]+?/", "", raw.rstrip())
        if re.search(r"^\s+[✓✘]", l):
            keep.append({"text": "  " + re.sub(r"^\s+[✓✘]\s+\d+\s+", "✓ " if "✓" in l else "✘ ", l).strip(),
                         "tone": "ok" if "✓" in l else "bad"})
        elif "ExpectError" in l and len([k for k in keep if "Expected" in k["text"]]) < 2:
            keep.append({"text": "  " + l.strip().replace("ExpectError: ", ""), "tone": "bad"})
        elif re.match(r"^\s+(Expected|Received): ", l) and not any(k["text"].strip().startswith(l.strip().split(":")[0] + ":") for k in keep):
            keep.append({"text": "  " + l.strip(), "tone": "bad"})  # web-locator expects print Expected:/Received:
        elif re.match(r"^\s+Error: device allocation timed out", l) and not any("allocation" in k["text"] for k in keep):
            keep.append({"text": "  " + l.strip(), "tone": "bad"})
        elif re.match(r"^\s+TypeError: ", l) and not any("TypeError" in k["text"] for k in keep):
            keep.append({"text": "  " + l.strip(), "tone": "bad"})
        elif re.match(r"^\s+\d+ (passed|failed|flaky|skipped)", l):
            keep.append({"text": "  " + l.strip(), "tone": "bad" if "failed" in l else "ok"})
    return [{"text": "$ npx mobilewright test", "tone": "plain"}, {"text": ""}] + keep


def cmd_record(lid):
    L = json.loads((work(lid) / "parsed.json").read_text())
    out = public(lid)
    spec = Path(L["dir"]) / "test.spec.ts"
    if not spec.exists():
        print("concept lesson: nothing to record")
        return
    term = {"pass": terminal_lines(record_run(spec, out, "pass"), False)}
    if L["break"]:
        m = re.match(r"`(.+?)`\s*(?:→|->)\s*`(.+?)`", L["break"])
        broken = Path(L["dir"]) / "zz-broken.spec.ts"
        broken.write_text(spec.read_text().replace(m.group(1), m.group(2)))
        try:
            term["fail"] = terminal_lines(record_run(broken, out, "fail"), True)
        finally:
            broken.unlink()
    # Stills for the code scenes: evenly through the passing Android run.
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                str(out / "pass-android.mp4")], capture_output=True, text=True).stdout or 0)
    n = max(1, len(L["chunks"]))
    for i in range(n):
        t = dur * (0.25 + 0.7 * i / max(1, n - 1)) if n > 1 else dur * 0.5
        sh(["ffmpeg", "-loglevel", "error", "-y", "-i", str(out / "pass-android.mp4"), "-ss", f"{t:.2f}",
            "-frames:v", "1", str(out / f"phone-{i+1}.png")])
    (work(lid) / "terminal.json").write_text(json.dumps(term, indent=1))
    print("recorded:", sorted(p.name for p in out.glob("*.mp4")))


STYLE = ("Warm cinematic editorial illustration, 16:9, cafe-brown and cream palette with a single teal accent, "
         "soft window light, shallow depth of field. No readable text, no letters, no logos, no watermark.")


def openai_image(prompt: str, dest: Path):
    if dest.exists():
        return
    key = os.environ.get("OPENAI_API_KEY") or next((l.split("=", 1)[1].strip() for l in (ROOT / ".env").read_text().splitlines()
                                                    if l.startswith("OPENAI_API_KEY=")), None)
    req = urllib.request.Request("https://api.openai.com/v1/images/generations",
                                 data=json.dumps({"model": "gpt-image-2", "prompt": prompt, "size": "1536x1024",
                                                  "quality": "high", "n": 1}).encode(),
                                 headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"})
    d = json.load(urllib.request.urlopen(req, timeout=300))
    dest.write_bytes(base64.b64decode(d["data"][0]["b64_json"]))
    print("image", dest.name)


def cmd_images(lid):
    L = json.loads((work(lid) / "parsed.json").read_text())
    out = public(lid)
    openai_image(f"Title-card picture for a lecture called '{L['title']}' in a mobile app testing course. The lesson: "
                 f"{L['goal']} Show the idea as a real scene: an iPhone and an Android phone with a coffee-ordering app, "
                 f"plus one object that stands for the idea. Keep the left 40% of the frame dark and calm for a title. {STYLE}",
                 out / "title.png")
    if L["hook"]:
        openai_image(f"Opening scene for a lesson. Show this situation as a single picture: {L['hook'][0]} {STYLE}", out / "hook1.png")
    if L["analogy"]:
        openai_image(f"A picture of this analogy, literal and warm: {L['analogy']} {STYLE}", out / "hook2.png")
    for sl in L.get("slides", []):
        openai_image(f"{sl['image']} {STYLE}", out / f"slide{sl['n']}.png")


def cmd_build(lid):
    L = json.loads((work(lid) / "parsed.json").read_text())
    segs = json.loads((work(lid) / "segments.json").read_text())
    take = json.loads((work(lid) / "take.json").read_text())
    term = json.loads((work(lid) / "terminal.json").read_text()) if (work(lid) / "terminal.json").exists() else {}
    if len(take["scenes"]) != len(segs):
        sys.exit(f"take has {len(take['scenes'])} clips but the lesson has {len(segs)}")
    P = lid + "/"
    spec = L["spec"].rstrip("\n")
    spec_lines = spec.split("\n")
    squash = lambda x: re.sub(r"\s+", " ", x).strip()

    def code_view(c, stage):
        """Where the chunk's code sits in the test file, so the editor can grow line by line."""
        if c["lang"] == "ts" and spec:
            first = squash(c["code"].split("\n")[0])
            start = next((i for i, l in enumerate(spec_lines) if squash(l) == first), None)
            if start is not None:
                end = start + len(c["code"].split("\n"))
                # Show the rest of the test's closing lines once the last chunk lands.
                show = end if end < len(spec_lines) - 1 else len(spec_lines)
                return {"kind": "code", "file": "first.spec.ts" if False else Path(L["dir"]).name + ".spec.ts",
                        "code": spec, "showLines": show, "typeFrom": start if stage == "say" else show,
                        "highlight": [start + 1, end], "stage": stage}
        # Code that is not in the test file (a wrong way, a command, config): show it alone.
        return {"kind": "code", "file": "example", "code": c["code"], "showLines": len(c["code"].split("\n")),
                "typeFrom": 0 if stage == "say" else len(c["code"].split("\n")),
                "highlight": [1, len(c["code"].split("\n"))], "stage": stage, "warn": "wrong way" in (c["title"] or "")}

    chunks = {c["n"]: c for c in L["chunks"]}
    out = []
    for i, s in enumerate(segs):
        sid = s["id"]
        if sid == "title":
            v = {"kind": "title", "number": L["number"], "title": L["title"], "section": L["section"], "image": P + "title.png"}
        elif sid.startswith("hook"):
            k = int(sid[4:])
            img = P + (f"hook{k}.png" if (public(lid) / f"hook{k}.png").exists() else "title.png")
            v = {"kind": "image", "image": img, "kenBurns": "in" if k % 2 else "out"}
        elif "slide" in s:
            v = {"kind": "image", "image": P + f"slide{s['slide']}.png", "caption": next(x["title"] for x in L["slides"] if x["n"] == s["slide"]),
                 "kenBurns": "in" if s["slide"] % 2 else "out"}
        elif "chunk" in s:
            c = chunks[s["chunk"]]
            v = code_view(c, s["stage"])
            phone = public(lid) / f"phone-{list(chunks).index(c['n']) + 1}.png"
            if phone.exists() and c["lang"] == "ts":
                v["phone"] = P + phone.name
            if s["stage"] == "method":
                name = (re.search(r"`([^`]+)`", c["method"]) or [None, c["title"]])[1]
                first = re.split(r"(?<=\.)\s", c["method"].replace("`", ""))[0]
                v["method"] = {"name": name, "text": first}
        elif sid.startswith("run"):
            k = int(sid[3:])
            which = "fail" if (k > 1 and "fail" in term) else "pass"
            v = {"kind": "run", "phones": [{"label": "iPHONE", "video": P + f"{which}-ios.mp4"},
                                           {"label": "ANDROID", "video": P + f"{which}-android.mp4"}],
                 "terminal": term.get(which, [])}
        elif sid == "remember":
            v = {"kind": "remember", "title": "Remember", "points": L["remember"]}
        else:
            code = re.search(r"```\w*\n([\s\S]*?)```", L["exercise"])
            v = {"kind": "exercise", "title": "Your turn", "text": re.sub(r"```[\s\S]*?```", "", L["exercise"]).replace("`", "").strip(),
                 **({"code": code.group(1).rstrip()} if code else {})}
        t = take["scenes"][i]
        words = [{"word": w[0], "start": max(0, w[1]), "end": max(0, w[1])} for w in (t.get("words") or [])]
        out.append({"id": sid, "audio": f"{lid}/audio/s{i:02d}.wav", "duration": t["duration"], "words": words, "view": v})
    print(f"{lid}: {len(out)} segments, {sum(s['duration'] for s in out):.0f} s")
    lec = {"id": lid, "number": L["number"], "title": L["title"], "section": L["section"], "segments": out}
    (work(lid) / "lecture.json").write_text(json.dumps(lec, indent=1))
    cmd_index()


def cmd_index(*_):
    """Every built lecture becomes a Remotion composition."""
    built = sorted(p.parent.name for p in (VIDEO / "lectures").glob("*/lecture.json"))
    lines = ["// Generated by tools/lecture.py build. Do not edit.", "import type { Lecture } from './types';"]
    lines += [f"import l{b.replace('-', '_')} from '../lectures/{b}/lecture.json';" for b in built]
    lines += ["", "export const lectures = [" + ", ".join(f"l{b.replace('-', '_')}" for b in built) + "] as unknown as Lecture[];", ""]
    (VIDEO / "src" / "lectures.ts").write_text("\n".join(lines))


def cmd_render(lid):
    outdir = VIDEO / "out"
    outdir.mkdir(exist_ok=True)
    name = lesson_dir(lid).name
    sh(f"cd course/video && npx remotion render src/index.ts L{lid} out/{name}.mp4 --codec h264 --crf 18 --concurrency 8", check=True)
    sh(f"cd course/video && npx remotion still src/index.ts Thumb{lid} out/{name}-thumbnail.png --frame=59", check=True)
    print("video:", outdir / f"{name}.mp4")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    c, lid, *rest = sys.argv[1:]
    if c == "all":
        for step in (cmd_record, cmd_images, cmd_build, cmd_render):
            step(lid)
    else:
        {"prepare": cmd_prepare, "fetch": cmd_fetch, "record": cmd_record, "images": cmd_images,
         "build": cmd_build, "render": cmd_render, "index": cmd_index}[c](lid, *rest)
