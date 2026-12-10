# 1. Everything Mobilewright does, step by step
DEBUG='mw:*' npx mobilewright test \
  course/lessons/15-03-debug-logs --project=android

# 2. Only the driver that talks to the phone
DEBUG=mw:driver-mobilecli npx mobilewright test \
  course/lessons/15-03-debug-logs --project=android

# 3. Everything except one noisy part
DEBUG='mw:*,-mw:device-pool' npx mobilewright test \
  course/lessons/15-03-debug-logs --project=android

# 4. Save it to a file to read later
DEBUG='mw:*' npx mobilewright test \
  course/lessons/15-03-debug-logs --project=android \
  2> debug.log
