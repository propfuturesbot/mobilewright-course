# 32.3 notes for the recording lane

Two IDE segments, in order: `32-03-code` (the skill, a failed run, the real agent session) and `32-03b-code` (the
diagnosis the agent wrote, then remember + outro).

- `SKILL.md.txt` (shown as `SKILL.md`) is `.claude/skills/triage-failure/SKILL.md` re-wrapped to 68 characters,
  with its classification table turned into a four-item list and the flaky-test command split over two lines.
  Same words otherwise. The narration says so.
- Recordings, in this order (record.py runs them in key order):
  1. `fail`: writes a broken copy of 01-02's cart test to `course/lessons/32-03-the-triage-failure-skill/cart.spec.ts`
     (`item-size-small` -> `item-size-short`) and runs it on Android. Expect fail. The copy STAYS until `cleanup`, so
     the agent can read it.
  2. `agent-prompt`: MANUAL, nothing to do. Delete `terminal["agent-prompt"]` from the spec before recording if you
     want the real prompt's first lines instead of my paraphrase.
  3. `agent`: AGENT, no phone recorded (`platforms: []`), tools Read/Grep/Glob/Write only, no Bash. **Before it,
     delete `diagnosis.md` from this folder** (the committed one is my draft, so `32-03b-code` builds and the checker
     passes; `writes` must be produced by the real session).
  4. `cleanup`: `rm -f .../cart.spec.ts`. If the lane stops early, delete that file by hand: it fails on purpose.
- Works with no GitHub at all: the evidence is the local `test-results/` and `mobilewright-report/`.

## TODO(verify)

- After recording, `32-03b-code` must match the agent's real `diagnosis.md`: re-time the `type` steps
  (`showLines`/`typeFrom`), fix every mark (exact substrings), and rewrite the narration of `t_summary`, `t_what`,
  `t_class`, `why_evidence`, `t_unknown` and `grade`. Keep every line <= 68 (re-wrap if the agent didn't).
- `agent` narration ("reads the skill, the JUnit file, the error context, searches the view tree for the size
  buttons, writes") is a prediction; match it to the real tool calls in the terminal.
- The cost line at the end of the agent's terminal is real (record.py); 32.6 refers to "that number".
- If the view tree isn't saved (see 32.2 TODO), the agent can't cite it: expect a lower confidence and adjust.


## Recorded 2026-12-10

- First take (2026-12-10) read this folder's notes.md (which names the break). Recordings now move notes.md/opener.md out of the folder during the agent run (fail cmd) and back in cleanup. Clean take: 15 turns, 40 s, test bug high; it could not find the view tree on disk (it lives inside the report page). 32-03b re-authored to the real diagnosis.
