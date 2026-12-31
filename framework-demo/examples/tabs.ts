import { browser, type Page } from 'vibium';

const bro = await browser.start({ headless: process.env.HEADLESS === '1' });

try {
  const page = await bro.page();
  await page.go('https://the-internet.herokuapp.com/windows');

  // 1. Start listening BEFORE the click that opens the new tab
  const popup = new Promise<Page>((resolve) => bro.onPopup(resolve));
  await page.find({ text: 'Click Here' }).click();
  const newTab = await popup;

  await newTab.waitForURL('/windows/new');
  console.log('New tab:', await newTab.find({ css: 'h3' }).text());
  console.log('Open tabs:', (await bro.pages()).length);

  // 2. Close it and carry on in the original tab
  await newTab.close();
  console.log('Original tab:', await page.find({ css: 'h3' }).text());

  // 3. Open a tab yourself
  const loginTab = await bro.newPage();
  await loginTab.go('https://the-internet.herokuapp.com/login');
  console.log('My own tab:', await loginTab.find({ css: 'h2' }).text());

  // 4. Bring the first tab back to the front
  await page.bringToFront();
  console.log('Front tab:', await page.url());
} finally {
  await bro.stop();
}
