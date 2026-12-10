# 3.5 doctor and devices: notes for the recording lane

Shape: opener -> IDE segment (`03-05-code/spec.json`). No phones on purpose (`"phones": []`): the editor is full width so
the doctor and devices tables fit. File: `check.sh` (bash).

## Runs (all real output, captured 2026-12-09, Mobilewright 1.0.1, both phones running)
- `doctor`: full run is 17 ok; the terminal shows an 8-line EXCERPT (the panel shows 8 lines; colours stripped).
- `broken`: `source tools/env.sh; unset ANDROID_HOME; npx mobilewright doctor` -> "14 ok · 1 error", exit 1. Excerpt.
- `fixed`: `source tools/env.sh` again stands in for "a new terminal" (on this Mac the variables come from
  tools/env.sh, not ~/.zshrc). Excerpt.
- `devices`: real table, trailing spaces trimmed.
- When replacing with re-recorded output, keep excerpts of at most 8 lines.

## Side effect seen
- `npx mobilewright doctor` and `devices` left a `mobilecli-darwin-arm64 daemon start` process running. I stopped it
  (`pkill -f "mobilecli-darwin-arm64 daemon"`) as a precaution (compare docs/VERIFIED.md issue 11). Do the same after
  recording, before the next `mobilewright test`.

## Also seen (not used)
- doctor in a terminal with NO env (no tools/env.sh): Xcode ✗ (command line tools at /Library/Developer/CommandLineTools),
  iOS Simulators ✗, Java ⚠, JAVA_HOME ⚠, ANDROID_HOME ✗, ADB ✗ x2, Emulator ⚠: "7 ok · 3 warnings · 5 errors".
  Good material for the section 3 quiz.
