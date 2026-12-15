---
title: window.* & unsafeWindow
description: Window-level grants for accessing the page context, controlling the current tab, and tracking URL changes.
---

## `unsafeWindow`

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">const unsafeWindow: Window</code></div>

Grant `unsafeWindow` when your script runs in an isolated context and needs direct access to variables or functions defined by the page.

```js title="unsafe-window.user.js"
// ==UserScript==
// @name         unsafeWindow Demo
// @match        https://example.com/*
// @inject-into  userscript
// @grant        unsafeWindow
// ==/UserScript==

console.log("Page config:", unsafeWindow.__APP_CONFIG__);
```

## `window.close`

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">window.close(): void</code></div>

Allows `window.close()` to close the script's current tab even if JavaScript did not open it.

```js title="window-close.user.js"
// ==UserScript==
// @name         window.close Demo
// @match        https://example.com/done*
// @grant        window.close
// ==/UserScript==

setTimeout(() => window.close(), 3000);
```

## `window.focus`

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">window.focus(): void</code></div>

Allows `window.focus()` to switch to the script's tab and bring its browser window to the front.

```js title="window-focus.user.js"
// ==UserScript==
// @name         window.focus Demo
// @match        https://example.com/*
// @grant        window.focus
// ==/UserScript==

window.focus();
```

## `window.onurlchange`

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">window.onurlchange: ((info: { url: string }) =&gt; void) | null</code> · <code class="zm-api-sig">addEventListener("urlchange", (e: <a href="/types/interfaces/zmurlchangeevent/">ZMUrlChangeEvent</a>) =&gt; void)</code></div>

Detects URL changes in single-page apps (such as YouTube or GitHub) without reloading the page. When granted, `window.onurlchange` starts as `null` so you can check for support, and Zenmonkey fires both `window.onurlchange` and the `"urlchange"` event on navigation.

```js title="window-onurlchange.user.js"
// ==UserScript==
// @name         window.onurlchange Demo
// @match        https://github.com/*
// @grant        window.onurlchange
// ==/UserScript==

if (window.onurlchange === null) {
    window.addEventListener("urlchange", (info) => {
        console.log("Navigated to:", info.url);
    });
}
```
