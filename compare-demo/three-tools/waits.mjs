// The button appears after 1 second and works after 3 seconds
import { By, until } from 'selenium-webdriver';
import { tools } from './tools.mjs';

const click = {
  selenium: (d) => d.findElement(By.css('#order')).click(),

  'selenium + waits': async (d) => {
    const found = until.elementLocated(By.css('#order'));
    const button = await d.wait(found, 10000);
    await d.wait(until.elementIsEnabled(button), 10000);
    await button.click();
  },

  playwright: (p) => p.locator('#order').click(),

  vibium: (p) => p.find({ css: '#order' }).click(),
};

for (const name of Object.keys(click)) {
  const tool = tools[name.split(' ')[0]];
  const { page, stop } = await tool.start(!process.env.SHOW);
  await tool.open(page, 'http://localhost:3000/waits.html');
  const begin = performance.now();
  const result = await click[name](page).then(() => 'clicked', (e) => e.name);
  const seconds = ((performance.now() - begin) / 1000).toFixed(1);
  console.log(name.padEnd(17), seconds, 's ', result);
  await stop();
}
