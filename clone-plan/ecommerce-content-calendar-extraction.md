# eCommerce Content Calendar Template — extraction (run 4 page 1, 152/177 when pushed)

Route: `app/resources/templates/ecommerce-content-calendar/page.tsx`, prefix `.tplcal-*`
(grep-verified free, 0 hits before build; block inserted immediately before
`/* Footer */`, mirrored from `.tplaud-*` with values re-proven in
post-2063.css, fetched to `css/post-2063.css`). Control: plain live URL
HTTP 200 (386,237 B) + WP REST (131,440 B). Control nodes re-extracted:
177, identical to saved control-text.txt.

## Structure (10 sections, live ids kept)
1. Hero `#tplcal-hero` pale #F7F9FC 40/70 (aae294b): breadcrumb, pills
   Template → `/resources/templates/`, Content → `/ecommerce-creative-content/`
   (DOM-proved; walkthrough `?category=content` variant rejected), H1 45 left
   (walkthrough centred claim wrong), intro, 4-col meta (FORMAT XLSX /
   CONTAINS 4 tabs / LAST UPDATED September 2026 / LICENCE Free,
   unrestricted), Download XLSX (verbatim
   `/wp-content/uploads/2026/09/dazzle-ecommerce-content-calendar.xlsx`) +
   See what is inside → `#tplcal-contents`, hero image max-860 16/9 + caption.
2. Why `#tplcal-why` pale 100/100: pill Why this one (fa-award), H2 44 centre,
   lead; image 43% left 4/3 (16/10 ≤767, NO caption in control), text 52%
   right, 2 paras, 5 green checks (#0D9668 rule 8f42397 proved), closing.
3. Inside `#tplcal-contents` white: pill What is inside (layer-group),
   H2 Four tabs, 4 tab icon cards (circle-info, calendar-days, tags,
   layer-group; solid blue tiles, blue checks #0B5BF4 rule abd58a2,
   checks 3/4/4/3), footnote. No where section on this page.
4. Columns `#tplcal-structure` white: pill The columns, div table 3 cols
   34/30/30 (width rules proved), navy head (#091325 6ab520c), 8 body rows
   white/#F7F9FC alternating starting white ending pale, first col left
   bold, others centre, footnote.
5. How `#tplcal-howto` pale: 6 numbered step cards, footnote.
6. Wrong `#tplcal-mistakes` white: 6 mistake icon cards (forward,
   user-slash, gauge, shuffle, file-circle-question, link-slash), footnote.
7. Download `#tplcal-download` white: #EFF4FD panel border-left 4px #0B5BF4
   radius 4/20/20/4, plain DOWNLOAD eyebrow, H2 26 left, 4-col meta
   (156 planning rows), download button, note.
8. FAQ `#tplcal-faqs` white: pill Questions (circle-question), 8 Q&A from
   JSON-LD + DOM; no answer links (DOM-proved, 0 hrefs in FAQ section).
   n-accordion 70%/880 (88% ≤1024, 100% ≤640), answers 15.5px/1.72
   max-70ch (inline !important proved).
9. Related `#tplcal-related` white: pill Keep going, H2 Related templates
   and reading (no lead), 3 image cards 16/10 (TEMPLATE/TEMPLATE/SERVICE;
   keyword / product description / creative-content), All guides →
   `/guides/` (walkthrough `/resources/guides/` variant rejected).
10. Final CTA gradient: element e8c9a09 contains H2 "Planned it and cannot
    produce it?", linear-gradient(125deg,#0B5BF4,#0A44C4), radius 28,
    panel 72/56, section 90/100, buttons Book a Strategy Call →
    `/book-a-strategy-call/`, Request a Proposal → `/request-a-proposal/`
    (DOM position proved).

## Counts (verify.py PASS, build exit 0)
Copy 176/176 (177 nodes minus `<main>` artefact), links 11/11 unique,
anchors 14/14, images 5/5 loaded, FAQ 8/8 opened, tabs 4 / steps 6 /
mistakes 6 / table rows 9 / related 3, overflow 0 @1440/@390,
FAQ width 806.4 @1440 / 342 @390, CTA gradient/radius/H2 computed,
paddings/backgrounds all sections, eyebrow pill, meta label, icon tile,
green/blue ticks, table shading exact, download panel, step num,
hero img 860, literal \u2014/\u2019 0 in built HTML,
Audit Template regression gradient + no tplcal classes on Audit page.

## Images (5/5 reuses, 0 new; all viewed against control alts)
- hero res-hero → `resx-hero.webp` (team at whiteboard, matches)
- why res-insights → `resx-insights.webp` (writer notes + laptop, matches)
- related tpl-kw → `chkx-howto.webp` (notes beside laptop, matches)
- related tpl-desc → `chkpdp-template.webp` (notepad + pens, matches)
- related eu-promo-calendar → `dub-commerce-calendar.webp` (red paper
  shopping bags with blank sale tags; no printed signage text — stand-in)

## Variant verdict
Walkthrough paraphrased; 1 quoted fragment ≥40 chars, 1 IN / 0 OUT of
control (entity-aware). No wholesale verdict drawable, counts unchanged.
Walkthrough variant links (`?category=content`, `/services/creative-content/`,
`/resources/guides/`) and centred-hero claim all rejected from control;
control hrefs `/ecommerce-creative-content/` + `/guides/`, hero left.

## Gaps
Reuse stand-in images (related-3 bags have blank tags, no sale signage
text; small invented on-screen text in hero/why); FAQ `<button>` vs live
H3, no aria-label; FA icons for live SVGs; XLSX served from live
wp-content URL verbatim (migrate at deploy). Why image has no caption
(control-proved). Not pushed; STATUS/REGISTER untouched.
