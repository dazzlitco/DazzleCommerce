# Glossary ROAS — extraction (144/177, run 3 page 3)

Route `app/resources/glossary/roas/page.tsx`, CSS `.glroas-*` (verified free before use) immediately before `/* Footer */`, mirroring Glossary eCommerce `.glec-*` with every value re-proven in LiteSpeed CSS (post 1997, `css/c250b2ff…css`) + inline CSS.

## Structure (10 sections)
1. Hero `#glroas-hero` #F7F9FC 40/70 stacked: breadcrumb Home › Resources › Glossary › ROAS, pill links Definition → `/resources/glossary/`, Paid media → `/ecommerce-ppc/`, H1 44px left, DEFINITION panel (#EFF4FD, border-left 4px), support para, buttons "See the formula" → `#glroas-formula` (fa-square-root-variable), "Break-even ROAS" → `#glroas-breakeven`, hero image max-width 860px centred 16/9 (4/3 ≤767) + caption.
2. Formula `#glroas-formula` #F7F9FC: centred pill "The formula" + H2 44 centre + lead; navy formula panel (FORMULA label + H2 28 white centre); 3 mini cards NO icons (gap 18, padding 20/20/22); closing note.
3. Worked example `#glroas-example` white (no live bg rule): centred pill "Worked example" + H2 + lead; div table 3 cols (34/30/30, line left bold, values centre) × 9 rows, navy head, rows alternate white/#F7F9FC starting white (pale: Ad spend, Cost of goods, Returns, Verdict); values carry NO currency symbols; verdict plain grey #5D6675 15/400 centre (walkthrough colour-coded claim wrong); footnote.
4. Break-even `#glroas-breakeven` white: centred pill (fa-chart-simple) "The number that matters" + H2 + lead; navy formula panel; 3 margin mini cards NO icons; closing note.
5. Reading `#glroas-reading` (live id `#glroas-why`) #F7F9FC: centred pill "Reading it properly" + H2 + lead; 4 icon cards in ONE row (grid repeat(4,1fr) gap 26, padding 30/26 — walkthrough 2×2 wrong) × 4 blue checks (#0B5BF4 icon-list colour in LiteSpeed); closing note. Card icons: fa-arrows-left-right is live (card 4); other three are live custom SVGs — closest FA used (fa-scale-unbalanced, fa-copy, fa-circle-question).
6. Mistakes `#glroas-mistakes` white: centred pill (fa-triangle-exclamation) + H2 + lead; 3 icon cards (gap 22, padding 26/24/28; fa-chart-simple live on card 3, fa-plus/fa-bullseye closest for live SVGs); closing note with blog link.
7. Related terms `#glroas-terms` white: centred pill (fa-signs-post) + H2 + lead; 6 term cards 3×2 NO icons (ACoS + Average order value linked with "Full definition →"); button The full glossary.
8. FAQ `#glroas-faqs` white: pill Questions (fa-circle-question) + H2 "ROAS FAQs" + lead; 8 from JSON-LD + DOM; Q3 link ACoS → `/resources/glossary/acos/`, Q8 link free eCommerce audit → `/ecommerce-audit/` (both DOM-proved; JSON-LD answers carry no links). Width 70%/880px descendant selector, answers 15.5px/1.72 inline `!important`.
9. Related resources `#glroas-related` white: pill Keep reading + H2 + lead; 3 image cards (INSIGHT → blog, TEMPLATE, DEFINITION → ACoS; card 1 reuses hero image; images 16/10 inline rule); button All guides → `/guides/`.
10. Final CTA gradient (element `7e927d6` contains CTA H2; `linear-gradient(125deg,#0B5BF4,#0A44C4)`, radius 28, pad 72/56 via `.final-cta-blue` inner-container): H2 white 44 centre; buttons → `/ecommerce-audit/` (fa-calendar-days) + `/ecommerce-ppc/`.

## Counts (verify.py PASS, first run)
- Copy 165/165 control nodes (166 incl. `<main>` artefact; re-extraction identical)
- Links 12/12 unique, 21/21 total anchors — exact vs control `<main>`
- Images 4/4 loaded (3 unique): all viewed reuses (tbr-roas hero + related card 1, tlm-dashboard, tpm-acos); 0 new
- FAQ 8/8 opened, 806.4px @1440 / 342px @390, answers 15.5px/1.72
- Table 9 rows exact shading; term cards 6; formula panels 2
- Build exit 0; overflow 0 @1440/@390; literal `\u2014`/`\u2019` 0 in built HTML; eCommerce regression clean (CTA gradient, 0 glroas classes)

## Variant verdict
Walkthrough paraphrased summary: verdict.py 8 quoted strings ≥40 chars, 2 IN control, 6 OUT (all summary narration), 0 in REST. No wholesale verdict drawable. Direct walkthrough errors vs control: verdict colour-coded (plain grey in control), reading cards 2×2 (4-col row in LiteSpeed). Built from control throughout.

## Known gaps
- Reuse images are matching stand-ins with small invented on-screen text/figures.
- FAQ `<button>` vs live H3, no aria-label.
- Eyebrow/card custom SVG icons replaced with closest Font Awesome equivalents (fa-layer-group eyebrows for The formula/Worked example/Reading it properly, fa-forward Keep reading).
- Closing-note top margin 24px by family pattern (no live margin rule); white sections explicit #fff where live has no background rule.
- Table column widths 34/30/30 by family pattern (live cell containers carry no explicit widths).
