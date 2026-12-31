import { browser } from 'vibium';

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000';
const bro = await browser.start({ headless: process.env.HEADLESS === '1' });

try {
  const page = await bro.page();

  // 1. Log in through a form that lives inside an iframe
  await page.go(`${BASE_URL}/frames.html`);
  const loginFrame = await page.frame('login-frame');
  if (!loginFrame) throw new Error('login-frame not found');

  await loginFrame.find({ label: 'Username' }).fill('demo');
  await loginFrame.find({ label: 'Password' }).fill('vibium123');
  await loginFrame.find({ role: 'button', text: 'Login' }).click();
  console.log('Inside frame:', await loginFrame.find({ text: 'Welcome, demo!' }).text());

  // 2. No switching back: "page" still points to the main page
  console.log('Main page:', await page.find({ css: '#outside' }).text());

  // 3. Nested frames: frame() finds them at any depth
  await page.go('https://the-internet.herokuapp.com/nested_frames');
  const middle = await page.frame('frame-middle');
  if (!middle) throw new Error('frame-middle not found');
  console.log('Nested frame:', await middle.find({ css: '#content' }).text());
} finally {
  await bro.stop();
}
