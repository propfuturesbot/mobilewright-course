# 19.6 notes

- Type: concept (CourseSmith only). No IDE segment.
- Sources: `.claude/skills/review-test/SKILL.md` (steps, questions, report format, "Do not edit files unless asked");
  `docs/BEST-PRACTICES.md` review checklist; `tools/check-framework.mjs` (line-by-line matching: a statement split so
  that `screen` and `.getBy…(` land on different lines does not match T2's regex `\b(screen|page)\.getBy…\(`. Checked
  by reading the regex, not run).
- Scene 1 is about the 19.5 practice test: `toBeHidden()` passes as soon as the button is absent, so a sheet that
  appears after the check would not fail it. Stated as "what if", not as observed behaviour.
- Outro names 19.7 "One command before every commit".
