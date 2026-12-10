# 10.3 Cleaning up recorded code: notes for the recording lane

Lecture shape: CourseSmith opener (`opener.md`) -> IDE segment (`course/video/lectures/10-03-code/spec.json`).
No Codegen recording in this lecture: it edits the file recorded in 10.2.

## Files

- Starting code (`code_from`): `../10-02-assertions-and-device-actions-in-codegen/recorded-cart.draft.ts`.
- `test.spec.ts`: the cleaned test. Applying the six `edit` steps of `spec.json` to the draft gives exactly
  this file (checked by script on 2026-12-09). If the 10.2 draft is replaced by the real Codegen output,
  re-check every `edit` old-text: each must appear exactly once.

## Run

- `npx mobilewright test 10-03` on both phones: expected pass on both.
- Start state: app on the sign-in screen (the link signs the demo user in).
- Stills: `10-03/ios-settings.png` (where 10.2's iPhone run ended) and `10-03/android-cart.png` (where 10.2's
  Android run stopped), so the opening picture matches the narration.

## TODO(verify)

- TODO(verify): the cleaned `test.spec.ts` passes on both phones. Its patterns are already verified
  separately: the conditional Open tap (lessons 8.7, 8.8), `getByTestId('cart-total')` with `toHaveText` on
  the iPhone (tests/cart/order.spec.ts), and `toHaveValue` on `settings-name` (lesson 8.8).
- TODO(verify): the narration of the `nth` step says the iPhone listed the total twice. Keep it only if the
  10.2 recording really produced `.nth(...)` on `cart-total`.
- TODO(verify): the `remember` step says "if the recording typed a password, add mask true": that refers to
  10.1's recording (password filled without a mask). Keep it in sync if 10.1 changes.

## Re-recorded 2026-12-10

- 10.2's Codegen output was re-recorded for real: no "Open in Brew Stop?" prompt, no `.nth(1)` on the total, and the
  clock click became `getByRole('text', { name: '1:23 PM' })` (fails on both phones a minute later). The cleanup
  steps now start from that file: remove the double tap, the clock line, the location; rename; add the
  open-if-visible prompt lines. The result equals test.spec.ts exactly, so the existing pass recording stands.
