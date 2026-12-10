# 4.2 Node, Java and Android Studio with winget: notes for the recording lane

Record on a Windows 11 machine. No Windows machine yet: every terminal block is `TODO(verify: record on Windows)` and
every recording is `"cmd": "MANUAL"` with a `what`. Shape: opener -> IDE segment (`04-02-code/spec.json`), no phones;
the 'wizard' step shows an "ANDROID STUDIO" window still (`04-02/studio-sdk-manager.png`). File `setup.ps1`, language
powershell (if prism has no powershell grammar the code renders unhighlighted; check a still).

## Sources
- winget IDs `OpenJS.NodeJS.LTS`, `Microsoft.OpenJDK.17`, `Google.AndroidStudio`: docs/SETUP-WINDOWS.md.
- Microsoft OpenJDK: the installer updates PATH by default; JAVA_HOME only with the optional FeatureJavaHome
  (learn.microsoft.com/java/openjdk/install). That is why 4.3 sets JAVA_HOME.
- TODO(verify): `winget install --id Git.Git -e --source winget` (Git's own Windows instructions). docs/SETUP-WINDOWS.md
  clones the repo but never installs Git; suggest adding it there (not my file).
- TODO(verify): which SDK Tools the Android Studio wizard installs by default (narration says to check them).
- TODO(verify): the current Node LTS printed by `node -v` is >= 22.12.
