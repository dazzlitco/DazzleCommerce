# eCommerce KPI Dashboard Template — extraction (153/177, run 4 page 2)

Route: `app/resources/templates/ecommerce-kpi-dashboard-template/page.tsx`, CSS `.tplkpi-*`
(grep-verified free, 0 hits before build; block immediately before `/* Footer */`,
mirrored from `.tplcal-*` with values re-proven in post-1988.css).
Live ids kept: `#tplkpi-hero/why/contents/structure/howto/mistakes/download/faqs/related`.

## Control
- `live-kpi.html` plain URL HTTP 200, 391,927 bytes; `live-rest.json` 139,852 bytes;
  `control-text.txt` 200 nodes (199 copy nodes + `<main>` artefact).
- Title "eCommerce KPI Dashboard Template (XLSX) | Dazzle Commerce"; meta desc + data1
  "Less than a minute" confirmed. 0 real tables, rsaquo 3×, "desktop" 0 outside
  data-settings, /contact/ 0× in main — all parent facts confirmed.
- Unique hrefs in `<main>`: 11; total anchors 17. 0 external. XLSX href verbatim ×2:
  `/wp-content/uploads/2026/09/dazzle-ecommerce-kpi-dashboard-template.xlsx`.
- Live anomaly reproduced verbatim: "eight inputs/figures" but only seven named
  (hero caption, Monthly card, FAQ Q1 list).
- FAQ 8 from JSON-LD + DOM; only Q8 links (`/ecommerce-management/`, `/ecommerce-audit/`,
  DOM-proved; JSON-LD answer carries no `<a>`).

## Structure proved in LiteSpeed (post-1988.css)
1. Hero stacked #F7F9FC 40/70 (bd90d3b), breadcrumb, pills Template → `/resources/templates/`,
   Reporting → `/ecommerce-management/`, H1 45 left, intro, 4-col meta card, Download XLSX +
   `#tplkpi-contents` buttons, max-860 hero image 16/9 + caption.
2. Why pale #F7F9FC: centred pill "Why this one" (fa-award) + H2 + lead; image 43% LEFT
   (398c697) + caption / text 52% right, 5 green ticks (#0D9668 fc49ada), closing line.
   Walkthrough "text left / image right" was WRONG.
3. Contents white: pill "What is inside" (fa-layer-group) + H2 "Four tabs" + lead; 4 tab
   cards 3-col gap 22, solid blue tiles (view-framed), blue checks; icons circle-info /
   calendar / diagram-project / book. No footer line on this page.
4. Structure pale #F7F9FC (a928913): pill "The structure" (fa-diagram-project) + H2 + lead;
   div table 3 cols 34/30/30 × 16 rows, navy head (#091325 cef550e), rows alternate
   white/#F7F9FC ending white; middle cell plain centred text — walkthrough "pill badges"
   was WRONG (no badge markup in control). Footnote.
5. How white: pill "How to use it" + H2 + lead; 4 habit cards 4-col gap 26 (33f1b03),
   padding 30/26, fa-1..fa-4 icon heads, blue checks; closing note.
6. Mistakes white: pill "Common mistakes" (fa-triangle-exclamation) + H2 + lead; 3 cards
   (chart-pie / box-open / receipt); closing line with blog link.
7. Download pale section (d9e9f32 #F7F9FC): #EFF4FD panel, border-left 4px #0B5BF4,
   radius 4/20/20/4, plain DOWNLOAD eyebrow, H2 26 left, 4-col meta, download button, note.
8. FAQ 8 white: pill Questions (fa-circle-question) + H2 + lead; answers 15.5px/1.72
   (inline !important), width 70%/880px.
9. Related white: pill "Keep reading" (fa-forward) + H2 + lead; 3 image cards
   (INSIGHT/CHECKLIST/TEMPLATE) + All guides → `/guides/`.
10. Final CTA gradient (ff3881c contains CTA H2, linear-gradient(125deg,#0B5BF4,#0A44C4),
    radius 28, pad 72/56): "Get your free eCommerce audit" (fa-calendar-days) →
    `/ecommerce-audit/`, "See eCommerce management" → `/ecommerce-management/`.

Inline CSS: hero image max-860 16/9 (4/3 ≤767), why image 4/3 (16/10 ≤767), related
16/10, FAQ 15.5px/1.72 !important max-width 70ch, n-accordion 70%/880px.

## Images: 5/5 reuses, 0 new (all viewed)
- Hero `tlm-dashboard.webp` (laptop dashboard; sofa background, not clean desk)
- Why `tnr-charts.webp` (overhead charts/tablet, not team in office)
- Related `tbr-roas.webp` (monitor spreadsheet + calculator), `crg-checkout.webp`
  (checkout form + card), `chkx-howto.webp` (writing notes beside laptop)
Alts verbatim from control. No image upload needed.

## Verification (build exit 0, verify.py FAILS: none)
Copy 199/199 entity-aware; links 11/11 unique, anchors 17/17; tab 4 / habit 4 /
mistake 3 / table rows 16 / related 3; FAQ 8/8 opened, width 806.4 @1440 / 342 @390,
answers 15.5px; CTA gradient/radius 28/pad 72/56/H2 white 44 centre; eyebrow pill;
all 10 section paddings/backgrounds; H1 45 left; hero pill; meta label; solid blue
icon tiles; green why ticks vs blue tab/habit ticks; navy table head + exact shading;
download panel; hero img 860; images 5/5 loaded; overflow 0 @1440/@390; literal
`\u2014`/`\u2019` 0; Content Calendar regression clean (CTA gradient, 0 tplkpi classes).

Variant verdict: walkthrough paraphrased; 3 quoted fragments ≥40 chars, 3 IN / 0 OUT
entity-aware — no wholesale verdict drawable, counts unchanged. Walkthrough errors
corrected from control: why sides, table pill badges.

Defect caught/fixed: verify.py title assertion carried a transformed sibling title;
corrected and reran clean. Page itself unchanged.

## Known gaps
Reuse stand-in images (scene mismatches above; small invented on-screen text/figures);
FAQ `<button>` vs live H3, no aria-label; FA icons for live custom SVGs; footer-line
spacing family pattern; white sections explicit #fff; XLSX served from live uploads URL
verbatim (migrate at deploy). STATUS.md/RECORD_REGISTER.md/MEMORY/Header/Footer untouched.
