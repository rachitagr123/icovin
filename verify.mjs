// Run from the project directory after building or extracting the ZIP.
// No dev dependencies or listening server required.
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const files = readdirSync("out", { recursive: true });
const pages = files.filter(
  (path) =>
    path === "404.html" ||
    (path.endsWith("index.html") &&
      !path.startsWith("_") &&
      !path.startsWith("404/")),
);
assert.equal(pages.length, 17, "Expected all 16 content pages and a 404");
const ledger = readFileSync(new URL("./CONTENT.md", import.meta.url), "utf8");
let count = 0;
for (const path of pages) {
  const html = readFileSync(join("out", path), "utf8");
  const page = new URL(
    "/" + path.replace(/index\.html$/, ""),
    "http://127.0.0.1",
  );
  assert.equal(
    (html.match(/<h1[ >]/g) ?? []).length,
    1,
    path + " missing a unique heading",
  );
  assert(
    path === "404.html" || !html.includes("noindex"),
    path + " blocks search engines with noindex",
  );
  const references = Array.from(
    html.matchAll(/ (?:href|src)="([^"]+)"/g),
    (m) => m[1],
  );
  // Responsive artwork has multiple local candidates per image.
  for (const [, candidates] of html.matchAll(/ srcset="([^"]+)"/gi)) {
    for (const item of candidates.split(",")) {
      references.push(item.trim().split(/\s+/)[0]);
    }
  }
  for (const ref of references) {
    const url = new URL(ref, page);
    // The ingredient directory links out only to references in the source ledger.
    if (
      path === "ingredients/index.html" &&
      url.protocol === "https:" &&
      html.includes('<a href="' + ref + '"') &&
      ledger.includes("(" + ref + ")")
    )
      continue;
    assert.equal(url.origin, page.origin, "External link or asset " + ref);
    const target = join(
      "out",
      url.pathname,
      url.pathname.endsWith("/") ? "index.html" : "",
    );
    assert(existsSync(target), path + " refers to missing file " + target);
    if (url.hash) {
      const dest =
        url.pathname === page.pathname ? html : readFileSync(target, "utf8");
      assert(
        dest.includes('id="' + url.hash.slice(1) + '"'),
        path + " has a broken anchor " + ref,
      );
    }
    count++;
  }
}
console.log(
  "Verified " +
    pages.length +
    " pages and " +
    count +
    " local links and assets.",
);
