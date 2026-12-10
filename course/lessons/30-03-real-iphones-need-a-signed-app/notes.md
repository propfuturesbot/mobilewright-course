# 30.3 notes for the recording lane

- Type: concept. CourseSmith only (`concept.md`, 10 scenes, about 5 min). No IDE segment, no device.
- Facts: apps/ holds BrewStop.apk and BrewStop-sim.zip (simulator build) only; no .ipa. `IOS_IPA` -> env.apps.iosReal
  (src/config/env.ts); `realDeviceProjects()` in src/config/targets.ts adds the ios project only when it is set
  (mobilenext, saucelabs); TestingBot uses 'ios-simulator': apps/BrewStop-sim.zip and needs no .ipa
  (docs/CLOUD.md; TestingBot README: "Real iOS devices need a test-signed .ipa").

## TODO(verify)

- Scene 8 ("each provider has its own notes about signing and re-signing"): TestingBot's README says helper apps are
  "re-signed automatically for real iOS". Do not claim more than that for any provider.
- Scene 6 table must not show BrowserStack/TestMu as working (they are 30.7).
