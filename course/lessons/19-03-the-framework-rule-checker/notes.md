# 19.3 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~80 s) + IDE segment `course/video/lectures/19-03-code/spec.json`, file
  `check-framework.mjs` (`"language": "javascript"`), no phones.
- Code file: `check-framework.mjs.txt` is an **excerpt** of `tools/check-framework.mjs`, wrapped to 68 characters:
  three of the thirteen line rules (T1, T4, C2), with line 27 a comment standing for the others (most rules have
  regexes or messages longer than 68 characters, which cannot be wrapped). The `import`/`walk`/`report` lines are left
  out. Everything shown is the real code, reformatted.
- Run `clean`: `npm run lint:framework --silent; echo "exit code $?"` in the real repo (read-only), terminal only.
  Real output on 2026-12-09: `✓ 29 files follow the framework rules` / `exit code 0`.
- Rule count: the script has 13 line rules + T8 = **14** (T1-T8, S1, S2, F1, C1, C2, C3). COURSE.md's 19.4 row says
  "thirteen" and its rule table lacks C3 (added later, see VERIFIED: iPhone "Open in 'Brew Stop'?" prompt). The
  narration says fourteen.

## TODO(verify)

- The file count (29) changes if files are added to `src/` or `tests/` before recording; the narration says
  "twenty-nine": update the say if the real output differs.
- COURSE.md: update 19.4's "thirteen rules" and add C3 to the section 19 rule table (not this writer's file).
