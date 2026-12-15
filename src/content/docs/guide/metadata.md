---
title: Metadata Block
description: Reference for all ==UserScript== metadata directives supported by Zenmonkey.
---

Directives inside `// ==UserScript==` ... `// ==/UserScript==` control script identity, URL matching, execution timing, and granted APIs.

```js title="full-header.user.js"
// ==UserScript==
// @name         GitHub Issue Enhancer
// @name:pt-BR   Melhorador de Issues do GitHub
// @namespace    https://zenmonkey-ext.github.io/
// @version      1.2.0
// @description  Adds quick filters and keyboard shortcuts
// @author       hdyzen
// @icon         https://github.githubassets.com/favicons/favicon.png
// @match        https://github.com/*/*/issues*
// @exclude-match https://github.com/settings/*
// @require      https://cdn.jsdelivr.net/npm/dayjs@1/dayjs.min.js
// @resource     styles https://example.com/theme.css
// @run-at       document-idle
// @inject-into  page
// @noframes
// @grant        GM_addStyle
// @grant        GM.getValue
// @grant        GM.setValue
// ==/UserScript==
```

## Identity & Localization

| Directive | Type | Description |
| :--- | :--- | :--- |
| `@name` | Single | Display name in Dashboard, Popup, and `GM_info.script.name`. |
| `@namespace` | Single | Namespace URI paired with `@name` to uniquely identify a script. |
| `@version` | Single | Semver version string used by the updater (e.g. `1.0.0`). |
| `@description` | Single | Short summary shown in Library and Installer. |
| `@author` | Single | Author name or handle. |
| `@icon` | Single | HTTP(S) URL or base64 Data URI displayed as the script icon. |

Localized variants such as `@name:pt-BR` or `@description:es` are parsed into `metadata.localized`.

## Execution Timing & World

| Directive | Values / Default | Description |
| :--- | :--- | :--- |
| `@run-at` | `document-start`, `document-end` (default), `document-idle` | Controls when the script is injected relative to DOM loading. |
| `@inject-into` | `page` (default), `auto`, `content`, `userscript` | `page` / `auto` run in `MAIN` world; `content` / `userscript` run in `USER_SCRIPT` world. |
| `@noframes` | Flag | Prevents execution inside `<iframe>` elements. |
| `@grant` | `none` or API name | Grants access to `GM_*`, `GM.*`, `unsafeWindow`, or `window.*` APIs. |

## Wrapper Directives

- **`@unwrap`** (Flag) — Injects the script body without an inner closure wrapper. When combined with `@grant none` (and no `GM_info`), no outer wrapper is emitted at all.
- **`@top-level-await`** (Flag) — Wraps the script in an `async` function so top-level `await` expressions are valid even without granted APIs.

```js title="top-level-await.user.js"
// ==UserScript==
// @name         Async Top-Level Script
// @match        https://example.com/*
// @grant        none
// @top-level-await
// ==/UserScript==

const res = await fetch("https://example.com/data.json");
console.log(res.status);
```

## External Assets (`@require` & `@resource`)

- **`@require <url>`** — Downloads, caches, and prepends external JavaScript libraries before your script runs.
- **`@resource <name> <url>`** — Pre-fetches named assets accessible via `GM_getResourceText(name)` and `GM_getResourceURL(name)`.

## Updates, Links & Metadata

| Directive | Type | Description |
| :--- | :--- | :--- |
| `@updateURL`, `@downloadURL` | Single | URLs checked during manual or daily automatic updates. |
| `@supportURL`, `@homepageURL`, `@homepage` | Single | Informational URLs exposed in `GM_info` and Installer. |
| `@connect` | Many | Declared domains for `GM_xmlhttpRequest` / `GM_download`. |
| `@tag`, `@antifeature`, `@compatible` | Many | Optional categorization and compatibility tags. |
