---
title: Metadata Block
description: Reference for ==UserScript== header directives in Zenmonkey.
---

Every userscript starts with a metadata block between `// ==UserScript==` and `// ==/UserScript==`. These directives set the script's name, matching rules, timing, and requested APIs.

```js title="full-header.user.js"
// ==UserScript==
// @name         GitHub Issue Enhancer
// @name:pt-BR   Melhorador de Issues do GitHub
// @namespace    https://zenmonkey-ext.github.io/
// @version      1.2.0
// @description  Adds quick filters and keyboard shortcuts
// @author       you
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

## Identity and Localization

| Directive | Cardinality | Purpose |
| :--- | :--- | :--- |
| `@name` | Single | Display name shown in the dashboard, popup, and `GM_info.script.name`. |
| `@namespace` | Single | Namespace URI paired with `@name` to identify the script. |
| `@version` | Single | Semver version string used when checking for updates (for example `1.0.0`). |
| `@description` | Single | Short summary shown in the script list and installer. |
| `@author` | Single | Script author name or handle. |
| `@icon` | Single | HTTP(S) URL or base64 data URI for the script icon. |

Add a locale suffix like `@name:pt-BR` or `@description:es` to provide translated values.

## Timing, Context, and Permissions

| Directive | Values / Default | Purpose |
| :--- | :--- | :--- |
| `@run-at` | `document-start`, `document-end` (default), `document-idle` | When the script runs relative to page loading. |
| `@inject-into` | `page` (default), `auto`, `content`, `userscript` | Run in the page context (`page` / `auto`) or in an isolated context (`content` / `userscript`). |
| `@noframes` | Flag | Skip iframes and run only in the top-level document. |
| `@grant` | `none` or an API name | Declare which `GM_*`, `GM.*`, `unsafeWindow`, or `window.*` APIs the script uses. |

## Wrapper Directives

- **`@unwrap`** (Flag): Injects the script body without wrapping it in a function closure. With `@grant none` and no `GM_info`, the script runs directly at top level.
- **`@top-level-await`** (Flag): Allows `await` at the top level of your script even when `@grant none` is set.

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

## External Files

- **`@require <url>`**: Loads an external JavaScript file before your script runs. You can declare `@require` more than once.
- **`@resource <name> <url>`**: Preloads a named external file so your script can read it with `GM_getResourceText(name)` or `GM_getResourceURL(name)`.

## Updates and Links

| Directive | Cardinality | Purpose |
| :--- | :--- | :--- |
| `@updateURL` | Single | URL checked for newer script versions. |
| `@downloadURL` | Single | URL fetched when downloading an update. |
| `@supportURL`, `@homepageURL`, `@homepage` | Single | Links shown in the installer and script metadata. |
| `@connect` | Many | Domains the script plans to request via `GM_xmlhttpRequest` or `GM_download`. |
| `@tag`, `@antifeature`, `@compatible` | Many | Optional tags and compatibility notes. |
