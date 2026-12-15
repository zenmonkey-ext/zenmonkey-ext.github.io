---
title: Settings & Permissions
description: Manage API permissions, the global blacklist, updates, logs, editor options, and backups.
---

## GM API Permissions

In **Settings → GM API Permissions**, you can turn individual `GM_*`, `GM.*`, or `window.*` APIs on or off for all scripts. If you turn an API off, scripts will not receive it and calls to it will be blocked.

## Cookies and Downloads

- **Allow `httpOnly` cookies**: Off by default. Turn this on only if a script you trust needs `GM_cookie` access to `httpOnly` cookies.
- **Download mode**: Choose how `GM_download` saves files: `browser` uses the browser's download manager, while `native` downloads the file in memory first before saving.

## Script Updates

Choose whether Zenmonkey checks `@updateURL` and `@downloadURL` daily or only when you trigger a manual check. You can also limit update checks to enabled scripts.

## Logs

Logging is off by default. Turn it on in the **Logs** tab when troubleshooting a script. Logs stay local in your browser and keep the most recent 250 entries.

## Editor and Appearance

You can pick light, dark, or system theme, choose one of five color palettes, customize editor behavior via JSON, and add custom CSS for the dashboard and popup.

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

## Backup and Restore

Use **Export backup** to save all installed scripts, per-script settings, and extension preferences to a JSON file. Use **Import backup** to restore them later.
