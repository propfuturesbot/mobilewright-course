# 26.4 notes for the recording lane

- Type: demo. Opener (about 75 s) + IDE segment `26-04-code`, file `maps/DEPENDENCIES.md`, no phones.
- The `agent` recording is a real Claude Code session (`"cmd": "AGENT"`, `platforms: []`: terminal only, no phone).
  The prompt is in `recordings.agent.prompt`; the `prompt` step shows it as terminal text.
- `maps/DEPENDENCIES.md` in this folder is the writer's expected version, checked line by line against the repo on 2026-12-09.
  The agent's run overwrites it. That is intended: the IDE then shows what the agent really wrote.
- Facts: versions from `package.json` (mobilewright 1.0.1, @mobilewright/test 1.0.1, @playwright/test 1.65.2,
  typescript 7.0.2, testingbot driver 0.8.0, saucelabs driver 0.1.1, allure-playwright 3.16.0, Node >=22.12).
  Variables read: `src/config/env.ts` and `src/config/targets.ts` (`need()`, `MW_WORKERS`, `BROWSERSTACK_PLATFORM`,
  `TESTMU_*`). `.env.example` has no `LOCKED_USER_EMAIL`, `LOCKED_USER_PASSWORD` or `MW_BUILD` (checked 2026-12-09).
  Schedules: nightly `0 2 * * *`, cloud `0 4 * * 1`, canary `0 5 * * *`. docs/CI.md: "None of them has run on GitHub yet".

## TODO(verify)

- After recording, compare the agent's real `maps/DEPENDENCIES.md` with the narration of every `type` / `explain` step. Every
  `marks[].text` must still be an exact substring of its line, and `focus` / `showLines` must still fit the file.
  If the agent's file differs, adjust the steps (or the narration) to what it wrote. Never promise output it did not give.
- Replace `terminal.agent` with the session's real tool calls (the lane does this from the stream).
- If the agent misses the `.env.example` mismatch, `why_surprises` must change: say "it missed one; here's what I
  found when I compared them myself" and keep the fact.


## Recorded 2026-12-10

- AGENT real (24 turns, 65 s). DEPENDENCIES.md is 139 lines with 9 code/doc mismatches (3 checked and narrated). It mentions PLAYWRIGHT_HTML_OUTPUT_DIR in nightly.yml (the 29.10 fix). Notes on marks removed where the file fills the screen.
