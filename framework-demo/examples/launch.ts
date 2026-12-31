import { browser } from 'vibium';
const SHOP = 'http://localhost:3000';

// Browser: one running Chrome, with our options
const bro = await browser.start({ headless: false });

// Page: one tab. We log in here
const page = await bro.page();
await page.go(SHOP);
await page.find({ label: 'Username' }).fill('demo');
await page.find({ label: 'Password' }).fill('vibium123');
await page.find({ role: 'button', text: 'Login' }).click();
await page.waitForURL('/dashboard');

// Context: a new, clean user in the same browser
const guest = await bro.newContext();
const guestPage = await guest.newPage();
await guestPage.go(SHOP);
console.log('Guest: ', await guestPage.find({ css: 'h2' }).text());

// Reuse the login: no username, no password
const saved = await page.context.storage();
const member = await bro.newContext();
const memberPage = await member.newPage();
await memberPage.go(SHOP);
await member.setStorage(saved);
await memberPage.go(SHOP + '/dashboard.html');
console.log('Member:', await memberPage.find({ css: 'h2' }).text());

console.log('Pages: ', (await bro.pages()).length);
await bro.stop();
