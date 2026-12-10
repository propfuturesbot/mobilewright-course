# 4.5 First Android test on Windows: notes for the recording lane

Record on Windows (all MANUAL; terminal output recorded on real Windows 2026-12-10, see "Windows lane" below). Phone: ANDROID
(`04-05/android-home.png`, videos from `test` and `smoke`); 'report' step shows a "REPORT" still. File `first-test.ps1`.

## Sources
- Steps from docs/SETUP-WINDOWS.md 7-9 (`npm ci`, doctor, devices, `--project=android --grep "@smoke"`, `npm run report`).
- Why always `--project=android`: the local target has ios + android projects; Windows has no iPhone. I did NOT claim what
  happens without the flag (docs/VERIFIED.md issue 10 shows an unallocatable platform waits for `allocationTimeout`).
- "Unsupported platform: win32-x64" and the antivirus tip: docs/SETUP-WINDOWS.md troubleshooting.

## TODO(verify), resolved by the Windows lane (2026-12-10)
- VERIFIED, narration CHANGED: on Windows the doctor has **no iOS section at all** (not red iOS checks). Sections are
  System and Android only; summary `15 ok · 2 warnings` (warnings: "mobilecli devices: 0 devices found" because the
  emulator was still booting, and "Windows Defender SDK Exclusion: could not read Defender exclusions"); exit code 0.
  Changed: spec `run_doctor` and `remember` (say + point), and opener scene 4.
- VERIFIED: forward slashes in the test path work in PowerShell (`course/lessons/01-01-one-test-two-phones`); the list
  reporter prints the path back with backslashes. On Windows Playwright's list reporter prints `ok` / `x` / `-`
  instead of the tick and cross.
- VERIFIED: no "Save Password?" issue on Android: the 1.1 sign-in test passed first time (1 passed, 18.5 s).

## Windows lane recording (2026-12-10), what was verified and what differed
- `ci`: real output (npm 11.21.3, Node 26.15.0) on Windows Server 2025: `added 110 packages ... in 13s`, 18 s in total
  including the npm update notice (cut). `git clone` of the public repo worked.
- `doctor`: excerpt of the real run on Windows Server 2025 (Android block + Summary; the `Windows Hypervisor Platform`
  tick line is cut to stay within 8 lines). On machine 2 (Windows Server 2022) the doctor also warned "Windows 11 is
  recommended" and could not see winget; that run is not shown.
- `devices`, `test`, `smoke`: real runs on machine 2 (EC2 m5zn.metal, Windows Server 2022, Pixel 8 API 36 emulator,
  WHPX). The `devices` table's column padding is condensed. `test` is the 3-line backtick command as in the file.
- Videos: `test-android.mp4` (adb shell screenrecord, home screen -> Brew Stop install/launch -> sign-in -> menu);
  `test-android-t.mp4` starts at the first Brew Stop frame (18.25 s). `smoke-android.mp4` is the whole run (89 s);
  `smoke-android-t.mp4` is a 21 s highlight (53 s -> 74 s: sign-in, menu, a latte, cart, "Order placed").
- `android-home.png`: the settled home screen of the same emulator, captured 5 minutes before the test run (the
  capture taken right before the run shows the launcher before its icons had loaded).
- `report.png`: the lane zipped the run's `mobilewright-report/` folder (`npm run report` really did print `Serving
  HTML report at http://localhost:9323`), and the page was rendered on the Mac with Playwright's screenshot command
  (the Windows box had no desktop or browser session). Its date line shows the Mac's time zone.
- **Smoke run and the emulator console token (narration CHANGED).** The FIRST smoke run on the fresh emulator was
  7 passed, 1 failed: `tests/stores/nearest-store.spec.ts` (Android `fixme`) failed in its `afterEach`,
  `device.setGeolocation(null)` -> `RpcError: failed to clear location: emu geo fix: KO: unknown command, try 'help'`.
  Cause: the emulator console requires the token in `%USERPROFILE%\.emulator_console_auth_token`, and `adb emu`
  (which mobilecli uses) did not authenticate. Proof: a raw console session answered `KO` before `auth <token>` and `OK`
  after; with the token file emptied (Google's documented way to turn console auth off) and the emulator restarted,
  `adb emu geo fix` worked and the same smoke command gave **7 passed, 1 skipped**, which is what the spec now shows
  (terminal, video and report are from this second run). Caveat: the lane ran as SYSTEM with a redirected profile
  folder, so whether a normal Windows 11 user hits the failure is NOT verified. If they do, the fix is
  `Set-Content "$env:USERPROFILE\.emulator_console_auth_token" ""` and restarting the emulator (worth a line in
  docs/SETUP-WINDOWS.md troubleshooting; not my file). Narration changed: `run_smoke` ("seven green; the
  nearest-store check is skipped on Android, the same as on a Mac") and `report` ("every test that ran is green,
  and the skipped one is marked as skipped").
