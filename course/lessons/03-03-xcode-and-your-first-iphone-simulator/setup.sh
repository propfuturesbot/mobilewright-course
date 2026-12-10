# Install Xcode from the App Store, open it once,
# and accept the licence. Then, in a terminal:

# 1. Use the full Xcode, not the small command line tools
sudo xcode-select -s /Applications/Xcode.app

# 2. Download an iOS simulator runtime
xcodebuild -downloadPlatform iOS

# 3. Check
xcodebuild -version
xcrun simctl list devices available | grep iPhone

# 4. Boot one iPhone, and wait until it is ready
xcrun simctl boot "iPhone 18 Pro"
xcrun simctl bootstatus "iPhone 18 Pro"
xcrun simctl list devices booted

# 5. Once per simulator: no "Save Password?" sheets
npm run setup:ios-simulator
