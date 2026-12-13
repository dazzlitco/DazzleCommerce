# Product Page Optimization Checklist — extraction note

Route: `app/resources/checklists/product-page-optimization-checklist/page.tsx` (new)
Live: https://dazzlecommerce.com/resources/checklists/product-page-optimization-checklist/
Control: `~/workspace/resources-checklists-product-page/live-product-page-checklist.html` (460,877 bytes, plain live URL HTTP 200) + `live-rest.json` (214,070 bytes). Control text re-extracted and confirmed identical to `control-text.txt`: **261 nodes** (node 0000 is the `<main>` tag artefact; 260 real copy nodes).
CSS prefix `.chkpdp-*` verified FREE (0 occurrences in globals.css + app/ before use; live ids `chkpdp-*` kept as-is, no id selectors used); block inserted immediately before `/* Footer */`, mirroring SEO `.chkseo-*` 1:1 where structure matches, every differing value re-proven in this page's LiteSpeed post CSS (elementor-2058, `css/629117a7….css`) + inline custom CSS (`inline-css.txt`).
**Not pushed.** No STATUS/REGISTER/MEMORY/Header/Footer edits.

## Counts (parent re-verification targets)
- Copy **260/260** real control nodes; links **19/19** unique hrefs exact vs control `<main>` (**30 anchors** — control and built both 30; brief's anchor expectation was not stated, first verify run miscounted 29); check cards **42** (6×7); images **6/6** slots naturalWidth > 0 after full scroll (5 unique files, hero image reused in related card 3 as live); FAQ **7/7** opened.
- `npm run build` exit 0. verify.py **PASS** all checks: H1 45/28 left navy, section H2s 44/30 centre, block H2s 28/22 left, eyebrow pill computed (#EFF4FD/999px/#0B5BF4/14px), hero 40/70 #F7F9FC, before/list/path #F7F9FC, mistakes/sequence/FAQ/related explicit white, list 50/40, sticky index top 110 desktop / static @390, FAQ list 806.4px @1440 + 342 @390, FAQ answer 15.5px (inline `!important` override proved), div-table header navy/radius 14, even body rows shaded #F7F9FC (rows 2/4 of 5, proved per-row from motion-effects layer), header cell white 13.5, first-col cell #1B2437 15/700 left, other cells #5D6675 centre, divider hairlines 5×1px #E6EBF3 (5 border-top containers proved in post CSS), hero img 860px 16/9 cover, block img 16/9, before img 4/3 image-left 43%/52%, related 16/10, breadcrumb Home › Resources › Checklists › Product Page Optimization, overflow 0 @1440/@390, literal escapes 0 in built HTML, "desktop" exactly 3× (real copy), **CTA computed gradient** `linear-gradient(125deg, rgb(11,91,244), rgb(10,68,196))` radius 28 padding 72/56 white 44 centre H2, SEO Checklist regression clean (0 chkpdp classes).
- **Variant verdict:** walkthrough is a paraphrased structure summary — verdict.py: 10 quoted fragments ≥40 chars, 1 IN control, 9 OUT all narration fragments, 0 in REST, **0 genuine copy sentences quoted; no verdict drawable** (same as CRO/Launch/Migration/PPC/SEO). Built from control regardless.

## Structure (9 sections)
1. Hero #F7F9FC 40/70 single-column left: breadcrumb, pills Checklist → /resources/checklists/ + Conversion → /conversion-rate-optimization/, H1 45px, intro 19px maxw 800, meta strip (42 checks / Half a day / September 2026 / Store owner or marketer), buttons Go to the checklist → #chkpdp-list (fa-list-check before) + All checklists → /resources/checklists/ (fa-arrow-right after), hero image + 13px centred grey caption.
2. Before you start #F7F9FC 100: centred pill (fa-flag-checkered) + H2 44 centre + lead; image LEFT 43% (no caption) / text RIGHT 52% gap 48 (proved DOM order 99b6009 before 9e1f1b3, --width 43%/52%), body 17px/1.78 + body2 16.5px/1.75 with inline CRO-checklist link, 4 green ticks #0D9668 (fa-circle-check classes in DOM), closing 15.5px/1.7 left (plain text widget 37d4809).
3. Checklist #F7F9FC 50/40: sticky index 26% top 110 + content 66% gap 56; six blocks × 7 = 42, plain eyebrow SECTION 0X + "7 checks", H2 28 left (§06 H2 "SEO for eCommerce Product Pages and Structured Data" vs index label "Search visibility and structured data"), intro, image+caption in §02 only, check cards (fa-square, H3 16.5, body 14.5, white on pale), §06 check 7 body link feed guide → /blog/feed-optimisation-google-shopping/; 5 divider hairlines; no block callouts.
4. Getting it wrong white 100: centred pill (fa-layer-group) + H2 + lead; 6 icon cards 3×2 solid blue tiles (fa-copy / fa-eye-slash / fa-star-half-stroke / fa-clock / fa-trash-can / fa-mobile-screen — SVG-hash matched to siblings + fa classes in DOM for cards 3/6); closing line 15px centre.
5. Sequencing white 100: centred pill (fa-layer-group) + H2 + lead; 4-col div table Order | What to do | Why here | Typical effort (34/20/20/20), header navy, 5 body rows, even rows shaded #F7F9FC; footnote 13px centre.
6. Where to go from here #F7F9FC 100: centred pill "What next" (fa-forward) + H2 + lead; 4 numbered cards → CRO checklist, product description template, SEO checklist, /conversion-rate-optimization/.
7. FAQ white 100: centred pill "Questions" (fa-circle-question) + H2 "Product page FAQs" + lead; 7 from JSON-LD + DOM; Q2 answer links CRO checklist (proved in DOM link order).
8. Related reading white 100: centred pill "Keep going" (fa-layer-group) + H2, no lead; 3 image cards CHECKLIST/TEMPLATE/ARTICLE; "All guides" → /guides/ (fa-arrow-right after).
9. Final CTA gradient panel (element 8d06d54 contains CTA H2, linear-gradient 125deg #0B5BF4→#0A44C4; outer 35ee4c5 padding 90/100): H2 "Worked through it and want a second opinion?", buttons Request the Free Audit → /ecommerce-audit/ (fa-calendar-days) + Book a Strategy Call → /book-a-strategy-call/ (fa-arrow-right after).

## Corrections to brief/walkthrough
- Walkthrough "blue callout box" in before section WRONG — node 0034 is a plain 15.5px/1.7 #6B7280 closing line (widget 37d4809, no background/border in post CSS).
- Walkthrough "What to have open" list heading does not exist in control DOM — list has no heading, reproduced as-is.
- Backgrounds proved per element: list + path pale #F7F9FC, sequence white (inverse of SEO page; same pattern as PPC).
- Eyebrow icons proved by SVG hash match: before fa-flag-checkered, mistakes/sequencing/related fa-layer-group, path fa-forward, FAQ fa-circle-question (fa class in DOM).
- Mistakes card 5 icon (Deleting discontinued products) SVG hash matches no sibling — fa-trash-can closest equivalent.
- All parent facts confirmed: title (no "| Dazzle Commerce", "Optimization" with z), meta desc, data1 "Less than a minute", 0 real tables, rsaquo 3×, desktop 3× real copy (before tick + mistakes card title ×2), /contact/ + /ecommerce-growth-assessment/ + /how-we-work/ 0× in main, /book-a-strategy-call/ 1× (CTA), FAQ 7, 19 hrefs, 5 unique images / 6 slots, pills, meta strip, hero caption, six blocks × 7, CTA gradient + buttons /ecommerce-audit/ + /book-a-strategy-call/.

## Images — 5 reuses + 1 new (each viewed against control alt)
Hero pdp-hero → `gdx-pdp.webp` (shopper comparing headphones on laptop; also related card 3 as live); before pdp-figure → `trk-packing.webp` (laptop beside parcels/boxes); §02 shopseo-products → `tli-product.webp` (photographing product with phone); related 1 chk-cro-card → `tcb-cro.webp` (checkout form on laptop); related 2 tpl-desc → **`chkpdp-template.webp` NEW** (generated notepad + pens flat lay, 1920×1280 — needs parent GitHub upload); related 3 pdp-hero → `gdx-pdp.webp` reuse.

## Known gaps / flags
- Reuse stand-ins carry small invented text/figures (gdx-pdp headphone comparison prices/ratings, tcb-cro checkout figures).
- Mistakes card 5 icon closest equivalent, not proven live glyph.
- FAQ `<button>` vs live H3, no aria-label (family gap).
