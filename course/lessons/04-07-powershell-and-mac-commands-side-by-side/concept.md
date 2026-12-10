# 4.7 PowerShell and Mac commands side by side

motioncraft_preset: highlighter
guaranteed_scenes: [board_metaphor, board_comparison, info_cards, spotlight]

1 (whiteboard story: two people following the same recipe, one in a kitchen that uses cups and one that uses grams; same cake at the end): "You've set up Windows now. And for the rest of the course, you'll watch me type commands in a Mac terminal. So the last thing in this section is a short translation guide. Because, here's the thing, almost nothing needs translating."

2 (board metaphor: a UK plug and a US plug, with a travel adapter between them; the laptop charger itself is identical): "Think of a travel adapter. Your laptop charger is the same in every country. Only the plug on the wall is different. Mobilewright is the charger. The tests, the config, and every N P X mobilewright command are exactly the same on Mac and Windows. Only the shell around them, the plug, changes a little."

3 (board comparison, two columns titled 'Mac or Linux' and 'Windows PowerShell': row 'export MW_TARGET=testingbot' | '$env:MW_TARGET="testingbot"'): "The difference you'll meet most is setting a variable for the terminal you're in. On a Mac, you type export, M W target equals testingbot. In PowerShell, it's dollar env colon M W target equals, and then the value in quotes. Same idea: set it here, for this window."

4 (board comparison, next row: 'MW_TARGET=testingbot npm test' | '$env:MW_TARGET="testingbot"; npm test'): "Second. On a Mac, you can put a variable in front of a command, and it applies to just that one command. PowerShell doesn't have that shortcut. So you set the variable first, then a semicolon, then the command. One small catch: in PowerShell, the variable stays set for the rest of that window."

5 (board comparison, next row: 'unset MW_TARGET' | 'Remove-Item Env:MW_TARGET'; and below it 'echo $ANDROID_HOME' | 'echo $env:ANDROID_HOME'): "Third, removing it again. Unset on a Mac, and Remove-Item Env colon, then the name, in PowerShell. And reading a variable follows the same pattern: dollar ANDROID HOME on a Mac, dollar env colon ANDROID HOME in PowerShell."

6 (spotlight on a file named '.env' with three lines in it, and both a Mac and a Windows logo pointing at it with ticks): "And here's the way to avoid all of that. Put your values in a dot env file in the project folder. The course project reads it on every system, Mac, Windows or Linux, the same way. That's why the cloud setup in the last lecture used a dot env file, not a command."

7 (info cards: a cheat sheet titled 'Mac and PowerShell', with the three rows from the previous scenes, and a note at the bottom: 'docs/SETUP-WINDOWS.md' and 'Section 4 cheat sheet'): "So keep this little table open while you work through the course. It's in the setup guide for Windows, in docs slash SETUP-WINDOWS dot M D, and in this section's cheat sheet. When I type a command in a Mac terminal, check the table. And if a command isn't in it, it's the same on both, so just type what I type."
8 (whiteboard: a Windows desktop with a 'new PowerShell window' button highlighted, and a sticky note 'changed a variable for your user? open a new window'): "And one rule from this section that's worth repeating. When you change a variable for your user, like ANDROID HOME, open a new PowerShell window. Windows that were already open never see the change."

9 (sticky notes titled 'Remember', three notes): "So let's remember this. Tests, config and N P X commands are identical on Mac and Windows. To set a variable for one window, it's export on a Mac, and dollar env colon in PowerShell. And a dot env file works the same everywhere, so prefer it."

10 (whiteboard: a TypeScript logo next to a phrasebook titled 'the forty sentences you need'): "That's both machines ready. Next, section five: just enough TypeScript to read and write every test in this course. It starts with a ten-line test, and if you can already read it, you can skip ahead."
