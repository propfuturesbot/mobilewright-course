# 33.8 notes

- Type: concept. Source: Mobilewright's `ROADMAP.md`, linked from `node_modules/mobilewright/README.md` (1.0.1) but
  not shipped in the npm package. Read from https://raw.githubusercontent.com/mobile-next/mobilewright/main/ROADMAP.md
  on 2026-12-09:
  - Done: Android & iOS support, Test framework, Parallel workers & sharding, Reporters, Locator API, Touch
    interactions, Screen actions, Locator assertions, Value assertions, App lifecycle, Device control, Video
    recording, WebView support, Flutter support, Multi-project config, Inspector, Codegen, CLI.
  - In Progress: Crashes, Disable Animations.
  - Planned: Filesystem, Mobilewright CLI, Mobilewright MCP, Device Logs, Tracing, Network Capture, Network
    Interception, Network Conditioning, GPS Route Replay, Device Settings, Timezone, Shake Gesture, Device PIN /
    Passcode, Media Import, Biometrics, Push Notifications, Apple Pay / Google Pay, App Launch Options, Visual
    Screenshot Comparison, Camera & Photo Injection, Kotlin Multiplatform, Additional Cloud Providers.
- The README's Framework Support table also says Kotlin Multiplatform iOS support is "in progress" (matches).

## TODO(verify)

- Re-read ROADMAP.md on the recording day (it is the main branch, not the 1.0.1 tag). Update scenes 3-5 to match.
- "Mobilewright CLI" and "Mobilewright MCP" are listed as Planned, yet the 1.0.1 README already documents a CLI and an
  MCP section. Left out of the narration on purpose; ask upstream or check which is current before mentioning them.
- Scene 6 says a changelog lists released features per version: confirm Mobilewright publishes release notes
  (GitHub Releases or a CHANGELOG) and name the real place on screen.
- Scene 7's promise ("I'll add a lecture when a feature ships") is the owner's course promise from COURSE.md 33.8.
