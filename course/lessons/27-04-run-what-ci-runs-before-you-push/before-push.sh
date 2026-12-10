# 1. What the rules job runs: types, framework rules,
#    lesson format. No phone needed.
npm run check --silent

# 2. What the smoke jobs run, on both phones.
npm run test:smoke

# 3. A second reader for my own change. In Claude Code:
#    /review-test
#    (on a branch it reads git diff main...HEAD)
