// Post-build script: reads dist/index.html to find the hashed CSS and font
// filenames, then appends Cloudflare Early Hints Link headers to dist/_headers.
// Cloudflare sends these as 103 Early Hints, so the browser starts fetching
// CSS and fonts BEFORE the HTML response body arrives.

import { readFileSync, appendFileSync } from "fs";

const html = readFileSync("dist/index.html", "utf8");

// Extract the hashed CSS filename
const cssMatch = html.match(/href="(\/_astro\/BaseLayout[^"]+\.css)"/);
// Extract the preloaded font filenames
const fontMatches = [...html.matchAll(/rel="preload"\s+href="(\/_astro\/[^"]+\.woff2)"/g)];

if (!cssMatch) {
  console.log("⚠ Could not find BaseLayout CSS in dist/index.html — skipping Early Hints");
  process.exit(0);
}

const lines = [
  "",
  "# Cloudflare 103 Early Hints — browser starts fetching these before HTML arrives",
  "/*",
];

lines.push(`  Link: <${cssMatch[1]}>; rel=preload; as=style`);

for (const m of fontMatches) {
  lines.push(`  Link: <${m[1]}>; rel=preload; as=font; type=font/woff2; crossorigin`);
}

appendFileSync("dist/_headers", lines.join("\n") + "\n");
console.log(`✓ Injected ${1 + fontMatches.length} Early Hint Link headers into dist/_headers`);
