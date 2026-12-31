import { browser } from 'vibium';
const SHOP = 'http://localhost:3000';

const bro = await browser.start();
try {
  // Log in first: password pages are kept out of recordings
  const page = await bro.page();
  await page.go(SHOP);
  await page.find({ label: 'Username' }).fill('demo');
  await page.find({ label: 'Password' }).fill('vibium123');
  await page.find({ role: 'button', text: 'Login' }).click();
  await page.waitForURL('/dashboard');

  // Record a search and an order
  const recording = page.context.recording;
  await recording.start({ title: 'Order', path: 'order.zip' });
  await page.find({ css: '#search' }).fill('monitor');
  await page.go(SHOP + '/waits.html');
  await page.find({ css: '#order' }).click();
  console.log(await page.find({ css: '#result' }).text());
  const trace = await recording.stop();
  console.log('Saved:', trace.path);
} finally {
  await bro.stop();
}
