# Scenarios: settings

Feature folder: `tests/settings/`. Format: see [docs/scenarios/README.md](../../../docs/scenarios/README.md).

Explored on the Android emulator (Pixel 8, API 36), signed in as the standard user, on 2026-12-10.

| ID | Title | Priority | Status |
| --- | --- | --- | --- |
| SET-001 | Settings shows who is signed in | P1 | Automated |
| SET-002 | A new display name shows on the menu | P2 | Automated |
| SET-003 | Save waits for a new name | P2 | Not automated |
| SET-004 | The switches turn on and off | P3 | Automated |
| SET-005 | Signing out returns to the sign-in form | P2 | Automated |
| SET-006 | Cancelling sign-out stays signed in | P2 | Automated |
| SET-007 | Help and feedback opens the help page | P2 | Not automated |
| SET-008 | The version line shows the app version | P3 | Not automated |
| SET-009 | Spaces around a new name are removed when it is saved | P3 | Not automated |
| SET-010 | The switches keep their choice after leaving Settings | P2 | Blocked |
| SET-011 | "Back to settings" on the help page returns to Settings | P3 | Not automated |
| SET-012 | Android Back on the help page returns to Settings | P3 | Not automated |
| SET-013 | Android Back does not close the sign-out dialog | P3 | Not automated |
| SET-014 | An unsaved name survives rotating the phone | P3 | Not automated |
| SET-015 | A very long name is saved and shown in full on the menu | P3 | Not automated |
| SET-016 | A saved name is kept after signing in again | P3 | Not automated |

---

### SET-001 Settings shows who is signed in

| Field | Value |
| --- | --- |
| Feature | Settings |
| Priority | P1 |
| Type | Functional |
| Preconditions | Signed in as the standard user. On Settings. |
| Steps | 1. Look at the line under the "Settings" heading. |
| Expected | It reads "Signed in as " followed by the standard user's email. |
| Automated by | `tests/settings/settings.spec.ts` › shows who is signed in |
| Status | Automated |

### SET-002 A new display name shows on the menu

| Field | Value |
| --- | --- |
| Feature | Settings |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in as the standard user. On Settings. |
| Steps | 1. Replace the display name with a new name. 2. Tap "Save name". 3. Open the Menu tab. |
| Expected | "Name saved" shows under the button. The menu heading reads "Hi <new name>, what would you like?". |
| Automated by | `tests/settings/settings.spec.ts` › a new display name shows on the menu |
| Status | Automated |

### SET-003 Save waits for a new name

| Field | Value |
| --- | --- |
| Feature | Settings |
| Priority | P2 |
| Type | Negative |
| Preconditions | Signed in as the standard user. On Settings. The display name field shows the current name. |
| Steps | 1. Look at "Save name" without changing anything. 2. Clear the field. 3. Type spaces only. 4. Type the current name with spaces around it. |
| Expected | "Save name" stays disabled at every step. It is enabled only when the field holds a name, other than spaces, that differs from the current one. |
| Automated by | — |
| Status | Not automated |

### SET-004 The switches turn on and off

| Field | Value |
| --- | --- |
| Feature | Settings |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed in as the standard user. On Settings, just opened. |
| Steps | 1. Check the two switches. 2. Turn "Marketing emails" on. 3. Turn "Order updates" off. |
| Expected | At first "Order updates" is on and "Marketing emails" is off. After the taps, "Marketing emails" is on and "Order updates" is off. |
| Automated by | `tests/settings/settings.spec.ts` › switches turn on and off |
| Status | Automated |

### SET-005 Signing out returns to the sign-in form

| Field | Value |
| --- | --- |
| Feature | Settings |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in as the standard user. On Settings. |
| Steps | 1. Tap "Sign out". 2. In the dialog, tap "Sign out". |
| Expected | The dialog asks "Sign out?" with the message "You will need to sign in again.". After confirming, the sign-in form shows. |
| Automated by | `tests/settings/settings.spec.ts` › signing out returns to the sign-in form |
| Status | Automated |

### SET-006 Cancelling sign-out stays signed in

| Field | Value |
| --- | --- |
| Feature | Settings |
| Priority | P2 |
| Type | Negative |
| Preconditions | Signed in as the standard user. On Settings. |
| Steps | 1. Tap "Sign out". 2. In the dialog, tap "Cancel". |
| Expected | The dialog closes. Settings still shows "Signed in as" with the user's email. |
| Automated by | `tests/settings/settings.spec.ts` › cancelling sign-out stays signed in |
| Status | Automated |

### SET-007 Help and feedback opens the help page

| Field | Value |
| --- | --- |
| Feature | Settings |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in as the standard user. On Settings. |
| Steps | 1. Tap "Help and feedback". |
| Expected | The help page opens with a "Back to settings" button, the heading "Help" and the help web page below it. The Settings tab stays selected. |
| Automated by | — (`tests/help/help-webview.spec.ts` opens help with a deep link, never from this button) |
| Status | Not automated |

### SET-008 The version line shows the app version

| Field | Value |
| --- | --- |
| Feature | Settings |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed in as the standard user. On Settings. |
| Steps | 1. Look at the last line of Settings, under "Sign out". |
| Expected | It reads "Brew Stop 1.0.0" (the version of the build under test). |
| Automated by | — |
| Status | Not automated |

### SET-009 Spaces around a new name are removed when it is saved

| Field | Value |
| --- | --- |
| Feature | Settings |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in as the standard user. On Settings. |
| Steps | 1. Replace the display name with a new name that has spaces before and after it. 2. Tap "Save name". 3. Open the Menu tab. 4. Open the Settings tab again. |
| Expected | The menu heading shows the name without the spaces ("Hi Asha, what would you like?"). Back on Settings, the field shows the name without the spaces. |
| Automated by | — |
| Status | Not automated |

### SET-010 The switches keep their choice after leaving Settings

| Field | Value |
| --- | --- |
| Feature | Settings |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in as the standard user. On Settings, switches at their defaults. |
| Steps | 1. Turn "Marketing emails" on. 2. Turn "Order updates" off. 3. Open the Menu tab. 4. Open the Settings tab again. |
| Expected | "Marketing emails" is still on and "Order updates" is still off. |
| Automated by | — |
| Status | Blocked (probable app bug: both switches go back to their defaults after step 4) |

### SET-011 "Back to settings" on the help page returns to Settings

| Field | Value |
| --- | --- |
| Feature | Settings |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed in as the standard user. On the help page, opened from Settings. |
| Steps | 1. Tap "Back to settings". |
| Expected | Settings shows, with the same display name as before. |
| Automated by | — |
| Status | Not automated |

### SET-012 Android Back on the help page returns to Settings

| Field | Value |
| --- | --- |
| Feature | Settings |
| Priority | P3 |
| Type | Platform |
| Preconditions | Android. Signed in as the standard user. On the help page, opened from Settings. |
| Steps | 1. Press the hardware Back button. |
| Expected | Settings shows. The app does not close. |
| Automated by | — |
| Status | Not automated |

### SET-013 Android Back does not close the sign-out dialog

| Field | Value |
| --- | --- |
| Feature | Settings |
| Priority | P3 |
| Type | Platform |
| Preconditions | Android. Signed in as the standard user. On Settings. |
| Steps | 1. Tap "Sign out". 2. Press the hardware Back button. |
| Expected | The "Sign out?" dialog stays open with "Cancel" and "Sign out". The user is still signed in. |
| Automated by | — |
| Status | Not automated |

### SET-014 An unsaved name survives rotating the phone

| Field | Value |
| --- | --- |
| Feature | Settings |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in as the standard user. On Settings. |
| Steps | 1. Type a new name without saving. 2. Rotate the phone to landscape. 3. Rotate it back to portrait. |
| Expected | The field still shows the typed name and "Save name" is still enabled. |
| Automated by | — |
| Status | Not automated |

### SET-015 A very long name is saved and shown in full on the menu

| Field | Value |
| --- | --- |
| Feature | Settings |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in as the standard user. On Settings. |
| Steps | 1. Replace the display name with a name of about 55 characters. 2. Tap "Save name". 3. Open the Menu tab. |
| Expected | "Name saved" shows. The menu heading shows the whole name, wrapped over several lines, and the search field and filters below it stay usable. |
| Automated by | — |
| Status | Not automated |

### SET-016 A saved name is kept after signing in again

| Field | Value |
| --- | --- |
| Feature | Settings |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed in as the standard user, without "Remember me". On Settings. |
| Steps | 1. Save a new display name. 2. Close the app. 3. Open it and sign in again. 4. Open Settings. |
| Expected | To be decided by the product owner. Today the field shows the account's original name ("Demo"), not the saved one, although the app said "Name saved". |
| Automated by | — |
| Status | Not automated |
