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
assert.equal(pages.length, 32, "Expected all content and store pages plus a 404");
const privatePages = new Set([
  "login/index.html",
  "signup/index.html",
  "cart/index.html",
  "checkout/index.html",
  "account/index.html",
  "orders/index.html",
  "orders/view/index.html",
  "products/item/index.html",
  "admin/index.html",
  "admin/login/index.html",
  "admin/orders/index.html",
  "admin/products/index.html",
  "admin/accounts/index.html",
  "admin/settings/index.html",
]);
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
    path === "404.html" || privatePages.has(path)
      ? html.includes("noindex")
      : !html.includes("noindex"),
    path +
      (privatePages.has(path) || path === "404.html"
        ? " needs noindex"
        : " blocks search engines with noindex"),
  );
  const canonical = /<link rel="canonical" href="([^"]+)"\s*\/?>/;
  if (path !== "404.html") {
    const base = (process.env.SITE_URL || "https://icovin.in").replace(
      /\/$/,
      "",
    );
    assert.equal(
      html.match(canonical)?.[1],
      base + page.pathname,
      path + " canonical URL",
    );
  }
  const references = Array.from(
    html.replace(canonical, "").matchAll(/ (?:href|src)="([^"]+)"/g),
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
    // Educational pages link out only to references in the source ledger.
    if (
      ["ingredients/index.html", "science/index.html"].includes(path) &&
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
