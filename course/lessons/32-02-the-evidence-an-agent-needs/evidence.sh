# A run just failed. This is what it left behind.

# 1. Which tests failed, on which phone, with what error
cat test-results/junit.xml

# 2. Per failed test: the error, and the test's own source
ls test-results
cat test-results/*-android/error-context.md

# 3. The screenshot and the view tree: attachments in the report
npx mobilewright show-report

# 4. In CI only: what the pull request changed
gh pr diff 42
