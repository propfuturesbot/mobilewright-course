# 4.3 Environment variables and PATH: notes for the recording lane

Record on Windows (all MANUAL; terminal output recorded on real Windows 2026-12-10, see "Windows lane" below). No phones. File `env.ps1`.

## Sources and TODO(verify)
- ANDROID_HOME and Path lines: docs/SETUP-WINDOWS.md step 4 (the SDK at `$env:LOCALAPPDATA\Android\Sdk`), split over
  lines to stay within 68 characters. No user-specific path is hardcoded.
- JAVA_HOME via `Split-Path (Split-Path (Get-Command java).Source)` is mine (the docs do not set JAVA_HOME; doctor only
  warns without it). VERIFIED (2026-12-10): `(Get-Command java).Source` is
  `C:\Program Files\Microsoft\jdk-17.0.21.103-hotspot\bin\java.exe` (no javapath shim), so JAVA_HOME becomes the JDK
  folder, and `npx mobilewright doctor` shows JAVA_HOME green.
- NOT VERIFIED: whether a normal (non-admin) window is enough. The lane could only run elevated (SSM runs as SYSTEM).
  "User" variables do not need admin by design; the narration still does not mention admin.
- VERIFIED: `adb` is not recognised before the script runs (terminal `before` is the real error, first two wrapped
  lines; an interactive window also prints `At line:1 char:1` and the CategoryInfo lines under it).
- Paths: the lane's profile folder was C:\Users\you, so the real output already shows a neutral account name.

## Windows lane recording (2026-12-10)

Windows Server 2025 on EC2 via SSM (see 4.2 notes). Lines 1-16 of env.ps1 ran unchanged, then a new PowerShell process
(the equivalent of a new window: Path and user variables re-read from the registry) gave terminal `after`: real output.
`adb version` prints a 4th line, `Running on Windows 10.0.26100`, cut to stay within 8 lines.
Lane-only gotcha (not for students): an SDK under `C:\Windows\system32\config\systemprofile` (the SYSTEM account's
profile) makes adb.exe exit with 0xC0000135 (DLL not found); the same file runs from any other folder. The lane moved the
SDK to C:\Users\you\AppData\Local\Android\Sdk. No narration change needed.
