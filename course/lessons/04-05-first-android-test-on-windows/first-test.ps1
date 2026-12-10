# 1. Get the course project, and its Mobilewright
git clone <your copy of this repository>
cd mobilewright-course
npm ci

# 2. Check the setup (iOS checks fail on Windows: expected)
npx mobilewright doctor

# 3. Is the emulator running?
npx mobilewright devices

# 4. The sign-in test from lecture 1.1, on Android only
npx mobilewright test `
  course/lessons/01-01-one-test-two-phones `
  --project=android

# 5. The smoke tests on Android, then the report
npx mobilewright test --project=android --grep "@smoke"
npm run report
