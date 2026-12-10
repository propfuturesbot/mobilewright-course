# 4.3 Environment variables and PATH: notes for the recording lane

Record on Windows 11 (all MANUAL, all terminal output TODO(verify: record on Windows)). No phones. File `env.ps1`.

## Sources and TODO(verify)
- ANDROID_HOME and Path lines: docs/SETUP-WINDOWS.md step 4 (the SDK at `$env:LOCALAPPDATA\Android\Sdk`), split over
  lines to stay within 68 characters. No user-specific path is hardcoded.
- JAVA_HOME via `Split-Path (Split-Path (Get-Command java).Source)` is mine (the docs do not set JAVA_HOME; doctor only
  warns without it). Verify Get-Command returns the Microsoft JDK's `bin\java.exe` and not a shim.
- The docs say to run the variable commands in an Administrator PowerShell; for "User" variables a normal window should
  work too. The narration does not mention admin for this lecture: verify and adjust if needed.
- The `before` step assumes `adb` is not recognised before the script runs.
- Paths in the real output contain the Windows user name: blur or keep a neutral account name.
