# DHgate B2B Agency — extraction note (Batch 3 page 22 of 22 — LAST page of Batch 3)

Route: `app/dhgate-b2b-agency/page.tsx` · CSS prefix `.dhg-*` (160 lines, globals.css before `/* Footer */`)
Live: https://dazzlecommerce.com/dhgate-b2b-agency/ · WordPress page id 1234
Title: "DHgate Agency | Seller & Wholesale Store Management" · og:updated_time 2026-09-04T08:36:44-05:00
Twitter: "Time to read" / "Less than a minute"

## Variant verdict: WHOLESALE variant — 53rd confirmed
Walkthrough (browser task d1aec88f, 2026-12-02 02:36–02:40 PST) vs served HTML control:
verdict.py: 31 of 80 walkthrough strings OUT in control (49 IN; 2 apparent OUTs — §2 closing + §5 closing — are link-split spacing artifacts, flex-verified IN).
Walkthrough strings OUT in control (clone uses control):
- §1 card 3 "…quietly restricting exposure across the whole account." → control "…across the whole store."
- §2 intro "…carry as much weight as traffic — so the services are built around those, not around listing volume." → control "…carry the most weight, so that is where the emphasis sits."
- §3 intro "…chooses on level, rating, response history and whether the store looks like a supplier. We treat those as commercial assets." → control "…checks rating, dispute rate and shipping performance before they read a single product description."
- §4 intro "The listing has to work for someone buying three units to test and someone ordering three hundred to resell." → control "…which makes the lot and price structure the most important thing on the page."
- §4 closing "…exact buyers who would have become repeat accounts." → control "…exact buyers who would have grown into volume accounts within a year."
- §5 intro "…and it is unforgiving about gaps in the first two." → control "…and seller performance together. Keyword work alone addresses one of five."
- §6 intro "…and fails when one campaign carries the whole catalog on a single budget." → control "One campaign carrying the whole catalog is the most common inherited mistake."
- §7 intro "…and each stage needs its own response." → control "…through messaging, samples and reliable delivery."
- §7 closing "…trace back to something the buyer could not find before ordering." → control "…trace back to a specification the buyer could not find before ordering."
- §8 intro "…so they need to know exactly what it is, how big it is and what arrives in the carton." → control "…so they need to know exactly what arrives. Eight asset types below, in the order they usually earn their production cost."
- §9 intro "…duty treatment are part of the product — not an afterthought." → control "…duty treatment are commercial decisions rather than logistics admin. Getting them wrong shows up in your dispute rate before it shows up in your margin."
- §9 closing "…it is the parcel arriving on time and as described." → control "…it is the parcel arriving as described, on time, without a case being opened."
- §10 intro "…restrict exposure before a buyer ever sees the listing — so they are monitored weekly, component by component." → control "…restrict exposure directly, so this is watched weekly rather than quarterly."
- §11 intro "…because visibility on this platform is gated by performance, not bought around it." → control "…because visibility on this platform is gated by performance before it is gated by relevance."
- §11 step 01 "…dispute history and contribution per product line." → control "…dispute history and shipping performance reviewed together. You keep the document either way."
- §11 step 02 "…a landed-cost contribution model with shipping and duty treatment." → control "…a landed-cost contribution model with commission, shipping, duty and disputes in it."
- §11 step 03 "…sequenced by impact." → control "…with named owners and stage targets."
- §11 step 04 "…buys clicks and disputes, not orders." → control "…buys clicks and disputes in roughly equal measure."
- §11 step 06 "…or new corridors." → control "…or additional destination markets."
- §11 closing "…and it is the one most sellers skip." → control "…and it is almost always a listing-accuracy problem rather than an operations one."
- §13 card 1 "…not as a set of listings." → control "…not as a shop window."
- §14 Vantail CHALLENGE "Traffic was healthy, qualified inquiries were not." → control "Traffic was healthy and conversion was near zero."
- §14 Vantail STRATEGY "…present the tiers visually so buyers self-qualify." → control "…present the tiers visually on every listing."
- §14 Vantail RESULT "…the entry tier now the first purchase for three in four new buyers." → control "…the entry tier now the first purchase for three quarters of new accounts."
- §14 Lumeo CHALLENGE "…voltage and fitting details that were nowhere in the listing." → control "…voltage and fitting compatibility not stated anywhere on the listing."
- §14 Corsa CHALLENGE "…so nothing could be judged, paused or scaled on its own numbers." → control "…so nothing could be judged, paused or scaled on its own performance."
- §14 Corsa STRATEGY "…and set bids by contribution." → control "…and reprice on landed cost."
- CTA lead "…and the contribution each product line actually makes. You get a prioritised fix list and a realistic forecast, whether or not you engage us." → control "…and your real landed economics, and tell you which two things to fix first — whether or not you hire us." (also: "sponsored advertising" in the walkthrough lead → control says just "advertising")
- Footer intro "grow profitably across the platforms their customers actually buy on" → control is the LONG version (shared Footer already carries it).
Walkthrough claims CONFIRMED by control: header CTA calendly.com/dazzlecommerce/30min (1×, /strategy-call 3× are /book-a-strategy-call/ footer links, dazzle-commerce/strategy-call 0×); `<table` 0× (Fit is div rows); CTA tail "whether or not you hire us" 1×; /services/ prefixes ALL 0×, bare slugs /ecommerce-management/ 5×, /ecommerce-seo/ 5×, /ecommerce-ppc/ 5×, /ecommerce-creative-content/ 5×, /ecommerce-marketing/ 4×; /platforms/ slugs ALL 0×, real slugs /alibaba-b2b-agency/ 5×, /1688-b2b-agency/ 4×, /made-in-china-b2b-agency/ 4×, /aliexpress-seller-management/ 6×; §2 card 08 → /ecommerce-marketing/ (NOT /services/conversion-optimization/); FAQ answers all 8 IN (walkthrough FAQ was accurate); hero file dhgate-b2b-agency-hero.jpg 4×; case names NOT linked (plain H3).

## Structure: 17 blocks (hero + 15 sections + CTA), 16 H2s
B2B shape with its own twists. Hero pill EXISTS in control — icon-list chip, `fas fa-list-check`, "DHgate Seller Management".
- §1 Problem (12 cards, white, 100px) · §2 Services (8, #F7F9FC) · §3 Profile (9 bullets, #F7F9FC, NO image) · §4 Catalog (4 sub-groups, white) · §5 Organic (9 bullets, #F7F9FC) · §6 Paid (9 bullets, white) · §7 Pipeline (NAVY #091325, 84/88; funnel Visibility → Buyer inquiry → Sample order → First wholesale order → Repeat account as H4 chips + 4 sub-groups) · §8 Content (8 tiles, white) · §9 Cross-Border (6 step H4s + 4 sub-groups, #F7F9FC) · §10 Health (9 bullets, white, NO closing) · §11 How It Works (6 steps, step 04 "Setup & Optimize", step 05 "Market & Manage", step 06 "Measure & Scale", #F7F9FC) · §12 Fit (header row + 8 div rows, white) · §13 Why Us (8, #F7F9FC) · §14 Proof (3 cases, white) · §15 FAQs (8, white) · CTA gradient panel (90/100).
- All §4/§7/§9/§11 closings are PLAIN lines. §10 has NO closing line.

## Icons (all resolved from live HTML: `<i>` classes + inline SVG `e-fas-*` classes; every icon widget is elementor-view-framed)
- Pills: hero fa-list-check, Problem fa-triangle-exclamation, What We Do fa-layer-group, Profile fa-store, Catalog fa-box-open, Organic fa-magnifying-glass, Paid fa-bullseye, Pipeline fa-user-group, Content fa-camera, Cross-Border fa-arrow-trend-up, Health fa-shield-halved, How It Works fa-diagram-project, Fit fa-compass, Why Us fa-award, Proof fa-chart-line, FAQs fa-circle-question.
- Hero stats: fa-file-signature / fa-store / fa-boxes-stacked / fa-box.
- Problem (12): fa-scale-unbalanced, fa-clock, fa-star-half-stroke, fa-scale-balanced, fa-list-check, fa-truck-plane, fa-magnifying-glass-minus, fa-rectangle-ad, fa-copyright, fa-boxes-stacked, fa-chart-pie, fa-users-slash.
- Services (8): fa-gears, fa-boxes-stacked, fa-magnifying-glass-chart, fa-rectangle-ad, fa-comments-dollar, fa-camera, fa-truck-fast, fa-chart-column.
- Catalog sub-groups: fa-magnifying-glass, fa-align-left, fa-layer-group, fa-wand-magic-sparkles.
- Cross-Border sub-groups: fa-earth-americas, fa-truck-plane, fa-calculator, fa-arrows-rotate. Pipeline funnel + Cross-Border journey steps use fa-arrow-right separators.
- Why Us (8): fa-handshake, fa-layer-group, fa-shield-halved, fa-truck-plane, fa-calculator, fa-chart-line, fa-file-invoice, fa-globe.
- Icon tiles SOLID: all framed. Framed rule = solid #0B5BF4 bg / pale #EFF4FD icon (blue); Problem = solid #F97316 / pale #FFF1E7 (orange). Matches Alibaba/Made-in-China.

## Links (control-verified per element)
- Hero: /ecommerce-audit/ + /pricing/. §2 titles: 01 → /ecommerce-management/, 03 → /ecommerce-seo/, 04 → /ecommerce-ppc/, 06 → /ecommerce-creative-content/, 08 → /ecommerce-marketing/ (02, 05, 07 no link).
- §2 cross-ref: Alibaba.com → /alibaba-b2b-agency/, 1688 → /1688-b2b-agency/, Made-in-China → /made-in-china-b2b-agency/, AliExpress → /aliexpress-seller-management/, all platforms we support → /platforms/.
- §3 closing → /ecommerce-management/; §5 closing → /ecommerce-seo/; §6 closing → /ecommerce-ppc/; §8 closing → /ecommerce-creative-content/.
- §13 last card: AliExpress → /aliexpress-seller-management/, Alibaba.com → /alibaba-b2b-agency/.
- §14: "Read the full case studies" → /case-studies/, "See the portfolio" → /portfolio/. Case names NOT linked (plain H3).
- FAQ intro → /faqs/. FAQ Q7 answer links: AliExpress → /aliexpress-seller-management/, all platforms we support → /platforms/.
- CTA: /ecommerce-audit/ + /pricing/. Header CTA calendly.com/dazzlecommerce/30min (shared Header, unchanged).

## Images (12, all 1920×1280 webp, created to match VIEWED live files, alts verbatim)
Live files all /2026/09/:
- dhg-hero.webp — live `dhgate-b2b-agency-hero.jpg`: a pile of brown cardboard cartons sealed with bright blue packing tape, dramatic light.
- dhg-tile-main.webp — `dzph-w3hlvvs297g`: a white photo studio set — white folding chair, two potted palms, softbox lights at the top corners. (Walkthrough file dzph-hzptdgsqj6p is 0× in control.)
- dhg-tile-scale.webp — `dzph-m779tneoskc`: a chrome/yellow tape measure on white, tape extended diagonally. Clone omits the brand text.
- dhg-tile-spec.webp — `dzph-xihqik6rd9k`: a large desktop monitor on a wooden desk showing mobile app design mockups, light blue mug beside it. (Walkthrough file dzph-hv5v7p7t6i is 0× in control.)
- dhg-tile-variation.webp — `dzph-t2kofvww3g0`: a wall of paint colour swatch cards in columns (greens, blues, pinks, creams). (Walkthrough file dzph-gjgy9ejv8r9 is 0× in control.)
- dhg-tile-material.webp — `dzph-ykuloqnd6cm`: a photo studio set dressed for a Christmas shoot — green backdrop, fairy lights, small trees, gift boxes, camera slider track. (Walkthrough file dzph-l2z1u8m2x9v is 0× in control.)
- dhg-tile-lot.webp — `dzph-gthsas4oyc0`: open empty brown cardboard cartons, angled top-down view. (Walkthrough file dzph-3v0w1aol8x2 is 0× in control.)
- dhg-tile-tier.webp — `dzph-syo5eazbrls`: a designer viewing technical lamp drawings on a large monitor in design software. Clone omits the monitor-bezel brand sticker. (Walkthrough file dzph-d4v8g4e2e is 0× in control.)
- dhg-tile-banner.webp — `dzph-osilnlacwyg`: two men at desktop computers in an office, one in a yellow shirt, whiteboard and clock behind.
- dhg-case-vantail.webp — `dzph-jiajm8sts04`: a flat lay on dark wood — grey canvas roll-top backpack centre, brown leather boots, tan shirt, sunglasses, baseball glove, two film cameras. (Alt "Leather boots photographed as a product pair" understates the scene; clone matches the viewed flat lay, brand text omitted.)
- dhg-case-lumeo.webp — `dzph-3jn4qmccgw`: workers operating a large green industrial press on a factory floor.
- dhg-case-corsa.webp — `dzph-hlvji5wmoqy`: black-and-white studio shot of a model in a tailored blazer and trousers, hand in pocket.
Gaps (honest): created images are matching stand-ins, not pixel-identical. Tile/case alts are mismatched to captions on live (studio sets for "Main product image"/"Material & detail shots", monitors for "Specification graphics"/"Tier pricing graphics", paint swatches for "Variation imagery", boots flat lay for phone accessories, factory press for LED lighting, tailored blazer for activewear). Clone matches viewed scenes, alts kept verbatim. Pill/card icons are FA equivalents of live's inline SVGs.

## Verification (Playwright, localhost:4174)
- Build: exit 0 (rebuilt after a one-word CTA fix — control says "advertising", not "sponsored advertising"). Literal `\u2014` / `\u2019` in built HTML: 0.
- Copy audit: live 351 lines, 0 missing (first pass: 13 missing — 4 link-split spacing artifacts, 8 collapsed-FAQ answers, and the real CTA "sponsored advertising" miss, fixed from control).
- Links main: live 15, built 15 exact, 0 external.
- FAQ: Q 8/8, A 8/8 verbatim vs JSON-LD. Accordion single-open verified (click 1 → 1 open, click 2 → 1 open).
- H1: 53px, left, x=144. H2s: 16 checked, 0 bad (44px center, offset 0). Pills: 16, 0 off-center (excl hero).
- Images: 12/12 naturalWidth 1920 (first pass, no lazy-load artifact).
- FAQ widths: 806px @1440 / 859px @1024 / 342px @390.
- Overflow: 0 @1440 / 245 @1024 / 0 @390. The 245px @1024 is the known shared-header overflow — header-only, same on every platform page, flagged to Alif 2026-11-30.
- `<table>` in main: 0. wp-content refs in built HTML: 0.
- Screenshots: shot-hero.png, shot-pipeline.png (navy), shot-tiles.png, shot-proof.png, shot-faq.png (Q7 open), shot-cta.png.
