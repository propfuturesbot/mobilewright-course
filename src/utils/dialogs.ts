/** LAYER 2: UTILS. System and app dialogs (alerts, confirms, permission prompts). */
import type { Dialog, Screen } from '@mobilewright/core';

export type DialogAnswer = 'accept' | 'dismiss' | { tap: string };
export type DialogSeen = { type: string; title: string; message: string; buttons: string[] };

/**
 * Runs `trigger` (the tap that opens a dialog), answers the dialog, and returns what it said.
 * We start waiting BEFORE the tap. Otherwise the dialog can appear and be missed.
 */
export async function answerDialog(screen: Screen, trigger: () => Promise<void>, answer: DialogAnswer): Promise<DialogSeen> {
  const pending = screen.waitForEvent('dialog');
  await trigger();
  const dialog: Dialog = await pending;
  const seen = { type: dialog.type(), title: dialog.title(), message: dialog.message(), buttons: dialog.buttons() };
  if (answer === 'accept') await dialog.accept();
  else if (answer === 'dismiss') await dialog.dismiss();
  else await dialog.tap(answer.tap);
  return seen;
}

/**
 * Answers every permission prompt that appears for the rest of the test.
 * Returns a function that stops answering.
 */
export function answerPermissionPrompts(screen: Screen, answer: 'accept' | 'dismiss'): () => void {
  const handler = async (dialog: Dialog) => {
    if (dialog.type() !== 'permission') return;
    if (answer === 'accept') await dialog.accept();
    else await dialog.dismiss();
  };
  screen.on('dialog', handler);
  return () => screen.off('dialog', handler);
}
