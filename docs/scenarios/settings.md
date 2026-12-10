# Scenarios: settings

Feature folder: `tests/settings/`. Format: see README.md.

| ID | Title | Priority | Status |
| --- | --- | --- | --- |
| SET-001 | Settings shows who is signed in | P1 | Automated |
| SET-002 | A new display name shows on the menu | P2 | Automated |
| SET-003 | Save waits for a new name | P2 | Not automated |
| SET-004 | The switches turn on and off | P3 | Automated |
| SET-005 | Signing out returns to sign-in | P1 | Automated |
| SET-006 | Cancelling sign-out stays signed in | P2 | Automated |
| SET-007 | Help and feedback opens help | P3 | Not automated |
| SET-008 | The app version is shown | P3 | Not automated |

---

### SET-003 Save waits for a new name

| Field | Value |
| --- | --- |
| Feature | Settings |
| Priority | P2 |
| Type | Edge |
| Preconditions | Signed in as Demo, on Settings. |
| Steps | 1. Type Asha as the name. 2. Replace it with spaces. |
| Expected | Save name is off, then on, then off again. |
| Automated by | — |
| Status | Not automated |
