# 3.3 Xcode and your first iPhone simulator: notes for the recording lane

Shape: opener -> IDE segment (`03-03-code/spec.json`). One phone: iPHONE still `03-03/ios-home.png` (from the `boot` recording).
File: `setup.sh` (bash). Commands that change the machine (`xcode-select -s`, `-downloadPlatform`) are typed, not run.

## Runs
- `version`, `iphones`, `booted`: real output captured on this Mac 2026-12-09 (Xcode 27.2 / 27B52; six available iPhones;
  iPhone 18 Pro booted). Run with `source tools/env.sh` (it sets DEVELOPER_DIR).
- `boot`: MANUAL, shut the simulator down first, then boot it on camera (see spec `what`).
- `autofill`: `npm run setup:ios-simulator`, iOS screen recorded. The terminal text in the spec is my expected output
  (TODO(verify)); replace with the real one. It is a mobilewright run: only the device lane runs it.

## Facts
- The "Save Password?" sheet and the setup script: docs/VERIFIED.md known issues, tools/simulator-setup/.
- docs/SETUP-MAC.md step 7 says `xcrun simctl boot "iPhone 16"`: this Xcode (27.2) has no iPhone 16, so the lecture
  uses "iPhone 18 Pro" and says so. Suggest updating the doc (not my file).
- TODO(verify): "the first boot takes a little while" and the Settings path narrated in run_autofill
  (General > AutoFill & Passwords > switch), from autofill-off.setup.ts; check against the recording.

## Recorded 2026-12-10

- This Mac's Xcode 27.2 has no Simulator.app, so `open -a Simulator` fails ("Unable to find application named
  'Simulator'"). setup.sh step 4 now uses `xcrun simctl bootstatus "iPhone 18 Pro"` (waits for the boot; real output
  in terminal.boot); `run_boot` says `open -a Simulator` works only when Xcode has the Simulator app and that tests
  need no window. docs/SETUP-MAC.md still says `open -a Simulator` (not changed).
- `boot`: real boot recorded with `xcrun simctl io recordVideo` after a shutdown (Apple logo ~4 s, then home).
- `autofill`: AutoFill was already off; the setup test opened Settings > General > AutoFill & Passwords and left it
  off (narration says so). `version`/`iphones` kept from 2026-12-09 (shut-down state).
