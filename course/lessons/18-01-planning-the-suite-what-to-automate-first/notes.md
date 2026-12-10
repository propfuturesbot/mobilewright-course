# 18.1 notes

- Type: concept (CourseSmith only, `length="precise"`). No IDE segment, no recordings.
- Facts used, all from the repo: 31 tests (`tests/`, the stores loop makes 4); 6 tagged `@smoke` (auth/login, menu,
  cart/order first test, navigation "a link fills the cart", settings "shows who is signed in", stores tokyo);
  `docs/BEST-PRACTICES.md` §8 (smoke: "about ten tests", every pull request; regression nightly);
  `docs/scenarios/README.md` (P1 -> @smoke, P2 -> @regression, P3 nice to have; "Won't automate" with a reason);
  `docs/scenarios/sign-in.md` SIGN-010 (spinner, won't automate, "under a second"); `docs/scenarios/ordering.md`
  ORD-007 (not automated; it is the section 18 exercise in COURSE.md).
- Per-folder counts in scene 8: auth 5, menu 6, cart 6, stores 4, settings 5, help 2, navigation 3.
- Scene 4's grid positions are a teaching judgement, not data.
- Outro names 18.2 "Sign-in tests".
