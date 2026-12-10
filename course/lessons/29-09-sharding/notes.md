# 29.9 notes for the recording lane

- Type: demo. Opener (4 scenes, about 95 s) + IDE segment `29-09-code`, file `android-regression.yml` shown as
  nightly.yml: the `android-regression` job with its KVM step replaced by one comment; `script:` folded with `>-`.
  Otherwise the same data as the real job (Ruby check).
- Runs `shard1`, `shard2`, `shard3` are REAL and terminal only:
  `npx mobilewright test tests --project=android --shard=N/3 --list`. The totals in the spec are placeholders.
  The narration says the three lists together are the whole Android suite with no test twice: check the real lists
  add up (31 Android tests on 2026-12-09, docs/VERIFIED.md).

## TODO(verify)

- That `--shard` with `--list` prints only that shard's tests in Mobilewright 1.0.1.
- BLOCKER for the workflow itself: nightly.yml has never run on GitHub (three emulators in parallel, blob uploads).
