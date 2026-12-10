/**
 * LAYER 4: SCREEN OBJECTS. One class per screen. A screen object knows WHERE things
 * are (locators) and HOW to do one thing on that screen (actions).
 *
 * Rules for this layer:
 *   1. Locators are getters that return a Locator. They never wait and never assert.
 *   2. Actions do one user action and return nothing.
 *   3. No assertions here except `expectLoaded()`. Tests decide what "correct" means.
 *   4. Locators use test IDs. Text is for assertions in tests, not for finding things.
 */
import { expect } from '@mobilewright/test';
import type { Locator, Screen } from '@mobilewright/core';
import type { Platform } from '../utils/platform';

export abstract class BaseScreen {
  /** The test ID of an element that is on screen exactly when this screen is ready. */
  protected abstract readonly loadedMarker: string;

  constructor(
    protected readonly screen: Screen,
    protected readonly os: Platform,
  ) {}

  /** Shorthand for "find by test ID", the only way screens locate elements. */
  protected id(testId: string): Locator {
    return this.screen.getByTestId(testId);
  }

  /** Waits until this screen is showing. Call it after any step that changes screens. */
  async expectLoaded(): Promise<void> {
    await expect(this.id(this.loadedMarker)).toBeVisible();
  }
}
