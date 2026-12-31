// This test fails on purpose: the page asks for a file that does not exist
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { browser } from 'vibium';

test('the orders load', async () => {
  const bro = await browser.start({ headless: true });
  try {
    const page = await bro.page();
    await page.go('http://localhost:3000/orders.html');

    // Wait for this response while we click
    const response = await page.capture.response('**/api/orders.json', async () => {
      await page.find({ css: '#load' }).click();
    });
    assert.equal(response.status(), 200);
  } finally {
    await bro.stop();
  }
});
