# Once: Java 17 or newer, and the Allure command line
#   (or npx allure-commandline, the way cloud.yml does it)
java -version
allure --version

# 1. Run with the Allure reporter switched on
ALLURE=1 npx mobilewright test ./tests/menu --project=android

# 2. What it wrote: one result file per test, plus attachments
ls allure-results | head

# 3. Build the report from those files, then open it
npm run allure
