#!/usr/bin/env python3
"""Find wrong code on screen in CourseSmith films (it invents code when a scene seems to call for it).

    python3 course/video/tools/audit_cs.py [ids...]     # default: every film in coursesmith/

Samples a frame every 2 s, reads it with macOS Vision (tools/ocr/ocr), and flags text that is not Mobilewright:
Playwright web calls (page.goto, page.click, page.locator), CSS selectors, Selenium/Appium/Cypress/Detox/Maestro
syntax, and invented Mobilewright-looking methods. Writes production/audit/<id>.txt and prints a summary.
"""
import re, subprocess, sys, tempfile
from pathlib import Path

VIDEO = Path(__file__).resolve().parents[1]
OCR = VIDEO / "tools" / "ocr" / "ocr"
OUT = VIDEO.parent / "production" / "audit"
OUT.mkdir(parents=True, exist_ok=True)

BAD = [
    (r"\bpage\.(goto|click|fill|locator|getBy|waitFor|type)\b", "Playwright web API (page.*)"),
    (r"\.goto\(", "goto()"),
    (r"locator\(\s*['\"][.#\[]", "CSS selector"),
    (r"['\"]#[a-z][\w-]*['\"]", "CSS id selector"),
    (r"\bcy\.", "Cypress"),
    (r"\bdriver\.[a-z]+\(", "Selenium/Appium driver"),
    (r"\bBy\.(id|xpath|css)", "Selenium By"),
    (r"findElement", "WebDriver"),
    (r"\$\(['\"]", "WebdriverIO $()"),
    (r"\bloadApp\b|\blaunchApp\(\)\s*;?\s*$", "invented app launch"),
    (r"\.type\(", "type() (Mobilewright uses fill)"),
    (r"input-(email|password)|btn-submit", "invented test ID"),
    (r"element\(by\.", "Detox"),
    (r"- tapOn:|- launchApp", "Maestro YAML"),
    (r"\bxpath\b", "XPath"),
]


def audit(film: Path):
    lid = film.stem
    d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(film)],
                             capture_output=True, text=True).stdout or 0)
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(film), "-vf", "fps=1/2,scale=1600:-1",
                        f"{tmp}/f_%04d.png"], check=True)
        frames = sorted(Path(tmp).glob("f_*.png"))
        text = subprocess.run([str(OCR), *map(str, frames)], capture_output=True, text=True).stdout
    hits, cur = [], None
    for line in text.splitlines():
        m = re.match(r"^== .*/f_(\d+)\.png$", line)
        if m:
            cur = (int(m.group(1)) - 1) * 2
            continue
        for pat, why in BAD:
            if re.search(pat, line):
                hits.append((cur, why, line.strip()))
    (OUT / f"{lid}.txt").write_text("\n".join(f"{t:>5}s  {w}: {l}" for t, w, l in hits) + "\n")
    first = {}
    for t, w, l in hits:
        first.setdefault(w, (t, l))
    status = "OK" if not hits else "WRONG CODE: " + "; ".join(f"{w} @{t}s ({l[:50]})" for w, (t, l) in first.items())
    print(f"{lid}: {status}", flush=True)
    return bool(hits)


if __name__ == "__main__":
    ids = sys.argv[1:]
    films = [VIDEO / "coursesmith" / f"{i}.mp4" for i in ids] if ids else sorted((VIDEO / "coursesmith").glob("[0-9][0-9]-[0-9][0-9].mp4"))
    bad = [f.stem for f in films if f.exists() and audit(f)]
    print(f"\n{len(bad)} of {len(films)} films show wrong code: {' '.join(bad)}")
