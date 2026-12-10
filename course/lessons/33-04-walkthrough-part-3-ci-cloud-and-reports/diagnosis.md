# Diagnosis: settings-save.spec.ts on Android

1 failed, 1 distinct problem. Most likely cause: a test bug. The
last assertion expects the opposite of what SET-003 says.

## Settings › save name waits for a new name

**What failed:** `save name waits for a new name` (@regression),
android project, Pixel_8_API_36 emulator (Android 16). It failed
on the last step, line 31: after `displayName.fill('Asha')`, the
check `expect(settingsScreen.saveName).toBeDisabled()`.
Steps 1 to 4 (unchanged, cleared, spaces, current name with spaces)
all passed with Save name disabled.

**Expected and actual:** the report says
"Expected element to be disabled, but it was not". The screenshot
shows "Asha" in the Display name field and "Save name" in its full
brown colour, so the button is enabled. That is correct: SET-003
says Save name "is enabled only when the field holds a name, other
than spaces, that differs from the current one". The app's rule
agrees: `disabled={!draft.trim() || draft.trim() === name}` in
`demo-app/src/screens/SettingsScreen.tsx:48`.

**Class and confidence:** test bug, high. The element exists, the
test ID `settings-save` was found, and the app did what the scenario
expects. The test's last assertion was written the wrong way round.

**Next step:** test owner. Change line 31 to
`await expect(settingsScreen.saveName).toBeEnabled();`
While there: the name `'Asha'` is a literal; the framework wants
account details from `users`, so take the new name from data. The
spec comment points to `docs/scenarios/settings.md`; SET-003 lives
in `course/lessons/33-02-.../settings.md` in this lesson.
Then run it 3 times in a row on both phones before marking SET-003
as Automated.

## What I could not determine

- The view-tree-on-failure attachment is not in
  `mobilewright-report/data/`. That folder holds only the screenshot
  and a copy of `error-context.md`. I judged the button's state from
  the screenshot and the app source instead.
- The iOS result: this run was Android only.
- I did not rerun the test, so the fix is not yet proven.
