---
title: GM_* & GM.* APIs
description: Reference for classic GM_* and Promise-based GM.* APIs supported by Zenmonkey.
---

Declare required APIs via `@grant`. Hover any API name inside the code blocks below for its inline TypeScript signature and link to [`/types/`](/types/readme/).

## Info & Logging

`GM_info` is available even with `@grant none` (unless disabled in Settings).

```js title="info-and-log.user.js"
// ==UserScript==
// @name         Info & Log Demo
// @match        https://example.com/*
// @grant        GM_log
// ==/UserScript==

GM_log("Running:", GM_info.script.name, "v" + GM_info.script.version);
```

## Storage & Change Listeners

Values are persisted in `browser.storage.local` per script and synchronized across tabs.

```js title="storage-demo.user.js"
// ==UserScript==
// @name         Storage Sync Demo
// @match        https://example.com/*
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM_addValueChangeListener
// ==/UserScript==

GM_addValueChangeListener("theme", (name, oldVal, newVal, remote) => {
    console.log({ name, oldVal, newVal, remote });
});

const current = await GM.getValue("theme", "moss");
await GM.setValue("theme", current);
```

## Network (`GM_xmlhttpRequest` & `GM_download`)

Perform cross-origin HTTP requests bypassing page CORS, with support for `method`, `headers`, `data`, `responseType`, `timeout`, and abort handles.

```js title="xhr-demo.user.js"
// ==UserScript==
// @name         XHR Demo
// @match        https://example.com/*
// @grant        GM_xmlhttpRequest
// ==/UserScript==

GM_xmlhttpRequest({
    method: "GET",
    url: "https://api.github.com/repos/zenmonkey-ext/zenmonkey",
    responseType: "json",
    onload(res) {
        console.log("Stars:", res.response?.stargazers_count);
    },
    onerror(err) {
        console.error("Request failed", err);
    },
});
```

## DOM & Styling (`GM_addStyle` & `GM_addElement`)

Pass `{ origin: "USER" }` or `{ origin: "AUTHOR" }` to `GM_addStyle` to inject via `browser.scripting.insertCSS` and receive an idempotent `remove()` handle.

```js title="dom-style.user.js"
// ==UserScript==
// @name         Style & Element Demo
// @match        https://example.com/*
// @grant        GM_addStyle
// @grant        GM_addElement
// ==/UserScript==

const sheet = GM_addStyle("body { accent-color: #4a6b53; }", { origin: "USER" });
GM_addElement(document.body, "div", { class: "zm-banner", textContent: "Zenmonkey active" });
// Later: sheet.remove();
```

## Tabs & Notifications

```js title="tabs-notify.user.js"
// ==UserScript==
// @name         Tabs & Notifications
// @match        https://example.com/*
// @grant        GM_openInTab
// @grant        GM_notification
// ==/UserScript==

const tab = GM_openInTab("https://example.com/", { active: false, insert: true });
tab.onclose = () => {
    GM_notification({ title: "Zenmonkey", text: "Opened tab was closed." });
};
```

## Cookies (`GM_cookie`)

Supports both callbacks and Promises (`GM.cookie.list(...)`, `set(...)`, `delete(...)`). Access to `httpOnly` cookies requires enabling the toggle in **Dashboard → Settings**.

## Menu Commands & Clipboard

```js title="menu-clipboard.user.js"
// ==UserScript==
// @name         Menu & Clipboard
// @match        https://example.com/*
// @grant        GM_registerMenuCommand
// @grant        GM_setClipboard
// ==/UserScript==

GM_registerMenuCommand("Copy Page URL", () => {
    GM_setClipboard(location.href, "text/plain");
});
```

## Resources (`@resource`)

Read pre-fetched assets declared with `@resource name url` using `GM_getResourceText(name)` or `GM_getResourceURL(name, isBlobUrl?)`.
