# CRO Testing Template — extraction (150/177, run 3 page 9)

Route `app/resources/templates/cro-testing-template/page.tsx`, CSS `.tplcro-*`
(prefix grep-verified free, 0 hits before build; live ids `#tplcro-hero/why/
where/contents/structure/howto/mistakes/download/faqs/related` kept).
Built only from control nodes (204 incl. `<main>` artefact; copy audit
203/203 entity-aware). Control: live-cro.html 401,473 bytes + REST 148,438.

## Structure proved in LiteSpeed CSS (post 2087, css/11.css) + inline CSS
- Hero stacked #F7F9FC 40/70 (motion-layer bg rule on 9474aec), breadcrumb,
  2 pill links (Template → /resources/templates/, Conversion →
  /conversion-rate-optimization/), H1 45px left, intro, 4-cell meta bar,
  Download XLSX (verbatim /wp-content/uploads/2026/09/
  dazzle-cro-testing-template.xlsx) + anchor #tplcro-contents buttons (12px
  radius), hero image max-width 860 centred 16/9 (4/3 ≤767) + caption.
- Why #F7F9FC (c956a75), centred pill/H2 44/lead, image 43% left (4/3,
  16/10 ≤767) + caption, text 52% right, green ticks (#0D9668 rule a66b945).
- Where white (no live bg rule; explicit #fff), 4 numbered cards grid
  repeat(4,1fr) gap 20 (grid rule cff0fea), h3 + arrow links to CRO
  checklist / product page checklist / self / CRO services.
- Contents white, 4 tab icon cards 3 cols gap 22, solid blue tiles, blue
  checks (Tests card 4 checks, others 3).
- Structure white, div table 3 cols × 9 rows, navy head, rows alternate
  white/#F7F9FC ending pale, cols 34/30/30, first cell left bold.
- Howto #F7F9FC (c54e2e9), 6 step cards 3 cols gap 26, blue number tiles.
- Mistakes white, 6 icon cards 3 cols gap 22.
- Download white, #EFF4FD panel border-left 4px #0B5BF4 radius 4/20/20/4,
  plain DOWNLOAD eyebrow, H2 26px left, 4-col meta, download button (same
  verbatim XLSX href), note.
- FAQ white, 8 from JSON-LD + DOM; only Q6 answer links (CRO checklist +
  product page checklist, DOM-proved; JSON-LD answer text carries no hrefs).
  Width 70%/880px descendant selector, answers 15.5px/1.72 inline override.
- Related white, 3 image cards gap 24, plain 12px labels, pad 18/18/24,
  images 16/10 inline, All guides → /guides/.
- Final CTA gradient (element df3305d contains CTA H2,
  linear-gradient(125deg,#0B5BF4,#0A44C4)), .final-cta-blue inner-container
  pattern, buttons Request the Free Audit → /ecommerce-audit/, See CRO
  Services → /conversion-rate-optimization/ (DOM position; /contact/ 0×).

## Counts (verify.py PASS, build exit 0)
Copy 203/203, links 12/12 unique, 24/24 total anchors, images 5/5 loaded
(0 new, all viewed reuses), FAQ 8/8 opened (806.4px @1440, 342 @390,
answers 15.5px), where cards 4, tab cards 4, step cards 6, mistake cards 6,
table rows 9, related cards 3, overflow 0 @1440/@390, literal escapes 0,
Competitor regression clean (CTA gradient, 0 tplcro classes).

## Images (reuse stand-ins, alts verbatim)
ecommerce-audit-ux (hero), crg-test (why), crg-checkout, crg-browse,
how-we-work-audit-figure (related). No new images; no upload needed.

## Variant verdict
Walkthrough paraphrased: 10 quoted fragments ≥40 chars, raw IN 1 / OUT 9,
clean entity-aware IN 1 / OUT 9, OUT-in-REST 0. OUT fragments are summary
narration, not page copy — no wholesale verdict drawable, counts unchanged.
All parent facts confirmed; total anchors 24 by DOM count.

## Defects caught/fixed
- Verify title assertion initially carried the transformed Competitor title;
  corrected to control title and reran clean (page was correct).
- Labelled-paragraph specificity guarded (p.tplcro-meta-label,
  p.tplcro-step-num, p.tplcro-where-label/body, p.tplcro-related-label,
  p.tplcro-download-eyebrow).

## Known gaps
Reuse stand-in images (why shows one specialist at charts, not two at a
whiteboard; hero shopper in shoe store, no merchandiser; related images
carry small invented on-screen text/figures). FA icons approximating live
custom SVGs. FAQ button vs live H3, no aria-label. Footer-line/table-note
spacing family pattern. White sections explicit #fff. XLSX download served
from live WordPress uploads URL verbatim.
