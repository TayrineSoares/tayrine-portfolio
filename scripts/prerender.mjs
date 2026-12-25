// Runs after `vite build`. Crawlers that don't execute JavaScript (like
// LinkedIn's link-preview bot) only ever see the raw HTML of the page they
// fetch, so the home page's title/description/canonical/OG tags being the
// only ones in the built index.html means every project link would preview
// as the home page. This script copies the already-built index.html shell
// once per project route, swapping only the <head> meta tags — the actual
// React bundle is untouched, so a real visitor gets the same interactive
// app as always; a crawler just sees the correct tags for that URL.

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { projectPages } from "../src/data/projectPages.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, "..", "dist");
const siteUrl = "https://tayrinesoares.com";

function withTag(html, { find, replace }) {
  const found = find instanceof RegExp ? find.test(html) : html.includes(find);
  if (!found) {
    throw new Error(`Prerender: expected to find this in dist/index.html but didn't:\n${find}`);
  }
  return html.replace(find, replace);
}

async function main() {
  const template = await readFile(join(distDir, "index.html"), "utf8");

  for (const project of projectPages) {
    const title = `${project.title} | Tayrine Soares`;
    const description = project.tagline;
    const url = `${siteUrl}/projects/${project.id}`;

    let html = template;
    html = withTag(html, {
      find: "<title>Tayrine Soares</title>",
      replace: `<title>${title}</title>`,
    });
    html = withTag(html, {
      find: /<meta name="description" content="[^"]*">/,
      replace: `<meta name="description" content="${description}">`,
    });
    html = withTag(html, {
      find: '<link rel="canonical" href="https://tayrinesoares.com/" />',
      replace: `<link rel="canonical" href="${url}" />`,
    });
    html = withTag(html, {
      find: '<meta property="og:url" content="https://www.tayrinesoares.com/">',
      replace: `<meta property="og:url" content="${url}">`,
    });
    html = withTag(html, {
      find: '<meta property="og:title" content="Tayrine Soares">',
      replace: `<meta property="og:title" content="${title}">`,
    });
    html = withTag(html, {
      find: /<meta property="og:description" content="[^"]*">/,
      replace: `<meta property="og:description" content="${description}">`,
    });
    html = withTag(html, {
      find: '<meta name="twitter:url" content="https://tayrinesoares.com/">',
      replace: `<meta name="twitter:url" content="${url}">`,
    });
    html = withTag(html, {
      find: '<meta name="twitter:title" content="Tayrine Soares">',
      replace: `<meta name="twitter:title" content="${title}">`,
    });
    html = withTag(html, {
      find: /<meta name="twitter:description" content="[^"]*">/,
      replace: `<meta name="twitter:description" content="${description}">`,
    });

    const outDir = join(distDir, "projects", project.id);
    await mkdir(outDir, { recursive: true });
    await writeFile(join(outDir, "index.html"), html);
    console.log(`prerendered /projects/${project.id}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
