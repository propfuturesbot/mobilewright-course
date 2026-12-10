# 24.5 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~70 s) + IDE segment `24-05-code`, reading the agent's menu catalog
  (`code_from` = 24.3's `menu.md.txt`, so both lectures show the same file).
- Run `list`: `npx mobilewright test tests/menu --list`, terminal only (no phone needed; 12 = 6 tests x 2 projects).
- Stills (MANUAL entry `stills`): capture by hand on both phones; `record.py` would otherwise copy the wrong frames.
  `24-05/ios-menu.png`, `android-menu.png` (menu loaded), `ios-tea-latte.png`, `android-tea-latte.png` (search
  "latte" + Tea: "2 items", Matcha Latte and Turmeric Latte), `ios-caps.png`, `android-caps.png` ("LATTE": "6 items").
  These are the app's real results (search lower-cases and trims; Matcha Latte and Turmeric Latte are Tea).
- Step `missing` is true: `demo-app/App.tsx` `signOut()` sets `favorites` to `[]`.
- Step `choice`: "Blocked (say by what)" is a valid Status in `docs/scenarios/README.md`.

## TODO(verify)

- Built on the placeholder menu catalog. After 24.2 is recorded: re-point `check2` / `check2b` / `choice` at the real
  scenarios (or choose others with exact expected results), fix `focus` and `marks`.
- Step `invented` has a bracketed placeholder: name a real invention from the agent's file, or say plainly that it
  invented nothing this time (and keep the hypothetical, clearly as a hypothetical).
- If the real catalog does include favourites after sign-out, change step `missing` to another thing the agent
  could not have reached by walking the menu.

## Recorded 2026-12-10

- Re-mapped onto the real catalog (24.3's menu.md.txt): check1 = 7 "Automated by" claims (6 menu tests + MENU-002 in
  the order spec), list = `./tests/menu --list` (12 tests), check2 = MENU-018, check2b = MENU-009, choice = MENU-026,
  missing = favourites cleared on sign-out (App.tsx signOut; the catalog only covers restart, MENU-033).
  `invented`: no invention found in the scenarios I checked; the narration says so and keeps the hypothetical.
- Stills taken with a temporary spec on both phones (deleted afterwards).
