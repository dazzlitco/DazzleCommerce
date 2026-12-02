# Brisbane eCommerce Agency — extraction note

- Route: `app/ecommerce-agency-brisbane/page.tsx` (new)
- Live URL: https://dazzlecommerce.com/ecommerce-agency-brisbane/
- Live page id: 2232 · LiteSpeed CSS: `post-2232.css` (255,387 B) · live HTML `live-bri.html` (426,059 B)
- Title: "eCommerce Web Design Brisbane | eCommerce Agency | Dazzle"
- Meta description (live, used verbatim): "eCommerce web design and SEO for Brisbane and Queensland brands. Shopify builds, zone-based freight that protects margin, marketplace growth."
- Canonical: https://dazzlecommerce.com/ecommerce-agency-brisbane/ · no `og:updated_time` (metadata omits `modifiedTime`)
- Variant: **55th WHOLESALE** — verdict.py raw 34 IN / 44 OUT of 78 walkthrough strings; 3 OUTs are link-adjacent spacing artifacts (S6 closing, FAQ A5, FAQ A7 — control renders a space before the final period) → true **37 IN / 41 OUT**. Clone uses control copy throughout.
- `0 <table>` in control. Stray word "desktop" at the very bottom of live page (not cloned — footer chrome).

## Copy audit (local verify, `~/workspace/brisbane/verify.py`)

- Live sentences: **185/185 IN** built main text (every P/LI/H1–H4 line from the control text dump, split into sentences).
- FAQ: **8/8 verbatim vs JSON-LD** (questions + answers).
- Links (main content): **40/40 distinct live links present, 0 missing, 0 extra internal, 0 external**.
- Build: `npm run build` exit 0. Built HTML grep for literal `\u2014` / `\u2019`: 0.
- H1: 53px left @1440 (40 @1024, 32 @390). H2s: 44px, centered, except §6 Why Us left-aligned per live CSS (36 @1024, 30 @390).
- Pills: all centered (offset 0) except hero pill (left, by design) and §6 pill (left, split header).
- FAQ width: 806px @1440 / 859px @1024 / 342px @390.
- Overflow: 0 @1440, 0 @390. @1024: 245px — confirmed header-only (`.header-actions` phone + CTA row, right edge 1269px); no element inside `<main>` overflows. Same known shared-header issue flagged to Alif 2026-11-30.
- Images: **11/11 naturalWidth > 0** at 1440/1024/390 after scroll-through. Full-page captures show below-fold lazy images blank until scrolled (known artifact); element screenshots confirm delivery, cases and why-us images render.

## Walkthrough-vs-control differences (clone uses control)

Walkthrough OUT in control (41 strings, key ones):
- §1 intro rewritten: "…and beyond them sits a state the size of several European countries. A store built on a single national shipping rule quietly loses money the further north an order comes from."
- §2 intro tail: "open any card for the full method" (not "priced for contribution margin, not for activity"). ALL 9 §2 card bodies rewritten. §2 closing: "…so the gaps between three separate suppliers never become your problem."
- §3 intro + all 3 card bodies rewritten. §4 intro rewritten (Yatala and Acacia Ridge warehousing belt, "North of Rockhampton"). §4 PROMISE body adds "For far north Queensland an honest six days beats a hopeful three that fails more often than it lands." §4 EXPERIENCE body: "…They predict a second order better than most advertising does." §4 closing: "…the carrier cannot hold."
- §5 steps 01/02/04/05/06 rewritten; step 06 embeds the links sentence. §5 closing: "No quiet handover to a junior pod" (not "junior team").
- §6 card 2 body: "…because in Queensland they decide margin more than creative does."
- §7 case CHALLENGE/STRATEGY/RESULT bodies mostly rewritten (case 1 RESULT IN). Case 3 keeps live's slip "the brand own resellers" verbatim.
- FAQ A1 rewritten ("Thresholds set by zone and product weight…"). CTA lead: "…You will get a straight read on what is worth fixing first — and what is not worth doing at all." (no tail either way).
- Walkthrough IN (correct): hero intro + all 4 bullets, §1 bullets + stats, §5 intro + step 03, §6 intro/card 1/card 3, §7 intro + case 1 RESULT + SERVICES lines, FAQ A2/A3/A4/A6/A8, §4 bullets, §6 closing.
- Walkthrough false patterns confirmed again: header CTA /strategy-call 0× in control (control /30min, 1×; the 3 `strategy-call` hits are /book-a-strategy-call/ footer links); footer intro variant 0× (control LONG version); §2 card 08 /creative-content/ 0× → control /ecommerce-creative-content/; card 09 /marketplace-management/ 0× → control /marketplace-management-marketing/; hero file walkthrough /2025/11/au-hero.jpg wrong → control /2026/09/au-hero.jpg.

## Control-proven links

- §2: 01 /ecommerce-management/, 02 /ecommerce-marketing/, 03 /ecommerce-seo/, 04 /ecommerce-ppc/, 05 /conversion-rate-optimization/, 06 /email-retention-marketing/, 07 /ecommerce-development/, 08 /ecommerce-creative-content/, 09 /marketplace-management-marketing/.
- §3: Shopify /shopify-agency/, WooCommerce /woocommerce-agency/, BigCommerce /bigcommerce-agency/, Adobe Commerce /adobe-commerce-agency/, Wix /wix-agency/, Squarespace /squarespace-agency/; Amazon /amazon-agency/, eBay /ebay-store-management/, Etsy /etsy-shop-management/, TikTok Shop /tiktok-shop-agency/, All marketplaces /marketplace-management-marketing/; SEO /ecommerce-seo/, PPC /ecommerce-ppc/, CRO /conversion-rate-optimization/, Email & retention /email-retention-marketing/.
- §4: eCommerce management → /ecommerce-management/, CRO → /conversion-rate-optimization/, Email & retention → /email-retention-marketing/, Creative & content → /ecommerce-creative-content/.
- §5 step 06: "national picture is on our Australia page" → /ecommerce-agency-australia/, Sydney → /ecommerce-agency-sydney/, Melbourne → /ecommerce-agency-melbourne/.
- §6 closing: "the case studies" → /case-studies/, "what engagements cost" → /pricing/.
- §7: ALL THREE case titles linked — Kitchenary → /kitchenary-home-kitchen-shopify-usa/, NutriBlend → /nutriblend-supplements-retention-uk/, Vac & Vacuums → /vac-vacuums-amazon-marketplace-europe/ (navy rule `.bri-case-card h3 a { color:#091325}`). "Read the full case studies" → /case-studies/, "See the portfolio" → /portfolio/.
- FAQ in-text links: Q2 marketplace management → /marketplace-management-marketing/; Q4 Amazon → /amazon-agency/, eBay → /ebay-store-management/; Q5 platform page → /platforms/; Q7 pricing page → /pricing/.
- Hero + CTA buttons → /contact/ + /pricing/.

## Control-proven layout (post-2232.css)

- H1 53px/800/1.1/-1.8px, text-align:start, steps 40/32. H2s 44px/800/1.15/-1px, center except §6 (text-align:start), steps 36/30. CTA H2 white #FFF (gradient panel).
- Hero 86/90 #F7F9FC, steps 72/56. §1/§2 sections 100px (72/56); §2 bg #F7F9FC; §4 bg #F7F9FC; §5 bg #F7F9FC; §1/§3/§6/§7/§8 white.
- Hero stat values 23px blue #0B5BF4 (steps 21/20); market stat values 44px blue (steps 38/34); case metrics 26px green #0D9668 (steps 24/23); service H3 18px navy, service num 13px blue; channel H3 19px; delivery H3 21px; case label 11.5px blue; why-us H3 18px.
- FAQ 70%/max-width 880px centered (dz-site-fixes inline CSS).
- §6 Why Us is a SPLIT header like London: container c1c41fc flex-row, header column 5599cbb width 52% (H2/pill/intro left), image column 197d0c2 width 43%. §1 split is lists 52% / image 43%.
- Icon tiles SOLID blue: ALL icon widgets are `elementor-view-framed`, every element-id framed rule = `background-color:#0B5BF4` (stacked = #EFF4FD bg).
- Icons (from live SVG/`<i>` class names): hero pill fa-arrow-trend-up; hero stats fa-globe / fa-store / fa-chart-column; §1 pill fa-globe; §2 pill fa-layer-group; service tiles 01 fa-store, 02 fa-bullhorn, 03 fa-magnifying-glass, 04 fa-rectangle-ad, 05 fa-arrow-up-right-dots, 06 fa-envelope-open-text, 07 fa-code, 08 fa-palette, 09 fa-shop; §3 pill fa-compass; §4 pill fa-truck-fast; §5 pill fa-diagram-project; §6 pill fa-award; why-us tiles fa-diagram-project / fa-truck-fast / fa-chart-line; §7 pill fa-chart-line; §8 pill fa-circle-question.
- Hero image widget CSS has NO aspect-ratio (natural 3:2) — clone hero img is `width:100%; height:auto;`, NOT London's `aspect-ratio: 16 / 9`. Market image 4/3 radius 18 (16/10 ≤1024).

## Images (11, all 1920×1280 webp, created to match viewed live scenes)

| Clone file | Live file | Scene (viewed) |
|---|---|---|
| bri-hero.webp | /2026/09/au-hero.jpg (1400×933) | Man with glasses in light blue shirt packing small boxes at a wooden desk, laptop, black high-top sneaker on boxes |
| bri-skyline.webp | /2026/10/brisbane-skyline-river-1024x768.webp | Brisbane CBD aerial, river, white cable-stayed pedestrian bridge, blue sky |
| bri-channel-store.webp | /2026/09/au-channel-dtc-1024x682.jpg | Woman with long blonde hair packing black high-top sneakers at a desk, laptop, printer |
| bri-channel-market.webp | /2026/09/au-channel-marketplace-1024x731.jpg | Cluttered stockroom corner, stacks of small brown boxes by a bright window, metal shelving |
| bri-channel-acq.webp | /2026/09/au-channel-growth-1024x682.jpg | Tablet on light wooden desk showing a Google Analytics dashboard, rising line chart |
| bri-delivery-promise.webp | /2026/09/au-shipping-1-1024x731.jpg | B&W courier from behind loading parcels in a van, hand truck, bicycle at left |
| bri-delivery-experience.webp | /2026/09/au-shipping-2-1024x682.jpg | Cardboard box with red FRAGILE label at a pale blue-grey door in a brick wall |
| bri-whyus.webp | /2026/09/au-why-team-1024x576.jpg | Three business people meeting around a table with a laptop |
| bri-case-kitchenary.webp | /2026/08/cases-Kitchenary.webp | Bright modern kitchen, red enamel cookware on white island/shelves (alt is the wrong team-scene text, kept verbatim) |
| bri-case-nutriblend.webp | /2026/08/cases-Nutriblend.webp | Retail checkout, bearded man behind white counter with card terminal, woman paying by phone (alt kept verbatim) |
| bri-case-vac.webp | /2026/08/cases-VAC-Vacuums.webp | Black over-ear headphones on a bright yellow background (alt kept verbatim) |

Local blob SHAs (`git hash-object`):
- page.tsx: `2c8771732cb7d8c507b14c28f6a67e33db0253b1`
- globals.css: `1f03dda95b88d910fc99cdb5188bb0fa683a7c9f`
- bri-hero.webp: `22a9ac11aaa724188e3147ff9c3628ba39de1b43`
- bri-skyline.webp: `92a384a7c81e7c3c18d0c8933c5fa2e826f2e389`
- bri-channel-store.webp: `d4205debc7e03aeaa2bd9fff6a2d9b30b0d6b8cc`
- bri-channel-market.webp: `33d31968e2bde7bfb9aff5b355e0cd24bebe8a2f`
- bri-channel-acq.webp: `57fa1cb3c923648b15f4ea87ddae97527e4bf246`
- bri-delivery-promise.webp: `62a6f5d561fe5cd0351bcffc0e1e21405f7d4fff`
- bri-delivery-experience.webp: `4f9f3ce93247099b477369f488a756b306083c5c`
- bri-whyus.webp: `d478bf58d476ed85758a9dceec327444260fb92b`
- bri-case-kitchenary.webp: `c4ea6b4a3ccf98289cac7cb859a6b2e14f91d459`
- bri-case-nutriblend.webp: `8aa70ab8616b65958514d48e0bbb22b91ea31910`
- bri-case-vac.webp: `cf8d952c647473992c7b56ffa1e1281b98d63a00`

Notes:
- bri-case-vac.webp was generated square (1600×1600) and center-cropped to 1920×1280 with PIL.
- No image generation was blocked. No dead `media-generation-*.json` sidecars left in `public/images/`.
- Live case alts are wrong on live (team scenes); clone matches the viewed photos and keeps the alts verbatim, same as London.
- §1 stats keep live's odd pairings verbatim: "5" (no %) Queensland metro share; "80%+ Mobile sessions" with sub-label "Of national online spend".

## CSS classes

`.bri-page` + `.bri-head` / `.bri-head-left` / `.bri-hero-imgcol` / `.bri-hero-stats` / `.bri-hero-stat` / `.bri-hero-stat-icon` / `.bri-hero-btns` / `.bri-tile` / `.bri-tile-blue` / `.bri-closing` / `.bri-link-rows` / `.bri-market-split` / `.bri-market-lists` / `.bri-market-img` / `.bri-market-stats` / `.bri-market-stat` / `.bri-service-grid` / `.bri-service-card` / `.bri-service-top` / `.bri-service-num` / `.bri-channel-grid` / `.bri-channel-card` / `.bri-channel-img` / `.bri-deliv-grid` / `.bri-deliv-card` / `.bri-deliv-img` / `.bri-deliv-eyebrow` / `.bri-step-grid` / `.bri-step-card` / `.bri-step-num` / `.bri-why-split` / `.bri-why-img` / `.bri-why-grid` / `.bri-why-card` / `.bri-case-grid` / `.bri-case-card` / `.bri-case-sub` / `.bri-case-img` / `.bri-case-label` / `.bri-case-metrics` / `.bri-metric` / `.bri-case-btns` / `.bri-cta`. Block sits immediately before `/* Footer */` in `app/globals.css`, mirroring the actual `.lon-*` block (hero stats 2-col grid + `min-width: 0`, vertical hero check-list, 4-col services grid, 44px market stat values, dark #1B2437 link rows) with the one deliberate difference noted above (hero img no aspect-ratio).

## Gaps / known deviations

- Created images are matching stand-ins, not pixel-identical to the live photos.
- Pill/card icons are closest Font Awesome equivalents, not live's hand-drawn SVGs.
- FAQ questions render as `<button><span>` vs live H3.
- Shared-header 1024px overflow (245px) is pre-existing on all pages, not introduced here.
- Case image alts on live describe team scenes while the photos are kitchen/checkout/headphones; clone keeps the live alts verbatim and matches the viewed photos.
