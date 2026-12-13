# Glossary Average Order Value — extraction (142/177 when pushed, run 3 page 1)

Route: app/resources/glossary/average-order-value/page.tsx (.glaov-* prefix,
verified FREE before CSS work — 0 hits in globals.css/app; live ids
#glaov-formula/#glaov-levers kept as section ids)
Live: https://dazzlecommerce.com/resources/glossary/average-order-value/
Control: live-aov.html (380,977 bytes, HTTP 200) + live-rest.json (125,338).
control-text.txt 177 nodes (0000 artefact + 176 copy); re-extraction identical.

## Structure (10 sections, proven in LiteSpeed post CSS .elementor-2001 + inline CSS)
1. Hero #F7F9FC 40/70 SINGLE-COLUMN stacked: breadcrumb Home › Resources ›
   Glossary › Average Order Value, 2 pill links Definition →
   /resources/glossary/ + Conversion → /conversion-rate-optimization/
   (#EFF4FD, border #E6EBF3, 12.5/700 ls .4 #0A4ED4), H1 44px left,
   definition panel #EFF4FD border-left 4px #0B5BF4 radius 4/20/20/4 pad 28
   (label 12.5/800 ls 1.1, body 18.5/1.75 #1B2437), support 17.5/1.75 max
   820, buttons 12px radius pad 17/28 (fa-square-root-variable /
   arrow-right after text), hero image max-width 860px centred (inline CSS
   ba3dfde) 16/9 + caption 13 centre.
2. Formula #F7F9FC 100/100: centred pill fa-layer-group + H2 44 + lead;
   navy #091325 panel radius 18 pad 30/30/32 (FORMULA 12/800 ls 1.2 #7FA8FF,
   formula H2 28 white centre); 3 mini cards gap 18 pad 20/20/22 (H3 17,
   body 14.5/1.65, NO icons); centred note 15px with average order value
   calculator link.
3. Worked example (white, no bg rule in live): pill fa-layer-group; div
   table 9 rows (head + 8), cols 34/20/20/20, navy head radius 14 top, body
   rows pad 15/20 border #E6EBF3, alternating white/#F7F9FC (conversion,
   AOV, contribution-margin and verdict rows pale), last row radius 14
   bottom; values NO currency symbols in control; verdict Baseline / Worse,
   despite higher AOV / Better, despite lower conversion plain grey 15/400
   #5D6675; disclaimer caption.
4. Levers (white): pill fa-layer-group "The three levers" with FOUR icon
   cards (anomaly reproduced exactly) gap 26 pad 30/26 (solid tiles
   fa-truck-fast/fa-layer-group/fa-arrow-up-right-dots/fa-cart-plus, H3 19,
   blue circle-check bullets 16/1.6, 4 bullets each — 4th is takeaway, same
   check icon in control); closing note 15.5px.
5. Context #F7F9FC: pill fa-layer-group "Context"; text 52% LEFT (body
   16.5/1.8, 5 green fa-circle-check #0D9668, closing 15.5/1.75 grey) /
   image 43% RIGHT 4/3 + caption.
6. Mistakes (white): pill fa-triangle-exclamation; 3 icon cards gap 22
   pad 26/24/28 (fa-tags/fa-eye-slash/fa-globe, body 15.5/1.7); closing
   note 15px.
7. Related terms (white): pill fa-signs-post; 6 term cards gap 18
   pad 18/18/20 (H3 17, body 14.5/1.65, NO icons); ROAS only title-linked +
   "Full definition →" 13.5/700; outline button The full glossary
   (margin-top 30).
8. FAQ 8 (white): pill fa-circle-question "Questions", H2 "Average order
   value FAQs"; Q7 links ROAS + discount and profit calculator, Q8 links
   conversion work + free audit (DOM-proved, matches walkthrough). Width
   70%/880 (806.4 @1440, 342 @390), answers 15.5/1.72 (inline !important
   confirmed).
9. Related resources (white): pill fa-forward "Keep reading"; 3 image
   cards gap 24 pad 18/18/24, image 16/10 radius 12, label 12/800 ls 1
   #0B5BF4 (CHECKLIST/TEMPLATE/DEFINITION as H3), title H3 18 linked,
   body 14.5/1.6; outline button All guides → /guides/.
10. Final CTA gradient (element 1fe2a72 contains CTA H2, 125deg
    #0B5BF4→#0A44C4, radius 28, pad 72/56): H2 white 44 centre, lead
    #CFE0FE max 640; buttons Get your free eCommerce audit →
    /ecommerce-audit/ (fa-calendar-days), See our CRO services →
    /conversion-rate-optimization/ (arrow after text). Section 90/100.

Inline CSS image rules: hero max-width 860 aspect 16/9 cover (4/3 <=767),
context 4/3 (16/10 <=767), related 16/10. Eyebrows all pill chips; H2s 44
centre except formula H2. 0 real tables. "desktop" 2x outside data-settings
= FAQ Q6 in body + its JSON-LD duplicate (real copy, kept). /contact/,
/free-ecommerce-audit/, /book-a-strategy-call/, /how-we-work/,
/ecommerce-growth-assessment/ all 0x in main. Parent brief facts all
confirmed; no corrections needed except hero image is max-860 centred
(brief "wide image"), proved from inline CSS.

## Images (5 slots, 5 unique: 5 reuses viewed, 0 new)
- Hero: gls-aov.webp (calculator/glasses/folders desk, viewed previously)
- Context: usa-channel-store.webp (miniature cart beside laptop, viewed;
  exact alt match from USA page)
- Related CHECKLIST: crg-checkout.webp (hands/card, laptop checkout form,
  viewed)
- Related TEMPLATE: tlm-dashboard.webp (laptop performance dashboard,
  viewed)
- Related DEFINITION: tbr-roas.webp (charts/calculator desk)
Alts verbatim from control.

## Variant verdict
Walkthrough is a paraphrased summary: verdict.py 8 quoted strings >=40
chars, 1 IN control (CTA H2), 7 OUT (all summary narration), 0 in REST.
No wholesale verdict drawable from quotes. Walkthrough structure/links/
FAQ-link claims all matched control this time. Built from control throughout.

## Verification
npm run build exit 0. verify.py PASS all checks: copy 176/176, links 13/13
unique (21/21 anchors), table 9 rows with exact shading, term cards 6,
formula panels 1, FAQ 8/8 opened 806.4px @1440 / 342 @390 answers 15.5px,
CTA gradient/radius/padding/H2 computed, eyebrow pill, all 10 section
paddings/backgrounds, H1 44 left / 28 @390, definition panel/label,
breadcrumb exact, images 5/5 naturalWidth, hero img col 860, context text
left of image, overflow 0 @1440/@390, literal escapes 0 in built HTML,
Glossary ACoS regression clean (CTA gradient, 0 glaov classes).

## Known gaps
Reuse images are matching stand-ins with small invented on-screen
text/figures; FAQ <button> vs live H3, no aria-label; levers/mistakes
closing-note top margin 24px by family pattern (no live margin rule);
white sections explicit #fff in clone where live has no background rule.
