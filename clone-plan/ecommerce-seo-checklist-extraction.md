# eCommerce SEO Checklist — extraction note

Route: `app/resources/checklists/ecommerce-seo-checklist/page.tsx` (new)
Live: https://dazzlecommerce.com/resources/checklists/ecommerce-seo-checklist/
Control: `~/workspace/resources-checklists-seo/live-seo-checklist.html` (465,929 bytes, plain live URL HTTP 200) + `live-rest.json` (217,146 bytes). Control text re-extracted and confirmed identical to `control-text.txt`: **276 nodes** (node 0000 is the `<main>` tag artefact; 275 real copy nodes).
CSS prefix `.chkseo-*` verified FREE (0 occurrences in globals.css + app/ before use; `.seo-` also 0 in globals.css — live ids `seo-crawl` etc. and `chkseo-priority` kept as-is, no id selectors used); block inserted immediately before `/* Footer */`, mirroring PPC `.chkppc-*` 1:1 with every value re-proven in this page's LiteSpeed post CSS (elementor-1970, `css/80a28125….css`) + inline custom CSS (`inline-css.txt`).
**Not pushed.** No STATUS/REGISTER/MEMORY/Header/Footer edits.

## Counts (parent re-verification targets)
- Copy **275/275** real control nodes; links **17/17** unique hrefs exact vs control `<main>` (31 anchors); check cards **42** (9+9+9+8+7); images **9/9** naturalWidth > 0 after full scroll; FAQ **8/8** opened.
- `npm run build` exit 0. verify.py **PASS** all checks: H1 45/28 left navy, section H2s 44/30 centre, block H2s 28/22 left, eyebrow pill computed (#EFF4FD/999px/#0B5BF4/14px), hero 40/70 #F7F9FC, before/priority #F7F9FC, list/mistakes/path/FAQ/related explicit white, list 50/40, sticky index top 110 desktop / static @390, FAQ list 806.4px @1440 + 342 @390, FAQ answer 15.5px (inline `!important` override proved), callouts 5 (#EFF4FD, 4px #0B5BF4 left border, radius 4/16/16/4, pad 24/26/28, label 12.5 #0A4ED4 800, body 16.5 #1B2437), div-table header navy/radius 14, even body rows shaded #F7F9FC (rows 2/4/6/8 of 9), header cell white 13.5, first-col cell #1B2437 15/700 left, other cells #5D6675 centre, divider hairlines 4×1px #E6EBF3, hero img 860px 16/9 cover, block img 16/9, before img 4/3 text-left/image-right 52%/43%, related 16/10, breadcrumb Home › Resources › Checklists › eCommerce SEO Checklist, overflow 0 @1440/@390, literal `\u2014`/`\u2019` 0 in built HTML, "desktop" 0×, **CTA computed gradient** `linear-gradient(125deg, rgb(11,91,244), rgb(10,68,196))` radius 28 padding 72/56 white 44 centre H2, PPC Checklist regression clean (0 chkseo classes).
- **Variant verdict:** walkthrough is a paraphrased structure summary — verdict.py: 8 quoted fragments ≥40 chars, 2 IN control (headings), 6 OUT all narration fragments, 0 in REST, **0 genuine copy sentences quoted; no verdict drawable** (same as CRO/Launch/Migration/PPC). Built from control regardless.

## Structure (9 sections)
1. Hero #F7F9FC 40/70 single-column left: breadcrumb, pills Checklist → /resources/checklists/ + eCommerce SEO → /ecommerce-seo/, H1 45px, intro 19px maxw 800, meta strip (42 checks / Half a day / September 2026 / Marketers & owners), buttons Start the checklist → #seo-crawl (fa-list-check before) + What to fix first → #chkseo-priority (fa-arrow-right after), hero image + 13px centred grey caption.
2. Before you start #F7F9FC 100: centred pill (fa-flag-checkered) + H2 44 centre + lead (half-a-day para); text LEFT 52% / image RIGHT 43% gap 48 (reversed vs siblings, proved DOM order d20fd15 before d44b4c5), body 16.5px/1.8 single para, 5 green ticks #0D9668, closing 15.5px/1.75 left; image + caption.
3. Checklist white 50/40: sticky index 26% top 110 + content 66% gap 56; five blocks 9+9+9+8+7 = 42, plain eyebrow SECTION 0X + "N checks", H2 28 left, intro, image+caption in §01–04 (§05 none), check cards (fa-square, H3 16.5, body 14.5, white on white section), callout ending every block (STOP HERE IF §01 no link; WORTH KNOWING §02 link category-pages blog, §03 link product-page-standard blog, §04 no link, §05 link AI-assistants blog); 4 divider hairlines.
4. Common mistakes white 100: centred pill (fa-triangle-exclamation) + H2 + lead; 3 icon cards 3×1 solid blue tiles (fa-list-check / fa-screwdriver-wrench / fa-gauge-high, proved fa classes in DOM); closing line 15px centre plain (no links).
5. Ranking the findings #F7F9FC 100: centred pill "What to fix first" (fa-layer-group) + H2 + lead; 3-col div table Finding | Revenue impact | Effort (34/30/30), header navy, 9 body rows, even rows shaded #F7F9FC; footnote 13px centre.
6. What to do with what you found white 100: centred pill "Next steps" (fa-forward) + H2 + lead; 4 numbered cards → /guides/shopify-seo/, category-pages blog, /ecommerce-seo/, /ecommerce-audit/.
7. FAQ white 100: centred pill "Questions" (fa-circle-question) + H2 "eCommerce SEO checklist FAQs" + lead; 8 from JSON-LD + DOM; Q3 answer links Shopify SEO guide and Q8 links free eCommerce audit (both proved in DOM link order).
8. Related resources white 100: centred pill "Keep reading" (fa-forward — not fa-layer-group) + H2 + lead; 3 image cards GUIDE/INSIGHT/CHECKLIST; "All guides" → /guides/.
9. Final CTA gradient panel (element b14cb9d contains CTA H2; outer d1a228b padding 90/100): H2 "Want this run against your store instead?", buttons Get your free eCommerce audit → /ecommerce-audit/ (fa-calendar-days) + See our SEO services → /ecommerce-seo/ (fa-arrow-right after).

## Corrections to brief/walkthrough
- Walkthrough hero "two columns, stats card right 2×2" WRONG — control DOM single column, meta strip full-width row (44bf6c8), cells 22% (proved LiteSpeed).
- Walkthrough/checklist background: list section is transparent in live (no background settings on 585cca1) → explicit white; priority section IS pale #F7F9FC and path section white (inverse of PPC) — all proved per-element.
- Eyebrow icons proved per widget: before fa-flag-checkered (SVG hash match PPC), mistakes fa-triangle-exclamation, priority fa-layer-group, path fa-forward, FAQ fa-circle-question, related fa-forward.
- Mistakes card icons proved fa classes: fa-list-check, fa-screwdriver-wrench, fa-gauge-high.
- All parent facts confirmed: title (with "| Dazzle Commerce"), meta desc, data1 "Less than a minute", 0 real tables, rsaquo 3×, desktop 0, /contact/ + /book-a-strategy-call/ 0× in main, FAQ 8, 17 hrefs, 9 images, pills, meta strip, hero caption, five blocks 9+9+9+8+7, CTA gradient + buttons /ecommerce-audit/ + /ecommerce-seo/.

## Images — 9 reuses, 0 new (each viewed against control alt)
Hero chk-seo-hero → `tba-checklist.webp` (laptop performance charts); before ecommerce-seo-hero → `ecommerce-seo-hero.webp` (analytics charts); §01 cat-figure → `cmpseo-decides.webp` (search results list on laptop); §02 shopseo-collections → `resx-category.webp` (collection grid); §03 shopseo-products → `tli-product.webp` (photographing product with phone); §04 shopseo-technical → `ecs-technical.webp` (theme code on screen); related shopseo-hero → `gdx-shopseo.webp` (store owner at laptop with stock); related cat-hero → `ecommerce-audit-seo.webp` (search results page); related chk-cro-card → `tcb-cro.webp` (checkout form). No image upload needed.

## Known gaps / flags
- Reuse stand-ins carry small invented text/figures (ecommerce-seo-hero "12.4k"/"8.2k" dashboard, tba-checklist chart figures, ecommerce-audit-seo shows a Google-branded results page — pre-existing reuse from eCommerce Audit page).
- Before image caption gap 10px is family pattern; live image column container gap is 0 with no explicit caption margin rule.
- FAQ `<button>` vs live H3, no aria-label (family gap).
