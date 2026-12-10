# Guides index — extraction notes (`/guides/`, Guides 01)

Built 2026-12-10. Route `app/guides/page.tsx`, CSS prefix `.gdx-*` (block immediately before `/* Footer */` in `app/globals.css`). Index/listing page — no calculator. Model: `app/tools/page.tsx` + `.tli-*` block, adapted to the proven LiteSpeed CSS below. **Not pushed** (parent handles push/records).

## Verdict

Walkthrough is a wholesale variant: `verdict.py` **TOTAL 83 IN 48 OUT 35** (walkthrough strings vs served HTML). All copy built from control (`live-guides-index.html` + JSON-LD + accordion DOM), never from walkthrough wording.

## verify.py — 23/23 passed

- Copy audit **193/193** fragments vs `control-copy.txt` (full sentences, entity-aware).
- Links **31/31 exact** vs control DOM (every card + inline link).
- Images **17/17** naturalWidth > 0 after full slow scroll.
- Overflow 0 @1440 and @390.
- H1 53px left #091325; H2s 44px centre (10); eyebrows pill #EFF4FD / 999px / #0B5BF4 (10).
- CTA gradient `linear-gradient(125deg, #0B5BF4, #0A44C4)`, radius 28px, white H2.
- Section paddings @1440: hero 86/90, all sections 100/100, CTA 90/100; backgrounds alternate as live.
- FAQ list 806.4px @1440; FAQ open-each 6/6 + single-open; answers 15.5px/1.72, max-width 70ch (computes 603.4px).
- Literal `\u2014` / `\u2019` count 0 in built HTML. `npm run build` exit 0; route `/guides/` present.

## Control-proven facts (LiteSpeed page CSS `css/a7605eebe0ef97896a735a64ea411d26.css`, post ID 1878)

- **ALL section eyebrows are PILL chips** — #EFF4FD bg, 1px #DCE8FE border, radius 999px, padding 7px 18px 7px 15px, margin-bottom 6px; text DM Sans 14px/700/1.3 #0B5BF4, icon 16px, gap 8px. Walkthrough's "plain small blue uppercase text" is WRONG for every section. Eyebrow icons: Resources fa-map; Featured fa-star; Complete fa-book-open; Short fa-book-open; Comparisons fa-layer-group; Differs fa-layer-group; Order fa-calendar-days; Production fa-box-open; Elsewhere fa-signs-post; Questions fa-circle-question.
- **Final CTA is the GRADIENT panel** — inner container `background-image:linear-gradient(125deg,#0B5BF4 0%,#0A44C4 100%)`, radius 28px, padding 72px 56px (44px 24px ≤767). Walkthrough's "solid" is WRONG. Inner-`.container` pattern; no compound `.gdx-page.final-cta-blue.container` rule.
- **H1 53px/800/1.1/-1.8px #091325 left** (40px ≤1024, 32px ≤767). Hero 86/90 padding, bg #F7F9FC. Hero row flex, space-between, align center, gap 52px; text col 55% (≥768), image col 40%, gap 20px/18px. Intro 19px/1.68 #5D6675, max-width 660px, left. Hero buttons 16px/700, radius 12px, padding 17px 28px: primary solid #0B5BF4 + shadow, secondary white #091325 + 2px #D9E1EE border. Hero checklist icons GREEN #0D9668, 19px, text 16px/1.6 #5D6675.
- **Stat strip is a 2-col grid** (`repeat(2, 1fr)`, gap 12px) inside the image column, margin-top -42px (-30px ≤767), padding 0 10px, z-index 2 — so live renders 2 cards on row 1 + 1 wrapped below, overlapping the image bottom edge. Stat card: flex row, align center, gap 11px, bg #FFF, 1px #E6EBF3 border, radius 14px, shadow 0 8px 24px -6px, padding 14px. Icon tile framed = solid #0B5BF4 bg, #EFF4FD icon, radius 10px, padding 9px, 15px. Number H3 23px/800/1.05/-.9px #0B5BF4 (21px ≤1024, 20px ≤767); label 12.5px/400/1.35 #5D6675 (15px ≤767). Stat icons verbatim from DOM: 9 complete guides fa-store, 3 short guides fa-boxes-stacked, 2 comparisons fa-envelope.
- **Section paddings**: featured/complete/short/comparisons/differs/order/production/elsewhere/FAQ all 100/100, 72/72 ≤1024, 56/56 ≤767. Backgrounds: featured #FFF, complete #F7F9FC, short #F7F9FC, comparisons #F7F9FC, differs #FFF, order #F7F9FC, production #FFF, elsewhere #F7F9FC, FAQ #FFF (no bg rule — white). CTA section 90/100, white.
- **H2 44px/800/1.15/-1px #091325 centre** (36px ≤1024, 30px ≤767). Section heads: flex column, align center, gap 16px, padding-bottom 46px. Lead 17px/1.7 #5D6675 centre.
- **Cards** (complete/short/comparison share the shell): bg #FFF, 1px #E6EBF3 border, radius 22px, padding 26px 24px, gap 9px; img width 100%, radius 12px. H4 12px/800/1.3/1px #0B5BF4 left (11.5px ≤767). H3 17.5px/800/1.35/-.3px #091325 (17px ≤1024, 16.5px ≤767). Body p 14.5px/400/1.6 #5D6675 (15px ≤767). Output list: icon blue #0B5BF4, text 16px/1.6 #5D6675. Grids 3-col gap 24px (2-col ≤1024, 1-col ≤767).
- **Comparison cards**: label 12.5px/800/1.3/.3px #0A4ED4 (15px ≤767); bullets text 15px/1.65 #5D6675, blue checks; "Read the comparison →" 14.5px/700/1.5 #0A4ED4 (15px ≤767).
- **Featured split**: flex row, space-between, align center, gap 48px; text col 52% (P2 17px/1.75 #5D6675, 16px ≤1024), image col 43% (img radius 18px, shadow 0 16px 40px -14px; caption 13px/1.5 #6B7280 centre, 15px ≤767). Featured checklist icons BLUE #0B5BF4, text 16px/1.6.
- **"How this differs" is NOT a table** — 6 flex rows (header + 5) inside a flex-column wrapper (gap 0). Header row: bg navy #091325, radius 14px 14px 0 0, padding 14px 20px, gap 0 10px. Body rows: border 0 1px 1px #E6EBF3, padding 15px 20px (12px ≤767), gap 8px 10px, bg alternate #FFF / #F7F9FC (rows 3, 5 pale); last row radius 0 0 14px 14px. Cells: first 34%, others 30% (100% ≤767). Header cells 13.5px/700/1.4/.4px white (first left, others centre; 15px ≤767). Body first col 15px/700/1.55 #1B2437 left; others 15px/400/1.55 #5D6675 centre. **There are NO row labels in control** — walkthrough's "What it does / What you finish with / Time / How to use it / Filed under" labels are INVENTED. Closing 15px/1.55 #5D6675 centre.
- **Steps**: 3-col grid gap 26px (4 steps, 3+1 wrap), 2-col ≤1024, 1-col ≤767. Step card bg #FFF, 1px #E6EBF3, radius 22px, padding 26px 24px, gap 9px. Number is a BLUE BADGE tile (not large blue text): #0B5BF4, min-height 46px, radius 13px, shadow 0 10px 26px -6px rgb(11 91 244/.42), H6 "01" white 17px/800/1em centre. Step H3 19px/800/1.3/-.3px #091325 (18px ≤767); body 15px/1.62 #5D6675. Steps closing 15.5px/1.7 #6B7280 centre.
- **In production / Elsewhere**: 4-col grids gap 24px (2-col ≤1024, 1-col ≤767). Cards bg #FFF, 1px #E6EBF3, radius 22px, padding 26px 24px, gap 12px. H3 18px/800/1.28/-.4px #091325 (17px ≤1024, 16px ≤767); p 15px/1.6 #5D6675.
- **FAQ**: LiteSpeed n-accordion rule in served-HTML inline style: width 70% / max-width 880px centred (88% ≤1024, 100% ≤640); answers 15.5px/1.72, max-width 70ch. Descendant selector `.gdx-page.gdx-faq .faq-list` (never compound).
- **Section ids** (from control): guides-hero, guides-featured, guides-complete, guides-short, guides-comparisons, guides-vs-insights, guides-order, guides-next, guides-related, guides-faqs. CTA section has no id.
- **Metadata**: title "eCommerce Guides & Playbooks | Dazzle Commerce"; description "Evergreen eCommerce guides published in full: nine complete guides on growth, marketing, SEO, PPC, CRO, retention, marketplaces and international."; canonical https://dazzlecommerce.com/guides/; og same; no og:image; article modified 2026-09-05T13:03:18-05:00; twitter label1 "Time to read" / data1 "Less than a minute".

## Links (all proven from control DOM by position — 31 in `<main>`)

- Hero: /contact/ "Talk to us about your constraint" (fa-calendar-days), /pricing/ "See pricing" (fa-arrow-right).
- Featured: /guides/ecommerce-marketing/ "Read the guide" (fa-book-open), /guides/ecommerce-marketing/#mkg-checklists "Jump to the checklists" (fa-arrow-right). `id="mkg-checklists"` is 0× on this page — link rendered exactly as-is.
- Complete 9: /guides/ecommerce-growth/, /guides/ecommerce-seo/, /guides/ecommerce-ppc/, /guides/ecommerce-cro/, /guides/customer-retention/, /guides/marketplace-selling/, /guides/international-expansion/, /guides/shopify-seo/, /guides/etsy-seo/. Walkthrough's /guides/ecommerce-retention/, /guides/ecommerce-marketplaces/, /guides/ecommerce-international/ are all 0×.
- Short 3: /ecommerce-growth-assessment/, /blog/marketplace-expansion-checklist/, /blog/nine-product-page-elements-that-move-conversion/. Walkthrough's /guides/ecommerce-growth-assessment/, /guides/marketplace-launch-checklist/, /guides/product-page-standard/ are all 0×.
- Comparisons 3 (title + "Read the comparison →" both link): /guides/comparisons/shopify-vs-woocommerce/, /guides/comparisons/amazon-vs-walmart-marketplace/, /guides/comparisons/. Walkthrough's /comparisons/shopify-vs-woocommerce/ (bare, as href) is 0×; /comparisons/amazon-vs-walmart/ is 0×. /guides/comparisons/etsy-seo-tools/ and /guides/comparisons/best-ecommerce-platform-for-seo/ are 0× (not listed).
- Differs table: "Insights" → /blog/. /insights/ is 0×. Elsewhere: /resources/ Resources hub, /blog/ Insights, /case-studies/ Case studies, /portfolio/ Portfolio.
- FAQ Q5: `<a href="/contact/">Get in touch</a> if that is the shape you want.` — link wraps ONLY "Get in touch" (not the full sentence). Q6: `<a href="/contact/">ask us</a> and the answer is almost certainly yes.`
- CTA: /contact/ "Book a conversation" (fa-calendar-days, white button), /guides/ecommerce-marketing/ "Read the marketing guide" (fa-arrow-right, ghost). Walkthrough's Calendly claim for the CTA button is wrong — Calendly appears only in the shared header.
- No VISIBLE breadcrumb (only JSON-LD BreadcrumbList). Footer LONG; Site Map → /site-map/. "desktop" is a JSON-blob artefact only, not reproduced.

## Copy variants caught (walkthrough vs control — all built from control)

Featured P2 (control: "This one starts with the constraint that is actually holding the store back, works out what you can afford to pay for a customer, and only then decides where the budget goes."); featured caption ends at "limiting the business."; complete intro adds "Each runs to eight chapters with its own checklists and frameworks, and none of them is gated." and says "Shopify and Etsy" not "platform-specific SEO"; card 1 body ends "forecasting, cadence and team."; card 4 "testing at realistic traffic."; card 8 "theme performance and app markup."; card 9 "service record — and the thirteen-tag budget."; short intro "They are cross-listed under Insights, so you will find them in both places."; short card 2 body ends "pricing policy."; comparisons intro "Each one ends with a decision and a route to the page that follows."; Shopify body ends "apps, scale and the cost of leaving."; differs closing "nothing is held back for a longer version."; order intro "in the sequence a business usually needs them."; step 1 "Most teams discover the work they were about to commission is not the work that matters."; step 2 adds "because releasing it does not require buying anything."; step 3 "category architecture and indexation control, in priority order, with a Shopify-specific companion if that is your platform."; step 4 "The launch checklist exists to stop that happening before you are ready."; FAQ Q1 answer (control: "A complete guide covers a whole subject in chapters and is written to be returned to — each of the nine complete guides runs to eight chapters and thirty minutes or more. A short guide is one procedure with one output, worked through in an afternoon. Both are published in full; the difference is scope, not how much we held back."); CTA body "Work through a guide, then bring us the sentence."

## Image mapping (17 slots → control files by DOM order; 16 new + 1 reuse)

| Slot | Control file | Clone file | Scene (viewed generated file) |
|---|---|---|---|
| Hero | guides-hero.jpg | gdx-hero.webp (NEW) | Hand ticking checklist in notebook, dark teal surface, bokeh |
| Featured | mkg-hero-1024x640.jpg | gdx-mkg.webp (NEW) | Printed bar + donut charts, hand with striped pencil, meeting behind |
| Complete 1 Growth | grw-hero-1024x640.jpg | gdx-grw.webp (NEW) | Laptop with graphs + cardboard boxes |
| Complete 2 SEO | ecs-hero-1024x640.jpg | gdx-ecs.webp (NEW) | Shopper browsing category page on laptop |
| Complete 3 PPC | epp-hero-1024x640.jpg | gdx-epp.webp (NEW) | Marketer reviewing paid ads dashboard |
| Complete 4 CRO | crg-hero-1024x577.jpg | gdx-crg.webp (NEW) | Shopper entering card details at checkout |
| Complete 5 Retention | ret-hero-1024x640.jpg | gdx-ret.webp (NEW) | Store owner packing repeat orders beside laptop |
| Complete 6 Marketplaces | mpg-hero-1024x640.jpg | gdx-mpg.webp (NEW) | Team packing marketplace orders |
| Complete 7 International | iex-hero-1024x640.jpg | gdx-iex.webp (NEW) | Container ship under port cranes |
| Complete 8 Shopify SEO | shopseo-hero-1024x640.jpg | gdx-shopseo.webp (NEW) | Store owner managing Shopify orders on laptop |
| Complete 9 Etsy SEO | feed-figure-1024x658.jpg | gdx-feed.webp (NEW) | Workspace with laptop, camera, product materials |
| Short 1 Growth Assessment | audit-hero-1024x640.jpg | tpd-audit.webp (REUSE) | Senior strategists reviewing charts |
| Short 2 Marketplace Launch | mkt-hero-1024x640.jpg | gdx-mkt.webp (NEW) | Warehouse team preparing marketplace orders |
| Short 3 Product Page Standard | pdp-hero-1024x640.jpg | gdx-pdp.webp (NEW) | Shopper comparing product details on laptop |
| Comparison 1 Shopify vs Woo | dzph-rqmwnkrlvuw-1024x683.jpg | gdx-shopify.webp (NEW) | Person working on laptop beside coffee |
| Comparison 2 Amazon vs Walmart | dzph-vnmbc9szse-1024x683.jpg | gdx-amazon.webp (NEW) | Warehouse of boxes and pallets |
| Comparison 3 All comparisons | dzph-9pwlezargc-1024x683.jpg | gdx-all.webp (NEW) | Printed report compared against laptop |

All 16 generated files were viewed before use. gdx-hero and gdx-feed generated portrait (1408×1760) and were centre-cropped to 3:2 landscape (1408×938); crops re-viewed — hero keeps hand + checklist, feed keeps laptop + camera + catalogue. Dead `media-generation-*.json` sidecars deleted (16).

## File hashes (local `git hash-object`)

- `app/guides/page.tsx` — 47ba1a4b29f338c13cbb900c25b62b597ea5ffe5
- `app/globals.css` — a995ca00b14df98ab2ca155cdf79f0d3447a69ba
- `public/images/gdx-hero.webp` — 472417f45f062015d7c6d55479c2f2fb6b5a21b8
- `public/images/gdx-mkg.webp` — ae88e4f8637442dece3575c8889f6c379c2d4b54
- `public/images/gdx-grw.webp` — 42dc5c72e181cad60e74066b24e0689e8621fc4e
- `public/images/gdx-ecs.webp` — 5443d220675ec998bba8694baa87888c9a7ba00a
- `public/images/gdx-epp.webp` — e111a9b401675d7bc2ca1dd42891ca789c653853
- `public/images/gdx-crg.webp` — efdbed14d56de0e7c9e74a53e083ad4df3a7652a
- `public/images/gdx-ret.webp` — 1803538788c391d42b83ea80d993ad6f85e514fe
- `public/images/gdx-mpg.webp` — 2e2b7608016a66d0335d2fc49ab464826c226e3d
- `public/images/gdx-iex.webp` — ac38867c2750df919071f02588fe9266faa731fa
- `public/images/gdx-shopseo.webp` — 492a8b8814037e6cb872a0f58c1755ae1be4bd8f
- `public/images/gdx-feed.webp` — 05d9e0c77f274522e1c88329c29ab95fc90903b7
- `public/images/gdx-mkt.webp` — c73d3c9ec923a6967db82452e5fb9c6581b782fd
- `public/images/gdx-pdp.webp` — 529fba1e3ba05d40dea69af04071f1926b5edfdd
- `public/images/gdx-shopify.webp` — 57395e2a5bfde7eca9f5b0140e4c94fc9f626e39
- `public/images/gdx-amazon.webp` — f67d27d4c8c962ac3e5c7100a8e45b318614f7a1
- `public/images/gdx-all.webp` — 51a177f9a8972b11f10560851158b1c15b3bcad1

## Known gaps

- New images are matching stand-ins, not pixel-identical; several carry small invented on-screen text/digits (e.g. gdx-mkg "$10.3M / Performance Overview", gdx-grw dashboard figures, gdx-epp "Google / TikTok / Meta" whiteboard + dashboard figures, gdx-crg VISA card, gdx-ret/gdx-shopseo/gdx-feed invented store brands "Kindred Goods / LUMIÈRE / NORDLYS", gdx-mpg Amazon/eBay mailers, gdx-mkt Amazon/Flipkart mailers, gdx-iex MAERSK/EVERGREEN container livery, gdx-pdp invented store "NORTHWIND", gdx-shopify book titles on spines, gdx-amazon BOSCH/LG boxes, gdx-hero personal to-do list text).
- FaqAccordion aria-label gap remains (same as Tools pages).
- FAQ answers have no `<p>` wrapper in the FaqAccordion output, so the 70ch rule applies via the component's `.faq-a` max-width (verified computed 603.4px).
- Stat strip renders 2+1 (live's 2-col grid), built verbatim — not "fixed" to 3-in-a-row.
- The 9-vs-10 complete-guide discrepancy (stat says 9, page lists featured + 9) is built verbatim from control.
