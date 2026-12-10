#!/usr/bin/env python3
"""Drive CourseSmith for the course from the command line (MCP over HTTP, token in .env).

    python3 course/video/tools/cs.py gen    01-03 01-04      # submit generation (script only) from concept.md / opener.md
    python3 course/video/tools/cs.py fix    01-03            # put our exact words back into every scene
    python3 course/video/tools/cs.py export 01-03            # voice + render (Tej_voice)
    python3 course/video/tools/cs.py run    01-03 01-04 ...  # gen -> fix -> export -> download -> assemble, N at a time

State per lecture: course/production/state/<id>.json (job ids, script id, video url). Safe to re-run: each step is
skipped when its result is already in the state file.

Why `fix` exists: CourseSmith pads or rewrites narration (it once added "structural components collapse without proper
grounding"). The owner wants the human script, word for word. `fix` maps every scene sentence to the closest sentence
of our script, drops sentences that are not ours, puts back ours that went missing, and writes the result.
"""
import json, re, subprocess, sys, time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from voice import MCP  # noqa: E402

ROOT = Path(__file__).resolve().parents[3]
COURSE = ROOT / "course"
STATE = COURSE / "production" / "state"
STATE.mkdir(parents=True, exist_ok=True)
VOICE = "eleven-HRs5R8FwJBHvsw52nKMv"  # ElevenLabs Tej_voice (admin-only in CourseSmith)
IDS = json.loads((COURSE / "production" / "coursesmith.json").read_text())
MUSIC = "warm, light lo-fi electronic bed, soft keys, no vocals, low and unobtrusive under narration"
SFX = "soft subtle whooshes and clicks only when a part appears, nothing cheesy"
GOODBYE = re.compile(r"thanks for watching", re.I)


def state(lid):
    p = STATE / f"{lid}.json"
    return json.loads(p.read_text()) if p.exists() else {}


def save(lid, **kw):
    s = state(lid)
    s.update(kw)
    (STATE / f"{lid}.json").write_text(json.dumps(s, indent=1))
    return s


def lesson_dir(lid):
    return next(COURSE.glob(f"lessons/{lid}-*"))


def source(lid):
    """(kind, header, scenes) from concept.md or opener.md. scenes = [(visual, narration)]."""
    d = lesson_dir(lid)
    kind = "concept" if (d / "concept.md").exists() else "opener"
    text = (d / f"{kind}.md").read_text()
    header = dict(re.findall(r"^(motioncraft_preset|guaranteed_scenes|title):\s*(.+)$", text, re.M))
    scenes = re.findall(r'^\s*\d+\s*\((.+?)\):\s*"(.+)"\s*$', text, re.M)
    if not scenes:
        sys.exit(f"{lid}: no scenes found in {kind}.md (expected lines like: 1 (visual): \"narration\")")
    return kind, header, scenes


def lecture_title(lid):
    s, l = lid.split("-")
    num = f"{int(s)}.{int(l)}"
    for line in (COURSE / "COURSE.md").read_text().splitlines():
        m = re.match(rf"^\| {re.escape(num)} \| (.+?) \|", line)
        if m:
            return num, m.group(1).strip()
    return num, lid


def brief(lid):
    kind, header, scenes = source(lid)
    num, title = lecture_title(lid)
    if kind == "opener":
        role = ("This film is ONLY the opening concept part of the lecture. The coding part is a separate screen recording "
                "joined after it, so do not write any outro, recap or goodbye, and do not show code. The last sentence is the "
                "spoken transition into code.")
    else:
        role = "This film is the whole lecture. Do not add a goodbye line: the closing card says it."
        scenes = [(v, GOODBYE.split(n)[0].strip().rstrip(".") + "." if GOODBYE.search(n) else n) for v, n in scenes]
    lines = [f'Lecture {num} "{title}" in a Udemy course on Mobilewright 1.0.1 (a Playwright-style test framework from '
             'mobile-next that runs the same TypeScript test on iOS and Android). The app under test is "Brew Stop", a '
             f'coffee-ordering app built for the course. {role} Use this narration WORD FOR WORD, one scene per paragraph. '
             'Do not add sentences, facts, tool names, numbers or "welcome back". Big readable text on every visual.', ""]
    # Anything in the file besides the title, the header and the scenes (a code card, a table) is part of the brief:
    # without it CourseSmith invents its own (5.1 once showed a made-up `screen.loadApp()`).
    text = (lesson_dir(lid) / f"{kind}.md").read_text()
    extra = [l for l in text.splitlines() if not l.startswith("# ") and not re.match(r'^\s*\d+\s*\(.+?\):\s*".+"\s*$', l)
             and not re.match(r"^(motioncraft_preset|guaranteed_scenes|title):", l)]
    extra = "\n".join(extra).strip()
    # Code on screen: only the lecture's real code. CourseSmith otherwise invents code from other tools
    # (6.1 showed Playwright's page.goto / CSS selectors; 5.1 showed a made-up screen.loadApp()).
    code = None
    spec_p = ROOT / "course" / "video" / "lectures" / f"{lid}-code" / "spec.json"
    if spec_p.exists():
        cf = json.loads(spec_p.read_text()).get("code_from")
        if cf and (ROOT / cf).exists():
            code = (ROOT / cf).read_text().strip()
    if extra:
        lines += ["Material the scenes refer to. Show it EXACTLY as written, never paraphrased or invented:", extra, ""]
    if kind == "opener":
        # An opener shows no code (the IDE segment does). Leaving the file out also keeps CourseSmith's secrets filter
        # quiet: test files read process.env.BREWSTOP_PASSWORD, and since 2026-12-10 that alone refuses the brief.
        code = None
        lines += ["CODE RULE: this film shows no code at all, not even one line. Draw ideas as diagrams, boards or plain "
                  "words.", ""]
    if code:
        lines += ["CODE RULE: if a scene shows code, it must be an exact excerpt of this file and nothing else:", code, ""]
    lines += ["CODE RULE: never show any other code, method names, selectors or test IDs. No Playwright web code "
              "(page.goto, page.click, CSS selectors), no Selenium, Appium, Cypress, Detox or Maestro syntax. If a scene "
              "would need code that is not given above, draw it without code (a diagram, a board, or plain words).", ""]
    lines += [f'{i} ({v}): "{n}"' for i, (v, n) in enumerate(scenes, 1)]
    return kind, header, "\n".join(lines)


def gen(mcp, lid):
    s = state(lid)
    if s.get("script_id") or s.get("gen_job"):
        return s
    kind, header, text = brief(lid)
    num = lecture_title(lid)[0]
    gs = [g.strip().strip("'\"") for g in header.get("guaranteed_scenes", "").strip().strip("[]").split(",") if g.strip()]
    opts = {"mix_lanes": ["sketch", "motioncraft"], "sketch_style": "whiteboard",
            "motioncraft_preset": header.get("motioncraft_preset", "swiss-poster").strip(), "extended_brief": True,
            "delivery": "human", "tone": "conversational", "research_enabled": False, "background_music_enabled": True,
            "sfx_enabled": True, "music_prompt": MUSIC, "sfx_prompt": SFX}
    # Openers: "short" keeps our words and gives ~1 scene per paragraph. Concept lectures need "precise": "short"
    # squeezed a 3-minute lecture into 3 pictures (2.1). "precise" pads the words, but `fix` puts ours back.
    r = mcp.tool("generate_lecture", {"lesson_id": IDS["lessons"][num], "format_id": "mixed-media-explainer",
                                      "length": "precise" if kind == "concept" else "short", "voice_id": VOICE, "export": False,
                                      "guaranteed_scenes": gs[:4] or None, "instructions": text, "options": opts})
    print(f"{lid}: generating {r['job_id']}", flush=True)
    return save(lid, kind=kind, gen_job=r["job_id"])


def sentences(t):
    return [x.strip() for x in re.split(r"(?<=[.!?])\s+(?=[A-Z\"'])", t.strip()) if x.strip()]


def words(t):
    return set(re.findall(r"[a-z0-9']+", t.lower()))


def fix(mcp, lid):
    s = state(lid)
    if s.get("fixed"):
        return s
    kind, _, scenes = source(lid)
    src = [x for _, n in scenes for x in sentences(n)]
    if kind == "concept":
        src = [x for x in src if not GOODBYE.search(x)]
    script = mcp.tool("get_script", {"script_id": s["script_id"]})
    cs_scenes = [sc for sec in script["sections"] for sc in sec["scenes"]]
    if len(cs_scenes) < 0.6 * len(scenes) and not s.get("regenerated"):
        # Too few pictures for the words: the screen would sit still for a minute or more. Make it again.
        print(f"{lid}: only {len(cs_scenes)} scenes for {len(scenes)} paragraphs: regenerating", flush=True)
        (STATE / f"{lid}.json").write_text(json.dumps({"kind": kind, "regenerated": True}))
        return state(lid)
    # Map each scene sentence to the best of our sentences, keeping order.
    placed, cursor = [], 0
    for sc in cs_scenes:
        mine = []
        for cs_sent in sentences(sc.get("narration", "")):
            cw = words(cs_sent)
            best, score = None, 0.0
            for j in range(cursor, len(src)):
                sw = words(src[j])
                sc_ = len(sw & cw) / max(1, len(sw))
                if sc_ > score:
                    best, score = j, sc_
            if best is not None and score >= 0.6:
                mine.append(best)
                cursor = best + 1
        placed.append(mine)
    # Put back sentences of ours that no scene kept, after their predecessor.
    used = {j for m in placed for j in m}
    for j in range(len(src)):
        if j in used:
            continue
        k = next((i for i, m in reversed(list(enumerate(placed))) if any(x < j for x in m)), 0)
        placed[k] = sorted(placed[k] + [j])
        used.add(j)
    changed = 0
    for sc, m in zip(cs_scenes, placed):
        new = [src[j] for j in m]
        if " ".join(new) == sc.get("narration", "").strip():
            continue
        args = {"script_id": s["script_id"], "scene_id": sc["id"]}
        if sc.get("sentences"):
            n = len(sc["sentences"])
            if len(new) > n:
                new = new[:n - 1] + [" ".join(new[n - 1:])]
            args["sentences"] = [{"index": i, "narration": new[i] if i < len(new) else ""} for i in range(n)]
        else:
            args["narration"] = " ".join(new)
        mcp.tool("edit_scene", args)
        changed += 1
    print(f"{lid}: fixed {changed} of {len(cs_scenes)} scenes", flush=True)
    return save(lid, fixed=True)


def poll(mcp, job):
    return mcp.tool("get_job", {"job_id": job})


def export(mcp, lid):
    s = state(lid)
    if s.get("export_job") or s.get("video_url"):
        return s
    r = mcp.tool("export_video", {"script_id": s["script_id"], "voice_id": VOICE})
    print(f"{lid}: exporting {r['job_id']}", flush=True)
    return save(lid, export_job=r["job_id"])


def audit_ok(lid, url) -> bool:
    """Download the film and refuse it if it shows code that is not Mobilewright (tools/audit_cs.py)."""
    import urllib.request
    film = ROOT / "course" / "video" / "coursesmith" / f"{lid}.mp4"
    if not film.exists() or state(lid).get("film_url") != url:  # a new export must be re-downloaded, not the old film audited
        urllib.request.urlretrieve(url, film)
        save(lid, film_url=url)
    r = subprocess.run(["python3", str(Path(__file__).parent / "audit_cs.py"), lid], capture_output=True, text=True)
    if "WRONG CODE" in r.stdout:
        print(r.stdout.splitlines()[0], flush=True)
        save(lid, wrong_code=True)
        return False
    return True


def assemble(lid):
    s = state(lid)
    if s.get("wrong_code") or not audit_ok(lid, s["video_url"]):
        print(f"{lid}: held back: CourseSmith showed wrong code (see production/audit/{lid}.txt)", flush=True)
        return
    out = ROOT / "course" / "video" / "out" / f"{lid}.mp4"
    if out.exists() and s.get("assembled"):
        return
    cmd = ["python3", str(Path(__file__).parent / "assemble.py"), lid, "--cs", s["video_url"]]
    outd = ROOT / "course" / "video" / "out"
    code = outd / f"{lid}-code.mp4"
    part_b = outd / f"{lid}b-code.mp4"
    if s.get("kind") == "opener" and part_b.exists():  # two IDE segments: first + "b", joined in order
        first = outd / f"{lid}a-code.mp4" if (outd / f"{lid}a-code.mp4").exists() else code
        if first.exists():
            joined = outd / f"_{lid}-ab-code.mp4"
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(first), "-i", str(part_b), "-filter_complex",
                            "[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[v][a]", "-map", "[v]", "-map", "[a]",
                            "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", str(joined)], check=True)
            code = joined
        else:
            code = first
    if s.get("kind") == "opener":
        if not code.exists():
            print(f"{lid}: opener ready; waiting for the IDE segment ({code.name})", flush=True)
            save(lid, opener_ready=True)
            return
        cmd += ["--code", str(code)]
    subprocess.run(cmd, check=True)
    save(lid, assembled=True)


def run(ids, parallel=4):
    mcp = MCP()
    todo = list(ids)
    while todo:
        active = [l for l in todo if state(l).get("gen_job") or state(l).get("export_job")]
        for lid in todo:
            s = state(lid)
            try:
                if not s.get("gen_job") and not s.get("script_id"):
                    if sum(1 for l in todo if state(l).get("gen_job") and not state(l).get("script_id")) < parallel:
                        gen(mcp, lid)
                    continue
                if not s.get("script_id"):
                    j = poll(mcp, s["gen_job"])
                    if j.get("status") == "succeeded":
                        save(lid, script_id=j["script_id"])
                    elif j.get("status") == "failed":
                        print(f"{lid}: generation failed: {j}", flush=True)
                        save(lid, gen_job=None)
                    continue
                if not s.get("fixed"):
                    fix(mcp, lid)
                    continue
                if not s.get("export_job") and not s.get("video_url"):
                    export(mcp, lid)
                    continue
                if not s.get("video_url"):
                    j = poll(mcp, s["export_job"])
                    if j.get("video_url"):
                        save(lid, video_url=j["video_url"], film_url=None)  # same URL path can hold a new film
                    elif j.get("status") == "failed":
                        print(f"{lid}: export failed: {j}", flush=True)
                        save(lid, export_job=None)
                    continue
                assemble(lid)
                todo.remove(lid)
                print(f"{lid}: done ({len(todo)} left)", flush=True)
            except (RuntimeError, subprocess.CalledProcessError, OSError) as e:
                print(f"{lid}: {str(e)[:200]} (will retry)", flush=True)
        if todo:
            time.sleep(30)


if __name__ == "__main__":
    cmd, ids = sys.argv[1], sys.argv[2:]
    if cmd == "run":
        run(ids)
    else:
        m = MCP()
        for lid in ids:
            {"gen": gen, "fix": fix, "export": export}[cmd](m, lid)
