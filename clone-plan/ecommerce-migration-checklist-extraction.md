# eCommerce Migration Checklist — extraction notes

Built 2026-12-13 from control (`live-migration-checklist.html`, plain live URL,
454,961 bytes) + `live-rest.json`. Route:
`app/resources/checklists/ecommerce-migration-checklist/page.tsx`, CSS prefix
`.chkmig-*` (verified 0 occurrences before use), block inserted immediately
before `/* Footer */` in `app/globals.css`. Mirrors the Launch Checklist
`.chklaunch-*` block 1:1 where structure matches; every value re-proven in
this page's LiteSpeed CSS + inline custom CSS. NOT pushed (builder task);
parent handles push/records.

## Verification

- `npm run build` exit 0.
- verify.py (control folder): PASS — copy 253/253 control nodes, links 20/20
  unique hrefs exact vs control `<main>`, anchors 29, check cards 42,
  images 6/6 naturalWidth > 0 after full scroll, FAQ 7/7 opened, FAQ list
  806.4px @1440, FAQ answer 15.5px (inline `!important` override), CTA
  computed gradient `linear-gradient(125deg, rgb(11,91,244), rgb(10,68,196))`
  radius 28 padding 72/56, white 44px centre H2, CTA section padding 90/100,
  eyebrow pill computed (#EFF4FD bg, 999px, #0B5BF4, 14px), hero 40/70
  #F7F9FC, before/list/path #F7F9FC, mistakes/sequence/FAQ/related explicit
  white, list 50/40, sticky index top 110px desktop / static @390, div-table
  header navy + even body rows shaded, header cell white 13.5, risk cell
  #1B2437 15/700 left, covers cell #5D6675 centre, divider hairlines 5 ×
  1px #E6EBF3, hero img 860px max-width 16/9 cover, block img 16/9, before
  img 4/3 image-left-of-text, related img 16/10, breadcrumb
  Home › Resources › Checklists › Migration, overflow 0 @1440/@390,
  H1 45/28, H2 44/30, block H2 28/22, literal `\u2014`/`\u2019` 0,
  "desktop" exactly 1× (real copy), Launch Checklist regression clean
  (H2 44, eyebrow pill, 0 chkmig classes).
- Variant verdict: walkthrough is a paraphrased structure summary with no
  quoted copy sentences ≥40 chars (9 narration fragments, 0 in control,
  0 in REST). No variant verdict drawable — same as CRO/Launch. Built from
  control regardless.

## Structure (9 sections)

1. Hero (single column, #F7F9FC 40/70): breadcrumb, pills Checklist →
   /resources/checklists/, Replatforming → /ecommerce-development/, H1 45px
   left, intro, meta strip (42 checks / Across the whole project / September
   2026 / Project lead with developer support), buttons "Go to the checklist"
   → #chkmig-list (fa-list-check), "All checklists" → /resources/checklists/
   (fa-arrow-right AFTER text), hero image max-860 16/9 + caption.
2. Before you start (#F7F9FC): centred pill (fa-flag-checkered) + H2 44 centre
   + lead; image LEFT 43% / text RIGHT 52%; body para + 6 GREEN tick items
   (#0D9668) + left-aligned 15.5px closing line.
3. Checklist (#F7F9FC 50/40): sticky index 26% (top 110 desktop) + content
   66%; six blocks × 7 checks = 42; plain SECTION 0N / 7 checks eyebrow,
   H2 28px left, intro, check cards (fa-regular fa-square); hairline dividers
   between blocks; only §01 carries an image + caption; no callouts.
4. Getting it wrong (white): centred pill (fa-layer-group) + H2 + lead;
   6 icon cards (fa-house, fa-list, fa-eye-slash, fa-calendar,
   fa-plug-circle-xmark, fa-chart-line), solid blue tiles; closing line with
   Kitchenary → /testimonials/kitchenary-review/ and "its case study" →
   /kitchenary-home-kitchen-shopify-usa/.
5. Sequencing (white): centred pill (fa-layer-group) + H2 + lead; 4-col div
   table (Risk | What it covers | If you get it wrong | When to do it),
   4 rows Critical/High/Medium/Recoverable, even body rows shaded; caption
   footnote.
6. Where to go from here (#F7F9FC): centred pill "What next" (fa-forward) +
   H2, NO lead; 4 numbered cards → /guides/comparisons/,
   /resources/checklists/shopify-seo-checklist/,
   /resources/checklists/website-audit-checklist/, /ecommerce-audit/.
7. FAQ (white): centred pill "Questions" (fa-circle-question) + H2
   "Migration FAQs" + lead; 7 Q/A from JSON-LD + accordion DOM, no links in
   answers; Q7 em dash preserved.
8. Related reading (white): centred pill "Keep going" (fa-layer-group) + H2,
   no lead; 3 image cards → /guides/comparisons/shopify-vs-woocommerce/,
   /resources/checklists/shopify-seo-checklist/, /ecommerce-development/;
   "All guides" outline button → /guides/ (arrow-right icon, margin-top 30px).
9. Final CTA: gradient panel (element 6233320 contains the CTA H2),
   H2 "Planning a replatform, or recovering from one?", buttons
   "Request the Free Audit" → /ecommerce-audit/ (fa-calendar-days),
   "Book a Strategy Call" → /book-a-strategy-call/ (fa-arrow-right after).

## Corrections to brief / walkthrough

- Hero is SINGLE-column, not two-column (walkthrough wrong).
- Hero standalone line is a 13px centred grey CAPTION, not a blue-left-border
  callout (walkthrough wrong).
- Before ticks are GREEN #0D9668, not blue (walkthrough wrong).
- §01 standalone line is the image CAPTION, not a bold line (walkthrough
  wrong).
- CTA is a GRADIENT, not solid bright-blue (parent proof confirmed in
  LiteSpeed: linear-gradient(125deg,#0B5BF4,#0A44C4), radius 28, 72/56).
- "desktop" 1× outside data-settings is REAL copy (§06 check 5), not stray.
- Hero button 2 and CTA button 2 both carry fa-arrow-right AFTER the text
  (Launch equivalents have no icon).
- Path section has NO lead paragraph (Launch has one).
- Before section closing line is left-aligned 15.5px (new
  `.chkmig-before-closing` class; Launch has no equivalent).
- Eyebrow icons proved per widget: before fa-flag-checkered, mistakes +
  sequencing + related fa-layer-group, path fa-forward, FAQ
  fa-circle-question (do not copy Launch icons blindly).
- Parent facts all confirmed: title (no "| Dazzle Commerce"), meta desc,
  data1 "Less than a minute", 0 real tables, rsaquo 3×, /contact/ 0×,
  /book-a-strategy-call/ 1× (CTA), FAQ 7, 20 unique hrefs, 6 images,
  hero pills, meta strip, 6×7=42 checks.

## Images — 6 reuses, 0 new (all candidates viewed against control alts)

1. Hero: live b2b-insight-cro-1024x682 "Rows of open cardboard boxes ready
   for packing" → `/images/trk-packing.webp` (open boxes + laptop + clipboard
   checklist). OG image points at live b2b-insight-cro.jpg per metadata
   convention.
2. Before: live dzph-9pwlezargc "Comparing a printed report against a laptop"
   → `/images/gdx-all.webp` (printed Q3 report beside laptop; invented Q3
   figures — established reuse).
3. §01: live intl-local-1024x658, alt "Laptop showing a world map while
   planning localised store experiences" → `/images/international-ecommerce-expansion-localization.webp`
   (cork world map with blue pins). KNOWN ALT-VS-FILE TRAP: live file itself
   is a cork map, alt does not match file (proved 2026-11-23). Clone keeps
   the CONTROL alt same-to-same; International Expansion clone corrected its
   alt — parent/Alif call if this one should too.
4. Related 1: live dzph-rqmwnkrlvuw "Working on a laptop beside a cup of
   coffee" → `/images/tli-roas.webp` (laptop dashboard + coffee).
5. Related 2: live chk-seo-hero "Performance charts open on a laptop during
   an eCommerce SEO audit" → `/images/tba-checklist.webp` (laptop charts +
   printed sheets; small invented figures).
6. Related 3: live ecommerce-development-hero "Developer editing code on a
   laptop screen" → `/images/ecommerce-development-hero.webp` (code editor;
   invented/garbled code text).

## Known gaps

- Reuse stand-in images with small invented on-screen text/digits (gdx-all
  Q3 figures, tba-checklist dashboard figures, development-hero code).
- §01 alt-vs-file mismatch kept same-to-same (see above) — flagged.
- FAQ questions render as `<button>` vs live H3; no aria-label (family gap).
- Closing-line margin-top 24px is the family pattern; live widget carries no
  explicit margin rule (same as siblings).
