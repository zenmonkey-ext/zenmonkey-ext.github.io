---
title: Settings & Permissions
description: Configure global runtime behavior, API permissions, editor appearance, logs, and backups.
---

## GM API Permissions

Each `GM_*` / `GM.*` / `window.*` API can be enabled or disabled globally under **Settings → GM API Permissions**. Disabled APIs are omitted from script wrapper bindings and blocked at the background IPC boundary.

## Cookies & Download Mode

- **Allow `httpOnly` cookies**: Opt-in toggle controlling whether `GM_cookie` can read or set `httpOnly` cookies.
- **Download mode**: Choose `browser` (`browser.downloads` API) or `native` (XHR + Blob fallback).

## Logs Tab

Diagnostic logging is **disabled by default**. When enabled in the Dashboard **Logs** tab, Zenmonkey records structured events from `worker`, `relay`, `runtime`, and `updater` (capped at 250 local entries).

## CodeMirror JSON & Custom CSS

Customize editor behavior via JSON and inject custom CSS into Dashboard and Popup:

```json title="codemirror-settings.json"
{
  "tabSize": 4,
  "indentUnit": "\t",
  "lineWrapping": false,
  "lineNumbers": true,
  "highlightActiveLine": true,
  "fontSize": 13,
  "lineHeight": 1.6
}
```

## Backup & Restore

Export all scripts, per-script options/overrides, and UI settings to a timestamped JSON file, and restore them at any time.
