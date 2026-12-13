# PPC Budget Template — extraction / build note

Route `app/resources/templates/ppc-budget-template/page.tsx`, prefix `.tplppb-*`
(grep-verified free, 0 hits before build; block immediately before `/* Footer */`,
mirrored from `.tplml-*` with values re-proven in post-2082.css fetched directly).
Live ids kept (`#tplppb-hero` … `#tplppb-related`; no id on CTA). Control: plain
served HTML (396,905 bytes) + WP REST. Re-extracted nodes = 202, identical to
parent control-text.txt.

## Structure (11 sections)
1. Hero pale #F7F9FC 40/70 (0b70f39): breadcrumb, pills Template →
   /resources/templates/, Paid media → /ecommerce-ppc/, H1 45 left "PPC Budget
   Template", intro, 4-col meta (XLSX / 4 tabs / September 2026 / Free,
   unrestricted), Download the XLSX + See what is inside → #tplppb-contents,
   hero image max-860 16/9 + caption.
2. Why pale (d738c9d): pill award "Why this one", H2 "Nobody decides to
   overspend" + intro; image 43% left 4/3 **+ caption in control** (9847b46,
   13px centred), text 52%, 2 body paras, 5 green ticks #0D9668, closing 15.5 left.
3. Where white (ff724d6): pill globe "Where this sits", H2 "Four paid media
   resources, four jobs" + intro; 4 numbered cards 4-col gap 20, label/title/
   body/footer links (title + footer both linked; card 1 self-link).
4. Inside white (8818cc1): pill layer-group "What is inside", H2 "Four tabs" +
   intro; 4 tab cards 3-col gap 22 (circle-info/gauge-high/calendar/book, blue
   checks 3/4/3/3); footer line 15px.
5. Columns white (3aa37bf): pill layer-group "The calculated columns", H2 "Six
   columns, and what each can tell you" + intro; div table 3 cols 34/30/30 × 7
   rows, navy head #091325 (a1f27f6), body rows alternate white/#F7F9FC ending
   pale (pale rows Variance/Status/Projected variance: bbac658/854d4f5/9aaffcc);
   table note 13px centred.
6. How pale (27faa5f): pill layer-group "How to use it", H2 "Ten minutes a
   week" + intro; 6 numbered step cards 3-col gap 26 (card 3 "calculator" →
   /tools/break-even-roas-calculator/); footer line 15.5px.
7. Wrong white (42d937f): pill layer-group "Getting it wrong", H2 "Six ways
   budget control goes wrong" + intro; 6 icon cards 3-col gap 22
   (calendar-day/clock-rotate-left/arrow-trend-down/chart-simple/snowflake/bolt);
   footer line 15px.
8. Download white (d432e0d): #EFF4FD panel border-left 4px #0B5BF4, radius
   4/20/20/4, plain DOWNLOAD eyebrow, H2 26 left "PPC Budget and Pacing — XLSX",
   4-col meta (XLSX spreadsheet / Read me, Pacing, Annual, Definitions / 188, all
   working / Free, commercial use), download button, note.
9. FAQ white (5e7cb65): pill circle-question "Questions", H2 "PPC budget FAQs"
   + intro; 8 Q&A from JSON-LD + accordion DOM. Q1 two links
   (marketing plan and budget → /resources/templates/ecommerce-marketing-plan-template/,
   PPC budget calculator → /tools/ppc-budget-calculator/), Q8 break-even ACoS →
   /tools/break-even-acos-calculator/, DOM-proved.
10. Related white (658cf0b): pill layer-group "Keep going", H2 "Related
    templates and tools" (no lead in control); 3 image cards
    (TEMPLATE/CHECKLIST/TEMPLATE, img radius 14, 16/10) + All guides → /guides/.
11. Final CTA gradient (f15a6b6 contains CTA H2; 125deg #0B5BF4→#0A44C4, radius
    28, pad 72/56): H2 "Pacing fine and still not profitable?", buttons Request
    the Free Audit → /ecommerce-audit/ (calendar-days icon), See PPC Services →
    /ecommerce-ppc/ (arrow-right), DOM position proved.

XLSX href verbatim `/wp-content/uploads/2026/09/dazzle-ppc-budget-template.xlsx` ×2.
Title "PPC Budget Template: Pacing and Forecast (XLSX)"; data1 "Less than a minute".
Inline CSS: FAQ answers 15.5px/1.72 !important, n-accordion 70%/880px (88% ≤1024,
100% ≤640), hero img 860/16:9 (4/3 ≤767), why 4/3 (16/10 ≤767), related 16/10.

## Verification (build exit 0, verify.py FAILS: none)
Copy 201/201 (202 nodes minus `<main>` artefact), links 15/15 unique, anchors
26/26, images 5/5 loaded, FAQ 8/8 opened. Where 4 / tabs 4 / steps 6 / mistakes
6 / table rows 7 / download panel 1 / related 3. FAQ width 806.4 @1440, 342
@390, answers 15.5px. CTA gradient/radius 28/pad 72/56/H2 white 44 centre
computed. All 11 section paddings/backgrounds, eyebrow pill, hero pill, meta
label, icon tile, green/blue ticks, table shading exact, download panel,
overflow 0 @1440/@390, literal `\u2014`/`\u2019` 0, Marketplace Listing
regression gradient intact, no tplppb classes there.

## Images: 5/5 reuses, 0 new (all viewed against control alts)
- `tpb-template.webp` hero (overhead laptop with paid-media charts on dark cloth;
  templates-index mapping `ecommerce-seo-hero.webp` rejected — angled, not overhead)
- `tbr-roas.webp` why (hand at keyboard, calculator + charts on desk)
- `resx-feed.webp` related shopping (flat lay of products/packaging)
- `tli-roas.webp` related checklist (laptop with blue analytics dashboard)
- `ecommerce-marketing-hero.webp` related marketing plan (team around sticky-note
  board, not meeting table — stand-in)
No upload needed; sync entries code + records only.

## Variant verdict
Walkthrough paraphrased with no quoted fragments ≥40 chars — raw IN 0 / OUT 0,
clean IN 0 / OUT 0, OUT-in-REST 0. No wholesale verdict drawable, counts
unchanged. Parent facts all confirmed (15 unique hrefs, 0 external, FAQ Q1/Q8
links, CTA buttons, download white section). One brief-structure correction:
why image HAS a caption in control (node 0026, widget 9847b46).

## Defects caught/fixed
Verify-side only: title assertion transform artefact (corrected to control
title), duplicate contents padding check (corrected to structure). Page
unchanged. No copy defects.

## Gaps
Reuse stand-ins (related marketing team at sticky-note board vs meeting table;
small invented on-screen text/digits); FAQ `<button>` vs live H3, no aria-label;
FA icons for live SVGs; XLSX from live uploads URL.
STATUS.md/RECORD_REGISTER.md/MEMORY/Header/Footer untouched. NOT pushed.
