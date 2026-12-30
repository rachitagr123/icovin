// Additional tests for the Icovin studio and the handoff to the collection.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = "http://127.0.0.1:" + (process.env.PORT || 4173);
async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.BROWSER_PATH,
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({ viewport: { width: 1015, height: 979 } });
    p.setDefaultTimeout(8500);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 130));
    });
    await p.addInitScript(() => {
      // Never write to the system clipboard during automated tests.
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async (text) => {
            window.copied = text;
          },
        },
      });
    });
    await p.goto(base + "/", { waitUntil: "networkidle" });
    await p.waitForSelector(".inMotion");
    const checkHero = async () => {
      assert.equal(
        await p.locator(".dayReason:visible").count(),
        0,
        "chapter text covered the opening boxes",
      );
    };
    await checkHero();
    const scroll = async (t) => {
      await p.evaluate((t) => {
        const reel = document.querySelector(".companyReel");
        window.scrollTo({
          top:
            scrollY +
            reel.getBoundingClientRect().top +
            ((reel.offsetHeight - innerHeight) * t) / 3.58,
          behavior: "instant",
        });
      }, t);
      await p.waitForTimeout(540);
    };
    assert.equal(
      await p.locator(".emergingFilm.hasFilm").count(),
      0,
      "home opened a WebGL context before the first chapter",
    );
    await scroll(2.12);
    await p.waitForSelector(".emergingFilm.hasFilm");
    for (const t of [
      2.69, 2.76, 2.83, 2.85, 2.94, 3.03, 3.32, 2.71, 1.56, 1.59, 1.08,
    ]) {
      await scroll(t);
      const chapters = await p
        .locator(".dayReason")
        .evaluateAll((nodes) =>
          nodes
            .filter(
              (n) =>
                getComputedStyle(n).visibility !== "hidden" &&
                Number(getComputedStyle(n).opacity) > 0.25,
            )
            .map((n) => n.closest(".dayChapter").id),
        );
      assert.deepEqual(
        chapters,
        [t < 1.57 ? "purpose" : t < 2.84 ? "format" : "ambition"],
        "caption overlap or gap at " + t,
      );
    }
    console.log(
      "Ivory renderer loaded on demand. Forward and reverse chapter captions passed.",
    );
    await scroll(0);
    for (const [width, height] of [
      [320, 568],
      [375, 812],
      [430, 932],
      [768, 1024],
      [1015, 979],
      [1440, 900],
      [1920, 1080],
    ]) {
      await p.setViewportSize({ width, height });
      await p.waitForTimeout(380);
      await checkHero();
      const metrics = await p.evaluate(() => {
        const items = [
          ...document.querySelectorAll(
            "header .wordmark,header .desktop,header .findTrigger,header > .outlineBtn,header .mobile",
          ),
        ]
          .map((i) => i.getBoundingClientRect())
          .filter((r) => r.width > 0);
        return {
          overflow: document.documentElement.scrollWidth > innerWidth + 1,
          collides: items.some(
            (r, i) =>
              r.x < 0 ||
              r.right > innerWidth ||
              (i !== 0 && items[i - 1].right > r.left + 1),
          ),
          visible:
            document.querySelector(".stripActions").getBoundingClientRect()
              .bottom <= innerHeight,
        };
      });
      assert.deepEqual(
        metrics,
        { overflow: false, collides: false, visible: true },
        "header or action fit at " + width + "px " + JSON.stringify(metrics),
      );
    }
    console.log("Header and actions fit at seven viewport sizes.");
    await p.setViewportSize({ width: 390, height: 844 });
    await p.waitForTimeout(450);
    const menu = p.getByRole("button", { name: "Menu", exact: true });
    await menu.click();
    await p.mouse.click(16, 743);
    assert.equal(await menu.getAttribute("aria-expanded"), "false");
    const box = p.locator('.boxPosition[data-slot="0"]');
    await box.focus();
    await box.press("ArrowLeft");
    await p.waitForFunction(
      () =>
        document.activeElement?.dataset.slot === "0" &&
        document.activeElement.getAttribute("href") === "/products/wingz/",
    );
    await p.reload({ waitUntil: "networkidle" });
    await p.waitForSelector(
      '.boxPosition[data-slot="0"][href="/products/wingz/"]',
    );
    await checkHero();
    await p.locator(".openOne").click();
    await p.waitForSelector('.opening[data-slug="wingz"]');
    assert.equal(
      await p.locator(".collection .compareShortcut").getAttribute("href"),
      "/compare/?left=wingz",
    );
    assert.equal(
      await p.locator(".pairChoice select").first().inputValue(),
      "3",
    );
    await p.getByLabel("Right strip", { exact: true }).selectOption("2");
    await p.locator(".pairStudy .btn").click();
    await p.waitForSelector(".duet .ingredientLink");
    assert.equal(
      await p.locator(".pairPicker select").first().inputValue(),
      "wingz",
    );
    assert.equal(
      await p.locator(".pairPicker select").last().inputValue(),
      "sparkz",
    );
    assert.match(await p.locator(".bothList").innerText(), /Vitamin B12/);
    await p.locator(".shareLink").click();
    assert.equal(
      await p.evaluate(() => window.copied),
      base + "/compare/?left=wingz&right=sparkz#ingredients",
    );
    await p.locator(".inspect").first().click();
    const view = p.locator(".viewer[open] .viewport");
    await view.dblclick();
    assert.equal(await view.getAttribute("data-zoom"), "2");
    await view.press("0");
    assert.equal(await view.getAttribute("data-zoom"), "1");
    await p.keyboard.press("Escape");
    console.log(
      "Carousel focus, reload, product handoff, comparison link and magnifier passed.",
    );
    await p.locator(".findTrigger").click();
    await p.locator(".finder input").fill("1500 mcg");
    assert.match(await p.locator(".findList a").first().innerText(), /Twelvz/);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
