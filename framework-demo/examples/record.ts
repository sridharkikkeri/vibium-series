import { browser } from 'vibium';

const bro = await browser.start();
const page = await bro.page();

// Log in first: password pages are kept out of recordings
await page.go('http://localhost:3000');
await page.find({ label: 'Username' }).fill('demo');
await page.find({ label: 'Password' }).fill('vibium123');
await page.find({ role: 'button', text: 'Login' }).click();
await page.waitForURL('/dashboard');

// Record the part you want to check later
const recording = page.context.recording;
await recording.start({ title: 'Search', path: 'search.zip' });
await page.find({ css: '#search' }).fill('monitor');
console.log(await page.find({ css: '#count' }).text());
const result = await recording.stop();
console.log('Steps recorded:', result.steps);

await bro.stop();
