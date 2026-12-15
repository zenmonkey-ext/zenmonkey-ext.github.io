---
title: window.* & unsafeWindow
description: Window-level grants for accessing the page context, controlling the current tab, and tracking URL changes.
---

## `unsafeWindow`

Grant `unsafeWindow` when your script runs in an isolated context and needs direct access to variables or functions defined by the page.

## `window.close` and `window.focus`

- **`@grant window.close`**: Lets `window.close()` close the current tab even if JavaScript did not open it.
- **`@grant window.focus`**: Lets `window.focus()` switch to the script's tab and bring its browser window to the front.

```js title="window-tab-control.user.js"
// ==UserScript==
// @name         Tab Control Demo
// @match        https://example.com/done*
// @grant        window.focus
// @grant        window.close
// ==/UserScript==

window.focus();
setTimeout(() => window.close(), 3000);
```

## `window.onurlchange`

Grant `window.onurlchange` to detect URL changes in single-page apps (such as YouTube or GitHub) without reloading the page. When granted, `window.onurlchange` starts as `null` so you can check for support, and Zenmonkey fires both `window.onurlchange` and the `"urlchange"` event on navigation.

```js title="spa-urlchange.user.js"
// ==UserScript==
// @name         SPA Route Watcher
// @match        https://github.com/*
// @grant        window.onurlchange
// ==/UserScript==

if (window.onurlchange === null) {
    window.addEventListener("urlchange", (info) => {
        console.log("Navigated to:", info.url);
    });
}
```
