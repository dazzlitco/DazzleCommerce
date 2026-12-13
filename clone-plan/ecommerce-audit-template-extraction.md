# eCommerce Audit Template — extraction (run 3 page 10, 151/177 when pushed)

Route: `app/resources/templates/ecommerce-audit-template/page.tsx`, prefix `.tplaud-*`
(grep-verified free in globals.css + tsx before use; block inserted immediately
before `/* Footer */`, mirrored from `.tplcro-*` with values re-proven in
post-2069.css). Live plain URL 504s; control = rendered AMP `?amp=1`
(413,073 B) + WP REST (145,922 B). Control nodes re-extracted: 202, identical
to saved control-text.txt; 0 nodes missing verbatim from REST plain text.

## Structure (11 sections, live ids kept)
1. Hero `#tplaud-hero` pale #F7F9FC 40/70: breadcrumb, pills Template →
   `/resources/templates/`, Audit → `/ecommerce-audit/`, H1 45 left, intro,
   4-col meta (FORMAT XLSX / CONTAINS 4 tabs / LAST UPDATED September 2026 /
   LICENCE Free, unrestricted), Download XLSX (verbatim
   `/wp-content/uploads/2026/09/dazzle-ecommerce-audit-template.xlsx`) +
   See what is inside → `#tplaud-contents`, hero image max-860 16/9 + caption.
2. Why `#tplaud-why` pale 100/100: pill Why this one (fa-award), H2 44 centre,
   lead; image 43% left 4/3 (16/10 ≤767, NO caption in control), text 52%
   right, 3 paras, 5 green checks (#0D9668 proved), closing.
3. Where `#tplaud-where` white: pill Where this sits (fa-globe), 4 numbered
   cards 4-col gap 20 (grid proved), links self / checklists / assessment /
   audit, title + arrow link each.
4. Inside `#tplaud-contents` white: pill What is inside (layer-group),
   H2 Four tabs, 4 tab icon cards (circle-info, list-check, ruler,
   table-cells; solid blue tiles, blue checks, 4 checks each), footnote.
5. Scoring `#tplaud-scoring` white: pill The scoring, div table 4 cols
   34/20/20/20 (widths proved), navy head, body rows white/#F7F9FC
   alternating starting+ending white (5 rows), first col left bold, others
   centre, footnote.
6. How `#tplaud-howto` pale: 6 numbered step cards, footnote.
7. Wrong `#tplaud-mistakes` white: 6 mistake icon cards (list, volume-high,
   calculator, user-slash, eye-slash, plus), footnote.
8. Download `#tplaud-download` white: #EFF4FD panel border-left 4px #0B5BF4
   radius 4/20/20/4, plain DOWNLOAD eyebrow, H2 26 left, 4-col meta
   (65 formulas), download button, note.
9. FAQ `#tplaud-faqs` white: pill Questions (circle-question), 8 Q&A from
   JSON-LD + DOM; Q1 answer link "checklists" → `/resources/checklists/`
   DOM-proved. n-accordion 70%/880 (88% ≤1024, 100% ≤640), answers
   15.5px/1.72 max-70ch (inline !important proved).
10. Related `#tplaud-related` white: pill Keep going, H2 Related reading
    (no lead), 3 image cards 16/10 (CHECKLISTS/FRAMEWORK/TEMPLATE),
    All guides → `/guides/`.
11. Final CTA gradient: element d3dd846 contains H2 "Rather not run it
    yourself?", linear-gradient(125deg,#0B5BF4,#0A44C4), panel 72/56,
    section 90/100, buttons Request the Free Audit → `/ecommerce-audit/`,
    Book a Strategy Call → `/book-a-strategy-call/` (DOM position proved).

## Counts (verify.py PASS, build exit 0)
Copy 201/201 (202 nodes minus `<main>` artefact), links 12/12 unique,
anchors 23/23, images 5/5 loaded, FAQ 8/8 opened, where 4 / tabs 4 /
steps 6 / mistakes 6 / table rows 6 / related 3, overflow 0 @1440/@390,
FAQ width 806.4 @1440 / 342 @390, CTA gradient/radius/H2 computed,
paddings/backgrounds all sections, eyebrow pill, meta label, icon tile,
green/blue ticks, table shading, download panel, step num, hero img 860,
literal \u2014/\u2019 0 in built HTML, CRO regression gradient + no
tplaud classes on CRO page.

## Images (5/5 reuses, 0 new; all viewed against control alts)
- hero audit-hero → `ecommerce-audit-hero.webp`
- why audit-figure → `how-we-work-audit-figure.webp`
- related chk-seo-hero → `ecommerce-audit-seo.webp` (SERP laptop vs alt
  "performance charts" — same stand-in templates index used)
- related audit-problem → `ecommerce-audit-problem.webp`
- related tpl-kpi → `tlm-dashboard.webp`

## Variant verdict
Walkthrough paraphrased; 3 quoted fragments ≥40 chars, 3 IN / 0 OUT of
control (entity-aware). No wholesale verdict drawable; counts unchanged.
Walkthrough structure/CTA/link claims all matched control this time.

## Gaps
Reuse stand-in images (scene mismatches noted); FAQ `<button>` vs live H3,
no aria-label; FA icons for live SVGs; XLSX served from live wp-content
URL verbatim (migrate at deploy). Why image has no caption (control-proved).
Not pushed; STATUS/REGISTER untouched.
