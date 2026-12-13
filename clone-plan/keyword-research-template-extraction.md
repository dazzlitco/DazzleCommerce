# Keyword Research Template — extraction / build note

Route `app/resources/templates/keyword-research-template/page.tsx`, prefix `.tplkw-*`
(grep-verified free; block immediately before `/* Footer */`, mirrored from `.tplin-*`
with values re-proven in post-1986.css fetched directly). Live ids kept
(`#tplkw-hero` … `#tplkw-related`). Control: plain served HTML (376,892 bytes) +
WP REST. Re-extracted nodes = 180, identical to parent control-text.txt.

## Structure (9 sections, NO why section — confirmed in control DOM)
1. Hero pale #F7F9FC 40/70 (6622fc9): breadcrumb, pills Template → /resources/templates/,
   eCommerce SEO → /ecommerce-seo/, H1 45 left "Keyword Research Template for eCommerce",
   intro, 4-col meta (XLSX / 4 tabs / September 2026 / Free, unrestricted),
   Download the XLSX + See what is inside → #tplkw-contents, hero image max-860 16/9 + caption.
2. Inside pale (a29e55a): pill layer-group "What is inside", H2 "Four tabs, each with one
   job" + intro; 4 tab cards 3-col gap 22 (circle-info/table-list/sitemap/layer-group,
   blue checks 3/4/4/4). No footer line.
3. Structure white (cfb9e8f): pill diagram-project "The structure", H2 "Columns on the
   Keywords tab" + intro; div table 3 cols 34/30/30 × 12 rows, navy head #091325
   (68ece5f), body rows alternate white/#F7F9FC ending white, first col left bold,
   others centre; table note 13px centred.
4. How pale (3f1a40f): pill layer-group "How to use it", H2 "Four passes through the
   workbook" + intro; 4 step cards 4-col gap 26 padding 30/26, fa-1..4 icon tiles +
   blue checks (4 each); footer line 15.5px.
5. Mistakes white (3bf5011): pill triangle-exclamation "Common mistakes", H2 "What goes
   wrong with keyword research" + intro; 3 icon cards (copy/ranking-star/file-circle-xmark);
   footer line 15px.
6. Download pale (b7cae98): #EFF4FD panel (ccc154b) border-left 4px #0B5BF4, radius
   4/20/20/4, plain DOWNLOAD eyebrow, H2 26 left "Keyword Research Template — XLSX",
   4-col meta, download button, note with "tell us" → /contact/ (DOM-proved).
7. FAQ white (1b27451): pill circle-question "Questions", H2 "Keyword research template
   FAQs" + intro; 8 Q&A from JSON-LD + accordion DOM. Q5 "Amazon listing checklist" →
   /resources/checklists/amazon-listing-checklist/ and Q8 "our eCommerce SEO work" →
   /ecommerce-seo/ + "free audit" → /ecommerce-audit/, all DOM-proved.
8. Related white (ae06150): pill forward "Keep reading", H2 "Related resources" + intro;
   3 image cards (labels CHECKLIST/GUIDE/TEMPLATE, img radius 12, 16/10) + All guides → /guides/.
9. Final CTA gradient (7cef470 contains CTA H2; 125deg #0B5BF4→#0A44C4, radius 28,
   pad 72/56; outer e5f3946 90/100 white): H2 "Want the research done properly, once?",
   buttons Get your free eCommerce audit → /ecommerce-audit/ (calendar-days icon),
   See our SEO services → /ecommerce-seo/ (arrow-right), DOM position proved.

XLSX href verbatim `/wp-content/uploads/2026/09/dazzle-keyword-research-template.xlsx` ×2.
Title "Keyword Research Template (Free XLSX) | Dazzle Commerce"; data1 "Less than a minute".
Inline CSS: FAQ answers 15.5px/1.72 !important, n-accordion 70%/880px (88% ≤1024,
100% ≤640), hero img 860/16:9 (4/3 ≤767), related img 16/10.

## Verification (build exit 0, verify.py FAILS: none)
Copy 179/179 (180 nodes minus `<main>` artefact), links 13/13 unique, anchors 18/18,
images 4/4 loaded, FAQ 8/8 opened. Tabs 4 / steps 4 / mistakes 3 / table rows 12 /
download panel 1 / related 3. FAQ width 806.4 @1440, 342 @390, answers 15.5px.
CTA gradient/radius 28/pad 72/56/H2 white 44 centre computed. All 9 section
paddings/backgrounds, eyebrow pill, hero pill, meta label, icon tile, blue ticks,
table shading exact, download panel, overflow 0 @1440/@390, literal `\u2014`/`\u2019` 0,
International Expansion regression gradient intact, no tplkw classes there.

## Images: 4/4 reuses, 0 new (all viewed against control alts)
- `chkx-howto.webp` hero (hand writing checklist beside laptop; same alt mapping as templates index)
- `tba-checklist.webp` related SEO checklist (printed analytics sheets + laptop)
- `gdx-shopseo.webp` related Shopify SEO guide (store owner at orders laptop)
- `tlm-dashboard.webp` related KPI template (dashboard laptop; sofa/dark desk, not clean desk — sibling gap)
No upload needed; sync entries code + records only.

## Variant verdict
Walkthrough is a paraphrased summary with 0 quoted fragments ≥40 chars —
raw IN 0 / OUT 0, clean IN 0 / OUT 0, OUT-in-REST 0. No wholesale verdict
drawable, counts unchanged. Parent facts all confirmed against control
(13 unique hrefs, 0 external, FAQ Q5/Q8 links, CTA buttons, no why section).

## Gaps
Reuse stand-ins (hero checklist sheet vs keyword notes; KPI sofa scene; small invented
on-screen text in related images); FAQ `<button>` vs live H3, no aria-label;
FA icons for live SVGs; XLSX from live uploads URL.
STATUS.md/RECORD_REGISTER.md/MEMORY/Header/Footer untouched. NOT pushed.
