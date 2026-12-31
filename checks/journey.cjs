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
        .getByRole("button", { name: "Energy & focus", exact: true })
        .click();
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
      await p.locator('.ingredientRoutes a[href^="/ingredients/"]').click();
      await p.waitForURL("**/ingredients/?product=wingz#iron");
      await p
        .locator(".guidePackTitle h2")
        .filter({ hasText: "Wingz" })
        .waitFor();
      await p.locator("#iron[open] .guideBody").waitFor();
      assert.equal(await rows.count(), 4);
      await p
        .locator(".guideChoices button")
        .filter({ hasText: "Twelvz" })
        .click();
      assert.equal(await rows.count(), 1);
      await p.goBack();
      await p.locator("#iron[open]").waitFor();
      await go("/");
      await p.locator(".findTrigger").click();
      await p.locator(".finder input").fill("Wingz vs Twelvz");
      await p.locator(".finder input").press("Enter");
      await p.waitForURL("**/compare/?left=wingz&right=twelvz#ingredients");
      await p.getByRole("button", { name: "In both", exact: true }).click();
      assert.equal(await p.locator(".ingredientMatrix tbody tr").count(), 1);
      await p.getByRole("button", { name: "In one only" }).click();
      await p.reload();
      await p
        .locator('button[aria-pressed="true"]')
        .filter({ hasText: "In one only" })
        .waitFor();
      assert.equal(await p.locator(".ingredientMatrix tbody tr").count(), 3);
      if (width > 1050) {
        await go("/?product=wingz");
        await p.locator(".learnMenu>a").press("ArrowDown");
        await p.locator(".learnPanel a:focus").waitFor();
        await p.keyboard.press("Escape");
        assert.equal(
          await p.locator(".learnMenu button").getAttribute("aria-expanded"),
          "false",
        );
        await p.locator(".learnMenu button").click();
        await p.locator('#learnPanel a[href*="science"]').click();
        await p.waitForURL("**/science/?product=wingz");
        await p.locator(".sciReel.painted").waitFor();
        await p.locator(".sciSteps a").click();
        await p.locator("#pack h2").filter({ hasText: "Wingz" }).waitFor();
        await p.locator(".bridgeArt button:last-child").click();
        await p.locator("#pack h2").filter({ hasText: "Twelvz" }).waitFor();
        assert.equal(await p.locator(".bridgeList a").count(), 1);
        await p.locator(".bridgeList a").click();
        await p.waitForURL(
          "**/products/twelvz/?ingredient=methylcobalamin#inside",
        );
        await go("/how-strips-work/?product=sparkz");
        await p.locator(".instantSteps li:nth-child(2) button").click();
        await p.locator('.ritualScreen[data-step="1"]').waitFor();
        assert.match(
          await p.locator(".stepSachet img").getAttribute("src"),
          /sparkz/,
        );
      }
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
