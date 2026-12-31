import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { browser } from 'vibium';
import { LoginPage } from '../pages/login-page.ts';

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000';
let bro: Awaited<ReturnType<typeof browser.start>>;

before(async () => { bro = await browser.start({ headless: true }); });
after(async () => { await bro?.stop(); });

test('valid login opens the dashboard', async () => {
  const page = await bro.page();
  const login = new LoginPage(page);
  await login.open(BASE_URL);
  await login.login('demo', 'vibium123');
  const welcome = await page.find({ text: 'Welcome, demo!' });
  assert.equal(await welcome.text(), 'Welcome, demo!');
});

test('invalid login shows an error', async () => {
  const login = new LoginPage(await bro.page());
  await login.open(BASE_URL);
  await login.login('demo', 'wrong');
  assert.equal(await login.errorText(), 'Invalid username or password');
});
