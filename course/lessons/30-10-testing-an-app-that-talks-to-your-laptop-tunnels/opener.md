# 30.10 Testing an app that talks to your laptop: tunnels

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_narrative_scene, board_metaphor, isometric_scene]

1 (whiteboard story: a developer runs a server on their laptop at localhost:3000; a cloud phone tries to reach it and gets 'cannot connect'): "Here's a problem you'll hit at work, even though our demo app never will. Your app talks to a server. During testing, that server runs on your laptop, or on a staging machine inside the company network. On your local emulator, it works. On a cloud phone, the app can't reach it at all."

2 (whiteboard metaphor: a private office building with a locked front door; a courier from outside can't get in; then a secure tube from the office straight to the courier's van): "Why? Because the cloud phone is in someone else's building. Your laptop is behind your company's front door, and the phone is outside it. A tunnel is a private tube from your machine to the provider. The phone's requests travel through the tube, and come out on your side of the door."

3 (isometric diorama: a laptop with a server, a tunnel pipe crossing the internet to a data centre, a phone in a rack sending a request back through the pipe): "Both TestingBot and Sauce Labs can start that tube for you, at the start of the run, and close it at the end. And I'll be straight with you: Brew Stop doesn't need one. It has no server; everything it shows is inside the app. So this lecture shows you what you'd add for your own app, straight from the drivers' docs. Let me show you in code."
