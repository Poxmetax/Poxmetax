import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, "..", "..");
const readmePath = resolve(repoRoot, "README.md");
const distDir = resolve(here, "dist");

marked.setOptions({ gfm: true });

const markdown = readFileSync(readmePath, "utf8");
const body = marked.parse(markdown);
const css = readFileSync(
  resolve(here, "node_modules", "github-markdown-css", "github-markdown.css"),
  "utf8",
);

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Poxmetax profile preview</title>
    <style>
${css}
      body {
        box-sizing: border-box;
        margin: 0 auto;
        max-width: 980px;
        padding: 45px;
      }
      @media (max-width: 767px) {
        body { padding: 15px; }
      }
    </style>
  </head>
  <body class="markdown-body">
${body}
  </body>
</html>
`;

mkdirSync(distDir, { recursive: true });
writeFileSync(resolve(distDir, "index.html"), html);
console.log(`Rendered ${readmePath} -> ${resolve(distDir, "index.html")}`);
