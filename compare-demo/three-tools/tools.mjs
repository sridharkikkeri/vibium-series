// The same small steps in three tools. Every tool drives the same Chrome for Testing.
import { chromium } from 'playwright';
import { Builder, By, until } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import { browser } from 'vibium';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const cache = path.join(process.env.HOME, 'Library/Caches/vibium/chrome-for-testing');
const find = (name) => execFileSync('find', [cache, '-type', 'f', '-name', name]).toString().trim().split('\n').sort().at(-1);
export const CHROME = find('Google Chrome for Testing');
export const DRIVER = find('chromedriver');
const args = (process.env.CHROME_ARGS ?? '').split(' ').filter(Boolean);   // e.g. window position
export const URL = 'http://localhost:3000';

export const tools = {
  selenium: {
    async start(headless = true) {
      const options = new chrome.Options().setChromeBinaryPath(CHROME).addArguments(...args);
      if (headless) options.addArguments('--headless=new');
      const d = await new Builder().forBrowser('chrome').setChromeOptions(options)
        .setChromeService(new chrome.ServiceBuilder(DRIVER)).build();
      return { page: d, stop: () => d.quit() };
    },
    open: (d, url) => d.get(url),
    async flow(d) {
      await d.get(URL);
      await d.findElement(By.css('#username')).sendKeys('demo');
      await d.findElement(By.css('#password')).sendKeys('vibium123');
      await d.findElement(By.css('#login-btn')).click();
      const search = await d.wait(until.elementLocated(By.css('#search')), 10000);
      await search.sendKeys('monitor');
      return d.findElement(By.css('#count')).getText();
    },
    read: (d) => d.findElement(By.css('#count')).getText(),
  },
  playwright: {
    async start(headless = true) {
      const b = await chromium.launch({ executablePath: CHROME, headless, args });
      return { page: await b.newPage(), stop: () => b.close() };
    },
    open: (p, url) => p.goto(url),
    async flow(p) {
      await p.goto(URL);
      await p.locator('#username').fill('demo');
      await p.locator('#password').fill('vibium123');
      await p.locator('#login-btn').click();
      await p.locator('#search').fill('monitor');
      return p.locator('#count').textContent();
    },
    read: (p) => p.locator('#count').textContent(),
  },
  vibium: {
    async start(headless = true) {
      const b = await browser.start({ headless, args });
      return { page: await b.page(), stop: () => b.stop() };
    },
    open: (p, url) => p.go(url),
    async flow(p) {
      await p.go(URL);
      await p.find({ css: '#username' }).fill('demo');
      await p.find({ css: '#password' }).fill('vibium123');
      await p.find({ css: '#login-btn' }).click();
      await p.find({ css: '#search' }).fill('monitor');
      return p.find({ css: '#count' }).text();
    },
    read: (p) => p.find({ css: '#count' }).text(),
  },
};
