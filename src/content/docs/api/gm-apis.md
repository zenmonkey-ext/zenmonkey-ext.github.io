---
title: GM_* & GM.* APIs
description: Complete parameter, option, return value, and example reference for every GM_* and GM.* API in Zenmonkey.
---

Declare required APIs with `@grant`. Legacy `GM_*` functions never return a `Promise` and use callbacks when asynchronous. Promise-based equivalents live on `GM.*` (grant individual `GM.<name>` methods or `@grant GM` for the full namespace). See [`/types/`](/types/readme/) for full TypeScript signatures.

## `GM_info`

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">const GM_info: <a href="/types/interfaces/zminfo/">ZMInfo</a></code></div>

Available even with `@grant none` unless disabled in Settings. Also available as `GM.info`.

| Property | Type | Description |
| :--- | :--- | :--- |
| `script` | `ZMScriptMeta` | Parsed header metadata (`name`, `namespace`, `version`, `description`, `author`, `icon`, `matches`, `excludeMatches`, `includes`, `excludes`, `grant`, `require`, `resources`, `run-at`, `noframes`, `unwrap`, `options`). |
| `scriptHandler` | `"Zenmonkey"` | Name of the userscript manager. |
| `version` | `string` | Zenmonkey extension version. |
| `platform` | `ZMPlatformInfo` | Environment info: `arch`, `browserName`, `browserVersion`, `os`, and optional `mobile` / `fullVersionList`. |
| `downloadMode` | `"browser" \| "native"` | Download mode configured in Settings. |
| `isIncognito` | `boolean` | `true` when running inside a private/incognito tab. |
| `scriptWillUpdate` | `boolean` | Whether automatic updates are enabled for this script. |
| `scriptUpdateURL` | `string \| undefined` | Effective update URL (`@updateURL` or `@downloadURL`). |
| `scriptMetaStr` | `string` | Raw `==UserScript==` header text. |
| `userAgent` | `string` | Browser user agent string. |
| `uuid` | `string` | Unique identifier for this script instance. |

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

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_log(...args: unknown[]): void</code></div>

Prints arguments to the browser console and forwards them to the Zenmonkey **Logs** tab when logging is enabled. Also available as `GM.log` (returns `Promise<void>`).

| Parameter | Type | Description |
| :--- | :--- | :--- |
| `...args` | `unknown[]` | Any values to log. Non-string values are JSON-serialized when sent to the Logs tab. |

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

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_getValue&lt;T&gt;(key: string, defaultValue?: T): T</code></div>

Reads one or more persisted values from the script's store. Also available as `GM.getValue` and `GM.getValues` (return `Promise`).

| Function | Parameters | Returns |
| :--- | :--- | :--- |
| `GM_getValue(key, defaultValue?)` | `key: string`, `defaultValue?: T` (returned when the key is missing) | `T` |
| `GM_getValues(keysOrDefaults?)` | `string[]` of keys, or `Record<string, T>` mapping keys to default values. Omit to read all keys. | `Record<string, unknown>` |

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

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_setValue(key: string, value: unknown): void</code></div>

Saves one or more JSON-serializable values to the script's store. Changes sync across open tabs. Also available as `GM.setValue` and `GM.setValues` (return `Promise<void>`).

| Function | Parameters | Description |
| :--- | :--- | :--- |
| `GM_setValue(key, value)` | `key: string`, `value: unknown` | Stores a single JSON-serializable value. |
| `GM_setValues(entries)` | `entries: Record<string, unknown>` | Writes multiple key/value pairs in one call. |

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

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_deleteValue(key: string): void</code></div>

Removes one or more keys from the script's store. Also available as `GM.deleteValue` and `GM.deleteValues` (return `Promise<void>`).

| Function | Parameters |
| :--- | :--- |
| `GM_deleteValue(key)` | `key: string` |
| `GM_deleteValues(keys)` | `keys: string[]` |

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

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_listValues(): string[]</code></div>

Returns `string[]` containing every key saved for the script. Also available as `GM.listValues` (returns `Promise<string[]>`).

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

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_addValueChangeListener&lt;T&gt;(key: string, callback: <a href="/types/type-aliases/zmvaluechangecallback/">ZMValueChangeCallback</a>&lt;T&gt;): string</code></div>

Subscribes to changes on a key and returns a listener ID string. Also available as `GM.addValueChangeListener` (returns `Promise<string>`).

| Parameter | Type | Description |
| :--- | :--- | :--- |
| `key` | `string` | Key to watch. |
| `callback` | `(name, oldValue, newValue, remote) => void` | `remote` is `true` when the change came from another tab or external storage edit. |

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

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_removeValueChangeListener(listenerId: string): void</code></div>

Stops a listener created by `GM_addValueChangeListener`. Also available as `GM.removeValueChangeListener` (returns `Promise<void>`).

| Parameter | Type | Description |
| :--- | :--- | :--- |
| `listenerId` | `string` | ID returned by `GM_addValueChangeListener`. |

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

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_xmlhttpRequest&lt;T&gt;(details: <a href="/types/interfaces/zmrequestdetails/">ZMRequestDetails</a>&lt;T&gt;): <a href="/types/interfaces/zmrequesthandle/">ZMRequestHandle</a></code></div>

Makes cross-origin HTTP requests bypassing page CORS. Returns `{ abort() }`. Also available as `GM.xmlHttpRequest`.

### Request options (`details`)

| Property | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `url` | `string` | Required | Target URL. |
| `method` | `string` | `"GET"` | HTTP method (`"GET"`, `"POST"`, `"PUT"`, `"DELETE"`, `"PATCH"`, `"HEAD"`, `"OPTIONS"`). |
| `headers` | `Record<string, string>` | `{}` | Custom request headers. |
| `data` | `string \| Blob \| FormData \| URLSearchParams \| ArrayBuffer \| ArrayBufferView` | `undefined` | Request body for methods like `POST` or `PUT`. |
| `user` / `password` | `string` | `undefined` | Optional HTTP Basic Auth credentials. |
| `timeout` | `number` | `0` | Timeout in milliseconds (`0` disables timeout). |
| `responseType` | `"text" \| "json" \| "blob" \| "arraybuffer" \| "document"` | `"text"` | Controls how `response` is parsed. |
| `overrideMimeType` | `string` | `undefined` | Overrides the MIME type reported by the server. |
| `anonymous` | `boolean` | `false` | When `true`, omits cookies and credentials from the request. |
| `nocache` | `boolean` | `false` | When `true`, instructs the browser to bypass cached responses. |
| `context` | `unknown` | `undefined` | Arbitrary value echoed back as `response.context` in every callback. |
| `onload` | `(res) => void` | — | Fires when the request finishes successfully. |
| `onerror` | `(res) => void` | — | Fires on network error. |
| `onabort` | `(res) => void` | — | Fires when canceled with `abort()`. |
| `ontimeout` | `(res) => void` | — | Fires when `timeout` expires. |
| `onprogress` | `(res) => void` | — | Fires during download progress (`lengthComputable`, `loaded`, `total`). |
| `onloadstart` / `onloadend` / `onreadystatechange` | `(res) => void` | — | Standard lifecycle callbacks. |

### Response object (`res`)

| Property | Type | Description |
| :--- | :--- | :--- |
| `finalUrl` | `string` | Final URL after redirects. |
| `readyState` | `number` | XHR ready state (`0` to `4`). |
| `status` | `number` | HTTP status code (for example `200`, `404`). |
| `statusText` | `string` | HTTP status text. |
| `responseHeaders` | `string` | Raw response headers. |
| `response` | `T` | Parsed body according to `responseType`. |
| `responseText` | `string` | Text body when available. |
| `responseXML` | `Document \| null` | Parsed XML/HTML document when applicable. |
| `context` | `unknown` | Value passed in `details.context`. |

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

// req.abort();
```

## `GM_download`

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_download(urlOrDetails: string | Blob | <a href="/types/interfaces/zmdownloaddetails/">ZMDownloadDetails</a>, name?: string): <a href="/types/interfaces/zmrequesthandle/">ZMRequestHandle</a></code></div>

Downloads a URL or `Blob` to the user's downloads folder. `GM_download(url, name)` or `GM_download(details)` uses callbacks and returns `{ abort() }`. `GM.download(...)` returns a `Promise` with `.abort()`.

### Options (`details`)

| Property | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `url` | `string \| Blob` | Required | Remote URL, `data:`/`blob:` URL, or a `Blob` object. |
| `name` | `string` | Required | Target filename (can include subfolders like `"exports/report.csv"`). |
| `headers` | `Record<string, string>` | `{}` | Custom request headers sent when fetching the file. |
| `user` / `password` | `string` | `undefined` | Optional HTTP Basic Auth credentials. |
| `timeout` | `number` | `0` | Timeout in milliseconds. |
| `anonymous` | `boolean` | `false` | When `true`, omits cookies and credentials. |
| `saveAs` | `boolean` | `false` | `true` opens the browser's Save As dialog so the user picks the destination. `false` saves directly to the default downloads folder. |
| `conflictAction` | `"uniquify" \| "overwrite" \| "prompt"` | `"uniquify"` | What to do when a file with the same `name` already exists: `"uniquify"` appends a number like `file (1).csv`; `"overwrite"` replaces the existing file; `"prompt"` asks the user to choose. |
| `context` | `unknown` | `undefined` | Arbitrary value echoed back on callback responses. |
| `onload` | `(res?) => void` | — | Fires when the download finishes. |
| `onerror` | `(err) => void` | — | Fires on failure (`error`, `statusText`, `details`). |
| `onprogress` | `(res) => void` | — | Fires while downloading (`lengthComputable`, `loaded`, `total`). |
| `onabort` | `(res?) => void` | — | Fires when canceled with `abort()`. |
| `ontimeout` | `(res?) => void` | — | Fires when `timeout` expires. |
| `onloadend` | `(res?) => void` | — | Fires after completion regardless of outcome. |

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
await GM.download({ url: blob, name: "export.json", conflictAction: "overwrite" });
// dl.abort();
```

## `GM_addStyle`

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_addStyle(css: string, options?: <a href="/types/interfaces/zmstyleoptions/">ZMStyleOptions</a>): <a href="/types/interfaces/zmstylehandle/">ZMStyleHandle</a></code></div>

Injects CSS into the page and returns `{ remove() }`. Also available as `GM.addStyle` (returns `Promise<{ remove() }>`).

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `css` | `string` | Required | CSS rules to inject. |
| `options.origin` | `"USER" \| "AUTHOR"` | Omitted | When omitted, appends a `<style>` element to the page. `"USER"` injects at user stylesheet priority (easier to override site styles). `"AUTHOR"` injects at normal page stylesheet priority with browser-managed removal via `remove()`. |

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

setTimeout(() => sheet.remove(), 10000);
```

## `GM_addElement`

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_addElement(parentOrTag, tagOrAttributes?, attributes?): HTMLElement</code></div>

Creates and appends a DOM element even on pages with strict CSP rules. Returns the created `HTMLElement`. Also available as `GM.addElement` (returns `Promise<HTMLElement>`).

| Signature | Description |
| :--- | :--- |
| `GM_addElement(tag, attributes?)` | Appends the element to `<head>` (for `script`, `link`, `style`, `meta`) or `<body>` / `documentElement`. |
| `GM_addElement(parent, tag, attributes?)` | Appends the element to the specified `parent` node. |

`attributes` maps HTML attribute names to values; `textContent` sets the element's text directly.

```js title="gm-add-element.user.js"
// ==UserScript==
// @name         GM_addElement Demo
// @match        https://example.com/*
// @grant        GM_addElement
// ==/UserScript==

GM_addElement(document.body, "div", { class: "zm-banner", textContent: "Zenmonkey active" });
```

## `GM_openInTab`

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_openInTab(url: string, options?: <a href="/types/interfaces/zmopenintaboptions/">ZMOpenInTabOptions</a> | boolean): <a href="/types/interfaces/zmopenedtab/">ZMOpenedTab</a></code></div>

Opens a URL in a new tab and returns `{ closed, close(), onclose }`. Also available as `GM.openInTab` (returns `Promise<ZMOpenedTab>`).

| Parameter / Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `url` | `string` | Required | URL to open. |
| `options` | `boolean` | — | Shorthand for `loadInBackground`: `true` opens in background, `false` opens active. |
| `options.active` | `boolean` | `true` | `true` focuses the new tab immediately; `false` opens it in the background. |
| `options.insert` | `boolean` | `true` | `true` inserts the tab right next to the current tab; `false` appends it at the end. |
| `options.pinned` | `boolean` | `false` | `true` pins the newly opened tab. |
| `options.container` | `number` | Current tab's container | Firefox container index (`0` for default container). |

```js title="gm-open-in-tab.user.js"
// ==UserScript==
// @name         GM_openInTab Demo
// @match        https://example.com/*
// @grant        GM_openInTab
// ==/UserScript==

const tab = GM_openInTab("https://example.com/", { active: false, insert: true, pinned: false });
tab.onclose = () => console.log("Tab closed");
```

## `GM_notification`

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_notification(textOrOptions: string | <a href="/types/interfaces/zmnotificationoptions/">ZMNotificationOptions</a>, title?, image?, onclick?): { remove(): void }</code></div>

Shows a desktop notification and returns `{ remove() }`. Accepts `(text, title?, image?, onclick?)` or an options object. Also available as `GM.notification`.

| Property | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `text` | `string` | Required | Body text of the notification. |
| `title` | `string` | `"Zenmonkey"` | Notification title. |
| `image` | `string` | `undefined` | Icon URL displayed in the notification. |
| `tag` | `string` | `undefined` | Replaces any earlier notification from the same script sharing this `tag`. |
| `zombieTimeout` | `number` | `0` | Milliseconds to keep the notification alive after the tab closes. |
| `zombieUrl` | `string` | `undefined` | URL opened if the user clicks a notification after its originating tab closed. |
| `onclick` | `() => void` | — | Fires when the user clicks the notification. |
| `ondone` | `() => void` | — | Fires when the notification is closed or cleared. |

```js title="gm-notification.user.js"
// ==UserScript==
// @name         GM_notification Demo
// @match        https://example.com/*
// @grant        GM_notification
// ==/UserScript==

GM_notification({
    title: "Zenmonkey",
    text: "Task finished.",
    tag: "task-status",
    onclick: () => console.log("Clicked"),
    ondone: () => console.log("Dismissed"),
});
```

## `GM_cookie`

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">const GM_cookie: <a href="/types/interfaces/zmcookienamespace/">ZMCookieNamespace</a></code></div>

Provides `GM_cookie.list`, `GM_cookie.set`, and `GM_cookie.delete` (and `GM.cookie.*`). Access to `httpOnly` cookies requires turning on **Allow `httpOnly` cookies** in Settings.

### `list(details?, callback?)`

| Property | Type | Description |
| :--- | :--- | :--- |
| `url` | `string` | Filter cookies matching this URL. |
| `domain` | `string` | Filter by cookie domain. |
| `name` | `string` | Filter by exact cookie name. |
| `path` | `string` | Filter by path. |
| `secure` | `boolean` | Filter by `Secure` flag. |
| `session` | `boolean` | Filter by session-only cookies. |
| `storeId` | `string` | Optional cookie store ID. |

### `set(details, callback?)`

| Property | Type | Description |
| :--- | :--- | :--- |
| `name` / `value` | `string` | Required cookie name and value. |
| `url` | `string` | URL the cookie belongs to. |
| `domain` / `path` | `string` | Optional domain and path. |
| `secure` | `boolean` | `true` restricts the cookie to HTTPS. |
| `httpOnly` | `boolean` | `true` hides the cookie from page JavaScript (requires the Settings toggle). |
| `sameSite` | `"no_restriction" \| "lax" \| "strict" \| "unspecified"` | Controls cross-site sending (`"no_restriction"` requires `secure: true`). |
| `expirationDate` | `number` | Unix timestamp in seconds. Omit for a session cookie. |
| `storeId` | `string` | Optional cookie store ID. |

### `delete(details, callback?)`

| Property | Type | Description |
| :--- | :--- | :--- |
| `name` | `string` | Required cookie name to remove. |
| `url` | `string` | URL matching the cookie. |
| `storeId` | `string` | Optional cookie store ID. |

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

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_registerMenuCommand(title: string, onClick?, options?: <a href="/types/interfaces/zmmenucommandoptions/">ZMMenuCommandOptions</a>): string</code></div>

Adds a clickable item to the Zenmonkey popup menu for the current tab and returns its `id` string. Calling it again with the same `options.id` updates the item in place (keeping its position and preserving the previous `onClick` callback if omitted). Also available as `GM.registerMenuCommand` (returns `Promise<string>`).

| Parameter / Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `caption` | `string` | Required | Label shown in the popup menu. |
| `onClick` | `(event?) => void` | Previous callback if `id` exists | Function called when the user clicks the item. |
| `options.id` | `string` | `caption` | Stable identifier used for dynamic updates or `GM_unregisterMenuCommand`. |
| `options.title` | `string` | `""` | Tooltip text shown on hover. |
| `options.icon` | `string` | `""` | Optional icon string/URL. |
| `options.autoClose` | `boolean` | `true` | `true` closes the popup after clicking; `false` keeps it open so users see live updates. |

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
        { id: "helper-toggle", title: "Toggle helper", autoClose: false },
    );
};
render();
```

## `GM_unregisterMenuCommand`

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_unregisterMenuCommand(idOrTitle: string): void</code></div>

Removes a popup menu command by ID or caption. Also available as `GM.unregisterMenuCommand` (returns `Promise<void>`).

| Parameter | Type | Description |
| :--- | :--- | :--- |
| `idOrCaption` | `string` | The `options.id` (or `caption` if no `id` was set). |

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

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_setClipboard(data: string, infoOrMimeType?: string | <a href="/types/interfaces/zmclipboardoptions/">ZMClipboardOptions</a>, cb?): void</code></div>

Writes plain text or typed data (such as `text/html`) to the clipboard. `GM_setClipboard` uses callbacks and returns nothing; `GM.setClipboard` returns `Promise<void>`.

| Parameter / Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `data` | `string` | Required | Content to copy. |
| `infoOrMimeType` | `string \| ZMClipboardOptions` | `"text/plain"` | MIME type string, or an object with `type` / `mimetype`, `onSuccess`, and `onError`. |
| `info.type` / `info.mimetype` | `string` | `"text/plain"` | MIME type such as `"text/plain"` or `"text/html"`. |
| `info.onSuccess` | `() => void` | — | Fires after the clipboard write succeeds. |
| `info.onError` | `(err: Error) => void` | — | Fires if the clipboard write fails. |
| `cb` | `() => void` | — | Optional legacy success callback. |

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

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_getResourceText(name: string): string</code></div>

Reads a preloaded `@resource name url` file as decoded UTF-8 text. Also available as `GM.getResourceText` (returns `Promise<string>`).

| Parameter | Type | Description |
| :--- | :--- | :--- |
| `name` | `string` | Resource name declared in `// @resource <name> <url>`. |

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

<div class="zm-api-meta"><span class="zm-since-badge">Since v1.0.0</span><code class="zm-api-sig">GM_getResourceURL(name: string, isBlobUrl?: boolean): string</code></div>

Returns a data URL or blob URL for a preloaded `@resource name url` file. Also available as `GM.getResourceURL` (returns `Promise<string>`).

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `name` | `string` | Required | Resource name declared in `// @resource <name> <url>`. |
| `isBlobUrl` | `boolean` | `false` | `true` returns a `blob:` URL; `false` returns a base64 `data:` URL. |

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
