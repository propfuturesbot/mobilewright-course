#!/usr/bin/env bash
# CI only: turn off AutoFill on a freshly booted simulator.
# The first connection to a cold simulator can crash the device server
# (WebSocket 1006), so stop any leftover server and try up to 3 times.
for attempt in 1 2 3; do
  npm run setup:ios-simulator && exit 0
  echo "AutoFill setup attempt $attempt failed; retrying"
  pkill -f mobilecli || true
  sleep 15
done
exit 1
