# 15.1 notes for the recording lane

- Type: concept. CourseSmith only (`concept.md`, about 4.5 min), `length="precise"`. First lecture of section 15
  ("Welcome to section 15" is allowed). Ends on a "what's next" scene; no thanks line (CourseSmith's card says it).
- The case study is real (docs/VERIFIED.md "iPhone: 'Save Password?' sheet"; `src/screens/login.screen.ts`
  `dismissSavePasswordIfShown`; `tools/simulator-setup/autofill-off.setup.ts`; `demo-app/src/screens/LoginScreen.tsx`
  `autoComplete="off"` + `textContentType` with the comment "Demo app only: stop iOS offering to save the password").
  Numbers used: plain lesson file with AutoFill on failed 2 of 3; framework sign-in test with AutoFill on passed 4 of 4.
- "While the sheet is up the app is missing from the accessibility tree ... 'no matching element'": VERIFIED.md, verbatim
  meaning. The error text "no matching element found" is Mobilewright 1.0.1's (`core/dist/locator.js`, and expect's
  "but no matching element was found").
- Scene 6 draws the failure screenshot and the view tree. If real images exist from the original failure, use them as
  references; otherwise a whiteboard sketch is fine. Do not invent element names for the sheet beyond "Not Now".

## TODO(verify)

- Scene 7 says the in-app change (`autoComplete="off"`, `textContentType`) did not stop the sheet. That comes from the
  course build notes (and VERIFIED.md still lists the sheet as appearing "after any successful sign-in" with AutoFill
  on). Confirm with the owner before recording, or cut the sentence "We'd already tried telling iOS ... The sheet still came."
- Scene 5 says the failing locator was the menu title (the lesson 1.1 test). VERIFIED.md says "every next step fails";
  confirm the first failing step in the original run was the `menu-title` assertion, or reword to "the next step".
