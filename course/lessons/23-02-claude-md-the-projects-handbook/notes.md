# 23.2 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~90 s) + IDE segment `23-02-code` showing `CLAUDE.md` (`"language": "markdown"`).
  No phones, no runs.
- `CLAUDE.md.txt` is the real `CLAUDE.md`, re-wrapped to 68 characters by `softwrap.py` (in this folder):
  paragraphs and list items re-flowed; table rows and the command block soft-wrapped the way VS Code's word
  wrap shows them (the rest of a long row continues on the next line, indented). Not one word changed.
  Regenerate after any change to `CLAUDE.md`: `python3 23-02-claude-md-the-projects-handbook/softwrap.py CLAUDE.md 23-02-claude-md-the-projects-handbook/CLAUDE.md.txt`
  (paths under `course/lessons/`), then re-check the `focus` line numbers in the spec.
- `softwrap.py` is used by sections 23-25 for every Markdown file shown in the IDE (CLAUDE.md, AGENTS.md, the
  skills, the scenario catalogs, and the agent-written catalogs after recording).
- The narration's facts: Claude Code loads the project's `CLAUDE.md` into context at the start of each session
  (Claude Code memory docs); the file is 84 lines (`wc -l CLAUDE.md` on 2026-12-09). Everything else is read
  from the file itself.

## TODO(verify)

- If `CLAUDE.md` changes before recording, re-run `softwrap.py`, update "Eighty-four lines" in step `size`, and the
  focus ranges.
