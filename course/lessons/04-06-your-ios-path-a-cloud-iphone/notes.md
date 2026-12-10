# 4.6 Your iOS path: a cloud iPhone: notes for the recording lane

No TestingBot account yet: the one recording is MANUAL and must not be faked. Phone: iPHONE still
`04-06/ios-cloud-login.png` (cloud iPhone), video from `cloud`.

## Files
- The file shown is `.env` at the repo root. It is stored here as `env.txt` because `.env` is git-ignored everywhere
  (.gitignore) and would never be committed. The walk starts at `MW_TARGET=local`; the `switch` edit makes it
  `testingbot`. Placeholders only: never show real keys.

## Sources
- MW_TARGET values, TestingBot keys, `--project=ios --grep "@smoke"`: docs/SETUP-WINDOWS.md "iOS from Windows",
  .env.example, src/config/targets.ts (testingbot: iPhone simulator, apps from apps/, 30 s timeouts).
- Real iPhones need a signed .ipa (IOS_IPA); mobilenext is real devices only: docs/CLOUD.md.
- Cloud iPhones cannot be configured, so the framework taps "Not Now" on the Save Password sheet
  (docs/VERIFIED.md; src/screens/login.screen.ts dismissSavePasswordIfShown). Hence smoke tests, not the 1.1 file.

## TODO(verify)
- The whole run: CLOUD.md says no provider has been run from this repo. If it fails, the narration must change.
- Which cloud provider is cheapest for students: not confirmed (COURSE.md section 4 "Verify on device").
- Terminal output and the claim "slower, every tap crosses the internet" against the real run.


## Recorded 2026-12-10

- Recorded from macOS (same command as PowerShell; narration says so): `npx mobilewright test ./tests --project=ios --grep "@smoke"` on TestingBot (free plan): 5 passed, 1 failed (tokyo: setGeolocation 'Method is not implemented' on TestingBot iOS simulators; narrated in why_smoke). Video = TestingBot session video via REST API (/v1/tests/<id>). Shown path uses ./tests (issue 13).
