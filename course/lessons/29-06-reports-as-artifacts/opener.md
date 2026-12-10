# 29.6 Reports as artifacts

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: a pull request with a red cross; a developer reads one line, 'android-smoke failed', and asks 'but WHY?'; the machine that ran it has already vanished in a puff of smoke): "A smoke job goes red on your pull request. You click it, and the log says one test failed. Fine. But which step? What was on the screen? Here's the problem. The machine that ran it is already gone. GitHub deletes it the moment the job ends. And the HTML report, with the screenshot and the element tree, was on that machine."

2 (whiteboard metaphor: a flight recorder, the black box, being pulled out of a plane before the plane is taken away): "So we do what planes do. A plane carries a black box, and whatever happens, the black box is saved. Our black box is an artifact: a zip file that the job uploads to GitHub before the machine is thrown away. It stays on the run's page for fourteen days."

3 (diagram that builds: 'smoke job' -> 'upload-artifact: mobilewright-report/ + test-results/' -> 'run page: Artifacts: report-android-smoke' -> 'download' -> 'npx mobilewright show-report' -> the HTML report in a browser): "And the path back is short. Upload the report folder and the test results folder. On the run's page, download the zip. Then open it on your own computer with npx mobilewright show-report. It's the exact report you know from section 6, just from a machine that no longer exists. Let's look at the step that saves it."
