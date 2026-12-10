# package.json "check" runs these three, joined with &&,
# so the first one that fails stops the rest:
npm run typecheck        # 1. tsc --noEmit -p .
npm run lint:framework   # 2. node tools/check-framework.mjs
npm run lint:lessons     # 3. node course/tools/check-lessons.mjs

# The one command, before every commit
npm run check --silent

# Optional: let git run it for you before every commit
printf '#!/bin/sh\nnpm run check\n' > .git/hooks/pre-commit
chmod +x .git/hooks/pre-commit
