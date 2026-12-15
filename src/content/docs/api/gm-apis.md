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
// @match        https://example.com/*
// @grant        none
// ==/UserScript==

console.log(GM_info.script.name, GM_info.script.version, GM_info.platform.browserName);
```

## `GM_log`

Prints arguments to the browser console and sends them to the Zenmonkey **Logs** tab when logging is enabled. Also available as `GM.log`.

```js title="gm-log.user.js"
// ==UserScript==
// @name         GM_log Demo
// @match        https://example.com/*
// @grant        GM_log
// ==/UserScript==

GM_log("Loaded on", location.href);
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

## `GM_listValues`

Returns an array with every key currently saved for the script. Also available as `GM.listValues`.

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

## `GM_xmlhttpRequest`

Makes cross-origin HTTP requests with custom headers, timeouts, response types (`text`, `json`, `blob`, `arraybuffer`, `document`), and an `abort()` handle. Also available as `GM.xmlHttpRequest`.

```js title="gm-xhr.user.js"
// ==UserScript==
// @name         GM_xmlhttpRequest Demo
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

## `GM_download`

Downloads a remote file to the user's downloads folder. Pass a URL and filename, or an options object with `url`, `name`, `headers`, `onload`, `onerror`, and `onprogress`. Also available as `GM.download`.

## `GM_addStyle`

Injects CSS into the page. Pass `{ origin: "USER" }` or `{ origin: "AUTHOR" }` to receive a handle with `remove()`. Also available as `GM.addStyle`.

```js title="gm-add-style.user.js"
// ==UserScript==
// @name         GM_addStyle Demo
// @match        https://example.com/*
// @grant        GM_addStyle
// ==/UserScript==

const sheet = GM_addStyle("body { accent-color: #4a6b53; }", { origin: "USER" });
// Later: sheet.remove();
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

## `GM_registerMenuCommand`

Adds a clickable item to the Zenmonkey popup menu for the current tab and returns its ID. Also available as `GM.registerMenuCommand`.

```js title="gm-menu-command.user.js"
// ==UserScript==
// @name         GM_registerMenuCommand Demo
// @match        https://example.com/*
// @grant        GM_registerMenuCommand
// ==/UserScript==

GM_registerMenuCommand("Say Hello", () => alert("Hello!"));
```

## `GM_unregisterMenuCommand`

Removes a popup menu command by ID or caption. Also available as `GM.unregisterMenuCommand`.

## `GM_setClipboard`

Writes plain text or typed data (such as `text/html`) to the clipboard. Also available as `GM.setClipboard`.

```js title="gm-set-clipboard.user.js"
// ==UserScript==
// @name         GM_setClipboard Demo
// @match        https://example.com/*
// @grant        GM_setClipboard
// ==/UserScript==

GM_setClipboard(location.href, "text/plain");
```

## `GM_getResourceText`

Reads a preloaded `@resource name url` file as decoded UTF-8 text. Also available as `GM.getResourceText`.

## `GM_getResourceURL`

Returns a data URL or blob URL for a preloaded `@resource name url` file. Also available as `GM.getResourceURL`.
