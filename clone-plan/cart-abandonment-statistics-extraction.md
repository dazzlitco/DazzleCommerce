# Cart Abandonment Statistics — extraction note

Page 146/177 (run 3 page 5), register #128. Route `app/resources/statistics/cart-abandonment/page.tsx`, prefix `.stscart-*` (verified free in globals.css — 0 hits before build; live ids `#stscart-hero/#stscart-rate/#stscart-caveat/#stscart-reasons/#stscart-costs/#stscart-fixes/#stscart-context/#stscart-sources/#stscart-faqs/#stscart-related` kept). Built 2026-12-13 from served control only (live-cart.html 395,925 bytes + REST 143,037; Elementor post 2008; post CSS `css/7d03e7e68cc2907346203e0bac02a458.css`). NOT pushed — parent pushes. No new images, no image upload needed.

## Structure (11 sections, all proved in LiteSpeed CSS + DOM)

1. Hero `#stscart-hero` #F7F9FC 40/70 stacked: breadcrumb Home › Resources › Statistics › Cart Abandonment, pill links Statistics → `/resources/statistics/`, Conversion → `/conversion-rate-optimization/`, H1 45px left, intro 19/1.7 max-width 820, 4-cell stat bar (12 figures / 3 primary sources / September 2026 / March 2027), buttons The reasons, ranked → `#stscart-reasons` (fa-chart-column) / What to do about them → `#stscart-fixes` (arrow after), hero image max-width 860 centred 16/9 + caption.
2. Headline #F7F9FC: pill fa-layer-group "The headline", 3 stat cards 3-col gap 22.
3. Read it properly white: pill fa-book-open, text 52% left (body 16.5/1.8, 5 green ticks #0D9668, closing 15.5) / image 43% right 4/3 + caption. (Walkthrough sides correct.)
4. Reasons white: pill fa-layer-group "The reasons", 6 stat cards 3-col.
5. Costs #F7F9FC: pill fa-tag "What each one costs", div table 3 cols (34/30/30) × 7 rows, navy head radius 14/14/0/0, body rows alternate white/#F7F9FC starting white, last row radius 0/0/14/14, footnote 13px centre.
6. What to do white: pill fa-layer-group, 4 fix cards 4-col gap 26 pad 30/26, solid blue tiles (elementor-view-framed, bg #0B5BF4, icon #EFF4FD, pad 13 radius 13), blue checks ×4, closing line 15.5 centre with eCommerce CRO checklist link.
7. Context #F7F9FC: pill fa-layer-group, 3 stat cards.
8. Sources white: pill fa-layer-group "The sources", 3 numbered source cards 2-col gap 20, closing line 15 centre.
9. FAQ white: pill fa-circle-question "Questions", 8 items from JSON-LD + DOM; Q2 → `/resources/statistics/ecommerce-conversion-rate/`, Q3 → `/blog/abandoned-cart-flow-structure/`, Q8 → `/ecommerce-audit/` DOM-proved.
10. Related white: pill "Keep reading", 3 image cards 3-col gap 24 pad 18/18/24, plain label 12/800 ls1 blue (CHECKLIST/INSIGHT/STATISTICS, not badge pills), title 18 linked navy, body 14.5/1.6, All guides outline button arrow-after centred margin-top 30 → `/guides/`.
11. CTA 90/100 gradient (element `bc436a2` contains CTA H2; linear-gradient 125deg #0B5BF4 → #0A44C4, radius 28, pad 72/56, H2 white 44 centre, lead #CFE0FE max 640), buttons Get your free eCommerce audit → `/ecommerce-audit/` (fa-calendar-days) + See our CRO services → `/conversion-rate-optimization/` (arrow after). Inner-container pattern. Walkthrough "solid blue" claim wrong — gradient proved.

Stat card: white, border #E6EBF3, radius 22, pad 26/24, figure H3 40/800 #0B5BF4, body 16/1.7 #1B2437, source block border-top pad-top 14, SOURCE label 10.5/800 ls 1.1, source line 13.5/500 (org plain + linked title), meta 13 #6B7280. 12 figures total (3+6+3).

Inline CSS: FAQ n-accordion 70%!important max 880 (88% ≤1024, 100% ≤640), answers 15.5/1.72 max 70ch; hero image max-860 16/9 (4/3 ≤767); caveat image 4/3 (16/10 ≤767); related images 16/10.

Metadata: title/desc as parent-proved, canonical, OG article modifiedTime 2026-09-11T14:09:09-05:00, Twitter summary_large_image, data1 "Less than a minute".

## Counts (verify.py PASS, build exit 0)

- Copy 238/238 entity-aware (239 nodes incl. `<main>` artefact).
- Links 14/14 unique (11 internal incl. 2 anchors + 3 external source URLs verbatim: baymard.com, irpcommerce.com, nrf.com), 32 total anchors exact.
- Images 5/5 loaded, all reuses viewed against control alts, 0 new: ecommerce-growth-assessment-shopper (hero, hands on laptop), resx-cart (caveat, shopper with card/laptop at home), crg-checkout (related CHECKLIST), tcn-cart (related INSIGHT, glasses + payment cards on laptop), tli-stats (related STATISTICS).
- FAQ 8/8 opened, width 806.4 @1440, 342 @390, answers 15.5px.
- CTA gradient/radius/padding/H2 computed OK; eyebrow pill computed OK; all 11 section paddings/backgrounds OK; figure/SOURCE/stat-bar label/table head+shading/related label computed OK; hero img 860.
- Overflow 0 @1440/@390. Literal `\u2014`/`\u2019` 0 in built HTML. Statistics index regression: CTA gradient intact, 0 stscart classes.
- `npm run build` exit 0.

## Variant verdict

Walkthrough report is a paraphrased structure summary: 10 quoted fragments ≥40 chars, 1 IN / 9 OUT entity-aware, 0 OUT in REST; OUT fragments are summary prose, not page copy — no verdict drawable; counts unchanged. Walkthrough structure matched control except CTA background (solid claim vs proved gradient).

## Corrections to brief/summary

- Total anchors 32 (builder recount; no parent figure given).
- Everything else in parent facts confirmed (title/meta/data1, 0 tables, rsaquo 3, /contact/ 0×, FAQ 8 + Q2/Q3/Q8 links, hero pills/hrefs, stat bar, H2 sequence, gradient CTA, image order/alts).

## Known gaps

- Reuse images are matching stand-ins, not pixel-identical (hero shows product collection rather than basket; caveat/related scenes close to alts).
- Footer-line top margin 24px by family pattern (no live margin rule proved).
- White sections explicit #fff where live has no background rule.
- FAQ `<button>` vs live H3, no aria-label (family gap).
- Eyebrow/fix-card icons are closest Font Awesome equivalents of live inline SVGs (layer-group/book-open/tag/left-right; wallet/user-plus/shield-halved/magnifying-glass-chart).
- Source-line link colour #0B5BF4 by family/global pattern.
