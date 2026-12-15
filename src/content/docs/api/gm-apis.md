---
title: GM_* & GM.* APIs
description: Reference for each GM_* function and Promise-based GM.* method available in Zenmonkey.
---

Declare the APIs your script uses with `@grant`. Most APIs have both a `GM_*` form and a Promise-based `GM.*` form (or use `@grant GM` for the full namespace). Hover over any API name in the examples below to see its signature and open [`/types/`](/types/readme/).

## `GM_info`

Available even with `@grant none` unless disabled in Settings. Returns the script's metadata, version, platform info, and raw header text. Also available as `GM.info`.

```js title="gm-info.user.js"
// ==UserScript==
// @name         GM_info Demo
// @version      1.0.0
// @match        https://example.com/*
// @grant        none
// ==/UserScript==

const { script, platform, scriptHandler, version } = GM_info;
console.log(`${script.name} v${script.version}`);
console.log(`Handler: ${scriptHandler} v${version}`);
console.log(`Browser: ${platform.browserName} (${platform.os})`);
console.log("Matched rules:", script.matches);
```

## `GM_log`

Prints arguments to the browser console and sends them to the Zenmonkey **Logs** tab when logging is enabled. Also available as `GM.log`.

```js title="gm-log.user.js"
// ==UserScript==
// @name         GM_log Demo
// @match        https://example.com/*
// @grant        GM_log
// ==/UserScript==

GM_log("Script started on", location.href);
GM_log("Viewport:", { width: innerWidth, height: innerHeight });
```

## `GM_getValue` / `GM_getValues`

Reads one or more persisted values from the script's store. Returns `defaultValue` when the key does not exist. Also available as `GM.getValue` and `GM.getValues`.

```js title="gm-get-value.user.js"
// ==UserScript==
// @name         GM_getValue Demo
// @match        https://example.com/*
// @grant        GM.getValue
// @grant        GM.getValues
// ==/UserScript==

const theme = await GM.getValue("theme", "moss");
const prefs = await GM.getValues({ theme: "moss", compact: false });
console.log(theme, prefs);
```

## `GM_setValue` / `GM_setValues`

Saves one or more JSON-serializable values to the script's store. Stored values sync across open tabs. Also available as `GM.setValue` and `GM.setValues`.

```js title="gm-set-value.user.js"
// ==UserScript==
// @name         GM_setValue Demo
// @match        https://example.com/*
// @grant        GM.setValue
// @grant        GM.setValues
// ==/UserScript==

await GM.setValue("count", 1);
await GM.setValues({ count: 2, enabled: true });
```

## `GM_deleteValue` / `GM_deleteValues`

Removes one or more keys from the script's store. Also available as `GM.deleteValue` and `GM.deleteValues`.

```js title="gm-delete-value.user.js"
// ==UserScript==
// @name         GM_deleteValue Demo
// @match        https://example.com/*
// @grant        GM.deleteValue
// @grant        GM.deleteValues
// ==/UserScript==

await GM.deleteValue("tempToken");
await GM.deleteValues(["cacheA", "cacheB"]);
```

## `GM_listValues`

Returns an array with every key currently saved for the script. Also available as `GM.listValues`.

```js title="gm-list-values.user.js"
// ==UserScript==
// @name         GM_listValues Demo
// @match        https://example.com/*
// @grant        GM.listValues
// ==/UserScript==

const keys = await GM.listValues();
console.log("Stored keys:", keys);
```

## `GM_addValueChangeListener`

Subscribes to changes on a key and returns a listener ID. The callback receives `(name, oldValue, newValue, remote)`, where `remote` is `true` when the change came from another tab. Also available as `GM.addValueChangeListener`.

```js title="gm-value-listener.user.js"
// ==UserScript==
// @name         Value Change Listener
// @match        https://example.com/*
// @grant        GM_addValueChangeListener
// @grant        GM_removeValueChangeListener
// ==/UserScript==

const id = GM_addValueChangeListener("theme", (name, oldVal, newVal, remote) => {
    console.log({ name, oldVal, newVal, remote });
});
// Later: GM_removeValueChangeListener(id);
```

## `GM_removeValueChangeListener`

Stops a listener returned by `GM_addValueChangeListener`. Also available as `GM.removeValueChangeListener`.

```js title="gm-remove-listener.user.js"
// ==UserScript==
// @name         Remove Value Listener
// @match        https://example.com/*
// @grant        GM_addValueChangeListener
// @grant        GM_removeValueChangeListener
// ==/UserScript==

const listenerId = GM_addValueChangeListener("count", (_name, _old, next) => {
    console.log("Updated:", next);
    GM_removeValueChangeListener(listenerId);
});
```

## `GM_xmlhttpRequest`

Makes cross-origin HTTP requests with custom headers, timeouts, response types (`text`, `json`, `blob`, `arraybuffer`, `document`), and an `abort()` handle. Also available as `GM.xmlHttpRequest`.

```js title="gm-xhr.user.js"
// ==UserScript==
// @name         GM_xmlhttpRequest Demo
// @match        https://example.com/*
// @grant        GM_xmlhttpRequest
// ==/UserScript==

const req = GM_xmlhttpRequest({
    method: "GET",
    url: "https://api.github.com/repos/zenmonkey-ext/zenmonkey",
    headers: { Accept: "application/vnd.github+json" },
    responseType: "json",
    timeout: 8000,
    onload(res) {
        if (res.status !== 200) {
            console.warn("Unexpected status:", res.status);
            return;
        }
        console.log("Stars:", res.response?.stargazers_count);
    },
    ontimeout() {
        console.warn("Request timed out");
    },
    onerror(err) {
        console.error("Request failed:", err.statusText);
    },
});

// Cancel if needed:
// req.abort();
```

## `GM_download`

Downloads a URL or `Blob` to the user's downloads folder. `GM_download` uses callbacks (`onload`, `onerror`, `onprogress`, `onabort`, `ontimeout`) and returns `{ abort() }`. `GM.download` returns a `Promise` with `.abort()`.

```js title="gm-download.user.js"
// ==UserScript==
// @name         GM_download Demo
// @match        https://example.com/*
// @grant        GM_download
// @grant        GM.download
// ==/UserScript==

// Legacy callback style (returns { abort() })
const dl = GM_download({
    url: "https://example.com/report.csv",
    name: "report.csv",
    saveAs: false,
    conflictAction: "uniquify",
    onprogress: (e) => {
        if (e.lengthComputable) console.log(`${Math.round((e.loaded / e.total) * 100)}%`);
    },
    onload: () => console.log("Download complete"),
    onerror: (err) => console.error("Download failed:", err),
});

// Promise style with a Blob (GM.download)
const blob = new Blob([JSON.stringify({ ok: true }, null, 2)], { type: "application/json" });
await GM.download({ url: blob, name: "export.json", conflictAction: "uniquify" });
// dl.abort();
```

## `GM_addStyle`

Injects CSS into the page. Pass `{ origin: "USER" }` or `{ origin: "AUTHOR" }` to receive a handle with `remove()`. Also available as `GM.addStyle`.

```js title="gm-add-style.user.js"
// ==UserScript==
// @name         GM_addStyle Demo
// @match        https://example.com/*
// @grant        GM_addStyle
// ==/UserScript==

const sheet = GM_addStyle(`
    body { accent-color: #4a6b53; }
    a:hover { text-decoration-thickness: 2px; }
`, { origin: "USER" });

// Remove the injected stylesheet later:
setTimeout(() => sheet.remove(), 10000);
```

## `GM_addElement`

Creates and appends a DOM element even on pages with strict CSP rules. Also available as `GM.addElement`.

```js title="gm-add-element.user.js"
// ==UserScript==
// @name         GM_addElement Demo
// @match        https://example.com/*
// @grant        GM_addElement
// ==/UserScript==

GM_addElement(document.body, "div", { class: "zm-banner", textContent: "Zenmonkey active" });
```

## `GM_openInTab`

Opens a URL in a new tab and returns a handle with `close()`, `closed`, and `onclose`. Also available as `GM.openInTab`.

```js title="gm-open-in-tab.user.js"
// ==UserScript==
// @name         GM_openInTab Demo
// @match        https://example.com/*
// @grant        GM_openInTab
// ==/UserScript==

const tab = GM_openInTab("https://example.com/", { active: false, insert: true });
tab.onclose = () => console.log("Tab closed");
```

## `GM_notification`

Shows a desktop notification with optional `title`, `image`, `tag`, `onclick`, and `ondone` callbacks. Also available as `GM.notification`.

```js title="gm-notification.user.js"
// ==UserScript==
// @name         GM_notification Demo
// @match        https://example.com/*
// @grant        GM_notification
// ==/UserScript==

GM_notification({
    title: "Zenmonkey",
    text: "Task finished.",
    onclick: () => console.log("Clicked"),
});
```

## `GM_cookie`

Provides `GM_cookie.list`, `GM_cookie.set`, and `GM_cookie.delete` with callback or Promise support. Also available as `GM.cookie`. Access to `httpOnly` cookies requires turning on **Allow `httpOnly` cookies** in Settings.

```js title="gm-cookie.user.js"
// ==UserScript==
// @name         GM_cookie Demo
// @match        https://example.com/*
// @grant        GM.cookie
// ==/UserScript==

const cookies = await GM.cookie.list({ url: location.href });
console.log("Found", cookies.length, "cookie(s)");

await GM.cookie.set({
    name: "zm_pref",
    value: "compact",
    url: location.href,
    path: "/",
    sameSite: "lax",
});

await GM.cookie.delete({ name: "zm_pref", url: location.href });
```

## `GM_registerMenuCommand`

Adds a clickable item to the Zenmonkey popup menu for the current tab and returns its ID. Calling it again with the same `options.id` updates the item in place (keeping its position and previous callback if `onClick` is omitted). Also available as `GM.registerMenuCommand`.

```js title="gm-menu-command.user.js"
// ==UserScript==
// @name         GM_registerMenuCommand Demo
// @match        https://example.com/*
// @grant        GM_registerMenuCommand
// ==/UserScript==

let active = false;
const render = () => {
    GM_registerMenuCommand(
        active ? "Disable helper" : "Enable helper",
        () => {
            active = !active;
            render();
        },
        { id: "helper-toggle", autoClose: false },
    );
};
render();
```

## `GM_unregisterMenuCommand`

Removes a popup menu command by ID or caption. Also available as `GM.unregisterMenuCommand`.

```js title="gm-unregister-menu.user.js"
// ==UserScript==
// @name         GM_unregisterMenuCommand Demo
// @match        https://example.com/*
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// ==/UserScript==

const commandId = GM_registerMenuCommand("Run once", () => {
    console.log("Executed once");
    GM_unregisterMenuCommand(commandId);
});
```

## `GM_setClipboard`

Writes plain text or typed data (such as `text/html`) to the clipboard. Accepts a MIME string or `{ type, mimetype, onSuccess, onError }`. `GM_setClipboard` uses callbacks and returns nothing; `GM.setClipboard` returns a `Promise` confirming success or failure.

```js title="gm-set-clipboard.user.js"
// ==UserScript==
// @name         GM_setClipboard Demo
// @match        https://example.com/*
// @grant        GM_setClipboard
// @grant        GM.setClipboard
// ==/UserScript==

// Legacy callback style (returns undefined)
GM_setClipboard(location.href, {
    type: "text/plain",
    onSuccess: () => console.log("Copied URL!"),
    onError: (err) => console.error("Copy failed:", err),
});

// Promise style (GM.setClipboard)
await GM.setClipboard("<strong>Hello</strong>", "text/html");
```

## `GM_getResourceText`

Reads a preloaded `@resource name url` file as decoded UTF-8 text. Also available as `GM.getResourceText`.

```js title="gm-resource-text.user.js"
// ==UserScript==
// @name         GM_getResourceText Demo
// @match        https://example.com/*
// @resource     customCss https://example.com/theme.css
// @grant        GM_getResourceText
// @grant        GM_addStyle
// ==/UserScript==

const css = GM_getResourceText("customCss");
GM_addStyle(css);
```

## `GM_getResourceURL`

Returns a data URL or blob URL for a preloaded `@resource name url` file. Also available as `GM.getResourceURL`.

```js title="gm-resource-url.user.js"
// ==UserScript==
// @name         GM_getResourceURL Demo
// @match        https://example.com/*
// @resource     logo https://example.com/logo.png
// @grant        GM_getResourceURL
// @grant        GM_addElement
// ==/UserScript==

const logoUrl = GM_getResourceURL("logo", true);
GM_addElement(document.body, "img", { src: logoUrl, alt: "Logo" });
```
