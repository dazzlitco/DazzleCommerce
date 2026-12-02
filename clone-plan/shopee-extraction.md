# Shopee Seller Management — extraction note (Batch 3 page 14 of 177)

Route: `app/shopee-seller-management/page.tsx` (1,269 lines) · CSS: `.shp2-*` block in `app/globals.css` (before `/* Footer */`; `.shp-*` is Shopify — not reused) · Working dir: `~/workspace/shopee/`

Live source: `live-shp.html` (516,557 bytes, WordPress page id **1220**), page CSS `css/c836e892a88509ca1cc38e74d530b65c.css` (`post-1220.css`, 437,506 bytes), FAQ JSON-LD `faq-jsonld.json` (8 Q+A), sections dump `sections-text.json` / `sections-dump.json`, verdict script `verdict.py`.

## Live facts (control)

- Title: "Shopee Seller Management Agency | SG, MY, ID, TH, VN" · modifiedTime 2026-09-04T08:35:27-05:00 · NO og:image · og:description "Shopee seller management for Southeast Asia: shop operations, listings, Shopee Ads, campaigns and vouchers, Shopee Live and growth across six markets."
- 17 top-level sections = hero + 15 sections + CTA. Hero pill EXISTS (icon-list widget 2272183, `e-fas-store` SVG, "Shopee Seller Management"). H1 53px: "Shopee Seller Management for Southeast Asian Marketplace Growth". Buttons: "Book a Shopee audit" → /ecommerce-audit/, "See pricing" → /pricing/. Stats: +3.6x Campaign GMV / 98% Chat response rate / 3.4x Shopee Ads ROAS / +24% Contribution. Header CTA /30min (strategy-call ×3 are footer links). Footer LONG intro in control.
- §2 Services 8, bare-slug links: 01 → /ecommerce-management/, 03 → /ecommerce-seo/, 04 → /ecommerce-ppc/, 06 → /ecommerce-creative-content/, 07 → /conversion-rate-optimization/, 08 → /ecommerce-marketing/; cards 02 + 05 no link. §2 closing → /lazada-seller-management/, /daraz-seller-management/, /platforms/.
- §3 Operations: intro ends "…operations is commercial work rather than admin." + SEPARATE closing "Same operating model as our eCommerce management service, applied to Shopee Seller Centre." (link → /ecommerce-management/).
- §4 Catalog: intro ends "…the input most sellers leave half finished at upload."; closing ends "…and the service metrics that then suppress your listings."
- §5 Organic intro ends "…Keywords alone address one of five."; closing links "eCommerce SEO page" → /ecommerce-seo/.
- §6 Paid intro ends "…Both should scale into campaign windows rather than run flat."; closing links "PPC & paid advertising" → /ecommerce-ppc/.
- §7 Creative: 8 REAL `<img>` tiles + bullets card; closing links "creative & content" → /ecommerce-creative-content/.
- §8 Conversion: NAVY #091325, funnel Visibility / Listing / Chat & cart / Purchase, 4 sub-cards (no icons), closing ends "…It is the cheapest thing on this page to fix."
- §9 Health: intro ends "…restrict visibility and campaign eligibility directly." — NO closing line on live.
- §10 Campaigns EXISTS in control: timeline Register → Price & stock → Assets due → Traffic push → Campaign day → Post-campaign; 4 sub-cards incl. "Shipping Promotions"; closing ends "…We model the stack before registering, not after."
- §11 How It Works: step tails differ from walkthrough (01 "…You keep the document either way."; 02 "…with commission, vouchers, shipping subsidy and returns in it."; 03 "…with named owners, target metrics and stock and cash planning."; 04 "…so campaigns land on a healthy shop rather than amplifying a broken one."; 05 = walkthrough; 06 "…then scaling — more SKUs, Shopee Mall, or additional markets."). Callout is a PLAIN text-editor line (widget ff6faf1, centered 15.5px #6B7280, NOT a card): "Registering for a campaign at a price you have not modelled is the fastest way to turn a record GMV day into a loss. The maths comes before the registration."
- §12 Fit: 8 div rows, 0 `<table>`; navy band #091325 radius 14 14 0 0 padding 16/26; H4s "Business goal" / "How we help".
- §13 Why Us 8 (bodies = walkthrough).
- §14 cases WITH images: Aurelia Studio NOT linked (sub "Shopee Malaysia & Singapore — apparel"; RESULT ends "…with the new mechanics holding margin."); Nutriblend LINKED → /nutriblend-supplements-retention-uk/ (STRATEGY ends "…then reduce chat volume at source."; RESULT ends "…with chat volume down a third after specification graphics were added."); Kitchenary LINKED → /kitchenary-home-kitchen-shopify-usa/ (all bodies = walkthrough). Case 2 stat "Pref." — "Seller earned" confirmed. Labels CHALLENGE / SERVICES / STRATEGY / RESULT (singular).
- §15 FAQ: Q1–Q5, Q7, Q8 = walkthrough; **Q6 control answer differs** (JSON-LD): "Preferred Seller is earned through service performance and sales metrics, and brings a badge plus increased visibility. Shopee Mall is for brands and authorised distributors, with stricter obligations on authenticity, returns and service, and correspondingly stronger buyer trust. Which is right depends on whether you own or are authorised for the brand." Q8 has `&mdash;` entities. Q7 links: Lazada → /lazada-seller-management/, all platforms → /platforms/. FAQ intro link → /faqs/.
- CTA: gradient panel (inner container 8d8f93c has linear-gradient background); lead WITH the tail "…and tell you which two things to fix first — whether or not you hire us." Buttons: "Book a Shopee audit" → /ecommerce-audit/; "See pricing and packages" → /pricing/.
- Links in `<main>`: 24 total / 16 unique. 0 `<table>` in main; 12 `<img>` in main.
- Icon tiles: ALL icon-box/icon widgets `elementor-view-framed` (Problem = solid orange #F97316 + pale #FFF1E7 icon; all others solid blue #0B5BF4 + pale #EFF4FD icon) EXCEPT funnel arrows (§8, 3× fa-arrow-right, view-default, #5D9BFF, 15px) and timeline arrows (§10, 5× fa-arrow-right, view-default, #0B5BF4, 15px). All live FA icon names exist in FA Free 7.3.1.

## Variant verdict — 45th WHOLESALE

`verdict.py`: walkthrough strings **63/104 IN, 41 OUT**. OUT: hero intro; §1 cards 1–6; §2 intro, §2 card 01, §2 closing (spacing artifact only — text matches control once link-adjacent spaces are accounted for); §3 intro (control splits it into intro + separate closing line); §4 intro + closing; §5 intro + closing (closing is a spacing artifact only); §6 intro; §7 intro; §8 intro + closing; §9 intro; §10 intro + closing; §11 intro, steps 01–04, 06, callout; case1 RESULT; case2 STRATEGY + RESULT; FAQ A6; CTA lead; footer intro variant; all 6 /services/ hrefs. IN: all H2s, all hero bullets + stats, §1 intro + cards 7–12, §2 cards 02–08 bodies, §3 bullets, §4 sub-cards, §5/§6/§7 bullets, §8 funnel + sub-cards, §9 bullets, §10 timeline + sub-cards, §11 step 05, §12 rows + intro, §13 cards, §14 intro + case1 CH/STR + case2 CH + case3 all, FAQ A1–A5 + A7 + A8, case links (bare slugs). Clone uses control copy throughout.

Walkthrough claims proven wrong against control: (1) all six /services/… card hrefs — 0 in control, bare slugs win (incl. /services/international-expansion/ → control is /ecommerce-marketing/ on card 08); (2) hero "no pill" — control HAS the pill chip; (3) CTA "blue panel" + lead without the tail — control is the gradient panel WITH the "whether or not you hire us" tail; (4) §12 "TABLE" — 0 `<table>`, div rows; (5) footer short intro — control is LONG; (6) §11 callout as a card — control is a plain line; (7) §3 intro merged with the closing — control splits them; (8) FAQ A6 — control answer differs (JSON-LD).

## Verification (localhost:4174, Playwright)

- Build: exit 0. Literal `\u2014` / `\u2019` in built HTML: 0.
- Copy audit: live 374 lines, 366 in innerText + 8 FAQ answers confirmed via textContent (collapsed-accordion innerText artifact, same as Daraz) = **374/374**.
- FAQ: Q 8/8, A 8/8 verbatim vs JSON-LD (via textContent). Single-open works (1 open after each click).
- Links main: live 24/16, built 24/16, exact, 0 external, 0 wp-content, 0 `<table>`.
- H1: 53px, left. H2s: 16 checked, 0 bad (44px, center, offset 0). Pills: 16 found, 0 off-center (excl. hero).
- Images: 12/12 naturalWidth 1920 (3 case images read 0 in the fast scroll-through — lazy-load timing; all 1920 after scrollIntoView).
- FAQ width: 806px @1440 / 859px @1024 / 342px @390. Overflow: 0 @1440, 0 @390, 245px @1024 (header-only — known shared-header issue, same on all pages).
- Screenshots: hero, Creative tiles, navy Conversion, Proof cases — all render as expected.

## Images (12, all 1920×1280, 0 blocks)

| Clone file | Blob SHA | Live file |
|---|---|---|
| public/images/shopee-hero.webp | 57d7fa3e91bf6bd08d77978c5eeca873d9012653 | shopee-seller-management-hero.jpg (1600×1100; night market, stalls, warm lights, Chinese signage) |
| public/images/shopee-tile-main.webp | 125810bbbfa07d2a5305379c5dcfd65c0a109858 | dzph-w3hlvvs297g (white studio set, white folding chair between potted palms, softbox lights) |
| public/images/shopee-tile-promo.webp | cba4e8e9a33111900727a140606c0d29cdacfda6 | dzph-rqmwnkrlvuw (hand holding sage green mug, laptop with pink/purple charts) |
| public/images/shopee-tile-spec.webp | 7ec4bc2151977ae28a4c27f8463db40a3524a6bf | dzph-cgpifh3fjoa (overhead desk, laptop, hands on keyboard + drawing tablet, colour swatches) |
| public/images/shopee-tile-lifestyle.webp | 4a87e51b0ae6a88e7327fe10e0a503e1479b6955 | dzph-dfubjaplwfi ("Ela De Pure" skincare bottles on wooden table with books, diffuser, branch) |
| public/images/shopee-tile-variation.webp | 3c1fdebfc364900da75a8d648731fb9b01e40e0e | dzph-jilcijlhm (rainbow wheel fan of colour sample cards on grey table) |
| public/images/shopee-tile-decoration.webp | dddd8a7c0f07e07b6b9e5a3be5fabf3beb79eae2 | dzph-u008d4jp2cy (hand with white stylus over black tablet, open design book, forest illustration) |
| public/images/shopee-tile-campaign.webp | af8cd1f18f2ef0e16d81a75844d3afaad8abfc0d | dzph-gtypaqyspya (woman with long braided hair drawing on pen display tablet, bookshelf) |
| public/images/shopee-tile-live.webp | 130bac6bf0ebae158a108da967c04f24f9182469 | dzph-ait5t1vbsbw (dark live-broadcast studio, camera operators silhouetted, blue stage lights) |
| public/images/shopee-case-aurelia.webp | 9167e0e3ed25763fa7afba38d85f6d055a3acd0f | dzph-xizz0erduuo (model in strapless silver satin dress, grey studio) |
| public/images/shopee-case-nutriblend.webp | 80d1ad668b6f3a236fe0114deb662d2d26c6231a | dzph-kwfyok6pyc0 (blank-label white supplement container, black lid, splashing blue water) |
| public/images/shopee-case-kitchenary.webp | 35dec3611344fb47febeaa048e03dbc84e62d53b | dzph-vi1je4rc8bg (busy kitchen, hanging frying pans, monstera, dish rack, red round board) |

Live-image notes: tile-1 alt "product styling set" is loose (actual: white studio set with chair + palms); tile-8 alt "group presenting in front of a camera" is wrong (actual: dark broadcast studio with camera crew); Kitchenary alt "frying pan on a hob" is loose (actual: busy kitchen). Clone matches the viewed scenes. Live hero carries "I ♥ HK"-style shirt text on a shopper — clone omits it (created image is a matching stand-in).

## CSS classes (.shp2-*)

`.shp2-page` (hero + sections), `.shp2-head`, `.shp2-hero-imgcol`, `.shp2-hero-stats`, `.shp2-hero-stat`, `.shp2-hero-stat-icon`, `.shp2-hero-btns`, `.shp2-tile` (+ `-blue` / `-orange` / `-lg`), `.shp2-card-head`, `.shp2-closing` (+ `-navy`), `.shp2-prob-grid`, `.shp2-prob-card`, `.shp2-services-grid`, `.shp2-service-card`, `.shp2-service-num`, `.shp2-list-card`, `.shp2-list-grid`, `.shp2-ops-grid`, `.shp2-ops-card`, `.shp2-tiles-grid`, `.shp2-tile-card`, `.shp2-bullets-card`, `.shp2-bullets-grid`, `.shp2-navy`, `.shp2-journey`, `.shp2-journey-item`, `.shp2-journey-chip`, `.shp2-journey-arrow`, `.shp2-timeline`, `.shp2-timeline-item`, `.shp2-timeline-chip`, `.shp2-timeline-arrow`, `.shp2-conv-grid`, `.shp2-conv-card`, `.shp2-check-navy`, `.shp2-steps-grid`, `.shp2-step-card`, `.shp2-step-num`, `.shp2-compare-head`, `.shp2-compare-row` (+ `-alt`), `.shp2-why-grid`, `.shp2-why-card`, `.shp2-case-grid`, `.shp2-case-card`, `.shp2-case-sub`, `.shp2-case-img`, `.shp2-case-gallery`, `.shp2-case-label`, `.shp2-case-metrics`, `.shp2-metric`, `.shp2-case-btns`, `.shp2-cta`, `.shp2-cta-btns`. FAQ override uses the descendant selector `.shp2-page .faq-list` (70%/880px). Case-name navy rule: `.shp2-case-card h3 a { color:#091325 }`.

## Gaps / known differences

- Created images are matching stand-ins, not pixel-identical to live photos.
- Pill/card icons are closest Font Awesome equivalents, not live's hand-drawn SVGs.
- FAQ questions render as `<button><span>` vs live H3.
- Clone shows full 3:2 frames; live crops hero 16/9, tiles/cases 16/10.
- Live hero shirt text omitted (see above).
- @1024 horizontal overflow 245px is the shared header, not this page.
