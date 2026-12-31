import { browser } from 'vibium';
const SHOP = 'http://localhost:3000';

const bro = await browser.start();
try {
  const page = await bro.page();

  // Listen first, then open the page
  page.onResponse((response) => console.log(response.status(), response.url()));
  page.onConsole((message) => console.log('Console', message.type() + ':', message.text()));
  page.onError((error) => console.log('Page error:', error.message));

  await page.go(SHOP + '/orders.html');
  await page.find({ css: '#load' }).click();
  console.log('Page says:', await page.find({ text: 'Something went wrong' }).text());
  await page.wait(1000); // time for the last events
} finally {
  await bro.stop();
}
