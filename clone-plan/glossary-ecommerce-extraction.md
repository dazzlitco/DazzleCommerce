# Glossary eCommerce — extraction (143/177, run 3 page 2)

Route `app/resources/glossary/ecommerce/page.tsx`, CSS `.glec-*` (verified free before use; only "neglect" substring hits) immediately before `/* Footer */`, mirroring Glossary AOV `.glaov-*` with every value re-proven in LiteSpeed CSS (post 2245, `css/b393476b…css`) + inline CSS.

## Structure (10 sections)
1. Hero `#glec-hero` #F7F9FC 40/70 stacked: breadcrumb Home › Resources › Glossary › eCommerce, pill links Definition → `/resources/glossary/`, Fundamentals → `/services/`, H1 44px left, DEFINITION panel (#EFF4FD, border-left 4px), support para, buttons "The seven models" → `#glec-example` (fa-square-root-variable), "How a sale actually works" → `#glec-breakeven`, hero image max-width 860px centred 16/9 (4/3 ≤767) + caption.
2. Models `#glec-formula` #F7F9FC: centred pill "The models" + H2 44 centre + lead; navy definition panel (DEFINITION label + H2 28 white centre); 3 mini cards NO icons (gap 18, padding 20/20/22); closing note.
3. Seven models `#glec-example` white (no live bg rule): centred pill + H2 + lead; div table 3 cols (22/39/39, model left bold, text cells centre per LiteSpeed) × 9 rows, navy head, rows alternate white/#F7F9FC starting white (pale: D2C, B2B, Wholesale, Most real businesses); closing note.
4. How it works `#glec-breakeven` white: centred pill (fa-chart-simple) + H2 + lead; navy sequence panel (THE SEQUENCE + arrows H2); 3 mini cards NO icons; closing note.
5. What counts `#glec-why` #F7F9FC: centred pill + H2 + lead; 4 icon cards (gap 26, padding 30/26) × 4 blue checks (#0B5BF4 icon-list colour in LiteSpeed); closing note. Card icons: fa-arrows-left-right is live; other three are live custom SVGs — closest FA used (fa-globe, fa-store, fa-gears).
6. Confusions `#glec-mistakes` white: centred pill (fa-triangle-exclamation) + H2 + lead; 3 icon cards (gap 22, padding 26/24/28; fa-chart-simple live, fa-bullhorn/fa-shuffle closest for live SVGs); closing note with blog link.
7. Related terms `#glec-terms` white: centred pill (fa-signs-post) + H2 + lead; 6 term cards 3×2 NO icons (Average order value + ROAS linked with "Full definition →"); button The full glossary.
8. FAQ `#glec-faqs` white: pill Questions (fa-circle-question) + H2 "eCommerce FAQs" + lead; 8 from JSON-LD + DOM; Q6 link marketplace management → `/marketplace-management-marketing/`, Q8 link free eCommerce audit → `/ecommerce-audit/` (both DOM-proved). Width 70%/880px descendant selector, answers 15.5px/1.72 inline `!important`.
9. Related resources `#glec-related` white: pill Keep reading + H2 + lead; 3 image cards (STATISTICS → `/resources/statistics/`, GLOSSARY, GUIDE; images 16/10 inline rule); button All guides → `/guides/`.
10. Final CTA gradient (element `7e927d6` contains CTA H2; `linear-gradient(125deg,#0B5BF4,#0A44C4)`, radius 28, pad 72/56 via `.final-cta-blue` inner-container): H2 white 44 centre; buttons → `/ecommerce-audit/` (fa-calendar-days) + `/services/`.

## Counts (verify.py PASS, first run)
- Copy 165/165 control nodes (166 incl. `<main>` artefact; re-extraction identical)
- Links 13/13 unique, 21/21 total anchors — exact vs control `<main>`
- Images 4/4 loaded: all viewed reuses (gdx-pdp hero, ecs-measure, tlm-dashboard, ecs-hero); 0 new
- FAQ 8/8 opened, 806.4px @1440 / 342px @390, answers 15.5px/1.72
- Table 9 rows exact shading; term cards 6; formula panels 2
- Build exit 0; overflow 0 @1440/@390; literal `\u2014`/`\u2019` 0 in built HTML; AOV regression clean (CTA gradient, 0 glec classes)

## Variant verdict
Walkthrough paraphrased summary: verdict.py 8 quoted strings ≥40 chars, 6 IN control, 2 OUT (both summary narration), 0 in REST. No wholesale verdict drawable. Direct variant evidence: walkthrough FAQ Q6 link `/services/marketplace-management/` vs control `/marketplace-management-marketing/`; related card 1 `/resources/ecommerce-statistics/` vs control `/resources/statistics/`. Built from control throughout. Hero anchor ids `#glec-example`/`#glec-breakeven` point at seven-models/how-it-works sections in control — reproduced as-is.

## Known gaps
- Reuse images are matching stand-ins with small invented on-screen text/figures.
- FAQ `<button>` vs live H3, no aria-label.
- Eyebrow/card custom SVG icons replaced with closest Font Awesome equivalents (fa-layer-group eyebrows for The models/Seven models/What counts, fa-forward Keep reading).
- Closing-note top margin 24px by family pattern (no live margin rule); white sections explicit #fff where live has no background rule.
- Table column widths 22/39/39 by family pattern (live cell containers carry no explicit widths).
