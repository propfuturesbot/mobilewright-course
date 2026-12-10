#!/usr/bin/env bash
# Builds the Brew Stop demo app for both platforms and copies the results into apps/.
#   tools/build-apps.sh android   -> apps/BrewStop.apk
#   tools/build-apps.sh ios       -> apps/BrewStop-sim.zip  (needs a Mac with Xcode and CocoaPods)
#   tools/build-apps.sh           -> both
# Students never run this: the built apps are committed in apps/.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TARGET="${1:-both}"
cd "$ROOT/demo-app"

if [[ "$TARGET" == "android" || "$TARGET" == "both" ]]; then
  npx expo prebuild --platform android --clean
  (cd android && ./gradlew assembleRelease)
  cp android/app/build/outputs/apk/release/app-release.apk "$ROOT/apps/BrewStop.apk"
  echo "Built apps/BrewStop.apk"
fi

if [[ "$TARGET" == "ios" || "$TARGET" == "both" ]]; then
  npx expo prebuild --platform ios --clean
  WORKSPACE="$(ls -d ios/*.xcworkspace | head -1)"
  SCHEME="$(basename "$WORKSPACE" .xcworkspace)"
  xcodebuild -workspace "$WORKSPACE" -scheme "$SCHEME" -configuration Release \
    -sdk iphonesimulator -derivedDataPath ios/build -quiet
  APP="$(ls -d ios/build/Build/Products/Release-iphonesimulator/*.app | head -1)"
  rm -f "$ROOT/apps/BrewStop-sim.zip"
  (cd "$(dirname "$APP")" && zip -qr "$ROOT/apps/BrewStop-sim.zip" "$(basename "$APP")")
  echo "Built apps/BrewStop-sim.zip"
fi
