# 29.3 notes for the recording lane

- Type: demo. Opener (4 scenes, about 90 s) + TWO IDE parts, joined in this order; only 29-03b has the outro:
  - `29-03-code`: file `apps.ts.txt` shown as env.ts: the `apps` block of src/config/env.ts and the two `local`
    projects of src/config/targets.ts, re-wrapped to 68 chars (same code). Run `ls`: `ls -lh apps`, real, terminal
    only (sizes on 2026-12-09: BrewStop-sim.zip 17M, BrewStop.apk 66M; the narration does not say sizes).
  - `29-03b-code`: file `build-once.yml`, an ILLUSTRATIVE workflow that is NOT in .github/ (line 1 says so). It shows
    the company pattern: a build job uploads the APK as an artifact; a test job downloads it and sets `ANDROID_APP`.
    Valid YAML (checked with Ruby). No runs.
- Fact used: `installApps` installs the file unless the app is already installed on the device
  (node_modules/@mobilewright/test/dist/fixtures.js: `client.isAppInstalled` before `device.installApp`).

## TODO(verify)

- build-once.yml has never run. In particular: whether `tools/build-apps.sh android` works on ubuntu-latest after
  `npm ci --prefix demo-app` (expo prebuild + gradle; the script itself is unchanged and was only run on the owner's
  Mac). The narration presents it as the pattern, not as a tested workflow; keep it that way unless it is run.
