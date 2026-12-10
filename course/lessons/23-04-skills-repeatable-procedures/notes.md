# 23.4 notes

- Type: concept (CourseSmith only). No IDE segment. ~4.5 minutes.
- Sources: `.claude/skills/*/SKILL.md` (front matter `name` + `description`; every description contains "Use when"),
  `CLAUDE.md` skills table, `docs/AI-WORKFLOW.md`. The skill count (six) and the names come from `.claude/skills/`.
- How Claude Code picks a skill (only name and description are loaded at session start; the full SKILL.md is loaded
  when the request matches or when the user types `/<name>`) is Claude Code's documented behaviour for skills.
  TODO(verify) against the Claude Code docs current at recording time, and keep scene 5 in general terms.
- The chain in scene 8 (write-test hands over to add-screen) is in write-test's step 3 table: "A whole new screen:
  use `/add-screen`".
- Outro scene names 23.5 "Reading a skill: add-screen".
