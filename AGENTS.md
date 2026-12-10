# AGENTS.md

Instructions for coding agents that read AGENTS.md (Codex and others).

Everything in `CLAUDE.md` applies to you. Read it first, then `docs/ARCHITECTURE.md`.

The task guides in `.claude/skills/<name>/SKILL.md` are plain Markdown. When a task
matches one (exploring the app, writing a test, adding a screen, reviewing a test,
mapping the framework, triaging a failure), open that file and follow it.

Before you report any task as done, run `npm run check` and fix what it reports.
