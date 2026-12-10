#!/usr/bin/env python3
"""Build the coding segment (a VS Code-style walkthrough) for a lecture from its narration take.

    python3 course/video/tools/walk.py 06-02

Reads lectures/<id>-code/segments.json + take.json, the lesson's test.spec.ts and the recordings in
public/<id>/ (pass-*.mp4, fail-*.mp4, phone-*.png, terminal.json), writes lectures/<id>-code/walk.json
and regenerates src/walks.ts so Remotion has a `Code<id>` composition.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
VIDEO = ROOT / "course" / "video"

# Where each step sits in the file and what the camera looks at. Lines are 1-based.
PLAN_0602 = {
    "c1_type": {"kind": "type", "showLines": 1, "typeFrom": 0},
    "c1_why": {"kind": "explain", "showLines": 1, "focus": [1, 1]},
    "c2_type": {"kind": "type", "showLines": 3, "typeFrom": 1},
    "c2_method": {"kind": "method", "showLines": 3, "focus": [3, 3],
                  "method": {"signature": "(fixture) screen: Screen", "text": "Prepared by the runner before your first line: the phone is connected and the app is open."}},
    "c3_type": {"kind": "type", "showLines": 5, "typeFrom": 3, "phone": "phone-login-filled.png"},
    "c3_method": {"kind": "method", "showLines": 5, "focus": [4, 5], "phone": "phone-login-filled.png",
                  "method": {"signature": "fill(text: string, options?: { mask?: boolean }): Promise<void>", "text": "Clears the field, then types. mask hides the text in the report."}},
    "c3_why": {"kind": "explain", "showLines": 5, "focus": [4, 5], "phone": "phone-login-filled.png"},
    "c4_type": {"kind": "type", "showLines": 6, "typeFrom": 5, "phone": "phone-login-filled.png"},
    "c4_method": {"kind": "method", "showLines": 6, "focus": [6, 6], "phone": "phone-login-filled.png",
                  "method": {"signature": "tap(options?: { timeout?: number }): Promise<void>", "text": "Waits until the element is visible, enabled and still, then taps it. Up to 5 s."}},
    "c5_type": {"kind": "type", "showLines": 8, "typeFrom": 6, "phone": "phone-menu.png"},
    "c5_method": {"kind": "method", "showLines": 8, "focus": [7, 7], "phone": "phone-menu.png",
                  "method": {"signature": "toHaveText(expected: string | RegExp, options?: { timeout?: number })", "text": "Keeps checking until the text matches, up to 5 s, then reports what it saw."}},
    "run1": {"kind": "run", "showLines": 8, "which": "pass"},
    "run2": {"kind": "run", "showLines": 8, "which": "fail"},
}
PLANS = {"06-02": PLAN_0602}


def main(lid):
    work = VIDEO / "lectures" / f"{lid}-code"
    segs = json.loads((work / "segments.json").read_text())
    take = json.loads((work / "take.json").read_text())
    lesson = next((ROOT / "course" / "lessons").glob(f"{lid}-*"))
    code = (lesson / "test.spec.ts").read_text().rstrip("\n")
    pub = f"{lid}/"
    terminal = {}
    # 06-02's recordings were made before the pipeline: reuse them with their real output.
    if lid == "06-02":
        terminal = {
            "pass": [{"text": "$ npx mobilewright test", "tone": "plain"}, {"text": ""},
                     {"text": "  ✓ [ios] › first.spec.ts › signs in and sees the menu (7.4s)", "tone": "ok"},
                     {"text": "  ✓ [android] › first.spec.ts › signs in and sees the menu (5.2s)", "tone": "ok"},
                     {"text": ""}, {"text": "  2 passed (15.5s)", "tone": "ok"}],
            "fail": [{"text": "$ npx mobilewright test", "tone": "plain"}, {"text": ""},
                     {"text": "  ✘ [android] › first.spec.ts › signs in and sees the menu", "tone": "bad"},
                     {"text": "    Expected: \"Hi Tejasvi, what would you like?\"", "tone": "bad"},
                     {"text": "    Received: \"Hi Demo, what would you like?\"", "tone": "ok"},
                     {"text": ""}, {"text": "  1 failed", "tone": "bad"}],
        }
        vids = {"pass": [("iPHONE", "ios.mp4"), ("ANDROID", "android.mp4")], "fail": [("iPHONE", "ios-fail.mp4"), ("ANDROID", "android-fail.mp4")]}
    plan = PLANS[lid]
    steps = []
    for i, s in enumerate(segs):
        p = dict(plan[s["id"]])
        step = {"id": s["id"], "audio": f"{lid}-code/audio/s{i:02d}.wav", "duration": take["scenes"][i]["duration"],
                "kind": p["kind"], "showLines": p["showLines"]}
        for k in ("typeFrom", "focus", "method"):
            if k in p:
                step[k] = p[k]
        if "phone" in p:
            step["phone"] = pub + p["phone"]
        if p["kind"] == "run":
            w = p["which"]
            step["run"] = {"phones": [{"label": lab, "video": pub + v} for lab, v in vids[w]], "terminal": terminal[w]}
        steps.append(step)
    walk = {"title": lesson.name, "file": "first.spec.ts", "code": code, "steps": steps}
    music = VIDEO / "public" / "music" / "lofi-bed.mp3"
    if music.exists():
        walk["music"] = "music/lofi-bed.mp3"
    (work / "walk.json").write_text(json.dumps(walk, indent=1))
    built = sorted(p.parent.name.replace("-code", "") for p in (VIDEO / "lectures").glob("*-code/walk.json"))
    lines = ["// Generated by tools/walk.py. Do not edit.", "import type { Walk } from './scenes/CodeWalk';"]
    lines += [f"import w{b.replace('-', '_')} from '../lectures/{b}-code/walk.json';" for b in built]
    lines += ["", "export const walks: { id: string; walk: Walk }[] = [" + ", ".join(f"{{ id: '{b}', walk: w{b.replace('-', '_')} as unknown as Walk }}" for b in built) + "];", ""]
    (VIDEO / "src" / "walks.ts").write_text("\n".join(lines))
    print(f"{lid}: {len(steps)} steps, {sum(s['duration'] for s in steps):.0f} s")


if __name__ == "__main__":
    main(sys.argv[1])
