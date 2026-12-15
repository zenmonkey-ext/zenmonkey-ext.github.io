---
title: URL Matching & Blacklist
description: Control which pages scripts run on using @match, @include, exclusions, and the global Blacklist.
---

## Match Patterns (`@match` / `@exclude-match`)

Match patterns follow the WebExtension format `<scheme>://<host><path>`, with Zenmonkey extensions for `http*` and `.tld`:

| Pattern | Matches |
| :--- | :--- |
| `<all_urls>` | All `http`, `https`, `file`, and `ftp` URLs. |
| `https://example.com/*` | Exact host on HTTPS, any path. |
| `*://*.example.com/*` | `http` and `https` on `example.com` and any subdomain. |
| `http*://news.ycombinator.com/item*` | Both HTTP and HTTPS matching path prefix `/item`. |
| `https://google.tld/search*` | Resolves `.tld` via the browser Public Suffix list. |
| `file:///path/to/*.html` | Local file URLs. |

:::tip[Native Performance]
When a script uses only standard `@match` and `@exclude-match` rules (without `@include`, `@exclude`, or `.tld`), Zenmonkey registers those patterns directly with `browser.userScripts` so non-matching pages never load the script wrapper at all.
:::

## `@include` & `@exclude` (Globs & Regex)

`@include` and `@exclude` support case-insensitive wildcard globs (`*`) as well as regular expressions enclosed in slashes (`/pattern/`), plus `.tld` resolution:

```js title="matching-rules.user.js"
// ==UserScript==
// @name         Flexible Matcher
// @match        *://*.example.com/*
// @exclude-match https://auth.example.com/*
// @include      /^https:\/\/shop\.example\.tld\/product\/\d+/
// @exclude      *://shop.example.tld/product/archived*
// ==/UserScript==
```

## Evaluation Precedence

1. If a script has at least one `@match` or `@include`, the URL must match **at least one** positive rule. (Scripts with neither default to matching all URLs.)
2. The URL must **not** match any `@exclude-match`, `@exclude`, or global **Blacklist** rule.
3. Per-script overrides in **Editor → Settings** can merge with or replace metadata rules.

## Global URL Blacklist

In **Dashboard → Settings → Blacklist**, add one match pattern per line to block **all** userscripts from running on sensitive URLs:

```text
*://accounts.google.com/*
https://*.bank.example/*
https://auth.example.com/login*
```

Blacklist patterns are appended to every script's effective `excludeMatch` list, enforced by both `reconcileScripts` and the extension popup.
