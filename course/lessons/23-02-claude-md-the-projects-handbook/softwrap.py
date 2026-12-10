#!/usr/bin/env python3
"""Re-wrap a Markdown file so every line fits the IDE segment (68 characters).

    python3 softwrap.py IN.md OUT.md.txt

- Paragraphs and list items are re-flowed (Markdown ignores where a line breaks).
- Front matter values are folded onto indented lines (still valid YAML).
- Table rows and lines inside ``` fences are never re-flowed. A row or code line
  longer than 68 characters is soft-wrapped the way VS Code's word wrap shows it:
  the rest continues on the next line, indented two more spaces.
The words are never changed. Prints any line it could not fit.
"""
import re, sys, textwrap

W = 68


def soft(line):
    if len(line) <= W:
        return [line]
    ind = re.match(r"^(\s*)", line).group(1)
    if line.strip().startswith("|"):  # a table row: break between cells where possible
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        rows, cur = [], ind
        for c in cells:
            piece = "| " + c + " "
            if len(cur) + len(piece) > W and cur.strip():
                rows.append(cur.rstrip()); cur = ind + "  "
            if len(cur) + len(piece) > W:
                parts = textwrap.wrap(piece, W - len(cur), break_on_hyphens=False)
                rows.append(cur + parts[0]); rest = " ".join(parts[1:])
                rows.extend(textwrap.wrap(rest, W, initial_indent=ind + "    ", subsequent_indent=ind + "    ",
                                          break_on_hyphens=False)[:-1] if rest else [])
                last = textwrap.wrap(rest, W, initial_indent=ind + "    ", subsequent_indent=ind + "    ",
                                     break_on_hyphens=False)
                cur = (last[-1] + " ") if rest else ind + "  "
            else:
                cur += piece
        rows.append((cur + "|") if len(cur) < W else cur.rstrip())
        return rows
    m = re.match(r"^(.*?\S)(\s{2,}(?:#|//)\s.*)$", line)  # code with a trailing comment: the comment wraps first
    if m and len(m.group(1)) <= W:
        return [m.group(1)] + soft(ind + "  " + m.group(2).strip())
    return textwrap.wrap(line.strip(), W, initial_indent=ind, subsequent_indent=ind + "  ",
                         break_on_hyphens=False, break_long_words=False, replace_whitespace=False,
                         drop_whitespace=True)


def reflow(text):
    out, para, fence, front = [], None, False, 0

    def flush():
        nonlocal para
        if para:
            p1, p2, words = para
            out.extend(textwrap.wrap(" ".join(words), W, initial_indent=p1, subsequent_indent=p2,
                                     break_on_hyphens=False, break_long_words=False))
            para = None

    for ln in text.split("\n"):
        if ln.strip() == "---" and front < 2 and not fence and (front == 1 or not out):
            flush(); out.append(ln); front += 1; continue
        if front == 1:
            k, _, v = ln.partition(":")
            out.extend(textwrap.wrap(v.strip(), W, initial_indent=k + ": ", subsequent_indent="  ",
                                     break_on_hyphens=False))
            continue
        if ln.strip().startswith("```"):
            flush(); fence = not fence; out.append(ln); continue
        if fence or ln.strip().startswith("|"):
            flush(); out.extend(soft(ln)); continue
        if not ln.strip():
            flush(); out.append(ln); continue
        if ln.startswith("#"):
            flush(); out.extend(soft(ln)); continue
        m = re.match(r"^(\s*)([-*]|\d+\.)\s+(.*)$", ln)
        if m:
            flush()
            ind, bullet, rest = m.groups()
            p1 = f"{ind}{bullet} "
            para = (p1, " " * len(p1), rest.split())
            continue
        if para:
            para[2].extend(ln.split()); continue
        ind = re.match(r"^(\s*)", ln).group(1)
        para = (ind, ind, ln.split())
    flush()
    return "\n".join(out)


if __name__ == "__main__":
    res = reflow(open(sys.argv[1]).read())
    open(sys.argv[2], "w").write(res if res.endswith("\n") else res + "\n")
    for n, l in enumerate(res.split("\n"), 1):
        if len(l) > W:
            print(f"line {n} is {len(l)} characters: {l}", file=sys.stderr)
