# 18.2 Sign-in tests

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

1 (whiteboard story: a busy coffee shop at 8 a.m.; a queue of people holding phones; on every phone the Brew Stop sign-in screen with a red error; the queue is turning around and walking out): "Picture eight in the morning. A release went out overnight, and the sign-in button stopped working. The menu is perfect. The cart is perfect. Doesn't matter. Nobody gets past the front door, so nobody orders anything. That's why sign-in is the first thing we automate."

2 (board metaphor: a doorman at a café door with a guest list; four small vignettes around him: he lets a regular in with a smile; he stops someone who says the wrong password; he turns away someone whose name is crossed out "locked"; the door handle stays locked until the guest has shown both a name and a ticket): "Think of a good doorman. He lets the regulars in. He stops someone who gets the password wrong, and tells them so. He turns away anyone on the banned list. And he doesn't open the door until you've shown him both your name and your ticket. Four jobs, and every one of them is a test."

3 (whiteboard story: the same café's first-time visitor gets a welcome card from the host; the second visit, no card; a small calendar shows day 1 and day 2): "And there's a fifth. On your very first visit, the host hands you a welcome card. On your second visit, no card. Simple to say. Surprisingly tricky to test, because the app has to forget you've ever been there."

4 (labelled diagram that builds: the tests/auth folder with two files; login.spec.ts fans out to four boxes: "signs in and sees the menu (@smoke)", "wrong password: error, stays on form", "locked account cannot sign in", "button off until both fields are filled"; first-launch.spec.ts points to one box: "welcome banner: once, then never again" with a small hammer icon labelled "app.clearData()"): "So the auth folder has two files. Login dot spec holds the four doorman tests, and one of them is a smoke test. First launch dot spec holds the welcome banner, and the one tool in the whole suite that wipes the app clean. Let's open the first file."
