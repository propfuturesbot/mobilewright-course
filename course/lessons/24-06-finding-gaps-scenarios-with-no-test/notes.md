# 24.6 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~70 s) + IDE segment `24-06-code`: a grep in the terminal, then a text-only
  agent session, then the agent's `gaps.md` (`"language": "markdown"`). No phones.
- Run `grep`: `grep -h "| P[12] | Not automated" docs/scenarios/*.md` in the repo root, terminal only. Real output on 2026-12-09: the five lines in `terminal.grep`
  (SIGN-006, SIGN-007, ORD-007, ORD-010, ORD-013).
- AGENT `agent`: real repo, writes only `gaps.md` in this folder. No phone (`platforms: []`). It may run
  `npx mobilewright test --list` (no device needed for a list).
- `gaps.md` here is the writer's **placeholder**; its facts are true on 2026-12-09 (checked by reading
  `docs/scenarios/*.md` and `docs/VERIFIED.md`): ORD-009's "Automated by" is "—" while its Status names the test;
  ORD-001 / ORD-004 / ORD-005 / ORD-009 Status lines say "not yet verified on a device", VERIFIED.md says pass
  (ORD-009: failed once on iOS). After recording: `python3 ../23-02-claude-md-the-projects-handbook/softwrap.py
  gaps.md gaps.md.txt`.

## TODO(verify)

- Rewrite `gaps_type`, `self_type`, `stale_type`, `fix` from the real `gaps.md` (and the `showLines` / `typeFrom`
  boundaries). If the agent misses the ORD-009 contradiction or the stale lines, say so: "it found X; it missed Y,
  which I'll show you" is a fine, honest lecture.
- Section 24.4's ordering excerpt and this lecture must agree if the owner fixes the catalog before recording.

## Recorded 2026-12-10

- Clean session (placeholders and notes/opener moved out during the run). AGENT 19 turns, 74 s: same five gaps as
  the grep, the ORD-009 contradiction, four stale Status lines, two tests that check less than their scenario, and
  "docs/VERIFIED.md disagrees with itself" on ORD-009 iOS. gaps.md.txt via softwrap.py; steps re-authored as reveals.
