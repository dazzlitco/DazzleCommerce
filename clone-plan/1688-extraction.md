# 1688 B2B Agency — extraction note

- Route: `app/1688-b2b-agency/page.tsx` (1,278 lines) + new `.s88-*` CSS block (163 lines) before `/* Footer */` in `app/globals.css`.
- Live source: https://dazzlecommerce.com/1688-b2b-agency/ — page id 1232, HTML 523,249 bytes (`~/workspace/1688/live-1688.html`), LiteSpeed CSS `post-1232.css` (439,990 bytes), FAQ JSON-LD `faq-jsonld.json`. Walkthrough: browser task 285d00cb, 2026-12-02 02:04–02:07 PST.
- Metadata: title "1688 Agency | Supplier Store & Wholesale Management", canonical https://dazzlecommerce.com/1688-b2b-agency/, description "1688.com agency: supplier storefront management, wholesale catalog and tiered pricing, search visibility, Wangxiaobao advertising and inquiry handling.", modifiedTime 2026-09-04T08:36:28-05:00, twitter "Time to read / Less than a minute".

## Variant verdict — 51st WHOLESALE
Walkthrough strings 59/98 IN, 39 OUT (`~/workspace/1688/verdict.py`, parent to re-run). The walkthrough landed on a wholesale A/B variant: nearly every intro, closing, step body, case body and FAQ answer was rewritten. Clone uses control copy throughout; 0 walkthrough-only strings in the built page.

Walkthrough claims proven WRONG against control:
1. §2 card 06 → /creative-content/ bare — 0× in control; control is /ecommerce-creative-content/ (5×). Same for the §8 closing.
2. §2 cross-sell "Alibaba.com" → /alibaba-agency/ and "Made-in-China" → /made-in-china-agency/ — both 0×; control is /alibaba-b2b-agency/ (6×) and /made-in-china-b2b-agency/ (4×).
3. §9 Cross-Border Buyers link "Alibaba.com" → /alibaba-agency/ — 0×; control /alibaba-b2b-agency/.
4. §13 last card links "Alibaba.com" → /alibaba-agency/ and "AliExpress" → /aliexpress-agency/ — both 0×; control /alibaba-b2b-agency/ and /aliexpress-seller-management/ (4×).
5. Hero image file /2025/11/dazzlecommerce-1688-hero.webp — control file is /2026/09/1688-b2b-agency-hero.jpg.
6. All 11 content/case image URLs — the walkthrough saw only 1×1 GIF placeholders (grey boxes); control files are all /2026/09/dzph-*-1024x683.jpg, found via data-src/srcset and downloaded + viewed.
7. CTA lead tailless ("then give you a written plan for the next quarter") — 0×; control is the gradient panel WITH the tail: "…and tell you which two things to fix first — whether or not you hire us."
8. Footer intro "grow with data-driven strategy, creative execution, and measurable results" — 0×; control is the LONG intro (1×). Shared Footer already carries it.
9. Header CTA → calendly /strategy-call — 0×; control is /30min (1×). The 3× "strategy-call" hits are /book-a-strategy-call/ footer links.
10. FAQ answers — Q1, Q3 (control says "Yes…" to sourcing help; walkthrough said "No"), Q4, Q5, Q6, Q7 all rewritten in the variant; control answers taken from JSON-LD (page HTML matches JSON-LD).
11. §12 Fit is a real `<table>` — 0 `<table>` in served HTML; div rows built.
12. Intros/closings/step bodies rewritten throughout: hero intro, §2/§3/§4/§5/§6/§7/§8/§9/§10/§11 intros, §4/§7 closings, §11 steps 01/02/03/06, §13 card 1, §14 case bodies (Yuhang CHALLENGE/STRATEGY/RESULT, Chenxi CHALLENGE/RESULT, Ruiying STRATEGY/RESULT).

## Structure — 17 blocks (hero + 15 sections + CTA), 16 H2s
B2B shape (no Operations/Conversion/Campaigns): hero, §1 Problem (12), §2 Services (8), §3 Profile (9 bullets, no image), §4 Catalog (4 sub-groups + closing line), §5 Organic (9 bullets), §6 Paid (9 bullets), §7 Pipeline NAVY (5-step funnel + 4 sub-cards), §8 Content (8 tiles + 8 bullets), §9 Buyers NEW (6-item strip + 4 sub-groups), §10 Health (9 bullets, NO closing line), §11 How It Works (6 steps), §12 Fit (8 div rows), §13 Why Us (8), §14 Proof (3 cases), §15 FAQ (8), CTA gradient panel.
- Hero: pill EXISTS in control (icon-list chip, inline SVG `e-fas-users`; clone uses fa-users), H1 "1688 Agency for Domestic Chinese Wholesale Growth" 53px, buttons "Book a 1688 audit" → /ecommerce-audit/ + "See pricing" → /pricing/, stats +2.9x Qualified inquiries / <30m Wangwang response / +38% Repeat order rate / 3.4x Ad-sourced leads.
- Section backgrounds per control: hero #F7F9FC; Services #F7F9FC; Profile #F7F9FC; Organic #F7F9FC; Pipeline #091325 navy; Buyers #F7F9FC; How It Works #F7F9FC; Why Us #F7F9FC; all others white.
- §7 Pipeline: funnel chips are translucent white `rgb(255 255 255 / .07)` with fa-arrow-right separators in #5D9BFF; 4 sub-cards are translucent `rgb(255 255 255 / .05)` with blue-check lists (#5D9BFF checks); closing line #A9B5C8 centered.
- §9 Buyers strip: white card (#FFF) with 6 H4 labels (Segment choice → Price ladder → Content fit → Acquisition → Sample cycle → Repeat account) separated by blue fa-arrow-right icons; 4 sub-groups with icons (users-viewfinder, tags, truck-fast, globe); Cross-Border Buyers bullet 3 links "Alibaba.com" → /alibaba-b2b-agency/.
- §4/§7/§9/§11 closings are PLAIN centered lines (text-editor widgets, 15.5px, #6B7280; §7 closing #A9B5C8 on navy) — not callout cards.
- §11 step 05 is "Advertise & Acquire". §12 Fit: header row (navy) + 8 alternating div rows, 0 `<table>`.
- §14 cases: Yuhang Hardware, Chenxi Textiles, Ruiying Homeware — NO case name linked (plain H3); labels CHALLENGE/SERVICES/STRATEGY/RESULT (3× each in control).
- Pill icons: hero fa-users, Problem fa-triangle-exclamation, Services fa-layer-group, Profile fa-compass, Catalog fa-box-open, Organic fa-magnifying-glass, Paid fa-bullseye, Pipeline fa-calendar-days, Content fa-camera, Buyers fa-user-group, Health fa-shield-halved, How It Works fa-arrow-trend-up, Fit fa-map-location-dot, Why Us fa-award, Proof fa-chart-line, FAQs fa-circle-question.
- Icon tiles SOLID: framed = solid blue #0B5BF4 with pale icon #EFF4FD (119 framed widgets, 0 stacked in HTML); Problem cards solid orange #F97316 with pale icon #FFF1E7 (12 orange-framed widgets, one per card). Hero stat icons: file-signature, clock, fa-repeat, fa-chart-column.
- Problem icons (in order): cart-shopping, comments, layer-group, id-badge, language, list-check, magnifying-glass-minus, rectangle-ad, truck-ramp-box, clock, chart-pie, users-slash.
- Services icons: gears, boxes-stacked, magnifying-glass-chart, rectangle-ad, comments-dollar, camera, truck-fast, chart-column. Catalog icons: magnifying-glass, align-left, layer-group, wand-magic-sparkles. Why Us icons: handshake, stopwatch, layer-group, language, filter, chart-line, file-invoice, globe.
- Odd wording kept verbatim from control: Problem card 2 "…before you open the client."; Problem intro "…foreign-owned suppliers usually have ten of them."

## Images — 12, all 1920×1280, all first try, 0 blocks
All live files downloaded to `~/workspace/1688/live-imgs/` and viewed; clone matches viewed scenes, alts kept verbatim.
- hero `1688-hero.webp` (blob `70be86c5`; live `1688-b2b-agency-hero.jpg`, 1600×1100 — automated warehouse: multi-level conveyor belts with cardboard boxes, yellow safety railings, steel walkways, cool blue-grey).
- tile-main `1688-tile-main.webp` (blob `c802f1b7`; live `dzph-ka8gj7iammk` — plain white ceramic bowl on white background, soft shadow).
- tile-spec `1688-tile-spec.webp` (blob `4336a697`; live `dzph-u008d4jp2cy` — open design book with dark green forest illustration + black tablet with white stylus, icon sheets).
- tile-ladder `1688-tile-ladder.webp` (blob `3b508462`; live `dzph-gtypaqyspya` — young woman artist drawing on a large digital tablet at a wooden desk in a bright studio, bookshelves).
- tile-factory `1688-tile-factory.webp` (blob `10dd17ba`; live `dzph-0rzxojv2hak` — BLACK-AND-WHITE vintage photo of craftsmen assembling a riveted metal boat hull in a workshop).
- tile-quality `1688-tile-quality.webp` (blob `b7696a33`; live `dzph-vfrbwve7eas` — man in black jacket holding a green/white folder, inspecting stainless steel industrial machinery).
- tile-cert `1688-tile-cert.webp` (blob `6527fe61`; live `dzph-z4subnxru` — smiling woman factory worker in light-blue uniform, hairnet, ID badge, behind a table of stacked grey textile mats, blue pillars).
- tile-packaging `1688-tile-packaging.webp` (blob `5627dbc5`; live `dzph-vnmbc9szse` — warehouse racking with shrink-wrapped cardboard boxes on pallets, dark racking bars in foreground).
- tile-banner `1688-tile-banner.webp` (blob `cf5ec4d7`; live `dzph-x1fzbudyjs` — over-the-shoulder view of a person using a laptop with design software open, orange poster layouts).
- case-yuhang `1688-case-yuhang.webp` (blob `72fd4ced`; live `dzph-gnjourjnlpq` — long rows of tall wooden shelving units / cabinet carcasses in a factory hall, workers in red shirts).
- case-chenxi `1688-case-chenxi.webp` (blob `2354187d`; live `dzph-4rym6ltlqe` — close-up of industrial machinery, orange and white components, yellow fittings, black cables; alt "Wiring assemblies on a production rack" is approximate — clone matches the viewed machine detail).
- case-ruiying `1688-case-ruiying.webp` (blob `19dd1e93`; live `dzph-al2xnkgeng` — kitchen corner, white subway tiles, wooden shelf with white pot and red plates, red utensils, red casserole dish, bread and kale on a wooden counter).

## Verification (Playwright, localhost:4174)
- Build exit 0; 0 literal `\u2014`/`\u2019` escapes.
- Copy audit: live 337 lines, missing 0 (one fix during verification: Problem card 12 body is "…listing quality drift." in control, first draft had "slip").
- Links main: live 22/14, built 22/14 exact; 0 external; 0 wp-content; 0 `<table>`.
- FAQ: Q 8/8, A 8/8 verbatim vs JSON-LD; single-open works (click 1 → 1 open, click 2 → 1 open).
- H1 53px left (x=144); 16 H2s 44px center, offset 0; 16 pills, 0 off-center.
- Images 12/12 naturalWidth 1920 (3 case images read 0 in the fast scroll-through — lazy-load timing; all 1920 after scrollIntoView).
- Navy checks: bg rgb(9,19,37), H2 white, journey chips white on rgba(255,255,255,.07), arrows rgb(93,155,255), closing rgb(169,181,200).
- FAQ width 806px @1440 / 859px @1024 / 342px @390; overflow 0 @1440/@390, 245px @1024 (header-only, known).
- Screenshots verified visually: hero, navy Pipeline, Buyers strip, Proof cases.

## Local blob SHAs
- page.tsx `3f8ca91a7fc933357f0ee2d0516619344b8232bb`
- globals.css `ef2758781ddcea4d32645161293613e220e692d7`
- hero `70be86c5154492032c565a225daee86b173d6dfc`, tile-main `c802f1b75b3b24513554633ee9383739f8892228`, tile-spec `4336a69709236f6ce05564cad9a8179922e38041`, tile-ladder `3b5084625d09e83d30c4b0c10003a0b68321beb2`, tile-factory `10dd17ba39048d668668219dcf4893fa84435ef8`, tile-quality `b7696a330ce2ff9adcacaedec092841128312a79`, tile-cert `6527fe61c89c55f25f16edd61d7bf83a987fea50`, tile-packaging `5627dbc5654ed4f2d5bd25da33cc7fb46cefd1a1`, tile-banner `cf5ec4d72c6a1db6d451055f2340d38c5d8812df`, case-yuhang `72fd4ced089652e0774f59af2a47e26caa298125`, case-chenxi `2354187d81459d65f4f923eb7a0e13cc083a9ecb`, case-ruiying `19dd1e938b43bfba4bcc9bf0ece3db907e606fb1`

## Gaps / notes
- Created images are matching stand-ins, not pixel-identical (notably the B&W vintage factory tile and the generic-stock tile/case images whose alts do not match their card topics — clone matches viewed scenes, alts kept verbatim).
- The local http server on port 4174 was already running and was reused.
- No push made, no records/memory edited — parent handles push + records.
