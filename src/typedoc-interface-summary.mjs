import { ReflectionKind } from "typedoc";
import { MarkdownPageEvent } from "typedoc-plugin-markdown";
import GithubSlugger from "github-slugger";

function escapeHtml(text) {
    return String(text)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
}

function buildTypeUrlMap(project) {
    const map = new Map();
    if (!project || !Array.isArray(project.children)) return map;
    for (const child of project.children) {
        if (child.kind === ReflectionKind.Interface) {
            map.set(child.name, `/types/interfaces/${child.name.toLowerCase()}/`);
        } else if (child.kind === ReflectionKind.TypeAlias) {
            map.set(child.name, `/types/type-aliases/${child.name.toLowerCase()}/`);
        }
    }
    return map;
}

function collectHeadingSlugs(markdown) {
    const slugger = new GithubSlugger();
    const map = new Map();
    for (const line of markdown.split(/\r?\n/)) {
        const match = /^#{2,4}\s+(.+)$/.exec(line);
        if (!match) continue;
        const rawHeading = match[1].trim();
        const slug = slugger.slug(rawHeading);
        if (line.startsWith("### ")) {
            const cleanName = rawHeading
                .replace(/^\\?"|\\?"$/g, "")
                .replace(/\?$/, "")
                .replaceAll("\\", "");
            if (!map.has(cleanName)) {
                map.set(cleanName, slug);
            }
        }
    }
    return map;
}

function formatTypeHtml(type, typeUrlMap) {
    if (!type) return "unknown";
    const text = type.toString();
    const escaped = escapeHtml(text);
    const names = [...typeUrlMap.keys()].toSorted((a, b) => b.length - a.length);
    if (names.length === 0) return escaped;
    const pattern = new RegExp(`\\b(${names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "g");
    return escaped.replace(pattern, (match) => {
        const href = typeUrlMap.get(match);
        return href ? `<a class="zm-ts-type" href="${href}">${match}</a>` : match;
    });
}

function formatTypeParams(typeParams) {
    if (!Array.isArray(typeParams) || typeParams.length === 0) return "";
    const parts = typeParams.map((tp) => {
        let s = escapeHtml(tp.name);
        if (tp.type) s += ` extends ${escapeHtml(tp.type.toString())}`;
        if (tp.default) s += ` = ${escapeHtml(tp.default.toString())}`;
        return s;
    });
    return `&lt;${parts.join(", ")}&gt;`;
}

function buildInterfaceOverview(model, markdown, typeUrlMap) {
    const props = (model.children || []).filter(
        (child) => child.kind === ReflectionKind.Property || child.kind === ReflectionKind.Method,
    );
    if (props.length === 0) return "";

    const headingSlugs = collectHeadingSlugs(markdown);
    const typeParams = formatTypeParams(model.typeParameters);
    const extended = Array.isArray(model.extendedTypes) && model.extendedTypes.length > 0
        ? ` <span class="zm-ts-kw">extends</span> ${model.extendedTypes.map((t) => formatTypeHtml(t, typeUrlMap)).join(", ")}`
        : "";

    const lines = [
        `<span class="zm-ts-kw">interface</span> <span class="zm-ts-name">${escapeHtml(model.name)}</span>${typeParams}${extended} {`,
    ];

    for (const prop of props) {
        const isReadonly = prop.flags?.isReadonly ? `<span class="zm-ts-kw">readonly</span> ` : "";
        const isOptional = prop.flags?.isOptional ? "?" : "";
        const displayName = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(prop.name) ? prop.name : `"${prop.name}"`;
        const cleanLookup = prop.name.replace(/^"|"$/g, "");
        const slug = headingSlugs.get(cleanLookup) || cleanLookup.toLowerCase();

        let typeHtml = "unknown";
        if (prop.signatures && prop.signatures.length > 0) {
            const sig = prop.signatures[0];
            const sigTypeParams = formatTypeParams(sig.typeParameters);
            const params = (sig.parameters || []).map((p) => {
                const pOpt = p.flags?.isOptional ? "?" : "";
                const rest = p.flags?.isRest ? "..." : "";
                return `${rest}${escapeHtml(p.name)}${pOpt}: ${formatTypeHtml(p.type, typeUrlMap)}`;
            }).join(", ");
            const ret = formatTypeHtml(sig.type, typeUrlMap);
            typeHtml = `${sigTypeParams}(${params}) =&gt; ${ret}`;
        } else {
            typeHtml = formatTypeHtml(prop.type, typeUrlMap);
        }

        lines.push(
            `    ${isReadonly}<a class="zm-ts-prop" href="#${slug}">${escapeHtml(displayName)}</a>${isOptional}: ${typeHtml};`,
        );
    }

    lines.push("}");

    return `<pre class="zm-ts-overview" aria-label="Interface signature"><code>${lines.join("\n")}</code></pre>\n\n`;
}

export function load(app) {
    let typeUrlMap = new Map();

    app.renderer.on(MarkdownPageEvent.BEGIN, (page) => {
        if (page.project && typeUrlMap.size === 0) {
            typeUrlMap = buildTypeUrlMap(page.project);
        }
    });

    app.renderer.on(MarkdownPageEvent.END, (page) => {
        if (!page.model || page.model.kind !== ReflectionKind.Interface || !page.contents) return;
        const overview = buildInterfaceOverview(page.model, page.contents, typeUrlMap);
        if (!overview) return;

        const target = page.contents.includes("\n## Properties\n")
            ? "\n## Properties\n"
            : page.contents.includes("\n## Methods\n")
                ? "\n## Methods\n"
                : null;

        if (target) {
            page.contents = page.contents.replace(target, `\n${overview}${target.trimStart()}`);
        }
    });
}
