# Website Audit Checklist — extraction

Route: `app/resources/checklists/website-audit-checklist/page.tsx`
Live: https://dazzlecommerce.com/resources/checklists/website-audit-checklist/
Control: plain live URL 455,697 bytes + WP REST 208,676 bytes (2026-12-13).
Control text re-extracted: 255 nodes incl. node 0000 `<main>` artefact,
identical to control-text.txt; 254 real nodes. Built copy ONLY from control.

## Structure (9 sections, mirrors Shopify SEO checklist family)

1. Hero (#F7F9FC, 40/70, single column): breadcrumb Home › Resources ›
   Checklists › Website audit; pills Checklist → /resources/checklists/,
   Technical → /ecommerce-development/; H1 45px left; intro 19px/1.7
   max-width 800; meta strip (42 checks / Half a day with a crawler /
   September 2026 / Technical marketer or developer); buttons
   "Go to the checklist" → #chkaud-list (fa-list-check before text),
   "All checklists" → /resources/checklists/ (arrow after text, row-reverse);
   hero image + 13px centred grey caption (standalone line is the caption).
2. Scope (#F7F9FC, 100/100): centred pill "Scope" (fa-list-check) + H2 44px
   centre + lead; image LEFT 43% (no caption) / text RIGHT 52%: two body
   paras 17px/1.78 (second carries inline link "growth assessment" →
   /ecommerce-growth-assessment/), 3 green-tick items (#0D9668), NO closing line.
3. Checklist (#F7F9FC, 50/40): sticky index 26% top 110 desktop / static
   mobile + content 66%; six blocks × 7 = 42 checks; plain eyebrow
   SECTION 0X + "7 checks", H2 28px left, intro, check cards
   (fa-regular fa-square, H3 16.5px, body 14.5px); §03 Performance image +
   caption; 5 divider hairlines (border-top containers proved in post CSS).
   Anchors: #chkaud-crawl, #chkaud-index, #chkaud-speed, #chkaud-links,
   #chkaud-markup, #chkaud-measure.
4. Getting it wrong (white explicit #FFF, 100/100): centred pill + H2 + lead;
   6 icon cards 3×2, solid blue tiles; closing line.
5. Sequencing (white, 100/100): centred pill + H2 + lead; 4-col div table
   Order | What | Why here | Typical effort, 5 rows (First…Fifth), header
   navy radius 14, even body rows shaded #F7F9FC (proved per-row from
   motion-effects layer: white/#F7F9FC/white/#F7F9FC/white); footnote.
6. Where to go from here (#F7F9FC, 100/100): centred pill "What next"
   (fa-forward) + H2, NO lead; 4 numbered cards → /ecommerce-growth-assessment/,
   ecommerce-seo-checklist, ecommerce-migration-checklist, /ecommerce-audit/.
7. FAQ (white, 100/100): centred pill "Questions" (fa-circle-question) + H2
   "Website audit FAQs", NO lead; 7 questions from JSON-LD + DOM; Q2 answer
   link "growth assessment" proved in DOM. List 70%/880px (806.4px @1440),
   88% ≤1024, 100% ≤640; answers 15.5px/1.72 (inline !important override).
8. Related reading (white, 100/100): centred pill "Keep going" + H2, no lead;
   3 image cards (FRAMEWORK → growth assessment; CHECKLIST → eCommerce SEO
   checklist; FREE AUDIT → /ecommerce-audit/); "All guides" → /guides/.
9. Final CTA: GRADIENT panel (element 0a23d7b contains CTA H2;
   linear-gradient 125deg #0B5BF4 → #0A44C4, radius 28, padding 72/56),
   white 44px centre H2; buttons "Request the Free Audit" →
   /ecommerce-audit/ (fa-calendar-days), "Run the Assessment Yourself" →
   /ecommerce-growth-assessment/ (arrow after text).

## Corrections to brief/walkthrough

- Hero single-column (walkthrough two-column wrong); standalone line is the
  13px centred grey image caption.
- Technical pill → /ecommerce-development/ (walkthrough
  /resources/checklists/#technical wrong).
- Hero button anchor #chkaud-list (walkthrough #crawlability wrong); block
  anchors are #chkaud-* (walkthrough #crawlability/#indexation/etc wrong).
- Next-steps card 3 → ecommerce-migration-checklist (walkthrough
  shopify-migration-checklist wrong); card 4 + related card 3 + CTA button 1
  → /ecommerce-audit/ (walkthrough /free-ecommerce-audit/ wrong, 0× in main).
- "All guides" → /guides/ (walkthrough /resources/guides/ wrong).
- /ecommerce-growth-assessment/ 6× in main = scope inline link, path card 1
  title + arrow, FAQ Q2 answer, related card 1, CTA button 2.
- Path/FAQ heads have no lead; scope has no closing line.
- Eyebrow icons proved per widget: scope fa-list-check; mistakes/sequencing/
  related fa-layer-group (SVG path); path fa-forward (SVG path); FAQ
  fa-circle-question. Mistakes card icons from DOM SVG paths:
  fa-gauge-high / fa-flask / fa-flask / fa-chart-column / fa-chart-column /
  fa-layer-group (live repeats flask + chart-column; reproduced as-is).
- All parent facts confirmed: title (no "| Dazzle Commerce"), meta desc,
  data1 "Less than a minute", 0 real tables, rsaquo 3×, desktop 0,
  /book-a-strategy-call/ 0×, FAQ 7, 16 unique hrefs / 29 anchors, 6 images,
  pills, meta strip. OG image ecommerce-development-hero.jpg 1600×1100,
  modified 2026-09-12.

## Variant verdict

Walkthrough is a paraphrased structure summary — verdict.py: 9 quoted
fragments ≥40 chars, 1 IN control, 8 OUT (all narration), 0 in REST,
0 genuine copy sentences quoted; no verdict drawable (same as
CRO/Launch/Migration/PPC/SEO/Product/Shopify). Built from control regardless.

## Images — 6 reuses, 0 new (each viewed against control alt)

- Hero ecommerce-development-hero → `ecommerce-development-hero.webp`
  (code on laptop screen; small invented code text).
- Scope mena-channel-growth → `tlm-dashboard.webp` (analytics charts laptop).
- §03 dzph-ynllmmwbdi0 → `ecs-measure.webp` (rising performance graph;
  laptop, not tablet — control alt kept same-to-same; invented figures
  "48,392"/"4.28%").
- Related dzph-9pwlezargc → `gdx-all.webp` (printed report vs laptop;
  invented Q3 figures).
- Related chk-seo-hero → `tba-checklist.webp` (performance charts laptop).
- Related audit-hero → `ecommerce-audit-hero.webp` (strategists reviewing
  charts; invented expense figures).

## Verification

- `npm run build` exit 0. verify.py PASS (all checks): copy 254/254,
  links 16/16, anchors 29, check cards 42, images 6/6 naturalWidth > 0,
  FAQ 7/7 opened, H1 45/28 left navy, section H2s 44/30 centre, block H2s
  28/22 left, eyebrow pill computed (#EFF4FD/999px/#0B5BF4/14px), hero
  40/70 #F7F9FC, scope/list/path #F7F9FC, mistakes/sequence/FAQ/related
  explicit white, list 50/40, sticky index top 110 / static @390, FAQ
  806.4px @1440 + 342 @390, answers 15.5px, div-table header navy/radius
  14, even body rows shaded, dividers 5×1px #E6EBF3, hero img 860px 16/9
  cover, block img 16/9, scope img 4/3 image-left, related 16/10,
  breadcrumb exact, overflow 0 @1440/@390, literal escapes 0, desktop 0,
  CTA computed gradient 125deg rgb(11,91,244)→rgb(10,68,196) radius 28
  padding 72/56 white 44 centre H2, Shopify SEO Checklist regression clean
  (0 chkaud classes).
- Prefix `.chkaud-*` verified free (0 occurrences) before use; block inserted
  immediately before `/* Footer */` (globals.css lines 21504–21730),
  mirroring Shopify `.chkshop-*` 1:1 with every value re-proven in LiteSpeed
  post CSS (elementor-2056) + inline custom CSS. One added rule:
  `.chkaud-before-body a` colour (scope second para carries a link).

## Known gaps

- Reuse stand-ins carry small invented text/figures (hero code, ecs-measure
  and gdx-all figures, audit-hero expense chart).
- §03 alt says tablet; reuse is a laptop — closest reuse, alt kept verbatim.
- FAQ `<button>` vs live H3, no aria-label (family gap).
