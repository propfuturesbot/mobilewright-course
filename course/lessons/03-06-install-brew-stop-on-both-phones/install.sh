# The built app for each platform is already in apps/
ls -1 apps

# Automatic: each project in the config says what to install
#   ios:      installApps: 'apps/BrewStop-sim.zip'
#   android:  installApps: 'apps/BrewStop.apk'

# By hand, Android: -r replaces the app if it is there
adb install -r apps/BrewStop.apk

# By hand, iPhone simulator: unzip, then install the .app
unzip -o apps/BrewStop-sim.zip -d /tmp/brewstop
xcrun simctl install booted /tmp/brewstop/BrewStop.app

# Is it there? Look for its ID: com.mwcourse.brewstop
adb shell pm list packages | grep brewstop
xcrun simctl listapps booted | grep brewstop
