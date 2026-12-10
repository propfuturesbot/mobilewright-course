# 2.3 sources and checks (concept lecture, no recording)

Facts and where they come from (Mobilewright 1.0.1 as installed in node_modules):
- Runner built on Playwright Test, restarts the app before each test by default, screenshot on failure:
  node_modules/mobilewright/README.md ("Mobilewright Test").
- mobilecli ships inside Mobilewright: README ("Mobilewright includes mobilecli for local device control").
- The driver starts `mobilecli server start --listen localhost:12000` and talks JSON-RPC over `ws://localhost:12000/ws`:
  node_modules/@mobilewright/driver-mobilecli/dist/server.js. Calls such as `device.dump.ui`, `device.io.tap`: driver.js.
- A tap = get the tree, find the node, wait until actionable, tap the centre: @mobilewright/core/dist/locator.js (`_resolveAndTap`).
- Android: adb plus an on-device server (`com.mobilenext.mobilecli.DeviceServer`); iOS: an on-device agent needed for
  touch, screen capture and UI tree; a real iPhone needs it installed with a provisioning profile: node_modules/mobilecli/README.md.
- Swapping the driver for a cloud provider: README "Run on real devices in the cloud" and docs/ARCHITECTURE.md (targets.ts).

## TODO(verify)
- Scene 6 says only "a small agent app on the device" for iOS. How it gets onto a *simulator* (automatically on first use?)
  is not documented in the READMEs; the narration avoids claiming either way. Confirm if the owner wants to say more.
