# 22.3 notes for the recording lane

- **Prerequisite:** `@mobilewright/cli` installed globally (22.1). Both phones online. iOS simulator prepared with
  `npm run setup:ios-simulator` (AutoFill off), as for every sign-in test.
- **File shown:** `from-cli.spec.ts`, a normal lesson test (`@mobilewright/test`, picked up by
  `testMatch: course/lessons/**/*.spec.ts`). Typechecks with the repo's `tsconfig.json`.
- **Runs:** `act` (records Android: launch, a snapshot so refs exist, fill, fill, tap; the terminal shows the code
  lines the CLI prints) then `pass` (`npx mobilewright test {spec}`, both phones).
- **Still:** `public/22-03/{ios,android}-login.png` come from the `pass` recording.
- Fact from Mobilewright 1.0.1's README: the CLI "prints the corresponding Mobilewright code after actions so an
  explored flow can become a test". The test IDs used are real (`demo-app/src/screens/LoginScreen.tsx`,
  `MenuScreen.tsx`); the same sign-in steps pass on both phones in lesson 1.1.

## TODO(verify) — before recording

- **What the CLI really prints** after `fill` and `tap`. The draft assumes
  `await screen.getByTestId('login-email').fill('demo@brewstop.app');`. If it prints a different locator
  (`getByLabel('Email')`, `getByRole(...)`) or a different format, paste the real lines into `from-cli.spec.ts`
  lines 5-9 and rewrite the `act`, `l9_why` narration and marks to match. Keep the lesson honest: if it picks a
  label, say so and say why we'd prefer the test ID.
- Whether the printed `fill` for the password already includes `{ mask: true }`. The `l8_review` narration says it
  doesn't ("The CLI printed exactly what I typed"); change it if it does.
- The refs `e7`, `e8`, `e9` in the `act` command: same placeholders as 22.2. Use the real ones.
- Terminal blocks are placeholders; the lane replaces them.
