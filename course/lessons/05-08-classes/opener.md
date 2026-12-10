# 5.8 Classes in ten minutes (opener)

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram, isometric_scene]

1 (whiteboard story: forty test files, each with the line `getByTestId('login-email')` highlighted; a developer renames the field to 'signin-email'; forty red crosses appear, one per file): "Let's jump ahead to a real problem from part four. Say forty tests all find the email field with get by test ID, login email. Then a developer renames that ID. Now forty files need fixing. The answer, which we'll build properly later, is to keep everything about the sign-in screen in one place, and have every test use that one place. And the TypeScript tool for that is a class."

2 (board metaphor: an architect's blueprint for a house on the left; on the right, two houses built from it on the same street, one with a red door and a family named 'Demo', the other with a blue door and a family named 'Tejasvi'): "Think of a class as a blueprint. One drawing of a house says: it has a front door, a kitchen, two bedrooms. From that one drawing you can build many houses on the same street. Each house is its own home, with its own family and its own furniture. But they were all built from the same plan. In code, the blueprint is the class, and each house you build from it is called an object, or an instance."

3 (labeled diagram: a box titled 'class Cart' with three sections: 'data: customer, items', 'constructor: runs once, when a cart is made', 'methods: add(item), total()'): "A class has three parts. Data: what each object remembers, like the customer's name and the items in the cart. A constructor: a special function that runs once, at the moment an object is built, to set it up. And methods: the actions each object can do, like add an item, or work out the total."

4 (isometric scene: a small factory labelled 'new Cart(...)' producing two carts on a conveyor belt, each carrying a name tag, 'Demo' and 'Tejasvi', with different items inside): "And to build an object from the blueprint, we use one little word: new. New Cart, for Demo. New Cart, for someone else. Two separate carts, each with its own items. That's what we'll build now, using the Brew Stop cart. Let me show you this in code."
