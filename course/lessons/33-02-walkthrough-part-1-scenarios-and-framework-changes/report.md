# Explore report: Settings

Explored on the Android emulator (Pixel 8, API 36), Brew Stop `com.mwcourse.brewstop`, signed in as the
standard user, 2026-12-10. Scenarios: [settings.md](settings.md).

## Count

- 16 scenarios, SET-001 to SET-016.
- 5 are automated (SET-001, 002, 004, 005, 006), all in `tests/settings/settings.spec.ts`.
- 1 is P1 (SET-001), and it is automated. **No P1 scenario is left unautomated.**
- 11 are not automated: 3 are P2 (SET-003, SET-007, SET-010), 8 are P3.
- SET-010 is blocked by a probable app bug (below).

## What I tried and what happened

| Tried | Result |
| --- | --- |
| Opened Settings | "Signed in as demo@brewstop.app", field shows "Demo", "Save name" disabled |
| Same name, untouched | Save disabled |
| Empty field | Save disabled |
| Spaces only | Save disabled |
| Current name with spaces around it | Save disabled (spaces are ignored in the comparison) |
| New name with spaces around it, then Save | Save enabled; "Name saved" shows; menu reads "Hi Asha, what would you like?"; field shows "Asha" after leaving and returning |
| A name of about 55 characters | Saved; the menu heading wraps over three lines; no length limit |
| Switches | Defaults: Order updates on, Marketing emails off. Both toggle |
| Switches, then Menu tab and back | **Both back at their defaults** |
| Help and feedback | Help page opens: "Back to settings", heading "Help", web view. "Back to settings" and Android Back both return to Settings |
| Android Back on Settings | Leaves the app (normal for a root tab) |
| Rotate with an unsaved name | Name and Save state kept |
| Sign out, then Android Back | Dialog stays open |
| Sign out, then Cancel | Dialog closes; still signed in. I did not confirm sign-out at any point |
| Version line | "Brew Stop 1.0.0" |

## Probable bugs

1. **Switches forget their choice.** Step: on Settings turn "Marketing emails" on and "Order updates" off, open
   the Menu tab, open Settings again. Expected: Marketing emails on, Order updates off. Actual: Order updates on,
   Marketing emails off (the defaults). The display name, by contrast, is kept. (SET-010)
2. **A saved name is lost on the next sign-in** (needs a product decision, so filed as a question). Step: save the
   name "Asha", close the app, open it and sign in again without "Remember me", open Settings. Expected: "Asha",
   since the app said "Name saved". Actual: "Demo". (SET-016)
3. Minor: right after saving a name typed with spaces around it, the field still shows the spaces until you leave
   Settings and come back. What is saved is correct.

## Elements that need a test ID

None. Every Settings element a test needs already has one: `settings-title`, `settings-email`, `settings-name`,
`settings-save`, `settings-saved`, `settings-order-updates`, `settings-marketing`, `settings-help`,
`settings-signout`, `settings-version`, and on the help page `help-title` and `help-back`. All of them already
have getters in `src/screens/settings.screen.ts` and `src/screens/help.screen.ts`.

Not needing one:

- The labels "Display name", "Order updates" and "Marketing emails" have no test ID, but tests read the field and
  switches directly.
- The sign-out dialog is a system alert (Android ids `android:id/button1` and `button2`). The app cannot give its
  buttons test IDs; `answerDialog` in `src/utils/dialogs.ts` already handles it.

## What I would automate first

1. **SET-003 Save waits for a new name.** P2, and it guards the one input on the screen: it stops empty or
   spaces-only names from reaching the menu greeting. It needs no new screen code (`displayName`, `saveName`) and
   no sign-out, so it is fast and safe to run on every build.
2. **SET-007 Help and feedback opens the help page.** P2. Today the help tests start from a deep link, so nothing
   checks that the button on Settings works. One tap through the existing `openHelp()` and `helpScreen.expectLoaded()`.
3. **SET-010 The switches keep their choice**, once the app is fixed. Write it now as a known failure only if the
   team wants the bug tracked by a test; otherwise wait for the fix.

The rest are P3. SET-012 and SET-013 are Android-only and cheap, and are worth adding with a platform guard when
the P2s are done. SET-016 should wait until the product owner decides what should happen.
