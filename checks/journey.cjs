// Run against the static preview, with the same dependencies as checks/browser.cjs.
const { chromium, webkit } = require("playwright");
const assert = require("node:assert/strict");
const base = "http://127.0.0.1:" + (process.env.PORT || 4173);
const engine = process.env.BROWSER === "webkit" ? webkit : chromium;

async function run() {
  const b = await engine.launch({ executablePath: process.env.BROWSER_PATH });
  try {
    for (const width of [360, 1280]) {
      const p = await b.newPage({
        viewport: { width, height: 820 },
        reducedMotion: width === 360 ? "reduce" : "no-preference",
      });
      p.setDefaultTimeout(9000);
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("request", (r) => {
        if (r.method() !== "GET" || new URL(r.url()).origin !== base)
          errors.push(r.method() + " " + r.url());
      });
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text().slice(0, 180));
      });
      const go = async (url) => {
        await p.goto(base + url, { waitUntil: "networkidle" });
      };
      await go("/products/");
      await p.locator(".findTrigger").click();
      for (const [q, slug] of [
        ["energy strips", "sparkz"],
        ["eye care", "visionz"],
        ["caffiene strips", "sparkz"],
      ]) {
        await p.locator(".finder input").fill(q);
        assert.equal(
          await p.locator(".findList a").first().getAttribute("href"),
          "/products/" + slug + "/",
        );
      }
      await p.keyboard.press("Escape");
      await p
        .getByLabel("Browse by goal")
        .selectOption({ label: "Energy & focus" });
      await p.locator(".panoramaScenes[data-count='1'] .sceneLink").click();
      await p.waitForURL("**/products/sparkz/?filter=energy");
      await p.locator(".productTop .back").click();
      await p.waitForURL("**/products/?filter=energy");
      await p.locator(".panoramaScenes[data-count='1']").waitFor();
      assert.match(await p.locator(".sceneName").innerText(), /Sparkz/);
      await go("/compare/?left=wingz&right=twelvz#ingredients");
      const common = p.locator(".sharedNutrient");
      await common.waitFor();
      assert.match(await common.innerText(), /Vitamin B12/);
      assert.equal(await common.locator("a").count(), 2);
      await go("/products/wingz/?ingredient=iron#inside");
      assert.match(
        await p.locator(".briefSource").getAttribute("href"),
        /36293136/,
      );
      await go("/about/");
      await p.locator('.companyRecord a[href="/ingredients/"]').click();
      await p.waitForURL("**/ingredients/");
      const search = p.getByLabel("Find an ingredient or product");
      await search.fill("b12");
      const rows = p.locator(".guideEntries details");
      assert.equal(await rows.count(), 2);
      await search.fill("ab fortis");
      await rows.locator("summary").click();
      assert.match(await rows.innerText(), /AB-Fortis/);
      await p.locator(".guideReset").click();
      assert.equal(await rows.count(), 13);
      await search.fill("Visionz");
      assert.equal(await rows.count(), 3);
      await search.fill("nonsense");
      assert.equal(await rows.count(), 0);
      await p.getByRole("button", { name: "Show all ingredients" }).click();
      assert.equal(await rows.count(), 13);
      await p.locator("#iron summary").click();
      await p.locator("#iron a[href*='wingz']").click();
      await p.waitForURL("**/products/wingz/?ingredient=iron#inside");
      await p.locator("#ingredientBrief .briefSource").waitFor();
      assert.deepEqual(errors, []);
      await p.close();
      console.log(
        width,
        "search, filters, comparison, ingredient sources, guide filtering and navigation passed",
      );
    }
  } finally {
    await b.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
