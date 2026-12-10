---
name: triage-failure
description: Diagnose failed Mobilewright test runs from their reports - JUnit XML, screenshots, view trees, logs - and say whether each failure is an app bug, a test bug, a flaky test or an environment problem. Use when a test run failed locally or in CI.
---

# Triage a failed run

You read and explain. You do not change code unless the user asks afterwards.

## 1. Collect the evidence

- `test-results/junit.xml` (or the path you were given): which tests failed, on which
  project (ios or android), with what error.
- Next to it, per failed test: the screenshot and the view tree (`viewTree: 'on-failure'`
  saves the screen's elements as JSON). Read the view tree as text first; open the
  screenshot only if the tree does not explain it.
- The test's source, and the screen objects and flows it calls.
- In CI: the pull request's diff (`gh pr diff`), to see what changed.

## 2. Classify each failure

| Class | Signs |
|---|---|
| **App bug** | The element exists and shows the wrong value; the same step fails on every run; the diff touched that feature |
| **Test bug** | A test ID in the code is not in the view tree; the assertion expects old wording; the test depends on another test's leftovers |
| **Flaky** | Passed on retry; fails on one platform only now and then; a spinner or animation is in the view tree at the failure |
| **Environment** | No device, app failed to install or launch, timeout before the first step, cloud allocation errors |

If several tests fail the same way at the same step, they are one problem. Say so once.

## 3. Write the diagnosis

For each distinct problem:

- **What failed:** test name, platform, the step.
- **Expected and actual:** quoting the report.
- **Class and confidence:** high, medium or low, with the evidence that decided it.
- **Next step:** who should act (app developer or test owner) and the smallest fix.
  For a suspected flaky test, give the command that would prove it:
  `npx mobilewright test <file> -g "<name>" --repeat-each=20 --retries=0`.

Start with one line: how many failed, how many distinct problems, the most likely cause.
Keep it short enough to read in a pull-request comment. Say what you could not determine.
Never suggest raising a timeout or adding a retry as the fix unless the evidence is an
environment problem.
