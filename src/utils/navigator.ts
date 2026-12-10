/** LAYER 2: UTILS. Opens deep links the same way on both platforms. */
import type { Device, Screen } from '@mobilewright/core';
import type { Platform } from './platform';

/**
 * Opens a deep link. Always use this instead of `device.openUrl`.
 *
 * Why: on an iPhone, a link opened from outside the app makes iOS ask
 * "Open in 'Brew Stop'?". Until someone taps Open, the app stays in the background
 * and every next step fails. This answers that prompt when it appears.
 * It is iOS's prompt, not our app's, so its button is found by role and name.
 */
export class Navigator {
  constructor(
    private readonly device: Device,
    private readonly screen: Screen,
    private readonly os: Platform,
  ) {}

  async open(url: string): Promise<void> {
    await this.device.openUrl(url);
    if (this.os !== 'ios') return;
    const open = this.screen.getByRole('button', { name: 'Open' }).first();
    const asked = await open
      .waitFor({ state: 'visible', timeout: 2_000 })
      .then(() => true)
      .catch(() => false);
    if (asked) await open.tap();
  }
}
