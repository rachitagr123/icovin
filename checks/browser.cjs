// Optional browser QA for the exported site. Start npm run preview first.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const base = "http://127.0.0.1:" + (process.env.PORT || 4173);
const output =
  process.env.SCREENSHOT_DIR ||
  path.resolve(__dirname, "../outputs/screenshots");
const products = ["snooz", "visionz", "sparkz", "wingz", "twelvz"];
const routes = [
  "",
  "experience",
  "products",
  "compare",
  ...products.map((p) => "products/" + p),
  "how-strips-work",
  "about",
  "science",
  "ingredients",
  "faq",
  "privacy",
  "terms",
  "contact",
  "unknown",
];
const errors = [];
const go = (p, route) => p.goto(base + "/" + route + (route ? "/" : ""));
async function scroll(p, selector, offset = 0) {
  await p.locator(selector).evaluate((el, dy) => {
    scrollTo({
      top: el.getBoundingClientRect().top + scrollY - dy,
      behavior: "instant",
    });
  }, offset);
  await p.waitForTimeout(525); // Allow the scroll-linked easing to settle.
}

// Sample actual composited pixels across the join. The median ignores fine
// filaments and individual motes, while catching a full-width change of theme.
async function checkJoin(p, selector, width, height) {
  await scroll(p, selector, height / 2);
  const png = await p.screenshot({
    path: path.join(
      output,
      "chapters",
      selector.slice(1) + "-join-" + width + ".png",
    ),
  });
  const delta = await p.evaluate(
    async ({ bytes, selector }) => {
      const image = new Image();
      image.src = "data:image/png;base64," + bytes;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(image, 0, 0);
      const y = Math.round(
        document.querySelector(selector).getBoundingClientRect().top,
      );
      const row = (y) => ctx.getImageData(0, y, image.width, 1).data;
      const a = row(y - 3),
        b = row(y + 3),
        diff = [];
      for (let i = 0; i < a.length; i += 4)
        diff.push(
          Math.max(...[0, 1, 2].map((c) => Math.abs(a[i + c] - b[i + c]))),
        );
      diff.sort((a, b) => a - b);
      return diff[Math.floor(diff.length / 2)];
    },
    { bytes: png.toString("base64"), selector },
  );
  console.log(width, selector, "median maximum RGB channel change", delta);
  assert(delta <= 10, "Broad colour jump at " + selector + " on " + width);
}

async function company(p, reduced, scripted = true) {
  assert.match(
    await p.locator("#companyTitle").textContent(),
    /Nutrition\s+in a strip/i,
  );
  assert.equal(
    await p.locator(".stripActions .btn").getAttribute("href"),
    "/products/",
  );
  assert.equal(
    await p.locator(".openOne").getAttribute("href"),
    "/experience/?product=visionz",
  );
  assert.equal(
    await p.locator("header .wordmark img").getAttribute("src"),
    "/images/studio/icovin.webp",
  );
  assert.equal(await p.locator(".homeJump").innerText(), "Home");
  assert.equal(await p.locator(".dayChapter").count(), 3);
  assert.equal(await p.locator(".formulaOptions button").count(), 5);
  assert.equal(await p.locator(".boxPosition").count(), 5);
  for (const slug of products) {
    const link = "/products/" + slug + "/";
    const box = p.locator('.boxPosition[href="' + link + '"]');
    await box.locator(".cartonFace img").evaluate((img) => img.decode());
    assert.equal(
      await p
        .locator(
          '.formulaOptions button img[src="/images/thumbnails/' +
            slug +
            '.webp"]',
        )
        .count(),
      1,
    );
  }
  const current = p.locator('.boxPosition[data-slot="0"]');
  await current.click({ trial: true });
  if (reduced) {
    assert.equal(await p.locator(".inMotion").count(), 0);
    assert.equal(await p.locator(".dayChapter[inert]").count(), 0);
  } else {
    await p.locator(".companyReel.inMotion").waitFor();
    const next = p.getByRole("button", { name: "Next box" });
    await next.click();
    await p
      .locator('.boxPosition[data-slot="0"][href="/products/snooz/"]')
      .waitFor();
    assert.equal(
      await p.locator(".packNotes a").first().getAttribute("href"),
      "/products/snooz/?ingredient=melatonin#inside",
    );
    assert.equal(
      await p.locator(".openOne").getAttribute("href"),
      "/experience/?product=snooz",
    );
    assert.equal(
      await p.locator("#ambition .studioLink").getAttribute("href"),
      "/compare/?left=snooz#ingredients",
    );
    await next.press("ArrowLeft");
    await p
      .locator('.boxPosition[data-slot="0"][href="/products/visionz/"]')
      .waitFor();
    for (const [id, selector] of [
      ["purpose", ".purposeLink"],
      ["format", ".dayPager a:nth-child(2)"],
      ["ambition", ".dayPager a:last-child"],
      ["purpose", ".dayPager a:first-child"],
    ]) {
      await p.locator(selector).click();
      await p.waitForFunction((id) => {
        const panel = document.getElementById(id);
        return (
          !panel.inert &&
          getComputedStyle(panel.querySelector(".dayReason")).visibility ===
            "visible" &&
          +getComputedStyle(panel.querySelector(".dayReason")).opacity > 0.99
        );
      }, id);
      await p.waitForTimeout(420);
      assert.deepEqual(
        await p.locator(".dayChapter .dayReason").evaluateAll((nodes) =>
          nodes
            .filter((n) => {
              const style = getComputedStyle(n);
              return style.visibility === "visible" && +style.opacity > 0.02;
            })
            .map((n) => n.closest("section").id),
        ),
        [id],
      );
      assert.equal(
        await p.locator(".dayPager [aria-current]").getAttribute("href"),
        "#" + id,
      );
      const bounds = await p.locator("#" + id + " .studioLink").boundingBox();
      assert(
        bounds.y + bounds.height <
          (await p.locator(".dayPager").boundingBox()).y,
        "chapter action obscured",
      );
      if (id === "purpose") {
        const visible = await current.evaluate(
          (el) =>
            el.querySelector(".foilOut").getBoundingClientRect().top <
            el.querySelector(".cartonFace").getBoundingClientRect().top - 10,
        );
        assert(visible, "sachet did not clear the carton");
      }
      if (id === "format")
        await p.locator(".cutBody").evaluate((i) => i.decode());
      if (id === "ambition") {
        const first = p.locator(".packNotes a").first();
        await first.click();
        await p
          .locator("#chapterBrief")
          .filter({ hasText: "macula" })
          .waitFor();
        assert.equal(await first.getAttribute("aria-expanded"), "true");
        assert.equal(
          await p.locator(".chapterProduct").getAttribute("href"),
          "/products/visionz/",
        );
        await first.click();
      }
    }
  }
  await scroll(p, ".companyClose");
  await p
    .locator(".formulaOptions img")
    .first()
    .evaluate((i) => i.decode());
  if (!scripted) {
    for (const slug of products)
      assert(
        await p
          .locator('.fallbackGoals a[href="/products/' + slug + '/"]')
          .isVisible(),
      );
  } else
    for (const slug of [...products, "visionz"]) {
      const option = p
        .locator(".formulaOptions button")
        .filter({
          has: p.locator('img[src="/images/thumbnails/' + slug + '.webp"]'),
        });
      await option.click();
      await p
        .locator('.formulaCaption h3 a[href="/products/' + slug + '/"]')
        .waitFor();
      await p.locator(".stillCarton").evaluate((img) => img.decode());
      assert(
        await p
          .locator(".stillCarton")
          .evaluate((img) => img.getBoundingClientRect().width > 40),
        "collapsed preview for " + slug,
      );
      assert.equal(await option.getAttribute("aria-pressed"), "true");
      assert.equal(
        await p.locator(".formulaCaption>a").getAttribute("href"),
        "/ingredients/?product=" + slug,
      );
      assert.equal(
        await p.locator(".openOne").getAttribute("href"),
        "/experience/?product=" + slug,
      );
    }
  await p.locator(".formulaQuestions summary").first().click();
  assert.equal(await p.locator(".formulaIndex a:visible").count(), 15);
  await p.locator(".formulaQuestions summary").first().click();
  await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await p.waitForFunction(() => !document.querySelector(".companyHero").inert);
  await current.click({ trial: true });
}

async function experience(p, width, height, reduced) {
  const hero = p.locator(".slideTools button");
  const name = p.locator(".current");
  const pack = p.locator(".packLink");
  const selection = async (slug) => {
    for (const el of [name, pack])
      assert.equal(await el.getAttribute("href"), "/products/" + slug + "/");
  };
  if (await p.locator(".mobile button").isVisible()) {
    const button = p.locator(".mobile button");
    await button.click();
    assert(await p.locator(".mobile nav").isVisible());
    await p.keyboard.press("Escape");
    assert.equal(await p.locator(".mobile nav").count(), 0);
    assert(await button.evaluate((el) => el.matches(":focus")));
  }
  assert.equal(await hero.count(), 5);
  await hero.nth(1).click();
  await selection("visionz");
  await hero.nth(1).press("ArrowLeft");
  assert(await hero.first().evaluate((el) => el.matches(":focus")));
  await selection("snooz");
  assert.equal(await p.locator(".productIndex a").count(), 5);
  const atCollection = () =>
    p.waitForFunction(
      () =>
        Math.abs(
          document.querySelector(".collection").getBoundingClientRect().top,
        ) < 2,
    );
  if (reduced) {
    assert.equal(
      await p.locator(".screen").evaluate((e) => getComputedStyle(e).position),
      "relative",
    );
    assert(!(await p.locator(".unwrap").isVisible()));
  } else {
    await p.locator(".screen.webgl .foilReady").waitFor();
    const unwrap = p.locator(".unwrap");
    await unwrap.focus();
    await p.evaluate(() =>
      scrollTo({
        top:
          (document.querySelector(".opening").offsetHeight - innerHeight) *
          0.16,
        behavior: "instant",
      }),
    );
    await p.waitForFunction(() => document.querySelector(".statement").inert);
    assert(
      !(await unwrap.evaluate((el) => {
        el.focus({ preventScroll: true });
        return el.matches(":focus");
      })),
    );
    await scroll(p, ".opening");
    await unwrap.press("Enter");
    await p.waitForFunction(
      () =>
        Number(getComputedStyle(document.querySelector(".passage")).opacity) >
        0.95,
    );
    await p.keyboard.press("Tab");
    assert(await p.locator(".bypass").evaluate((el) => el.matches(":focus")));
    await p.keyboard.press("Enter");
    await atCollection();
    await scroll(p, ".opening");
  }
  await p.locator(".shopLink").click();
  await atCollection();
  for (const slug of [...products.slice(1), products[0]]) {
    await p.locator(".galleryNav button").last().click();
    await selection(slug);
  }
  await name.press("ArrowRight");
  assert(
    await name.evaluate((e) => e.matches(":focus")),
    "Focus lost on product switch",
  );
  await selection("visionz");
  await name.press("ArrowLeft");
  await p.locator(".galleryNav button").first().press("ArrowLeft");
  await selection("twelvz");
  await p.waitForTimeout(900);
  const box = await p.locator(".spread").boundingBox();
  const y = box.y + box.height / 2;
  await p.mouse.move(width * 0.59, y);
  await p.mouse.down();
  await p.mouse.move(width * 0.25, y, { steps: 12 });
  await p.mouse.up();
  await selection("snooz");
  await checkJoin(p, ".collection", width, height);
  await checkJoin(p, ".ritual", width, height);
  await scroll(p, ".ritual");
  for (const stage of [1, 2, 0]) {
    await p.locator('[data-stage="' + stage + '"]').click();
    assert.equal(
      await p.locator(".ritualScreen").getAttribute("data-step"),
      String(stage),
    );
  }
  await scroll(p, ".pairStudy");
  assert.equal(
    await p
      .locator(
        '.portraits,[src*="/scene/open.webp"],[src*="/scene/closed.webp"],.ritual img[src*=step0],.ritual img[src*=step1]',
      )
      .count(),
    0,
  );
  const left = p.getByLabel("Left strip", { exact: true });
  const right = p.getByLabel("Right strip", { exact: true });
  await right.selectOption("3");
  await left.selectOption("2");
  assert.equal(
    await p.locator(".pairStudy .btn").getAttribute("href"),
    "/compare/?left=sparkz&right=wingz#ingredients",
  );
  assert.equal(
    await right.locator("option:disabled").getAttribute("value"),
    "2",
  );
  assert.equal(
    await p.locator(".pairPack").first().getAttribute("href"),
    "/products/sparkz/",
  );
  await p.locator(".labelIndex summary").first().press("Enter");
  assert(
    await p
      .locator(".labelIndex details")
      .first()
      .evaluate((d) => d.open),
  );
  await scroll(p, ".collection");
  await p.locator(".productIndex a").nth(1).click();
  await p.waitForURL("**/products/visionz/");
  assert.equal(
    await p.locator(".invitation a").getAttribute("href"),
    "/compare/?left=visionz#ingredients",
  );
  await p.locator("main a[href='/contact/?product=visionz']").first().click();
  await p.waitForURL("**/contact/?product=visionz");
  await p.waitForFunction(
    () => document.querySelector("select")?.value === "Visionz",
  );
  await p.getByLabel("Your name").fill("Test");
  await p.locator("textarea").fill("My enquiry");
  await p.locator("form button[type=submit]").click();
  assert.match(await p.locator(".draft").innerText(), /Visionz\s+My enquiry/);
  assert.match(await p.locator("#messageCount").innerText(), /10 \//);
  await p.getByRole("button", { name: "Edit message" }).click();
  assert(
    await p.locator("textarea").evaluate((el) => el === document.activeElement),
  );
  await p.locator("textarea").fill("Changed");
  assert.equal(await p.locator(".draft").count(), 0);
}

async function discovery(p) {
  const open = p.getByRole("button", { name: "Search Icovin" });
  const field = p.locator(".finder input");
  await open.click();
  await field.fill("xyzxyz");
  assert.equal(await p.locator(".findList a").count(), 0);
  await p.getByRole("button", { name: "Clear search" }).click();
  assert(await field.evaluate((e) => e === document.activeElement));
  await p.keyboard.press("Escape");
  assert(await open.evaluate((e) => e === document.activeElement));
  await p.keyboard.press("Control+k");
  await field.fill("vitamin b12");
  assert.equal(await p.locator(".findList a[href*='ingredient=']").count(), 3);
  await p.getByRole("button", { name: "Clear search" }).click();
  assert.equal(await field.inputValue(), "");
  await field.fill("L theanine");
  await field.press("Enter");
  await p.waitForURL("**/products/snooz/?ingredient=l-theanine#inside");
  await p.waitForFunction(
    () => document.querySelector(".inside")?.dataset.layer === "1",
  );
  const layers = p.locator(".layerButton");
  assert.equal(await layers.nth(1).getAttribute("aria-pressed"), "true");
  const brief = p.locator("#ingredientBrief");
  assert.match(await brief.innerText(), /amino acid/);
  await layers.nth(2).press("Enter");
  assert.equal(await p.locator(".inside").getAttribute("data-layer"), "2");
  assert.match(await brief.innerText(), /chamomile/i);
  await layers.nth(2).press("Enter");
  assert.equal(await p.locator(".inside").getAttribute("data-layer"), "-1");
  assert(!p.url().includes("ingredient="));
  await p.locator(".stratum label").first().click();
  assert.match(await brief.innerText(), /hormone/);
  await p.keyboard.press("Control+k");
  await field.fill("look up");
  await field.press("ArrowDown");
  await p.keyboard.press("Enter");
  await p.waitForURL("**/faq/#guide");
  await p.waitForFunction(() => document.querySelector("#guide")?.open);
  await p.keyboard.press("Control+k");
  await field.fill("How do I compare");
  await field.press("Enter");
  await p.waitForFunction(() => document.querySelector("#ingredients")?.open);
  await p.locator("#ingredients a").click();
  await p.waitForURL("**/compare/#ingredients");
  await p.waitForFunction(
    () => document.querySelectorAll(".duet .ingredientLink").length === 6,
  );
  await p.getByRole("link", { name: "Astaxanthin" }).click();
  await p.waitForURL("**/products/visionz/?ingredient=astaxanthin#inside");
  await p.waitForSelector('.layerButton[aria-pressed="true"]');
  assert.match(await brief.innerText(), /algae/);
}

async function visit(browser, width, height, reduced = false) {
  const p = await browser.newPage({
    viewport: { width, height },
    reducedMotion: reduced ? "reduce" : "no-preference",
  });
  p.setDefaultTimeout(13000);
  p.on("pageerror", (e) => errors.push(p.url() + " " + e.message));
  p.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("404"))
      errors.push(p.url() + " " + m.text().slice(0, 220));
  });
  p.on("request", (r) => {
    if (!r.url().startsWith(base + "/") || r.method() !== "GET")
      errors.push("Unexpected " + r.url());
  });
  p.on("response", (r) => {
    if (r.status() >= 400 && r.url() !== base + "/unknown/")
      errors.push(r.status() + " " + r.url());
  });
  try {
    for (const route of routes) {
      const res = await go(p, route);
      assert.equal(res.status(), route === "unknown" ? 404 : 200);
      const capture = !route || route === "products/snooz";
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(capture ? 1850 : 250);
      const data = await p.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        title: document.title,
        headings: document.querySelectorAll("h1").length,
        broken: [...document.images]
          .filter((i) => i.complete && !i.naturalWidth)
          .map((i) => i.src),
      }));
      assert(data.width <= width, "Overflow on " + route + " at " + width);
      assert(data.title);
      assert.equal(data.headings, 1);
      assert.deepEqual(data.broken, []);
      if (capture)
        await p.screenshot({
          path: path.join(
            output,
            (route ? "snooz" : "home") + "-" + width + ".png",
          ),
        });
      assert.equal(
        await p.locator("header .homeJump:visible").getAttribute("href"),
        "/",
      );
      assert.equal(
        await p.locator("header .wordmark").getAttribute("href"),
        "/",
      );
      assert.equal(
        await p
          .locator("link[rel=icon][type='image/svg+xml']")
          .getAttribute("href"),
        "/images/studio/icovin-mark.svg",
      );
      assert.equal(await p.locator("link[rel=apple-touch-icon]").count(), 1);
      if (route !== "unknown")
        assert.equal(
          await p.locator("meta[property='og:title']").getAttribute("content"),
          data.title,
        );
      if (!route) await company(p, reduced);
      if (route === "experience") await experience(p, width, height, reduced);
      if (route.startsWith("products/")) {
        const stacked = await p
          .locator(".productTop .tilt")
          .evaluate(
            (tilt) =>
              getComputedStyle(tilt).transformStyle === "flat" &&
              Number(
                getComputedStyle(tilt.querySelector(".looseStrip")).zIndex,
              ) >
                Number(
                  getComputedStyle(tilt.querySelector(".detailObject")).zIndex,
                ),
          );
        assert(stacked, "Loose strip must stay in front of " + route);
      }
      if (route === "products") {
        const choices = p.locator(".panoramaFilter button");
        for (const [i, n] of [
          [1, 4],
          [2, 1],
          [0, 5],
        ]) {
          await choices.nth(i).click();
          await p.waitForFunction(
            (count) => document.querySelectorAll(".sceneLink").length === count,
            n,
          );
        }
        // Rapid keyboard changes can cancel the preceding filter snapshot.
        for (let i = 0; i < 12; i++)
          await choices.nth((i + 1) % 3).press("Enter");
        await p.waitForFunction(
          () => document.querySelectorAll(".sceneLink").length === 5,
        );
        await discovery(p);
      }
      if (route === "science") {
        await p.waitForSelector(".sciReel.painted");
        assert.equal(await p.locator(".sciSources a").count(), 3);
        if (reduced || height < 650 || width < 350) {
          assert.equal(await p.locator(".sciSteps:visible").count(), 0);
          assert.equal(await p.locator(".sciChapter:visible").count(), 3);
        } else {
          const stages = p.locator(".sciSteps button");
          for (const stage of [1, 2, 0]) {
            await stages.nth(stage).click();
            await p.waitForSelector('.sciReel[data-stage="' + stage + '"]');
            await p.waitForTimeout(650);
            assert.equal(
              await stages.nth(stage).getAttribute("aria-current"),
              "step",
            );
            assert.equal(await p.locator(".sciChapter.isCurrent").count(), 1);
            assert(
              await p
                .locator(".sciSteps")
                .evaluate(
                  (el) => el.getBoundingClientRect().bottom <= innerHeight + 1,
                ),
            );
          }
        }
      }
      if (route === "about") {
        assert.equal(await p.locator(".emblems").count(), 0);
        assert.equal(await p.locator(".paperLayer").count(), 10);
        const reasons = p.locator(".principles summary");
        for (const n of [1, 2]) {
          await reasons.nth(n).click();
          await p.waitForSelector('.sampling[data-focus="' + n + '"]');
          assert.equal(await p.locator(".principles details[open]").count(), 1);
        }
        await p.locator(".principles .inspect").click();
        assert(await p.locator("dialog[open]").isVisible());
        await p.keyboard.press("Escape");
      }
      if (route === "compare") {
        const modes = p.locator(".compareModes button");
        await modes.nth(1).click();
        assert.equal(await p.locator(".duet .ingredientLink").count(), 6);
        await p.getByLabel("Second strip").selectOption("twelvz");
        assert.match(await p.locator(".duet").innerText(), /1,500 mcg/);
        await p.getByLabel("First strip").selectOption("wingz");
        assert.equal(await p.locator(".duet .ingredientLink").count(), 5);
        await p.reload();
        await p.waitForFunction(
          () => document.querySelector(".pairPicker select")?.value === "wingz",
        );
        await p.getByLabel("First strip").selectOption("snooz");
        await p.getByLabel("Second strip").selectOption("visionz");
        await p.locator(".inspect").first().click();
        await p.getByRole("button", { name: "Zoom in" }).click();
        assert.equal(
          await p.locator("dialog[open] .viewport").getAttribute("data-zoom"),
          "1.5",
        );
        await p.keyboard.press("Escape");
        assert.equal(await p.locator("dialog[open]").count(), 0);
        await modes.last().click();
        assert.match(await p.locator(".duet").innerText(), /FSSAI/);
        await p.locator(".compareLinks a").first().click();
        await p.waitForURL("**/products/snooz/#label");
        await p.waitForFunction(
          () =>
            Math.abs(
              document.querySelector("#label").getBoundingClientRect().top,
            ) < 3,
        );
      }
      if (route === "faq") {
        await p.locator("summary").first().press("Enter");
        assert(
          await p
            .locator("details")
            .first()
            .evaluate((d) => d.open),
        );
      }
      if (route === "contact")
        assert.equal(await p.locator("select").inputValue(), "General enquiry");
    }
    console.log(
      width,
      "passed",
      routes.length,
      "routes",
      reduced ? "reduced motion" : "full motion",
    );
  } finally {
    await p.close();
  }
}

async function fallbacks(browser) {
  const p = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 360, height: 800 },
  });
  await go(p, "");
  await company(p, true, false);
  await go(p, "experience");
  assert(await p.locator(".shopLink").isVisible());
  assert.equal(await p.locator(".productIndex a").count(), 5);
  await go(p, "compare");
  assert.equal(await p.locator(".duet dl").count(), 4);
  await go(p, "contact");
  assert(await p.locator("textarea").isDisabled());
  await p.close();
  const q = await browser.newPage({
    viewport: { width: 360, height: 800 },
    hasTouch: true,
  });
  await q.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type.includes("webgl") ? null : get.call(this, type, ...args);
    };
  });
  await go(q, "experience");
  await q.waitForFunction(() => document.querySelector(".bypass").inert);
  await q.locator(".unwrap").tap();
  await q.waitForFunction(
    () =>
      Number(getComputedStyle(document.querySelector(".passage")).opacity) >
      0.95,
  );
  assert(await q.locator(".filmFallback").isVisible());
  assert.equal(await q.locator(".screen.webgl, .foilReady").count(), 0);
  await q.locator(".homeJump").tap();
  await q.waitForURL(base + "/");
  await q.locator(".stripActions .btn").tap();
  await q.waitForURL(base + "/products/");
  assert.equal(await q.locator(".sceneLink").count(), 5);
  await q.locator("header .wordmark").tap();
  await q.waitForURL(base + "/");
  await q.locator(".openOne").tap();
  await q.waitForURL(base + "/experience/?product=visionz");
  await q.waitForSelector('.opening[data-slug="visionz"]');
  await q.locator("header .wordmark").tap();
  await q.waitForURL(base + "/");
  await q.locator(".inMotion").waitFor();
  await q.goto(base + "/#products");
  await q.waitForURL(base + "/experience/#products");
  await q.waitForFunction(
    () =>
      Math.abs(
        document.querySelector("#products").getBoundingClientRect().top,
      ) < 2,
  );
  await q.close();
  console.log("Static HTML and touch fallback passed");
}

async function smallScreens(browser) {
  const p = await browser.newPage({ hasTouch: true });
  for (const [width, height] of [
    [320, 568],
    [568, 320],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await go(p, "experience");
    await p.waitForFunction(() => document.querySelector(".bypass").inert);
    await p.evaluate(() => document.fonts.ready);
    for (const selector of [".unwrap", ".shopLink", ".slideTools"]) {
      const box = await p.locator(selector).boundingBox();
      assert(
        box.x >= 0 &&
          box.y >= 0 &&
          box.x + box.width <= width &&
          box.y + box.height <= height,
        selector + " clipped on " + width + "x" + height,
      );
    }
  }
  await p.close();
  console.log("Small phone and landscape controls passed");
}

async function accessibility(browser) {
  const p = await browser.newPage({ reducedMotion: "reduce" });
  for (const route of [...routes, "search"]) {
    await go(p, route === "search" ? "products" : route);
    await p.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
    if (route === "search") await p.locator(".findTrigger").click();
    const issues = await p.evaluate(async () => {
      const { violations } = await axe.run({
        runOnly: ["wcag2a", "wcag2aa", "wcag21aa"],
      });
      return violations.map((v) => [
        v.id,
        v.nodes.map((n) => n.target).slice(0, 5),
        v.nodes[0].failureSummary,
      ]);
    });
    if (issues.length) errors.push([route, issues]);
  }
  await p.close();
  console.log(
    "axe-core scanned",
    routes.length,
    "routes and the open search dialog",
  );
}
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.BROWSER_PATH,
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    if (process.argv.includes("--axe")) await accessibility(b);
    else {
      await Promise.all([
        visit(b, 360, 800),
        visit(b, 768, 1024, true),
        visit(b, 1440, 900),
      ]);
      await fallbacks(b);
      await smallScreens(b);
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
