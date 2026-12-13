# Glossary index — extraction (140/177 when pushed, run 2 page 9)

Route: app/resources/glossary/page.tsx (.gls-* prefix, verified FREE before CSS work)
Live: https://dazzlecommerce.com/resources/glossary/
Control: live-glossary-index.html (495,971 bytes, HTTP 200) + live-rest.json (254,522).
control-text.txt 422 nodes (0000 artefact + 421 copy); re-extraction identical.

## Structure (8 sections, proven in LiteSpeed post CSS .elementor-1995 + inline CSS)
1. Hero #F7F9FC 40/76: breadcrumb Home › Resources › Glossary, eyebrow pill
   fa-book "Reference" (left), H1 45px left, intro 18.5, 3 green checks,
   buttons Jump to A → #gl-a (fa-scale-balanced) / Full definitions → #gls-full
   (outline, fa-arrow-right after text); image 44% + caption. Text 50%.
2. The standard (white 100/100): centred pill fa-lightbulb + H2 44 + lead;
   image 43% + caption (node 0018) / text 52%: body 16.5/1.8, 5 green checks,
   closing 15.5/1.75 grey with tell us → /contact/.
3. Full definitions #F7F9FC (id gls-full): pill fa-layer-group; 7 cards 3-col
   gap 24, padding 18/18/26, radius 22, image 16/10 (inline rule), badge pill,
   H3 19, body 15, blue checks (Published ×4), card link 14.5/700 #0A4ED4;
   In production ×3: grey note "In production — not yet published", no
   checks/link, title unlinked. eCommerce link "Read the definition →";
   ROAS/ACoS/AOV "Read the comparison →". Closing line centred.
4. A to Z (white): pill fa-layer-group; tiles A–Z 32px (38 tablet, 36 mobile),
   border #DCE8FE radius 10, J/X/Y greyed #B6BECD non-links; 23 letter
   sections padding 26/26, head row border-bottom #E6EBF3, letter H2 30px
   #0B5BF4 left + count 13px/700 grey; term grid 3-col gap 18, cards
   padding 18/18/20 radius 22 gap 7, H3 17, body 14.5/1.65.
   105 term cards (page claims 104 — reproduced exactly; E labelled
   "4 terms" with 5 cards; Q/Z "1 terms"; Product feed under F, Sales
   velocity under V, ordering anomalies kept). Linked terms: ACoS, Average
   order value, ROAS (title + "Full definition →"), eCommerce (title only).
5. Going deeper #F7F9FC: 4 numbered cards → checklists, templates,
   /guides/, /ecommerce-audit/.
6. Related services #F7F9FC 84/84: 3 icon cards (fa-rectangle-ad,
   fa-magnifying-glass-chart, fa-chart-line; solid tiles), padding 32,
   → /ecommerce-ppc/, /ecommerce-seo/, /ecommerce-management/.
7. FAQ 8 (white): pill fa-circle-question "Questions", H2 "About this
   glossary"; Q3 link contact page → /contact/, Q8 average order value →
   /resources/glossary/average-order-value/. Width 70%/880 (806.4 @1440,
   342 @390), answers 15.5/1.72 (inline !important rule confirmed).
8. Final CTA gradient (element 7b2867b, 125deg #0B5BF4→#0A44C4, radius 28):
   H2 white 44 centre; buttons Get your free eCommerce audit →
   /ecommerce-audit/ (fa-calendar-days), Talk to our team → /contact/.

Inline CSS image rules: hero + standard aspect 4/3 cover (16/10 ≤767);
6 of 7 full-card images 16/10 cover (applied to all 7 cards).
Eyebrows all pill chips; H2s 44 centre except letter H2s. 0 real tables.
"desktop" 0 outside data-settings. /contact/ 3× in main; /free-ecommerce-audit/,
/book-a-strategy-call/, /how-we-work/, /ecommerce-growth-assessment/ 0×.

## Images (9 slots: 7 reuses viewed + 2 new)
- Hero resx-glossary.webp (reuse; turning pages of reference book)
- Standard gls-howto.webp (NEW; open dictionary, pen marking page — viewed)
- eCommerce gdx-pdp.webp (reuse; browsing shopping site on laptop)
- ROAS tbr-roas.webp (reuse; margin calculations, charts, calculator)
- ACoS tpm-acos.webp (reuse; advertising analytics dashboard laptop)
- AOV gls-aov.webp (NEW; calculator, glasses, folders flat lay — viewed)
- CAC ecommerce-audit-hero.webp (reuse; strategists reviewing charts)
- CLV email-retention-marketing-hero.webp (reuse; phone email notifications)
- Conversion crg-checkout.webp (reuse; checkout screen + card)
Alts verbatim from control. New images are stand-ins with small invented
on-screen print/digits.

## Corrections vs walkthrough/brief
- Walkthrough links /services/*, /free-ecommerce-audit/, /resources/guides/
  all wrong; control hrefs used (38 unique, 61 anchors, exact match).
- Hero two-column + #F7F9FC confirmed (not gradient).
- Standard ticks green; full-card ticks blue.
- Service card padding 32 (not chkx 26/24); standard closing 15.5/1.75.
- Walkthrough is a paraphrased summary: verdict.py quotes are summary
  fragments (8 quoted, 0 IN) — no variant verdict drawable, counts unchanged.

## Verification
npm run build exit 0. verify.py PASS all: copy 421/421, links 38/38,
anchors 61/61, term cards 105, letter sections 23, tiles 26 (J/X/Y spans),
FAQ 8/8 opened, FAQ 806.4px @1440 / 342px @390, answers 15.5px, CTA
gradient/radius 28/H2 white 44 centre, eyebrow pill computed, all 8 section
paddings + backgrounds, H1 45 left, letter H2 30 blue, badge/note/tile
computed styles, images 9/9 naturalWidth after full scroll, overflow 0
@1440/@390, literal \u2014/\u2019 escapes 0 in built HTML, Website Audit
Checklist CTA regression clean.

## Known gaps
Created/reuse images are matching stand-ins, not pixel-identical; small
invented text/digits on screens/pages. FAQ <button> vs live H3, no
aria-label. Full-card image aspect applied to all 7 (live inline rule names
6 elements; 7th card image element not in list — visually consistent).
