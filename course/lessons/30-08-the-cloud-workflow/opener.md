# 30.8 The cloud workflow

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: a tester runs 'MW_TARGET=testingbot npm run test:smoke' on a laptop, then goes on holiday; nobody runs it for three weeks): "We can run the suite on a cloud from our laptop now. But anything that depends on someone remembering to run it, doesn't get run. So, like the nightly suite in section 29, the cloud run belongs in CI."

2 (whiteboard metaphor: a building's fuse box; three switches labelled testingbot, mobilenext, saucelabs; two are off and taped over with 'no key', one is on): "Here's the picture. Think of a fuse box with one switch per provider. Our workflow has a job for every provider the repo supports. But a switch only turns on if that provider's secret is set. No key, and that job just says 'skipping' and goes green. So you can keep the file even if you only ever use one provider."

3 (diagram that builds: 'Mondays 04:00 or Run workflow button' -> matrix: three boxes 'testingbot', 'mobilenext', 'saucelabs' on ubuntu-latest -> each: 'secret set?' -> yes: 'run @smoke, upload report' / no: 'skip'): "And the flow: it runs every Monday morning, or when you press Run workflow. Three jobs start side by side, one per provider, each on a plain Linux machine, because the phones are in the provider's data centre, not on the runner. Each checks its secret, runs the smoke tests, and uploads the report. Let's read it."
