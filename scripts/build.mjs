import { build } from "esbuild";
import path from "node:path";

const root = process.cwd();

await build({
    entryPoints: [path.join(root, "src/docs-app.js")],
    outfile: path.join(root, "assets/docs-app.bundle.js"),
    bundle: true,
    format: "esm",
    platform: "browser",
    minify: true,
});

console.log("generated:", path.join(root, "assets/docs-app.bundle.js"));
