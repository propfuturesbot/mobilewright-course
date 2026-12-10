# What runs: a folder, a file, or one test by its line
npx mobilewright test tests/cart
npx mobilewright test tests/cart/order.spec.ts:22

# Which phone, which tests
npx mobilewright test --project=android
npx mobilewright test -g "wrong password"
npx mobilewright test --grep @smoke
npx mobilewright test --grep-invert @smoke

# Look before you run
npx mobilewright test --list

# Flaky hunting
npx mobilewright test --retries=1 --fail-on-flaky-tests
npx mobilewright test --repeat-each=20 --retries=0

# Stop early, time limits, speed
npx mobilewright test -x
npx mobilewright test --max-failures=3
npx mobilewright test --timeout=90000
npx mobilewright test --workers=2

# CI only
npx mobilewright test --forbid-only --shard=1/3
npx mobilewright test --reporter=html
npx mobilewright show-report
