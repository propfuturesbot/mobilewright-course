# Source this in a terminal before running tests on this Mac:   source tools/env.sh
# (Or copy these lines into ~/.zshrc to make them permanent.)
export JAVA_HOME=/opt/homebrew/opt/openjdk@17
export ANDROID_HOME=/opt/homebrew/share/android-commandlinetools
export DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer
export PATH="$JAVA_HOME/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"
