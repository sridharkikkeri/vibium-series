import { browser } from 'vibium';

const bro = await browser.start({ headless: process.env.HEADLESS === '1' });

try {
  const page = await bro.page();
  await page.go('https://the-internet.herokuapp.com/javascript_alerts');

  // Register the handler BEFORE the click. Without one, dialogs are dismissed.
  page.onDialog((dialog) => {
    console.log(`Dialog (${dialog.type()}): ${dialog.message()}`);
    dialog.accept(dialog.type() === 'prompt' ? 'Hello Vibium' : undefined);
  });

  await page.find({ role: 'button', text: 'Click for JS Confirm' }).click();
  console.log(await page.find({ css: '#result' }).text());

  await page.find({ role: 'button', text: 'Click for JS Prompt' }).click();
  console.log(await page.find({ css: '#result' }).text());
} finally {
  await bro.stop();
}
