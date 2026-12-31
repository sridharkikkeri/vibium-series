# Vibium Series

The code from the 15 videos of **[Vibium Tutorial: Browser Automation From Basics to AI Agents](https://www.youtube.com/playlist?list=PLTzyznDF-gB0)** on YouTube.

Recorded with Vibium 26.11.16 on a Mac. Vibium is still changing, so some commands may be different in later versions.

## Set up

You need [Node.js](https://nodejs.org), a recent version that can run TypeScript files directly.

Start the practice shop, and leave it running. It has no packages to install.

```bash
node demo-app/server.js
```

It opens at http://localhost:3000. The practice login is `demo` / `vibium123`.

In a second terminal, install the packages for the examples:

```bash
cd framework-demo
npm install
```

For the command line videos, install the `vibium` command too:

```bash
npm install -g vibium@26.11.16
```

## Find the code for a video

| Video | Code | Run it |
| --- | --- | --- |
| 01 What Is Vibium? | No code | |
| 02 Selenium, Playwright or Vibium? | `compare-demo/three-tools/` | See below |
| 03 Your First Script | `framework-demo/examples/first.ts` | `node examples/first.ts` |
| 04 Browser, Context and Page | `framework-demo/examples/launch.ts` | `node examples/launch.ts` |
| 05 Find, Act, Wait, Read | `framework-demo/examples/methods.ts` | `node examples/methods.ts` |
| 06 Tests and Assertions | `framework-demo/checks/search.test.ts`, `order.test.ts` | `node --test checks/search.test.ts` |
| 07 Build a Small Test Framework | `framework-demo/pages/`, `framework-demo/tests/` | `npm test` |
| 08 Test Reports With Allure | `framework-demo/checks/checkout.test.ts`, `examples/record.ts` | `npm run test:allure`, then `npm run report:allure` |
| 09 The Trace Viewer | `framework-demo/examples/trace.ts` | `node examples/trace.ts`, then open `order.zip` at https://player.vibium.dev |
| 10 Network and Console | `framework-demo/examples/network.ts`, `checks/orders.test.ts` | `node examples/network.ts` |
| 11 Vibium MCP With Claude Code | `mcp-demo/` | See below |
| 12 to 15 Command line, frames, tabs, alerts | [COMMANDS.md](COMMANDS.md) | |

Run the `framework-demo` commands inside that folder.

## Some tests fail on purpose

- `checks/order.test.ts`: the first test checks too early (video 06)
- `checks/checkout.test.ts`: shows a failure in the Allure report (video 08)
- `checks/orders.test.ts`: the practice page asks for a file that does not exist (video 10)

## Compare the three tools (video 02)

This part works on a Mac only. It uses the Chrome that Vibium downloads, so run a Vibium example first.

```bash
cd compare-demo/three-tools
npm install
node processes.mjs
node waits.mjs
```

Add `SHOW=1` before `node waits.mjs` to see the browser.

## Vibium MCP (video 11)

You need [Claude Code](https://claude.com/claude-code), and you must be signed in.

```bash
./mcp-demo/ask.sh "Open http://localhost:3000, log in as demo with password vibium123, search for monitor, and tell me the price in one short sentence."
```

Use test accounts only, never your real passwords.

## License

[MIT](LICENSE)
