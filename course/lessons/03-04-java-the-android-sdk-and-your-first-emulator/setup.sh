# 1. Java 17
brew install openjdk@17

# 2. The Android SDK command line tools
brew install --cask android-commandlinetools

# 3. Add to ~/.zshrc, then open a new terminal
export JAVA_HOME=/opt/homebrew/opt/openjdk@17
export ANDROID_HOME=/opt/homebrew/share/android-commandlinetools
export PATH="$JAVA_HOME/bin:$PATH"
export PATH="$ANDROID_HOME/platform-tools:$PATH"
export PATH="$ANDROID_HOME/emulator:$PATH"

# 4. Licences, then the packages (arm64 = Apple silicon)
sdkmanager --licenses
sdkmanager "platform-tools" "emulator" \
  "platforms;android-36" "build-tools;36.0.0" \
  "system-images;android-36;google_apis;arm64-v8a"

# 5. Create the emulator
avdmanager create avd -n Pixel_8_API_36 -d pixel_8 \
  -k "system-images;android-36;google_apis;arm64-v8a"

# 6. Check
java -version
echo $ANDROID_HOME
adb version
emulator -list-avds

# 7. Start it in a second terminal, and leave it running
emulator -avd Pixel_8_API_36
adb devices
