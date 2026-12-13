# Shopify SEO Checklist — extraction (2026-12-13)

Route `app/resources/checklists/shopify-seo-checklist/page.tsx`, CSS `.chkshop-*`
(prefix verified 0 occurrences in globals.css + app before use; block inserted
immediately before `/* Footer */`, mirroring Product Page `.chkpdp-*` 1:1 with
every differing value re-proven in LiteSpeed post CSS elementor-2050 + inline
custom CSS). Run 2 page 7/10; will be 138/177 when pushed. **Not pushed.**

## Counts (parent re-verification targets)
- Copy **257/257** real control nodes (258 re-extracted incl. node 0000 `<main>`
  artefact, confirmed identical to control-text.txt); links **18/18** unique
  hrefs exact vs control `<main>` (**29 anchors**); check cards **42** (6×7);
  images **6/6** slots naturalWidth > 0 after full scroll (6 unique files);
  FAQ **7/7** opened.
- `npm run build` exit 0. verify.py **PASS** all checks: H1 45/28 left navy,
  section H2s 44/30 centre, block H2s 28/22 left, eyebrow pill computed
  (#EFF4FD/999px/#0B5BF4/14px), hero 40/70 #F7F9FC, before/list/path #F7F9FC,
  mistakes/sequence/FAQ/related explicit white, list 50/40, sticky index
  top 110 desktop / static @390, FAQ list 806.4px @1440 + 342 @390, FAQ answer
  15.5px (inline `!important` override proved), div-table header navy/radius 14,
  even body rows shaded #F7F9FC (rows 2/4 of 5, proved per-row from
  motion-effects layer), header cell white 13.5, first-col cell #1B2437 15/700
  left, other cells #5D6675 centre, divider hairlines 5×1px #E6EBF3 (5
  border-top containers proved in post CSS), hero img 860px 16/9 cover, block
  img 16/9, before img 4/3 image-left 43%/52%, related 16/10, breadcrumb
  Home › Resources › Checklists › Shopify SEO, overflow 0 @1440/@390, literal
  escapes 0 in built HTML, "desktop" 0×, **CTA computed gradient**
  `linear-gradient(125deg, rgb(11,91,244), rgb(10,68,196))` radius 28 padding
  72/56 white 44 centre H2, Product Page Checklist regression clean
  (0 chkshop classes).
- **Variant verdict:** walkthrough is a paraphrased structure summary —
  verdict.py: 8 quoted fragments ≥40 chars, 1 IN control, 7 OUT all narration
  fragments, 0 in REST, **0 genuine copy sentences quoted; no verdict
  drawable** (same as CRO/Launch/Migration/PPC/SEO/Product). Built from
  control regardless.

## Structure (9 sections)
1. Hero #F7F9FC 40/70 single-column left: breadcrumb, pills Checklist →
   /resources/checklists/ + Shopify → /shopify-agency/, H1 45px, intro 19px
   maxw 800, meta strip (42 checks / Half a day / September 2026 / Store owner
   or marketer), buttons Go to the checklist → #chkshop-list (fa-list-check
   before) + All checklists → /resources/checklists/ (fa-arrow-right after),
   hero image + 13px centred grey caption.
2. Before you start #F7F9FC 100: centred pill (fa-flag-checkered) + H2 44
   centre + lead; image LEFT 43% (no caption) / text RIGHT 52% (proved
   --width 43%/52%), body 17px/1.78, 4 green ticks #0D9668 (fa-circle-check
   classes in DOM), closing 15.5px/1.7 left with inline eCommerce SEO
   checklist link (added `.chkshop-before-closing a` colour rule — Product
   closing had no link).
3. Checklist #F7F9FC 50/40: sticky index 26% top 110 + content 66%; six
   blocks × 7 = 42 (#chkshop-index / -collections / -products / -architecture /
   -speed / -content), plain eyebrow SECTION 0X + "7 checks", H2 28 left,
   intro, image+caption in §05 only, check cards (fa-square ×42, H3 16.5,
   body 14.5, white on pale); 5 divider hairlines; no block callouts; no
   inline links inside check bodies.
4. Getting it wrong white 100: centred pill (fa-layer-group) + H2 + lead; 6
   icon cards 3×2 solid blue tiles (fa-copy / fa-tags / fa-plug / fa-pen /
   fa-box-open / fa-file-lines — SVG classes in DOM, card 6 fa class);
   closing line 15px centre.
5. Sequencing white 100: centred pill (fa-layer-group) + H2 + lead; 4-col div
   table Order | What to do | Why here | Typical effort, header navy, 5 body
   rows, even rows shaded #F7F9FC; footnote 13px centre.
6. Where to go from here #F7F9FC 100: centred pill "What next" (fa-forward) +
   H2 + lead; 4 numbered cards → /guides/shopify-seo/,
   website-audit-checklist, /ecommerce-growth-assessment/ (the 2× in main =
   card 3 title + arrow links), /ecommerce-audit/.
7. FAQ white: centred pill "Questions" (fa-circle-question) + H2 "Shopify SEO
   FAQs" + lead; 7 from JSON-LD + DOM; Q7 answer link "eCommerce SEO
   checklist" proved in DOM.
8. Related reading white: centred pill "Keep going" (fa-layer-group) + H2, no
   lead; 3 image cards (GUIDE Shopify SEO guide → /guides/shopify-seo/;
   CHECKLIST eCommerce SEO checklist; SERVICE Shopify store management →
   /shopify-agency/); "All guides" → /guides/ outline button.
9. Final CTA gradient panel (element a14c509 contains CTA H2; gradient
   125deg #0B5BF4→#0A44C4, radius 28px): H2 "Worked through it and want a
   second opinion?", buttons Request the Free Audit → /ecommerce-audit/
   (fa-calendar-days) + Book a Strategy Call → /book-a-strategy-call/
   (fa-arrow-right after).

## Corrections to brief/walkthrough
- Index anchor for §04 is `#chkshop-architecture` in control (walkthrough
  `#chkshop-nav` wrong — already flagged in brief, confirmed).
- /ecommerce-growth-assessment/ 2× in main = next-steps card 3 title + arrow
  links (no other position).
- All parent facts confirmed: title (with "| Dazzle Commerce"), meta desc,
  data1 "Less than a minute", 0 tables, rsaquo 3×, desktop 0,
  /book-a-strategy-call/ 1× (CTA), FAQ 7, 18 hrefs, 6 images, pills, meta
  strip, CTA gradient + buttons.
- OG image uk-journey-discover.jpg 1400×1000, modified 2026-09-12T21:37:58-05:00
  (from control head).

## Images — 6 reuses, 0 new (each viewed against control alt)
Hero → `uk-journey-discover.webp` (shopper on smartphone at home, exact scene);
before → `tlm-dashboard.webp` (laptop analytics dashboard); §05 →
`ecs-measure.webp` (performance dashboard with rising graph — live alt says
tablet, clone file is a laptop; closest reuse, control alt kept same-to-same);
related → `ecommerce-audit-seo.webp`, `tba-checklist.webp`,
`aus-journey-discover.webp` (shopper browsing store on smartphone).

## Known gaps / flags
- Reuse stand-ins carry small invented text/figures (uk-journey-discover dress
  price/rating, ecs-measure dashboard figures "48,392"/"4.28%", tba-checklist
  chart figures).
- §05 image is a laptop dashboard vs live tablet alt (see above).
- FAQ `<button>` vs live H3, no aria-label (family gap).

Files: page.tsx (new), globals.css `.chkshop-*` block before `/* Footer */`,
verify.py + verdict.py + structure.txt + post-css.txt + inline-css.txt + css/
in control folder.
