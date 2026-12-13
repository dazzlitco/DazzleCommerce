# Google Shopping Campaign Template — extraction (156/177, run 4 page 5)

Route: `app/resources/templates/google-shopping-campaign-template/page.tsx`, prefix `.tplgsc-*` (grep-verified free, 0 hits before build; block immediately before `/* Footer */` in globals.css, mirrored from `.tplem-*` with values re-proven in post-2066 CSS fetched to `css/`).

Control: rendered AMP `?amp=1` (402,606 bytes; plain URL 504) + WP REST (134,306 bytes). Re-extraction identical to parent control-text.txt (183 nodes); 0 nodes missing from REST content.

## Structure (10 sections, live ids kept)
1. Hero `#tplgsc-hero` (776540c): pale #F7F9FC 40/70, breadcrumb, pills Template → /resources/templates/, Paid media → /ecommerce-ppc/, H1 45 left, intro, 4-col meta (FORMAT XLSX / CONTAINS 4 tabs / LAST UPDATED September 2026 / LICENCE Free, unrestricted), Download XLSX + `#tplgsc-contents` anchor, hero image max-860 16/9 (4/3 ≤767) + caption.
2. Why `#tplgsc-why` (995b126): pale, centred pill (fa-award) + H2 44 centre + lead; image 43% left 4/3 (16/10 ≤767) + caption, text 52%, 2 body paras, 5 green checks (#0D9668, rule 3fe4f96), closing line.
3. Contents `#tplgsc-contents` (2f4ed53): white, pill fa-layer-group, H2 "Four tabs", 4 tab cards 3-col gap 22 (e83c6d2), icons circle-info/table-columns/sitemap/tag, blue checks (3/4/4/3), footer line.
4. Structure `#tplgsc-structure` (0ec7a31): white, pill fa-diagram-project, H2 "What each one costs you", div table 4 cols 34/20/20/20 × 7 rows, navy head #091325, body rows alternate white/#F7F9FC ending pale (pale rows 2/4/6 = 5d58c43/7e736e5/fd4d3bc), rule note.
5. Howto `#tplgsc-howto` (8e90087): pale, pill fa-layer-group, 6 step cards 3-col gap 26 (32f7664), blue 46px number tiles, card 1 break-even ROAS calculator link, footer line.
6. Mistakes `#tplgsc-mistakes` (3d5be72): white, pill fa-layer-group, 6 icon cards 3-col gap 22 (a17e417), icons layer-group/scissors/tag/pen/percent/rotate, footer line.
7. Download `#tplgsc-download` (0b0cc88): white section, #EFF4FD panel border-left 4px blue, radius 4/20/20/4, plain DOWNLOAD eyebrow, H2 26 left, 4-col meta, download button, note.
8. FAQ `#tplgsc-faqs` (5577261): white, pill fa-circle-question, 8 FAQs from JSON-LD + DOM; only Q8 links (feed optimisation guide → /blog/feed-optimisation-google-shopping/, DOM-proved). Width 70%/880px (806.4 @1440, 342 @390), answers 15.5px/1.72 inline !important.
9. Related `#tplgsc-related` (4f43f8d): white, pill fa-layer-group, 3 image cards gap 24 (4127ae0), hero image reused in card 1, All guides → /guides/.
10. Final CTA: gradient element dfe18cd DOM-containment proof (125deg #0B5BF4→#0A44C4), .final-cta-blue inner-container pattern, radius 28, pad 72/56, H2 white 44 centre; buttons Request the Free Audit → /ecommerce-audit/ (fa-calendar-days), Book a Strategy Call → /book-a-strategy-call/ (arrow). /contact/ 0× in main.

XLSX href verbatim `/wp-content/uploads/2026/09/dazzle-google-shopping-campaign-template.xlsx` ×2 (hero + panel).

## Counts (build exit 0, verify.py FAILS: none)
- Copy 182/182 entity-aware (183 nodes minus `<main>` artefact)
- Links 12/12 unique, anchors 16/16 exact vs control `<main>`
- Images 5/5 slots loaded (4 unique), FAQ 8/8 opened
- Tab 4 / step 6 / mistake 6 / table rows 7 / download panel 1 / related 3
- All 10 section paddings/backgrounds, eyebrow pill, hero pill, meta label, solid blue icon tiles, green/blue ticks, table shading exact, download panel, step tile, hero img 860 — computed OK
- Overflow 0 @1440/@390; literal \u2014/\u2019 0 in built HTML; Email Calendar regression gradient intact, no tplgsc classes on email page

## Images: 5/5 slots reuses, 0 new (all viewed)
- `tvv-flatlay.webp` (hero + related card 1; flat lay laptop/phone/earbuds/tablet in packaging — matches alt)
- `gdx-feed.webp` (why; laptop + camera + catalogue materials — matches alt, invented brand text on products/papers)
- `tli-roas.webp` (related PPC checklist; laptop analytics dashboard, sofa background)
- `tbr-roas.webp` (related calculator; hand/keyboard/calculator/charts — matches alt, small invented on-screen figures)
No image upload needed; sync entries code + records only.

## Variant verdict
Walkthrough paraphrased; 3 quoted fragments ≥40 chars, raw IN 2 / OUT 1, clean entity-aware IN 3 / OUT 0, OUT-in-REST 0 — no wholesale verdict drawable, counts unchanged. Walkthrough structure/link/CTA claims all matched control.

## Corrections / defects
Parent facts all confirmed (title, desc, data1, 0 tables, rsaquo 3×, desktop 0, hrefs 12, images 4 unique/5 slots, FAQ 8, gradient CTA). One verify-side defect caught/fixed: title assertion carried transformed sibling title ("…Template for eCommerce…"); corrected, reran clean. Page unchanged.

## Known gaps
Reuse stand-in images (invented brand/on-screen text); FAQ `<button>` vs live H3, no aria-label; FA icons for live custom SVGs; footer-line spacing family pattern; XLSX served from live uploads URL verbatim (migrate at deploy). STATUS.md/RECORD_REGISTER.md/MEMORY/Header/Footer untouched. NOT pushed.
