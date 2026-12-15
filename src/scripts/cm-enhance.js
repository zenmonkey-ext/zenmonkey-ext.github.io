import { javascript } from "@codemirror/lang-javascript";
import { json } from "@codemirror/lang-json";
import { syntaxHighlighting } from "@codemirror/language";
import { EditorState } from "@codemirror/state";
import { EditorView, lineNumbers } from "@codemirror/view";
import { zenmonkeyHighlightStyle } from "../highlight-theme.js";
import { metablockHighlight } from "../metablock-highlight.js";
import { createTypeHoverTooltip } from "../type-hover.js";

const docsTheme = EditorView.theme({
    "&": {
        backgroundColor: "#141612",
        color: "#eceae2",
        fontFamily: "var(--sl-font-mono)",
        fontSize: "13px",
        lineHeight: "1.6",
    },
    ".cm-scroller": { overflow: "auto", fontFamily: "var(--sl-font-mono)" },
    ".cm-content": { padding: "12px 0" },
    ".cm-line": { padding: "0 16px 0 12px" },
    ".cm-gutters": {
        backgroundColor: "#11130f",
        color: "#7f8374",
        borderRight: "1px solid #2c2f27",
        paddingLeft: "4px",
        paddingRight: "4px",
        userSelect: "none",
    },
    ".cm-activeLine, .cm-activeLineGutter": { backgroundColor: "transparent" },
    "&.cm-focused": { outline: "none" },
}, { dark: true });

function extractPreCode(pre) {
    const codeEl = pre.querySelector("code");
    if (!codeEl) return pre.textContent ?? "";
    const lines = codeEl.querySelectorAll(".ec-line .code");
    if (lines.length > 0) {
        return [...lines].map((el) => (el.textContent ?? "").replace(/\r?\n$/, "")).join("\n");
    }
    return codeEl.textContent ?? "";
}

function mountCodeMirrorBlocks() {
    const hoverExt = createTypeHoverTooltip("/");
    const targets = document.querySelectorAll("pre[data-language='js'], pre[data-language='javascript'], pre[data-language='json'], .cm-demo");

    for (const pre of targets) {
        if (pre.dataset.cmMounted === "true") continue;
        const lang = (pre.dataset.language ?? pre.dataset.lang ?? "js").toLowerCase();
        const rawCode = extractPreCode(pre).replace(/^\n/, "").replace(/\n\s*$/, "");
        if (!rawCode.trim()) continue;

        pre.dataset.cmMounted = "true";
        const host = document.createElement("div");
        host.className = "zm-cm-host";

        const container = pre.closest(".expressive-code") ?? pre;
        const title = container.querySelector?.(".title")?.textContent?.trim()
            ?? pre.dataset.title
            ?? (lang === "json" ? "config.json" : "userscript.user.js");

        const card = document.createElement("div");
        card.className = "zm-cm-card not-content";

        const head = document.createElement("div");
        head.className = "zm-cm-head";

        const titleEl = document.createElement("span");
        titleEl.className = "zm-cm-title";
        titleEl.textContent = title;

        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "zm-cm-copy";
        copyBtn.textContent = "Copy";
        copyBtn.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(rawCode);
                copyBtn.textContent = "Copied";
                setTimeout(() => { copyBtn.textContent = "Copy"; }, 1500);
            } catch {
                copyBtn.textContent = "Failed";
            }
        });

        head.append(titleEl, copyBtn);
        card.append(head, host);
        container.replaceWith(card);

        const langExt = lang === "json" ? json() : javascript();
        const view = new EditorView({
            state: EditorState.create({
                doc: rawCode,
                extensions: [
                    EditorState.readOnly.of(true),
                    lineNumbers(),
                    langExt,
                    syntaxHighlighting(zenmonkeyHighlightStyle),
                    ...metablockHighlight,
                    hoverExt,
                    docsTheme,
                ],
            }),
            parent: host,
        });
        host.dataset.cmLines = String(view.state.doc.lines);
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountCodeMirrorBlocks, { once: true });
} else {
    mountCodeMirrorBlocks();
}

document.addEventListener("astro:page-load", mountCodeMirrorBlocks);
document.addEventListener("pageshow", mountCodeMirrorBlocks);
