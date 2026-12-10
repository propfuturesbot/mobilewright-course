# 29.8 Docker for Android

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_narrative_scene, board_metaphor, isometric_scene]

1 (whiteboard story: three CI systems side by side, GitHub Actions, GitLab and Jenkins; on each, someone is installing Node and Mobilewright by hand, with a different version on each): "Not every company uses GitHub Actions. Some use GitLab, some use Jenkins, some use something they built in two thousand and twelve. And on every one of them, someone has to install Node and the right Mobilewright version, and keep them in step. Usually, they drift."

2 (whiteboard metaphor: a shipping container being lifted from a ship onto a train and then onto a truck, unopened; the label on it reads 'mobilewright'): "Docker solves that the way shipping containers solved shipping. You pack everything once, into one box, and the box fits on any ship, any train, any truck. Mobilewright publishes an official box like that. Any CI system that can run Docker can run our tests with it, with nothing else installed."

3 (isometric diorama: a Linux container on a CI machine; arrows leave it over the internet to a cloud data centre with an Android phone; a greyed-out iPhone simulator inside the container is crossed out with the label 'needs macOS'): "But be clear about what's in the box. It's a Linux box. That means two things. It doesn't need the Android tools inside, because the phone it talks to is a cloud device. And it can never hold an iPhone simulator, because those need macOS, and a container is Linux. So, the honest picture: the box is your test runner, and the phone lives somewhere else. Let me show you the one command."
