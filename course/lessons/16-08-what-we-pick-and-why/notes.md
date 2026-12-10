# 16.8 notes for the recording lane

- Type: concept. CourseSmith only (`concept.md`, ~4.5 min). Last lecture of Section 16; next is 17.1
  "The repo layout and the seven layers".
- Source: docs/ARCHITECTURE.md "What this framework is" (the reasons in scenes 2-3 are its four bullets, nearly
  word for word) and "The six layers" (the repo's docs count six layers in `src/` plus tests; COURSE.md and
  CLAUDE.md count seven including tests: this lecture says seven, as COURSE.md does).
- Layer order and folders: CLAUDE.md "The layers (import only downwards)".
- Scene 6: "nothing in src ever imports from a test" is in docs/ARCHITECTURE.md. Note: the import rule itself is
  NOT checked by `tools/check-framework.mjs` (no rule there parses imports between src layers); T1 checks only that
  tests import from src/fixtures. The narration does not claim the checker enforces the direction.
- Scene 8 lists only rules that exist: T1 (tests import only from src/fixtures), S2 (screens locate by test ID),
  S1/F1 (no expect in screens/flows).
- "a team can learn this framework in a day ... Screenplay would take a week": docs/ARCHITECTURE.md.
- Ends on the next-lecture scene; no "Thanks for watching".
