# Three broken copies of lesson tests that pass today.
# Each one fails for a different reason.
lessons=course/lessons
here=$lessons/32-05-reading-a-diagnosis
cart=$lessons/01-02-an-ai-agent-writes-the-next-test/cart.spec.ts
signin=$lessons/01-01-one-test-two-phones/test.spec.ts

# 1. Someone typed the wrong price
sed "s/'\$3.00'/'\$3.50'/" "$cart" > "$here/total.spec.ts"

# 2. Someone gave a test three seconds to run
awk 'NR==3 { print; print "  test.setTimeout(3_000);"; next } 1' \
  "$signin" > "$here/quick.spec.ts"

# 3. Someone pointed a test at an app that isn't installed
{ head -n 2 "$signin"
  echo "test.use({ bundleId: 'com.mwcourse.brewstop.old' });"
  echo
  tail -n +3 "$signin"; } > "$here/old-app.spec.ts"
