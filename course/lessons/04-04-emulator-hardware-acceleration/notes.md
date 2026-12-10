# 4.4 Emulator hardware acceleration: notes for the recording lane

Record on Windows 11 (all MANUAL, all terminal output TODO(verify: record on Windows)). Phone: ANDROID still
`04-04/android-home.png`; 'avd' step shows an "ANDROID STUDIO" still (`04-04/device-manager.png`). File `accel.ps1`.

## Sources
- `Enable-WindowsOptionalFeature -Online -FeatureName HypervisorPlatform -All` + restart: docs/SETUP-WINDOWS.md step 5.
- `Get-WindowsOptionalFeature` check, `Restart-Computer`: standard PowerShell (TODO(verify) output).
- WHPX recommendation, BIOS VT-x/SVM, no nested VMs, `emulator -accel-check` and its "WHPX(...) is installed and usable"
  line, and AEHD being sunset on 2026-12-31: developer.android.com/studio/run/emulator-acceleration (read 2026-12-09).
- AVD creation in Virtual Device Manager (Pixel 8, API 36): docs/SETUP-WINDOWS.md step 6.

## TODO(verify)
- Terminal command lines `check` and `enable` are long on one line; wrap them like the file if they overflow the panel.
- Whether HypervisorPlatform was already Enabled on the recording machine (narration covers both).
- 'start' terminal is a placeholder line; replace with whatever is useful (or `adb devices` output).
