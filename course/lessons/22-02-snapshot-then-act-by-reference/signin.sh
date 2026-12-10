# 1. Pick the Android emulator and open Brew Stop
mobilewright-cli --device emulator-5554 launch com.mwcourse.brewstop

# 2. Read the screen as text
mobilewright-cli snapshot

# 3. Act by reference, with refs from THAT snapshot
mobilewright-cli fill e7 "demo@brewstop.app"
mobilewright-cli fill e8 "coffee123"
mobilewright-cli tap e9

# 4. New screen, so a new snapshot, and new refs
mobilewright-cli snapshot
