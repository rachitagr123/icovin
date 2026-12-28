# Icovin · Design review

This record follows the original 30 observations in order. It covers the design preview. The products, materials, colours and timing are illustrations. No audience study or physical packaging test was performed.

## Identity and first impression

| # | What changed | Where to check |
|---|---|---|
| 1 | Ivory type and dark matte surfaces let the foil carry the strongest highlights. The outgoing trails pick up the five pack colours. | Home, collection and labels |
| 2 | A custom SVG wordmark starts with a folded I. The supplied red stamp remains the source for the small footer imprint. | Header and footer |
| 3 | The first screen calls the product an oral strip and describes where it dissolves. The guide shows the film held between fingers. | Opening and How strips work |
| 4 | Snooz opens with “A sliver of moonlight.” Each selection has a different two-line headline tied to the pack illustration. | All five featured packs |
| 5 | Upright display headings, small sans-serif label data and large italic product names give the sections distinct rhythms. | Collection, film layers and FAQ |
| 6 | The folded initial, five drawn seals and fine lines of light recur across controls, information and the closing invitation. | Header, selector, index and footer |

## Opening

| # | What changed | Where to check |
|---|---|---|
| 7 | The foil starts in close-up and turns into place while the text is already readable. | Reload Home with motion enabled |
| 8 | A bowed WebGL surface carries embossed detail, a crimp, a back layer and changing reflections. It is a simulated pouch with artwork mapped to it. | Move the pointer across the pack |
| 9 | A foreground section of the ribbon crosses the foil while the rest passes behind it. It turns inward as the pack straightens. The strip comes out of the opened seam so it remains clear where the product was stored. | First part of the scroll |
| 10 | The title, symbol, colour, lighting, geometry and motion change with the selected pack. Fictional products carry a concept description. | Switch editions without scrolling |
| 11 | “Unwrap the strip” enters the product demonstration. “Explore collection” goes straight to the range. The direct path stays available in reduced motion. | Both opening actions |
| 12 | Five individually drawn controls replace the counter and generic arrows. Each has a name and a pressed state. | Use a keyboard, tap, swipe or click |

## Motion and colour

| # | What changed | Where to check |
|---|---|---|
| 13 | The tear advances from the left side. The crimp curls, exposes its lining, flexes and lifts away. | Scrub forward and back around the first quarter |
| 14 | The release begins behind the front of the wrapper. The height of the pack sets the film’s starting position. | Watch the seam during the recoil |
| 15 | The flexible amber sheet, in-hand close-up and loose film on the detail page share a warm translucent finish. | Unwrap, guide and product |
| 16 | A shared contour erodes the material where fragments separate. Scrolling back restores the sheet. | Halfway through the dissolve |
| 17 | The particle and trail shaders use the same five colours as the collection threads. Their order follows the active product. | Change packs and scroll down |
| 18 | The pack remains in view through the release. The folded surface, captions, particles and coloured trails overlap in time. | Slow scroll through the changeovers |
| 19 | The sheet pitches towards the viewer, the currents move sideways around the text and the packs turn into a fan. | Follow the movement through to the collection |
| 20 | The slower opening turn gives way to a short recoil, a suspended film and a slower dispersal. Scroll remains native and reversible. | Pause and reverse at different points |

## Product discovery

| # | What changed | Where to check |
|---|---|---|
| 21 | The dissolve ends on cherry-black. The collection begins on that exact colour, warms through mulberry and settles into the same wine as the guide. Local pools of colour illuminate the packs. | See the pixel check below |
| 22 | The opening, fan, details and thumbnails share the same underlying 4:5 artwork proportions. Perspective changes the visible silhouette. | Compare the same pack across pages |
| 23 | Snooz uses silk and a crescent, Visionz an optical aperture, Zing solar rays, Bloom petals and Halo orbital rings. Each exits along a different path. | Five product pages |
| 24 | Visitors can read all five names and purposes or concept statuses together and open any product directly. | Index below the fan, including on a phone |
| 25 | A selected pack can travel from the fan to the product page in browsers with cross-document view transitions. The detail view reveals a loose film and a different angle. | Open a pack, then navigate back |
| 26 | The ingredients sit in a permanent readable list beside animated translucent layers. Narrow screens use a single set of readable amounts. Fictional packs explain the artwork in place of unconfirmed ingredients. | Snooz, Visionz and a fictional study |

## Mobile, accessibility and the closing pages

| # | What changed | Where to check |
|---|---|---|
| 27 | Portrait screens centre the title and wrapper. A compact landscape composition keeps the actions above the fold. The mobile fan fits all five wrappers and names. | Small phone, portrait tablet and landscape |
| 28 | The shader steers light around the main caption and attenuates particles in the central reading area. A soft mask protects the text. | “On your tongue, it dissolves.” |
| 29 | Hidden controls become inert. After unwrapping, Tab goes to the collection shortcut. Arrow changes preserve focus on the product name, and Escape closes the mobile menu and returns focus. | Keyboard regression in checks/browser.cjs |
| 30 | The supporting pages use close-ups, illustrated links, label symbols and a returning ribbon in the footer. Product enquiry links preselect the correct subject and show its pack. The local draft can be copied. | Open a product, Enquire, then Preview enquiry |

## Colour check

The [design notes](DESIGN.md) record the consumer references and research behind the palette. Shared edge colours live in [style.css](app/style.css). [story.css](app/story.css) and [range.css](app/range.css) apply the colour stops. Change each product’s stream in [data.ts](app/data.ts) to keep the illustration and the collection aligned.

The [browser check](checks/browser.cjs) scrolls each boundary to mid-screen and reads the rendered pixels three pixels above and below it. For each column it takes the largest absolute red, green or blue difference, then the median across the viewport. A wide light band fails the check even when there are particles or thin vertical threads. The limit of 10 on a 0–255 scale is a project regression threshold. It does not measure customer preference or text contrast.

| Chromium viewport | Motion | Dissolve to collection | Collection to guide |
|---|---|---:|---:|
| 360 × 800 | Full | 0 | 0 |
| 768 × 1024 | Reduced | 0 | 2 |
| 1440 × 900 | Full | 0 | 0 |

For future changes, check a slow scroll, a fast swipe, reverse scroll, direct anchor links, disabled motion and the WebGL fallback. Keep label facts separate from illustration. The [source ledger](CONTENT.md) lists the approvals still needed.
