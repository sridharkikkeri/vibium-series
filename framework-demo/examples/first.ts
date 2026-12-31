import { writeFileSync } from 'node:fs';
import { browser } from 'vibium';

// 1. Start the browser
const bro = await browser.start();
const page = await bro.page();

// 2. Open a page and read it
await page.go('http://localhost:3000');
console.log('Title:', await page.title());

const heading = page.find({ css: 'h2' });
console.log('Heading:', await heading.text());

// 3. Take a screenshot
writeFileSync('first.png', await page.screenshot());

// 4. Close the browser
await bro.stop();
