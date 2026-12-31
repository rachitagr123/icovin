# Icovin · Oral supplement strips

Icovin is a static product catalogue for five dissolving supplement strips. Visitors can open a box on scroll, explore a single strip and compare ingredients. The site is a design preview. Enquiries stay on the device.

**Inside the strip** at `/science/` uses an interactive illustration to explain dry film, hydration and release. Scroll or choose a stage. Reduced motion and short screens show a reading layout. The linked reviews cover the format in general. They do not establish absorption rates for Icovin products.

## Mobile and desktop updates

- On phones up to 760px wide, Help moves into the Support menu. Home, search and the menu retain 44px touch targets.
- The carousel brings the selected carton forward and softens the neighbouring boxes. Scroll animations and reduced-motion layouts remain available.
- Collection filters wrap into two rows on phones. The mobile pass left the desktop homepage visually unchanged at 1440 × 900.
- Release checks covered 18 routes, 1,333 local links and assets, Chromium and WebKit browser tests, and an axe scan including the open search dialog.

## Catalogue and ingredient guide

The 15 requested improvements are tracked in [Progress](PROGRESS.md). The preview uses owner-supplied front panels and illustrative sachets. [Content sources](CONTENT.md) lists what still needs confirmation.

Try **Energy & focus** in Collection, open Sparkz and return using **Collection**. The URL keeps the filter. Search for “energy strips” to reach the same product directly. Compare Wingz with Twelvz to see how the matrix shows two forms of label information for vitamin B12.

**Our story** explains why the sachets are individually sealed. Its kitchen-table illustration uses CSS, SVG and local packaging artwork. The scene illustrates the format. It makes no claims about the founders. Add verified history and manufacturing details in [CompanyRecord](app/[info]/company-record.tsx).

## Desktop refinements

- On Home, scroll from the five cartons to **Find your strip**. Select a goal to change the product preview, ingredients link and comparison. The same box stays selected when scrolling back to the top.
- Open the menu beside **How it works** for the sachet animation or **Inside the strip**. On a long page, scroll up to bring the desktop navigation back.
- Select any step in **How it works** to see the illustration. In **Inside the strip**, follow the three stages, then switch between all five box fronts.
- The ingredient guide follows the printed order for a selected box. The address `/ingredients/?product=wingz#iron` opens the corresponding entry.
- Search for “Wingz vs Twelvz” to compare the two boxes. **In both** and **In one only** filter the ingredient list. Copying a comparison link preserves the selected pair and filter.
- The source of truth for packaging facts is [app/data.ts](app/data.ts). For unconfirmed quantities and the limits of the artwork, see [CONTENT.md](CONTENT.md).

## What changed since [03efdff](https://github.com/rachitagr123/icovin/commit/03efdffd5b64e87d8425a9d725ee684a51d544c3)

- **Home and company story** — Added a company homepage at `/` and kept the original interactive journey at `/experience/`. The first revision explored watercolour railway and coastal scenes. The current homepage leads with the five supplied boxes and explains what Icovin makes.
- **Packaging and brand** — Added Snooz, Visionz, Sparkz, Wingz and Twelvz box fronts, matching illustrative single-strip sachets and updated pack details. The green Icovin stamp, tab icon, touch icon and social previews now follow the packaging.
- **Studio design** — Home and Collection share a warm ivory background and wine typography. The homepage adds soft directional light, fine paper grain and reflected colour that changes with the selected carton.
- **Collection** — Replaced landscape tiles with box-and-sachet compositions. Preserved the All, Blends and Single nutrient filters, animated filtering, hover movement and scroll drift.
- **Scroll story** — The selected carton opens, a sachet tears and an amber film dissolves into the ingredient list. Fixed overlapping captions, narrow-screen clipping and the loose strip intersecting the pack. The film renderer loads when the first chapter begins.
- **Ingredients and search** — Added interactive ingredient labels, plain-language notes, stated amounts and direct product links. Search recognises alternate names and formatted quantities.
- **Experience and comparison** — Replaced the portrait divider with a two-product selector. The comparison highlights shared ingredients and supports copying the selected pair and view. Product selections carry through from Home.
- **About and instructions** — Replaced the decorative foil study with an interactive explanation of the format using a ten-sachet Twelvz box. The guide follows the film from its sachet through dissolution.
- **Navigation and accessibility** — Updated Home and logo links, chapter shortcuts, active navigation, mobile menu dismissal, keyboard focus, touch targets, magnification and reduced-motion layouts.
- **Enquiries** — Added a character counter, blank-message validation and a way to edit the unsent preview.
- **Build and QA** — Updated the static export, local AVIF support, TypeScript exclusions, content notes, design reviews and browser tests. See [Studio review](STUDIO-REVIEW.md) for the detailed corrections and [Progress](PROGRESS.md) for earlier iterations.

## Project files

- `assets/originals/` contains generated source artwork. The concept board, brief, original logo, reference screens and walkthrough live under `assets/design/`, `assets/references/` and `assets/video/`.
- Edit web images in `assets/images/`. Run `node sync-images.mjs` to copy updates to `public/images/` before rebuilding. The script preserves extra files. Remove retired files from both folders.
- Deploy only the contents of `out/`. Source artwork and private references stay outside that folder. On Hostinger, upload the contents of `out/` into `public_html`, including the hidden `.htaccess` that serves the custom 404.

## Open the design

From the repository root, run `npm run preview` with Node.js 24 and open [the local site](http://127.0.0.1:4173/). The repository includes the compiled `out` directory, so preview requires no package downloads. Use `PORT=4174 npm run preview` if 4173 is occupied. The preview server listens on the local machine. Serve from the server root so folder routes, fonts and images resolve.

For development, run `npm ci` and `npm run dev`. Rebuild with `npm run build`. This is a Next.js static export using TypeScript, Tailwind, CSS, GSAP and WebGL. All fonts and artwork are local. The preview uses no tracking. The static export enables indexing for icovin.in. Set SITE_URL before building for a different domain.

The previous edition’s archive includes [the opening](outputs/screenshots/Opening.jpg), [phone and desktop comparisons](outputs/screenshots/edition4) and [WebKit captures](outputs/screenshots/webkit). The separate walkthrough is a 35.5-second browser capture at 1440 × 900. It uses a scripted scroll and a fixed playback rate, so it cannot measure responsiveness.

## Company homepage

Choose a box by tapping, swiping or using the arrows. Scroll or select **Scroll to open** to follow that box through the three chapters. Select an ingredient for a short explanation. The product link stays available throughout. **See how it works** opens the interactive strip experience at `/experience/`. The logo and Home link return to the homepage.

[Studio](app/studio.tsx) contains the carton, sachet and mission copy. [Company motion](app/company-motion.ts) connects them with native scroll. Reduced motion, short landscape windows and disabled scripts keep a reading layout. The [formula guide](app/page.tsx) links all five products. The homepage and product pages share [ingredient briefs](app/briefs.ts).

The box fronts use the owner’s artwork. One strip per sachet is confirmed. The packaging depth, sachet design and strip rendering are illustrative. Confirm the copy, pack counts and dimensions against the approved labels before release. See [CONTENT.md](CONTENT.md).

## Studio review

See [20 corrections and 15 improvements](STUDIO-REVIEW.md) for this release. On the homepage, use the chapter links or scroll from carton to sachet, film and ingredient list. On Experience, **Side by side** compares any two different products. **Compare ingredients** carries the pair into Compare, where you can copy a link to the current view.

**Inspect box** opens a magnifier on all five product pages, both comparison columns and the Twelvz example on About. Double-click to zoom, drag to pan or focus the box and use +, − and the arrow keys. Press 0 to reset and Escape to close.

## Walkthrough

- Open **Watch Visionz open** from Home. Switch products in the strip experience by swiping or using the arrow keys on the selector. Each one has its own headline, colour, setting and movement.
- **Unwrap the strip** takes you through the tear to the amber film. Continue scrolling to erode it into five streams or reverse to see the foil close. **Skip to collection** bypasses the scene and goes to the same selection.
- In the animated collection, choose a side pack to bring it forward. Open the centre pack or follow any name in the comparison index. Each product shows its ingredients on interactive layers.
- Choose **Collection** for all five products. Filter by goal, blends or single nutrient. **Compare** lets you choose any two strips and share the resulting link.
- Click the magnifying glass or press Ctrl+K or Command+K. Try “L-theanine” to open Snooz with the matching layer lit. Choose any ingredient to highlight its layer. Choose it again to see all three together. Search for “ingredient guide” to open the complete directory. Results are local. The search field sends no requests.
- **Our story** explains the choice of format. Open each section of **Why strips?** to explore the Twelvz sachets, film and box.
- Scroll through **The ritual** or select a step. **Label details** skips to the available facts and the list of missing information.
- **Draft a question** in the product label opens a local draft with that product selected. The draft can be copied. The form sends nothing. The demo has no live ordering, prescription, payment or admin integration.

The 17 content routes include Home, the strip experience, the collection, comparison, five individual products, How it works, Inside the strip, Our story, the ingredient guide, FAQ, Contact and two draft policies. There is also a custom 404.

## Maintaining the visual system

The homepage pairs ivory with wine text. Product pages, comparisons and the animated experience use darker studio lighting. The header uses the supplied packaging mark in deep green. Use `node assets/icons.mjs` to refresh the browser icons. Run `node assets/share.cjs` with Playwright and the local preview running to capture the five-box share card. Rebuild afterwards. Visuals illustrate the format and do not establish dimensions, colour, dissolution time or ingredient structure.

- Edit product content and the five stream colours in [app/data.ts](app/data.ts). Artwork filenames match the slugs. The shader and collection both read the same stream colours. The scene is composed for five products.
- Keep the shared edge colours in [app/style.css](app/style.css). The surrounding fields in [app/story.css](app/story.css) and [app/range.css](app/range.css) fade back to these values.
- [app/motion.tsx](app/motion.tsx) maps native scrolling to the two skippable scenes. The foil and film shaders load after initial render, with an image fallback. Reduced motion removes the sticky staging. Product information remains readable in static HTML. Collection filters animate the packs that remain in view when the browser supports same-document view transitions.
- See [REVIEW.md](REVIEW.md) for the 30 changes and regression checks, [DESIGN.md](DESIGN.md) for references, [CONTENT.md](CONTENT.md) for the source audit and [PROGRESS.md](PROGRESS.md) for the staged build.

## Validation

Run `node verify.mjs` from the project directory to check 18 exported pages, canonical URLs, local links and files, headings, anchors and the absence of noindex directives. This check runs without a server or packages.

The optional [browser checks](checks/browser.cjs) use Playwright 1.66.1, its Chromium installation and axe-core 4.14.1. The separate [WebKit check](checks/webkit.cjs) uses Playwright WebKit. Set WEBKIT_PATH if the installed executable is outside its default location. These QA packages are separate from the app. With the preview running, set `NODE_PATH` to the directory containing the installed packages if they are external to this project. Match `PORT` to the preview server in the test shell. Set `SCREENSHOT_DIR` to write fresh captures separately from the archive.

```sh
node checks/browser.cjs
node checks/browser.cjs --axe
node checks/webkit.cjs
node checks/studio.cjs
node checks/journey.cjs
```

The first command saves Home, Snooz and chapter boundaries under `outputs/screenshots`. It checks 18 routes at 360, 768 and 1440 CSS pixels, document overflow, browser errors, HTTP status including the expected 404, local requests, menu dismissal, focus after unwrapping, arrow-key selection, swiping, comparison, label panels, FAQ and the product enquiry journey. It also checks small landscape screens, reduced motion, static content without JavaScript, a touch journey without WebGL and the rendered colour changes at two section boundaries. The second command scans 18 routes and the open search dialog in reduced motion using axe-core’s wcag2a, wcag2aa and wcag21aa rule tags. The third checks 18 routes at 390 and 1280 pixels in WebKit, including a mobile touch journey. It saves captures for visual review under outputs/screenshots/webkit.

The fifth command tests catalogue discovery, ingredient comparisons, source links, guide filters, empty search recovery and navigation to a specific product ingredient. Set `BROWSER=webkit` with a matching `BROWSER_PATH` to run this journey in WebKit.

The fourth checks caption visibility, lazy rendering, selection, sharing, search and the magnifier. The browser checks also cover the collection filters, search, direct ingredient links, individual layers, the About panels, the paired product selector, three comparison modes, zoom, Escape and the label jump. The automated scan found no violations of the selected rules. Screen readers, physical devices, Safari, Firefox, customer preference and real mobile networks were not tested. Local results cannot establish real-user Core Web Vitals. Validate LCP below 2.5 seconds, CLS below 0.1 and INP below 200 ms on production-like devices and networks before launch.

## Before public release

1. Obtain approved panels for all five products. Box fronts supplied by the owner are in assets/originals/packaging. The one-strip sachets are concept visuals. Confirm ingredients, serving basis, plant species and parts, %RDA, cautions, storage, audience, duration, usage, pack count, FSSAI category and licence. Check the regulatory questions in the source audit with an Indian specialist.
2. Photograph sealed front, back and side panels with calibrated colour. Capture the real crimp and tear notch, a partly opened sachet, the film against a neutral surface and dry fingers holding it for scale. Shoot a short, side-lit macro clip of the film flexing. Confirm use directions before staging the sequence.
3. Confirm the business identity and contact details. Have Privacy and Terms reviewed. Agree on consent, data handling and retention before connecting the form. Search indexing is enabled. Social links, the sitemap and robots.txt use https://icovin.in unless SITE_URL is set at build time.
