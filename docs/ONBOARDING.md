# New to a team's framework

You have joined a team with an existing test framework. This guide is how to understand it in two days and add your first test without breaking its conventions. The examples use this repository.

## Questions to answer in your first two days

Write the answers down. If you cannot answer one from the code and docs, ask a teammate; that is a gap in the docs worth fixing.

**Day 1: how it runs**

1. How do I run one test on my machine? All tests?
2. Which devices do tests run on locally, and in CI?
3. Where does the app build come from?
4. What does a test file import, and from where?
5. Where do locators live? Is there any locator in a test file?
6. How does a test start signed in?
7. Where do test accounts and secrets come from?

**Day 2: how it is kept healthy**

8. What runs on a pull request? What runs nightly?
9. What do the tags mean, and who decides a test is `@smoke`?
10. What happens when a test is flaky?
11. Which features have tests, and which have none?
12. What must pass before I open a pull request?
13. Who reviews test code, and against which checklist?

## The five maps

Build these maps and save them in `docs/maps/`. Each is one Markdown file. They are for you first, and for the next new joiner second.

You can build each map by hand, or with Claude Code. The `/map-framework` skill produces all five; the prompts below produce one each. Either way, **check every claim against the code** before you trust the map.

### 1. Layer map (`docs/maps/layers.md`)

**Contains:** the layers, what each is responsible for, which files are in each, and which way imports go.

**Example for this repository:**

| Layer | Folder | Files | May import from |
| --- | --- | --- | --- |
| 1 Config | `src/config` | `env.ts`, `targets.ts` | nothing in `src` |
| 2 Utils | `src/utils` | `platform.ts`, `dialogs.ts`, `deeplinks.ts` | nothing in `src` |
| 3 Test data | `src/data` | `users.ts`, `menu.ts`, `places.ts` | config |
| 4 Screens | `src/screens` | `base.screen.ts`, 7 screens, `tab-bar.ts` | data, utils |
| 5 Flows | `src/flows` | `auth.flow.ts`, `order.flow.ts` | screens, data, utils |
| 6 Fixtures | `src/fixtures` | `index.ts` | everything below |
| Tests | `tests/<feature>` | `*.spec.ts` | fixtures |

**Prompt:**

```
Read mobilewright.config.ts and everything in src/. Write docs/maps/layers.md:
a table of the layers (folder, files, responsibility, what each may import),
a Mermaid diagram of the import directions, and a list of any import that
breaks the direction, with file and line. Do not guess: cite a file for every claim.
```

### 2. Coverage map (`docs/maps/coverage.md`)

**Contains:** features down the side; how many tests, which tags, and which known scenarios are not automated.

**Example for this repository:**

| Feature | Spec file | Tests | `@smoke` | `@regression` |
| --- | --- | --- | --- | --- |
| Sign in | `tests/auth/login.spec.ts` | 4 | 1 | 3 |
| First launch | `tests/auth/first-launch.spec.ts` | 1 | 0 | 1 |
| Menu | `tests/menu/menu.spec.ts` | 6 | 1 | 5 |
| Ordering | `tests/cart/order.spec.ts` | 5 | 1 | 4 |
| Nearest store | `tests/stores/nearest-store.spec.ts` | 4 | 1 | 3 |
| Settings | `tests/settings/settings.spec.ts` | 5 | 1 | 4 |
| Help (WebView) | `tests/help/help-webview.spec.ts` | 2 | 0 | 2 |
| Deep links | `tests/navigation/deep-links.spec.ts` | 3 | 1 | 2 |

Each test runs once per platform. Gaps are listed in `docs/scenarios/` as "not automated".

**Prompt:**

```
List every test with `npx mobilewright test --list`. Group by feature folder.
For each feature give the spec file, test count and tag counts. Then compare
with docs/scenarios/*.md and list scenarios with no test. Write docs/maps/coverage.md.
```

### 3. Data-flow map for one test (`docs/maps/data-flow.md`)

**Contains:** one real test traced from the command line to the phone: which config, fixtures, flows, screens, data and utils it touches, in order.

**Example for this repository:** the trace of "a customer orders a drink from the menu" in [ARCHITECTURE.md](ARCHITECTURE.md#one-test-layer-by-layer).

**Prompt:**

```
Trace the test "a customer orders a drink from the menu" in tests/cart/order.spec.ts.
For each line, name the fixture, flow method, screen method, data and util it uses,
with file paths. Draw it as a Mermaid sequence diagram. Write docs/maps/data-flow.md.
```

### 4. Dependency map (`docs/maps/dependencies.md`)

**Contains:** what the framework depends on outside itself: packages and pinned versions, environment variables, apps, devices, CI secrets, cloud accounts.

**Example for this repository:**

| Depends on | Where it is set | Needed for |
| --- | --- | --- |
| `mobilewright`, `@mobilewright/test` (pinned) | `package.json` | Everything |
| Cloud driver packages | `package.json`, loaded in `src/config/targets.ts` | `MW_TARGET` other than `local` |
| `MW_TARGET`, `MW_WORKERS`, `MW_BUILD` | `.env` or CI | Choosing devices |
| `APP_BUNDLE_ID`, `ANDROID_APP`, `IOS_SIM_APP`, `IOS_IPA` | `.env` or CI | Finding the app |
| `TEST_USER_*`, `LOCKED_USER_*` | `.env` or CI secrets | Test accounts |
| Provider keys (`TESTINGBOT_KEY`, …) | CI secrets | Cloud runs |
| `apps/BrewStop.apk`, `apps/BrewStop-sim.zip` | Built by `tools/build-apps.sh` | Local runs |

**Prompt:**

```
List everything this framework needs from outside the repository: npm packages
with versions, every environment variable read in src/config/env.ts and
src/config/targets.ts, app files, and every secret named in .github/workflows.
Say where each is set and what breaks without it. Write docs/maps/dependencies.md.
```

### 5. Glossary (`docs/maps/glossary.md`)

**Contains:** the team's words, each with one line and a file where it appears.

**Example for this repository:**

| Term | Meaning | See |
| --- | --- | --- |
| Screen object | A class with one screen's locators and actions | `src/screens/login.screen.ts` |
| Flow | A task that crosses screens | `src/flows/order.flow.ts` |
| Fixture | Something a test asks for by name | `src/fixtures/index.ts` |
| Loaded marker | The test ID that shows a screen is ready | `src/screens/base.screen.ts` |
| Target | Where the phones are: local or a cloud provider | `src/config/targets.ts` |
| Project | One platform's run of the suite (`ios`, `android`) | `mobilewright.config.ts` |
| `@smoke` | Runs on every pull request | `docs/BEST-PRACTICES.md` |

**Prompt:**

```
Collect the domain and framework terms used in src/, tests/ and docs/. For each,
give a one-line meaning and one file where it is used. Write docs/maps/glossary.md.
```

## Your first test

1. **Pick a small scenario** from `docs/scenarios/` marked "not automated", or ask your lead for one.
2. **Find the closest existing test** and read it with its screen objects. Your test should look like its sibling.
3. **Look at the screen** with `npx mobilewright inspect`. Note the test IDs you need.
4. **Add what is missing, bottom-up:** a locator getter on the screen object; a flow method only if the task crosses screens and will be reused; data in `src/data` if you need a new known value.
5. **Write the test** in the feature's folder. Import from `src/fixtures`. Give it a tag and a name that is a sentence.
6. **Run it three times** on both platforms:

   ```bash
   npx mobilewright test tests/menu/menu.spec.ts --repeat-each=3
   ```

7. **Update the scenario** in `docs/scenarios/` with the test that now automates it.

With Claude Code, `/write-test` follows these same steps and `/review-test` checks the result against the rules. Read what it wrote before you commit it.

## Before you open a pull request

```bash
npm run check
```

It runs the typecheck and the framework-rule checks. Then:

- [ ] The new test passed three times in a row on both platforms.
- [ ] You went through the review checklist in [BEST-PRACTICES.md](BEST-PRACTICES.md#review-checklist).
- [ ] You did not rename, move or "tidy" existing tests.
- [ ] The pull request says which scenario it automates.
