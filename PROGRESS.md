# Progress

1. Source audit complete. Two partial records, three authorised fictional design slots. All five references seen. Regulatory flags and missing data in CONTENT.md.
2. Design direction and token system recorded in DESIGN.md. Local fonts, static export and preview tooling selected. Build Web Apps added during the work and applied alongside frontend-design, imagegen and GSAP.
3. Built home and Snooz. Captured both in Chromium at 360, 768 and 1440. The display face crowded adjacent letters, the loose film emerged above the tear, a tablet sparkle ran into copy, and product captions sat too near the pack. Opened tracking, lowered the strip, constrained tablet text and separated captions. The five streams now transition into the shelf. Retained the red stamp and hand-drawn underline. First production build passed. Browser plugin not available under its skill name, so fixed-size captures use Playwright Chromium.
4. Extended the design to five product routes, the collection, format guide, About, FAQ, an offline enquiry form, two draft policies and a custom 404. Completed static build, responsive review, keyboard and motion tests, accessibility spot checks and fallback journeys. Repaired draft validation and shader edges and reran the checks. Saved a 14-second walkthrough and six full-page captures alongside the project. Remaining content and release tasks are recorded in README.md. Local only.

## Second edition • art and motion revision
1. Reviewed the first edition against the new luxury direction. Compared live scroll states on AirPods Pro, iPhone Air, Koffiracha and PHA5E’s Bellevoye study. Mapped a new sequence from reflective wrapper to dissolving sheet. First edition preserved at 37036a0.
2. Created five matching engraved foil concepts, a separate amber ribbon environment and three close-up format illustrations. All are concept renders. No change to approved product facts.
3. Rebuilt the opening, collection and Snooz. The opening now has a reversible 3D strip, particle emission and a five-way wave. First Chromium review found a mobile header collision, premature film visibility, and native link dragging eating horizontal swipes. Fixed menu specificity, coordinated the moment of release, and cancelled the browser's default image-link drag. Tested the shader in isolation at desktop and phone sizes.
4. Completed the rest of the range and supporting pages. Each wrapper has a distinct exit motion. Synchronized the opening and the collection and added shortcuts past both scroll sequences. The short mobile layout now shows the controls before the pack starts moving. Checked the export in Chromium at 360, 768 and 1440 pixels and reviewed extra phone, landscape and laptop widths. Confirmed reduced motion, WebGL fallback, native scrolling, keyboard navigation, touch journeys and offline drafts. Added a repeatable export check. Recorded a 23-second desktop walkthrough and separate screenshots for the opening, product detail and moving chapters. All work remains local.

## Third edition · the 30-point review

1. Compared light and dark consumer product pages, reviewed mobile product list and accessibility guidance, and captured the continuity and comparison decisions in DESIGN.md. Reused only the local art and mockup information. The previous build is preserved in ba1f5f6.
2. Drew the folded initial, wordmark and five product symbols. Assigned the crescent, optical aperture, solar flare, petal and orbit their own palettes and motion. Added distinct short headings and a primary path into the release sequence. Kept the direct collection link and original source stamp.
3. Built the opening and Snooz detail around a bowed foil mesh, a travelling tear, an amber film and five coloured trails. The first captures showed the packet drifting below the strip as the cap came off. Preserving the vertical centring transform during the recoil brought the release back to the crimp. Added quieter space behind captions, a shared edge colour between chapters, a 4:5 sachet throughout, a persistent comparison index and an ingredient illustration beside the written amounts. Fixed hidden focus and preserved focus on the changing product name. The static export passed the link check in the ICOVIN workspace.
4. Extended the original product worlds to the supporting pages, label index, closing signature and product-aware enquiry drafts. Corrected an invalid accessibility label and a short-landscape crop. Chromium reported an aborted navigation transition when the contact stylesheet arrived late. Moving the motion-aware opt-in into the shared document head fixed the product-to-contact transition. Centralised the five stream colours and the two background tones. Saved the 30-item change log in REVIEW.md and a repeatable browser check in checks/browser.cjs. The final production build, 14-page export check, keyboard, swipe, draft, viewport, pixel and fallback checks passed. The selected axe-core rules passed on all 14 routes. Recorded a 23-second walkthrough. All work remains local.

## Fourth edition · what visitors can do

1. Revisited c68cf4e in Chromium at 1366 × 768 and 393 × 852. My design score for that version is 7.2/10. The opening has strong craft, but the standalone collection largely repeats Home, the product pages make comparison a memory test and the label panels repeat the same pending state. The opening requested about 2.42 MB of subresources locally, including art from the second half of the page. Preserve the release animation and the continuous edges. Put the time into an original setting, a comparison journey, artwork inspection, clear label gaps and a leaner first visit. Keep all enquiry data local and retain the mockup boundary.
2. Designed a new hero, a two-portrait comparison and a paired label reader in one concept board. Created a suite of mountain and lake environments and paired editorial portraits. Exported local WebP assets and smaller gallery images. Kept the earlier site in local history. Artwork is illustrative throughout.
3. Built and reviewed the lake opening at 360, 768 and 1440. The first portrait crop stretched the crescent and the planet. Reframed the landscape independently of the pouch. The reflection uses the selected wrapper and pauses out of view. Added the portrait divider, comparison views and magnifier. All three widths could change sections, inspect the foil and dismiss the viewer. Grouped the missing label fields under one heading while keeping the names of every outstanding field visible. The export now has 15 pages including the 404.
4. Checked the 15-route export on desktop, tablet, phone, short landscape, reduced motion and with WebGL or scripts disabled. Repaired an intermittent label jump during cross-document transitions by waiting for the final text metrics and respecting manual scroll input. Confirmed both section edges in rendered pixels. All three viewport journeys and the selected axe-core rules passed. Recorded the new walkthrough and refreshed the handoff instructions.

## Further work · search and exploration

1. Replaced the five-question FAQ with eight answers and linked each answer from a local search dialog. The same data supplies the ingredient results and their product highlights. Added links for comparison modes. Tested search with keyboard and pointer input from 320 to 1440 pixels and reviewed the two highlighted layers at phone and tablet sizes. The sticky guide now loads its artwork near the chapter and the footer image loads lazily. Initial subresource transfer fell from about 2.42 MB to 1.56 MB in local Chromium at 393 and 1366 pixels. These are synthetic observations. No new ingredient claims or data collection.
2. Replaced the standalone copy of the home carousel with five full-height landscape slices. Two filters distinguish partial mockups from design studies. Added two original SVG drawings to Our Story, with a wipe that reveals the corresponding foil. Reviewed 320, 360, 768, 1280 and 1440 pixel captures. Adjusted the angle of the moon and cropped out stray packaging text in the magnified artwork.
3. Tested the same ingredient on Chromium and WebKit. WebKit reported different bounding boxes but composited the three planes as one. Putting rotation and depth on each plane fixed both the normal and reduced-motion views. Added a static comparison for visitors without JavaScript. Restricted cross-document animations to pages sharing a foil object after a rapid FAQ search triggered an aborted transition in Chromium.
4. A second navigation test showed that opting out only on reading pages could itself abort a transition from a product. Removed the document-level opt-in and moved the shared pack animation into Collection filtering. Product pages retain a short foil entrance. Corrected a delayed dialog close that could erase the next query. Exercised 24 rapid keyboard searches and 12 rapid filter changes. Changed overlapping animations to commit the latest choice and handle the expected cancellation of a previous snapshot. No error filtering was added to the tests.
5. Final production build and export validation passed. Chromium covered all 15 routes at 360, 768 and 1440 pixels, with reduced motion on tablet, plus static HTML, touch, WebGL fallback and short landscape checks. WebKit 27.2 covered all 15 routes at 390 and 1280 pixels. No browser errors were reported on the final runs. Axe-core returned no violations for the selected rules on 15 routes and the open search dialog. Saved a 35.5-second walkthrough and refreshed the screenshots. The release notes and outstanding real-world checks are in README.md. Local preview only.

## Project archive

Consolidated source art, web assets, design references, brief and walkthrough in assets. Moved all web images to public/images and updated application, stylesheet and social metadata paths. Rebuilt the export and checked 15 pages, 777 references and the image copies.

## Company homepage

1. Moved the original opening, packaging animation, comparison portraits, instructions and labels to /experience/. Kept product pages and search. Linked the company homepage from the header icon and both wordmarks. Forwarded old homepage fragments to the preserved experience.
2. Built a three-chapter story about the company’s purpose, format and goal. Added original sunrise, portrait and waterfront artwork, reversible scroll transitions, chapter controls, animated birds, a responsive layout and motion in the collection. The mission is proposed copy. Pack count and individual wrapping follow the owner’s description.
3. Corrected the title stagger, the mobile crop and the anchor handoff during navigation. Deferred the waterfront art and skipped loading GSAP for reduced-motion visits. In a local Chromium run at 1440 × 900 the initial subresource transfer fell from about 1.43 MB to 1.03 MB after deferring the illustration. This is a local diagnostic, not a production performance score.
4. Verified 16 exported pages and 866 local references. Chromium and WebKit passed the route checks. The selected axe-core checks passed on all routes and the search dialog. Tested keyboard activation, touch, reverse navigation, legacy links, WebGL fallback, static HTML and reduced motion. The walkthrough is a scripted capture. The static ZIP includes the custom 404 and .htaccess. No remote publishing or live checkout.

## Watercolor revision

1. Replaced the hero portrait with an Indian mountain railway. Reframed the scroll crop around the engine and brought the same watercolor style to all three chapters. Added responsive AVIF and WebP candidates and validated their local paths.
2. Changed Home to a text link across the site. Matched the company footer to the paper and warm reds in the illustration while retaining the dark footer on dark pages. The skyline clock, moving window light, reflections and birds now follow the city artwork through the viewport.
3. Changed the product preview to composite the strip in front of the pouch before tilting the pair. Moved the strip outward and adjusted its scroll path. Checked all five products in Chromium and WebKit at desktop and phone widths.
4. Verified the static export across 16 pages and 884 local references. The Chromium, WebKit and selected axe-core checks passed. The deploy archive and 22-second scripted walkthrough are in the workspace outputs directory.

## Ingredient guide

Added six labelled, selectable film layers across Snooz and Visionz. Search and Compare open the matching explanation. Added static text for browsers with scripting disabled and kept provisional amounts separate from the general descriptions. Sources are in CONTENT.md.

Verified 16 pages and 884 local references. Chromium, WebKit and selected axe-core checks passed. Checked the ingredient views between 320 and 1366 pixels, including keyboard selection and deep links.

## Packaging update

The homepage leads with two linked box illustrations and an open sachet. Scrolling reveals the original railway, company story and coastal sequence. All five supplied products now have box views, individual sachet animations, searchable ingredient layers and shareable comparisons. The catalogue is a preview. See CONTENT.md for unconfirmed label details.

## Studio homepage

The supplied logo and five box fronts now lead the homepage. Visitors can pick a product, open the carton on scroll, watch one sachet release its strip and read ingredient notes in place. The original interactive experience remains at /experience/. Sachets and carton depth are illustrative. Verified all 16 pages and 961 local links and asset references in the extracted static ZIP. Chromium, WebKit and axe checks passed. All 15 ingredient links across the five formulas were also exercised at 320 × 568.

## Studio refinement

See [the studio review](STUDIO-REVIEW.md) for the 20 fixes, 15 additions and test coverage. The ivory animation follows the strip into the ingredient list. Experience now compares a pair of sachets and About explains the format through Twelvz. The header, favicon and social previews share the updated identity. The static archive passed verification after extraction.

## Product journey update

1. Home and Collection share ivory lighting, grain and a common header.
2. The five product stages use softly moving studio light in the colours of each pack.
3. Each collection composition reflects its box colour onto the surface below.
4. Foil edge texture, seams and highlights give the sachets depth. The wrapper artwork remains illustrative.
5. The film has a lighter edge, a softer curl and more transparency.
6. Supported browsers animate the logo and matching boxes between pages. Direct fragment navigation preserves the intended reading position.
7. Collection can filter by five goals as well as formulation.
8. A partly exposed strip accompanies the selected box.
9. The chapter controls show scroll progress and retain direct jumps.
10. Search matches product aliases, goals and ingredient terms.
11. Collection filters travel in product links and survive the return journey.
12. Comparison aligns matching ingredients and distinguishes missing amounts from missing front-panel entries.
13. Our Story describes the reason for choosing the format. Founder biographies, company dates and factory details remain unpublished pending owner verification.
14. The ingredient guide links to reading material. Each product discloses which supporting documents remain unverified.
15. A clearly marked demo bag supports sample prices, stock limits, quantity changes, delivery choice, totals and simulated completion. No checkout data leaves the tab.

## About and ingredient guide

Removed the demo cart, pricing, mock stock, checkout and session storage. The site now focuses on the company and product information. Product pages keep the ingredient and artwork controls.

About opens as a note from the Icovin team, with a folded envelope built around the five illustrated sachets. It keeps the scroll animation, Twelvz example and box magnifier. No founder names or personal histories are assumed.

The new ingredient guide has 13 searchable entries. It links each term to its product pages and reading material. Search, menu, footer, home, About and FAQ provide routes into the guide.

[The Whole Truth](https://thewholetruthfoods.com/pages/our-story) and [Ritual](https://ritual.com/pages/our-story) informed the conversational opening and the connection to evidence. [OLIPOP](https://drinkolipop.com/pages/our-story) connects its mission to its ingredients. The letter, illustration and copy are original.
