# 15.7 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~70 s) + IDE segment (`video/lectures/15-07-code/spec.json`), file
  `troubleshooting.sh` (`"language": "bash"`). No test file; phones are stills only (both booted, Brew Stop not needed).
- Runs (terminal only): `doctor` = `npx mobilewright doctor`; `devices` = `npx mobilewright devices`. Commands 2, 3, 5
  and 6 are typed, not run. Do NOT run 5 or 6 during recording.
- doctor facts (`node_modules/mobilewright/dist/cli.js`, `dist/commands/doctor.js`, 1.0.1): options `--json` and
  `--category system|ios|android`; each check has id, name, category, status ok|warning|error, version, path, details,
  fix; exit code 1 if any check is an error. Check names on macOS: macOS, Git, Node.js, npm, mobilecli, mobilecli
  devices, Xcode, Xcode Command Line Tools, iOS Simulators, Java (JDK), JAVA_HOME, ANDROID_HOME, ADB (Android Debug
  Bridge), ADB Devices, Android Emulator, Android SDK Platforms, Android Build Tools.
- Troubleshooting list sources: docs/VERIFIED.md (two runs at once -> WebSocket 1006; "Open in Brew Stop?" -> launchApp
  timed out in ~1 ms, cleared by restarting the simulator; Save Password sheet; Android geolocation; WebView hang that
  froze adb until a cold boot); "agent not installed, run `npx mobilewright install --device <id>`" is
  `@mobilewright/driver-mobilecli/dist/agent.js`; docs/SETUP-MAC.md troubleshooting table; AVD name `Pixel_8_API_36`.
- Outro names 16.1 "Why structure matters: the 300-test problem" (COURSE.md).

## TODO(verify)

- Replace `terminal.doctor` and `terminal.devices` with the real output (the doctor layout, symbols and any warnings;
  the devices table columns). If doctor shows a warning on this Mac, keep it: the narration covers warnings.
- Line 15 uses the simulator name "iPhone 18 Pro" (VERIFIED.md); `xcrun simctl boot` accepts a name or UDID.
- `adb emu kill` + `emulator -avd Pixel_8_API_36 -no-snapshot-load` as the cold boot (standard Android tooling; the
  repo only says "cold-booted"). Confirm this is how it was done.
- The `l8_type` step says agents appear in "the agent sections of this course" — check COURSE.md for the exact section
  name/number and say it if you like.
