---
title: GM_* & GM.* APIs
description: Reference for GM_* functions and Promise-based GM.* methods available to userscripts in Zenmonkey.
---

Request the APIs your script needs with `@grant`. You can use classic `GM_*` functions or Promise-based `GM.*` methods (or `@grant GM` for the full namespace). Hover over any API name in the code examples below to check its signature and jump to [`/types/`](/types/readme/).

## Info and Logging

`GM_info` is available even with `@grant none` unless you disable it in Settings. It gives you the script's metadata, version, platform details, and raw header text.

```js title="info-and-log.user.js"
// ==UserScript==
// @name         Info & Log Demo
// @match        https://example.com/*
// @grant        GM_log
// ==/UserScript==

GM_log("Running:", GM_info.script.name, "v" + GM_info.script.version);
```

## Storage and Change Listeners

Each script has its own persistent key-value store. Stored values sync across open tabs, and `GM_addValueChangeListener` notifies your script whenever a key changes.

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

## Network (`GM_xmlhttpRequest` and `GM_download`)

`GM_xmlhttpRequest` makes cross-origin HTTP requests with custom headers, timeouts, response types (`text`, `json`, `blob`, `arraybuffer`, `document`), and an `abort()` handle. `GM_download` saves a remote file to the user's downloads folder.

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

## Styles and Elements (`GM_addStyle` and `GM_addElement`)

`GM_addStyle` injects CSS into the page. Pass `{ origin: "USER" }` or `{ origin: "AUTHOR" }` when you want browser-level stylesheet injection with a `remove()` handle. `GM_addElement` creates and appends DOM elements even on pages with strict CSP rules.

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

## Tabs and Notifications

`GM_openInTab` opens a new tab and returns a handle with `close()`, `closed`, and `onclose`. `GM_notification` displays a desktop notification with optional `onclick` and `ondone` callbacks.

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

Use `GM_cookie.list`, `GM_cookie.set`, and `GM_cookie.delete` (or `GM.cookie.*`) with either callbacks or Promises. Reading or writing `httpOnly` cookies requires turning on **Allow `httpOnly` cookies** in Settings.

## Menu Commands and Clipboard

Register popup actions with `GM_registerMenuCommand` and remove them with `GM_unregisterMenuCommand`. Write text or typed data to the clipboard with `GM_setClipboard`.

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

After declaring `@resource name url` in the header, read the file contents with `GM_getResourceText(name)` or get a data/blob URL with `GM_getResourceURL(name, isBlobUrl?)`.
