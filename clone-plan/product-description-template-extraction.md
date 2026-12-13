# Product Description Template — extraction / build notes

Run 4 page 10 (LAST); will be 161/177 once pushed. Route
`app/resources/templates/product-description-template/page.tsx`, prefix
`.tpldesc-*` (grep-verified free; block immediately before `/* Footer */`,
mirrored from `.tplppb-*`, values re-proven in post-1990 LiteSpeed CSS
fetched directly + inline custom CSS).

## Control
- Plain served HTML `live-desc.html` (374,078 bytes) + `live-rest.json`.
  Control text re-extracted: 164 nodes, identical to parent file
  (163 copy nodes + `<main>` artefact).
- Title "Product Description Template (Free DOCX) | Dazzle Commerce";
  meta desc + data1 "Less than a minute" confirmed. 0 real tables,
  rsaquo 3×, "desktop" 0 outside data-settings.
- Unique hrefs in `<main>`: 13 (parent list confirmed exactly), 0 external,
  17 total anchors. DOCX href verbatim ×2:
  `/wp-content/uploads/2026/09/dazzle-product-description-template.docx`.
- FAQ 8 from JSON-LD + accordion DOM; Q2 Amazon checklist link and Q8
  creative-and-content link DOM-proved (walkthrough correct here).

## Structure (9 sections, live ids kept)
Hero pale #F7F9FC 40/70, breadcrumb, pills Template → /resources/templates/,
Content → /ecommerce-creative-content/, H1 45 left, 4-col meta, DOCX +
`#tpldesc-contents` buttons, hero image max-860 16/9 + caption; why pale,
centred pill/H2, text 52% LEFT / image 43% RIGHT 4/3 + caption, 5 green
ticks #0D9668; inside white, 6 icon cards 3-col gap 22, blue checks,
lead generator link; structure white, div table 3 cols 34/30/30 × 10 rows,
navy head, rows alternate white/#F7F9FC ending white, note; mistakes white,
3 icon cards, footer line; download PALE #F7F9FC section (dc2ef43),
#EFF4FD panel border-left 4px radius 4/20/20/4, plain DOWNLOAD eyebrow,
H2 26 left, 4-col meta; FAQ 8; related white 3 image cards (img radius 12,
16/10) + All guides → /guides/; gradient CTA (element dca44d6 DOM
containment, 125deg #0B5BF4→#0A44C4, radius 28, pad 72/56), buttons
Get your free eCommerce audit → /ecommerce-audit/ (fa-calendar-days),
See creative & content → /ecommerce-creative-content/.
Inline CSS: FAQ answers 15.5px/1.72 !important, n-accordion 70%/880px
(88% ≤1024, 100% ≤640), hero 16/9 (4/3 ≤767), why 4/3 (16/10 ≤767),
related 16/10.

## Corrections vs walkthrough/brief
- Walkthrough variant related links (/insights/…, /resources/guides/)
  rejected; control /blog/nine-product-page-elements-that-move-conversion/
  + /guides/ used.
- Walkthrough "checklist card (blue checks)" in why: no card, plain
  icon-list with GREEN ticks #0D9668 (dfa61fe); sides text-left/image-right
  confirmed.
- Walkthrough download "white section": actually pale #F7F9FC (dc2ef43).
- Parent facts otherwise all confirmed (title/meta/hrefs/images/H2s/CTA).

## Verification
Build exit 0. verify.py FAILS: none — copy 163/163, links 13/13, anchors
17/17, section cards 6, mistake cards 3, table rows 10, download panel 1,
related 3, FAQ 8/8 opened, FAQ width 806.4 @1440 / 342 @390, answers
15.5px, CTA gradient/radius/pad/H2 computed, eyebrow pill, all 9 section
paddings/backgrounds, H1/H2, hero pill, meta label, icon tile, green/blue
ticks, table shading exact, download panel, why text-left-of-image,
hero img 860, images 5/5 loaded, overflow 0 @1440/@390, literal escapes 0,
PPC Budget regression gradient intact, no tpldesc classes there.
One verify-side defect caught/fixed: title assertion carried transformed
sibling title; corrected, reran clean. Page unchanged.

## Images: 5/5 reuses, 0 new (all viewed against control alts)
- Hero `tpd-template.webp` — notepad + pens flat lay ✓
- Why `tli-product.webp` — merchant photographing shoe with phone ✓
- Related 1 `gdx-pdp.webp` — shopper comparing headphones on laptop ✓
- Related 2 `tcb-cro.webp` — laptop checkout form ✓
- Related 3 `chkx-howto.webp` — writing checklist notes beside laptop ✓
No upload needed; sync entries code + records only.

## Variant verdict
Walkthrough paraphrased; 1 quoted fragment ≥40 chars, 1 IN / 0 OUT raw and
clean entity-aware, OUT-in-REST 0 — no wholesale verdict drawable, counts
unchanged.

## Known gaps
Reuse stand-ins (small invented on-screen text in gdx-pdp/tcb-cro); FAQ
`<button>` vs live H3, no aria-label; FA icons for live custom SVGs
(eyebrow thinking/inside/related + 2 section cards + 3 mistake cards;
clipboard-question/circle-exclamation/magnifying-glass/diagram-project/
triangle-exclamation/circle-question/calendar-days are live FA, kept);
DOCX from live uploads URL. STATUS.md/RECORD_REGISTER.md/MEMORY/Header/
Footer untouched. NOT pushed.
