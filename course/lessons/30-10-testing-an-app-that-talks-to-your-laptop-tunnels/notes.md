# 30.10 notes for the recording lane

- Type: demo, no runs. Opener (3 scenes, about 1.5 min) + IDE segment `30-10-code`, file shown as
  `mobilewright.config.ts`, code from `tunnels.ts.txt`. It is NOT in this repo's config (the file's first two lines
  say so): Brew Stop has no server (HelpScreen renders inline HTML), so it needs no tunnel.
- Sources: TestingBot driver README + dist/options.d.ts (`tunnel?: boolean | {...}`, `tunnelIdentifier`; needs Java
  and the optional peer `testingbot-tunnel-launcher`, not installed here); Sauce driver README (`sauceConnect`,
  `sauceConnectOpts.tunnelDomains`, localhost not sent through the tunnel, `localtest.me` with
  `proxyLocalhost: 'allow'`, org must allow Sauce Connect on public devices).

## TODO(verify)

- Nothing was run: no tunnel has been started from this repo. If the owner wants a live demo, it needs a small local
  server and a test app build pointing at it, which this course does not have.
- Mobile Next Cloud tunnel support: not covered (unknown). Do not claim it either way.
