# 30.5 notes for the recording lane

- Type: demo. Opener (3 scenes, about 1.5 min) + IDE segment `30-05-code`, file `targets.ts`, code from
  `mobilenext.ts.txt`: `realDeviceProjects()` and the `mobilenext` case of src/config/targets.ts, re-wrapped.
- Driver: @mobilewright/driver-mobilenext 1.0.1, a dependency of Mobilewright (nothing to install). Reads
  MOBILENEXT_API_KEY by itself. Options (dist/driver.d.ts): apiKey, allocationTimeout (default 15 min),
  testResult.uploadReport 'on' | 'off' | 'on-failure' (default 'on'), uploadTimeout.
- The run (`smoke`) is MANUAL: needs a Mobile Next Cloud account. Android only (no IOS_IPA). Still:
  public/30-05/mobilenext-run.png (label MOBILE NEXT).

## TODO(verify)

- Placeholder terminal (6 passed) must be replaced; the tokyo smoke test needs geolocation, which may or may not work
  on a Mobile Next real device.
- What the uploaded run looks like on mobilenext.ai (narration says "there's our run, on their site"): adjust wording
  to what the page shows.
- Pricing / trial availability for Mobile Next Cloud: not stated; confirm students can get an API key.


## Recorded 2026-12-10

- Recorded with Mobile Next (Hobby plan): 5 passed, 1 skipped (tokyo fixme on Android), 1.8 min, real Android. Still = uploaded run page, header (commit author) and sidebar cropped.
