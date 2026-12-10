# 1. Twenty runs in a row, no second chances
npx mobilewright test course/lessons/15-05-finding-flaky-tests \
  --repeat-each=20 --retries=0

# 2. What CI does: one retry. Pass on retry = "flaky"
npx mobilewright test course/lessons/15-05-finding-flaky-tests \
  --repeat-each=5 --retries=1
