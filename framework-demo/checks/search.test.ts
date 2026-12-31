import { test, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { browser, type Browser, type Page } from 'vibium';

let bro: Browser;
let page: Page;

before(async () => { bro = await browser.start({ headless: true }); });
after(async () => { await bro?.stop(); });

// Every test starts from a fresh login
beforeEach(async () => {
  page = await bro.page();
  await page.go('http://localhost:3000');
  await page.find({ label: 'Username' }).fill('demo');
  await page.find({ label: 'Password' }).fill('vibium123');
  await page.find({ role: 'button', text: 'Login' }).click();
  await page.waitForURL('/dashboard');
});

test('page opens with the right title and address', async () => {
  assert.equal(await page.title(), 'Vibium Demo Shop - Dashboard');
  assert.match(await page.url(), /dashboard/);
});

test('search shows one matching product', async () => {
  await page.find({ css: '#search' }).fill('monitor');
  const items = await page.findAll({ css: '#products li' });
  assert.equal(items.length, 1);
  assert.ok((await items[0].text()).includes('$329'));
});

test('search with no match shows an empty list', async () => {
  await page.find({ css: '#search' }).fill('laptop');
  const count = page.find({ css: '#count' });
  assert.equal(await count.text(), '0 product(s) found');
  assert.equal(await count.isVisible(), true);
});
