---
title: Template Placeholders
description: Customize the default userscript starter template with dynamic placeholders.
---

Customize the starter template in **Settings → Default Script Template** using dynamic placeholders filled when creating a script from the popup.

## Available Placeholders

| Placeholder | Resolved Value | Fallback |
| :--- | :--- | :--- |
| `{{name}}` | Active tab hostname when created from Popup. | `New Script` |
| `{{url}}` | Active tab full URL. | `*://*/*` |
| `{{host}}` | Active tab hostname (e.g. `github.com`). | `""` |
| `{{origin}}` | Active tab origin (e.g. `https://github.com`). | `""` |
| `{{title}}` | Active tab document title. | `""` |
| `{{favicon}}` | Base64 Data URL converted from `tab.favIconUrl`. | `""` |
| `{{date}}` | Current date in `YYYY-MM-DD` format. | — |
| `{{date:format}}` | Custom tokens: `YYYY`, `MM`, `DD`, `HH`, `mm`, `ss`. | — |

## Default Template

```js title="default-template.user.js"
// ==UserScript==
// @name         {{name}} - {{date:YYYY-MM-DD}}
// @namespace    https://zenmonkey.dev/
// @version      1.0.0
// @description  Describe what this script does
// @author       Zenmonkey
// @icon         {{favicon}}
// @match        {{url}}
// @grant        none
// ==/UserScript==

console.log("Hello World!");
```
