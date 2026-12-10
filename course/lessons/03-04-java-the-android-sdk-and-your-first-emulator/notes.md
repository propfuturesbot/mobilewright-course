# 3.4 Java, the Android SDK and your first emulator: notes for the recording lane

Shape: opener -> IDE segment (`03-04-code/spec.json`). One phone: ANDROID still `03-04/android-home.png` (from `start`).
File: `setup.sh` (bash), from docs/SETUP-MAC.md steps 3-5 and 7. The PATH line of the doc was split into three
`export PATH=...` lines to stay within 68 characters (same result).

## Runs
- `java`, `sdk`, `devices`: real output captured 2026-12-09 with `source tools/env.sh` (OpenJDK 17.0.21.1,
  adb 1.0.41 / 37.0.3, avd Pixel_8_API_36, emulator-5554).
- `start`: MANUAL. The lane's emulator normally runs headless; this one recording needs a window. Restore afterwards.

## TODO(verify)
- `emulator -avd` first output lines (terminal.start is a placeholder).
- On this Mac the doctor reports SDK platforms "API 37 (latest)" and build tools 37.0.0 installed besides the
  documented android-36 packages; the narration only mentions 36, which is what the AVD uses.

## Recorded 2026-12-10

- `start`: windowed cold boot recorded with `adb emu screenrecord` (in-guest screenrecord fails before /sdcard
  is ready); 34 s Google logo -> home. terminal.start = the emulator's first real INFO lines. Emulator restarted
  headless afterwards (`-no-window -no-audio -no-boot-anim -no-snapshot-load -gpu swiftshader_indirect`).
