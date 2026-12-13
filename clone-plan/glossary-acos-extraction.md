# Glossary ACoS — extraction (141/177 when pushed, run 2 page 10)

Route: app/resources/glossary/acos/page.tsx (.glacos-* prefix, verified FREE
before CSS work; live ids #glacos-formula/#glacos-breakeven kept as section
ids, no collision with glossary index ids)
Live: https://dazzlecommerce.com/resources/glossary/acos/
Control: live-acos.html (383,516 bytes, HTTP 200) + live-rest.json (128,664).
control-text.txt 185 nodes (0000 artefact + 184 copy); re-extraction identical.

## Structure (11 sections, proven in LiteSpeed post CSS .elementor-1999 + inline CSS)
1. Hero #F7F9FC 40/70 SINGLE-COLUMN stacked (walkthrough two-column wrong):
   breadcrumb Home › Resources › Glossary › ACoS, 2 pill links Definition →
   /resources/glossary/ + Marketplaces → /amazon-agency/ (#EFF4FD, border
   #E6EBF3, 12.5/700 ls .4 #0A4ED4), H1 44px left (no blue accent in control),
   definition panel #EFF4FD border-left 4px #0B5BF4 radius 4/20/20/4 pad 28
   (label 12.5/800 ls 1.1, body 18.5/1.75 #1B2437; 25p/pound in control,
   walkthrough $0.25/$1 variant), support 17.5/1.75 max 820, buttons 12px
   radius pad 17/28 (fa-square-root-variable / arrow-right after text),
   full-width image 16/9 + caption 13 centre.
2. Formula #F7F9FC 100/100: centred pill fa-layer-group + H2 44 + lead;
   navy #091325 panel radius 18 pad 30/30/32 (FORMULA 12/800 ls 1.2 #7FA8FF,
   formula H2 28 white centre); 3 mini cards gap 18 pad 20/20/22 (H3 17,
   body 14.5/1.65, NO icons — walkthrough icon claim wrong); centred note.
3. Worked example (white, no bg rule in live): pill fa-layer-group; div
   table 11 rows, cols 34/30/30, navy head radius 14 top, body rows pad
   15/20 border #E6EBF3, alternating white/#F7F9FC (rows 2,4,6,8,10 pale),
   last row radius 14 bottom; values NO currency symbols in control
   (walkthrough $ variant); verdict Profitable/Loss-making plain grey
   15/400 #5D6675 (walkthrough green/red variant); disclaimer caption.
4. Break-even (white): pill fa-chart-simple "The number that matters";
   navy formula panel; 3 mini cards; centred note (not pale callout).
5. TACoS #F7F9FC: pill fa-chart-simple "The other number"; image 43% 4/3 +
   caption / text 52% (body 16.5/1.8, 5 green fa-circle-check #0D9668,
   closing 15.5/1.75 grey).
6. Reading (white): pill fa-book-open; 4 icon cards gap 26 pad 30/26
   (solid tiles fa-percent/fa-seedling/fa-magnifying-glass-dollar/
   fa-list-check, H3 19, blue circle-check bullets 16/1.6); note 15.5 with
   Amazon listing checklist link.
7. Mistakes (white): pill fa-triangle-exclamation; 3 icon cards gap 22
   pad 26/24/28 (fa-scissors/fa-ruler-horizontal/fa-eye-slash, body
   15.5/1.7); note with read the full article → blog link.
8. Related terms (white): pill fa-signs-post; 6 term cards gap 18
   pad 18/18/20 (H3 17, body 14.5/1.65, NO icons — walkthrough wrong);
   ROAS + Average order value title-linked + "Full definition →" 13.5/700;
   outline button The full glossary (margin-top 30).
9. FAQ 8 (white): pill fa-circle-question "Questions", H2 "ACoS FAQs";
   Q4 link ROAS, Q8 link free eCommerce audit (DOM-proved). Width 70%/880
   (806.4 @1440, 342 @390), answers 15.5/1.72 (inline !important confirmed).
10. Related resources (white): pill fa-forward "Keep reading"; 3 image
    cards gap 24 pad 18/18/24, image 16/10 radius 12, label 12/800 ls 1
    #0B5BF4 (INSIGHT/CHECKLIST/DEFINITION as H3), title H3 18 linked,
    body 14.5/1.6; outline button All guides → /guides/.
11. Final CTA gradient (element f8d8283 contains CTA H2, 125deg
    #0B5BF4→#0A44C4, radius 28, pad 72/56): H2 white 44 centre, lead
    #CFE0FE max 640; buttons Get your free eCommerce audit →
    /ecommerce-audit/ (fa-calendar-days), See our Amazon services →
    /amazon-agency/ (arrow after text). Section 90/100.

Inline CSS image rules: hero 16/9 cover (4/3 <=767), TACoS 4/3 (16/10
<=767), related 16/10. Eyebrows all pill chips; H2s 44 centre except
formula H2s. 0 real tables. "desktop" 0 outside data-settings. /contact/,
/free-ecommerce-audit/, /book-a-strategy-call/, /how-we-work/,
/ecommerce-growth-assessment/ all 0x in main.

## Images (5 slots, 4 unique: 4 reuses viewed, 0 new)
- Hero + related INSIGHT: tpm-acos.webp (laptop analytics dashboard)
- TACoS: international-ecommerce-expansion-marketplace-eu-warehouse.webp
  (warehouse aisle, boxes/pallets)
- Related CHECKLIST: tvv-warehouse.webp (worker, clipboard, cartons)
- Related DEFINITION: tbr-roas.webp (charts/calculator desk)
Alts verbatim from control.

## Variant verdict
Walkthrough is a paraphrased summary: verdict.py 9 quoted strings >=40
chars, 2 IN control (headings), 7 OUT (all summary narration), 0 in REST.
No wholesale verdict drawable from quotes. Direct variant evidence vs
control: definition $0.25/$1 vs 25p/pound; table $ values vs bare numbers;
verdict green/red vs plain grey; hero two-column vs stacked; card icons
claimed where control has none. Built from control throughout.

## Verification
npm run build exit 0. verify.py PASS all checks: copy 184/184, links 12/12
unique (22/22 anchors), table 11 rows with exact shading, term cards 6,
formula panels 2, FAQ 8/8 opened 806.4px @1440 / 342 @390 answers 15.5px,
CTA gradient/radius/padding/H2 computed, eyebrow pill, all 11 section
paddings/backgrounds, H1 44 left / 28 @390, definition panel/label,
breadcrumb exact, images 5/5 naturalWidth, overflow 0 @1440/@390, literal
escapes 0 in built HTML, glossary index regression clean (CTA gradient,
0 glacos classes).

## Known gaps
Reuse images are matching stand-ins with small invented on-screen
text/figures; FAQ <button> vs live H3, no aria-label; reading/mistakes
closing-note top margin 24px by family pattern (no live margin rule);
white sections explicit #fff in clone where live has no background rule.
