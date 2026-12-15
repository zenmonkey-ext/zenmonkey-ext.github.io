---
title: URL Matching & Blacklist
description: Control which sites your scripts run on with @match, @include, exclusions, and the global blacklist.
---

## Match Patterns (`@match` / `@exclude-match`)

Match patterns use the format `<scheme>://<host><path>`. Zenmonkey also supports `http*` and `.tld`.

| Pattern | Matches |
| :--- | :--- |
| `<all_urls>` | All `http`, `https`, `file`, and `ftp` URLs. |
| `https://example.com/*` | Exact host on HTTPS, any path. |
| `*://*.example.com/*` | Both `http` and `https` on `example.com` and all subdomains. |
| `http*://news.ycombinator.com/item*` | Both HTTP and HTTPS where the path starts with `/item`. |
| `https://google.tld/search*` | Any valid public suffix such as `google.com` or `google.com.br`. |
| `file:///path/to/*.html` | Local HTML files. |

## `@include` and `@exclude`

`@include` and `@exclude` accept case-insensitive globs (`*`) or regular expressions wrapped in slashes (`/pattern/`). Both also support `.tld`.

```js title="matching-rules.user.js"
// ==UserScript==
// @name         Flexible Matcher
// @match        *://*.example.com/*
// @exclude-match https://auth.example.com/*
// @include      /^https:\/\/shop\.example\.tld\/product\/\d+/
// @exclude      *://shop.example.tld/product/archived*
// ==/UserScript==
```

## How Rules Are Evaluated

1. If a script defines at least one `@match` or `@include`, the URL must match at least one of them. Scripts with neither run on all supported URLs.
2. Any matching `@exclude-match`, `@exclude`, or global **Blacklist** pattern stops the script from running.
3. You can override or add rules per script from **Dashboard → Script → Settings** without editing the script source.

## Global Blacklist

In **Dashboard → Settings → Blacklist**, enter one match pattern per line to block all scripts on sensitive sites:

```text
*://accounts.google.com/*
https://*.bank.example/*
https://auth.example.com/login*
```

Blocked sites do not run any userscript, and matching scripts are also hidden from the popup on those pages.
