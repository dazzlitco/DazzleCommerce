# Email Calendar Template — extraction (155/177, run 4 page 4)

Route: `app/resources/templates/email-calendar-template/page.tsx`, CSS `.tplem-*`
(grep-verified free, 0 hits before build; block immediately before `/* Footer */`,
mirrored from `.tplmkt-*` + `.tplcro-*` where-cards, values re-proven in post-2090 CSS).
Live ids kept: `#tplem-hero/-why/-where/-structure/-contents/-howto/-mistakes/-download/-faqs/-related`.

## Control
- `live-email.html` = rendered AMP (?amp=1, 421,626 bytes; plain URL 504),
  `live-rest.json` 155,385 bytes, `post-2090.css` fetched directly (231,885 bytes).
- Re-extracted nodes identical to `control-text.txt`: 219 nodes (218 + `<main>` artefact).
- Title "Email Calendar Template for eCommerce (XLSX, free)"; meta desc + data1
  "Less than a minute" confirmed. 0 real tables, rsaquo 3×, "desktop" 0 outside
  data-settings, /contact/ 0× in main, /book-a-strategy-call/ 1× (CTA).
- Links: 11 unique / 24 total anchors in `<main>`, exact. Download verbatim ×2:
  `/wp-content/uploads/2026/09/dazzle-email-calendar-template.xlsx`.
  Walkthrough variant `/resources/guides/` NOT in control; All guides → `/guides/`.
- FAQ JSON-LD 8; only Q1 answer links ("content calendar" → content-calendar
  template), DOM-proved. Step 03 also links "content calendar" (DOM-proved).
- CTA gradient element 7941e7c contains CTA H2 (DOM containment), buttons
  See Email and Retention → `/email-retention-marketing/` (calendar-days icon),
  Book a Strategy Call → `/book-a-strategy-call/` (arrow-right).

## Structure proved in post-2090 CSS
Hero stacked #F7F9FC 40/70 (89b167a), H1 45 left, pills Template/Retention,
4-col meta, XLSX + `#tplem-contents` anchor, max-860 hero image 16/9 + caption;
why pale (27ffa6c) image 43% left 4/3 + caption ("The second purchase…", DOM-proved),
text 52%, two body paras, 5 green ticks (#0D9668 rule 5736ef5); where white,
4 numbered cards 4-col gap 20 (ecef0a0), heading + footer links both live;
flows white, div table 4 cols 34/20/20/20 × 10 rows, navy head (#091325 8085ac7),
body rows alternate white/#F7F9FC ending white, footnote; contents white,
4 tab cards 3-col gap 22 (53d544e), icons circle-info/paper-plane/diagram-project/
gauge, blue checks, footer line; howto pale (1ffcba2), 6 step cards 3-col gap 26
(26bf784), card 3 content-calendar link, footer line; mistakes white, 6 icon cards
3-col gap 22 (a2a686e), icons bolt/envelope-open/tags/users-slash/layer-group/
chart-line, footer line; download white, #EFF4FD panel border-left 4px #0B5BF4
(af1615b), radius 4/20/20/4, plain DOWNLOAD eyebrow, H2 26 left, 4-col meta;
FAQ 8; related 3 image cards gap 24 (61f51d6) + All guides; gradient CTA
125deg #0B5BF4→#0A44C4 radius 28 pad 72/56. Eyebrow icons from live SVG/FA
classes: award (why), globe (where), envelope-open-text (flows), layer-group ×4,
circle-question (FAQ). Inline CSS: hero 16/9 (4/3 ≤767), why 4/3 (16/10 ≤767),
related 16/10, FAQ answers 15.5px/1.72 !important, n-accordion 70%/880px.

## Verification (build exit 0, verify.py FAILS: none)
Copy 218/218 entity-aware, links 11/11 unique, anchors 24/24, images 5/5 loaded,
FAQ 8/8 opened (806.4px @1440, 342 @390, answers 15.5px), where cards 4, tab
cards 4, step cards 6, mistake cards 6, table rows 10, download panel 1,
related 3, CTA gradient/radius/pad/H2 computed, eyebrow pill, all 11 section
paddings/backgrounds, H1 45 left, H2 44 centre, hero pill, meta label, solid
blue tiles, green/blue ticks, table shading exact, download panel, step-number
tile, hero img 860, overflow 0 @1440/@390, literal escapes 0 in built HTML,
Marketing Plan regression clean (gradient intact, 0 tplem classes).

## Images: 5/5 reuses, 0 new (all viewed)
`tli-stats.webp` (printed charts + laptop — hero, same alt mapping as templates
index), `uk-insight-retention.webp` (customer opening parcel at home — why),
`how-we-work-strategy-board.webp` (planning board — related calendar),
`tcb-hero.webp` (glasses + payment cards on laptop — related cart article),
`uk-insight-strategy.webp` (team reviewing data incl. tablet — related service).
Alts verbatim. No upload needed; sync entries will be code + records only.

## Variant verdict
Walkthrough paraphrased; 4 quoted fragments ≥40 chars, raw IN 4 / OUT 0,
clean entity-aware IN 4 / OUT 0, OUT-in-REST 0 — no wholesale verdict drawable,
counts unchanged. One variant link in walkthrough (All guides →
/resources/guides/) corrected from control.

## Corrections / defects
- Parent facts all confirmed; no corrections.
- One verify-side defect caught/fixed: title assertion carried a transform
  artefact ("Email Calendar Template (DOCX + XLSX)"); corrected, reran clean.

## Known gaps
Reuse stand-in images (related service shows team at table with tablet rather
than solo marketer; small invented on-screen text/figures); FA icons for live
custom SVGs; FAQ `<button>` vs live H3, no aria-label (family gap); footer-line
spacing family pattern; white sections explicit #fff; XLSX served from live
uploads URL verbatim.
STATUS.md/RECORD_REGISTER.md/MEMORY/Header/Footer untouched. NOT pushed.
