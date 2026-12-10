# 18.5 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~80 s) + IDE segment `course/video/lectures/18-05-code/spec.json`.
- Code file: `nearest-store.spec.ts.txt`, a faithful copy of `tests/stores/nearest-store.spec.ts`, wrapped to 68
  characters. One change of form only: the fixme reason string (70 characters) is split into two strings joined with
  `+`; the resulting string is identical.
- **Android is fixme** (docs/VERIFIED.md known issue 2: `setGeolocation` does not reach the app on the local API 36
  emulator). The narration says so in the opener, in the `open` step and in the run.
- Run: `npx mobilewright test tests/stores --workers=2`, `platforms: ["ios"]`: only the iPhone does anything, so only
  its screen is recorded. Android's still for the phone panel reuses `18-02/android-login.png`.
- Expected terminal: 4 passed (iOS), 4 skipped (Android).

## TODO(verify)

- Whether the list reporter prints the skipped Android tests as lines (the placeholder shows only the totals).
  Trim to 8 lines either way.
