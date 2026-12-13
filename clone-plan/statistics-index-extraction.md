# Statistics index — extraction note

Page 145/177 (run 3 page 4), register #127. Route `app/resources/statistics/page.tsx`, prefix `.sts-*` (verified free in globals.css and app; live ids `#sts-market`/`#sts-sources` kept, plus all live section ids). Built 2026-12-13 from served control only (live-statistics.html 452,705 bytes + REST 206,910; Elementor post 2006; post CSS `css/d12551ba4742ff0f728b5b834835cede.css`). NOT pushed — parent pushes.

## Structure (13 sections, all proved in LiteSpeed CSS + DOM)

1. Hero `#sts-hero` #F7F9FC 40/70 stacked: breadcrumb Home › Resources › Statistics, pill links Statistics → `/resources/`, Market data → `/resources/glossary/`, H1 45px left, intro 19/1.7 max-width 820, 4-cell stat bar (white, radius 16, pad 18/22, cells 22%), buttons Market size and growth → `#sts-market` (fa-chart-column) / See every source → `#sts-sources` (arrow after), hero image max-width 860 centred 16/9 + caption.
2. Standard white 100/100: pill fa-lightbulb "The standard", image 43% 4/3 + caption / text 52%, 5 green ticks. Intro says "Four conditions" but list has five items — control-confirmed, reproduced.
3. Market #F7F9FC: pill fa-globe, 4 stat cards 2-col gap 22.
4. Geography white: pill fa-layer-group, 3 stat cards 3-col.
5. Definitions #F7F9FC: pill fa-book-open, div table 3 cols (34/30/30) × 8 rows, navy head radius 14/14/0/0, body rows alternate white/#F7F9FC starting white, last row radius 0/0/14/14, closing note 13px centre.
6. Behaviour white: pill fa-users, 6 stat cards 3-col.
7. Leaks #F7F9FC: pill fa-globe, 6 stat cards 3-col, footer line → cart abandonment statistics.
8. Platforms white: pill fa-screwdriver-wrench, 4 stat cards 2-col.
9. Sources #F7F9FC: pill fa-layer-group, 9 numbered source cards 2-col gap 20 (number chip #EFF4FD radius 8 width 28, org H3 16.5, linked title 14.5, Published/Method/What it does not cover 13.5 with strong labels), closing line.
10. Process white: pill fa-diagram-project, 4 icon cards 4-col gap 26 pad 30/26, solid blue tiles, blue checks ×4, footer Tell us → `/contact/`.
11. By subject white: pill fa-layer-group, 6 image cards 3-col gap 24 pad 18/18/26, badge pill, Cart Abandonment Published + 3 blue checks + "Read the comparison →", Conversion Rate Published no checks + "Read the statistics →", Shopify/Amazon/Mobile/Fashion In production + note, footer Ask us → `/contact/`. Order Cart, Shopify, Amazon, Mobile, Conversion, Fashion.
12. FAQ white: pill fa-circle-question, 8 items from JSON-LD + DOM; Q6 link `/case-studies/`, Q8 link `/ecommerce-audit/` DOM-proved.
13. CTA 90/100 gradient (element `2c7a518` contains CTA H2; linear-gradient 125deg #0B5BF4 → #0A44C4, radius 28, pad 72/56, H2 white 44 centre, lead #CFE0FE max 640), buttons Get your free eCommerce audit → `/ecommerce-audit/` (fa-calendar-days) + Browse all resources → `/resources/` (arrow after). Inner-container pattern.

Stat card: white, border #E6EBF3, radius 22, pad 26/24, figure H3 40/800 #0B5BF4, body 16/1.7 #1B2437, source block border-top pad-top 14, SOURCE label 10.5/800 ls 1.1, source line 13.5/500 (org plain + linked title), meta 13 #6B7280. 23 figures total (4+3+6+6+4).

Inline CSS: FAQ n-accordion 70%!important max 880 (88% ≤1024, 100% ≤640), answers 15.5/1.72 max 70ch; hero image max-860 16/9 (4/3 ≤767); standard image 4/3 (16/10 ≤767); subject images 16/10.

Metadata: title/desc as parent-proved, canonical, OG article modifiedTime 2026-09-11T14:07:03-05:00, Twitter summary_large_image, data1 "Less than a minute".

## Counts (verify.py PASS, first run)

- Copy 386/386 entity-aware (387 nodes incl. `<main>` artefact; node 0167 replacement char in saved file is clean "·" on re-extraction — built clean).
- Links 19/19 unique (10 internal incl. 2 anchors + 9 external source URLs verbatim), 49 total anchors exact.
- Images 8/8 loaded, all reuses viewed against control alts: tli-stats (hero), gls-aov (standard), resx-cart, shopify-hero, amazon-hero, aus-market-mobile, crg-checkout, ind-ind-fashion. No new images.
- FAQ 8/8 opened, width 806.4 @1440, 342 @390, answers 15.5px.
- CTA gradient/radius/padding/H2 computed OK; eyebrow pill computed OK; all 13 section paddings/backgrounds OK; figure/SOURCE/stat-bar label/table head+shading/badge computed OK; hero img 860.
- Overflow 0 @1440/@390. Literal `\u2014`/`\u2019` 0 in built HTML. Glossary ROAS regression: CTA gradient intact, 0 sts classes.
- `npm run build` exit 0.

## Variant verdict

Walkthrough report is a paraphrased structure summary: 12 quoted fragments ≥40 chars, 3 IN / 9 OUT both raw and clean entity-aware, but the OUT fragments are summary prose, not page copy — no verdict drawable; counts unchanged. Walkthrough structure matched control except "pull-quote" (control: caption under standard image).

## Corrections to brief/summary

- Total anchors 49, not 52 (summary figure wrong; DOM recount).
- Standard image caption, not pull-quote.
- Everything else in parent facts confirmed (title/meta/data1, 0 tables, rsaquo 2, /contact/ 2×, FAQ 8 + Q6/Q8 links, hero pills/hrefs, stat bar, H2 sequence, four-vs-five anomaly).

## Known gaps

- Reuse images are matching stand-ins, not pixel-identical (resx-cart shows woman at laptop checkout vs alt "hands on a laptop showing basket"; gls-aov calculator/glasses/folders vs alt "notebook with calculator"; aus-market-mobile phone in trolley vs alt "smartphone used for mobile shopping").
- Footer-line top margin 24px by family pattern (no live margin rule proved).
- White sections explicit #fff where live has no background rule.
- FAQ `<button>` vs live H3, no aria-label (family gap).
- Source-line link colour #0B5BF4 by family/global pattern (not separately probed in post CSS).
