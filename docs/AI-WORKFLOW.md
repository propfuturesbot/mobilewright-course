# Working with coding agents

This framework is set up so a coding agent can explore the app, propose scenarios and write tests that follow the same rules people follow.

- **Claude Code** reads `CLAUDE.md` and the skills in `.claude/skills/`.
- **Codex** and other agents read `AGENTS.md`, which holds the same rules.

The agent drafts. A person reviews. Nothing an agent writes is merged unread.

## The loop

```mermaid
flowchart LR
  A[Explore the app] --> B[Scenario catalog]
  B --> C[Generate the test]
  C --> D[Review]
  D --> E[Run 3 times, both phones]
  E --> F[Pull request]
  D -- problems --> C
  E -- fails --> C
```

| Step | Who | What happens | Output |
| --- | --- | --- | --- |
| 1 Explore | Agent, on a real device | Walks the app screen by screen and reads each screen's elements | Notes on screens, test IDs, missing IDs |
| 2 Catalog | Agent drafts, person prunes | Scenarios written in the format in `docs/scenarios/README.md` | `docs/scenarios/<feature>.md` |
| 3 Generate | Agent | Adds locators, flow methods and the test, inside the layers | Changes in `src/` and `tests/` |
| 4 Review | Agent first, then a person | Checked against `docs/BEST-PRACTICES.md` | A list of problems, or none |
| 5 Run | Agent | The test must pass three runs in a row on both platforms | Test output |
| 6 Pull request | Person | Reads the diff and opens the pull request | A pull request |

## The skills

Type the name in Claude Code. Each skill is a Markdown file in `.claude/skills/`; read them, they are short.

| Skill | Use it when | It will |
| --- | --- | --- |
| `/explore-app` | You have a new feature or a new app and no scenarios | Walk the app on a device and write a scenario catalog |
| `/write-test` | You have a scenario and want it automated | Read the nearest existing test, add what is missing in the right layer, write the test, run it three times |
| `/add-screen` | The app has a screen with no screen object | Create the class, register the fixture, list elements with no test ID |
| `/review-test` | Before any pull request with test changes | Check the diff against the rules and report each problem with file and line |
| `/map-framework` | You are new to the repository | Build the five maps in `docs/maps/` (see [ONBOARDING.md](ONBOARDING.md)) |
| `/triage-failure` | A test failed locally or in CI | Read the report, screenshot and element tree, and say whether it is an app bug, a test bug, flakiness or the environment |

## Two ways for an agent to see the phone

| | Mobile MCP | Agent CLI (`@mobilewright/cli`) |
| --- | --- | --- |
| What it is | A tool server the agent calls | A command-line program the agent runs |
| How the agent reads a screen | `mobile_list_elements_on_screen` (text) or a screenshot (image) | `mobilewright-cli snapshot` (text with element refs) |
| Token cost | Higher, much higher with screenshots | Lower |
| Extra abilities | Device logs, crash reports, screen recording, cloud devices | Prints the Mobilewright code for each action it takes |
| Best for | Open-ended exploring, diagnosing failures | Routine test writing |

**Read text, not pictures.** A text snapshot of a screen costs a fraction of a screenshot and contains the test IDs the test needs. Use a screenshot only when the question is about how something looks.

## Rules the agent must follow

These are in `CLAUDE.md` and `AGENTS.md`. The pull-request checks enforce the ones a script can check.

1. Read `docs/ARCHITECTURE.md` and the nearest existing test before writing anything.
2. Tests import from `src/fixtures`. No locator calls in test files.
3. New locators are test-ID getters on a screen object. Never coordinates. Never an element ref from an exploring session; refs stop working when the session ends.
4. If an element has no test ID and no stable label, stop and report it. Do not invent a brittle locator.
5. No sleeps. No raised timeouts to make a test pass.
6. Test data comes from `src/data`. Secrets come from the environment and are filled with `{ mask: true }`.
7. Do not rename, move or rewrite existing tests, screens or flows unless asked.
8. If the app behaves wrongly, report a probable bug. Do not change the assertion to match the app.
9. A test is done when it has passed three runs in a row on both platforms, and `npm run check` passes.
10. Do not commit, push or open a pull request. Leave the changes for a person.

## What a person must still review

- **Is the scenario worth testing?** An agent will happily automate things nobody cares about.
- **Does the assertion check the behaviour,** or only that a screen appeared?
- **Is anything asserted that is true by accident,** such as a price that happens to match?
- **Did it add a flow or helper that already existed** under another name?
- **Did it pass for the right reason?** Read the steps in the report once.
- **Tags.** Agents over-use `@smoke`.

## Keeping the cost down

- Use the agent CLI's text snapshots for routine work.
- Give the agent the scenario and the name of the nearest existing test. It then reads two files, not the whole repository.
- One feature per session. Long sessions re-read their own history on every step.
- Let scripts do the checking: `npm run check` and the test run. The agent reads only failures.
- Do not ask an agent to look at every screenshot of a passing run.

## Agents in CI

The official Mobilewright guidance keeps agents out of CI: an agent writes the test once, and CI runs the plain test, which costs no tokens.

This repository adds one optional workflow that runs an agent **after a failure** to write a first diagnosis on the pull request. That is this repository's own addition. It is not an official Mobilewright feature. It needs an API key, it costs tokens on each failed run, and its diagnosis is a starting point for a person, not a verdict. See [CI.md](CI.md).
