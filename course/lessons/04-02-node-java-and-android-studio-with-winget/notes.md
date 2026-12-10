# 4.2 Node, Java and Android Studio with winget: notes for the recording lane

Record on a Windows 11 machine. Terminal blocks recorded on real Windows on 2026-12-10 (see "Windows lane" below); every recording stays
`"cmd": "MANUAL"` with a `what`. Shape: opener -> IDE segment (`04-02-code/spec.json`), no phones;
the 'wizard' step shows an "ANDROID STUDIO" window still (`04-02/studio-sdk-manager.png`). File `setup.ps1`, language
powershell (if prism has no powershell grammar the code renders unhighlighted; check a still).

## Sources
- winget IDs `OpenJS.NodeJS.LTS`, `Microsoft.OpenJDK.17`, `Google.AndroidStudio`: docs/SETUP-WINDOWS.md.
- Microsoft OpenJDK: the installer updates PATH by default; JAVA_HOME only with the optional FeatureJavaHome
  (learn.microsoft.com/java/openjdk/install). That is why 4.3 sets JAVA_HOME.
- VERIFIED (Windows lane, 2026-12-10): `winget install --id Git.Git -e --source winget` installs Git 2.56.1.2.
  docs/SETUP-WINDOWS.md clones the repo but never installs Git; suggest adding it there (not my file).
- NOT VERIFIED (still MANUAL): which SDK Tools the Android Studio wizard installs by default. The lane box was headless
  (no desktop session over SSM), so the wizard and the `studio` still `04-02/studio-sdk-manager.png` could not be done.
  The lane installed the same SDK packages with Google's command-line tools instead (sdkmanager: platform-tools 37.0.3,
  emulator 37.3.10, platforms;android-36, build-tools;36.0.0, system-images;android-36;google_apis;x86_64).
- VERIFIED: `node -v` prints v26.15.0 (current LTS on 2026-12-10), so >= 22.12 holds.

## Windows lane recording (2026-12-10)

Real run on an AWS EC2 m8i.2xlarge, Windows Server 2025 Datacenter (build 26100), nested virtualization on, driven
through SSM Run Command (PowerShell 5.1, elevated, as SYSTEM, user profile folder pointed at C:\Users\you). It is
Windows Server, not Windows 11: same build family (26100) and the same winget, but no Store and no desktop session.
Terminal blocks `node`, `installs`, `checks` are the real output, cut to the spec's line limits.

What differed from the script / narration:
- Server 2025 ships winget v1.9 (App Installer 1.24); its `msstore` source failed with
  `0x8a15005e: The server certificate did not match`. The lane updated winget to v1.30.320 from Microsoft's own
  release (github.com/microsoft/winget-cli). Windows 11 gets current winget from the Store, so students should not see this.
- First winget use asks `Do you agree to all the source agreements terms? [Y] Yes [N] No` (the msstore source).
  `winget install Google.AndroidStudio` asks `Do you agree to the terms?` (Android SDK License Agreement). Answered Y
  (piped in; the `Y` in the terminal block stands for the key a student types). Narration of `run_node` and
  `run_installs` changed to say so.
- No UAC prompt appeared because the lane ran elevated: "If Windows asks whether to allow the change, say yes" is not
  verified either way (MSI installers normally ask a non-admin user).
- Real versions: Node 26.15.0 (npm 11.21.3), Microsoft OpenJDK 17.0.21.103 (`java -version`: 17.0.21.1), Android
  Studio 2026.2.3.6, Git 2.56.1.2. Times: Node 16 s, JDK 8 s, Android Studio 145 s, Git 25 s.
- Terminal cuts: `installs` keeps only the agreement prompt and the final line per package, and the JDK "Found" line
  is shortened with "..." (full: `Found Microsoft Build of OpenJDK with Hotspot 17 [Microsoft.OpenJDK.17] Version
  17.0.21.103`). `checks` drops the 2nd and 3rd lines of `java -version`.

## Desktop lane (2026-12-10): wizard and SDK Manager, VERIFIED

- EC2 m8i.2xlarge, Windows Server 2025, a real desktop (auto-logon + loopback RDP session at 1920x1080, driven by
  screenshots and clicks). `winget install --id Google.AndroidStudio -e --source winget` (Android Studio Rabbit 3,
  2026.2.3). Licence accepted with the owner's approval.
- First launch: "Help improve Android Studio" (answered Don't send), then the wizard. Standard downloads 2.68 GB:
  Android Emulator, Build-Tools 36, **Platform 37.0 (Android 17)**, Platform-Tools 37.0.3, Google Play x86_64
  system image (API 37.0), Sources 37.0, and it **creates an AVD "Medium_Phone_API_37.0"** by itself.
- SDK Tools tab after the wizard: Emulator 37.3.10 and Platform-Tools installed, Build-Tools partly ("Update
  available: 38.0.0 rc1"); Command-line Tools NOT installed. No SDK Tools box needs ticking for this course.
- API 36 is NOT installed by default: ticked Android 16.0 (36.0) by hand, OK -> Platform 36 r2 + Sources 36.
  Still `studio-sdk-manager.png` = SDK Platforms with 36.0 ticked. Narration of `wizard` rewritten accordingly.
- The window title says "(Administrator)" because the lane ran elevated; the stills are the Settings dialog, which
  does not show it.
