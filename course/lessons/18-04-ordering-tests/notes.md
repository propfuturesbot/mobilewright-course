# 18.4 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~90 s) + IDE segment `course/video/lectures/18-04-code/spec.json`.
- Code file: `order.spec.ts.txt`, an excerpt of `tests/cart/order.spec.ts` (70 lines, ~125 once wrapped): five of the
  six tests, wrapped to 68 characters. Line 96 is a comment marking where "the same drink in two sizes makes two lines"
  sits in the real file. The narration says the sixth test exists and appears in the run.
- Run: `npx mobilewright test tests/cart --workers=2` (the real file: all six tests). Start on the sign-in screen.
- The `honest` step tells the docs/VERIFIED.md fact: "the same drink in two sizes" failed once on iOS with
  "Element not scrolled into view after 10 swipes", not yet reproduced. If it fails during recording, the lane stops
  (expect pass): re-record, and tell the writer, because 18.8 uses this case as its example.
- Android `screenrecord` stops at 170 s (`record.py`). Six tests on two workers should fit; if the clip is cut,
  record `--project=ios` and `--project=android` separately.

## TODO(verify)

- Trim the real terminal to 8 lines. Expected: 12 passed.
