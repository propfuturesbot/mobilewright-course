---
name: add-screen
description: Add a screen object for an app screen that has none, and wire it into the fixtures. Use when a test needs a screen that src/screens does not cover.
---

# Add a screen object

1. **Look at the screen.** Open it on a phone (a deep link from `src/utils/deeplinks.ts`
   is fastest) and read it as text. List every element a test could need, with its test ID.
   Elements without a test ID go in your report, not in the code.

2. **Create `src/screens/<name>.screen.ts`.** Copy the shape of `login.screen.ts`:

   ```ts
   import { BaseScreen } from './base.screen';

   export class RewardsScreen extends BaseScreen {
     protected readonly loadedMarker = 'rewards-title';   // on screen exactly when the screen is ready

     get points() { return this.id('rewards-points'); }    // locators: getters, no waiting, no asserting
     get redeem() { return this.id('rewards-redeem'); }

     async redeemPoints(): Promise<void> {                 // actions: one user action each
       await this.redeem.tap();
     }
   }
   ```

   - Locators are getters that return `this.id('…')`.
   - A locator that takes a value is a method: `row(item) { return this.id(\`row-${item.id}\`); }`.
   - No `expect`. No text locators. Platform differences use `this.os`.
   - A dialog opened by this screen: use `answerDialog` from `src/utils/dialogs.ts` (see `cart.screen.ts`).

3. **Add the fixture** in `src/fixtures/index.ts`: the type entry and
   `rewardsScreen: async ({ screen, os }, use) => use(new RewardsScreen(screen, os)),`.

4. **Add a deep link** to `src/utils/deeplinks.ts` if the app has one for this screen.

5. **Add one test** in `tests/<feature>/` that opens the screen and checks one thing,
   so the screen object is proven against a real phone.

6. Run `npm run check`, run the test on each available phone, and report what you
   added and which elements still need test IDs.
