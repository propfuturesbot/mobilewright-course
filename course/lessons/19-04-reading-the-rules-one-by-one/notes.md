# 19.4 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~75 s) + **two IDE segments**, no phones:
  - `course/video/lectures/19-04-code/spec.json`: `tests/auth/practice.spec.ts` (code `practice.spec.ts.txt`):
    T1-T8, C1-C3. Ends on a spoken bridge (no outro).
  - `course/video/lectures/19-04b-code/spec.json`: `src/screens/stores.screen.ts` (code `stores.screen.ts.txt`, the
    real file with one getter wrapped): S1, S2, and F1 explained. Remember + outro.
  - Join: opener -> 19-04 -> 19-04b.
- The practice test exists only inside the sandbox (`19-02-.../sandbox.sh` copies it to `tests/auth/practice.spec.ts`
  in a throwaway copy of the repo). Nothing is ever written to the real `tests/` or `src/`.
- Each broken version is ONE recording `edit` on the clean lesson file (whole test replaced), so recordings never
  depend on each other. On screen, the `edit` steps go clean -> draft -> shortcuts -> leftovers -> clean -> untagged
  -> clean; the validator checked each recording edit applies to the clean file.
- Every run's terminal in spec.json is the **real output** (2026-12-09), shaped like record.py's `plain_lines`:
  - clean: `✓ 30 files follow the framework rules`
  - draft: T1 :2, T2 :11, T7 :8 (3 violations)
  - shortcuts: T3 :10, T4 :9, T6 :7 (3); the literal password on line 8 is NOT caught (the narration says so)
  - leftovers: T5 :3, C1 :7, C3 :8, C2 :8 (4)
  - untagged: T8 :3 (1)
  - 19-04b screen: S1 :21, S2 :8 (2 violations in 29 files)
- The broken versions are split so each run's output fits the 8-line terminal panel.
- Note: record.py's plain_lines colours lines red only for error/Error/✘/failed, not the checker's `✗`; after
  re-recording, the lines will be plain white unless the tone is set by hand.

## TODO(verify)

- File counts (30 / 29) if `src/` or `tests/` change before recording.
