// A pretend phone: every command takes a moment to finish
const wait = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

async function tap(testId: string) {
  await wait(300);
  console.log(`tapped ${testId}`);
}

async function signIn() {
  console.log('start signing in');
  await tap('login-email');
  await tap('login-password');
  await tap('login-submit');
  console.log('now check the menu');
}

signIn();
