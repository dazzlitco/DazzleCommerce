# Product Page Brief Template — extraction / build notes

Run 5 page 1; will be 162/177 once pushed. Route
`app/resources/templates/product-page-brief-template/page.tsx`, prefix
`.tplpb-*` (grep-verified free; block immediately before `/* Footer */`,
mirrored from `.tpldesc-*` + where/steps from `.tplppb-*`, values
re-proven in post-2079 LiteSpeed CSS fetched directly + inline custom
CSS).

## Control
- Plain served HTML `live-brief.html` (401,662 bytes) + `live-rest.json`.
  Control text re-extracted: 208 nodes, identical to parent file
  (207 copy nodes + `<main>` artefact).
- Title "Product Page Brief Template (DOCX, free)"; meta desc + data1
  "Less than a minute" confirmed. 0 real tables, rsaquo 3×,
  "desktop" 0 outside data-settings.
- Unique hrefs in `<main>`: 13 (parent list confirmed exactly), 0
  external, 24 total anchors. DOCX href verbatim ×2:
  `/wp-content/uploads/2026/09/dazzle-product-page-brief-template.docx`
  (absolute in control, relative in clone per family pattern).
- FAQ 8 from JSON-LD + accordion DOM; Q2 description-template link and
  Q3 checklist link DOM-proved (walkthrough correct here).

## Structure (11 sections, live ids kept)
Hero pale #F7F9FC 40/70 (cf46228), breadcrumb, pills Template →
/resources/templates/, Conversion → /conversion-rate-optimization/,
H1 45 LEFT (b58319b text-align:start; walkthrough centred claim
rejected), 4-col meta, DOCX + `#tplpb-contents` buttons, hero image
max-860 16/9 + caption; why pale (48d173c), centred pill/H2, image
43% LEFT 4/3 NO caption (DOM order + no caption node), text 52%
right, 3 body paras, 5 green ticks #0D9668 (d6b6b1f), closing;
where white, 4 numbered cards gap 20 (title + footer links);
structure white, div table 3 cols 34/30/30 × 11 rows, navy head
(6c262ef #091325), pale body rows 2/4/6/8/10 ending pale
(element-proved), note; inside white, 4 icon cards 3-col gap 22,
blue checks (64fb4e6), note; how pale (ae8937d), 6 numbered steps
gap 26, note; mistakes white, 6 icon cards, note; download WHITE
section (068059e, no bg rule), #EFF4FD panel (fc06c09) border-left
4px radius 4/20/20/4, plain DOWNLOAD eyebrow, H2 26 left, 4-col
meta; FAQ 8; related white 3 image cards (img radius 12, 16/10, NO
lead) + All guides → /guides/; gradient CTA (element 9a066a0 DOM
containment, 125deg #0B5BF4→#0A44C4, radius 28, pad 72/56),
buttons See Creative and Content → /ecommerce-creative-content/
(fa-calendar-days, live), Book a Strategy Call →
/book-a-strategy-call/.
Icons: inside circle-question/magnifying-glass live FA, shot list +
acceptance custom SVG → fa-camera/fa-clipboard-check; mistakes
boxes-stacked/file-lines live FA, rest custom SVG → fa-images/
fa-clone/fa-share-nodes/fa-calendar-xmark. Eyebrows award/globe/
layer-group×5/circle-question (family pattern).
Inline CSS: FAQ answers 15.5px/1.72 !important, n-accordion
70%/880px (88% ≤1024, 100% ≤640), hero 16/9 (4/3 ≤767), why 4/3
(16/10 ≤767), related 16/10.

## Corrections vs walkthrough/brief
- Walkthrough variant hrefs rejected; control used: Conversion pill
  /conversion-rate-optimization/ (not /resources/conversion/), DOCX
  dazzle- prefix, CTA Book a Strategy Call /book-a-strategy-call/
  (not Calendly), All guides /guides/ (not /resources/guides/),
  header CTA Calendly /30min stands.
- Walkthrough centred-hero claim rejected: H1 45 left in LiteSpeed.
- Parent facts otherwise all confirmed (title/meta/hrefs/images/
  H2s/CTA gradient).

## Verification
Build exit 0. verify.py FAILS: none — copy 207/207, links 13/13,
anchors 24/24, where 4, tab cards 4, steps 6, mistakes 6, table
rows 11, download panel 1, related 3, FAQ 8/8 opened, FAQ width
806.4 @1440 / 342 @390, answers 15.5px, CTA gradient/radius/pad/H2
computed, eyebrow pill, all 11 section paddings/backgrounds,
H1 45 left/H2 44 centre, hero pill, meta label, icon tile, green/
blue ticks, table shading exact (ending pale), download panel,
why image left of text, hero img 860, images 5/5 loaded, overflow
0 @1440/@390, literal escapes 0, Product Description regression
gradient intact, no tplpb classes there. No defects caught — clean
first run.

## Images (5/5 reuses, 0 new — all viewed)
`tli-product.webp` (hero, merchant photographing shoe),
`trk-packing.webp` (why, laptop + parcels + clipboard),
`tpd-template.webp` (related notepad/pens + stamp),
`gdx-pdp.webp` (related shopper comparing on laptop),
`tcb-cro.webp` (related checkout laptop). No upload needed.

## Variant verdict
Walkthrough paraphrased; 3 quoted fragments ≥40 chars, raw IN 3 /
OUT 0, clean IN 3 / OUT 0, OUT-in-REST 0 — no wholesale verdict
drawable, counts unchanged.

## Known gaps
Reuse stand-ins (small invented on-screen text/brand marks); FAQ
`<button>` vs live H3, no aria-label; FA icons for live custom
SVGs; DOCX served from live uploads URL.
STATUS.md/RECORD_REGISTER.md/MEMORY/Header/Footer untouched.
