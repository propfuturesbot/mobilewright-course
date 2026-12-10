# 5.6 Imports, exports and files (opener)

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_narrative_scene, board_metaphor, isometric_scene]

1 (whiteboard story: three test files side by side, each with its own copy of 'Latte, price 4'; a note arrives: 'Latte is now 4.25'; two files get updated, one doesn't, and its test turns red): "Picture three test files, and each one has its own copy of the latte's price. Then the price changes. You update two of the files, and forget the third, and now one test fails for no good reason. Copying values between files is the same mistake as typing the email thirty times, just one level up. So we want the price to live in one file, and every other file to borrow it."

2 (board metaphor: a shared office printer room with a sign-out sheet; a pantry shelf labelled 'menu.ts' with jars on the front marked 'shared' and one jar at the back marked 'staff only'; people from other rooms take only the 'shared' jars): "Think of a shared pantry in an office. Some things are on the front shelf, marked shared. Anyone from any room can come and take them. And some things are at the back, for that room only. In TypeScript, every file is a room. Export puts a thing on the shared shelf. Import is another file walking over and taking it. Anything you don't export stays private to its file."

3 (isometric scene: two small buildings, 'menu.ts' and 'order.ts', connected by a path; on the path, a cart carrying 'latte', 'espresso', 'money'; a third building in the distance labelled '@mobilewright/test' sends 'test' and 'expect' along a bigger road): "And you already know one import. The first line of every test imports test and expect from Mobilewright's package. That's the same idea, just borrowing from a package someone else wrote, instead of from a file next door. Later on, the course framework keeps all its drinks, users and screens in their own files, and every test imports what it needs."

4 (whiteboard: two editor tabs side by side, 'menu.ts' and 'order.ts', with an arrow from one to the other): "So let's make two files: a menu that shares its drinks, and an order that borrows them. Let me show you this in code."
