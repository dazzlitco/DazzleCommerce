# Marketplace Listing Template — extraction / build note

Route `app/resources/templates/marketplace-listing-template/page.tsx`, prefix `.tplml-*`
(grep-verified free; block immediately before `/* Footer */`, mirrored from `.tplem-*`
with values re-proven in post-2093.css fetched directly). Live ids kept
(`#tplml-hero` … `#tplml-related`). Control: plain served HTML (400,252 bytes) +
WP REST. Re-extracted nodes = 203, identical to parent control-text.txt.

## Structure (11 sections)
1. Hero pale #F7F9FC 40/70 (1854fc5): breadcrumb, pills Template → /resources/templates/,
   Marketplaces → /marketplace-management-marketing/, H1 45 left "Marketplace Listing
   Template", intro, 4-col meta (XLSX / 4 tabs / September 2026 / Free, unrestricted),
   Download the XLSX + See what is inside → #tplml-contents, hero image max-860 16/9 + caption.
2. Why pale (136c372): pill award "Why this one", H2 "The limits are invisible until you
   have already broken them" + intro; image 43% left 4/3 **no caption in control**
   (walkthrough caption claim rejected), text 52%, 3 body paras, 5 green ticks #0D9668,
   closing line 15.5 left.
3. Where white (b8ed4ca): pill globe "Where this sits", H2 "Write it here, check it
   there" + intro; 4 numbered cards 4-col gap 20 (36ced56), label/title/body/footer
   links (title + footer both linked; card 3 → /blog/marketplace-expansion-checklist/).
4. Fields white (7508d1b): pill layer-group "The fields", H2 "What each one is actually
   for" + intro; div table 3 cols 34/30/30 × 9 rows, navy head #091325, body rows
   alternate white/#F7F9FC ending pale (pale rows Bullet 1/3/5 + Backend keywords:
   ab787f2/2e061e6/9556cfb/6a01960); table note 13px centred (61eb9e5).
5. Inside white (f232111): pill layer-group "What is inside", H2 "Four tabs" + intro;
   4 tab cards 3-col gap 22 (ac28f07; circle-info/table-list/ruler/pen-nib, blue checks
   4/4/3/3); footer line 15px (17ad86f).
6. How pale (e9a2197): pill layer-group "How to use it", H2 "One listing, properly" +
   intro; 6 numbered step cards 3-col gap 26 (3d94264); footer line 15.5px (9cb8c02).
7. Wrong white (0498f1d): pill layer-group "Getting it wrong", H2 "Six ways listings
   quietly underperform" + intro; 6 icon cards 3-col gap 22 (9c54ac1;
   clone/file-import/scissors/repeat/list/bullhorn; "desktop" real copy reproduced);
   footer line 15px (1fa0e99).
8. Download white (4ca42d6): #EFF4FD panel border-left 4px #0B5BF4, radius 4/20/20/4,
   plain DOWNLOAD eyebrow, H2 26 left "Marketplace Listing Sheet — XLSX", 4-col meta
   (XLSX spreadsheet / Read me, Listings, Limits, Writing / 287, all working / Free,
   commercial use), download button, note.
9. FAQ white (dc6b74a): pill circle-question "Questions", H2 "Marketplace listing FAQs"
   + intro; 8 Q&A from JSON-LD + accordion DOM. Q3 "checklist" →
   /resources/checklists/amazon-listing-checklist/, DOM-proved.
10. Related white (c66cb30): pill layer-group "Keep going", H2 "Related checklists and
    templates" (no lead in control); 3 image cards (CHECKLIST/TEMPLATE/SERVICE, img
    radius 14, 16/10) + All guides → /guides/.
11. Final CTA gradient (4b51fb7 contains CTA H2; 125deg #0B5BF4→#0A44C4, radius 28,
    pad 72/56): H2 "A catalogue of listings and no time to rewrite them?", buttons See
    Marketplace Management → /marketplace-management-marketing/ (calendar-days icon),
    Request the Free Audit → /ecommerce-audit/ (arrow-right), DOM position proved
    (walkthrough /contact/ variant rejected).

XLSX href verbatim `/wp-content/uploads/2026/09/dazzle-marketplace-listing-template.xlsx` ×2.
Title "Marketplace Listing Template (XLSX, free)"; data1 "Less than a minute".
Inline CSS: FAQ answers 15.5px/1.72 !important, n-accordion 70%/880px (88% ≤1024,
100% ≤640), hero img 860/16:9 (4/3 ≤767), why 4/3 (16/10 ≤767), related 16/10.

## Verification (build exit 0, verify.py FAILS: none)
Copy 202/202 (203 nodes minus `<main>` artefact), links 12/12 unique, anchors 23/23,
images 5/5 loaded, FAQ 8/8 opened. Where 4 / tabs 4 / steps 6 / mistakes 6 / table
rows 9 / download panel 1 / related 3. FAQ width 806.4 @1440, 342 @390, answers
15.5px. CTA gradient/radius 28/pad 72/56/H2 white 44 centre computed. All 11 section
paddings/backgrounds, eyebrow pill, hero pill, meta label, icon tile, green/blue ticks,
table shading exact, download panel, overflow 0 @1440/@390, literal `\u2014`/`\u2019` 0,
Keyword Research regression gradient intact, no tplml classes there.

## Images: 5/5 reuses, 0 new (all viewed against control alts)
- `gdx-mkt.webp` hero (warehouse team packing marketplace orders at dispatch station)
- `tvv-warehouse.webp` why (worker with clipboard beside packed cartons)
- `alibaba-tile-custom.webp` related checklist (labelled shipping box, invented label text)
- `tpd-template.webp` related template (notepad + pens flat lay, plus stamp)
- `resx-feed.webp` related service (flat lay of products/packaging)
No upload needed; sync entries code + records only.

## Variant verdict
Walkthrough paraphrased; 2 quoted fragments ≥40 chars — raw IN 2 / OUT 0, clean
IN 2 / OUT 0, OUT-in-REST 0. No wholesale verdict drawable, counts unchanged.
Variant hrefs corrected from control: XLSX name (dazzle- prefix), anchor
#tplml-contents, expansion slug /blog/…, CTA /ecommerce-audit/. Parent facts all
confirmed (12 unique hrefs, 0 external, FAQ Q3 link, CTA buttons, why no caption —
brief structure note corrected on that one point).

## Gaps
Reuse stand-ins (hero brand signage/invented text; related box label text; notepad
stamp extra); FAQ `<button>` vs live H3, no aria-label; FA icons for live SVGs;
XLSX from live uploads URL.
STATUS.md/RECORD_REGISTER.md/MEMORY/Header/Footer untouched. NOT pushed.
