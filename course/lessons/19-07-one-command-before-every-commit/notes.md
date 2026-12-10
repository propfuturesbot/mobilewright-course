# 19.7 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~62 s) + IDE segment `course/video/lectures/19-07-code/spec.json`, file
  `before-commit.sh` (`"language": "bash"`), no phones.
- Run `check`: `npm run check --silent` in the real repo (read-only). `--silent` hides npm's `> script` banner lines
  (it is inherited by the nested `npm run` calls), so only the checkers' own lines show.
- Lines 10-11 (the git pre-commit hook) are typed, **not run**: they would write into the recording machine's
  `.git/hooks`. The hook needs the `#!/bin/sh` line; git aborts the commit when a pre-commit hook exits non-zero.
- Facts: `package.json` `check`; `.github/workflows/pr.yml` runs `npm run check` first; `CLAUDE.md` says to run it
  before saying you are done.
- Outro names 20.1 "A chatbot answers. An agent acts."

## TODO(verify) — BLOCKER for the `check` recording

- **`npm run check` is red today.** On 2026-12-09 the typecheck and the framework rules pass (`✓ 29 files follow the
  framework rules`), but `lint:lessons` (`course/tools/check-lessons.mjs`) fails with 111 problems, almost all
  "missing script.md", because it still checks the old lesson format and the new kits (opener.md / concept.md +
  spec.json) have no script.md. Until check-lessons is updated for the new format, this run would fail and the lane
  would stop (`expect: pass`). The spec's terminal is a placeholder: `✓ 29 files ...` and `✓ 49 lesson(s) follow the
  format` (the lesson count is a guess). Replace with the real output.
- If check-lessons cannot be fixed before recording, an honest alternative: re-record with `expect: fail`, show the
  real red output, and change `run_check`'s narration to explain that the third check found problems and that the
  `&&` chain is why the first two still ran first. Ask the writer for that rewrite.
