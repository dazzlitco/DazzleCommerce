# Amazon Agency — extraction note (Batch 3 page 08 of 177)

Route: `/amazon-agency/` — NEW route, built fresh. Live page id 1214.
Live HTML fetched 2026-12-01 ~19:40 PST (`~/workspace/amazon/live-amz.html`, 492,734 bytes).
Live CSS: `post-1214.css` (404,654 bytes) + `css-9.css` (4,078 bytes).
Walkthrough: browser task, 2026-12-01 19:35–19:39 PST, cloud Environment 1,
title "Amazon Agency | Account & Marketplace Management | Dazzle".

## (a) Page shape — MARKETPLACE page, NOT the store-platform template

15 sections + CTA (16 `<section>` blocks incl. hero): hero, Problem (12 cards),
Services (8), Operations (BULLET LIST in one white card), Catalog (4 sub-cards),
Organic (bullet list card), Paid (bullet list card), Creative (8 tiles + bullets
card), Conversion (NAVY, journey chips + 4 sub-cards), Health (bullet list card),
How It Works (6 steps), Fit (navy band + 8 div rows), Why Us (8 cards), Proof
(3 cases, NO images), FAQ (8), final CTA. 1 H1, 15 H2s (14 sections + CTA),
66 H3s, 37 H4s, 29 H6s. 0 `<table>` in main and whole HTML.

## (b) CSS-proven sizes (from post-1214.css, element-id rules)

- H1 53px/800/1.1/-1.8px #091325, text-align start (widget e5dbe67; steps 40/32).
- H2 44px/800/1.15/-1px #091325, centered (steps 36/30).
- Section lead 17px/1.7 #5D6675 centered; hero lead 19px/1.68 #5D6675, max-width 660, left.
- Hero: flat #F7F9FC, padding 86/90; grid 55%/40% gap 52; image radius 20,
  shadow `0 18px 44px -12px rgb(9 19 37/.22)`; 2×2 stat grid overlapping image
  bottom (margin-top -42px, padding 0 10px; white cards radius 14; 33px SOLID
  BLUE tiles, 23px blue values, 12.5px labels).
- Content sections 100px (72/56); navy Conversion 84/88; CTA wrapper 90/100.
- Pills: pale chip #EFF4FD, icon 15px blue + H6 DM Sans 14px/700 #0B5BF4.
  ALL 14 section pills use fa-star. Hero pill = same chip with the Amazon brand
  mark (fa-brands fa-amazon) + H6 "Amazon Agency", left-aligned.
- Problem cards: white, border 1px #E6EBF3, radius 22, padding 32/32; icon-box
  gap 22px; tile 56px SOLID ORANGE #F97316 / pale #FFF1E7, 26px icon; H3 21px/800;
  body DM Sans 16px/1.65 #5D6675. Grid 4 cols, gap 26.
- Service cards: white, radius 22, padding 26/24, gap 10; number H6 DM Sans
  13px/800/1px #0B5BF4; 46px SOLID BLUE tile (20px icon); H3 18px/800 #091325;
  body 15px/1.6 #5D6675. Grid 4 cols, gap 24.
- Bullet-list sections (§3/§5/§6/§9): ONE white card (radius 22, padding 34/34,
  border #E6EBF3) holding a 3-col grid (gap 26) of 3 icon-list widgets, 3 items
  each. Check icon fa-circle-check 19px BLUE #0B5BF4; text DM Sans 16px/1.6
  #5D6675; item gap 13px. (Plain lists were NOT the structure — it is a card +
  grid; verified from DOM + CSS.)
- Catalog sub-cards: white, radius 22, padding 30/26, gap 14; 46px blue tile;
  H3 19px/800; same blue-check lists. Grid 4 cols, gap 26.
- Creative tiles: pale #EFF4FD, DASHED 2px border #C7D9F8, radius 14,
  min-height 168px, padding 18/16, centered, gap 7px; fa-image icon 22px
  #7FA8F0 (view default, no tile bg); H4 DM Sans 14px/700 #0B5BF4; Search line
  DM Sans 12px/1.5 #5B7CB8 ("Search: <strong>…</strong>"). Grid 4 cols, gap 22.
  Bullets below in a white card (34/34) with a 2-col grid (gap 26) of 2 lists
  × 4 items. Same blue-check style.
- Conversion (navy #091325): H2 white, lead #A9B5C8; stage chips = pill
  radius 999, bg rgba(255,255,255,.07), border 1px rgba(255,255,255,.16),
  padding 14/22, DM Sans 15px/700 white; arrows fa-arrow-right 15px #5D9BFF.
  Sub-cards: bg rgba(255,255,255,.05), border 1px rgba(255,255,255,.13),
  radius 22, padding 26/24, gap 12; H3 18px white; bullets DM Sans 16px/1.6
  #B8C3D4 with #5D9BFF checks. Grid 4 cols, gap 24, margin-top 40.
- Steps: white cards, radius 22, padding 32/26, gap 9; number badge 46px blue
  (radius 13, shadow `0 10px 26px -6px rgb(11 91 244/.42)`, 17px white H6,
  margin-bottom 8px); H3 19px; body 15px/1.62. Grid 3 cols, gap 26.
- Fit: navy band (radius 14 14 0 0, padding 16/26) with H4s "B" (42% col) and
  "u" (56% col), DM Sans 14px/700/1.4/0.4px white — VERBATIM live quirk, kept.
  8 div rows: border 1px #E6EBF3 (top 0), padding 18/26, alternating
  white/#F7F9FC, last row radius 0 0 14 14; H4 16px/800 #091325 (42% col);
  body 15.5px/1.6 #5D6675 (56% col).
- Why Us cards: white, radius 22, padding 26/24, gap 12; CardHead (46px blue
  tile + H3 18px); body 15px/1.6. Grid 4 cols, gap 24.
- Case cards: white, radius 22, padding 30/28, gap 14; H3 name 21px/800 navy
  (plain H3, NOT a link); market line 14.5px/1.55 #6B7280; fa-image icon 22px
  #7FA8F0 centered; gallery H4 DM Sans 14px/700 #0B5BF4 centered; Search line
  12px/1.5 #5B7CB8 centered; labels DM Sans 11.5px/800/1.3/1.1px #0B5BF4
  UPPERCASE; body 15px/1.6; metrics grid 3 cols gap 14 (padding-top 18):
  value 26px/800 #0D9668 centered, label 12.5px #6B7280 centered.
  Grid 3 cols, gap 26.
- FAQ: 70%/max-width 880px centered (live `dz-site-fixes-inline-css` rule),
  rotateIcon accordion.
- CTA panel: gradient `linear-gradient(125deg,#0B5BF4,#0A44C4)`, radius 28,
  padding 72/72, H2 white, lead #CFE0FE max-width 640.
- Media steps: ≤1024 — sections 72, hero 72, hero-grid 1fr, H1 40, H2 36,
  4-col grids → 2 cols, cases → 1 col, tiles → 2 cols, compare → 1fr,
  FAQ 88%, cards 26/24; ≤767 — sections 56, hero 56, H1 32, lead 18,
  hero-stats margin-top -30, H2 30, lead 16, grids → 1 col, journey vertical
  with arrows rotated 90°, FAQ 100%.

## (c) Metadata (from served HTML)

- Title: "Amazon Agency | Account & Marketplace Management | Dazzle"
- Description: "Amazon agency for account management, catalog, listing
  optimization, Amazon SEO, advertising, A+ content and marketplace growth.
  One team, one number."
- Canonical https://dazzlecommerce.com/amazon-agency/
- modifiedTime 2026-09-04T08:34:15-05:00; NO og:image; twitter
  "Time to read" / "Less than a minute".

## (d) Claim-by-claim resolutions (served HTML = control)

1. §1 intro tail: "…Most accounts we audit have three or four **of them running
   at once**." — RESOLVED from control.
2. §2 intro tail: "…advertising **performance is downstream of listing quality,
   and listing quality is downstream of catalog hygiene**." — RESOLVED.
3. §10 closing tail: "…Fixing advertising on a broken catalog is **the most
   common expensive mistake in this channel**." — RESOLVED.
4. §11 "Launch on Amazon" tail: "…variation structure and **a launch plan**."
   — RESOLVED.
5. CTA paragraph tail: "…and **tell you which two things to fix first —
   whether or not you hire us**." — RESOLVED. (Walkthrough's "give you the fix
   order in one call" is variant copy — OUT.)
6. Footer intro tail: "…helping online brands and marketplace sellers **grow
   revenue across Shopify, Amazon, WooCommerce, Walmart, TikTok Shop, eBay and
   Etsy**." — the LONG version, IN ×1; "grow profitably" 0×. Shared Footer
   already carries it; NOT changed.
7. Hero pill: walkthrough said NO pill — WRONG. Control HAS the pill chip
   (container 70551f8, bg #EFF4FD, Amazon brand icon 15px blue + H6 "Amazon
   Agency" DM Sans 14/700 blue, left-aligned). Built as the pill.
8. Hero audit button → /contact/ (×2 in main: hero + CTA), NOT
   /ecommerce-audit/. "See pricing" → /pricing/ (hero), "See pricing and
   packages" → /pricing/ (CTA). All verified by anchor greps.
9. §2 service-card title links (all 8 verified): 01 → /ecommerce-management/
   (1×), 02 NO link (plain H3, 1×), 03 → /ecommerce-seo/ (1×), 04 NO link
   (1×), 05 → /ecommerce-creative-content/ (1×) with in-text "Listing imagery"
   → /ecommerce-product-photography/ (1×), 06 → /conversion-rate-optimization/
   (1×), 07 NO link (1×), 08 → /ecommerce-marketing/ (1×). Walkthrough's
   statuses all IN.
10. §7 tiles: each = fa-image icon (view default, 22px #7FA8F0) + H4 + "Search:"
    text line; 0 `<img>` in the creative section. NO images invented.
    11 "Search:" lines total on the page (8 tiles + 3 cases).
11. §11 "B" and "u" H4s: IN control (widgets 8a249f6 / 0248ea6, DM Sans
    14px/700/1.4/0.4px, white) on a navy band (container 6970c8d, bg #091325,
    radius 14 14 0 0, padding 16/26). Built verbatim — they are live content,
    not a browser artefact.
12. §13 cases: 0 `<img>` in the proof section — the walkthrough's "DO carry
    images in the page structure" is WRONG. Cards carry a fa-image icon
    (22px #7FA8F0), gallery H4 + "Search:" line, no photos. NO case images
    generated. Case names Nutriblend / Cadence Audio / Kitchenary are plain
    `<h3>` (1× each), NOT links (0 linked). Labels CHALLENGE / SERVICES /
    STRATEGY / RESULT (3× each), RESULT singular, EXECUTION 0×. No navy
    link rule needed.
13. §8 stage H4s: Visibility / Listing / Product engagement / Purchase (1×
    each), with 3 fa-arrow-right icons (#5D9BFF) between them. §8 IS navy
    (#091325, container c6864ea, 84/88) — the walkthrough's "NOT navy" is
    WRONG. Built navy like the store pages.
14. H1 53px CSS-proven (widget e5dbe67; steps 40/32). Title + modifiedTime
    verified (§(c)).
15. Header CTA: `calendly.com/dazzlecommerce/30min` ×1 IN; `/strategy-call`
    ×3 are all `/book-a-strategy-call/` footer links. Shared Header NOT changed.
16. Section backgrounds (motion-effects-layer): hero #F7F9FC; §1 white;
    §2 #F7F9FC; §3 #F7F9FC (two adjacent pale sections, confirmed); §4 white;
    §5 #F7F9FC; §6 white; §7 #F7F9FC; §8 #091325 NAVY; §9 white; §10 #F7F9FC;
    §11 white; §12 #F7F9FC; §13 white; §14 FAQ white; CTA wrapper white.
17. Icon map (live's own classes): section pills ALL fa-star; Problem cards
    chart-line, magnifying-glass, images, boxes-stacked, triangle-exclamation,
    box-open, user-secret, bullseye, star-half-stroke, shop, chart-pie,
    users-slash; Services gears, boxes-stacked, magnifying-glass-chart,
    rectangle-ad, camera, arrow-up-right-dots, shop, chart-column; Catalog
    sub-cards magnifying-glass, align-left, sitemap, wand-magic-sparkles;
    Why Us store, layer-group, chart-line, filter, images, arrows-rotate,
    file-invoice, globe; hero stats bullseye, seedling, chart-line,
    magnifying-glass. Framed rules: Problem = solid orange #F97316 / pale
    #FFF1E7; all others solid blue #0B5BF4 / pale #EFF4FD. §7 tiles + §13 case
    icons are view-default #7FA8F0 (no tile). §8 arrows #5D9BFF.
18. Links in main: 21/14 (live) = 21/14 (built), 0 external in main.
    Whole page: live 311/108 vs built 306/104 — diff is only absolute-vs-
    relative URL formatting in shared header/footer + live-only WordPress
    chrome (wp-json, xmlrpc, feeds, gmpg) + clone's /_next assets and fonts
    preconnects. 0 hotlinks (no wp-content in built).

## (e) Walkthrough-vs-control differences (evidence for the parent's variant verdict)

Control copy differs from the walkthrough in: hero pill (exists in control);
§1 card 1 "slipping underneath it", card 2 "paid spend is carrying
everything", card 3 "in the review section", card 4 "reverting to old
content", card 5 "when the notification arrived", card 8 "opened in a year";
§3 intro 3-sentence version ("compounds or leaks", "least visible thing…",
"searching for Amazon seller account management services…"); §4 intro "cap
organic rank and waste ad spend before anyone touches a campaign"; §5 intro
"TACOS quietly climbs while ACOS looks fine" + "Working as an Amazon SEO
agency is mostly indexing and relevance work…"; §5 closing "Our web-search
methodology sits on the eCommerce SEO page"; §6 intro long version (previous
Amazon advertising agency, programmatic, Amazon DSP agency); §7 intro "in the
order we usually produce them" / "move conversion rate most"; §8 intro "Three
transitions, each with its own levers" + navy (walkthrough said not navy);
§8 closing "a suspension risk dressed as a growth tactic"; §9 intro extra
paragraph (FBA agency / brand protection agency) + "a metric nobody was
watching"; §10 intro "rarely where the last agency said it was"; §10 steps
"You keep the document either way" / "with real fees, returns and COGS in
it" / "the sequence work will run in" / "more ASINs, more marketplaces, or
both"; §12 intro "before you appoint us or any other Amazon marketing
agency"; §12 cards "We treat them that way" / "in the same week" / "That is
the whole point" / "finds problems late"; §13 Cadence RESULT "up from 2.6x to
4.2x on unchanged targeting", Kitchenary RESULT "redeployed into Sponsored
Brands on the top ten ASINs", Kitchenary CHALLENGE "with no sales in twelve
months"; §13 case images (none in control); CTA lead tail (control: "tell you
which two things to fix first — whether or not you hire us"). The clone is
built from CONTROL copy throughout.

## (f) Images

- Hero: live file `wp-content/uploads/2026/09/amazon-agency-hero.jpg`
  (1600×1100), alt "Cardboard shipping boxes stacked in a delivery van" —
  viewed directly: interior of a delivery van packed floor-to-ceiling with
  cardboard shipping boxes (Amazon Prime smile boxes, Zalando boxes), metal
  mesh partition + driver seat right, warm daylight. Generated
  `public/images/amazon-hero.webp` (1920×1280, 390,772 bytes, first try, no
  block) matches the scene. Blob
  `9860ce7e85281e41f845171b271389c3b4dc8128`.
- NO case images: served HTML carries none (§(d)12). NO tile images: §7 tiles
  are text-only placeholders (§(d)10).

## (g) Files (local only — NOT pushed)

- `app/amazon-agency/page.tsx` — 45,636 bytes, blob
  `80cc98be3417251b17151ed36d94578902a64e31`
- `app/globals.css` — `.amz-*` block (148 `amz-` occurrences) inserted before
  `/* Footer */`; no shared/global rule and no other page block touched;
  Batch 1 icon-tile fix intact (`.pf-hero-stat span:not(...)` ×2,
  `.loc-card-icon` still pale #EFF4FD). Blob
  `f4fa4238cac0f2bee4d23a7ab4e0194ab5454ddc`
- `public/images/amazon-hero.webp` — blob
  `9860ce7e85281e41f845171b271389c3b4dc8128`
- This note: `clone-plan/amazon-extraction.md`

## (h) Local verification (2026-12-01)

- `npm run build` exit 0; route `/amazon-agency/` 576 B. 0 literal
  `\u2014`/`\u2019` in built HTML (8 JSX-text escapes caught and fixed to real
  — / ' before rebuild).
- H1 53px left; all 14 H2s 44px center offset 0; all 13 section pills offset 0;
  hero pill left (144px from section edge = container offset). Screenshots
  `~/workspace/amazon/verify/sec-00.png`–`sec-15.png` + `mob-hero.png`,
  `mob-conversion.png`, `mob-fit.png` — hero, Creative, Conversion, Fit,
  Proof, CTA viewed clean.
- Copy audit (built vs served HTML, sentence-level): live 140, built 132;
  missing 16 / extra 8 — ALL the known FAQ Q+A merge artifact (accordion
  renders "Q + A" joined). FAQ 8/8 Q + 8/8 A verbatim against the live JSON-LD
  FAQPage schema (entity-decoded).
- Links: main 21/14 = live exactly, 0 external in main; whole 306/104 vs
  live 311/108 (absolute-vs-relative + WP chrome only, §(d)18). 0 hotlinks.
- Images 1/1 naturalWidth 1920×1280, correct alt. FAQ 8 items, single-open
  (0 → 1 → 1 → 0), width 806 @1440 / 859 @1024 / 342 @390. Overflow 0 @1440,
  0 @390; @1024 245px = known shared-header defect only (header-actions /
  header-phone / header CTA btn to 1269px; verified by element scan).
- H1 steps: 40px @1024, 32px @390.

## (i) Honest gaps

- Generated hero is a matching stand-in, not pixel-identical (no brand logos
  on the boxes). Pill/card icons are the closest Font Awesome equivalents to
  live's hand-drawn SVGs. FAQ questions render as `<button><span>` vs live H3.
- The live "B"/"u" navy-band labels are kept verbatim as they appear in
  control (apparent fragment of a longer heading, preserved same-to-same).
