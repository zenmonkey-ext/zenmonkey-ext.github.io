/**
 * Execution timing for a userscript (`@run-at`).
 * @since 1.0.0
 */
export type ZMScriptRunAt =
    | "document-start"
    | "document-end"
    | "document-idle";

/**
 * Execution world for a userscript (`@inject-into`).
 * @since 1.0.0
 */
export type ZMScriptInjectInto =
    | "page"
    | "auto"
    | "content"
    | "userscript";

/**
 * Download strategy configured for `GM_download`.
 * @since 1.0.0
 */
export type ZMDownloadMode = "browser" | "native";

/**
 * Browser and operating system environment metadata exposed via `GM_info.platform`.
 * @since 1.0.0
 */
export interface ZMPlatformInfo {
    /** CPU architecture reported by the browser (e.g. `"x86-64"`, `"arm64"`). @since 1.0.0 */
    arch: string;
    /** Browser name (e.g. `"Firefox"`, `"Chrome"`). @since 1.0.0 */
    browserName: string;
    /** Browser version string. @since 1.0.0 */
    browserVersion: string;
    /** Host operating system (e.g. `"win"`, `"mac"`, `"linux"`, `"android"`). @since 1.0.0 */
    os: string;
    /** Whether the browser is running on a mobile device. @since 1.0.0 */
    mobile?: boolean;
    /** Chromium User-Agent Client Hints brand/version list when available. @since 1.0.0 */
    fullVersionList?: Array<{ brand: string; version: string }>;
}

/**
 * Per-script rule overrides configured in the Zenmonkey editor.
 * @since 1.0.0
 */
export interface ZMScriptOptions {
    /** Whether automatic update checks are enabled for this script. @since 1.0.0 */
    check_for_updates: boolean;
    /** Overridden `@inject-into` world, or `null` to use the metadata header value. @since 1.0.0 */
    inject_into: ZMScriptInjectInto | null;
    /** Overridden `@noframes` flag, or `null` to use the metadata header value. @since 1.0.0 */
    noframes: boolean | null;
    /** Overridden `@run-at` timing, or `null` to use the metadata header value. @since 1.0.0 */
    run_at: ZMScriptRunAt | null;
    /** Custom URL matching overrides configured in the script's Settings tab. @since 1.0.0 */
    override: {
        merge_excludes: boolean;
        merge_includes: boolean;
        merge_matches: boolean;
        merge_exclude_matches: boolean;
        use_excludes: string[];
        use_includes: string[];
        use_matches: string[];
        use_exclude_matches: string[];
    };
}

/**
 * Parsed metadata of the running userscript (`GM_info.script`).
 * @since 1.0.0
 */
export interface ZMScriptMeta {
    /** Declared `@antifeature` tags. @since 1.0.0 */
    antifeature?: string[];
    /** Script author from `@author`. @since 1.0.0 */
    author?: string;
    /** Declared `@compatible` browser entries. @since 1.0.0 */
    compatible?: string[];
    /** Allowed `@connect` domains for `GM_xmlhttpRequest`. @since 1.0.0 */
    connect?: string[];
    /** Script description from `@description`. @since 1.0.0 */
    description: string;
    /** Direct script download URL from `@downloadURL`. @since 1.0.0 */
    downloadURL?: string;
    /** Active `@exclude-match` rules. @since 1.0.0 */
    excludeMatches: string[];
    /** Active `@exclude` rules. @since 1.0.0 */
    excludes: string[];
    /** Declared `@grant` permissions. @since 1.0.0 */
    grant: string[];
    /** Script homepage from `@homepage`. @since 1.0.0 */
    homepage?: string;
    /** Script homepage from `@homepageURL`. @since 1.0.0 */
    homepageURL?: string;
    /** Script icon URL or Data URI from `@icon`. @since 1.0.0 */
    icon?: string;
    /** Active `@include` rules. @since 1.0.0 */
    includes: string[];
    /** Active `@match` rules. @since 1.0.0 */
    matches: string[];
    /** Script display name from `@name`. @since 1.0.0 */
    name: string;
    /** Script namespace from `@namespace`. @since 1.0.0 */
    namespace: string;
    /** Whether `@noframes` prevents execution inside iframes. @since 1.0.0 */
    noframes: boolean;
    /** Per-script overrides saved in Zenmonkey. @since 1.0.0 */
    options: ZMScriptOptions;
    /** External script URLs from `@require`. @since 1.0.0 */
    require: string[];
    /** Map of `@resource` names to their declared URLs. @since 1.0.0 */
    resources: Record<string, string>;
    /** Effective execution timing (`document-start`, `document-end`, or `document-idle`). @since 1.0.0 */
    "run-at": ZMScriptRunAt;
    /** Support or issue tracker URL from `@supportURL`. @since 1.0.0 */
    supportURL?: string;
    /** Whether `@unwrap` disables the script wrapper closure. @since 1.0.0 */
    unwrap: boolean;
    /** Update metadata URL from `@updateURL`. @since 1.0.0 */
    updateURL?: string;
    /** Script version string from `@version`. @since 1.0.0 */
    version: string;
}

/**
 * Runtime and script metadata exposed via `GM_info` and `GM.info`.
 * @since 1.0.0
 */
export interface ZMInfo {
    /** Download mode configured in Zenmonkey Settings. @since 1.0.0 */
    downloadMode: ZMDownloadMode;
    /** Whether the current tab is in a private/incognito window. @since 1.0.0 */
    isIncognito: boolean;
    /** Browser and OS environment information. @since 1.0.0 */
    platform: ZMPlatformInfo;
    /** Parsed metadata for the running userscript. @since 1.0.0 */
    script: ZMScriptMeta;
    /** Always `"Zenmonkey"`. @since 1.0.0 */
    scriptHandler: "Zenmonkey";
    /** Raw `==UserScript==` header block text. @since 1.0.0 */
    scriptMetaStr: string;
    /** Effective URL used when checking for script updates. @since 1.0.0 */
    scriptUpdateURL?: string;
    /** Whether automatic update checks are active for this script. @since 1.0.0 */
    scriptWillUpdate: boolean;
    /** Browser `navigator.userAgent` string. @since 1.0.0 */
    userAgent: string;
    /** Structured `navigator.userAgentData` object when supported by the browser. @since 1.0.0 */
    userAgentData?: {
        brands: Array<{ brand: string; version: string }>;
        mobile: boolean;
        platform: string;
        getHighEntropyValues: (hints: string[]) => Promise<Record<string, unknown>>;
    };
    /** Unique identifier for this script instance. @since 1.0.0 */
    uuid: string;
    /** Installed Zenmonkey extension version. @since 1.0.0 */
    version: string;
}

/**
 * JSON-serializable value supported by `GM_getValue` / `GM_setValue`.
 * @since 1.0.0
 */
export type ZMValue = string | number | boolean | null | ZMValue[] | { [key: string]: ZMValue };

/**
 * Callback invoked when a stored value changes (`GM_addValueChangeListener`).
 * @since 1.0.0
 */
export type ZMValueChangeCallback<T = unknown> = (
    name: string,
    oldValue: T | undefined,
    newValue: T | undefined,
    remote: boolean,
) => void;

/**
 * Options for `GM_addStyle` and `GM.addStyle`.
 * @since 1.0.0
 */
export interface ZMStyleOptions {
    /** Inject via `browser.scripting.insertCSS` with `"USER"` or `"AUTHOR"` origin. @since 1.0.0 */
    origin?: "USER" | "AUTHOR";
}

/**
 * Handle returned by `GM_addStyle` / `GM.addStyle` to remove injected styles.
 * @since 1.0.0
 */
export interface ZMStyleHandle {
    /** Removes the injected `<style>` element or `scripting.insertCSS` stylesheet. @since 1.0.0 */
    remove: () => void | Promise<void>;
}

/**
 * Options for `GM_openInTab` and `GM.openInTab`.
 * @since 1.0.0
 */
export interface ZMOpenInTabOptions {
    /** Focus the newly opened tab (default `true`). @since 1.0.0 */
    active?: boolean;
    /** Insert the new tab next to the opener tab (default `true`). @since 1.0.0 */
    insert?: boolean;
    /** Pin the opened tab. @since 1.0.0 */
    pinned?: boolean;
    /** Firefox container index (`0` for the default container). @since 1.0.0 */
    container?: number;
}

/**
 * Control object returned by `GM_openInTab` and `GM.openInTab`.
 * @since 1.0.0
 */
export interface ZMOpenedTab {
    /** Whether the opened tab has been closed. @since 1.0.0 */
    closed: boolean;
    /** Closes the opened tab. @since 1.0.0 */
    close: () => void;
    /** Callback invoked when the opened tab is closed. @since 1.0.0 */
    onclose?: (() => void) | null;
}

/**
 * Options for `GM_notification` and `GM.notification`.
 * @since 1.0.0
 */
export interface ZMNotificationOptions {
    /** Body text displayed in the notification. @since 1.0.0 */
    text: string;
    /** Notification heading (defaults to the script name). @since 1.0.0 */
    title?: string;
    /** Icon URL or Data URI shown next to the notification. @since 1.0.0 */
    image?: string;
    /** Identifier used to replace an existing notification with the same tag. @since 1.0.0 */
    tag?: string;
    /** Request a silent notification without sound or vibration when supported. @since 1.0.0 */
    silent?: boolean;
    /** Auto-close timeout in milliseconds (`0` disables auto-close). @since 1.0.0 */
    zombieTimeout?: number;
    /** Fallback URL to open when the notification is clicked if `onclick` is not handled. @since 1.0.0 */
    zombieUrl?: string;
    /** Callback invoked when the user clicks the notification. @since 1.0.0 */
    onclick?: () => void;
    /** Callback invoked when the notification is closed or dismissed. @since 1.0.0 */
    ondone?: () => void;
}

/**
 * Options for `GM_registerMenuCommand` and `GM.registerMenuCommand`.
 * @since 1.0.0
 */
export interface ZMMenuCommandOptions {
    /** Stable command ID used to update an existing menu item in place. @since 1.0.0 */
    id?: string;
    /** Tooltip or descriptive title shown for the command. @since 1.0.0 */
    title?: string;
    /** Automatically close the popup after clicking the command (default `true`). @since 1.0.0 */
    autoClose?: boolean;
    /** Single-character keyboard shortcut hint for the command. @since 1.0.0 */
    accessKey?: string;
}

/**
 * Response object passed to `GM_xmlhttpRequest` callbacks.
 * @since 1.0.0
 */
export interface ZMRequestResponse<T = unknown> {
    /** Final URL after following any redirects. @since 1.0.0 */
    finalUrl: string;
    /** XHR-compatible readyState (`0`–`4`). @since 1.0.0 */
    readyState: number;
    /** HTTP status code (e.g. `200`, `404`). @since 1.0.0 */
    status: number;
    /** HTTP status reason phrase (e.g. `"OK"`). @since 1.0.0 */
    statusText: string;
    /** Raw CRLF-delimited response headers string. @since 1.0.0 */
    responseHeaders: string;
    /** Parsed response body according to `responseType`. @since 1.0.0 */
    response: T;
    /** Response body as a plain string when available. @since 1.0.0 */
    responseText: string;
    /** Parsed `Document` when `responseType` is `"document"`, otherwise `null`. @since 1.0.0 */
    responseXML: Document | null;
    /** Arbitrary `context` value copied from the request details. @since 1.0.0 */
    context?: unknown;
}

/**
 * Progress event object passed to `GM_xmlhttpRequest` and `GM_download`.
 * @since 1.0.0
 */
export interface ZMProgressResponse<T = unknown> extends ZMRequestResponse<T> {
    /** Whether `total` byte size is known from `Content-Length`. @since 1.0.0 */
    lengthComputable: boolean;
    /** Number of bytes transferred so far. @since 1.0.0 */
    loaded: number;
    /** Total bytes expected when `lengthComputable` is `true`. @since 1.0.0 */
    total: number;
}

/**
 * Request configuration for `GM_xmlhttpRequest` and `GM.xmlHttpRequest`.
 * @since 1.0.0
 */
export interface ZMRequestDetails<T = unknown> {
    /** Target URL for the HTTP request. @since 1.0.0 */
    url: string;
    /** HTTP method (defaults to `"GET"`). @since 1.0.0 */
    method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH" | "HEAD" | "OPTIONS" | string;
    /** Custom request headers map. @since 1.0.0 */
    headers?: Record<string, string>;
    /** Request payload body. @since 1.0.0 */
    data?: string | Blob | FormData | URLSearchParams | ArrayBuffer | ArrayBufferView;
    /** Username for HTTP Basic authentication. @since 1.0.0 */
    user?: string;
    /** Password for HTTP Basic authentication. @since 1.0.0 */
    password?: string;
    /** Request timeout in milliseconds. @since 1.0.0 */
    timeout?: number;
    /** Expected response body format. @since 1.0.0 */
    responseType?: "text" | "json" | "blob" | "arraybuffer" | "document";
    /** Override the response `Content-Type` MIME type before parsing. @since 1.0.0 */
    overrideMimeType?: string;
    /** Omit cookies and credentials from the request when `true`. @since 1.0.0 */
    anonymous?: boolean;
    /** Bypass browser cache (`Cache-Control: no-cache`) when `true`. @since 1.0.0 */
    nocache?: boolean;
    /** Arbitrary value forwarded back to response callbacks via `response.context`. @since 1.0.0 */
    context?: unknown;
    /** Invoked when the request completes successfully. @since 1.0.0 */
    onload?: (response: ZMRequestResponse<T>) => void;
    /** Invoked when the request fails due to a network or permission error. @since 1.0.0 */
    onerror?: (response: ZMRequestResponse<T>) => void;
    /** Invoked when the request is aborted via `handle.abort()`. @since 1.0.0 */
    onabort?: (response: ZMRequestResponse<T>) => void;
    /** Invoked when the request exceeds `timeout`. @since 1.0.0 */
    ontimeout?: (response: ZMRequestResponse<T>) => void;
    /** Invoked periodically as response bytes arrive. @since 1.0.0 */
    onprogress?: (response: ZMProgressResponse<T>) => void;
    /** Invoked when the request starts sending. @since 1.0.0 */
    onloadstart?: (response: ZMRequestResponse<T>) => void;
    /** Invoked after the request finishes (success, error, abort, or timeout). @since 1.0.0 */
    onloadend?: (response: ZMRequestResponse<T>) => void;
    /** Invoked whenever `readyState` changes. @since 1.0.0 */
    onreadystatechange?: (response: ZMRequestResponse<T>) => void;
}

/**
 * Control handle returned by `GM_xmlhttpRequest` and `GM_download`.
 * @since 1.0.0
 */
export interface ZMRequestHandle {
    /** Cancels the in-flight request or download. @since 1.0.0 */
    abort: () => void;
}

/**
 * Options for `GM_setClipboard` and `GM.setClipboard`.
 * @since 1.0.0
 */
export interface ZMClipboardOptions {
    /** Clipboard data type (`"text"` or `"html"`). @since 1.0.0 */
    type?: string;
    /** Explicit MIME type (e.g. `"text/plain"`, `"text/html"`). @since 1.0.0 */
    mimetype?: string;
    /** Callback invoked after `GM_setClipboard` succeeds. @since 1.0.0 */
    onSuccess?: () => void;
    /** Callback invoked if `GM_setClipboard` fails. @since 1.0.0 */
    onError?: (error: Error) => void;
}

/**
 * Options for `GM_download` and `GM.download`.
 * @since 1.0.0
 */
export interface ZMDownloadDetails {
    /** Remote URL or local `Blob` to download. @since 1.0.0 */
    url: string | Blob;
    /** Destination filename (relative to the browser's Downloads directory). @since 1.0.0 */
    name: string;
    /** Custom HTTP headers for URL downloads (ignored for `Blob` inputs). @since 1.0.0 */
    headers?: Record<string, string>;
    /** Prompt the user with a Save As dialog (desktop browsers; omitted on Firefox Android). @since 1.0.0 */
    saveAs?: boolean;
    /** Download timeout in milliseconds. @since 1.0.0 */
    timeout?: number;
    /** Behavior when a file with the same name already exists. @since 1.0.0 */
    conflictAction?: "uniquify" | "overwrite" | "prompt";
    /** Invoked when the download finishes. @since 1.0.0 */
    onload?: (response?: ZMRequestResponse) => void;
    /** Invoked when the download fails. @since 1.0.0 */
    onerror?: (error: { error?: string; statusText?: string; details?: unknown }) => void;
    /** Invoked with byte transfer progress updates. @since 1.0.0 */
    onprogress?: (progress: ZMProgressResponse) => void;
    /** Invoked when the download exceeds `timeout`. @since 1.0.0 */
    ontimeout?: () => void;
    /** Invoked when the download is cancelled via `abort()`. @since 1.0.0 */
    onabort?: () => void;
}

/**
 * Handle returned by `GM_download` and `GM.download`, supporting both `abort()` and `Promise` awaiting.
 * @since 1.0.0
 */
export interface ZMDownloadHandle extends ZMRequestHandle, PromiseLike<ZMRequestResponse | void> {}

/**
 * Cookie representation returned by `GM_cookie.list`.
 * @since 1.0.0
 */
export interface ZMCookie {
    /** Cookie domain. @since 1.0.0 */
    domain: string;
    /** Unix timestamp in seconds when the cookie expires (omitted for session cookies). @since 1.0.0 */
    expirationDate?: number;
    /** Whether the cookie applies only to the exact host. @since 1.0.0 */
    hostOnly: boolean;
    /** Whether the cookie is restricted from page `document.cookie`. @since 1.0.0 */
    httpOnly: boolean;
    /** Cookie name. @since 1.0.0 */
    name: string;
    /** Cookie URL path. @since 1.0.0 */
    path: string;
    /** Cookie `SameSite` policy. @since 1.0.0 */
    sameSite: "no_restriction" | "lax" | "strict" | "unspecified";
    /** Whether the cookie requires HTTPS. @since 1.0.0 */
    secure: boolean;
    /** Whether the cookie is a session cookie. @since 1.0.0 */
    session: boolean;
    /** Browser cookie store ID (e.g. container store). @since 1.0.0 */
    storeId: string;
    /** Cookie value. @since 1.0.0 */
    value: string;
}

/**
 * Filter criteria for `GM_cookie.list`.
 * @since 1.0.0
 */
export interface ZMCookieListDetails {
    /** Filter cookies matching this URL (defaults to the current page URL). @since 1.0.0 */
    url?: string;
    /** Filter cookies by domain. @since 1.0.0 */
    domain?: string;
    /** Filter cookies by exact name. @since 1.0.0 */
    name?: string;
    /** Filter cookies by path. @since 1.0.0 */
    path?: string;
    /** Filter by `secure` flag. @since 1.0.0 */
    secure?: boolean;
    /** Filter by `session` flag. @since 1.0.0 */
    session?: boolean;
    /** Filter by browser cookie store ID. @since 1.0.0 */
    storeId?: string;
}

/**
 * Parameters for `GM_cookie.set`.
 * @since 1.0.0
 */
export interface ZMCookieSetDetails {
    /** Target URL associated with the cookie (defaults to the current page URL). @since 1.0.0 */
    url?: string;
    /** Cookie name. @since 1.0.0 */
    name: string;
    /** Cookie value. @since 1.0.0 */
    value: string;
    /** Cookie domain. @since 1.0.0 */
    domain?: string;
    /** Cookie path (defaults to `"/"`). @since 1.0.0 */
    path?: string;
    /** Restrict cookie to HTTPS when `true`. @since 1.0.0 */
    secure?: boolean;
    /** Mark cookie as `HttpOnly` (requires enabling HttpOnly cookies in Zenmonkey Settings). @since 1.0.0 */
    httpOnly?: boolean;
    /** Cookie `SameSite` attribute. @since 1.0.0 */
    sameSite?: "no_restriction" | "lax" | "strict" | "unspecified";
    /** Expiration time as a Unix timestamp in seconds. @since 1.0.0 */
    expirationDate?: number;
    /** Target cookie store ID. @since 1.0.0 */
    storeId?: string;
}

/**
 * Parameters for `GM_cookie.delete`.
 * @since 1.0.0
 */
export interface ZMCookieDeleteDetails {
    /** URL of the cookie to delete (defaults to the current page URL). @since 1.0.0 */
    url?: string;
    /** Name of the cookie to delete. @since 1.0.0 */
    name: string;
    /** Target cookie store ID. @since 1.0.0 */
    storeId?: string;
}

/**
 * Cookie API exposed on `GM_cookie` and `GM.cookie`.
 * @since 1.0.0
 */
export interface ZMCookieNamespace {
    /** Lists cookies matching `details` (resolves a `Promise` or invokes `callback`). @since 1.0.0 */
    list: (details?: ZMCookieListDetails, callback?: (cookies: ZMCookie[], error?: string) => void) => Promise<ZMCookie[]>;
    /** Sets or updates a cookie (resolves a `Promise` or invokes `callback`). @since 1.0.0 */
    set: (details: ZMCookieSetDetails, callback?: (error?: string) => void) => Promise<void>;
    /** Deletes a cookie by name and URL (resolves a `Promise` or invokes `callback`). @since 1.0.0 */
    delete: (details: ZMCookieDeleteDetails, callback?: (error?: string) => void) => Promise<void>;
}

/**
 * Event payload dispatched when `@grant window.onurlchange` is active.
 * @since 1.0.0
 */
export interface ZMUrlChangeEvent extends Event {
    /** New page URL after SPA/history navigation. @since 1.0.0 */
    url: string;
}

/**
 * Modern Promise-based `GM.*` API namespace (`@grant GM` or individual `GM.<method>`).
 * @since 1.0.0
 */
export interface ZMNamespace {
    /** Script and runtime metadata (`GM.info`). @since 1.0.0 */
    readonly info: ZMInfo;
    /** Cookie management namespace (`GM.cookie`). @since 1.0.0 */
    readonly cookie: ZMCookieNamespace;
    /** Logs messages to console and the Zenmonkey Logs tab. @since 1.0.0 */
    log: (...args: unknown[]) => Promise<void>;
    /** Reads a stored value for the current script. @since 1.0.0 */
    getValue: <T = unknown>(key: string, defaultValue?: T) => Promise<T>;
    /** Reads multiple stored values for the current script. @since 1.0.0 */
    getValues: <T extends Record<string, unknown> = Record<string, unknown>>(keysOrDefaults?: string[] | T) => Promise<T>;
    /** Saves a JSON-serializable value for the current script. @since 1.0.0 */
    setValue: (key: string, value: unknown) => Promise<void>;
    /** Saves multiple key/value pairs in one call. @since 1.0.0 */
    setValues: (entries: Record<string, unknown>) => Promise<void>;
    /** Deletes a stored value by key. @since 1.0.0 */
    deleteValue: (key: string) => Promise<void>;
    /** Deletes multiple stored values by key. @since 1.0.0 */
    deleteValues: (keys: string[]) => Promise<void>;
    /** Lists all stored keys for the current script. @since 1.0.0 */
    listValues: () => Promise<string[]>;
    /** Subscribes to changes on a stored key and returns a listener ID. @since 1.0.0 */
    addValueChangeListener: <T = unknown>(key: string, callback: ZMValueChangeCallback<T>) => Promise<string>;
    /** Unsubscribes a value change listener by ID. @since 1.0.0 */
    removeValueChangeListener: (listenerId: string) => Promise<void>;
    /** Creates and appends a DOM element, bypassing page CSP when needed. @since 1.0.0 */
    addElement: <K extends keyof HTMLElementTagNameMap>(
        parentOrTag: Element | K | string,
        tagOrAttributes?: K | string | Record<string, unknown>,
        attributes?: Record<string, unknown>,
    ) => Promise<HTMLElement>;
    /** Injects CSS into the page or via `browser.scripting.insertCSS`. @since 1.0.0 */
    addStyle: (css: string, options?: ZMStyleOptions) => Promise<ZMStyleHandle>;
    /** Opens a URL in a new tab and returns a control handle. @since 1.0.0 */
    openInTab: (url: string, options?: ZMOpenInTabOptions | boolean) => Promise<ZMOpenedTab>;
    /** Registers or dynamically updates a command in the Zenmonkey popup menu. @since 1.0.0 */
    registerMenuCommand: (title: string, onClick?: (event?: Event) => void, options?: ZMMenuCommandOptions) => Promise<string>;
    /** Unregisters a popup menu command by ID or title. @since 1.0.0 */
    unregisterMenuCommand: (idOrTitle: string) => Promise<void>;
    /** Reads a pre-fetched `@resource` as decoded text. @since 1.0.0 */
    getResourceText: (name: string) => Promise<string>;
    /** Gets a Data URL or Blob URL for a pre-fetched `@resource`. @since 1.0.0 */
    getResourceURL: (name: string, isBlobUrl?: boolean) => Promise<string>;
    /** Displays a desktop notification. @since 1.0.0 */
    notification: (
        textOrOptions: string | ZMNotificationOptions,
        title?: string,
        image?: string,
        onclick?: () => void,
    ) => Promise<{ remove: () => void }>;
    /** Writes text or typed data to the clipboard and resolves when complete. @since 1.0.0 */
    setClipboard: (data: string, infoOrMimeType?: string | ZMClipboardOptions, cb?: () => void) => Promise<void>;
    /** Performs a cross-origin HTTP request. @since 1.0.0 */
    xmlHttpRequest: <T = unknown>(details: ZMRequestDetails<T>) => ZMRequestHandle;
    /** Downloads a URL or `Blob` to the user's Downloads folder. @since 1.0.0 */
    download: (urlOrDetails: string | Blob | ZMDownloadDetails, name?: string) => ZMDownloadHandle;
}

declare global {
    /** Direct reference to the page `window` (`wrappedJSObject` on Firefox). @since 1.0.0 */
    const unsafeWindow: Window;

    /** Script metadata and Zenmonkey environment information. @since 1.0.0 */
    const GM_info: ZMInfo;

    /** Promise-based `GM.*` API namespace. @since 1.0.0 */
    const GM: ZMNamespace;

    /** Cookie management API (`@grant GM_cookie`). @since 1.0.0 */
    const GM_cookie: ZMCookieNamespace;

    /** Log messages to console and Zenmonkey's Logs viewer when enabled. @since 1.0.0 */
    function GM_log(...args: unknown[]): void;

    /** Read a persisted value for the current script. @since 1.0.0 */
    function GM_getValue<T = unknown>(key: string, defaultValue?: T): T;

    /** Read multiple persisted values for the current script. @since 1.0.0 */
    function GM_getValues<T extends Record<string, unknown> = Record<string, unknown>>(keysOrDefaults?: string[] | T): T;

    /** Persist a value for the current script. @since 1.0.0 */
    function GM_setValue(key: string, value: unknown): void;

    /** Persist multiple key/value pairs for the current script. @since 1.0.0 */
    function GM_setValues(entries: Record<string, unknown>): void;

    /** Delete a persisted value by key. @since 1.0.0 */
    function GM_deleteValue(key: string): void;

    /** Delete multiple persisted values by key. @since 1.0.0 */
    function GM_deleteValues(keys: string[]): void;

    /** List all stored keys for the current script. @since 1.0.0 */
    function GM_listValues(): string[];

    /** Subscribe to changes on a stored key and return a listener ID. @since 1.0.0 */
    function GM_addValueChangeListener<T = unknown>(key: string, callback: ZMValueChangeCallback<T>): string;

    /** Unsubscribe a value change listener by ID. @since 1.0.0 */
    function GM_removeValueChangeListener(listenerId: string): void;

    /** Inject CSS into the page or via `browser.scripting.insertCSS`. @since 1.0.0 */
    function GM_addStyle(css: string, options?: ZMStyleOptions): ZMStyleHandle;

    /** Create and append a DOM element, bypassing page CSP when needed. @since 1.0.0 */
    function GM_addElement<K extends keyof HTMLElementTagNameMap>(
        parentOrTag: Element | K | string,
        tagOrAttributes?: K | string | Record<string, unknown>,
        attributes?: Record<string, unknown>,
    ): HTMLElement;

    /** Open a URL in a new tab and return a control handle. @since 1.0.0 */
    function GM_openInTab(url: string, options?: ZMOpenInTabOptions | boolean): ZMOpenedTab;

    /** Display a desktop notification. @since 1.0.0 */
    function GM_notification(
        textOrOptions: string | ZMNotificationOptions,
        title?: string,
        image?: string,
        onclick?: () => void,
    ): { remove: () => void };

    /** Write text or typed data to the clipboard (uses callbacks; use `GM.setClipboard` for a Promise). @since 1.0.0 */
    function GM_setClipboard(data: string, infoOrMimeType?: string | ZMClipboardOptions, cb?: () => void): void;

    /** Perform a cross-origin HTTP request. @since 1.0.0 */
    function GM_xmlhttpRequest<T = unknown>(details: ZMRequestDetails<T>): ZMRequestHandle;

    /** Download a URL or `Blob` to the user's Downloads folder (uses callbacks; use `GM.download` for a Promise). @since 1.0.0 */
    function GM_download(urlOrDetails: string | Blob | ZMDownloadDetails, name?: string): ZMRequestHandle;

    /** Register or dynamically update a command in the Zenmonkey popup menu. @since 1.0.0 */
    function GM_registerMenuCommand(
        title: string,
        onClick?: (event?: Event) => void,
        options?: ZMMenuCommandOptions,
    ): string;

    /** Unregister a popup menu command by ID or title. @since 1.0.0 */
    function GM_unregisterMenuCommand(idOrTitle: string): void;

    /** Read a pre-fetched `@resource` as decoded text. @since 1.0.0 */
    function GM_getResourceText(name: string): string;

    /** Get a Data URL or Blob URL for a pre-fetched `@resource`. @since 1.0.0 */
    function GM_getResourceURL(name: string, isBlobUrl?: boolean): string;

    interface Window {
        /** Assigned or initialized to `null` when `@grant window.onurlchange` is active. @since 1.0.0 */
        onurlchange?: ((info: { url: string }) => void) | null;
        addEventListener(
            type: "urlchange",
            listener: (event: ZMUrlChangeEvent) => void,
            options?: boolean | AddEventListenerOptions,
        ): void;
    }
}
