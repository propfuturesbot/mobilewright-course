# Protecting main

Set in GitHub, not in the repo: Settings > Branches >
Add branch protection rule. Pattern: main

## Before you start

- Run pr.yml once on a pull request. GitHub only offers
  checks it has seen run recently.

## The rule

- [x] Require a pull request before merging
  - [x] Require approvals: 1
  - [x] Dismiss stale pull request approvals when new
        commits are pushed
- [x] Require status checks to pass before merging
  - [x] Require branches to be up to date before merging
  - Required: rules, android-smoke, ios-smoke
- [x] Do not allow bypassing the above settings

## Not required, on purpose

- datadog: optional. Its steps skip without DD_API_KEY.
- ai-triage: it runs only after pr.yml fails.
