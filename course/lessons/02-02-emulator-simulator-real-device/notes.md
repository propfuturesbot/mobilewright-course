# 2.2 sources and checks (concept lecture, no recording)

- Simulator via Xcode, macOS only; Windows runs iOS on a cloud device: course/COURSE.md "Mac and Windows", docs/SETUP-WINDOWS.md.
- Simulator build differs from a real-iPhone build: apps/ holds `BrewStop-sim.zip`; README says a real iPhone needs an `.ipa`.
- Real iPhone needs the device agent installed with a development provisioning profile: node_modules/mobilewright/README.md.
- `app.clearData()` throws on a real iPhone: docs/ARCHITECTURE.md "State strategy".
- Course devices: Pixel 8 emulator (API 36) and an iPhone simulator: docs/VERIFIED.md.

## TODO(verify)
- Scene 3: "the app runs on your Mac's own processor" is general Apple simulator behaviour, not from this repo's docs.
