#!/usr/bin/env python3
"""The device lane: record every run a lecture's IDE segment shows, one lecture at a time (spec.json "recordings").

    source tools/env.sh && python3 course/video/tools/record.py 06-03 06-04 ...

For each lecture with course/video/lectures/<id>-code/spec.json:
- runs the lesson's spec on the iPhone simulator and the Android emulator together, recording both screens
  ("pass"); if the spec has an `edit` step, runs the edited copy too ("fail");
- trims each clip from the moment Brew Stop appears to the end, holding the last frame;
- writes the stills the spec names (login-like names = first app frame, anything else = last frame);
- replaces the spec's terminal text with the real output (paths shortened to the file name shown in the IDE).
Only ONE lane may run this at a time: two `mobilewright test` processes break each other (WebSocket 1006).
"""
import json, re, subprocess, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import lecture as L  # noqa: E402  (record_run, terminal_lines)

VIDEO = L.VIDEO
APP_BG = (241, 236, 232)  # Brew Stop's cream background


def dur(p):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)],
                         capture_output=True, text=True).stdout.strip()
    try:
        return float(out)
    except ValueError:  # a broken recording: treat as empty instead of stopping the whole lane
        return 0.0


def first_app_frame(p) -> float:
    """When Brew Stop's fresh launch is on screen. Each run first leaves the previous run's screen through the home
    screen (dark) and a launch splash (pure white). Brew Stop's own background is cream: warmer red than blue. So the
    launch is the first frame after the LAST dark frame whose body is cream, not white."""
    import statistics
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(p), "-vf", "fps=4,scale=16:32", "-f", "rawvideo",
                          "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
    n = 16 * 32 * 3
    frames = [raw[k * n:(k + 1) * n] for k in range(len(raw) // n)]
    lum = lambda f: statistics.mean(f[i] * 0.3 + f[i + 1] * 0.59 + f[i + 2] * 0.11 for i in range(0, len(f), 3))
    warm = lambda f: statistics.mean(f[i] - f[i + 2] for i in range(4 * 16 * 3, len(f), 3))  # skip the status bar rows
    dark = [k for k, f in enumerate(frames) if lum(f) < 150]
    first = dark[-1] + 1 if dark else 0
    for k in range(first, len(frames)):
        if warm(frames[k]) > 4:
            return max(0.0, k / 4 - 0.25)
    return first / 4


def last_frame_time(src: Path) -> float:
    out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "frame=pts_time",
                          "-of", "csv=p=0", str(src)], capture_output=True, text=True).stdout.split()
    return max((float(t) for t in out if t.replace(".", "", 1).isdigit()), default=0.0)


def trim(src: Path, dst: Path) -> float:
    # Android's screenrecord only writes a frame when the screen changes, so the app can be "found" after the
    # last real frame (the dark home screen at the end); seeking there gives an empty clip (no video stream).
    start, last = first_app_frame(src), last_frame_time(src)
    if start >= last - 0.05:  # the only "dark" frame found was the home screen after the run: keep the whole run
        start = 0.0
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{start:.2f}", "-i", str(src), "-vf",
                    "tpad=stop_mode=clone:stop_duration=60", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-an", str(dst)], check=True)
    return start


def still(src: Path, t: float, dst: Path):
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{t:.2f}", "-i", str(src), "-frames:v", "1", str(dst)], check=True)
    if not dst.exists():  # seeking near the end can land past the last frame: take the last frame instead
        last_frame(src, dst)


def last_frame(src: Path, dst: Path):
    # Screen recordings only write a frame when the screen changes, so the last frame can be seconds before the end:
    # decode everything and keep the last frame that exists.
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(src), "-update", "1", "-q:v", "2", str(dst)], check=True)


def fill_stills(lid: str):
    """Make every still the spec names: login-like names = first app frame of the passing run, others = its last frame."""
    out = VIDEO / "public" / lid
    spec = json.loads((VIDEO / "lectures" / f"{lid}-code" / "spec.json").read_text())
    for plat in ("ios", "android"):
        runs = sorted(out.glob(f"pass-{plat}.mp4")) or sorted(out.glob(f"*-{plat}.mp4"))
        if runs and not (out / f"{plat}-end.png").exists():
            last_frame(runs[0], out / f"{plat}-end.png")
    wanted = {p["src"] for s in [spec] + spec["steps"] for p in (s.get("phones") or []) if p.get("src")}
    missing = []
    for src in sorted(wanted):
        dst = VIDEO / "public" / src
        if dst.exists():
            continue
        plat = "ios" if "/ios" in src else "android" if "/android" in src else None
        base = out / (f"{plat}-login.png" if re.search(r"login|start|empty|open", src) else f"{plat}-end.png") if plat else None
        if base and base.exists():
            dst.write_bytes(base.read_bytes())
        else:
            missing.append(src)
    print(f"{lid}: stills ok" + (f"; MISSING (capture by hand): {', '.join(missing)}" if missing else ""))


def record_cmd(cmd: str, out: Path, name: str, platforms, timeout: int = 600, cwd: Path = None) -> tuple:
    """Runs one command while recording the chosen phone screens. Returns (exit code, output)."""
    import time
    procs = {}
    if "android" in platforms:
        L.sh(["adb", "shell", "rm", "-f", "/sdcard/mw.mp4"])
        procs["android"] = subprocess.Popen(["adb", "shell", "screenrecord", "--bit-rate", "8000000", "--time-limit", "170", "/sdcard/mw.mp4"])
    if "ios" in platforms:
        procs["ios"] = subprocess.Popen(["xcrun", "simctl", "io", L.SIM, "recordVideo", "--codec", "h264", "--force", str(out / f"{name}-ios-raw.mp4")],
                                        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if procs:
        time.sleep(2)
    import os
    env = {**os.environ, "PW_TEST_HTML_REPORT_OPEN": "never"}  # a failing run must never wait on a report server
    try:
        r = subprocess.run(cmd, shell=True, cwd=cwd or L.ROOT, capture_output=True, text=True, env=env, timeout=timeout)
    except subprocess.TimeoutExpired as e:
        r = subprocess.CompletedProcess(cmd, 124, (e.stdout or b"").decode() if isinstance(e.stdout, bytes) else (e.stdout or ""),
                                        f"TIMED OUT after {timeout} s")
    if procs:
        time.sleep(1.5)
    if "ios" in procs:
        procs["ios"].send_signal(2)
    if "android" in procs:
        L.sh(["adb", "shell", "pkill", "-INT", "screenrecord"])
    for p in procs.values():
        p.wait(timeout=30)
    if "android" in procs:
        time.sleep(1)
        L.sh(["adb", "pull", "/sdcard/mw.mp4", str(out / f"{name}-android-raw.mp4")], capture_output=True)
    for plat in procs:
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(out / f"{name}-{plat}-raw.mp4"), "-vf", "scale=600:-2",
                        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-an", str(out / f"{name}-{plat}.mp4")], check=True)
    return r.returncode, r.stdout + r.stderr


def agent_lines(stream: Path, limit: int = 9) -> list:
    """Condense a real `claude -p --output-format stream-json` session into terminal lines (what it actually did)."""
    lines = []
    for raw in stream.read_text().splitlines():
        try:
            e = json.loads(raw)
        except json.JSONDecodeError:
            continue
        if e.get("type") != "assistant":
            continue
        for c in e["message"]["content"]:
            if c.get("type") != "tool_use":
                continue
            name, inp = c["name"].replace("mcp__mobile-mcp__", ""), c.get("input", {})
            inp = json.loads(re.sub(re.escape(str(L.ROOT.parent)) + r"/mw-scratch/[^/\"]+/", "", json.dumps(inp).replace(str(L.ROOT) + "/", "")))
            if name in ("ToolSearch",):
                continue
            if name == "Bash":
                lines.append({"text": f"● Bash {inp.get('description') or inp.get('command', '')}"[:80]})
                continue
            if "steps" in inp:
                short = {"click_on_screen_at_coordinates": "tap", "type_keys": "type", "list_elements_on_screen": "read elements",
                         "launch_app": "launch app", "swipe_on_screen": "swipe", "press_button": "press"}
                steps = [short.get(st["name"].replace("mobile_", ""), st["name"].replace("mobile_", ""))
                         + (f" {st.get('arguments', {}).get('text')}" if st["name"].endswith("type_keys") and "password" not in str(st).lower() else "")
                         for st in inp["steps"] if st["name"] not in ("delay", "mobile_delay")]
                lines.append({"text": "● " + " · ".join(steps)[:80]})
            elif name in ("Write", "Edit"):
                lines.append({"text": f"● {name} {Path(inp.get('file_path', '')).name}", "tone": "ok"})
            elif name in ("Read", "Grep", "Glob"):
                lines.append({"text": f"● {name} {str(inp.get('file_path') or inp.get('pattern') or '')[-50:]}"})
            else:
                arg = " ".join(f"{v}" for k, v in inp.items() if k not in ("device", "format") and isinstance(v, (str, int)))
                lines.append({"text": f"● {name} {arg}"[:80]})
    res = [json.loads(l) for l in stream.read_text().splitlines() if '"type":"result"' in l.replace(" ", "")]
    if res:
        r = res[-1]
        lines.append({"text": f"  {r.get('num_turns', '?')} turns · {r.get('duration_ms', 0) / 1000:.0f} s · ${r.get('total_cost_usd', 0):.2f}", "tone": "ok"})
    root = str(L.ROOT) + "/"  # never show the owner's machine paths to students
    for l in lines:
        l["text"] = re.sub(re.escape(str(L.ROOT.parent)) + r"/mw-scratch/[^/ ]+/", "", l["text"])
        l["text"] = l["text"].replace(root, "").replace(str(Path.home()), "~")
    if len(lines) > limit:  # keep the start and the end, which are what the narration talks about
        lines = lines[:limit - 3] + [{"text": f"  … {len(lines) - limit + 1} more steps"}] + lines[-2:]
    return lines


def run_dir(rc: dict) -> Path:
    """Where a recording runs: the repo root, or a scratch copy / worktree named by "cwd" (relative to the repo)."""
    return (L.ROOT / rc["cwd"]).resolve() if rc.get("cwd") else L.ROOT


def collect(rc: dict):
    """Copy files the session wrote in its scratch copy back into the course repo ("collect": {src: dst})."""
    import shutil
    for src, dst in (rc.get("collect") or {}).items():
        s, d = run_dir(rc) / src, L.ROOT / dst
        if s.exists():
            d.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(s, d)


def record_agent(rc: dict, out: Path, name: str) -> tuple:
    """Runs a real Claude Code session while recording the Android screen (no time limit, via the emulator)."""
    import os, shlex, time
    webm = out / f"{name}-android-raw.webm"
    stream = out / f"{name}-stream.jsonl"
    rec = "android" in rc.get("platforms", ["android"])
    if rec:
        L.sh(["adb", "shell", "pm", "clear", L.BUNDLE if hasattr(L, "BUNDLE") else "com.mwcourse.brewstop"], capture_output=True)
        # `monkey -p ... LAUNCHER 1` left the home screen up on the API 36 emulator: start the activity by name.
        L.sh(["adb", "shell", "am", "start", "-W", "-n", "com.mwcourse.brewstop/.MainActivity"], capture_output=True)
        time.sleep(4)
        L.sh(["adb", "emu", "screenrecord", "start", "--time-limit", "1200", str(webm)], capture_output=True)
    tools = rc.get("allowedTools", ["mcp__mobile-mcp__*", "Read", "Write"])
    cmd = (["claude", "-p", rc["prompt"], "--mcp-config", ".mcp.json", "--allowedTools", *tools,
            "--output-format", "stream-json", "--verbose"])
    if rc.get("clean", True):
        # A clean session: only this project's settings and the .mcp.json servers. Without this, the recording Mac's
        # user-level CLAUDE.md, permission rules and personal MCP servers leaked into sessions (seen 2026-12-10).
        cmd += ["--setting-sources", "project", "--strict-mcp-config"]
    with open(stream, "w") as fh:
        r = subprocess.run(cmd, cwd=run_dir(rc), stdout=fh, stderr=subprocess.PIPE, text=True, timeout=rc.get("timeout", 1500))
    if rec:
        L.sh(["adb", "emu", "screenrecord", "stop"], capture_output=True)
        time.sleep(2)
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(webm), "-vf", "setpts=PTS/1.4,scale=600:-2,fps=30",
                        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-an", str(out / f"{name}-android.mp4")], check=True)
    # Free the phone for the next run: Mobile MCP leaves a mobilecli daemon behind that blocks device allocation.
    subprocess.run("pkill -f mobilecli-darwin; pkill -f mobile-mcp", shell=True)
    time.sleep(2)
    ok = r.returncode == 0 and (not rc.get("writes") or (run_dir(rc) / rc["writes"]).exists())
    return (0 if ok else 1), stream


def plain_lines(text: str, shown_cmd: str, limit: int = 9) -> list:
    keep = [l.rstrip() for l in text.splitlines() if l.strip() and not l.startswith("npm ") and "ExperimentalWarning" not in l]
    import textwrap
    out = []
    for l in keep:
        tone = "bad" if re.search(r"error|Error|✘|failed", l) else None
        for k, part in enumerate(textwrap.wrap(l, 84, subsequent_indent="  ") or [""]):
            out.append({"text": part, **({"tone": tone} if tone else {})})
    return [{"text": f"$ {shown_cmd}", "tone": "plain"}] + out[:limit]


def lecture(lid: str):
    work = VIDEO / "lectures" / f"{lid}-code"
    spec = json.loads((work / "spec.json").read_text())
    recs = spec.get("recordings")
    if not recs:
        print(f"{lid}: no recordings block: nothing recorded")
        return
    lesson = L.ROOT / spec["code_from"]
    out = L.public(lid)
    shown = spec["file"]
    devs = subprocess.run("npx mobilewright devices", shell=True, cwd=L.ROOT, capture_output=True, text=True).stdout
    if not (re.search(r"android\s+emulator\s+online", devs) and re.search(r"ios\s+simulator\s+online", devs)):
        sys.exit(f"{lid}: both phones must be online before recording:\n{devs}")
    report = []
    for name, rc in recs.items():
        if rc.get("cmd") == "MANUAL":
            report.append(f"{name}: MANUAL ({rc.get('what', '')[:60]})")
            continue
        if rc.get("cmd") == "AGENT":
            code, stream = record_agent(rc, out, name)
            collect(rc)
            prompt = rc["prompt"]
            import textwrap
            spec.setdefault("terminal", {})[f"{name}"] = agent_lines(stream)
            spec["terminal"].setdefault(f"{name}-prompt", [{"text": "$ claude", "tone": "plain"}] +
                                        [{"text": ("> " if i == 0 else "  ") + t} for i, t in enumerate(textwrap.wrap(prompt, 56)[:7])])
            plats = rc.get("platforms", ["android"])
            if plats:
                trim_from = 0.0
                subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(out / f"{name}-android.mp4"), "-vf", "tpad=stop_mode=clone:stop_duration=60",
                                "-c:v", "libx264", "-pix_fmt", "yuv420p", "-an", str(out / f"{name}-android-t.mp4")], check=True)
                spec.setdefault("videos", {})[name] = [{"label": "ANDROID", "video": f"{lid}/{name}-android-t.mp4"}]
            report.append(f"{name}: AGENT {'OK' if code == 0 else 'DID NOT FINISH THE TASK'}")
            continue
        target = lesson
        original = None
        if rc.get("edit"):
            src = lesson.read_text()
            if rc["edit"][0] not in src:
                report.append(f"{name}: EDIT TEXT NOT FOUND")
                continue
            if "{spec}" in rc["cmd"]:
                target = lesson.with_name("zz-broken" + "".join(lesson.suffixes))
                target.write_text(src.replace(*rc["edit"]))
            else:
                # The command runs a whole folder: a broken copy would run next to the original. Edit in place.
                original = src
                lesson.write_text(src.replace(*rc["edit"]))
        cmd = rc["cmd"].replace("{spec}", str(target.relative_to(L.ROOT)))
        plats = rc.get("platforms", ["ios", "android"])
        if "mobilewright test" in cmd and "--workers" not in cmd and "--list" not in cmd and "--project" not in cmd:
            # Both phones at once. Also REQUIRED in 1.0.1: with one worker, the second platform's device is never
            # allocated and the run hangs (docs/VERIFIED.md, known issue 10).
            cmd = cmd.replace("mobilewright test", "mobilewright test --workers=2", 1)
        try:
            code, text = record_cmd(cmd, out, name, plats, rc.get("timeout", 600), run_dir(rc))
            collect(rc)
        finally:
            if target != lesson:
                target.unlink()
            if original is not None:
                lesson.write_text(original)
        # A demo of the allocation timeout itself (11.7) expects this text: only a run meant to pass stops the lane.
        if ("allocation timed out" in text or "No devices" in text) and rc.get("expect", "pass") == "pass":
            sys.exit(f"{lid}/{name}: a phone could not be allocated. Stopping the lane: fix the devices, then re-run from {lid}.")
        ok = (code == 0) == (rc.get("expect", "pass") == "pass")
        # Never show the owner's machine paths to students: make every path relative, then show just the file name.
        text = re.sub(re.escape(str(L.ROOT.parent)) + r"/mw-scratch/[^/ ]+/", "", text)
        text = text.replace(str(L.ROOT) + "/", "").replace(str(Path.home()), "~")
        text = re.sub(r"(course/lessons/[^ ]+/)?zz-broken", lesson.stem.split(".")[0], text)
        text = re.sub(r"course/lessons/[\w.-]+/", "", text)
        text = re.sub(r"course/lessons/[^ :]+/(" + re.escape(lesson.name) + ")", shown, text).replace(lesson.name, shown)
        shown_cmd = rc.get("show", rc["cmd"]).replace("{spec}", shown).replace("npx mobilewright test " + shown, "npx mobilewright test").strip()
        echo = "echo $?" in shown_cmd
        if echo:  # the `echo $?` line goes last, where a terminal shows it (stdout and stderr are captured apart)
            text = re.sub(r"(?m)^\d+\n?\Z|^\d+\n", "", text, count=1)
        if "mobilewright test" in cmd and "--list" not in cmd:
            lines = L.terminal_lines(text, code != 0)
            lines[0]["text"] = f"$ {shown_cmd}"
            if not any(l["text"].strip() for l in lines[1:]):  # stopped before any test ran: show its message
                lines = plain_lines(text, shown_cmd)
        else:
            lines = plain_lines(text, shown_cmd)
        if echo:
            lines.append({"text": str(code), "tone": "ok" if code == 0 else "bad"})
        spec.setdefault("terminal", {})[name] = lines
        for plat in plats:
            raw = out / f"{name}-{plat}.mp4"
            start = trim(raw, out / f"{name}-{plat}-t.mp4")
            if not (out / f"{plat}-login.png").exists() or name == "pass":
                still(raw, start + 0.5, out / f"{plat}-login.png")
                still(raw, max(start, dur(raw) - 0.3), out / f"{plat}-end.png")
        if plats:
            spec.setdefault("videos", {})[name] = [{"label": "iPHONE" if p == "ios" else "ANDROID", "video": f"{lid}/{name}-{p}-t.mp4"} for p in plats]
        report.append(f"{name}: exit {code} {'OK' if ok else 'UNEXPECTED (expected ' + rc.get('expect', 'pass') + ')'}")
        if not ok:
            (out / f"{name}-output.txt").write_text(text)
    (work / "spec.json").write_text(json.dumps(spec, indent=1, ensure_ascii=False))
    print(f"{lid}: " + "; ".join(report), flush=True)
    fill_stills(lid)


def retrim(lid: str):
    """Re-trim existing raw recordings and re-take stills (after a trim rule change); no device needed."""
    out = VIDEO / "public" / lid
    for raw in sorted(out.glob("*-ios.mp4")) + sorted(out.glob("*-android.mp4")):
        name, plat = raw.stem.rsplit("-", 1)
        start = trim(raw, out / f"{name}-{plat}-t.mp4")
        if name == "pass":
            still(raw, start + 0.5, out / f"{plat}-login.png")
    print(f"{lid}: re-trimmed")


if __name__ == "__main__":
    if sys.argv[1] == "--stills":
        for lid in sys.argv[2:]:
            fill_stills(lid)
    elif sys.argv[1] == "--retrim":
        for lid in sys.argv[2:]:
            retrim(lid)
    else:
        for lid in sys.argv[1:]:
            lecture(lid)
