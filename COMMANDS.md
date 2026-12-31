# Commands from the command line videos

Run `vibium stop` when you are done, to close the browser.

## 12 The Command Line

Start the practice shop first. The last `vibium click @e3` fails on purpose: the page has changed, so run `vibium map` again.

```bash
vibium go http://localhost:3000
vibium map
vibium fill @e1 demo
vibium fill @e2 wrong
vibium click @e3
vibium text "#error"
vibium fill @e2 vibium123
vibium click @e3
vibium text "#welcome"
vibium click @e3
vibium map
vibium fill "#search" monitor
vibium text "#count"
```

## 13 Handling Frames

Start the practice shop first. The same steps in TypeScript: `framework-demo/examples/frames.ts`.

```bash
vibium go http://localhost:3000/frames.html
vibium map
vibium frames
vibium frame login-frame
vibium map
vibium fill "#username" demo
vibium fill "#password" vibium123
vibium click "#login-btn"
vibium text "#welcome"
vibium page switch 0
vibium text "#outside"
```

## 14 Handling Tabs

This video uses a public practice page. In TypeScript: `framework-demo/examples/tabs.ts`.

```bash
vibium go https://the-internet.herokuapp.com/windows
vibium click "a[href='/windows/new']"
vibium pages
vibium title
vibium page switch 1
vibium title
vibium page close 1
vibium page new https://the-internet.herokuapp.com/login
vibium pages
vibium page switch 0
vibium url
```

## 15 Handling Alerts

This video uses a public practice page. After a click that opens a dialog, Vibium shows a message that a dialog is open. That is expected. In TypeScript: `framework-demo/examples/dialogs.ts`.

```bash
vibium go https://the-internet.herokuapp.com/javascript_alerts
vibium click "button[onclick='jsConfirm()']"
vibium dialog accept
vibium text "#result"
vibium click "button[onclick='jsPrompt()']"
vibium dialog accept "Hello Vibium"
vibium text "#result"

# To press Cancel instead of OK
vibium click "button[onclick='jsConfirm()']"
vibium dialog dismiss
```
