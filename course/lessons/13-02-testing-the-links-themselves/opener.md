# 13.2 Testing the links themselves (opener)

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: a marketing email "Your croissant is waiting! Tap to finish your order" with a button; a customer taps it on a phone; the phone opens the app's sign-in screen with an empty cart; a sad face and a falling sales chart): "Last lecture, deep links were our shortcut. But to a customer, a link is a feature. Marketing sends an email: your croissant is waiting, tap to finish your order. A customer taps it, and lands on an empty screen. Nobody noticed for a month, because every test used the link as a shortcut, and none of them checked that the link did its job."

2 (board metaphor: a hotel key card; a guest taps it on the door of room 512; three checks pop up as ticks: "right building", "right room", "room made up"; and a fourth card with a wrong room number taps a door and gets a polite "please see reception" sign instead of an alarm): "Think of a hotel key card. Testing the card means three things. It opens the right building, the right room, and the room's ready. And one more: if someone's card has a room that doesn't exist, the door should calmly send them to reception, not set off an alarm."

3 (diagram that builds: a link "brewstop://cart?add=1,201" splits into parts with labels: scheme "brewstop", screen "cart", query "add=1,201"; arrows from the parts to three checks on a phone: "our app is in front", "two lines in the cart", "total $5.00"; a fourth arrow from "item/999" to "lands on the menu"): "So we'll test Brew Stop's links the same way. Does a link open our app, and not some other app? Does the cart link really put an espresso and a croissant in the cart? And does a link to a drink that doesn't exist land somewhere sensible?"

4 (spotlight on the cart screen: two lines, "Small Espresso $3.00" and "Small Butter Croissant $2.00", and a total "$5.00", with a tick next to each line, not just the total): "And we'll check the cart link line by line, not just the total. A total can be right by accident. The lines can't. Let me show you this in code."
