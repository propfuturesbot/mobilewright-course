# 1. The whole environment, in one report
npx mobilewright doctor

# 2. Only one side: system, ios or android
npx mobilewright doctor --category android

# 3. The same report as JSON, for a script or an AI agent
npx mobilewright doctor --json

# 4. Which phones can Mobilewright see right now?
npx mobilewright devices

# 5. A system prompt stuck on the iPhone: restart the simulator
xcrun simctl shutdown booted
xcrun simctl boot "iPhone 18 Pro"

# 6. An emulator that stopped answering: cold boot it
adb emu kill
emulator -avd Pixel_8_API_36 -no-snapshot-load
