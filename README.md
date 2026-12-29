# Icovin · Dissolve

## Project files

- `assets/originals/` contains generated source artwork. The concept board, brief, original logo, reference screens and walkthrough live under `assets/design/`, `assets/references/` and `assets/video/`.
- Edit web images in `assets/images/`. Run `node sync-images.mjs` to copy updates to `public/images/` before rebuilding. The script preserves extra files. Remove retired files from both folders.
- Deploy only the contents of `out/`. Source artwork and private references stay outside that folder. On Hostinger, upload the contents of `out/` into `public_html`, including the hidden `.htaccess` that serves the custom 404.

## Open the design

From the unzipped `icovin` directory, run `npm run preview` with Node.js 24 and open [the local site](http://127.0.0.1:4173/). The ZIP includes the compiled `out` directory, so preview requires no package downloads. Use `PORT=4174 npm run preview` if 4173 is occupied. The preview server listens on the local machine. Serve from the server root so folder routes, fonts and images resolve.

For development, run `npm ci` and `npm run dev`. Rebuild with `npm run build`. This is a Next.js static export using TypeScript, Tailwind, CSS, GSAP and WebGL. All fonts and artwork are local. The preview uses no tracking. The static export enables indexing for icovin.in. Set SITE_URL before building for a different domain.

The previous edition’s archive includes [the opening](outputs/screenshots/Opening.jpg), [phone and desktop comparisons](outputs/screenshots/edition4) and [WebKit captures](outputs/screenshots/webkit). The separate walkthrough is a 35.5-second browser capture at 1440 × 900. It uses a scripted scroll and a fixed playback rate, so it cannot measure responsiveness.

## Company homepage

The root route introduces Icovin. The logo and Home link return here. **Discover our purpose** opens the first of three chapters. Scroll or use the chapter dots to move between the commuter, strip and family scenes. **Explore our strips** opens the original interactive experience at `/experience/`. **Collection** leads directly to `/products/`.

Edit the proposed mission and format copy in [app/page.tsx](app/page.tsx). The owner specified 30 individually pouched strips per box. Confirm the copy and packaging against the approved labels before public release. The mountain railway, chapter scenes and city are generated watercolor illustrations. The people are fictional.

The static HTML has all three chapters. [Company motion](app/company-motion.ts) stages the same sections with native scrolling on supported screens. Reduced motion, short landscape windows and disabled scripts keep the reading layout. Generated originals stay under `assets/originals/company`. The deployment uses responsive AVIF and WebP files in `public/images/company`. The moving windows and clock hands in `app/page.tsx` align to the 1200 × 600 coordinate system of the coastal painting. Adjust the coordinates if the artwork changes.

## Fourth edition

See [the candid review](FRESH-REVIEW.md) and [new visual direction](ARTWORK.md). The earlier review describes edition three. Drag the portrait divider in the strip experience to see both designs. Keyboard users can focus the divider and use the arrow keys. Select **Compare the strips** or use **Compare** in navigation to switch between the overview, ingredients and label status. The names lead to product details and the links below jump to the relevant label. **Inspect pack** opens a magnifier on all five product pages and both comparison columns. Use the zoom buttons and drag, or focus the artwork and use the plus, minus and arrow keys. Escape closes the viewer.

The five landscape plates in public/images/scene share a waterline. Their reflected pack changes with the selection. The scenes and portraits are generated artwork. They say nothing about timing, sourcing or results.

## Walkthrough

- Open **Explore our strips** on “A sliver of moonlight.” Choose one of the five symbols, swipe across the sachet or use the arrow keys on the selector. Each pack has its own headline, colour, setting and movement.
- **Unwrap the strip** takes you through the tear to the amber film. Continue scrolling to erode it into five streams or reverse to see the foil close. **Explore collection** bypasses the scene and goes to the same selection.
- In the animated collection, choose a side pack to bring it forward. Open the centre pack or follow any name in the comparison index. Snooz and Visionz show their mockup ingredients alongside an exploded illustration. The other three pages describe fictional artwork.
- Choose **Collection** in the header for five illustrated scenes. **With ingredients** filters to the two partial mockups. **Design studies** shows only the three fictional names.
- Click the magnifying glass or press Ctrl+K or Command+K. Try “L-theanine” to open Snooz with the matching layer lit. Choose any ingredient to highlight its layer. Choose it again to see all three together. A search for “order” opens the matching FAQ answer. Results are local. The search field sends no requests.
- **Our story** pairs two original line drawings with the corresponding details on the foil concepts. Change the selected design and toggle between drawing and foil.
- Scroll through **The ritual** or select a step. **Label details** skips to the available facts and the list of missing information.
- **Enquire** and **Get in touch** on a product page open a local draft with that product selected. The draft can be copied. The form sends nothing. There is no ordering, prescription service, payment or admin integration.

The 15 content routes include Home, the strip experience, the collection, comparison, five individual products, How strips work, Our story, FAQ, Contact and two draft policies. There is also a custom 404.

## Maintaining the visual system

The opening, guide and labels share dark cherry surfaces. A narrowly lit foil, translucent amber film and five engraved motifs carry the product colours. The custom wordmark and small footer stamp are concept adaptations. The shapes and motion illustrate a design idea. They do not establish product dimensions, packaging, layer structure, colour, or dissolution time.

- Edit product content and the five stream colours in [app/data.ts](app/data.ts). Artwork filenames match the slugs. The shader and collection both read the same stream colours. The scene is composed for five products.
- Keep the shared edge colours in [app/style.css](app/style.css). The surrounding fields in [app/story.css](app/story.css) and [app/range.css](app/range.css) fade back to these values.
- [app/motion.tsx](app/motion.tsx) maps native scrolling to the two skippable scenes. The foil and film shaders load after initial render, with an image fallback. Reduced motion removes the sticky staging. Product information remains readable in static HTML. Collection filters animate the packs that remain in view when the browser supports same-document view transitions.
- See [REVIEW.md](REVIEW.md) for the 30 changes and regression checks, [DESIGN.md](DESIGN.md) for references, [CONTENT.md](CONTENT.md) for the source audit and [PROGRESS.md](PROGRESS.md) for the staged build.

## Validation

Run `node verify.mjs` from the project directory to check 16 exported pages, local links and files, headings, anchors and the absence of noindex directives. This check runs without a server or packages.

The optional [browser checks](checks/browser.cjs) use Playwright 1.66.1, its Chromium installation and axe-core 4.14.1. The separate [WebKit check](checks/webkit.cjs) uses Playwright WebKit. Set WEBKIT_PATH if the installed executable is outside its default location. These QA packages are separate from the app. With the preview running, set `NODE_PATH` to the directory containing the installed packages if they are external to this project. Match `PORT` to the preview server in the test shell. Set `SCREENSHOT_DIR` to write fresh captures separately from the archive.

```sh
node checks/browser.cjs
node checks/browser.cjs --axe
node checks/webkit.cjs
```

The first command saves Home, Snooz and chapter boundaries under `outputs/screenshots`. It checks 16 routes at 360, 768 and 1440 CSS pixels, document overflow, browser errors, HTTP status including the expected 404, local requests, menu dismissal, focus after unwrapping, arrow-key selection, swiping, comparison, label panels, FAQ and the product enquiry journey. It also checks small landscape screens, reduced motion, static content without JavaScript, a touch journey without WebGL and the rendered colour changes at two section boundaries. The second command scans 16 routes and the open search dialog in reduced motion using axe-core’s wcag2a, wcag2aa and wcag21aa rule tags. The third checks 16 routes at 390 and 1280 pixels in WebKit, including a mobile touch journey. It saves captures for visual review under outputs/screenshots/webkit.

The browser checks also cover the collection filters, search, direct ingredient links, individual layers, engraving controls, portrait divider, three comparison modes, zoom, Escape and the label jump. The automated scan found no violations of the selected rules. Screen readers, physical devices, Safari, Firefox, customer preference and real mobile networks were not tested. Local results cannot establish real-user Core Web Vitals. Validate LCP below 2.5 seconds, CLS below 0.1 and INP below 200 ms on production-like devices and networks before launch.

## Before public release

1. Obtain approved panels for all five products. Snooz and Visionz come from storefront mockups. Zing, Bloom and Halo are fictional. Replace their names and descriptions before sale. Confirm ingredients, serving basis, plant species and parts, %RDA, cautions, storage, audience, duration, usage, pack count, FSSAI category and licence. Check the regulatory questions in the source audit with an Indian specialist.
2. Photograph sealed front, back and side panels with calibrated colour. Capture the real crimp and tear notch, a partly opened sachet, the film against a neutral surface and dry fingers holding it for scale. Shoot a short, side-lit macro clip of the film flexing. Confirm use directions before staging the sequence.
3. Confirm the business identity and contact details. Have Privacy and Terms reviewed. Agree on consent, data handling and retention before connecting the form. Search indexing is enabled. Social links, the sitemap and robots.txt use https://icovin.in unless SITE_URL is set at build time.
