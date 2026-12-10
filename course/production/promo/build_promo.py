#!/usr/bin/env python3
"""Build the Udemy promo: CourseSmith film (Tej_voice + music) with real lecture footage cut in.

Keeps the CourseSmith audio (narration + music) from 9.3 s to 88.9 s (drops its added "welcome back" intro and
"that's a wrap" outro). Replaces the visuals where CourseSmith drew invented code or claims, with real footage,
real GitHub screenshots and a closing card. Captions on the replaced parts match the narration word timings.
"""
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).parent
OUT = HERE.parents[1] / "video" / "out"
PUB = HERE.parents[1] / "video" / "public"
B = HERE / "build"
B.mkdir(exist_ok=True)
SRC = HERE / "promo-cs.mp4"
T0, T1 = 8.95, 88.9          # keep the narration only
FONT = "/System/Library/Fonts/SFNS.ttf"


def f(size, bold=True):
    return ImageFont.truetype(FONT, size)


def run(cmd):
    subprocess.run(cmd, check=True)


def still(png, out, secs, zoom_from=1.0, zoom_to=1.06):
    """A screenshot centred on a dark canvas, with a slow push-in."""
    im = Image.open(png).convert("RGB")
    canvas = Image.new("RGB", (1920, 1080), (13, 17, 23))
    s = min(1760 / im.width, 960 / im.height)
    im = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
    canvas.paste(im, ((1920 - im.width) // 2, (1080 - im.height) // 2))
    p = B / (Path(out).stem + ".png")
    canvas.save(p)
    n = int(secs * 30)
    run(["ffmpeg", "-v", "error", "-y", "-loop", "1", "-i", str(p), "-vf",
         f"scale=3840:2160,zoompan=z='{zoom_from}+({zoom_to}-{zoom_from})*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s=1920x1080:fps=30",
         "-frames:v", str(n), "-pix_fmt", "yuv420p", str(out)])


def clip(src, start, secs, out):
    run(["ffmpeg", "-v", "error", "-y", "-ss", str(start), "-i", str(src), "-t", str(secs), "-an",
         "-vf", "scale=1920:1080,fps=30", "-pix_fmt", "yuv420p", str(out)])


def end_card(out, secs):
    im = Image.new("RGB", (1920, 1080), (16, 20, 28))
    d = ImageDraw.Draw(im)
    d.text((960, 300), "Mobilewright", font=f(120), fill=(255, 255, 255), anchor="mm")
    d.text((960, 410), "iOS and Android Test Automation with AI", font=f(58), fill=(200, 210, 225), anchor="mm")
    lines = ["33 sections, every demo on real iPhone and Android", "One framework, built layer by layer",
             "AI agents with humans in charge"]
    for i, t in enumerate(lines):
        d.text((960, 540 + i * 62), t, font=f(40), fill=(170, 182, 200), anchor="mm")
    d.rounded_rectangle((760, 780, 1160, 870), radius=18, fill=(124, 58, 237))
    d.text((960, 825), "Enroll now", font=f(48), fill=(255, 255, 255), anchor="mm")
    p = B / "end.png"
    im.save(p)
    n = int(secs * 30)
    run(["ffmpeg", "-v", "error", "-y", "-loop", "1", "-i", str(p), "-vf",
         f"scale=3840:2160,zoompan=z='1.0+0.04*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s=1920x1080:fps=30",
         "-frames:v", str(n), "-pix_fmt", "yuv420p", str(out)])


def caption(text, out):
    im = Image.new("RGBA", (1920, 1080), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    fn = f(38)
    w = d.textlength(text, font=fn)
    x0, y0 = 960 - w / 2 - 22, 960
    d.rounded_rectangle((x0, y0, 960 + w / 2 + 22, y0 + 62), radius=10, fill=(0, 0, 0, 190))
    d.text((960, y0 + 31), text, font=fn, fill=(255, 255, 255), anchor="mm")
    im.save(out)


# Windows are in ORIGINAL film time; (start, end, kind, args)
WINDOWS = [
    (8.95, 19.0, "clip", (OUT / "01-01-code.mp4", 118.0)),
    (54.0, 61.3, "clip", (OUT / "21-04-code.mp4", 55.0)),
    (61.3, 68.6, "clip", (OUT / "27-03-code.mp4", 134.0)),
    (68.6, 72.25, "still", B / "ios-card.png"),
    (72.25, 75.9, "still", PUB / "33-04" / "github-pr-checks.png"),
    (75.9, 79.3, "clip", (OUT / "01-01-code.mp4", 141.0)),
    (79.3, 88.9, "end", None),
]
CAPTIONS = [  # (start, end, text) in original time, for the replaced windows only
    (8.95, 11.2, "One test. Two phones."), (11.2, 14.1, "An iPhone and an Android, side by side,"),
    (14.1, 16.5, "running the exact same TypeScript test."), (16.5, 19.0, "That's where this course starts."),
    (54.0, 56.0, "Then we bring in AI the right way."), (56.0, 59.5, "An agent drives the phone through Mobile MCP."),
    (59.5, 62.6, "Claude Code learns your framework, discovers scenarios,"),
    (62.6, 66.2, "writes tests in your house style, and triages failures in CI,"),
    (66.2, 68.6, "with guardrails that keep humans in charge."),
    (68.6, 72.6, "And we ship it. GitHub Actions on real emulators and simulators,"),
    (72.6, 75.9, "cloud device farms, and reports in Allure and Datadog."),
    (75.9, 79.3, "Thirty-three sections, every demo recorded on real devices."),
    (79.3, 82.5, "By the end, you'll have a framework you can show in an interview,"),
    (82.5, 85.0, "and the skills to automate any mobile app."),
    (85.0, 88.9, "Enroll now, and let's run your first test on two phones."),
]


def main():
    base = B / "base.mp4"
    run(["ffmpeg", "-v", "error", "-y", "-ss", str(T0), "-to", str(T1), "-i", str(SRC),
         "-vf", "fps=30", "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p",
         "-af", f"afade=t=in:d=0.15,afade=t=out:st={T1 - T0 - 1.2}:d=1.2", "-c:a", "aac", "-b:a", "192k", str(base)])
    inputs, filters, last = ["-i", str(base)], [], "0:v"
    k = 1
    for i, (a, b, kind, arg) in enumerate(WINDOWS):
        seg = B / f"w{i}.mp4"
        secs = b - a
        if kind == "clip":
            clip(arg[0], arg[1], secs, seg)
        elif kind == "still":
            still(arg, seg, secs)
        else:
            end_card(seg, secs)
        s, e = a - T0, b - T0
        inputs += ["-itsoffset", f"{s:.3f}", "-i", str(seg)]
        filters.append(f"[{last}][{k}:v]overlay=enable='between(t,{s:.3f},{e:.3f})'[v{k}]")
        last, k = f"v{k}", k + 1
    for j, (a, b, text) in enumerate(CAPTIONS):
        png = B / f"c{j}.png"
        caption(text, png)
        s, e = a - T0, b - T0
        inputs += ["-i", str(png)]
        filters.append(f"[{last}][{k}:v]overlay=enable='between(t,{s:.3f},{e - 0.02:.3f})'[v{k}]")
        last, k = f"v{k}", k + 1
    out = HERE / "mobilewright-promo.mp4"
    run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", ";".join(filters), "-map", f"[{last}]", "-map", "0:a",
         "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", str(out)])
    print(out)


if __name__ == "__main__":
    main()
