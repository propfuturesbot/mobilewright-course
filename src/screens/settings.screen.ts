import { answerDialog, type DialogSeen } from '../utils/dialogs';
import { BaseScreen } from './base.screen';

export class SettingsScreen extends BaseScreen {
  protected readonly loadedMarker = 'settings-title';

  get signedInAs() { return this.id('settings-email'); }
  get displayName() { return this.id('settings-name'); }
  get saveName() { return this.id('settings-save'); }
  get savedMessage() { return this.id('settings-saved'); }
  get orderUpdates() { return this.id('settings-order-updates'); }
  get marketingEmails() { return this.id('settings-marketing'); }
  get help() { return this.id('settings-help'); }
  get signOut() { return this.id('settings-signout'); }
  get version() { return this.id('settings-version'); }

  async rename(name: string): Promise<void> {
    await this.displayName.fill(name);
    // Saving also closes the keyboard (the app does this). Hiding it ourselves first
    // does not work on Android: the keyboard opens a moment AFTER fill() returns.
    await this.saveName.tap();
  }

  async openHelp(): Promise<void> {
    await this.help.scrollIntoViewIfNeeded();
    await this.help.tap();
  }

  async signOutAnd(answer: 'accept' | 'dismiss'): Promise<DialogSeen> {
    await this.signOut.scrollIntoViewIfNeeded();
    return answerDialog(this.screen, () => this.signOut.tap(), answer);
  }
}
