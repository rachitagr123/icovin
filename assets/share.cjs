// Capture the studio layout with its real local fonts and box fronts.
// Run with Playwright against the exported site on PORT.
const { chromium } = require("playwright");
const { copyFileSync } = require("node:fs");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.BROWSER_PATH,
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      reducedMotion: "reduce",
    });
    await page.goto("http://127.0.0.1:" + (process.env.PORT || 4173) + "/", {
      waitUntil: "networkidle",
    });
    await page.addStyleTag({
      content: `
    header.masthead{position:absolute;inset:0 0 auto;justify-content:center;height:92px}
    .masthead > :not(.wordmark),.masthead:after,.companyHero > :not(.companyLead,.showcase),.shotControls{display:none!important}
    .masthead .wordmark{width:130px}
    .companyReel{margin-top:0;--carton:175px}
    .companyHero{padding:85px 0 24px;gap:38px}
    .companyLead h1{font-size:102px}
    .companyLead p{font-size:22px}
    .companyLead p,.companyLead h1{margin-inline:auto}
  `,
    });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [
          ...document.querySelectorAll(
            ".masthead .wordmark img,.companyHero .cartonFace img",
          ),
        ].map((i) => i.decode()),
      );
    });
    const file = "images/studio/range.jpg";
    await page.screenshot({ path: "assets/" + file, quality: 92 });
    copyFileSync("assets/" + file, "public/" + file);
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
