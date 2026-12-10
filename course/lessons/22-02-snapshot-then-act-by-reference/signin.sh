# 1. Pick the Android emulator and open Brew Stop
mobilewright-cli -d Pixel_8_API_36 launch com.mwcourse.brewstop

# 2. Read the screen as text
mobilewright-cli snapshot

# 3. Act by reference, with refs from THAT snapshot
mobilewright-cli fill e9 "demo@brewstop.app"
mobilewright-cli fill e10 "coffee123"
mobilewright-cli tap e13

# 4. New screen, so a new snapshot, and new refs
mobilewright-cli snapshot
