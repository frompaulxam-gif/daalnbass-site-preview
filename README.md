# Daal & Bass website concept

Private design concept, 1 December 2026. Not a live shop. Nothing can be bought, and no form sends anything.

## How to open it

- Quick look: double click `index.html`. Everything works except playing YouTube episodes inside the page (they open on YouTube instead).
- Full version: double click `start-preview.command`. It runs a small local web server and opens the site in your browser, so episodes play in the page too.
- Fonts load from Google Fonts, so you need to be online.
- Nothing to install. It is plain HTML, CSS and JavaScript: no build step, no npm, no Shopify theme yet. Any code editor works (VS Code is fine).
- `start-preview.command` is for Mac. On Windows, open a terminal in this folder and run `python serve.py 8744`, then go to http://localhost:8744/ in your browser.
- If macOS blocks `start-preview.command` the first time, right click it and choose Open.

## Making changes

Three files do everything:

| File | What is in it |
|---|---|
| `index.html` | The parts on every page: the black pill nav, the phone menu, the footer, the basket drawer |
| `app.js` | All content and pages. Products, prices, home slides, episodes, stories and events are lists near the top (search for `var P =`, `var PRICE`, `var HERO`, `var EPISODES`, `var POSTS`). Each page is a function further down (`viewHome`, `viewWear`, `viewProduct`, `viewRave`, `viewListen`, `viewWatch`, `viewRead`, `viewArticle`) |
| `site.css` | All styling. Each section sets its own colours through `body[data-section="..."]`. The phone layout (Palace style menu and swipe home) is the last block in the file |

Images live in `assets/`, one folder per section.

Tips:
- Pages are addressed by `#/wear`, `#/wear/<product id>`, `#/read/<story>`, so there is one HTML file only.
- After editing `site.css` or `app.js`, raise the `?v=` number where `index.html` loads it (CSS near the top, JS at the bottom) (for example `app.js?v=22` to `app.js?v=23`). Otherwise browsers may keep showing the old version.
- Check phone layouts with the browser's device toolbar at 375 wide. Everything 600px and narrower uses the phone layout.
- House rules from the client: always write "Daal & Bass" in full (never "D&B"). Buttons use + or - or no symbol, never arrows. Copy follows Nico's voice guide.
- Live preview: https://frompaulxam-gif.github.io/daalnbass-site-preview/ (code: https://github.com/frompaulxam-gif/daalnbass-site-preview). Ask Paul for access if you want to push changes there directly.

## The idea

One system, five worlds. The black pill nav, the type (Archivo), the footer and the passport stamps are the same everywhere. Each verb gets its own feel:

| Section | Feel | Signature detail |
|---|---|---|
| Home | Works like Palace: one big image, black pill nav on top, list of headlines on the left, one button on the right | Wear leads the list (5 of 9 headlines), then the departures board |
| Wear | Clean, Palace legible shop on off white | Yellow luggage tags with barcodes for name and price |
| Rave | Black airport departures hall | Split flap departures board, boarding pass event cards |
| Listen | Red and black record label, from the Realist EP artwork | Record that spins on hover, catalogue numbers |
| Watch | Bright cash and carry, for Aisle by Aisle | Blue aisle signs, runtimes on yellow shelf edge labels |
| Read | Magazine on newsprint | Serif headlines, topic filters |

Nav order follows Nico's site map: Rave, Listen, Watch, Read, Wear, Basket. On phones it works like Palace: the pill shows the logo and Menu, and Menu drops down a blurred sheet with the five verbs, Tees, Caps, Totes, the info links and the basket. The home photo goes edge to edge and swipes sideways, with one headline and one button at the bottom.

Nico's two launch ideas are in as previews: the departures board (home and Rave) and passport stamps (footer; visiting each section stamps it, kept in this browser only).

## Media used

- Garments: the 15 sample pieces from the starter pack (5 tees, 5 caps, 5 totes). Each card shows one side. The supplier mockups stack front and back so they overlap; for the three stacked tees the back shirt was cut out along the overlap seam (pixels untouched, nothing redrawn). Cap side views come from the Elusiv Ltd design sheets.
- Lookbook and home hero: the August AI campaign studies, labelled as AI concepts everywhere.
- Logo: the supplied SVG. Footer globe: the existing theme motion file (static PNG on Safari and for reduced motion).
- Listen: official Realist EP artwork, Bally-M portrait.
- Watch: the four episode covers, an Aisle still, eight episode 004 reel posters, and the Wild Wild Women excerpt (cropped to true landscape, audio untouched, verified by MD5).
- Rave: the Leicester 002 flyer. The cancelled London date is left out, as the brief asks.
- Read: the first four slides of four Instagram carousels, plus covers of seven more, each linking to its post.

## Still needs real data

Prices shown are placeholders: tees £40, caps £28, totes £20. Swap them in one place (PRICE in app.js).

Per product: retail name, real price, sizes and fit, material and weight, care, stock, SKU, and real front, back and detail photography. Plus delivery prices, a confirmed launch line up, and whether "Passport collection" is the real name (used here as a working name).

Per event: the next date, city, venue, line up and one ticket link per platform (Dice, RA, Skiddle). Per article: final copy, byline and credits.

## Issues found in the starter pack

- `wild-wild-women-landscape.mp4` is not landscape. It is 720x1280, a landscape picture letterboxed inside a portrait frame. I cropped it.
- Cap images are tiny (280px wide) and the tee images about 500px, so product pages look soft when enlarged. Final photography will fix this.
- One AI campaign still (`route-2-03-call-home`) shows the Migrant Music tee without its red Daal & Bass tag, so I left it out.
