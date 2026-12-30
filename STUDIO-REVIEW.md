# Icovin · Studio review

The strongest part of the site is the moment a box opens and one strip comes out. The portraits and decorative foil study interrupted that explanation. Both sections now help visitors understand or compare the products.

## 20 issues corrected

| # | Finding | Change |
|---|---|---|
| 1 | The red header stamp was small and clashed with the Twelvz identity. | Enlarged the supplied mark and used deep green ink with an ivory backing on dark pages. |
| 2 | Browser tabs still used the old serif initial. | Replaced it with a green and ivory “Ic” monogram in SVG, PNG, ICO and Apple touch sizes. |
| 3 | The rainbow animation almost disappeared on ivory. | The amber strip now breaks into copper particles that lead to the selected formula’s ingredient rows. |
| 4 | Two chapter captions could overlap or disappear when scrolling slowly. | Kept one complete caption visible at each chapter handoff, including in reverse. |
| 5 | A later caption could cover the opening boxes before the first scroll. | Tied text visibility to the active chapter even at scroll zero. |
| 6 | The homepage opened its WebGL renderer immediately. | Deferred loading until the first chapter, ahead of the tear animation. |
| 7 | At 320 px, fragments of two extra cartons appeared at the edges. | Moved both outer boxes fully outside the mobile view. |
| 8 | “See how it works” could replace the chosen product with Snooz. | Experience opens with the selected formula. |
| 9 | Comparing ingredients could lose the visitor’s current product. | The comparison starts with that product on the left. |
| 10 | The portrait divider showed only two products through artificial faces. | Removed the portraits and put actual product choices in the same part of the journey. |
| 11 | The guide switched from pack imagery to unrelated close-ups of fingers and lips. | A single amber film now carries the visual sequence from sachet to dissolution. |
| 12 | About described decorative artwork without explaining the format. | Replaced the moon study with three reasons Icovin chose strips, illustrated with Twelvz. |
| 13 | FAQ and search still pointed visitors to an artwork study. | Updated both descriptions and preserved the existing About bookmark. |
| 14 | Repeated ingredient names could collide in search results. | Each result now uses a unique product and ingredient link. |
| 15 | Searching for “1500 mcg” missed “1,500 mcg”. | Indexed amounts and normalised thousands separators. |
| 16 | Searching for vitamin B12 could miss the methylcobalamin entry. | Added the B12 synonym to the Twelvz ingredient result. |
| 17 | Magnifier instructions referred to foil while displaying a box. | Aligned the title, image description and controls with the box front. |
| 18 | Interactive ingredient links intercepted attempts to open a new tab. | Preserved modified clicks and normal browser navigation. |
| 19 | Shared links showed obsolete concept artwork. | Replaced the preview with a 1200 × 630 studio image of the five box fronts. |
| 20 | Shared pages could inherit the same generic preview text. | Added page-specific titles, descriptions and Open Graph URLs. |

## 15 further improvements implemented

1. **Return visits** — The homepage URL remembers the selected box on reload.
2. **Chapter links** — The three chapter controls support direct links, including keyboard focus when navigating.
3. **Product choice** — Select any two different strips in Experience and carry both into Compare.
4. **Ingredient comparison** — Compare calls out ingredient names listed on both boxes.
5. **Sharing** — Copy the selected pair and view together, with a manual option when clipboard access fails.
6. **Orientation** — Navigation highlights the current page or product section and exposes that state to assistive technology.
7. **Mobile menu** — Tapping outside dismisses it. Escape returns focus to the trigger.
8. **Navigation targets** — Increased the clickable area of header and footer links.
9. **Footer** — Added a direct Home link alongside Strip experience.
10. **Search** — Clear the current query and keep typing without reopening the dialog.
11. **Label inspection** — Double-click to zoom and press 0 to reset the box view.
12. **Enquiry length** — A live counter shows the 1,500-character limit.
13. **Draft editing** — Edit message returns focus to the field. Blank messages are rejected and long text wraps.
14. **About motion** — Five sachets fan into view. The three explanations switch between ten Twelvz sachets, one film and the inspectable box.
15. **Regression checks** — Added automated checks for the opening layout, chapter visibility, selected products, comparison links, search and zoom.

## Verified locally

- All 16 routes including the custom 404 passed Chromium and WebKit checks. Chromium covered full and reduced motion, with additional checks for touch, JavaScript disabled and WebGL unavailable.
- The studio checks covered seven viewport sizes from 320 to 1920 px and 11 positions across the chapter transitions. All 15 ingredient links were exercised at 320 × 568.
- Axe reported no violations of the selected WCAG A and AA rules across the 16 routes and open search dialog. Manual screen-reader and physical-device testing remain open.
- The extracted static ZIP passed 1,025 local link and asset checks. The motion preview uses scripted scrolling at a fixed playback rate.

## Before selling

The five front panels come from Icovin. Sachets, box depth and loose films are illustrative. Confirm the complete labels and business details, approve the draft policies and connect enquiries before public launch. The current form only prepares a local draft. There is no checkout or payment service.
