---
name: explore-app
description: Explore a feature of the mobile app on a running phone and write its test scenarios into the scenario catalog. Use before automating a feature, or when asked "what should we test here?".
---

# Explore a feature and list its scenarios

The outcome is a scenario file in `docs/scenarios/`, not test code. Automating comes
later, with `/write-test`, after a person has read the scenarios.

## 1. Check you can see a phone

Run `npx mobilewright devices`. If none is listed, stop and ask the user to start a
simulator or emulator. Do not try to start one yourself.

## 2. Read what already exists

- `docs/scenarios/` for scenarios already written for this feature.
- `tests/<feature>/` for what is already automated.
- `src/screens/` for the screen objects and their test IDs.
- `src/utils/deeplinks.ts` for shortcuts into the app.

## 3. Walk the feature

Use Mobile MCP (`mobile_list_elements_on_screen`, `mobile_open_url`, tap and type tools)
or `mobilewright-cli snapshot`. Read screens as text. Take a screenshot only when the
layout itself is the question.

For each screen write down: what the user can do, what changes when they do it, and
which elements have no test ID.

Then go past the obvious path. Try each of these and note what the app does:

- empty input, very long input, spaces only, emoji
- the wrong thing (wrong password, an item that does not exist)
- cancelling every dialog, and accepting it
- leaving and coming back (background the app, rotate the phone)
- doing it twice, quickly
- no permission (deny the location prompt)
- Android only: the hardware Back button on every screen

## 4. Write the scenarios

Create or update `docs/scenarios/<feature>.md` in the format described in
`docs/scenarios/README.md`. For each scenario give: id, title, priority (P1 a customer
cannot use the app without it; P2 important; P3 nice to have), type (happy path,
negative, edge), preconditions, steps, expected result, and `automated-by`
(the test file and name, or "not automated").

## 5. Report

Tell the user:

- how many scenarios you wrote, and how many are P1 and not automated
- anything that looks like a bug (step, expected, actual)
- every element that needs a test ID before it can be automated
- which scenarios you would automate first, and why

Do not write test code in this skill.
