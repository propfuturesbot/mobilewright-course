# Setup on a Mac

A Mac runs both phones: the iPhone simulator and the Android emulator. Allow about an hour, most of it downloads.

After each step there is a **Check** command. Do not move on until it passes.

## 1. Node.js 22.12 or newer

```bash
brew install node@22
```

**Check**

```bash
node -v
```

It must print `v22.12.0` or higher.

## 2. Xcode (for the iPhone simulator)

1. Install **Xcode** from the App Store. It is a large download.
2. Open Xcode once. Accept the licence and let it install its components. It asks for your Mac password.
3. Point the command-line tools at it:

   ```bash
   sudo xcode-select -s /Applications/Xcode.app
   ```

4. Download an iOS simulator: Xcode → Settings → Components → iOS → Get. Or:

   ```bash
   xcodebuild -downloadPlatform iOS
   ```

**Check**

```bash
xcodebuild -version
```

```bash
xcrun simctl list devices available | grep iPhone
```

The first prints an Xcode version. The second lists at least one iPhone.

## 3. Java 17

```bash
brew install openjdk@17
```

**Check**

```bash
/opt/homebrew/opt/openjdk@17/bin/java -version
```

## 4. Android SDK

```bash
brew install --cask android-commandlinetools
```

Add these lines to `~/.zshrc`, then open a new terminal:

```bash
export JAVA_HOME=/opt/homebrew/opt/openjdk@17
export ANDROID_HOME=/opt/homebrew/share/android-commandlinetools
export PATH="$JAVA_HOME/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"
```

On an Intel Mac, replace `/opt/homebrew` with `/usr/local`.

Accept the licences and install the packages:

```bash
sdkmanager --licenses
```

```bash
sdkmanager "platform-tools" "emulator" "platforms;android-36" "build-tools;36.0.0" "system-images;android-36;google_apis;arm64-v8a"
```

On an Intel Mac, use `system-images;android-36;google_apis;x86_64`.

**Check**

```bash
adb version
```

```bash
echo $ANDROID_HOME
```

## 5. Create an Android emulator

```bash
avdmanager create avd -n Pixel_8_API_36 -k "system-images;android-36;google_apis;arm64-v8a" -d pixel_8
```

**Check**

```bash
emulator -list-avds
```

It prints `Pixel_8_API_36`.

## 6. Get the project

```bash
git clone <your copy of this repository>
cd mobilewright-course
npm ci
```

**Check**

```bash
npx mobilewright --version
```

## 7. Boot both phones

Mobilewright does not start phones for you. Start them and leave them running.

iPhone simulator:

```bash
xcrun simctl boot "iPhone 16"
open -a Simulator
```

Use any iPhone name from the list in step 2.

Android emulator, in a second terminal:

```bash
emulator -avd Pixel_8_API_36
```

**Check**

```bash
npx mobilewright devices
```

It lists one iPhone simulator and one Android emulator.

## 8. Check the whole environment

```bash
npx mobilewright doctor
```

Fix anything marked as failed before you continue.

## 9. Run the smoke tests

The demo app is already built in `apps/`. The first run installs it on both phones.

```bash
npm run test:smoke
```

Every test should pass twice: once under `[ios]` and once under `[android]`.

Open the report:

```bash
npm run report
```

## Useful commands

| Command | What it does |
| --- | --- |
| `npm test` | All tests on both phones |
| `npm run test:ios` | iPhone only |
| `npm run test:android` | Android only |
| `npm run test:smoke` | Tests tagged `@smoke` |
| `npx mobilewright test tests/auth` | One folder |
| `npx mobilewright inspect` | Look at the screen's elements in the browser |
| `npm run check` | Typecheck and framework rules; run before every pull request |

## Troubleshooting

| What you see | Cause | Fix |
| --- | --- | --- |
| `xcodebuild: error: tool 'xcodebuild' requires Xcode` | Command-line tools point at the wrong place | `sudo xcode-select -s /Applications/Xcode.app` |
| `Unable to locate a Java Runtime` | `JAVA_HOME` not set in this terminal | Add the lines from step 4 to `~/.zshrc`, open a new terminal |
| `adb: command not found` | `PATH` not updated | Same as above |
| `npx mobilewright devices` shows no iPhone | No simulator is booted | Step 7 |
| `npx mobilewright devices` shows no Android device | The emulator is still starting, or not started | Wait for the home screen, or step 7 |
| The emulator window never appears | Wrong system image for your Mac's chip | Use `arm64-v8a` on Apple silicon, `x86_64` on Intel |
| A test times out on the first action | The app is not installed, or the wrong bundle ID | Check `apps/` has both files and `APP_BUNDLE_ID` is not set to something else |
| `MW_TARGET="…" is not valid` | A typo in `.env` or the shell | Use one of the values listed in `src/config/env.ts` |
| Tests pass on one phone and fail on the other | A real platform difference | See "Cross-platform strategy" in [ARCHITECTURE.md](ARCHITECTURE.md) |
| Anything else | | `DEBUG=mw:* npx mobilewright test <file>` prints what Mobilewright is doing |
