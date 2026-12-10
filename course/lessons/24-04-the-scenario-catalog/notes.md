# 24.4 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~70 s) + two IDE specs: `24-04-code` reads `docs/scenarios/README.md`, and
  `24-04b-code` reads an excerpt of `docs/scenarios/ordering.md` and lists the folder. Markdown, no phones.
- `README.md.txt`: the real README re-wrapped with `../23-02-claude-md-the-projects-handbook/softwrap.py` (table rows
  soft-wrapped, words unchanged).
- `ordering.md.txt`: the real ordering.md, re-wrapped the same way, cut to the header, the summary table and the
  ORD-007 entry. The line `<!-- ORD-001 to ORD-006: same format -->` is the writer's, standing for the entries left
  out.
- Run `ls`: `ls docs/scenarios`, terminal only (README.md, ordering.md, sign-in.md on 2026-12-09).
- COURSE.md's row for 24.4 lists the fields as "id, title, priority P1 to P3, type, preconditions, steps, expected
  result, and `automated-by`" and its example uses `CART-006`. The real format (README.md) has `Feature`,
  `Automated by` AND `Status`, and types Functional / Negative / Edge / Platform; the lecture teaches the real file.
- Step `mismatch` is true on 2026-12-09: `.claude/skills/explore-app/SKILL.md` step 4 says "type (happy path,
  negative, edge)" and "`automated-by`". Not fixed here (writers do not edit `.claude/`); flag it to the owner.

## TODO(verify)

- If the owner fixes the explore-app skill's wording before recording, drop the `mismatch` step.
