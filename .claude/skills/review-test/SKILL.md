---
name: review-test
description: Review Mobilewright tests, screen objects or flows against this framework's rules and best practices before a pull request. Use when asked to review a test, a diff, or agent-written test code.
---

# Review test code

Review the diff (`git diff main...HEAD`), or the files the user names.

## 1. Run the machine checks first

```bash
npm run check
```

Report its findings as they are. Do not spend review effort on what it already catches.

## 2. Check what a machine cannot

For each test:

- **Does it test what its name says?** Read the name, then the assertions. A test named
  "a wrong password shows an error" must assert the error.
- **Could it pass when the feature is broken?** Look for assertions that only check that
  a screen loaded, or that would be true before the action.
- **Could it fail when the feature works?** Dependence on another test's leftovers, on
  the phone's language or location, on the time of day, or on exact text that marketing may change.
- **Is it in the right layer?** Steps that two tests share belong in a flow. Platform
  branches belong in a screen object.
- **Is the starting state made the cheap way?** A deep link beats tapping through the form.
- **Is the tag right?** `@smoke` only for what makes the app unusable when broken.
- **Is the data named?** `users.locked`, `menu.latte`, not literals.
- **Is anything secret typed without `{ mask: true }`?**

For each screen object or flow: one job per method, getters for locators, no assertions,
no knowledge of what a particular test wants.

## 3. Report

Give findings most serious first. For each: file and line, what is wrong, a concrete
case where it gives the wrong result, and the fix. Separate "must fix" from "consider".
Say plainly if you found nothing. Do not edit files unless asked.
