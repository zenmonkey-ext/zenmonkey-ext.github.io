import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightTypeDoc, { typeDocSidebarGroup } from "starlight-typedoc";

export default defineConfig({
    site: "https://zenmonkey-ext.github.io",
    integrations: [
        starlight({
            title: "Zenmonkey",
            description: "Documentation and API reference for Zenmonkey Manifest V3 userscript manager.",
            logo: {
                src: "./src/assets/icon-128.png",
                alt: "Zenmonkey",
            },
            social: [
                { icon: "github", label: "GitHub", href: "https://github.com/zenmonkey-ext/zenmonkey" },
            ],
            customCss: ["./src/styles/custom.css"],
            plugins: [
                starlightTypeDoc({
                    entryPoints: ["./node_modules/@zenmonkey-ext/types/index.d.ts"],
                    tsconfig: "./tsconfig.types.json",
                    output: "types",
                    typeDoc: {
                        plugin: ["./src/typedoc-interface-summary.mjs"],
                        sourceLinkTemplate: "https://github.com/zenmonkey-ext/types/blob/main/index.d.ts#L{line}",
                    },
                    sidebar: {
                        label: "Types Reference",
                        collapsed: false,
                    },
                }),
            ],
            sidebar: [
                {
                    label: "Guide",
                    items: [
                        { label: "Getting Started", slug: "guide/getting-started" },
                        { label: "Metadata Block", slug: "guide/metadata" },
                        { label: "URL Matching & Blacklist", slug: "guide/matching" },
                        { label: "Template Placeholders", slug: "guide/templates" },
                        { label: "Settings & Permissions", slug: "guide/settings" },
                    ],
                },
                {
                    label: "API Reference",
                    items: [
                        { label: "GM_* & GM.* APIs", slug: "api/gm-apis" },
                        { label: "window.* & unsafeWindow", slug: "api/window-grants" },
                    ],
                },
                typeDocSidebarGroup,
            ],
        }),
    ],
});
