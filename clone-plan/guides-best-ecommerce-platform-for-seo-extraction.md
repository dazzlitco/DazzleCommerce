# Best eCommerce Platform for SEO — extraction note

Route: `app/guides/comparisons/best-ecommerce-platform-for-seo/page.tsx`
Live URL: https://dazzlecommerce.com/guides/comparisons/best-ecommerce-platform-for-seo/
Control: plain live URL, HTTP 200, 491,760 bytes (`live-guide-best-seo.html`) + WP REST, 250,644 bytes (`live-rest.json`, WP page ID 2237). Walkthrough saved verbatim (44,636 bytes; browser task `browser-task:f38a5626-e5ea-5643-9870-9278e349482e`, 2026-12-10 11:52–12:00 PST).
Built from `control-text.txt` (384 nodes, 0000–0383) only. Copy audit 420/420, links 29/29, FAQ 8/8, images 12/12, verify PASS.

## Variant verdict (builder verdict.py)

TOTAL 273 IN 173 OUT 100, OUT share 37% — **wholesale variant**. Parent to run the clean entity-aware verdict; do not record the variant count until then.

## Title / meta

- Title literally "Best eCommerce Platform for SEO: 6 Compared (2026)" — ends "(2026)", not "| Dazzle Commerce".
- Meta description (served HTML): "Shopify, WooCommerce, BigCommerce, Adobe Commerce, Wix and headless compared on URL control, facets, speed and migration risk. Which fits your catalogue."
- Twitter data1 "Less than a minute". rsaquo 4×. 0 real `<table>` tags. "desktop" 2× whole doc, 1× in `<main>`, 0× outside data-settings (JSON-blob only — no stray text added). `/free-ecommerce-audit/` 0× whole doc. `/contact/` 1× in `<main>`. `/ecommerce-growth-assessment/` 0× in `<main>`. `/how-we-work/` 0× in `<main>`.

## Prefix

`.cmpseo-*` verified FREE (0 in `globals.css`, 0 in TSX) before any CSS work. Block inserted immediately before `/* Footer */`, mirroring the `.cmpaw-*` block 1:1 where structure matches.

## Sections (13)

1. Hero (`cmpseo-hero`): breadcrumb Home › Resources › Guides › Comparisons › plain "Best eCommerce Platform for SEO"; pills "Comparison" (singular — see corrections) → `/guides/comparisons/`, "Store platforms" → `/platforms/`; H1 left 45px; intro node 0008; meta strip (PLATFORMS COMPARED / 6 platforms, 8 factors; READING TIME / 14 min read; LAST UPDATED / October 2026; WRITTEN FOR / Founders & SEO leads) BEFORE the buttons in DOM; buttons "Jump to the short answer" → `#cmpseo-verdict` (fa-scale-balanced icon before text), "See the control matrix" → `#cmpseo-matrix` (arrow-right after text); hero image ecs-measure + caption node 0019.
2. Short answer (`cmpseo-verdict`): plain eyebrow "THE SHORT ANSWER"; H2 left 27px; intro node 0022; two cards "Pick for control if" (chip "Highest ceiling", 6 items, link → `/woocommerce-agency/`) and "Pick for speed if" (chip "Least overhead", 6 items, link → `/shopify-agency/`); closing node 0043.
3. Control matrix (`cmpseo-matrix`): pill eyebrow "Control matrix" (fa-layer-group); H2 centre 44px; intro node 0046; div table 10 rows (node 0046 says "eight technical decisions" — reproduced as-is, do not "fix"); footnote node 0080 inside the table wrapper.
4. Platforms wrapper (`cmpseo-platforms`, 50/40): sticky TOC card "IN THIS COMPARISON" (26% col, sticky top 110px desktop only) with 8 numbered links using control `#seo-*` anchors; six platform articles + decides + migration in the 66% content column.
5. Six platform sections (`seo-shopify` 3 min, `seo-woocommerce` 2 min, `seo-bigcommerce` 2 min, `seo-adobe` 3 min, `seo-wix-squarespace` 2 min, `seo-headless` 2 min): eyebrow "PLATFORM 0N" + time ("3 min" / "2 min", NOT "min read"); H2 left 29px (plain platform names, NOT invented taglines); intro; image + caption; two H3 columns ("What X gives you" blue #0A4ED4 / "Where X stops you" purple #8B5CF6, except Wix "What they give you" / "Where they stop you"); "Worth knowing:" / "Watch out:" callouts INSIDE the column cards (structure.txt proves: 4dcfec0 inside card 84fe2f5, d32c432 inside card f148782); green "THE EDGE — …" box; Shopify includes the Shopify vs Shopify Plus div table (head "SEO lever | Shopify | Shopify Plus", 6 rows, footnote node 0128); Adobe includes the pale-blue WORTH KNOWING box (nodes 0186–0189, links "complete guide to eCommerce SEO" → `/guides/ecommerce-seo/`, "Shopify SEO guide" → `/guides/shopify-seo/`); Wix edge links "Wix" → `/wix-agency/`, "Squarespace" → `/squarespace-agency/`; Headless has node 0230 paragraph + button "See our development service" → `/ecommerce-development/` (no icon).
6. Decides (`seo-decides`): eyebrow "WHAT DECIDES IT" + "2 min"; H2 "The three things that actually decide it"; intro node 0237; image + caption node 0238; 2-col grid with 2 H3 cards (icon lists of 4 items each + "How to check:" callouts) and the green edge box as the third grid item (label "AND THE THIRD: HOW BIG IS THE CATALOGUE, REALLY?").
7. Migration (`seo-migration`): eyebrow "MIGRATION" + "2 min"; H2 "Migration: what SEO costs when you move"; intro; image + caption node 0257; two H3 columns "What survives a move" / "What does not" (4 icon-list items each) with callouts; green KEEP box (label "KEEP THE DECISION REVERSIBLE", link "development team" → `/ecommerce-development/`).
8. Decision framework (`cmpseo-score`): pill eyebrow "Decision framework" (fa-scale-balanced); H2 centre 44px; intro node 0275; div table 8 rows; footnote node 0303; three H3 icon cards (fa-list-check, fa-scale-unbalanced, fa-rotate-left).
9. Next steps (`cmpseo-path`): pill eyebrow "Next steps" (fa-forward); H2 centre 44px; intro node 0312; 4 numbered cards (titles "Shopify agency services", "WooCommerce agency services", "BigCommerce & Adobe Commerce", "Free eCommerce audit"; links "See Shopify services →", "See WooCommerce services →", "See BigCommerce services →" + "· Adobe Commerce →", "Request an audit →").
10. FAQ (`cmpseo-faqs`): pill eyebrow "Questions" (fa-circle-question); H2 centre 44px; intro node 0336; 8 Q&As from FAQ JSON-LD + accordion DOM (nodes 0337–0354); Q7 in-answer link "partners" → `/partners/`; Q8 in-answer link "free eCommerce audit" → `/ecommerce-audit/`; FAQ list 70%/880px (806.4px at 1440).
11. Related services (`cmpseo-services`, 84/84, bg #F7F9FC): pill eyebrow "Related services" (fa-signs-post); H2 centre 44px; intro node 0357; 3 cards (Shopify agency, WooCommerce agency, eCommerce SEO) with "Read more →".
12. Related guides (`cmpseo-related`): pill eyebrow "Keep reading" (fa-forward); H2 centre 44px; intro node 0369; 3 image cards (labels GUIDE / GUIDE / INSIGHT) + "All guides" → `/guides/`.
13. Final CTA (`cmpseo-cta`): gradient panel (linear-gradient(125deg,#0B5BF4,#0A44C4), radius 28px, white H2 44px centre); body node 0381; buttons "Get your free eCommerce audit" → `/ecommerce-audit/` (fa-calendar-days), "Talk to our team" → `/contact/` (arrow-right). Standard `.final-cta-blue` inner-container pattern.

## Walkthrough errors (proved from control, built the control versions)

- TOC anchors ALL 8 wrong: walkthrough `#cmpseo-shopify` etc. are 0× in control; control uses `#seo-shopify`, `#seo-woocommerce`, `#seo-bigcommerce`, `#seo-adobe`, `#seo-wix-squarespace`, `#seo-headless`, `#seo-migration`, `#seo-decides`. Hero anchors `#cmpseo-verdict` / `#cmpseo-matrix` are correct.
- Callout "complete guide to eCommerce SEO" → `/guides/ecommerce-seo/`; "Shopify SEO guide" → `/guides/shopify-seo/` (walkthrough's `/guides/the-complete-guide-to-.../` 0×).
- Related card 1 → `/guides/ecommerce-seo/`; card 2 → `/guides/shopify-seo/`; card 3 → `/blog/why-ecommerce-audits-find-the-wrong-problem/` (walkthrough's `/insights/...` 0×).
- "See our development service" → `/ecommerce-development/`; "development team" → `/ecommerce-development/` (walkthrough's `/development/` 0×).
- Next Steps card 4 → `/ecommerce-audit/`; FAQ Q8 → `/ecommerce-audit/`; CTA → `/ecommerce-audit/` (walkthrough's `/free-ecommerce-audit/` 0×).
- Header CTA `/book-a-strategy-call/` claim ignored — shared Header CTA is Calendly, unchanged.
- Control matrix has 10 rows although the intro says eight technical decisions — reproduced exactly.
- Decision-framework section id `cmpseo-score` proved from DOM (not in walkthrough).
- Hero pill 1 is "Comparison" (singular), not "Comparisons" (plural) — control node 0005 and pill widget DOM (`<p><a href="/guides/comparisons/">Comparison</a></p>`, container `0ec6818`, text widget `4d1c9ca`). The parent brief's plural claim was wrong for this page.
- Related card 3 title is "Why Most eCommerce Audits Find the Wrong Problem" — control node 0377 and H3 widget `b8d84c3`. The parent brief's shorter form was wrong; the shorter form appears nowhere as the H3.

## Design system (all proved from LiteSpeed CSS/DOM in css-proof.md, 1,388 lines)

- Hero: padding 40/70, bg #F7F9FC, gap 14px. Breadcrumb 13.5px #6B7280 left. Pills #EFF4FD bg, 1px #E6EBF3, radius 999px, padding 6/13; text 12.5px/700 ls .4px #0A4ED4; no icons. H1 45px/800 lh 1.12 ls -1.5px #091325 left (35px ≤1024, 28px ≤767). Intro 19px/400 lh 1.7 #5D6675, max-width 820px, left. Meta strip white bg, 1px #E6EBF3, radius 16px, padding 18/22, gap 16/18, margin-top 8px; labels 11.5px/800 ls 1.1px #6B7280; values 15.5px/700 #1B2437. Buttons radius 12px padding 17/28. Hero image container max-width 860px, image radius 18px, shadow, aspect 16/9. Caption 13px #6B7280 centre.
- Short answer: padding 66/30, gap 24px. Eyebrow plain 12.5px/800 ls 1.1px #0A4ED4 left. H2 27px/800 lh 1.3 ls -.7px #091325 left. Intro 17px/400 lh 1.8 #1B2437. Grid 2 cols gap 24px. Cards border #E6EBF3, radius 22px, padding 28/30/26/26, bg #FFF, gap 12px. H3 21px/800 ls -.4px #091325. Chips green #E7F6F0/#C7EADD/#0A7A55, purple #F1EBFE/#DFD2FB/#6D3FD4; 12.5px/800 ls .3px, padding 6/13, radius 999px. Card intro 15.5px/1.7 #5D6675. Icon lists fa-circle-check green #0D9668 19px, text 16px/1.6 #5D6675, gap 13px. Links 14.5px/700 #0A4ED4. Closing 15px #6B7280 centre.
- Matrix: padding 100/100, bg #F7F9FC. Header centre, padding-bottom 46px. Pill eyebrow (fa-layer-group 16px #0B5BF4, text 14px/700 #0B5BF4, chip #EFF4FD bg, 1px #DCE8FE, radius 999px). H2 44px centre. Intro 17px centre #5D6675. Table wrapper gap 11px, padding 12/8; header navy #091325, radius 14/14/0/0, padding 14/20; header cells 13.5px/700 white ls .4px (col 1 left, col 2/3 centre). Body rows border 0 1px 1px #E6EBF3, padding 15/20, gap 8/10; **odd body rows white, even rows #F7F9FC** (opposite of cmpaw — nth-child 3,5,7,9,11); last row radius 0 0 14px 14px. Label cells 15px/700 #1B2437 left; value cells 15px/400 #5D6675 centre. Footnote 13px #6B7280 centre, inside the wrapper.
- Platforms wrapper: padding 50/40, gap 0. TOC card border #E6EBF3, radius 18px, padding 22px, bg #FFF, gap 12px; label 12px/800 ls 1.1px #0A4ED4; links 14px/1.45 #1B2437. TOC sticky top 110px (desktop only); row flex gap 56px align flex-start; TOC col 26%, content col 66%.
- Platform sections: padding 30/30, gap 18px. Eyebrow row 12px/800 ls 1.1px #0A4ED4 + time 12px/700 #6B7280, gap 8/12. H2 29px/800 lh 1.28 ls -.6px #091325 left. Intro 17.5px/400 lh 1.7 #1B2437. Image container gap 11px padding 12/8; image radius 16px shadow, aspect 16/10; caption 13px centre #6B7280. Two-col grid 2 cols gap 20px. Column cards border #E6EBF3, radius 22px, padding 24/26/22/22, bg #FFF. Column H3 19px/800 ls -.35px: "gives" #0A4ED4 blue, "stops" #8B5CF6 purple. Icon lists 16px/1.6 #5D6675, icons fa-circle-check blue/purple. Callouts 14.5px/400 lh 1.65 #6B7280. Edge box left border 4px #0D9668, bg #F0FAF6, radius 4/14/14/4, padding 20/22, gap 9px; label 12px/800 ls 1.1px #0A7A55; text 15.5px/1.7 #1B2437. Divider 1px top #E6EBF3. WORTH KNOWING box left border 4px #0B5BF4, bg #EFF4FD, radius 4/16/16/4, padding 24/26/28; label 12.5px/800 ls 1.1px #0A4ED4. Headless button white bg, #091325 text, 2px #D9E1EE, radius 12px, padding 17/28, no icon.
- Decides: same eyebrow/H2/intro/image pattern; grid 2 cols gap 20px with 2 cards + green edge box as third item (no grid-column span rule on live — reproduced as a 2-col grid with 3 items).
- Migration: same pattern; KEEP box is the green edge style.
- Framework: padding 100/100, bg #F7F9FC, gap 28px. Header centre, padding-bottom 46px. Pill eyebrow (fa-scale-balanced). H2 44px centre. Intro 17px centre #5D6675. Table same pattern as matrix (8 rows, even shaded). H3 grid 3 cols gap 22px. H3 cards border #E6EBF3, radius 22px, padding 26/28/24/24, bg #FFF. Icons framed solid #0B5BF4, 20px, padding 13px, radius 13px (fa-list-check, fa-scale-unbalanced, fa-rotate-left). H3 18px/800 #091325. Text 15px/1.7 #5D6675.
- Next steps: padding 100/100. Header centre, padding-bottom 46px. Pill eyebrow (fa-forward). H2 44px centre. Intro 17px centre. Grid 4 cols gap 20px. Cards border #E6EBF3, radius 22px, padding 24/26/22/22, bg #FFF, gap 11px. Number chip 34px wide, #EFF4FD bg, radius 999px, padding 5/0, text 13px/800 #0A4ED4 centre. Label 11.5px/800 ls 1.1px #6B7280. H3 18px/800 lh 1.35 ls -.35px #091325. Desc 15px/1.65 #5D6675. Link 14.5px/700 #0A4ED4.
- FAQ: padding 100/100. Header centre, padding-bottom 46px. Pill eyebrow (fa-circle-question). H2 44px centre. Intro 17px centre. Accordion gap 14px; title 17px, radius 16px, icon 15px, item bg #FFF border #E6EBF3; list 70%/880px (descendant selector).
- Related services: padding 84/84, bg #F7F9FC, gap 40px. Header centre, padding-bottom 46px. Pill eyebrow (fa-signs-post). H2 44px centre. Intro 17px centre. Grid 3 cols gap 24px. Cards border #E6EBF3, radius 22px, padding 32px, bg #FFF, gap 12px. Icons framed solid #0B5BF4, 20px, padding 13px, radius 13px. H3 19px/800 #091325 (linked). Desc 15.5px/1.7 #5D6675. Link 14.5px/700 #0A4ED4.
- Related guides: padding 100/100. Header centre, padding-bottom 46px. Pill eyebrow (fa-forward). H2 44px centre. Intro 17px centre. Grid 3 cols gap 24px. Cards border #E6EBF3, radius 22px, padding 18/24/18/18, bg #FFF, gap 10px. Images radius 12px, aspect 16/10. Label 12px/800 ls 1px #0B5BF4. H3 18px/800 lh 1.35 ls -.4px #091325 (linked). Intro 14.5px/1.6 #5D6675. "All guides" row centre, margin-top 30px; button white bg #091325 text 2px #D9E1EE radius 12px padding 17/28, arrow-right icon.
- Final CTA: padding 90/100. Panel gradient linear-gradient(125deg,#0B5BF4,#0A44C4), radius 28px, padding 72/56, gap 18px, align centre. H2 44px centre white. Body 17px centre #CFE0FE, max-width 640px. Buttons row gap 16px, margin-top 16px. Btn 1 white bg #0B5BF4 text radius 12px padding 17/28, fa-calendar-days before text. Btn 2 transparent bg white text 2px border rgb(255 255 255 /.42) radius 12px, arrow-right icon. Standard `.final-cta-blue` inner-container pattern.
- Mobile steps: H1 28px, H2 30px, SA H2 22px, platform H2 23px, column H3 18px, framework H3 16px, NS H3 17px, services H3 17px, related H3 17px; sections 72/72 at ≤1024, 56/56 at ≤767; hero 72/72 then 56/56.

## CSS specificity defect found and fixed (builder, caught by verify.py)

The first build rendered edge/info labels at 15.5px #1B2437 instead of 12px #0A7A55 / 12.5px #0A4ED4: `.cmpseo-page .cmpseo-edge p` is (0,2,1), which beats `.cmpseo-page .cmpseo-edge-label` (0,2,0) regardless of source order. Fixed by raising the label rules to (0,3,1) — `.cmpseo-page .cmpseo-edge p.cmpseo-edge-label` and `.cmpseo-page .cmpseo-info p.cmpseo-info-label` — rebuilt and re-verified: edge label 12px #0A7A55, info label 12.5px #0A4ED4. The edge-box class is `.cmpseo-edge` (not `.cmpseo-verdict`) specifically to avoid the cmpaw defect where a descendant `p` rule on a section class clobbered labels.

## Images (12 in control `<main>` DOM order)

Reuses (7), each viewed against its live alt/scene before reuse:
- `ecs-measure.webp` (hero, 1536×1024) — woman at desk, laptop showing "Organic Landing Page Performance" dashboard — matches alt exactly.
- `ecs-technical.webp` (WooCommerce, 1536×1024) — laptop with code editor + "Crawl Data" dashboard, SEO audit notebook — matches alt.
- `ecs-hero.webp` (BigCommerce, 1792×1120) — woman browsing a "Women's Clothing" category page on a laptop, invented store name "aurelle" — matches alt.
- `gdx-feed.webp` (Adobe, 1408×938) — flat lay of consumer products/packaging, invented brand "NORDLYS" — matches alt.
- `grw-stage.webp` (Wix/Squarespace, 1920×1280) — two founders at a table with laptop and shipping boxes — matches alt.
- `gdx-all.webp` (Migration, 1792×1344) — hands holding a printed "Q3 Business Performance Report" next to a laptop showing the same report — matches alt exactly.
- `ecommerce-audit-hero.webp` (related card 3, 1920×1280) — strategists reviewing charts, "Q3 EXPENSES BY DEPARTMENT" sheet and "AUDIT — Q3 2024 — EXPENSE REVIEW" clipboard — matches alt.

New (5), generated and viewed:
- `cmpseo-shopify.webp` (2288×1088) — woman browsing an "All Clothing" collection grid with filters on a laptop — matches alt. Invented store name "EVERLINE" on screen.
- `cmpseo-headless.webp` (1920×1280) — laptop with HTML/CSS code editor left, website preview right — matches alt. Invented "NORDHAUS" brand on the preview.
- `cmpseo-decides.webp` (2288×1088) — laptop showing a search results page with shopping results and category links — matches alt. On-screen SERP shows Google branding and real product brand names (Sony/Bose/Apple/Sennheiser/JBL) as invented search results.
- `cmpseo-related-seo.webp` (2288×1088) — printed analytics sheets with charts next to a laptop analytics dashboard — matches alt. Invented "NORTHWIND" header on the sheet; invented figures.
- `cmpseo-related-shopify.webp` (2288×1088) — store owner managing orders/product data on a laptop, parcels around — matches alt. Invented "Atelier Bloom" store name.

Services icons: live uses custom brand SVG paths for Shopify (bag logo) and WooCommerce; clone uses FA brand icons `fa-brands fa-shopify` and `fa-brands fa-wordpress` (FA Free has no WooCommerce brand icon) plus live's actual `fa-magnifying-glass-chart` for eCommerce SEO.

## Known gaps

- Created images are matching stand-ins, not pixel-identical; small invented on-screen text/digits as noted above.
- FAQ `<button>` vs live H3, no aria-label (shared gap).
- Decides grid: live has no grid-column span rule for the third (edge) item; clone reproduces the 2-col grid with 3 items.
- Hero image 16/9 at all sizes: the summary's "4/3 ≤767px" claim was not found in the LiteSpeed CSS (no media-query override for element 7288bab in css-post-2237.css), so no 4/3 rule was applied.
- The first full build was written from the session summary instead of control-text.txt and failed copy 206/420 with invented SA items, matrix rows, platform H2s and FAQ answers; the page was rewritten entirely from control nodes 0000–0383 and re-verified 420/420. Flagged here so the parent knows the first draft was discarded.

## Verification (final run)

- `npm run build` exit 0.
- verify.py: COPY 420/420, LINKS 29/29 (no diffs), LITERAL \u2014/\u2019 0, STRAY "desktop" 0, FAQ 8/8, IMAGES 12/12 loaded.
- H1 45px left; SA H2 27px left; matrix/framework/next/FAQ/services/related H2s 44px centre; platform H2s 29px left; CTA gradient linear-gradient(125deg, rgb(11,91,244), rgb(10,68,196)), radius 28px, white H2; TOC sticky top 110px; FAQ list 806.4px at 1440; overflow 0 at 1440 and 390; all 8 FAQ items open on click.
- Screenshots viewed: hero, Shopify section (TOC + image), decides section, CTA panel — all render as designed.
- verdict.py: TOTAL 273 IN 173 OUT 100, OUT share 37% (wholesale variant by the raw walkthrough-quote count; parent clean verdict still to run).

## Files

- Page: `~/workspace/DazzleCommerce/app/guides/comparisons/best-ecommerce-platform-for-seo/page.tsx`
- CSS: `.cmpseo-*` block in `~/workspace/DazzleCommerce/app/globals.css` (immediately before `/* Footer */`)
- Images (new): `~/workspace/DazzleCommerce/public/images/cmpseo-shopify.webp`, `cmpseo-headless.webp`, `cmpseo-decides.webp`, `cmpseo-related-seo.webp`, `cmpseo-related-shopify.webp`
- Work dir: `~/workspace/guide-best-ecommerce-platform-for-seo/` — `control-text.txt`, `links.txt`, `images.txt`, `faq.json`, `structure.txt`, `widgets.txt`, `css-proof.md`, `css-proof.py`, `css-post-2237.css`, `verify.py`, `verdict.py`, `extraction.md` (this file)

## Not done (parent)

- Do NOT push. Do NOT edit records, MEMORY.md, Header, or Footer.
- Parent to: run clean entity-aware variant verdict; upload the 5 new images via GitHub website; push code via connector CLI; verify blobs at new head; append records + push records/extraction; update MEMORY.md; report 124/177 to Alif (plus the still-owed 123/177 Amazon report if never sent).
