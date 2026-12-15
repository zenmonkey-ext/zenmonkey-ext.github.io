---
title: Getting Started
description: Enable user scripts permission, install .user.js files, and create your first script in Zenmonkey.
---

## Enabling User Scripts

Before scripts can run, your browser needs permission to execute user scripts:

- **Firefox (136+)**: Open the Zenmonkey popup or dashboard and click **Grant permission**.
- **Chrome / Chromium**: Open `chrome://extensions`, open Zenmonkey's details page, and turn on **Allow User Scripts**.

## Creating Your First Script

Open the Zenmonkey popup on any website and click **New script**. Zenmonkey fills in the page name, URL, favicon, and current date from your default template, then opens the editor.

```js title="hello-world.user.js"
// ==UserScript==
// @name         example.com - 2026-12-14
// @namespace    https://zenmonkey-ext.github.io/
// @version      1.0.0
// @description  Print the current page URL
// @author       You
// @match        https://example.com/*
// @grant        none
// ==/UserScript==

console.log("Hello from Zenmonkey on", location.href);
```

Save the script and reload the matching page to run it.

## Installing `.user.js` Scripts

When you visit a URL ending in `.user.js` (such as a GreasyFork install link or a raw GitHub file), Zenmonkey opens the installer screen. The left pane shows the full source code. The right pane lists the script name, description, URL, `@grant` APIs, `@match` / `@include` rules, and `@connect` domains.

From the installer, you can choose **Install**, **Install & Close**, **Install & Edit**, or **Close**.
