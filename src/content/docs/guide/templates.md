---
title: Template Placeholders
description: Customize the starter template used when you create a new script.
---

You can edit the starter template in **Dashboard → Settings → Default Script Template**. When you click **New script** from the popup, Zenmonkey replaces the placeholders below with details from the active tab.

## Available Placeholders

| Placeholder | Value | When unavailable |
| :--- | :--- | :--- |
| `{{name}}` | Active tab hostname. | `New Script` |
| `{{url}}` | Full URL of the active tab. | `*://*/*` |
| `{{host}}` | Hostname (for example `github.com`). | `""` |
| `{{origin}}` | Origin (for example `https://github.com`). | `""` |
| `{{title}}` | Title of the active tab. | `""` |
| `{{favicon}}` | Tab favicon encoded as a base64 data URL. | `""` |
| `{{date}}` | Current date formatted as `YYYY-MM-DD`. | None |
| `{{date:format}}` | Custom date/time using `YYYY`, `MM`, `DD`, `HH`, `mm`, `ss`. | None |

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
