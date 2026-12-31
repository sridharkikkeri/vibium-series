import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { browser, type Browser, type Page } from 'vibium';

const URL = 'http://localhost:3000/waits.html';
let bro: Browser;
let page: Page;

before(async () => { bro = await browser.start({ headless: true }); page = await bro.page(); });
after(async () => { await bro?.stop(); });

// Too early: the text is read before the page has changed
test('checks at once', async () => {
  await page.go(URL);
  assert.equal(await page.find({ css: '#state' }).text(), 'Ready');
});

// Better: wait for the text, then check
test('waits, then checks', async () => {
  await page.go(URL);
  const ready = await page.find({ text: 'Ready' });
  assert.equal(await ready.text(), 'Ready');
});
