# 4.4 Emulator hardware acceleration: notes for the recording lane

Record on Windows (all MANUAL; terminal output recorded on real Windows 2026-12-10, see "Windows lane" below). Phone: ANDROID still
`04-04/android-home.png`; 'avd' step shows an "ANDROID STUDIO" still (`04-04/device-manager.png`). File `accel.ps1`.

## Sources
- `Enable-WindowsOptionalFeature -Online -FeatureName HypervisorPlatform -All` + restart: docs/SETUP-WINDOWS.md step 5.
- `Get-WindowsOptionalFeature` check, `Restart-Computer`: standard PowerShell (TODO(verify) output).
- WHPX recommendation, BIOS VT-x/SVM, no nested VMs, `emulator -accel-check` and its "WHPX(...) is installed and usable"
  line, and AEHD being sunset on 2026-12-31: developer.android.com/studio/run/emulator-acceleration (read 2026-12-09).
- AVD creation in Virtual Device Manager (Pixel 8, API 36): docs/SETUP-WINDOWS.md step 6.

## TODO(verify), resolved by the Windows lane (2026-12-10)
- Terminal `check` and `enable` command lines are now wrapped like the file (backtick + `>>` continuation).
- HypervisorPlatform was **Disabled** on the recording machine (fresh Windows Server 2025 AMI). `check` is the real
  output with `Description` dropped (it is one long line); `enable` is the real result object (`RestartNeeded : True`).
  Interactively, `Enable-WindowsOptionalFeature` then asks whether to restart now; the lane runs non-interactively, so
  the exact wording of that prompt was not captured (the prompt exists: the non-interactive run failed with "Read and
  Prompt functionality is not available" until a restart answer was supplied). Narration ("tells us a restart is
  needed") is true.
- `accel` is the real output after the restart: `WHPX(10.0.26100) is installed and usable.`
- `start` terminal: the Device Manager line plus the real `adb shell getprop sys.boot_completed` -> `1` the lane used
  to know the boot had finished. `devices` is real (`emulator-5554   device`; the tab is shown as spaces).

## Windows lane recording (2026-12-10), what was verified and what differed
- Machine 1 (check, enable, accel): EC2 m8i.2xlarge, Windows Server 2025, AWS nested virtualization. WHPX reported
  "installed and usable", but the Pixel 8 API 36 emulator then needed 7+ minutes to reach adb and never finished
  booting in 14 minutes (System UI ANRs). That is the narration's own warning ("don't run it inside another virtual
  machine") observed for real; no narration change.
- Machine 2 (start video, devices, stills): EC2 m5zn.metal (bare metal), Windows Server 2022 (the Server 2025 AMI is
  UEFI-only and metal instances boot legacy BIOS only), WHPX(10.0.20348) installed and usable. Cold boot to
  `sys.boot_completed=1`: 222 s the very first time (first-boot optimisation), then 70-115 s. "A reasonable time, not
  ten minutes" is true.
- NOT VERIFIED (still MANUAL): the Android Studio Device Manager steps and the still `04-04/device-manager.png`. The
  lane had no desktop session, so the AVD was created with `avdmanager create avd -n Pixel_8_API_36 -k
  "system-images;android-36;google_apis;x86_64" -d pixel_8` (only x86_64 is offered for API 36 google_apis on this
  host). Its default RAM (2 GB) was raised to 4 GB; the emulator ran with `-gpu swiftshader_indirect` (no GPU on EC2).
- `start-android.mp4` is the emulator's own recording (`adb emu screenrecord`, because `adb shell screenrecord` cannot
  record before Android has booted) from launch to the home screen. `start-android-t.mp4` = 26.0 s (first non-black
  frame) to 83.45 s, then the last frame held. It stops just before a "System UI isn't responding" dialog that
  appeared right after boot with the software GPU; that dialog is not in the trimmed clip. The clip is long (57 s of
  boot): speed it up in the edit if the step needs it.
- `android-home.png`: the settled home screen of the same emulator, captured with `adb exec-out screencap` after the
  first cold boot on machine 2 (no dialog on screen).

## Desktop lane (2026-12-10): Device Manager, VERIFIED

- Same desktop box as 4.2. Without nested virtualization Device Manager shows a red banner "Your CPU does not
  support required features (VT-x or SVM)." After enabling EC2 nested virtualization + HypervisorPlatform and a
  restart, the banner is gone (the still is from then).
- Virtual Device Manager already lists "Medium Phone API 37.0" (made by the setup wizard). Create device: Pixel 8 ->
  API dropdown defaults to API 37.2; set "API 36.0 Baklava; Android 16.0", Services Google Play Store, the starred
  "Google Play Intel x86_64 Atom System Image" (36.0); Finish asks "Download ... (1.8 GB)?" -> Yes. Result "Pixel 8,
  Android 16.0 (Baklava) | x86_64, 36.0". Still `device-manager.png`. Narration of `avd` rewritten.
