# 12.7 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~60 s) + IDE segment (`video/lectures/12-07-code/spec.json`).
- Start: sign-in screen, no remembered user. iPhone AutoFill off (test 1 signs in successfully).
- Two runs, keys `smoke` (`--grep @smoke`, 2 tests) and `invert` (`--grep-invert @smoke`, 4 tests). No failure.
- Facts: `{ tag: ['@smoke'] }` / `['@regression']` style is what every test in tests/ uses; `npm run test:smoke` is
  `mobilewright test tests --grep @smoke` (package.json); `-g/--grep` and `-G/--grep-invert` are flags of
  `mobilewright test` (node_modules/mobilewright/dist/cli.js). Error texts: "Wrong email or password",
  "This account is locked" (demo-app/src/screens/LoginScreen.tsx).
- TODO(verify): whether the list reporter prints the tags after the title (terminal lines are a guess).
- TODO(verify): "grep searches the name as well as the tags" is Playwright's documented behaviour (grep is matched
  against the title path including tags); confirm once with `--list`.
