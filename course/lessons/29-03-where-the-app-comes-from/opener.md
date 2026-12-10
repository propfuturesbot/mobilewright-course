# 29.3 Where the app comes from

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_comparison, diagram_moves]

1 (whiteboard story: a test job on a fresh machine, holding a test file, looking around an empty room for 'the app'): "Our CI machine has the code now, and Node, and Java. But a mobile test needs one more thing that a web test doesn't. The app itself. An A P K for Android, and a simulator build for the iPhone. So where does a brand-new machine get those from?"

2 (whiteboard metaphor: a bakery; one baker bakes a cake in the back, and three shop assistants each take a slice from the same cake to sell; a crossed-out picture of each assistant baking their own cake): "Think of a bakery. One baker bakes the cake, once, in the back. Every shop assistant sells a slice of that same cake. You'd never ask each assistant to bake their own, because it's slow, and the cakes would come out slightly different. Building an app is like baking that cake. It's slow, and you want everyone testing the exact same one."

3 (board comparison: left 'this course': a folder apps/ with BrewStop.apk and BrewStop-sim.zip, a padlock-free git icon, labelled 'built once, committed'; right 'your company': a 'build' job box producing one file, arrows to 'android-smoke' and 'nightly'): "In this course, I took a shortcut on purpose. I built Brew Stop once and committed the two files in a folder called apps. So every job just checks out the code, and the app is already there. You never have to build it. In a company, you won't commit your app. The app changes with every pull request. So there, a build job runs first, once, and hands the file to every test job."

4 (diagram that builds: 'build-android' job -> 'upload-artifact: app-android' -> two arrows to 'android-smoke' and 'android-regression', each 'download-artifact' then 'ANDROID_APP=build/BrewStop.apk' -> the same tests): "And here's the clever part. Our tests don't care which way the file arrives. The framework only asks one question: what's the path to the app? Today the answer is the apps folder. In a company, it's wherever the build job put it. Let me show you where that question is answered in code."
