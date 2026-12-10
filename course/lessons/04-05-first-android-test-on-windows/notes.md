# 4.5 First Android test on Windows: notes for the recording lane

Record on Windows 11 (all MANUAL, all terminal output TODO(verify: record on Windows)). Phone: ANDROID
(`04-05/android-home.png`, videos from `test` and `smoke`); 'report' step shows a "REPORT" still. File `first-test.ps1`.

## Sources
- Steps from docs/SETUP-WINDOWS.md 7-9 (`npm ci`, doctor, devices, `--project=android --grep "@smoke"`, `npm run report`).
- Why always `--project=android`: the local target has ios + android projects; Windows has no iPhone. I did NOT claim what
  happens without the flag (docs/VERIFIED.md issue 10 shows an unallocatable platform waits for `allocationTimeout`).
- "Unsupported platform: win32-x64" and the antivirus tip: docs/SETUP-WINDOWS.md troubleshooting.

## TODO(verify)
- What the doctor's iOS block shows on Windows (narration: "if you see red under iOS, that's expected").
- That forward slashes in the test path work in PowerShell.
- The lesson file from 1.1 has no "Save Password?" issue on Android (true on the Mac lane).
