# mobilewright-write-tests, on one page

It ships inside the mobilewright package:
node_modules/mobilewright/skills/
  mobilewright-write-tests/SKILL.md

Or install it in Claude Code as a plugin:
claude plugin marketplace add mobile-next/mobilewright
claude plugin install mobilewright@mobilewright

The steps it gives the agent, in order:
 1. When to use it
 2. Detect the project state
 3. Greenfield setup (only if there is no suite)
 4. Adapt to the existing suite
 5. Explore with Mobile MCP, then write
 6. App state: never clear app data
 7. Secrets and logins: process.env, mask: true
 8. Verify locally: three runs in a row
 9. CI: only if the repo uses GitHub Actions
10. Final message: a checklist for you
11. Common mistakes
