import { browser } from 'vibium';

const bro = await browser.start();
const page = await bro.page();
await page.go('http://localhost:3000');

// Find: by label, placeholder, role or CSS
const user = page.find({ label: 'Username' });
const pass = page.find({ placeholder: 'Enter password' });
const login = page.find({ role: 'button', text: 'Login' });

// Act: fill and click
await user.fill('demo');
await pass.fill('vibium123');
console.log('value:', await user.value());
console.log('enabled:', await login.isEnabled());
await login.click();

// Wait: for the next page
await page.waitForURL('/dashboard');

// Read: text and attributes
const search = page.find({ css: '#search' });
const welcome = page.find({ css: '#welcome' });
console.log('text:', await welcome.text());
console.log('attr:', await search.attr('placeholder'));

// Many: find every match
await search.fill('mo');
const items = await page.findAll({ css: '#products li' });
console.log('items:', items.length);

await bro.stop();
