# Extraction — Amazon vs Walmart Marketplace (Guides comparisons)

Route: `app/guides/comparisons/amazon-vs-walmart-marketplace/page.tsx`
Live URL: https://dazzlecommerce.com/guides/comparisons/amazon-vs-walmart-marketplace/
Status: built + verified locally. NOT pushed. Records / MEMORY.md / Header / Footer untouched.

## Control

- `live-guide-amazon-vs-walmart.html` — plain live URL, HTTP 200, 490,202 bytes.
- `live-rest.json` — WP REST record, 248,538 bytes, WP page ID 1926, slug `amazon-vs-walmart-marketplace`.
- `walkthrough-report.md` — live walkthrough 2026-12-10 11:43–11:51 PST (browser task `browser-task:4f3ea6ed-9020-5c33-9f29-1ed1180a3179`), saved verbatim.
- `control-text.txt` — all control `<main>` text nodes extracted first (411 nodes, 0000–0410); the page was built ONLY from this extraction, never from walkthrough wording.
- `control-main.html`, `structure.txt` (869 lines, full Elementor tree), `css/` (29 LiteSpeed CSS files; page CSS `css-b26a11e5ff7a8d2a233b6c8778818c27.css`, 364,134 bytes, copied to `css-post-1926.css`), `css-proof.md` (308 lines + corrections appendix).

## Variant verdict

- Builder `verdict.py`: TOTAL 249 IN 145 OUT 104, OUT share 42% — wholesale variant. (Parent to run the clean sentence-level verdict; the builder script counts walkthrough prose fragments as well as quoted sentences.)

## Prefix

- `.cmpaw-*` verified FREE before any CSS work: 0 in `app/globals.css`, 0 in `app/**/*.tsx`.
- CSS block inserted immediately before `/* Footer */` in `app/globals.css`. Mirrors the Guides 07–09 detail-page blocks where structure matches.

## Control-proven facts (parent greps + builder CSS probes — override walkthrough)

- Title tag literally "Amazon vs Walmart Marketplace | Dazzle Commerce". Meta description extracted from served HTML. Twitter data1 "Less than a minute". Zero real `<table>` tags. `rsaquo` 4×. "desktop": 2 whole doc, 1 in `<main>`, 0 outside data-settings (JSON-blob only — no stray "desktop" text added).
- Unique hrefs in control `<main>`: 23 (the brief's "(22)" was a miscount — 10 anchors + 13 paths). Verify confirms built has the same 23, empty diff both ways: `#aw-ads`, `#aw-brand`, `#aw-content`, `#aw-demand`, `#aw-fees`, `#aw-fulfil`, `#aw-onboarding`, `#aw-ops`, `#cmpaw-matrix`, `#cmpaw-verdict`, `/`, `/amazon-agency/`, `/blog/cut-amazon-acos-campaign-architecture/`, `/blog/marketplace-expansion-checklist/`, `/blog/why-roas-reports-hide-margin-problems/`, `/contact/`, `/ecommerce-audit/`, `/guides/`, `/guides/comparisons/`, `/guides/comparisons/shopify-vs-woocommerce/`, `/marketplace-management-marketing/`, `/resources/`, `/walmart-marketplace-management/`.
- CTA panel IS a gradient (`linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`, radius 28px, padding 72px 56px), standard `.final-cta-blue` inner-container pattern. H2 "Not sure which channel is worth your effort first?". Buttons: "Get your free eCommerce audit" → `/ecommerce-audit/`; "Talk to our team" → `/contact/`.
- FAQ JSON-LD: 8 questions; titles match walkthrough Q1–Q8. FAQ from JSON-LD + accordion DOM only.
- Meta strip (label/value pairs, BEFORE buttons in DOM): COMPARED ON / 8 dimensions; READING TIME / 14 min read; LAST UPDATED / September 2026; WRITTEN FOR / Brands & sellers.
- `/ecommerce-growth-assessment/` 0× in `<main>`; `/how-we-work/` 0× in `<main>`; `/contact/` 1× in `<main>`. Shared Header untouched (Calendly CTA).

## Walkthrough errors corrected from control

- Hero image: walkthrough `amazon-vs-walmart-marketplace.jpg` 0×; control hero `dzph-vnmbc9szse-1024x683.jpg`, alt "A warehouse of boxes and pallets".
- Round 02 image: walkthrough `ca-fee-margin` 0×; control `roas-figure-1024x658.jpg`. Round 03: walkthrough `ca-marketplace-onboarding` 0×; control `mkt-figure-1024x658.jpg`. Round 05: walkthrough `ca-ad-spend` 0×; control `ecommerce-ppc-hero-1024x704.jpg`.
- Related card 1: walkthrough `shopify-vs-woocommerce-768x512` 0×; control `dzph-rqmwnkrlvuw-1024x683.jpg`. Card 2: walkthrough `marketplace-expansion-checklist-hero` 0×; control `mkt-hero-1024x640.jpg`. Card 3: walkthrough `cut-amazon-acos-768x483` 0×; control `acos-hero-1024x640.jpg`.
- Hero pill 2 "Marketplaces" → `/marketplace-management-marketing/` (not `/marketplaces/`). Pill 1 "Comparisons" (plural) → `/guides/comparisons/`.
- Next Steps card 4 and CTA audit button → `/ecommerce-audit/` (not `/free-ecommerce-audit/`).
- Related card 2 → `/blog/marketplace-expansion-checklist/`; card 3 → `/blog/cut-amazon-acos-campaign-architecture/`.
- TOC anchors are `#aw-*` (8 items, DOM order: demand, fees, onboarding, content, ads, fulfil, brand, ops); hero buttons use `#cmpaw-verdict` / `#cmpaw-matrix` only.

## Structure (10 sections, from control DOM)

1. Hero (`#cmpaw-hero`): visible breadcrumb Home › Resources › Guides › Comparisons › plain "Amazon vs Walmart Marketplace"; 2 pill chips; H1 left "Amazon vs Walmart Marketplace: which channel should you sell on first?"; intro; meta strip; 2 buttons ("Jump to the short answer" → `#cmpaw-verdict`, "See the full matrix" → `#cmpaw-matrix`); hero image + caption "Marketplace choice is a demand and margin decision before it is a listing decision."
2. Short answer (`#cmpaw-verdict`): plain eyebrow "THE SHORT ANSWER"; H2 left 27px "Amazon is where the demand is. Walmart is where the head-room is."; intro; two 6-item columns ("Start with Amazon if", chip "More demand", link → `/amazon-agency/`; "Start with Walmart if", chip "Less crowded", link → `/walmart-marketplace-management/`); closing line mentioning round 08 as plain text, centred.
3. At a glance (`#cmpaw-matrix`): H2 centre "The comparison in one table"; intro; div-row table (Dimension | Amazon | Walmart Marketplace), 10 rows; footnote "Summary only. Fee structures and programme rules change…". Sticky left-rail TOC (same parent section `f11c236` as the rounds): card "COMPARED ON" + 8 anchor links, sticky top 110px, desktop only.
4. Rounds 01–08 (`#aw-demand`, `#aw-fees`, `#aw-onboarding`, `#aw-content`, `#aw-ads`, `#aw-fulfil`, `#aw-brand`, `#aw-ops`): each with plain "ROUND 0N" eyebrow + reading time (R01 2 min, R02 3 min, R03–R08 2 min), H2 left 29px, intro, image + caption, two H3 columns ("Amazon" / "Walmart Marketplace", 4 bullets each + "Watch out:" callout), verdict bar ("THE EDGE — …"). R02 adds a 6-row cost-line div table + footnote + "MODEL IT PROPERLY" callout with inline link "why ROAS reports hide margin problems" → `/blog/why-roas-reports-hide-margin-problems/`. R05 adds a standalone paragraph (node 0227) + outline button "See our marketplace advertising work" → `/marketplace-management-marketing/`. R08 adds a 4-item numbered sequence (number chip + paragraph, not an `<ol>` — 0 `<ol>` in control).
5. Decision framework (`#cmpaw-framework`): H2 centre "Weight the factors that apply to your business"; intro; 8-row div table (If this is true of you | How heavily to weight it | Which way it points) — first row weight cell is "Decisive"; footnote; three H3 cards ("Check demand before anything else", "Model contribution, not revenue", "Be honest about capacity") each with one paragraph.
6. Next steps (`#cmpaw-next`): H2 centre "Where to go once you have decided"; intro; 4 numbered cards in a 4-col grid (Amazon → `/amazon-agency/`; Walmart → `/walmart-marketplace-management/`; both → `/marketplace-management-marketing/`; still unsure "Free eCommerce audit" → `/ecommerce-audit/`).
7. FAQ (`#cmpaw-faqs`): plain eyebrow "Questions"; H2 centre "Amazon vs Walmart Marketplace FAQs"; intro; 8 accordion Q&As (Q8 has inline links "Amazon" → `/amazon-agency/`, "Walmart" → `/walmart-marketplace-management/`). Single-open, all collapsed initially.
8. Related services (`#cmpaw-services`): centred pill eyebrow "Related services" (fa-signs-post); H2 centre "The teams behind either choice"; intro; 3 cards (Amazon agency; Walmart marketplace management; Marketplace management & marketing → `/marketplace-management-marketing/`).
9. Keep reading (`#cmpaw-related`): H2 centre "Related guides and comparisons"; intro; 3 image cards (Shopify vs WooCommerce → `/guides/comparisons/shopify-vs-woocommerce/`; The marketplace expansion checklist → `/blog/marketplace-expansion-checklist/`; Cutting Amazon ACoS with campaign architecture → `/blog/cut-amazon-acos-campaign-architecture/`) + "All guides" → `/guides/`.
10. Final CTA (`#cmpaw-cta`): gradient panel, H2 centre, body centre, 2 buttons centre.

## CSS facts proved from LiteSpeed CSS + inline head style

- Section paddings (desktop): hero 40/70 bg #F7F9FC; short answer 66/30; matrix 100/100 bg #F7F9FC; rounds wrapper 50/40; framework 100/100 bg #F7F9FC; next steps 100/100; FAQ 100/100; related services 84/84 bg #F7F9FC; keep reading 100/100; CTA 90/100. Tablet ≤1024: 72/72; mobile ≤767: 56/56.
- H1 45px Plus Jakarta Sans 800, lh 1.12, ls -1.5px, #091325, left. Short-answer H2 27px left. Matrix/framework/next-steps/FAQ/related-services/keep-reading/CTA H2s 44px centre (CTA white). Round H2s 29px left. Round H3 columns 21px→19px left (proved per-widget: H3 19px/800 -0.35px #0A4ED4).
- Eyebrows: most section eyebrows are icon-list widgets inside pill-chip containers (#EFF4FD bg, 1px #DCE8FE border, radius 999px, padding 7px 18px 7px 15px, margin-bottom 6px, centred; icons: At a glance fa-layer-group, Decision framework fa-scale-balanced, Next steps fa-forward, Questions fa-circle-question, Related services fa-signs-post, Keep reading fa-forward; icon/text blue #0B5BF4, 14px/700). Exceptions: short-answer eyebrow plain text (12.5px/800, #0A4ED4, ls 1.1px, left); round eyebrows plain text (12px/800, #0A4ED4, ls 1.1px) with reading-time label (12px/700, #6B7280). Hero pills are pill-chip containers (#EFF4FD, 1px #E6EBF3, radius 999px, padding 6/13, link 12.5px/700 #0A4ED4).
- Meta strip container: bordered #E6EBF3, radius 16px, padding 18/22, gap 16/18, wrap; labels 11.5px/800 #6B7280 ls 1.1px; values 15.5px/700 #1B2437. Hero intro 19px #5D6675/1.7; caption 13px #6B7280 centre; breadcrumb 13.5px #6B7280. Hero buttons: primary #0B5BF4 white radius 12px 16px/700; secondary white bg #091325 text 2px #D9E1EE border radius 12px.
- Short-answer columns: border #E6EBF3, radius 22px, padding 28/30/26; icon-list icons green #0D9668 19px, text 16px/1.6 #5D6675; column link 14.5px/700 #0A4ED4. Chips: "More demand" green (#E7F6F0 bg, #C7EADD border, text #0A7A55); "Less crowded" purple (#F1EBFE bg, #DFD2FB border, text #6D3FD4).
- Matrix: header row navy #091325, radius 14px 14px 0 0, padding 14/20; header cells 13.5px/700 white 0.3px ls (col1 left, col2/3 centre); body label cells 15px/700 #1B2437 left; body value cells 15px/400 #5D6675 centre; columns 34%/30%/30%; rows alternate with FIRST body row shaded #F7F9FC (rows 89dfb10, 479ec2d, d7eba64, b23ed38 shaded; 468f334, 16fbc51, bcd8d3e white) — clone uses `.cmpaw-trow:nth-child(2),(4),(6),(8),(10)` (differs from mkg's 3,5 pattern). Footnote 13px #6B7280 centre.
- Sticky TOC: container `ad4e9f7` data-settings `sticky:top, sticky_on:[desktop], sticky_offset:110, sticky_parent:yes`; card `844cc42` border #E6EBF3, radius 18px, padding 22px; label 12px/800 #0A4ED4 ls 1.1px; list 14px #1B2437/1.45.
- Round col: border 1px #E6EBF3, radius 22px, padding 24/26/22/22; H3 19px/800 -0.35px #0A4ED4; icon-list blue check #0A4ED4, text 16px/1.6 #5D6675; "Watch out:" callout 14.5px/400 1.65 #6B7280. Verdict bar: bg #F0FAF6, left border 4px #0D9668, padding 20px 16px, label 12px/800 1.1px #0A7A55, text 15.5px/400 1.7 #1B2437. MODEL IT PROPERLY callout: bg #EFF4FD, left border 4px #0B5BF4, padding 24px 20px, label 12.5px/800 1.1px #0A4ED4, text 16.5px/400 1.78 #1B2437. R08 sequence: number chip bg #EFF4FD radius 9px padding 3px 0, number 14px/800 #0A4ED4; item text 17.5px/400 1.85 #5D6675. Round intro 17.5px/400 1.7 #1B2437 left. Round image container gap 11px padding 12/8; round image radius 16px + shadow `0 16px 40px -14px rgb(9 19 37 /.2)`; caption 13px/400 1.5 #6B7280 centre. Hero image radius 18px + same shadow. Keep-reading card images radius 12px, no shadow.
- Framework: FW table same cell styles; first FW body row weight cell "Decisive" (15px/400 #5D6675 centre). FW H3 18px/800 -0.4px #091325; FW body 15px/400 1.7 #5D6675; FW card border #E6EBF3 radius 22px padding 26/28/24/24. Icon tiles `elementor-view-framed`, solid bg #0B5BF4, 20px icon, 13px padding, radius 13px. Framework icons: fa-magnifying-glass-dollar, fa-calculator, fa-people-group. Related icons: fa-amazon (brand svg), fa-store, fa-diagram-project.
- Next steps: number chip bg #EFF4FD radius 999px width 34px padding 5px 0, number 13px/800 #0A4ED4; kicker 11.5px/800 1.1px #6B7280; NS H3 18px/800 -0.35px #091325; NS body 15px/400 1.65 #5D6675; NS link 14.5px/700 #0A4ED4. Grid `e92b660`: 4 columns, gap 20px.
- Related services cards: border #E6EBF3 radius 22px padding 32px; H3 19px/800 -0.4px #091325; body 15.5px/400 1.7 #5D6675; link 14.5px/700 #0A4ED4. Keep-reading cards: border #E6EBF3 radius 22px padding 18/24/18; H4 label 12px/800 1px ls #0B5BF4; H3 18px/800 -0.4px #091325; body 14.5px/400 1.6 #5D6675. SA H3 21px/800 -0.4px #091325; SA subhead 15.5px/400 1.7 #5D6675; SA closing (`b82926f`) 15px/400 1.7 #6B7280 centre.
- FAQ accordion widget `75ab5f0` data-settings `default_state: all_collapsed, max_items_expended: one`; inline head style proves `n-accordion{width:70%!important;max-width:880px!important}` (88% ≤1024, 100% ≤640); item border #E6EBF3 radius 16px, title 17px/700 #091325 padding 22/26, gap 14px. FAQ eyebrow pill container `6e64252` with icon-list `5a2e68e` (fa-circle-question); FAQ H2 `e4cacf2` (44px centre).
- CTA body 17px/400 1.7 #CFE0FE centre max-width 640px; CTA btn 1 white bg #0B5BF4 text; btn 2 transparent, white text, 2px border rgba(255,255,255,.42); both radius 12px padding 17/28. Hero btn 1 has fa-scale-balanced icon; hero btn 2 "See the full matrix" has arrow-right svg after text (row-reverse); CTA btn 1 fa-calendar-days; CTA btn 2 arrow-right after text; R05 button no icon; "All guides" arrow-right after text.

## Builder self-corrections

- SA columns have SIX items each, not seven as the brief said (icon-lists `86c41ac` Amazon, `9ec2154` Walmart, 6 `<li>` each). Built with 6 per column.
- Round "subheads" are image captions, not column subheads: node 0102 ("Start from where your category already sells…") is caption widget `4b9023e` under the round-01 image (container `0a11498`); each round has one caption sentence right after its intro and before the "Amazon" H3. Round icon-lists have 4 items each. Built with captions under images.
- Several element IDs in the first draft of `css-proof.md` were wrong (mis-copied from structure.txt line numbers). Correct IDs, verified in control-main.html + css-post-1926.css + inline head style: FAQ eyebrow pill container `6e64252` (classic bg) with icon-list `5a2e68e`; FAQ H2 `e4cacf2`. The ids `06e9a03` / `8f9ff22` do not exist. Round eyebrow widgets (round 03): `84f979a` = "ROUND 03", `311d2ad` = "2 min". The ids `09c3c50` / `6f4b24d` do not exist. Matrix footnote widget `18ac50e` (not `7bc5e2b`). Short-answer closing line `b82926f` (not `6db5f7c`). FW table header cells `320ad2f` / `6b4a178` / `2fab201`; first body row cells `70149a1` / `d21eec5` ("Decisive") / `481b2e8`; second row weight "High" (`d7c9975`). R08 sequence item 1: number chip `47aa0f2` (number `d48f03a` = "1"), text `9dab058`. Corrections appended to `css-proof.md`.
- **Specificity defect caught by verify.py (first run):** `.cmpaw-verdict p` (0,1,1) — the SA section itself carries class `cmpaw-verdict`, and verdict bars are `div.cmpaw-verdict` — overrode 11 single-class label/intro/link rules (0,1,0): SA eyebrow rendered 15.5px/#1B2437 instead of 12.5px/#0A4ED4; verdict labels 15.5px/#1B2437 instead of 12px/#0A7A55; MODEL label, NS kicker/link, service link, related label, SA intro/sub/link/close all wrong. Fixed by raising all 11 rules to `.cmpaw-page .cmpaw-*` (0,2,0). Rebuilt, re-verified — all now at proved values (see verify numbers). Lesson: a descendant `p` rule inside a section whose own class matches it clobbers every labelled `<p>` in that section; label rules need the page-class prefix.

## Images — all 12 REUSED, 0 new (each candidate viewed against alt/scene)

Control DOM order, clone file used, dimensions, full alt:

1. Hero `dzph-vnmbc9szse-1024x683.jpg` → `international-ecommerce-expansion-marketplace-eu-warehouse.webp` (1920×1280), alt "A warehouse of boxes and pallets". Viewed: vast warehouse aisle, tall racking full of boxes on pallets, tiny worker far away. Small invented German box labels ("DE - HAMBURG", "Zone B-14 · Aisle 7", "VERPACKUNG · KARTON XS") — recorded gap.
2. Round 01 `ca-channel-growth-1024x614.jpg` → `ecommerce-growth-assessment-analyst.webp` (1920×1280), alt "Analyst reviewing eCommerce performance charts on a tablet". Viewed: hands holding tablet with "Performance — 30D" charts, stock-ticker monitor behind.
3. Round 02 `roas-figure-1024x658.jpg` → `tnr-charts.webp` (1920×1280), alt "Team reviewing financial charts and channel reporting on tablets in an office". Viewed: overhead desk — laptop + tablet with financial charts, printed bar charts, one person's arms/hands with clipboard. Partial match: charts + tablet yes, "team" only implied (already used with this exact alt on the NutriBlend testimonial page).
4. Round 03 `mkt-figure-1024x658.jpg` → `tvv-warehouse.webp` (1920×1280), alt "Operations worker checking catalogue details against a clipboard beside packed cartons". Viewed: woman with clipboard writing beside shelving full of boxes/pallets. (Rejected `epp-feed.webp`: two people packing orders, not a single worker with clipboard.)
5. Round 04 `feed-hero-1024x640.jpg` → `gdx-feed.webp` (1408×938), alt "Flat lay of consumer products and packaging representing an eCommerce product catalogue". Viewed: flat lay of skincare products (invented "NORDLYS" brand), laptop, catalogue sheets, camera, "Catalogue Data - Check List". (Rejected `tli-feed.webp`: tablet dashboard + coffee, not a product flat lay.)
6. Round 05 `ecommerce-ppc-hero-1024x704.jpg` → `ecommerce-ppc-hero.webp` (1920×1280), alt "Advertising performance dashboard on a laptop". Viewed: laptop with analytics dashboard (Total Revenue $124.8K, charts, donut).
7. Round 06 `amazon-agency-hero-1024x704.jpg` → `amazon-hero.webp` (1920×1280), alt "Cardboard shipping boxes stacked in a delivery van". Viewed: boxes stacked in a van, matches exactly.
8. Round 07 `walmart-marketplace-management-hero-1024x704.jpg` → `walmart-hero.webp` (1920×1280), alt "Retail store aisle with fully stocked shelves". Viewed: supermarket aisle (Breakfast/Snacks/Beverages signs), matches exactly.
9. Round 08 `out-hero-1024x576.jpg` → `how-we-work-hero.webp` (1920×1280), alt "eCommerce team discussing strategy and reporting around a meeting table". Viewed: four people around a table with laptops, printed reports, "GROWTH PLAN Q4 2024" sheet (small invented text, including "Acnversion Rate %" typo).
10. Related card 1 `dzph-rqmwnkrlvuw-1024x683.jpg` → `tli-roas.webp` (1920×1280), alt "Working on a laptop beside a cup of coffee". Viewed: laptop with analytics dashboard on desk, coffee cup at right.
11. Related card 2 `mkt-hero-1024x640.jpg` → `gdx-mkt.webp` (1792×1344), alt "Warehouse team preparing marketplace orders for dispatch". Viewed: warehouse team packing orders at a packing station. Carries small brand text on mailers/labels ("amazon", "Flipkart", "Amazon.in", "HomePuff"/"Wakefit") — recorded gap, consistent with prior Guides index reuse of this file.
12. Related card 3 `acos-hero-1024x640.jpg` → `tli-acos.webp` (1920×1280), alt "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS". Viewed: laptop with dark advertising dashboard, big "248,913", bar/line charts, donut.

No new images were generated; no image upload is needed for this page.
Keep-reading images use natural aspect in the clone (live is mixed 3:2 / 16:10); no forced 16/10 ratio (unlike the documented deliberate deviation on the Marketing guide).

## Verification (final run, after specificity fix)

- `npm run build` exit 0.
- `verify.py`: COPY 418/418 nodes ≥12 chars present; LINKS control 23 unique, built 23 unique, empty diff both ways; literal `\u2014`/`\u2019` 0; stray "desktop" in built `<main>` 0; FAQ 8/8 Q+A present; IMAGES 12 in `<main>`, 12 loaded naturalWidth>0.
- H1 45px left #091325. H2s: SA 27px left; matrix/framework/next/FAQ/services/related 44px centre; round 01 29px left; CTA 44px centre white. CTA bg `linear-gradient(125deg, rgb(11, 91, 244), rgb(10, 68, 196))`, radius 28px. Eyebrow pill bg #EFF4FD, radius 999px, color #0B5BF4.
- Labels after fix: plain eyebrow 12.5px #0A4ED4; SA intro 17px/30.6px #1B2437; SA sub 15.5px #5D6675; SA close 15px #6B7280 centre; SA link 14.5px 700; verdict label 12px #0A7A55; MODEL label 12.5px #0A4ED4; NS kicker 11.5px #6B7280; NS link 14.5px 700; service link 14.5px 700; related label 12px #0B5BF4.
- Paddings: hero 40/70; SA 66/30; matrix 100/100 bg #F7F9FC; rounds 50/40; framework 100/100 bg #F7F9FC; next 100/100; FAQ 100/100; services 84/84 bg #F7F9FC; related 100/100; CTA section 90/100.
- Table: head bg #091325 radius 14px, header cells white 13.5px; body row 1 bg #F7F9FC, row 2 white; label cells #1B2437 700; value cells #5D6675 centre. Verdict bar bg #F0FAF6, border-left #0D9668 4px. MODEL callout bg #EFF4FD, border-left #0B5BF4. Round H3 19px #0A4ED4; round col border 1px #E6EBF3 radius 22px padding 24/22. TOC sticky, top 110px, width 299.5px; card radius 18px padding 22px; link #1B2437, number #0A4ED4. SA chips: green bg #E7F6F0 color #0A7A55; purple bg #F1EBFE color #6D3FD4. Icon tiles solid #0B5BF4 radius 13px. NS number chip bg #EFF4FD radius 999px width 34px. Hero btn #0B5BF4 radius 12px; btn 2 white bg, border #D9E1EE. Hero img radius 18px; round img 16px; related img 12px. Breadcrumb: Home › Resources › Guides › Comparisons › Amazon vs Walmart Marketplace. FAQ list width 806.39px @1440 (806.4px expected), 342px @390. Overflow 0 @1440 and @390. FAQ items 8, all open on click.
- `verdict.py`: TOTAL 249 IN 145 OUT 104, OUT share 42% (wholesale variant).

## Known gaps

- All 12 images are reuses with small invented on-screen text/digits where noted above (EU warehouse German labels; gdx-feed "NORDLYS" invented brand; gdx-mkt amazon/Flipkart mailers; how-we-work-hero "GROWTH PLAN Q4 2024" + "Acnversion Rate %" typo; ecommerce-ppc-hero invented dashboard figures; tnr-charts shows one person's arms/hands, not a team).
- FAQ `<button>` vs live H3, no aria-label (shared gap).
- Round article uses family 18px gap rhythm between grid and verdict bar (live round container gap is 0px; header 30px padding covers image-to-grid spacing approximately).
- Keep-reading images natural aspect; live shows mixed 3:2 / 16:10.

## Files created / edited

- Created: `~/workspace/DazzleCommerce/app/guides/comparisons/amazon-vs-walmart-marketplace/page.tsx` (~47 KB; data arrays + JSX; metadata title "Amazon vs Walmart Marketplace | Dazzle Commerce", description "Amazon or Walmart Marketplace? A seller-side comparison of demand, fees, listings, advertising, fulfilment and the operational load each channel adds.", canonical `https://dazzlecommerce.com/guides/comparisons/amazon-vs-walmart-marketplace/`, OG image live `https://dazzlecommerce.com/wp-content/uploads/2026/09/dzph-vnmbc9szse.jpg` 1200×800, modified `2026-09-05T21:16:33-05:00`, Twitter data1 "Less than a minute").
- Edited: `~/workspace/DazzleCommerce/app/globals.css` — `.cmpaw-*` block inserted immediately before `/* Footer */` (plus 11 specificity raises to `.cmpaw-page .cmpaw-*` after the verify catch).
- Created: `~/workspace/guide-amazon-vs-walmart/verify.py`, `verdict.py`, `extraction.md` (this file), `control-text.txt`, `control-main.html`, `structure.txt`, `css-proof.md`, `css-post-1926.css`, `css/` (29 LiteSpeed files).
- NOT edited: records, MEMORY.md, Header, Footer. NOT pushed.
