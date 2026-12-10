# 29.4 Android smoke tests on a Linux runner

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_metaphor, isometric_scene, diagram_moves]

1 (whiteboard story: a tester on a laptop starts the Pixel emulator from Android Studio with one click; then the same tester stands in front of a bare server rack with no screen and no mouse, scratching their head): "On your laptop, starting an Android emulator is one click in Android Studio. A window opens, there's the phone. Now imagine doing that on a machine in a data centre that has no screen, no mouse, and nobody sitting at it. That's what a GitHub runner is. So how do you get a phone onto it?"

2 (whiteboard metaphor: a stage crew sets up a stage before a concert, the band plays, and the crew takes it all down afterwards; the crew is labelled 'emulator runner', the band 'our tests'): "Think of a concert crew. They build the stage, the band plays its set, and the crew takes the whole thing down again. We use a ready-made GitHub action that does exactly that for Android. It creates an emulator, starts it, waits until it's ready, runs our command, and shuts it down."

3 (isometric diorama: a Linux server; inside it a smaller box labelled 'KVM' with a lightning bolt, and inside that a Pixel phone; a slow snail next to a crossed-out version without KVM): "There's one catch, and it decides whether this works at all. An emulator is a whole phone, pretending to be hardware. Without help from the processor, it crawls, and tests time out. On Linux, that help is called K V M. GitHub's Linux machines have it, but by default our user isn't allowed to use it. So the job switches it on first."

4 (diagram that builds: 'rules passes' -> 'ubuntu-latest' -> 'turn on KVM' -> 'emulator runner: API 35, Pixel 8, animations off' -> 'npx mobilewright test --project=android --grep @smoke' -> 'report-android-smoke'): "So the job reads like this. Wait for the rules job. Get a Linux machine. Allow K V M. Start an Android 15 Pixel 8, with animations off. Run the smoke tests on Android only. Back in section 28 I skipped the K V M step, and promised we'd come back to it. Let's read the whole job now."
