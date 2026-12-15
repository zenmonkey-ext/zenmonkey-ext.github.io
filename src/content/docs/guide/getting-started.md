---
title: Getting Started
description: Build Zenmonkey, grant the userScripts permission, and install or write your first userscript.
---

## Building & Loading

Zenmonkey targets Manifest V3 on both **Firefox (136+)** and **Chrome / Chromium**. Always load the generated `dist/` directory — never `src/` directly, because runtime bundles are compiled into `dist/js/generated/`.

```bash
bun install
bun run build:firefox   # Firefox MV3 manifest in dist/
bun run build:chrome    # Chrome MV3 manifest in dist/
```

- **Firefox**: Open `about:debugging#/runtime/this-firefox` → **Load Temporary Add-on...** → select `dist/manifest.json`.
- **Chrome**: Open `chrome://extensions` → enable **Developer mode** → **Load unpacked** → select `dist/`.

## Enabling `userScripts` Permission

Zenmonkey relies on the browser's native `browser.userScripts` API:

- **Firefox**: Click the **Grant permission** button shown in the popup or dashboard notice when prompted.
- **Chrome**: Enable **Allow User Scripts** in the extension's details page (`chrome://extensions`).

## Creating Your First Script

Click the Zenmonkey toolbar icon on any website and choose **New script**. The popup automatically populates template placeholders (`{{name}}`, `{{url}}`, `{{favicon}}`, `{{date}}`) and opens the CodeMirror 6 editor.

```js title="hello-world.user.js"
// ==UserScript==
// @name         example.com - 2026-12-14
// @namespace    https://zenmonkey-ext.github.io/
// @version      1.0.0
// @description  Basic userscript example
// @author       You
// @match        https://example.com/*
// @grant        none
// ==/UserScript==

console.log("Hello from Zenmonkey on", location.href);
```

## Automatic `.user.js` Installer

Navigating to any URL ending in `.user.js` (for example from GreasyFork or GitHub Raw) automatically opens Zenmonkey's split-pane installer. You can inspect the highlighted source on the left, review requested `@grant`, `@match`, `@include`, and `@connect` rules on the right, and click **Install**, **Install & Close**, or **Install & Edit**.
