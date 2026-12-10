# 3.6 Install Brew Stop on both phones: notes for the recording lane

Shape: opener -> IDE segment (`03-06-code/spec.json`). Phones: both home screens (`03-06/ios-home.png`,
`03-06/android-home.png`), captured AFTER uninstalling Brew Stop (see spec `what`). File: `install.sh` (bash).

## Runs
- `ls`, `check`: real output captured 2026-12-09 (`ls -1 apps`; package:com.mwcourse.brewstop; simctl listapps lines).
- `adb_install`, `ios_install`: MANUAL, so the install is visible (uninstall first). Real output replaces the TODO lines.
  These are installs on the lane's simulator/emulator: only the recording lane does them. The app ends installed again,
  so the next lectures are unaffected. Delete /tmp/brewstop afterwards.

## Facts
- installApps paths and the order "check file -> allocate -> install -> launch bundleId": course/lessons/11-03 notes and
  src/config/targets.ts (ios: apps/BrewStop-sim.zip, android: apps/BrewStop.apk). Bundle ID com.mwcourse.brewstop
  (src/config/env.ts).
- TODO(verify): narration "When it says success" (adb install prints "Success" on this adb version?) and "Brew Stop on
  the iPhone's home screen" after simctl install.
