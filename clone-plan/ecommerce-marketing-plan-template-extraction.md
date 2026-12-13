# eCommerce Marketing Plan Template — extraction (154/177, run 4 page 3)

Route: `app/resources/templates/ecommerce-marketing-plan-template/page.tsx`, CSS `.tplmkt-*`
(grep-verified free, 0 hits before build; block immediately before `/* Footer */`,
mirrored from `.tplkpi-*` with values re-proven in post-2073 LiteSpeed CSS).
Live ids kept: `#tplmkt-hero/-why/-contents/-sections/-howto/-mistakes/-download/-budget/-faqs/-related`.

## Control
- `live-marketing.html` plain URL HTTP 200, 391,913 bytes; `live-rest.json` 137,094 bytes.
- Re-extracted nodes identical to `control-text.txt`: 186 nodes (185 + `<main>` artefact).
- Title "eCommerce Marketing Plan Template (DOCX + XLSX)" (no site suffix, audit/CRO pattern);
  meta desc + data1 "Less than a minute" confirmed. 0 real tables, rsaquo 3×, "desktop" 0
  outside data-settings, /contact/ 0× in main, /book-a-strategy-call/ 1× (CTA).
- Links: 13 unique / 16 total anchors in `<main>`, exact. Two downloads verbatim:
  DOCX `/wp-content/uploads/2026/09/dazzle-ecommerce-marketing-plan-template.docx` (hero + panel 1),
  XLSX `/wp-content/uploads/2026/09/dazzle-ecommerce-marketing-budget.xlsx` (panel 2).
  Walkthrough variant `/resources/guides/` NOT in control; All guides → `/guides/`.
- FAQ JSON-LD 8, no answer links (DOM-proved, matches walkthrough claim).
- CTA gradient element bb076c2 contains CTA H2 (DOM containment), buttons
  Book a Strategy Call → `/book-a-strategy-call/`, Request a Proposal → `/request-a-proposal/`.

## Structure proved in LiteSpeed (post-2073)
Hero stacked #F7F9FC 40/70 (d0a3849), H1 45 left, 4-col meta, DOCX + anchor buttons,
max-860 hero image 16/9 + caption; why pale (f5696a0) image 43% left 4/3 + caption,
text 52%, two body paras, 5 green ticks (#0D9668); contents white, 2 file cards
2-col gap 22 (7eabd7f), blue ticks, icons file-word/table-cells-large, footer line;
sections white, div table 3 cols 34/30/30 × 10 rows, navy head (#091325 b40f6bc),
rows alternate white/#F7F9FC ending white, footnote; howto pale (74a12cb), 6 step
cards 3-col gap 26 (345a769), padding 32/26, blue 46px number tiles, card 2
break-even calculator link, footer line; mistakes white, 6 icon cards 3-col gap 22
(list-ul/bullseye/percent/ban/chart-line/calendar-xmark), footer line; download +
budget TWO separate white sections 100/100 each, #EFF4FD panels border-left 4px,
radius 4/20/20/4, padding 34/36/36/34, plain DOWNLOAD eyebrow, H2 26 left, 4-col
meta; FAQ 8; related 3 image cards gap 24 + All guides; gradient CTA
125deg #0B5BF4→#0A44C4 radius 28 pad 72/56. Eyebrow icons from live SVG classes:
award (why), layer-group ×5, circle-question (FAQ). Inline CSS: FAQ answers
15.5px/1.72 !important, n-accordion 70%/880px, hero 860 16/9 (4/3 ≤767),
why 4/3 (16/10 ≤767), related 16/10.

## Verification (build exit 0, verify.py FAILS: none)
Copy 185/185 entity-aware, links 13/13 unique, anchors 16/16, images 5/5 loaded,
FAQ 8/8 opened (806.4px @1440, 342 @390, answers 15.5px), file cards 2, step
cards 6, mistake cards 6, table rows 10, download panels 2, related 3, CTA
gradient/radius/pad/H2 computed, eyebrow pill, all 11 section paddings/backgrounds,
H1 45 left, H2 44 centre, hero pill, meta label, solid blue tiles, green/blue
ticks, table shading exact, download panel, step-number tile, hero img 860,
overflow 0 @1440/@390, literal escapes 0, KPI regression clean (gradient intact,
0 tplmkt classes).

## Images: 5/5 reuses, 0 new (all viewed)
`ecommerce-marketing-hero.webp` (team at planning board — hero), `tnr-hero.webp`
(two colleagues at laptop — why), `tlm-dashboard.webp` (related KPI),
`how-we-work-strategy-board.webp` (planning board — related calendar),
`tbr-roas.webp` (margin calculations — related tool). Alts verbatim. No upload needed.

## Variant verdict
Walkthrough paraphrased; 2 quoted fragments ≥40 chars, raw IN 2 / OUT 0,
clean entity-aware IN 2 / OUT 0, OUT-in-REST 0 — no wholesale verdict drawable,
counts unchanged. One variant link in walkthrough (All guides → /resources/guides/)
corrected from control.

## Corrections / defects
- Parent facts all confirmed; no corrections.
- One copy defect caught by verify and fixed: step 06 "a baseline and owner" →
  control "a baseline and an owner". One verify-side defect: title assertion
  carried KPI title; corrected, reran clean.

## Known gaps
Reuse stand-in images (hero team at sofa/board rather than meeting table; small
invented on-screen text/figures); FA icons for live custom SVGs; FAQ `<button>`
vs live H3, no aria-label (family gap); footer-line spacing family pattern;
white sections explicit #fff; DOCX/XLSX served from live uploads URLs verbatim.
STATUS.md/RECORD_REGISTER.md/MEMORY/Header/Footer untouched. NOT pushed.
