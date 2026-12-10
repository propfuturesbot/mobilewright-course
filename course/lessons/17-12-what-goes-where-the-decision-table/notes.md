# 17.12 notes for the recording lane

- Type: concept. CourseSmith only (`concept.md`, ~5.5 min). Last lecture of Section 17. The final scene names
  18.1 "Planning the suite: what to automate first" (COURSE.md); no "Thanks for watching" (CourseSmith's closing
  card says it).
- The decision table (scene 8) is docs/ARCHITECTURE.md "Where does X go?", row for row (the "test account" row is
  split into values + role as in that table).
- The four Remember points (scene 10) are COURSE.md Section 17's Remember list.
- Examples on the cards: `get saveName() { return this.id('settings-save'); }` is real
  (src/screens/settings.screen.ts); `stores: \`${SCHEME}stores\`` is real (src/utils/deeplinks.ts).
  `users.manager` in scene 6 is a HYPOTHETICAL new role, used only to show where it would go; it does not exist
  in src/data/users.ts. "$7.00" is a made-up total for the example.
- "No test ID? Ask the developers": docs/BEST-PRACTICES.md rule 14, CLAUDE.md.
- Rules named: T2, T3, S1, F1, C1, T6, C2, C3 (all exist in tools/check-framework.mjs).
