# Alibaba.com B2B Agency — extraction note

Route: `app/alibaba-b2b-agency/page.tsx` (1,278 lines). CSS: new `.alb-*` block (159 lines / 154 rules) in `app/globals.css` immediately before `/* Footer */`, adapted from the noon `.non-*` block (prefix swap only).
Working dir: `~/workspace/alibaba/` — live HTML `live-alb.html` (522,830 bytes, WordPress page id 1226), post CSS `post-1226.css` (439,990 bytes), `faq-jsonld.json`, `sections-dump.txt`, `verdict.py`, `verify.py`, `live-imgs/` (12 live files downloaded + viewed), screenshots `shot-hero.png`, `shot-pipeline.png`, `shot-proof.png`, `shot-content.png`, `shot-navy.png`, `shot-cases.png`.

## Live facts (control, verified from served HTML + post CSS + JSON-LD)

- Title: "Alibaba.com B2B Agency | Supplier & Lead Management". og:description "Alibaba.com B2B agency: supplier profile management, wholesale catalog optimization, Alibaba search visibility, advertising, RFQ handling and buyer acquisition." modifiedTime 2026-09-04T08:36:18-05:00. Twitter "Time to read" / "Less than a minute". NO og:image.
- Hero pill EXISTS in control — icon-list chip with fa-users SVG, text "Alibaba.com B2B Management" (walkthrough "no pill" WRONG). H1 "Alibaba.com B2B Agency for Wholesale Buyer Acquisition" 53px. Hero stats +3.2x Qualified inquiries (fa-file-signature) / <2h Inquiry response (fa-clock) / +46% RFQ win rate (fa-chart-column) / 3.6x Ad-sourced leads (fa-gauge-high). Hero image file `alibaba-b2b-agency-hero.jpg` (walkthrough's dzph-a0u3fxmrcf URL WRONG). Buttons "Book an Alibaba.com audit" → /ecommerce-audit/ + "See pricing" → /pricing/.
- Section backgrounds (from BeautifulSoup + post CSS): hero #F7F9FC, Problem white, Services #F7F9FC, Profile #F7F9FC, Catalog white, Organic #F7F9FC, Paid white, **Pipeline NAVY #091325**, Content white, Markets #F7F9FC, Health white, How It Works #F7F9FC, Fit white, Why Us #F7F9FC, Proof white, FAQ white, CTA gradient panel.
- 17 blocks: hero + 15 sections + CTA. 16 H2s. Pills: hero fa-users, Problem fa-triangle-exclamation, What We Do fa-layer-group, Profile fa-compass, Catalog fa-box-open, Organic fa-magnifying-glass, Paid fa-bullseye, Pipeline fa-map-location-dot, Content fa-camera, Markets fa-globe, Health fa-shield-halved, How It Works fa-arrow-trend-up, Fit fa-cubes-stacked, Why Us fa-award, Proof fa-chart-line, FAQs fa-circle-question.
- Icon tiles SOLID: 114 icon widgets, ALL framed, 0 stacked. Element-specific framed rules: 28 × background #0B5BF4 (blue), 12 × #F97316 (orange = Problem section). Problem tiles solid orange, all others solid blue.
- §2 service links (control, DISTINCT bare slugs — walkthrough's "all six → /ecommerce-marketing/" WRONG): 01 → /ecommerce-management/, 03 → /ecommerce-seo/, 04 → /ecommerce-ppc/, 06 → /ecommerce-creative-content/, 07 → /ecommerce-marketing/, 08 → /ecommerce-marketing/. Cards 02 + 05 no link. §2 closing: AliExpress → /aliexpress-seller-management/ (walkthrough's /aliexpress-agency/ WRONG, 0× in control) + /platforms/.
- §3 closing → /ecommerce-management/; §5 closing → /ecommerce-seo/; §6 closing → /ecommerce-ppc/ (walkthrough's /ppc-paid-advertising/ WRONG, 0×); §8 closing → /ecommerce-creative-content/ (walkthrough's /creative-content/ WRONG — bare form 0×).
- §7 Pipeline: funnel steps are H4 headings (Visibility → Buyer inquiry / RFQ → Qualified lead → Negotiation → Wholesale order) with arrow icons; 4 sub-groups with NO icons (Opportunity Screening / Quotation Quality / Response & Follow-Up / Pipeline Management), navy check circles #5D9BFF. Closing is a PLAIN text-editor line (not a card).
- §9 Markets: 6 step H4s (Market selection, Positioning, Compliance, Pricing & terms, Buyer outreach, Account growth) as timeline chips with arrows; 4 sub-groups WITH icons (Market Prioritisation fa-earth-europe, Positioning fa-bullseye, Commercial Terms fa-file-contract, Account Development fa-arrows-rotate). Closing is a PLAIN line.
- §4 Catalog sub-groups WITH icons: Buyer Research fa-magnifying-glass, Listing Content fa-align-left, Commercial Structure fa-layer-group, Optimization fa-wand-magic-sparkles.
- §4, §7, §9, §11 closings are all PLAIN `<p>` text-editor lines in control (verified by widget type), not cards. §10 Health has NO closing line (none in control). §12 Fit = div rows, 0 `<table>` (grep `<table` = 0 in raw HTML).
- §11 steps: 05 is "Advertise & Acquire" (NOT "Advertise & Grow"). Step bodies per control (01/02/03/05/06 tails differ from walkthrough; 04 IN).
- §14 cases: Hanley Industrial / Verdano Packaging / Solmara Textiles — plain H3, NOT links (no case hrefs in control; only /case-studies/ buttons). Labels CHALLENGE / SERVICES / STRATEGY / RESULT. Case names navy #091325 via `.alb-case-card h3`.
- FAQ: 8/8 Q + 8/8 A verbatim vs JSON-LD. FAQ intro link → /faqs/.
- CTA: GRADIENT panel WITH the tail — control lead "…and tell you which two things to fix first — whether or not you hire us." (walkthrough's tailless "No obligation, no generic report." WRONG). Buttons → /ecommerce-audit/ + /pricing/.
- Header CTA /30min ×1 in control (walkthrough's /strategy-call WRONG — the 3× "strategy-call" hits are /book-a-strategy-call/ footer links). Footer LONG intro IN control.
- Problem icons (12): fa-cart-shopping, fa-clock, fa-file-circle-question, fa-id-badge, fa-list-check, fa-tags, fa-magnifying-glass-minus, fa-rectangle-ad, fa-language, fa-comments, fa-chart-pie, fa-users-slash.
- Services icons (8): fa-gears, fa-boxes-stacked, fa-magnifying-glass-chart, fa-rectangle-ad, fa-file-signature, fa-camera, fa-earth-europe, fa-chart-column.
- Why Us icons (8): fa-handshake, fa-stopwatch, fa-id-card, fa-filter, fa-earth-europe, fa-chart-line, fa-file-invoice, fa-layer-group (pill fa-award).

## Variant verdict — 50th WHOLESALE: walkthrough strings 61/89 IN, 28 OUT

Parent re-ran `verdict.py` (same result after correcting 2 false OUTs: S5 closing + FAQ intro, both link-split space artifacts). OUT in control: hero intro, §1 intro, §2 intro, §3 intro, §4 intro + closing, §5 intro, §6 intro, §7 intro + closing, §8 intro, §9 intro + closing, §10 intro, §11 intro + steps 01/02/03/05/06 + closing, §14 intro, FAQ A7, CTA lead, footer variant, /aliexpress-agency/, /ppc-paid-advertising/, bare /creative-content/. "strategy-call" counts IN only via the /book-a-strategy-call/ footer links. Clone uses control copy throughout.

## Images (12, all generated first try, 0 blocks, all 1920×1280)

Live files viewed (walkthrough's dzph- URLs were ALL wrong except Solmara dzph-3jn4qmccgw; control files mapped by alt text):
- hero `alibaba-hero.webp` (live `alibaba-b2b-agency-hero.jpg` — automotive assembly line, 3 engineers with laptop beside vehicle frames; clone: engineers in hi-vis vests with laptop beside car body frames)
- tile-main `alibaba-tile-main.webp` (live dzph-csxj29mojts — white FACE CREAM jar on tiered display with bare branch + gold balls)
- tile-spec `alibaba-tile-spec.webp` (live dzph-cgpifh3fjoa — overhead desk, hands on drawing tablet + laptop, colour swatch sheets)
- tile-factory `alibaba-tile-factory.webp` (live dzph-xbwf6tesfm — workers on assembly line, orange coiled hoses, white bins)
- tile-quality `alibaba-tile-quality.webp` (live dzph-8idajg7tpz4 — man in black shirt with clipboard in warehouse)
- tile-cert `alibaba-tile-cert.webp` (live dzph-nbevxgi5c6u — man in black beanie writing inspection notes beside machinery)
- tile-custom `alibaba-tile-custom.webp` (live dzph-edvfxex9xu — open kraft box "I was made for you." with teal tissue)
- tile-packaging `alibaba-tile-packaging.webp` (live dzph-acra9fmt8y — huge warehouse aisle, tall racking of cartons)
- tile-video `alibaba-tile-video.webp` (live dzph-fbbmvefl0eq — workers operating a large green industrial press)
- case-hanley `alibaba-case-hanley.webp` (live dzph-v7brdlkbzpy — same green press scene, different crop; workers operating large industrial machine)
- case-verdano `alibaba-case-verdano.webp` (live dzph-dhpz27fbqe — person cross-legged on bed, open red box with amber supplement bottle)
- case-solmara `alibaba-case-solmara.webp` (live dzph-3jn4qmccgw — workers operating large green shearing machinery on a production line)

## Verification (local, Playwright @ localhost:4174)

- Build exit 0. 0 literal `\u2014`/`\u2019` escapes in built HTML.
- Copy audit: live 364 lines, 0 missing. Links main: live 19/12, built 19/12 exact, 0 external, 0 wp-content, 0 `<table>`.
- FAQ 8/8 Q + 8/8 A verbatim vs JSON-LD; single-open works (1 open after each click).
- H1 53px left; 16 H2s 44px center offset 0; 16 pills, 0 off-center.
- Images 12/12 naturalWidth 1920 (3 case images read 0 in fast scroll-through — lazy-load timing; all 1920 after scrollIntoView).
- FAQ width 806px @1440 / 859px @1024 / 342px @390. Overflow 0 @1440/@390, 245px @1024 header-only (known shared-header issue).
- Navy check circles rgb(93,155,255); case H3 navy rgb(9,19,37); Pipeline H2 white.

## Gaps / notes

- Created images are matching stand-ins, not pixel-identical. Hanley case image and the video tile are the same live machine scene in different crops — clone matches each crop's scene.
- Pill/card icons are Font Awesome equivalents of live's inline SVG icons (fa-users hero pill, fa-file-signature hero stat 1, etc.).
- The local http server on port 4174 was already running (left by the noon agent) and was reused, not restarted.
