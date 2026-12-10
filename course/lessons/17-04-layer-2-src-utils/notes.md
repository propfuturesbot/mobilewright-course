# 17.4 notes for the recording lane

- Type: demo (framework walk). Opener (`opener.md`, ~70 s) + IDE segment (`video/lectures/17-04-code/spec.json`).
  No phones.
- Code shown: `utils.ts.txt` here = all four files of `src/utils/` (deeplinks.ts, navigator.ts, dialogs.ts,
  platform.ts) one after the other, each introduced by a `// ── src/utils/<file> ──` line. Each part is the whole
  real file re-wrapped to <= 68 characters; each was checked token-for-token against the real file. 126 lines; the
  editor scrolls. Tab name "src/utils (4 files)".
- Rules named: C2 (deep links only in src/utils/deeplinks.ts) and C3 (`.openUrl(` only in src/utils/navigator.ts).
- Story in the opener: docs/VERIFIED.md, "iPhone: 'Open in Brew Stop?' prompt" (later tests failed in about 1 ms,
  even in later runs; navigator taps Open; C3 forbids openUrl elsewhere).
- `waitFor` "returns the moment the button appears": Locator.waitFor waits for the state, with the given timeout.
- "The store finder tests in section 18 use this": `tests/stores/nearest-store.spec.ts` calls
  `answerPermissionPrompts(screen, 'accept')`; lecture 18.5.
- "as you'll see in lecture 17.6": BaseScreen holds `os`; the platform-different steps example (`ItemScreen.goBack`)
  is shown in 17.6's narration.
- Runs (terminal only): `doors` = `grep -rn "brewstop://\|openUrl(" src tests | cut -d: -f1,2` (real output at
  writing time: `src/utils/navigator.ts:21` then `src/utils/deeplinks.ts:2`); `lint` = `npm run lint:framework`
  (real output at writing time).
