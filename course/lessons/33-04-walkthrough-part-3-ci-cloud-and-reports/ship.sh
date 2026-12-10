# 1. The gate CI runs first, on my machine
npm run check

# 2. A pull request: rules, then @smoke on both phones
git switch -c settings-save-name
git push -u origin settings-save-name
gh pr create --fill

# 3. The cloud run, started by hand, on the regression set
gh workflow run cloud.yml -f grep=@regression

# 4. An Allure report of the new test
ALLURE=1 npx mobilewright test -g "save name stays off"
npm run allure

# 5. A failure, triaged before anyone opens a laptop:
#    ai-triage.yml in CI, the triage-failure skill locally
