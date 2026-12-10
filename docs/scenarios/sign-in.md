# Scenarios: sign in and first launch

Feature folder: `tests/auth/`. Format: see [README.md](README.md).

| ID | Title | Priority | Status |
| --- | --- | --- | --- |
| SIGN-001 | A customer signs in and sees the menu | P1 | Automated |
| SIGN-002 | A wrong password shows an error and stays on the form | P2 | Automated |
| SIGN-003 | A locked account cannot sign in | P2 | Automated |
| SIGN-004 | The button stays off until both fields are filled | P2 | Automated |
| SIGN-005 | The welcome banner shows once, then never again | P2 | Automated |
| SIGN-006 | An unknown email shows the same error as a wrong password | P2 | Not automated |
| SIGN-007 | "Remember me" keeps the customer signed in after a restart | P2 | Not automated |
| SIGN-008 | Without "Remember me", a restart returns to the sign-in form | P3 | Not automated |
| SIGN-009 | The email is accepted in any letter case and with spaces around it | P3 | Not automated |
| SIGN-010 | A spinner shows while signing in | P3 | Won't automate |

---

### SIGN-001 A customer signs in and sees the menu

| Field | Value |
| --- | --- |
| Feature | Sign in |
| Priority | P1 |
| Type | Functional |
| Preconditions | App open on the sign-in form. |
| Steps | 1. Enter the standard user's email. 2. Enter the password. 3. Tap "Sign in". |
| Expected | The menu shows "Hi Demo, what would you like?". |
| Automated by | `tests/auth/login.spec.ts` › a customer signs in and sees the menu |
| Status | Automated |

### SIGN-002 A wrong password shows an error and stays on the form

| Field | Value |
| --- | --- |
| Feature | Sign in |
| Priority | P2 |
| Type | Negative |
| Preconditions | App open on the sign-in form. |
| Steps | 1. Enter the standard user's email. 2. Enter a wrong password. 3. Tap "Sign in". |
| Expected | "Wrong email or password" is shown. The "Sign in" button is still on screen. |
| Automated by | `tests/auth/login.spec.ts` › a wrong password shows an error and stays on the form |
| Status | Automated |

### SIGN-003 A locked account cannot sign in

| Field | Value |
| --- | --- |
| Feature | Sign in |
| Priority | P2 |
| Type | Negative |
| Preconditions | App open on the sign-in form. A locked account exists. |
| Steps | 1. Enter the locked user's email and correct password. 2. Tap "Sign in". |
| Expected | "This account is locked" is shown. |
| Automated by | `tests/auth/login.spec.ts` › a locked account cannot sign in |
| Status | Automated |

### SIGN-004 The button stays off until both fields are filled

| Field | Value |
| --- | --- |
| Feature | Sign in |
| Priority | P2 |
| Type | Edge |
| Preconditions | App open on the sign-in form, both fields empty. |
| Steps | 1. Look at the button. 2. Enter an email. 3. Enter a password. |
| Expected | The button is disabled after steps 1 and 2, and enabled after step 3. |
| Automated by | `tests/auth/login.spec.ts` › the button stays off until both fields are filled |
| Status | Automated |

### SIGN-005 The welcome banner shows once, then never again

| Field | Value |
| --- | --- |
| Feature | First launch |
| Priority | P2 |
| Type | Functional |
| Preconditions | The app has no saved data. |
| Steps | 1. Open the app. 2. Tap "Got it" on the banner. 3. Close and reopen the app. |
| Expected | The banner shows after step 1, is gone after step 2, and does not return after step 3. |
| Automated by | `tests/auth/first-launch.spec.ts` › the welcome banner shows once, then never again |
| Status | Automated. Skipped on real iPhones, where app data cannot be cleared. |

### SIGN-006 An unknown email shows the same error as a wrong password

| Field | Value |
| --- | --- |
| Feature | Sign in |
| Priority | P2 |
| Type | Negative |
| Preconditions | App open on the sign-in form. |
| Steps | 1. Enter an email with no account (`users.unknown`). 2. Enter any password. 3. Tap "Sign in". |
| Expected | "Wrong email or password" is shown. The message does not reveal whether the email exists. |
| Automated by | — |
| Status | Not automated |

### SIGN-007 "Remember me" keeps the customer signed in after a restart

| Field | Value |
| --- | --- |
| Feature | Sign in |
| Priority | P2 |
| Type | Functional |
| Preconditions | App open on the sign-in form. |
| Steps | 1. Turn on "Remember me". 2. Sign in. 3. Close and reopen the app. |
| Expected | The menu is shown without signing in again. |
| Automated by | — |
| Status | Not automated. The test must sign out or clear app data afterwards, or every later test on that device starts signed in. |

### SIGN-008 Without "Remember me", a restart returns to the sign-in form

| Field | Value |
| --- | --- |
| Feature | Sign in |
| Priority | P3 |
| Type | Functional |
| Preconditions | App open on the sign-in form. "Remember me" is off. |
| Steps | 1. Sign in. 2. Close and reopen the app. |
| Expected | The sign-in form is shown. |
| Automated by | — |
| Status | Not automated |

### SIGN-009 The email is accepted in any letter case and with spaces around it

| Field | Value |
| --- | --- |
| Feature | Sign in |
| Priority | P3 |
| Type | Edge |
| Preconditions | App open on the sign-in form. |
| Steps | 1. Enter ` Demo@BrewStop.app ` with the correct password. 2. Tap "Sign in". |
| Expected | The menu is shown. |
| Automated by | — |
| Status | Not automated |

### SIGN-010 A spinner shows while signing in

| Field | Value |
| --- | --- |
| Feature | Sign in |
| Priority | P3 |
| Type | Functional |
| Preconditions | App open on the sign-in form. |
| Steps | 1. Enter valid details. 2. Tap "Sign in". |
| Expected | A spinner replaces the button until the result arrives. |
| Automated by | — |
| Status | Won't automate. The spinner is on screen for under a second, so a test for it would be flaky and would prove little. |
