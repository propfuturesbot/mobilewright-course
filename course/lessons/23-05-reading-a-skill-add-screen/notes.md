# 23.5 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~80 s) + IDE segment `23-05-code` reading `.claude/skills/add-screen/SKILL.md`
  (`"language": "markdown"`). The file is shown whole from the first step (it is read, not typed). No phones.
- `SKILL.md.txt` is the real file re-wrapped with `../23-02-claude-md-the-projects-handbook/softwrap.py`: the
  front-matter description is folded onto indented lines (still valid YAML), list items re-flowed, the code
  comments in the example moved onto the next line (soft wrap). Words unchanged.
- Run `fixtures`: `grep -n "Screen(screen, os)" src/fixtures/index.ts`, terminal only (7 lines, 52-58, on
  2026-12-09). The terminal may need to show long lines wrapped; that is fine.
- The `marker` hover text is the real JSDoc of `loadedMarker` in `src/screens/base.screen.ts`.
- Brew Stop has no rewards screen; the narration says the example is the skill's own.

## TODO(verify)

- If `src/fixtures/index.ts` changes, update the line numbers in `terminal.fixtures` (the lane replaces them).
