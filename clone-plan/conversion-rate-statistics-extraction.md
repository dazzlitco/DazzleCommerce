# eCommerce Conversion Rate Statistics — extraction note

Page 147/177 (run 3 page 6), register #129. Route `app/resources/statistics/ecommerce-conversion-rate/page.tsx`, prefix `.stscr-*` (verified free in globals.css — 0 hits before build; live ids `#stscr-hero/#stscr-rate/#stscr-caveat/#stscr-reasons/#stscr-costs/#stscr-fixes/#stscr-context/#stscr-sources/#stscr-faqs/#stscr-related` kept). Built 2026-12-13 from served control only (live-conversion.html 400,917 bytes + REST 148,296; Elementor post 2239; post CSS `css/aeafb43ed2af6430660bd8f31f848eb3.css`). NOT pushed — parent pushes. No new images, no image upload needed.

## Structure (11 sections, all proved in LiteSpeed CSS + DOM)

1. Hero `#stscr-hero` #F7F9FC 40/70 stacked: breadcrumb Home › Resources › Statistics › Conversion Rate, pill links Statistics → `/resources/statistics/`, Conversion → `/conversion-rate-optimization/`, H1 45px left, intro 19/1.7 max-width 820, 4-cell stat bar (24 figures / 4 primary sources / October 2026 / April 2027), buttons Rates by industry → `#stscr-reasons` (fa-chart-column) / Read it properly first → `#stscr-fixes` (arrow after), hero image max-width 860 centred 16/9 + caption.
2. Headline #F7F9FC: pill fa-layer-group "The headline", 3 stat cards 3-col gap 22 (IRP / Littledata / Dynamic Yield via Smart Insights).
3. Read it properly white: pill fa-book-open, text 52% left (body 16.5/1.8, 5 green ticks #0D9668, closing 15.5) / image 43% right 16/10 + caption. (Walkthrough sides correct; caveat image is 16/10 here, grouped with related in inline CSS — differs from Cart's 4/3.)
4. By industry white: pill fa-layer-group "By industry", 6 stat cards 3-col (all IRP August 2026).
5. Rate against basket size #F7F9FC: pill fa-tag, div table 3 cols (34/30/30; first cell left bold #1B2437, others centre #5D6675; head 13.5/700 white, first head cell left, others centre) × 7 rows, navy head radius 14/14/0/0, body rows alternate white/#F7F9FC starting white, last row radius 0/0/14/14, £ values, footnote 13px centre with IRP link ("eCommerce Market Data").
6. Before you compare white: pill fa-layer-group, 4 fix cards 4-col gap 26 pad 30/26, solid blue tiles (elementor-view-framed, bg #0B5BF4, icon #EFF4FD, pad 13 radius 13), blue checks ×4, closing line 15.5 centre with CRO guide + calculator links.
7. Context #F7F9FC: pill fa-layer-group, 3 stat cards (Littledata / Smart Insights / Baymard).
8. Sources white: pill fa-layer-group "The sources", 3 numbered source cards 2-col gap 20 (card 3 has two title links joined by "·"), closing line 15 centre.
9. FAQ white: pill fa-circle-question "Questions", 8 items from JSON-LD + DOM; only Q8 answer links: free eCommerce audit → `/ecommerce-audit/`, CRO guide → `/guides/ecommerce-cro/` DOM-proved.
10. Related white: pill "Keep reading", 3 image cards 3-col gap 24 pad 18/18/24, plain label 12/800 ls1 blue (GUIDE/TOOL/STATISTICS, not badge pills), title 18 linked navy, body 14.5/1.6, All statistics outline button arrow-after centred margin-top 30 → `/resources/statistics/`.
11. CTA 90/100 gradient (element `bc436a2` contains CTA H2; linear-gradient 125deg #0B5BF4 → #0A44C4, radius 28, pad 72/56, H2 white 44 centre, lead #CFE0FE max 640), buttons Get your free eCommerce audit → `/ecommerce-audit/` (fa-calendar-days) + See our CRO services → `/conversion-rate-optimization/` (arrow after). Inner-container pattern.

Stat card: white, border #E6EBF3, radius 22, pad 26/24, figure H3 40/800 #0B5BF4, body 16/1.7 #1B2437, source block border-top pad-top 14, SOURCE label 10.5/800 ls 1.1, source line 13.5/500 (org plain + linked title), meta 13 #6B7280. 12 figures in stat cards (3+6+3); hero claims 24 figures total incl. table/FAQ figures — reproduced verbatim.

Inline CSS: FAQ n-accordion 70%!important max 880 (88% ≤1024, 100% ≤640), answers 15.5/1.72 max 70ch; hero image max-860 16/9 (4/3 ≤767); caveat + related images 16/10.

Metadata: title/desc as parent-proved, canonical, OG article modifiedTime 2026-10-08T10:52:46-05:00, Twitter summary_large_image, data1 "Less than a minute".

## Counts (verify.py PASS, build exit 0)

- Copy 242/242 entity-aware (243 nodes incl. `<main>` artefact).
- Links 14/14 unique (10 internal incl. 2 anchors + 4 external source URLs verbatim: baymard.com, irpcommerce.com, littledata.io, smartinsights.com), 34 total anchors exact.
- Images 5/5 loaded, all reuses viewed against control alts, 0 new: crg-browse (hero, hands on laptop product grid), ecommerce-growth-assessment-shopper (caveat, shopper browsing laptop), crg-test (related GUIDE, analyst with charts), crg-checkout (related TOOL, checkout screen + card), tli-stats (related STATISTICS, printed charts).
- FAQ 8/8 opened, width 806.4 @1440, 342 @390, answers 15.5px.
- CTA gradient/radius/padding/H2 computed OK; eyebrow pill computed OK; all 11 section paddings/backgrounds OK; figure/SOURCE/stat-bar label/table head+shading/related label computed OK; hero img 860.
- Overflow 0 @1440/@390. Literal `\u2014`/`\u2019` 0 in built HTML. Cart Abandonment regression: CTA gradient intact, 0 stscr classes.
- `npm run build` exit 0.

## Variant verdict

Walkthrough report is a paraphrased structure summary: 10 quoted fragments ≥40 chars, 4 IN / 6 OUT entity-aware, 0 OUT in REST; OUT fragments are summary prose spanning quotes, not page copy — no wholesale verdict drawable; counts unchanged. Direct variant evidence in walkthrough links, all corrected from control: header CTA calendly /strategy-call (shared /30min), Conversion pill → `?topic=conversion` (control `/conversion-rate-optimization/`), external IRP/Littledata URLs differ, closing/related links `/resources/guides/ecommerce-cro-guide/` + `/resources/tools/...` (control `/guides/ecommerce-cro/`, `/tools/conversion-rate-calculator/`), related third card + All statistics button (control: Cart Abandonment Statistics card, All statistics → `/resources/statistics/`).

## Corrections to brief/summary

- Total anchors 34 (builder recount; no parent figure given).
- Caveat image aspect 16/10 (not Cart's 4/3) — proved from inline CSS grouping.
- "desktop" 10× outside data-settings is real copy (fix-card checks, context card, source card 3, FAQ Q6 + JSON-LD duplicate) — reproduced verbatim.
- Everything else in parent facts confirmed (title/meta/data1, 0 tables, rsaquo 3, /contact/ 0×, FAQ 8 + Q8-only links, hero pills/hrefs, stat bar, H2 sequence, gradient CTA, image order/alts, 10 internal + 4 external hrefs).

## Known gaps

- Reuse images are matching stand-ins, not pixel-identical (TOOL card checkout has card/desk scene rather than plain background; caveat/related scenes close to alts).
- Footer-line top margin 24px by family pattern (no live margin rule proved).
- White sections explicit #fff where live has no background rule.
- FAQ `<button>` vs live H3, no aria-label (family gap).
- Eyebrow/fix-card icons are closest Font Awesome equivalents of live inline SVGs (layer-group/book-open/tag/left-right; wallet/user-plus/shield-halved/magnifying-glass-chart — same icon set/order as Cart, svg-hash proved).
- Source-line link colour #0B5BF4 by family/global pattern.
