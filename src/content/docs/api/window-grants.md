---
title: window.* & unsafeWindow
description: Special window-level grants for accessing page context, controlling tabs, and listening to SPA URL changes.
---

## `unsafeWindow`

When `@grant unsafeWindow` is declared, `unsafeWindow` exposes the underlying page `window` object (using `window.wrappedJSObject` on Firefox when available).

## `window.close` & `window.focus`

- **`@grant window.close`** — Allows `window.close()` to close the script's current tab via `browser.tabs.remove`, even if the tab was not opened by JavaScript.
- **`@grant window.focus`** — Allows `window.focus()` to activate the tab and focus its browser window.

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

When `@grant window.onurlchange` is declared, Zenmonkey initializes `window.onurlchange = null` and monitors `popstate`, `hashchange`, and `tabs.onUpdated` URL transitions.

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
