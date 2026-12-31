import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { step, attachment } from 'allure-js-commons';
import { browser, type Browser, type Page } from 'vibium';

let bro: Browser;
let page: Page;

before(async () => { bro = await browser.start({ headless: true }); page = await bro.page(); });
after(async () => { await bro?.stop(); });

// Fails on purpose, to show a failure in the report
test('order is confirmed', async () => {
  await step('Open the checkout page', () => page.go('http://localhost:3000/waits.html'));
  await step('Place the order', () => page.find({ css: '#order' }).click());
  await attachment('Checkout page', await page.screenshot(), 'image/png');

  await step('Check the message', async () => {
    assert.equal(await page.find({ css: '#result' }).text(), 'Order confirmed');
  });
});
