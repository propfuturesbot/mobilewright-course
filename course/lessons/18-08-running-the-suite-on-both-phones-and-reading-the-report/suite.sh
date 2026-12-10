# The fast checks: what every pull request runs
npm run test:smoke -- --workers=2

# Everything, on both phones
npm test -- --workers=2

# One phone at a time
npm run test:ios
npm run test:android

# The report from the last run
npm run report

# A red test: run it alone, on that phone, five times
npx mobilewright test tests/cart/order.spec.ts \
  --grep "two sizes" --project=ios \
  --repeat-each=5 --retries=0
