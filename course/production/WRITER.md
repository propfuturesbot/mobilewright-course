# Writing a lecture kit

Read `RECIPE.md` first (the owner's rules). This file says exactly what a script writer produces for one lecture.
The reference lecture is **1.1**: `course/lessons/01-01-one-test-two-phones/` and
`course/video/lectures/01-01-code/spec.json`. Copy its voice and its shape.

Source of truth for what a lecture teaches: its row in `course/COURSE.md`, the section's Goal, Analogy, Example
and Remember, and the existing `course/lessons/<id>-*/script.md` if there is one (sections 6-9 and 13-04 have
device-verified scripts: keep their facts and code, rewrite only the voice and the format).

## What you write, per lecture

Folder: `course/lessons/<NN-MM>-<slug>/` (slug = kebab-case of the title, as the existing folders do).

### Every lecture: `opener.md` (demo lectures) or `concept.md` (concept lectures)

The CourseSmith part, as numbered paragraphs. Each paragraph is ONE scene:

```
1 (what the scene shows, concretely: a whiteboard story / metaphor / a diagram that builds / info cards): "Narration, word for word."
```

- **Opener (demo lectures):** 4-7 scenes, 60-120 seconds. Hook (a real problem at work), the analogy, one
  diagram of the idea. The LAST sentence is a spoken transition into code, e.g. "Let me show you this in code."
  No recap, no goodbye: the IDE segment follows.
- **Concept lectures:** 7-11 scenes, 3-6 minutes, the whole lecture. Ends with a Remember scene (2-4 points said
  naturally), then a scene that says what comes next. Do NOT write "Thanks for watching": CourseSmith's own closing
  card already says "Thanks for watching, and I'll see you in the next one." (the owner's rule: say it once).
- The first scene of the first lecture of a section may say "Welcome to section N"; never "welcome back".
- Also write one line at the top: `motioncraft_preset: <swiss-poster | dashboard-loop | sticky-notes | isometric-diorama | highlighter>`
  (see RECIPE.md for which), and `guaranteed_scenes: [...]` (up to 4 ids from: board_narrative_scene,
  board_metaphor, board_comparison, board_steps_timeline, board_labeled_diagram, diagram_moves, chart_moves,
  info_cards, isometric_scene, chain_reveal, spotlight).

### Demo lectures that show code: `test.spec.ts` (or the file the lecture writes) + `video/lectures/<NN-MM>-code/spec.json`

- The code file: every line **68 characters or fewer** (break long chains Prettier-style onto `.method(...)` lines).
  Use only APIs that already appear in this repo's verified lessons, `src/`, `tests/` or `docs/`, or in the
  Mobilewright 1.0.1 docs. If unsure an API exists, do not use it: write `TODO(verify)` in `notes.md` instead.
- Use the framework's real test IDs from `demo-app/` (grep for `testID=`). Never invent a test ID.
- `spec.json`: same keys as 01-01's. Step kinds:
  - `explain` with `showLines: 0` to open (say what file we create and what's on the phones),
  - `type` (lines appear: `typeFrom` = 0-based first new line, `showLines` = lines visible after),
  - `explain` / `method` with `focus` [first,last] (1-based) and `marks` [{line, text, note}] (`text` must be an
    exact substring of that line; `note` 2-6 words). `method` adds `{signature, text}`, a VS Code-style hover.
  - `run` with `"run": "pass"` or `"fail"` (recordings are made later: leave `videos` with the paths
    `<NN-MM>/pass-ios-t.mp4`, `<NN-MM>/pass-android-t.mp4`, `fail-...`; leave `terminal` as your best expected
    output, it is replaced by the real output after recording),
  - `edit` with `"edit": ["old exact text", "new text"]` to break the test on purpose (optional),
  - `remember` with `heading` and 2-4 short `points`,
  - `outro` with `next` = the next lecture's "N.M Title", and `say` ending with exactly
    "Thanks for watching, and I'll see you in the next one."
- Lectures with no phone (TypeScript basics, YAML, config, CI files): `"phones": []` and no `videos`; a `run` step
  can still show terminal output (`terminal.pass`) from a command.
- Set `"file"` to the file name shown in the tab, `"language"` if not TypeScript (`yaml`, `json`, `bash`, `markdown`).
- Phone stills: `"phones"` default `[{"label":"iPHONE","src":"<NN-MM>/ios-login.png"},{"label":"ANDROID","src":"<NN-MM>/android-login.png"}]`;
  name other stills you want as `<NN-MM>/ios-<screen>.png` / `android-<screen>.png` (they are captured at recording).

### `recordings` in spec.json (required when any `run` step exists)

Every `run` name used by a step must have an entry, so the device lane can record it with no guessing:

```json
"recordings": {
  "pass":  {"cmd": "npx mobilewright test {spec}", "platforms": ["ios", "android"], "expect": "pass"},
  "fail":  {"cmd": "npx mobilewright test {spec}", "edit": ["exact old text", "new text"], "expect": "fail"},
  "list":  {"cmd": "npx mobilewright test {spec} --list", "platforms": [], "expect": "pass"},
  "android": {"cmd": "npx mobilewright test {spec} --project=android", "platforms": ["android"], "expect": "pass"}
}
```

- `{spec}` is replaced with the lesson's code file path. `edit` is applied to a copy of that file (multi-line text is
  fine: write `\n` in JSON). `platforms` = which phone screens to record (default both; `[]` = terminal only).
  `expect` = what the run must do (the lane stops if it doesn't). Optional `"app": "login"` (default) or
  `"app": "keep"` (don't reset the app before the run).
- Things that are not a test run (the HTML report in a browser, the Inspector, Codegen): `"cmd": "MANUAL"` plus
  `"what": "exactly what to show"`; the lane records those by hand. Show their screenshots with a phones entry whose
  `label` is the window name (e.g. "REPORT"): the renderer draws any label other than iPHONE / ANDROID as a large
  browser window over the editor.
- The editor scrolls like VS Code, so files longer than one screen are fine (keep lines <= 68 characters).

### Real AI agent sessions (`"cmd": "AGENT"`)

Lectures where Claude Code works (sections 1.2, 20-28, 32) show a REAL session, recorded as it happens:

```json
"agent": {"cmd": "AGENT", "prompt": "exact words given to Claude Code", "platforms": ["android"],
          "allowedTools": ["mcp__mobile-mcp__*", "Read", "Write", "Grep", "Glob"], "expect": "pass",
          "writes": "course/lessons/<id>-<slug>/<file it should create>"}
```

The lane runs `claude -p "<prompt>" --mcp-config .mcp.json --allowedTools ...` in the repo, records the Android
screen for the whole session, and turns the session's real tool calls into the terminal lines. Write the narration
for what the agent is EXPECTED to do, in general terms ("it reads the element list, signs in, ..."), and put a
`TODO(verify)` in notes.md: the narration is checked against the real session after recording and adjusted.
Never promise exact agent output. Reference: course/video/lectures/01-02-code/spec.json.

### `notes.md`

Anything the recording lane must know: what screen the app must start on, data that must exist, what the deliberate
failure is, any `TODO(verify)`.

## How the narration must sound (the owner's rules)

- Like Tejasvi explaining to a colleague at his desk: contractions, short sentences, "here's the thing",
  "notice what's missing", "and that's the whole trick". Never "In this lecture we will", never textbook phrasing.
- **Every transition is spoken**: "Now let's see this in code." "So from this we learn that..." "With that in place,
  let's..." Each scene starts by connecting to the one before it.
- While code types: say what it does AND why we write it this way. Explain the important method in a `method` step.
  Never a silent or rushed step; a `type` step's `say` is at least one full sentence.
- Spell code for the ear: "get by test ID", "at mobilewright slash test", "npx mobilewright test", "mask true".
- Facts: only what is verified in this repo or the 1.0.1 docs. Be honest about limits (see `docs/VERIFIED.md`).

## Do not

- Run `mobilewright test` (one device lane runs everything, in order; two runs at once break each other).
- Touch `src/`, `tests/`, `demo-app/` or another writer's lectures. Commit nothing.
