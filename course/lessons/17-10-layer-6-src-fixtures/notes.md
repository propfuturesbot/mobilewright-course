# 17.10 notes for the recording lane

- Type: demo (framework walk). Opener (`opener.md`, ~70 s) + IDE segment (`video/lectures/17-10-code/spec.json`).
  No phones.
- Code shown: `index.ts.txt` here is an EXCERPT of `src/fixtures/index.ts` (73 lines), re-wrapped to <= 68
  characters. Left out: 18 of the 19 import lines, folded into one comment (they import webExpect, the data, the two
  flows, eight screen classes incl. TabBar, links, answerPermissionPrompts, Navigator and the Platform type).
  One string was split in two with `+` because it is longer than a line on its own: the `os` fixture's error
  message ('No platform set. Every project in ' + 'mobilewright.config.ts must set use.platform.'), which gives
  the exact same text. Everything else was checked token-for-token against the real file. 79 lines.
- "Fixtures are lazy": Playwright Test behaviour (a fixture is set up only for tests that use it, directly or
  through another fixture); docs/ARCHITECTURE.md says the same ("storesScreen is not asked for, so it is not
  built"). Lecture 12.3 introduced it.
- Rules named: T1 (tests import only from src/fixtures), T7 (no `new XScreen(` / `new XFlow(` in tests).
- Runs (terminal only): `imports` = `grep -rho "from '[^']*'" tests | sort | uniq -c` (real output at writing
  time: `   8 from '../../src/fixtures'`); `lint` = `npm run lint:framework` (real output at writing time).
