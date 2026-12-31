import type { Page } from 'vibium';

export class LoginPage {
  page: Page;
  constructor(page: Page) { this.page = page; }

  async open(baseUrl: string) { await this.page.go(baseUrl); }

  async login(username: string, password: string) {
    await (await this.page.find({ label: 'Username' })).fill(username);
    await (await this.page.find({ label: 'Password' })).fill(password);
    await (await this.page.find({ role: 'button', text: 'Login' })).click();
  }

  async errorText() { return (await this.page.find({ css: '#error' })).text(); }
}
