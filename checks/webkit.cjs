// Run with the local preview server and Playwright WebKit.
const { webkit } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await webkit.launch({
    executablePath: process.env.WEBKIT_PATH || process.env.BROWSER_PATH,
  });
  try {
    console.log(b.version());
    const errors = [];
    for (const [width, height] of [
      [390, 844],
      [1280, 800],
    ]) {
      const p = await b.newPage({
        viewport: { width, height },
        isMobile: width < 400,
        hasTouch: width < 400,
        deviceScaleFactor: 1,
      });
      p.setDefaultTimeout(11000);
      p.on("pageerror", (e) => errors.push(e.message)).on("console", (m) => {
        if (m.type() === "error" && !m.text().includes("404"))
          errors.push(m.text().slice(0, 160));
      });
      const base = "http://127.0.0.1:" + (process.env.PORT || 4173) + "/";
      const ss = async (name, t = 620) => {
        await p.waitForTimeout(t);
        await p.screenshot({
          path: require("node:path").resolve(
            process.env.SCREENSHOT_DIR ||
              require("node:path").resolve(
                __dirname,
                "../outputs/screenshots/webkit/",
              ),
            name + "-" + width + ".jpg",
          ),
          quality: 92,
        });
      };
      const press = async (sel) => (width < 400 ? p.tap(sel) : p.click(sel));
      for (const route of [
        "",
        "experience",
        "products",
        "compare",
        "products/snooz",
        "products/visionz",
        "products/sparkz",
        "products/wingz",
        "products/twelvz",
        "how-strips-work",
        "about",
        "science",
        "ingredients",
        "faq",
        "contact",
        "terms",
        "privacy",
        "unknown",
      ]) {
        const res = await p.goto(base + route + (route ? "/" : ""));
        assert.equal(res.status(), route === "unknown" ? 404 : 200);
        await p.evaluate(() => document.fonts.ready);
        const scrollWidth = await p.evaluate(
          () => document.documentElement.scrollWidth,
        );
        if (scrollWidth > width + 1) errors.push([route, width, scrollWidth]);
        if (!route) {
          await ss("home", 1450);
          await press(".purposeLink");
          await ss("purpose", 1250);
          assert.equal(
            await p.locator(".dayPager [aria-current]").getAttribute("href"),
            "#purpose",
          );
          await press(".dayPager a:nth-child(2)");
          await ss("format", 1250);
          assert.equal(
            await p.locator(".dayPager [aria-current]").getAttribute("href"),
            "#format",
          );
        }
        if (route === "experience") {
          await ss("experience", 1950);
          console.log(
            width,
            await p.locator(".screen").getAttribute("class"),
            await p.locator(".rig").getAttribute("class"),
          );
          await press(".slideTools button:nth-child(2)");
          await ss("switch", 1150);
          await press(".unwrap");
          await ss("film", 1700);
          await press(".bypass");
          await ss("fan", 1310);
          assert(
            Math.abs(
              await p
                .locator(".collection")
                .evaluate((e) => e.getBoundingClientRect().top),
            ) < 3,
          );
        }
        if (route === "products") {
          await ss("gallery", 940);
          await press(".panoramaFilter button:nth-child(2)");
          await p.waitForFunction(
            () => document.querySelectorAll(".sceneLink").length === 4,
          );
          await press(".findTrigger");
          await p.locator(".finder input").fill("lutein");
          await press(".findList a");
          await p.waitForURL("**/products/visionz/?ingredient=lutein#inside");
          await ss("ingredient", 1400);
          assert.equal(
            await p.locator(".inside").getAttribute("data-layer"),
            "0",
          );
        }
        if (route === "compare") {
          await press(".compareModes button:nth-child(2)");
          await ss("compare", 960);
          await press(".inspect");
          await press('dialog[open] button[aria-label="Zoom in"]');
          await ss("zoom", 620);
          await press('dialog[open] button[aria-label="Close artwork"]');
          await press(".compareLinks a");
          await p.waitForURL("**/products/snooz/#label");
          await ss("label", 1150);
          assert(
            Math.abs(
              await p
                .locator("#label")
                .evaluate((e) => e.getBoundingClientRect().top),
            ) < 3,
          );
        }
        if (route === "about") {
          await press(".narrativeWords a");
          await press(".firstIdea a");
          await ss("sachets", 1100);
          await press(".principles details:last-of-type summary");
          await ss("label-example", 1200);
          assert.equal(
            await p.locator(".sampling").getAttribute("data-focus"),
            "2",
          );
        }
      }
      console.log(width, "finished", errors.slice(0, 5));
      await p.close();
    }
    assert.equal(errors.length, 0);
  } finally {
    await b.close();
  }
})();
