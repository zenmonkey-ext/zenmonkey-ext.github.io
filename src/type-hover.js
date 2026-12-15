import { hoverTooltip } from "@codemirror/view";

const API_DOCS = {
    unsafeWindow: {
        sig: "const unsafeWindow: Window",
        grant: "@grant unsafeWindow",
        desc: "Direct reference to the page window (wrappedJSObject on Firefox when available).",
        docPath: "types/readme/",
    },
    GM_info: {
        sig: "const GM_info: ZMInfo",
        grant: "@grant GM_info (default)",
        desc: "Script metadata, extension version, browser platform info, and script options.",
        docPath: "types/interfaces/zminfo/",
    },
    "GM.info": {
        sig: "readonly GM.info: ZMInfo",
        grant: "@grant GM.info",
        desc: "Script metadata, extension version, browser platform info, and script options.",
        docPath: "types/interfaces/zminfo/",
    },
    GM: {
        sig: "const GM: ZMNamespace",
        grant: "@grant GM",
        desc: "Modern Promise-based GM.* API namespace.",
        docPath: "types/interfaces/zmnamespace/",
    },
    GM_log: {
        sig: "function GM_log(...args: unknown[]): void",
        grant: "@grant GM_log",
        desc: "Logs to console and forwards entries to Zenmonkey's Logs tab when enabled.",
        docPath: "types/interfaces/zmnamespace/#log",
    },
    "GM.log": {
        sig: "GM.log(...args: unknown[]): Promise<void>",
        grant: "@grant GM.log",
        desc: "Async equivalent of GM_log.",
        docPath: "types/interfaces/zmnamespace/#log",
    },
    GM_getValue: {
        sig: "function GM_getValue<T = unknown>(key: string, defaultValue?: T): T",
        grant: "@grant GM_getValue",
        desc: "Reads a persisted value from the script's local store.",
        docPath: "types/interfaces/zmnamespace/#getValue",
    },
    "GM.getValue": {
        sig: "GM.getValue<T = unknown>(key: string, defaultValue?: T): Promise<T>",
        grant: "@grant GM.getValue",
        desc: "Asynchronously reads a persisted value from the script's local store.",
        docPath: "types/interfaces/zmnamespace/#getValue",
    },
    GM_getValues: {
        sig: "function GM_getValues<T>(keysOrDefaults?: string[] | T): T",
        grant: "@grant GM_getValues",
        desc: "Reads multiple persisted values at once.",
        docPath: "types/interfaces/zmnamespace/#getValues",
    },
    "GM.getValues": {
        sig: "GM.getValues<T>(keysOrDefaults?: string[] | T): Promise<T>",
        grant: "@grant GM.getValues",
        desc: "Asynchronously reads multiple persisted values at once.",
        docPath: "types/interfaces/zmnamespace/#getValues",
    },
    GM_setValue: {
        sig: "function GM_setValue(key: string, value: unknown): void",
        grant: "@grant GM_setValue",
        desc: "Persists a JSON-serializable value for the current script.",
        docPath: "types/interfaces/zmnamespace/#setValue",
    },
    "GM.setValue": {
        sig: "GM.setValue(key: string, value: unknown): Promise<void>",
        grant: "@grant GM.setValue",
        desc: "Asynchronously persists a value for the current script.",
        docPath: "types/interfaces/zmnamespace/#setValue",
    },
    GM_setValues: {
        sig: "function GM_setValues(entries: Record<string, unknown>): void",
        grant: "@grant GM_setValues",
        desc: "Persists multiple key/value entries in a single write.",
        docPath: "types/interfaces/zmnamespace/#setValues",
    },
    "GM.setValues": {
        sig: "GM.setValues(entries: Record<string, unknown>): Promise<void>",
        grant: "@grant GM.setValues",
        desc: "Asynchronously persists multiple key/value entries.",
        docPath: "types/interfaces/zmnamespace/#setValues",
    },
    GM_deleteValue: {
        sig: "function GM_deleteValue(key: string): void",
        grant: "@grant GM_deleteValue",
        desc: "Deletes a stored key from the script's store.",
        docPath: "types/interfaces/zmnamespace/#deleteValue",
    },
    "GM.deleteValue": {
        sig: "GM.deleteValue(key: string): Promise<void>",
        grant: "@grant GM.deleteValue",
        desc: "Asynchronously deletes a stored key.",
        docPath: "types/interfaces/zmnamespace/#deleteValue",
    },
    GM_deleteValues: {
        sig: "function GM_deleteValues(keys: string[]): void",
        grant: "@grant GM_deleteValues",
        desc: "Deletes multiple stored keys.",
        docPath: "types/interfaces/zmnamespace/#deleteValues",
    },
    "GM.deleteValues": {
        sig: "GM.deleteValues(keys: string[]): Promise<void>",
        grant: "@grant GM.deleteValues",
        desc: "Asynchronously deletes multiple stored keys.",
        docPath: "types/interfaces/zmnamespace/#deleteValues",
    },
    GM_listValues: {
        sig: "function GM_listValues(): string[]",
        grant: "@grant GM_listValues",
        desc: "Returns all stored keys for the current script.",
        docPath: "types/interfaces/zmnamespace/#listValues",
    },
    "GM.listValues": {
        sig: "GM.listValues(): Promise<string[]>",
        grant: "@grant GM.listValues",
        desc: "Asynchronously returns all stored keys.",
        docPath: "types/interfaces/zmnamespace/#listValues",
    },
    GM_addValueChangeListener: {
        sig: "function GM_addValueChangeListener<T>(key: string, cb: ZMValueChangeCallback<T>): string",
        grant: "@grant GM_addValueChangeListener",
        desc: "Subscribes to local and cross-tab changes on a stored key.",
        docPath: "types/type-aliases/zmvaluechangecallback/",
    },
    "GM.addValueChangeListener": {
        sig: "GM.addValueChangeListener<T>(key: string, cb: ZMValueChangeCallback<T>): Promise<string>",
        grant: "@grant GM.addValueChangeListener",
        desc: "Asynchronously subscribes to value changes.",
        docPath: "types/type-aliases/zmvaluechangecallback/",
    },
    GM_removeValueChangeListener: {
        sig: "function GM_removeValueChangeListener(listenerId: string): void",
        grant: "@grant GM_removeValueChangeListener",
        desc: "Removes a value change listener by ID.",
        docPath: "types/interfaces/zmnamespace/#removeValueChangeListener",
    },
    "GM.removeValueChangeListener": {
        sig: "GM.removeValueChangeListener(listenerId: string): Promise<void>",
        grant: "@grant GM.removeValueChangeListener",
        desc: "Asynchronously removes a value change listener.",
        docPath: "types/interfaces/zmnamespace/#removeValueChangeListener",
    },
    GM_addStyle: {
        sig: "function GM_addStyle(css: string, options?: ZMStyleOptions): ZMStyleHandle",
        grant: "@grant GM_addStyle",
        desc: "Injects CSS into the page or via browser.scripting.insertCSS ({ origin: 'USER' | 'AUTHOR' }).",
        docPath: "types/interfaces/zmstyleoptions/",
    },
    "GM.addStyle": {
        sig: "GM.addStyle(css: string, options?: ZMStyleOptions): Promise<ZMStyleHandle>",
        grant: "@grant GM.addStyle",
        desc: "Asynchronously injects CSS and returns a { remove() } handle.",
        docPath: "types/interfaces/zmstylehandle/",
    },
    GM_addElement: {
        sig: "function GM_addElement(parentOrTag, tagOrAttrs?, attrs?): HTMLElement",
        grant: "@grant GM_addElement",
        desc: "Creates and appends a DOM element, bypassing page CSP when needed.",
        docPath: "types/interfaces/zmnamespace/#addElement",
    },
    "GM.addElement": {
        sig: "GM.addElement(parentOrTag, tagOrAttrs?, attrs?): Promise<HTMLElement>",
        grant: "@grant GM.addElement",
        desc: "Asynchronously creates and appends a DOM element.",
        docPath: "types/interfaces/zmnamespace/#addElement",
    },
    GM_openInTab: {
        sig: "function GM_openInTab(url: string, options?: ZMOpenInTabOptions | boolean): ZMOpenedTab",
        grant: "@grant GM_openInTab",
        desc: "Opens a URL in a new tab and returns a handle with close(), closed, and onclose.",
        docPath: "types/interfaces/zmopenintaboptions/",
    },
    "GM.openInTab": {
        sig: "GM.openInTab(url: string, options?: ZMOpenInTabOptions | boolean): Promise<ZMOpenedTab>",
        grant: "@grant GM.openInTab",
        desc: "Asynchronously opens a URL in a new tab.",
        docPath: "types/interfaces/zmopenedtab/",
    },
    GM_notification: {
        sig: "function GM_notification(textOrOptions: string | ZMNotificationOptions, title?, image?, onclick?): { remove(): void }",
        grant: "@grant GM_notification",
        desc: "Displays a desktop notification with optional onclick/ondone callbacks.",
        docPath: "types/interfaces/zmnotificationoptions/",
    },
    "GM.notification": {
        sig: "GM.notification(textOrOptions: string | ZMNotificationOptions, title?, image?, onclick?): Promise<{ remove(): void }>",
        grant: "@grant GM.notification",
        desc: "Asynchronously displays a desktop notification.",
        docPath: "types/interfaces/zmnotificationoptions/",
    },
    GM_setClipboard: {
        sig: "function GM_setClipboard(data: string, infoOrMimeType?: string | ZMClipboardOptions, cb?: () => void): void",
        grant: "@grant GM_setClipboard",
        desc: "Writes text or typed data to the clipboard and invokes onSuccess/onError/cb (no Promise returned).",
        docPath: "types/interfaces/zmclipboardoptions/",
    },
    "GM.setClipboard": {
        sig: "GM.setClipboard(data: string, infoOrMimeType?: string | ZMClipboardOptions, cb?: () => void): Promise<void>",
        grant: "@grant GM.setClipboard",
        desc: "Writes data to the clipboard and resolves when confirmed.",
        docPath: "types/interfaces/zmclipboardoptions/",
    },
    GM_xmlhttpRequest: {
        sig: "function GM_xmlhttpRequest<T = unknown>(details: ZMRequestDetails<T>): ZMRequestHandle",
        grant: "@grant GM_xmlhttpRequest",
        desc: "Performs a cross-origin HTTP request bypassing page CORS.",
        docPath: "types/interfaces/zmrequestdetails/",
    },
    "GM.xmlHttpRequest": {
        sig: "GM.xmlHttpRequest<T = unknown>(details: ZMRequestDetails<T>): ZMRequestHandle",
        grant: "@grant GM.xmlHttpRequest",
        desc: "Performs a cross-origin HTTP request bypassing page CORS.",
        docPath: "types/interfaces/zmrequestdetails/",
    },
    GM_download: {
        sig: "function GM_download(urlOrDetails: string | Blob | ZMDownloadDetails, name?: string): ZMRequestHandle",
        grant: "@grant GM_download",
        desc: "Downloads a URL or Blob using callbacks and returns { abort() } (use GM.download for a Promise).",
        docPath: "types/interfaces/zmdownloaddetails/",
    },
    "GM.download": {
        sig: "GM.download(urlOrDetails: string | Blob | ZMDownloadDetails, name?: string): ZMDownloadHandle",
        grant: "@grant GM.download",
        desc: "Downloads a URL or Blob with both abort() and Promise awaiting.",
        docPath: "types/interfaces/zmdownloaddetails/",
    },
    GM_cookie: {
        sig: "const GM_cookie: ZMCookieNamespace",
        grant: "@grant GM_cookie",
        desc: "Lists, sets, or deletes cookies (httpOnly controlled in Settings).",
        docPath: "types/interfaces/zmcookienamespace/",
    },
    "GM.cookie": {
        sig: "readonly GM.cookie: ZMCookieNamespace",
        grant: "@grant GM.cookie",
        desc: "Promise/callback cookie management API.",
        docPath: "types/interfaces/zmcookienamespace/",
    },
    GM_registerMenuCommand: {
        sig: "function GM_registerMenuCommand(title: string, onClick: (event?: Event) => void, options?: ZMMenuCommandOptions): string",
        grant: "@grant GM_registerMenuCommand",
        desc: "Registers an interactive command in the Zenmonkey popup menu.",
        docPath: "types/interfaces/zmmenucommandoptions/",
    },
    "GM.registerMenuCommand": {
        sig: "GM.registerMenuCommand(title: string, onClick: (event?: Event) => void, options?: ZMMenuCommandOptions): Promise<string>",
        grant: "@grant GM.registerMenuCommand",
        desc: "Asynchronously registers a popup menu command.",
        docPath: "types/interfaces/zmmenucommandoptions/",
    },
    GM_unregisterMenuCommand: {
        sig: "function GM_unregisterMenuCommand(idOrTitle: string): void",
        grant: "@grant GM_unregisterMenuCommand",
        desc: "Removes a registered popup menu command.",
        docPath: "types/interfaces/zmnamespace/#unregisterMenuCommand",
    },
    "GM.unregisterMenuCommand": {
        sig: "GM.unregisterMenuCommand(idOrTitle: string): Promise<void>",
        grant: "@grant GM.unregisterMenuCommand",
        desc: "Asynchronously removes a popup menu command.",
        docPath: "types/interfaces/zmnamespace/#unregisterMenuCommand",
    },
    GM_getResourceText: {
        sig: "function GM_getResourceText(name: string): string",
        grant: "@grant GM_getResourceText",
        desc: "Reads a pre-fetched @resource as decoded UTF-8 text.",
        docPath: "types/interfaces/zmnamespace/#getResourceText",
    },
    "GM.getResourceText": {
        sig: "GM.getResourceText(name: string): Promise<string>",
        grant: "@grant GM.getResourceText",
        desc: "Asynchronously reads a pre-fetched @resource as text.",
        docPath: "types/interfaces/zmnamespace/#getResourceText",
    },
    GM_getResourceURL: {
        sig: "function GM_getResourceURL(name: string, isBlobUrl?: boolean): string",
        grant: "@grant GM_getResourceURL",
        desc: "Returns a Data URL or Blob URL for a pre-fetched @resource.",
        docPath: "types/interfaces/zmnamespace/#getResourceURL",
    },
    "GM.getResourceURL": {
        sig: "GM.getResourceURL(name: string, isBlobUrl?: boolean): Promise<string>",
        grant: "@grant GM.getResourceURL",
        desc: "Asynchronously returns a Data URL or Blob URL for a @resource.",
        docPath: "types/interfaces/zmnamespace/#getResourceURL",
    },
    "window.close": {
        sig: "window.close(): void",
        grant: "@grant window.close",
        desc: "Closes the script's current tab via browser.tabs.remove.",
        docPath: "types/readme/",
    },
    "window.focus": {
        sig: "window.focus(): void",
        grant: "@grant window.focus",
        desc: "Activates the script's tab and focuses its browser window.",
        docPath: "types/readme/",
    },
    "window.onurlchange": {
        sig: "window.onurlchange?: ((info: { url: string }) => void) | null",
        grant: "@grant window.onurlchange",
        desc: "Initialized to null; fires on SPA, hashchange, popstate, and tab URL updates.",
        docPath: "types/interfaces/zmurlchangeevent/",
    },
};

const DIRECTIVE_DOCS = {
    "@name": { sig: "@name <string>", desc: "Script display name (supports @name:locale)." },
    "@namespace": { sig: "@namespace <uri>", desc: "Namespace URI paired with @name." },
    "@version": { sig: "@version <semver>", desc: "Script version used for update comparisons." },
    "@description": { sig: "@description <text>", desc: "Short description shown in Dashboard and Installer." },
    "@author": { sig: "@author <name>", desc: "Script author." },
    "@icon": { sig: "@icon <url|dataUri>", desc: "Icon URL or base64 Data URI." },
    "@match": { sig: "@match <pattern>", desc: "Match pattern (<scheme>://<host><path>, supports .tld)." },
    "@exclude-match": { sig: "@exclude-match <pattern>", desc: "Match pattern excluded from execution." },
    "@include": { sig: "@include <glob|/regex/>", desc: "Glob or regex URL inclusion rule." },
    "@exclude": { sig: "@exclude <glob|/regex/>", desc: "Glob or regex URL exclusion rule." },
    "@require": { sig: "@require <url>", desc: "External JavaScript library cached and prepended before execution." },
    "@resource": { sig: "@resource <name> <url>", desc: "Named asset pre-fetched for GM_getResourceText/URL." },
    "@run-at": { sig: "@run-at document-start | document-end | document-idle", desc: "Injection timing relative to DOM loading." },
    "@inject-into": { sig: "@inject-into page | auto | content | userscript", desc: "Execution world (MAIN vs USER_SCRIPT)." },
    "@noframes": { sig: "@noframes", desc: "Prevents running inside iframes." },
    "@grant": { sig: "@grant <API | none>", desc: "Declares required GM_* / GM.* / window.* APIs." },
    "@unwrap": { sig: "@unwrap", desc: "Injects script body without an inner closure wrapper." },
    "@top-level-await": { sig: "@top-level-await", desc: "Wraps script in an async closure for top-level await." },
    "@updateURL": { sig: "@updateURL <url>", desc: "Metadata URL checked for updates." },
    "@downloadURL": { sig: "@downloadURL <url>", desc: "Script source URL fetched during updates." },
    "@connect": { sig: "@connect <domain|*>", desc: "Declared target domain for XHR/download requests." },
};

function findTokenAt(lineText, col) {
    const tokenRegex = /@[\w-]+(?::[\w-]+)?|[\w$]+(?:\.[\w$]+)*/g;
    for (const match of lineText.matchAll(tokenRegex)) {
        const start = match.index;
        const end = start + match[0].length;
        if (col >= start && col <= end) {
            return { text: match[0], start, end };
        }
    }
    return undefined;
}

export function createTypeHoverTooltip(docsRoot = "./") {
    return hoverTooltip((view, pos) => {
        const line = view.state.doc.lineAt(pos);
        const col = pos - line.from;
        const token = findTokenAt(line.text, col);
        if (!token) return null;

        let entry = API_DOCS[token.text];
        if (!entry && token.text.startsWith("@")) {
            const baseTag = token.text.split(":")[0];
            entry = DIRECTIVE_DOCS[baseTag];
        }
        if (!entry) return null;

        return {
            pos: line.from + token.start,
            end: line.from + token.end,
            above: true,
            create() {
                const dom = document.createElement("div");
                dom.className = "cm-type-tooltip";

                const sig = document.createElement("pre");
                sig.className = "cm-type-sig";
                sig.textContent = entry.sig;
                dom.append(sig);

                if (entry.grant) {
                    const grant = document.createElement("div");
                    grant.className = "cm-type-grant";
                    grant.textContent = entry.grant;
                    dom.append(grant);
                }

                const desc = document.createElement("p");
                desc.className = "cm-type-desc";
                desc.textContent = entry.desc;
                dom.append(desc);

                if (entry.docPath) {
                    const link = document.createElement("a");
                    link.className = "cm-type-link";
                    link.href = `${docsRoot}${entry.docPath}`;
                    link.textContent = "Open in Types Reference →";
                    dom.append(link);
                }

                return { dom };
            },
        };
    }, { hoverTime: 180 });
}
