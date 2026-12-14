# SEO Audit Template — extraction / build notes

Run 5 page 2; will be 163/177 once pushed. Route
`app/resources/templates/seo-audit-template/page.tsx`, prefix
`.tplsa-*` (grep-verified free, 0 hits before build; block
immediately before `/* Footer */`, mirrored from `.tplpb-*`,
values re-proven in post-2076 LiteSpeed CSS fetched directly +
inline custom CSS).

## Control
- Plain served HTML `live-seoaudit.html` (395,887 bytes) +
  `live-rest.json` (141,650 bytes). Control text re-extracted:
  195 nodes, identical to parent file (194 copy nodes + `<main>`
  artefact).
- Title "SEO Audit Template: Report Format (DOCX, free)"; meta
  desc + data1 "Less than a minute" confirmed. 0 real tables,
  rsaquo 3×, "desktop" 0 outside data-settings.
- Unique hrefs in `<main>`: 13 (parent list confirmed exactly),
  0 external, 24 total anchors. DOCX href verbatim ×2:
  `/wp-content/uploads/2026/09/dazzle-seo-audit-template.docx`
  (absolute in control, relative in clone per family pattern).
- FAQ 8 from JSON-LD + accordion DOM; Q1 eCommerce Audit
  Template link and Q8 eCommerce SEO checklist link DOM-proved
  (walkthrough correct here).

## Structure (11 sections, live ids kept)
Hero pale #F7F9FC 40/70 (4108cf9), breadcrumb Home ›
Resources › Templates › SEO Audit Template, pills Template →
/resources/templates/, SEO → /ecommerce-seo/, H1 45 LEFT
(cb484e8 text-align:start), 4-col meta (DOCX / 8 sections),
DOCX + `#tplsa-contents` buttons, hero image max-860 16/9 +
caption; why pale (44400a9), centred pill/H2, image 43% LEFT
4/3 + caption (DOM order), text 52% right, 2 body paras, 5
green ticks #0D9668 (a01fcc5), closing; where white, 4
numbered cards gap 20 (title + footer links); structure white,
div table 3 cols 34/30/30 × 9 rows, navy head (6428109
#091325), pale body rows 2/4/6/8 ending pale (element-proved:
W/P/W/P/W/P/W/P), note; inside white, 2 file cards 2-col
gap 22 (6dd067b), blue checks, card 2 footer para; how pale
(ce16c85), 6 numbered steps gap 26, note; mistakes white, 6
icon cards gap 22, note; download WHITE section (6e51e09, no
bg rule), #EFF4FD panel border-left 4px radius 4/20/20/4,
plain DOWNLOAD eyebrow, H2 26 left (c802112), 4-col meta;
FAQ 8; related white 3 image cards (img radius 12, 16/10, NO
lead) + All guides → /guides/; gradient CTA (element 935cfe6
DOM containment, 125deg #0B5BF4→#0A44C4, radius 28, pad
72/56), buttons Request the Free Audit → /ecommerce-audit/,
Book a Strategy Call → /book-a-strategy-call/.
Icons: all live custom SVG (0 fa classes in control main) →
FA equivalents file-lines/list-check inside; mistakes
screwdriver-wrench/list-ol/image/language/circle-check/
eye-slash. Eyebrows award/globe/layer-group×5/circle-question
(family pattern).
Inline CSS: FAQ answers 15.5px/1.72 !important, n-accordion
70%/880px (88% ≤1024, 100% ≤640), hero 16/9 (4/3 ≤767), why
4/3 (16/10 ≤767), related 16/10.

## Corrections vs walkthrough/brief
- Walkthrough variant hrefs rejected; control used: SEO pill
  /ecommerce-seo/ (not /resources/checklists/ecommerce-seo-
  checklist/), hero anchor #tplsa-contents (not #document),
  CTA Book a Strategy Call /book-a-strategy-call/ (not
  Calendly), All guides /guides/ (not /resources/guides/),
  header CTA Calendly /30min stands.
- Parent facts otherwise all confirmed (title/meta/hrefs/
  images/H2s/CTA gradient).

## Verification
Build exit 0. verify.py FAILS: none — copy 194/194, links
13/13, anchors 24/24, where 4, tab cards 2, steps 6,
mistakes 6, table rows 9, download panel 1, related 3, FAQ
8/8 opened, FAQ width 806.4 @1440 / 342 @390, answers
15.5px, CTA gradient/radius/pad/H2 computed, eyebrow pill,
all 11 section paddings/backgrounds, H1 45 left/H2 44
centre, hero pill, meta label, icon tile, green/blue ticks,
table shading exact (ending pale), download panel, why image
left of text, hero img 860, images 5/5 loaded, overflow 0
@1440/@390, literal escapes 0, Product Page Brief regression
gradient intact, no tplsa classes there. No defects caught —
clean first run.

## Images (5/5 reuses, 0 new — all viewed)
`ecommerce-seo-hero.webp` (hero, analytics dashboard laptop),
`how-we-work-audit-figure.webp` (why, team pointing at
printed audit charts), `ecommerce-audit-hero.webp` (related,
chart sheet held up at audit table), `tba-checklist.webp`
(related, printed analytics sheets + laptop),
`ecs-technical.webp` (related, HTML code + crawl data on
laptop). No upload needed.

## Variant verdict
Walkthrough paraphrased; 2 quoted fragments ≥40 chars, raw
IN 2 / OUT 0, clean IN 2 / OUT 0, OUT-in-REST 0 — no
wholesale verdict drawable, counts unchanged.

## Known gaps
Reuse stand-ins (small invented on-screen text/digits, e.g.
hero dashboard figures, why audit-findings sheets); FAQ
`<button>` vs live H3, no aria-label; FA icons for live
custom SVGs; DOCX served from live uploads URL.
STATUS.md/RECORD_REGISTER.md/MEMORY/Header/Footer untouched.
