# International Expansion Template — extraction / build note

Run 4 page 6; will be 157/177 once parent pushes code + records. NOT pushed.
Route: app/resources/templates/international-expansion-template/page.tsx, prefix .tplin-* (grep-verified free; block immediately before /* Footer */, mirrored from .tplgsc-* with values re-proven in post-2099.css fetched directly).

## Control
- live-intl.html plain served HTML; re-extracted nodes = 182 (181 copy nodes + <main> artefact), identical to control-text.txt.
- Title/meta/data1, 0 real tables, rsaquo 3, desktop 0, /contact/ 0 in main — parent facts all confirmed.
- Unique hrefs in <main> 11, total anchors 16, 0 external. XLSX href verbatim x2: /wp-content/uploads/2026/09/dazzle-international-expansion-template.xlsx
- FAQ 8 from JSON-LD + DOM; Q6 launch checklist link and Q7 marketplace expansion checklist link DOM-proved.

## Structure (10 sections, live ids kept)
Hero pale #F7F9FC 40/70 (b59a99e), breadcrumb, pills Template/International, H1 45 left, 4-col meta, XLSX + #tplin-contents anchor, hero image max-860 16/9 + caption; why pale (e528e6a) image 43% left 4/3 + caption (node 0026 sits in image column in DOM), text 52%, 5 green ticks; criteria white div table 4 cols 34/20/20/20 x 7 rows, navy head #091325 (f6fc978), body rows white/#F7F9FC alternating ending pale, footnote; contents white 4 tab cards (circle-info/earth-europe/sliders/clipboard-check, blue checks 3/4/3/3) + note; howto pale (757a26f) 6 numbered steps + note; mistakes white 6 icon cards (chart-column/truck-fast/rotate-left/box-open/globe/language) + note; download white, #EFF4FD panel (0fdca45) border-left 4px, plain DOWNLOAD eyebrow, H2 26 left "Market Selection Scorecard — XLSX", 4-col meta; FAQ 8; related 3 cards + All guides -> /guides/; gradient CTA (3b1e86a contains CTA H2, 125deg #0B5BF4->#0A44C4, radius 28, pad 72/56), buttons Book a Strategy Call -> /book-a-strategy-call/ (calendar-days icon), See International Expansion -> /international-ecommerce-expansion/.
Eyebrow icons award/list-check/layer-group x4/circle-question (inline SVG in live; list-check + circle-question are fa classes).

## Verification (build exit 0, verify.py FAILS: none)
Copy 181/181, links 11/11, anchors 16/16, images 5/5 loaded, FAQ 8/8 opened, tab 4/step 6/mistake 6/table rows 7/download 1/related 3, FAQ width 806.4 @1440 + 342 @390, answers 15.5px, CTA gradient/radius/pad/H2 computed, eyebrow pill, all section paddings/backgrounds, meta label, icon tile, green/blue ticks, table shading exact, download panel, overflow 0 @1440/@390, literal \u2014/\u2019 0, Google Shopping regression gradient intact + no tplin classes.

## Images: 5/5 reuses, 0 new (all viewed)
international-ecommerce-expansion-hero.webp (container port), international-ecommerce-expansion-research.webp (pins on world map), international-ecommerce-expansion-localization.webp (cork world map vs alt "laptop showing a world map" — same mapping as migration checklist), tvv-warehouse.webp, tbr-roas.webp. No upload needed; sync entries code + records only.

## Variant verdict
Walkthrough paraphrased; 4 quoted fragments >=40 chars, 4 IN / 0 OUT raw and clean entity-aware — no wholesale verdict drawable, counts unchanged.

## Corrections / defects
Parent facts all confirmed; no copy defects caught (verify clean first run).

## Known gaps
Reuse stand-ins (related service cork map not laptop; small invented on-screen text in ROAS image); FAQ <button> vs live H3, no aria-label; FA icons for live custom SVGs (Method tab + mistake cards 4-6 icons are inline SVG in live, closest FA used); XLSX from live uploads URL. STATUS.md/RECORD_REGISTER.md/MEMORY/Header/Footer untouched.
